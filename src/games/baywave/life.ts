import { Passing } from "./passing";
import { lanternDeck } from "./lantern-pond";
import { Gulls } from "./gulls";
import { Sunset } from "./sunset";
import { protectedCycle, walkBegins } from "./signals";
import { TrafficDetails, car } from "./vehicles";
import * as T from "three";
import { along } from "./avenues";
import { aroundCourt } from "./court-walks";
import { crossing } from "./prism-plan";
import { busStops, cityLoop, tourFleet } from "./cityloop";
import { doubleDecker, door } from "./sightseeing";
import { bus, traffic } from "./traffic";
import { Junctions, type Car } from "./junctions";
import { walkingBody } from "./gait";
import { person } from "./citizens";
import { Kit, pick } from "./kit";
import { clamp, dice, dist, height, sheltered, smooth, stops, type City, type Point, type Street } from "./map";
import type { View } from "./renderer";

export { person } from "./citizens";
interface Walker {
  obj: T.Mesh;
  x: number;
  z: number;
  r: number;
  distance: number;
  speed: number;
  side: number;
}
function loop(city: City, a: number, b: number, c: number, d: number, reverse: boolean) {
  const points = city.nodes.filter(
    (n) => n.x >= a && n.x <= c && n.z >= b && n.z <= d && (n.x === a || n.x === c || n.z === b || n.z === d),
  );
  const angle = (p: Point) => Math.atan2(p.z - (b + d) / 2, p.x - (a + c) / 2);
  return points.sort((p, q) => (angle(p) - angle(q)) * (reverse ? -1 : 1));
}
export class Life {
  private network: Junctions;
  private sunset: Sunset;
  private space: Passing;
  private dressWalker = (obj: T.Mesh, player: Point) => this.outfit(obj, player);
  private passengers: { obj: T.Mesh; stand: T.BufferGeometry; walking: T.BufferGeometry; end: number }[] = [];
  get cars() {
    return this.network.cars;
  }
  private people: Walker[] = [];
  private avenues: Array<{ street: Street; offset: number; phase: number; speed: number }> = [];
  private walkers: T.Mesh[] = [];
  private crowd: T.Mesh[] = [];
  private crossingPool: T.Mesh[] = [];
  readonly walkSignals: City["lights"];
  private standby: T.BufferGeometry[] = [];
  private clothes = new Map<T.BufferGeometry, { dry: T.BufferGeometry; wet: T.BufferGeometry; threshold: number }>();
  readonly gulls: Gulls;
  private flakes: T.Points;
  private beams: Car[] = [];
  private details: TrafficDetails;
  private facing = new T.Vector3();
  constructor(
    private view: View,
    readonly city: City,
  ) {
    this.space = new Passing(city);
    this.network = new Junctions(city);
    this.details = new TrafficDetails(view);
    const r = dice(17);
    const vehicles = new T.Group(),
      walkers = new T.Group();
    view.scene.add(vehicles, walkers);
    const palette = [0xe8dfc5, 0x2d6d89, 0xdb3c4c, 0x2b3851, 0xabbac8, 0xfab733, 0xe78a61, 0x578466];
    const k = new Kit();
    const vehicleTypes = palette.map((c, i) => {
      car(k, c, i % 3 === 0, i === 5, false, i);
      return k.mesh(view.material);
    });
    const roads = [
      [-226, -188, -4, 330],
      [-78, 34, -4, 256],
      [-226, 108, -78, 330],
      [-300, -262, -78, 256],
      [-226, -262, 300, 34],
      [-4, -114, 374, 34],
      [78, -336, 226, 34],
      [78, -188, 300, -114],
      [152, -336, 374, -40],
      [-152, -262, 152, -114],
      [-152, -336, -4, -40],
      [-374, -188, -226, 182],
    ];
    for (const [a, b, c, d] of roads) {
      for (const rev of [true, false]) {
        const route = loop(city, a, b, c, d, rev);
        const count = Math.max(2, Math.floor(route.length / 6));
        for (let j = 0; j < count; j++) {
          const model = pick(r, vehicleTypes).clone();
          const index = Math.floor(((j + r() * 0.81) * route.length) / count);
          this.network.add(model, route, index, 10 + r() * 52, false, 6.23 + 3.77 * r());
          vehicles.add(model);
        }
      }
    }
    const buses = [0x25a893, 0x27548e, 0xdb514c].map((c) => {
      bus(k, c);
      return k.mesh(view.material);
    });
    const random = dice(28828);
    traffic((route, index, u, large) => {
      const model = pick(random, large ? buses : vehicleTypes).clone();
      this.network.add(model, route, index, u, large, (large ? 8.22 : 9.39) + 3.87 * random());
      vehicles.add(model);
    });
    doubleDecker(k);
    const tourist = k.mesh(view.material);
    for (const side of [-1, 1]) {
      door(k, side);
      tourist.add(k.mesh(view.material));
    }
    tourFleet((i, at) => {
      const model = tourist.clone();
      this.network.add(model, cityLoop, i, at, true, 13.811, true);
      vehicles.add(model);
    });
    const dress = (seed: number, pose: "walk" | "stand") => {
      person(k, seed, pose);
      const dry = pose === "walk" ? walkingBody(k.build()) : k.build();
      if (seed % 7 === 0) return dry;
      person(k, seed, pose, true);
      const wet = pose === "walk" ? walkingBody(k.build()) : k.build();
      const pair = { dry, wet, threshold: 0.178 + (seed % 17) / 23 };
      this.clothes.set(dry, pair);
      this.clothes.set(wet, pair);
      return dry;
    };
    const walker = (seed: number) => {
      const mesh = new T.Mesh(dress(seed, "walk"), view.material);
      mesh.layers.enable(1);
      return mesh;
    };
    const types = Array.from({ length: 15 }, (_, i) => walker(793 * i + 1));
    this.sunset = new Sunset(view, types);
    for (let i = 0; i < busStops.length; i++) {
      const seed = 793 * (i % types.length) + 1;
      person(k, seed, "stand");
      const obj = k.mesh(view.material);
      walkers.add(obj);
      this.passengers.push({ obj, stand: obj.geometry, walking: types[i % types.length].geometry, end: -1e4 });
    }
    for (const b of city.blocks) {
      const count = b.kind === "arcade" ? 11 : b.kind === "shops" || b.kind === "beach" || b.kind === "lantern" ? 8 : 3;
      for (let i = 0; i < count; i++) {
        const obj = pick(r, types).clone();
        obj.scale.setScalar(0.833 + 0.212 * r());
        const rad = 27.641 + r() * 1.351;
        this.people.push({
          obj,
          x: b.x,
          z: b.z,
          r: rad,
          distance: r() * 8 * rad,
          speed: 1.049 + 0.49 * r(),
          side: r() < 0.5 ? -1 : 1,
        });
        walkers.add(obj);
      }
    }
    for (const street of city.streets) {
      const p = street.points[0];
      const count = Math.floor(street.length / (p.x < -702 ? 200 : p.z < -380 && p.x > -395 && p.x < 320 ? 14 : 39));
      for (let j = 0; j < count; j++)
        this.avenues.push({
          street,
          offset: (street.width / 2 + 1.763 + 0.742 * random()) * (random() < 0.5 ? -1 : 1),
          phase: random() * 2,
          speed: 1.062 + random() * 0.58,
        });
    }
    for (const street of city.promenades) {
      const count = Math.round(street.length / 22.6);
      for (let j = 0; j < count; j++) {
        const side = (j % 2 === 0 ? 1 : -1) * (0.067 + 0.399 * random());
        this.avenues.push({
          street,
          offset: side * street.width,
          phase: (2 * (j + random())) / count,
          speed: 1.102 + random() * 0.597,
        });
      }
    }
    for (let i = 0; i < 94; i++) {
      const walker = pick(r, types).clone();
      walker.scale.setScalar(0.869 + 0.165 * r());
      this.walkers.push(walker);
      walkers.add(walker);
    }
    for (let i = 0; i < 32; i++) {
      const seed = 11811 * i + 4836;
      this.standby.push(dress(seed, "stand"));
      const walker = new T.Mesh(dress(seed, "walk"), view.material);
      walker.layers.enable(1);
      walker.userData.stride = walker.geometry;
      walker.scale.setScalar(0.87 + 0.19 * r());
      this.crowd.push(walker);
      walkers.add(walker);
    }
    this.walkSignals = city.lights.filter((p) => p.pedestrian);
    for (let i = 0; i < 78; i++) {
      const sample = this.crowd[i % this.crowd.length];
      const person = new T.Mesh(sample.geometry, view.material);
      person.layers.enable(1);
      person.scale.copy(sample.scale);
      this.crossingPool.push(person);
      walkers.add(person);
    }
    this.gulls = new Gulls(view);
    const pos = new Float32Array(410 * 3);
    for (let i = 0; i < pos.length; i++) pos[i] = (r() - 0.5) * 47;
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    this.flakes = new T.Points(
      g,
      new T.ShaderMaterial({
        uniforms: view.light,
        transparent: true,
        depthWrite: false,
        vertexShader: `uniform float time;
      varying float seed;
      void main(){
        seed=position.y;
        vec3 p=position+vec3(time*.74+sin(time+seed)*.69,-time*.51,time*.46+cos(time*.77+seed)*.92);
        p=mod(p+23.5,47.)-23.5;
        vec4 mv=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*mv;
        gl_PointSize=clamp(46./-mv.z,1.,11.);
      }`,
        fragmentShader: `varying float seed; uniform float time;
      void main(){
        vec2 uv=gl_PointCoord-.5;
        uv.x+=uv.y*sin(time*1.38+seed);
        gl_FragColor=vec4(1.,.611,.697,.914*(1.-smoothstep(.36,.49,length(uv*vec2(1.63,1.)))));
      }`,
      }),
    );
    view.scene.add(this.flakes);
  }
  private queue(time: number) {
    for (const [i, s] of busStops.entries()) {
      const passenger = this.passengers[i];
      const { obj } = passenger;
      obj.visible = dist(s, this.view.camera.position) < 114;
      if (!obj.visible) continue;
      const car = this.cars.find((car) => car.service?.at === i);
      const { x, z } = s.shelter;
      let u = 0.47,
        v = 0.28,
        angle = s.angle + Math.PI + 0.399,
        walking = false,
        up = 0;
      if (car?.service) {
        passenger.end = time + car.service.dwell;
        const q = clamp((3.61 - car.service.dwell) / 2.63);
        u += 2.344 * q;
        v += (s.width - v - 2.681 - s.offset - 1.11) * q;
        up = smooth(0.731, 0.971, q) * 0.422;
        obj.visible = q < 0.977;
        angle -= 0.919;
        walking = q > 0;
      } else if (time - passenger.end < 6.5) {
        const q = clamp((time - passenger.end - 1.8) / 4.7);
        u -= 5.916 * (1 - q);
        v += smooth(1, 0.71, q) * 1.497;
        obj.visible = q > 0;
        angle = s.angle - Math.PI / 2;
        walking = true;
        obj.scale.setScalar(smooth(0, 0.159, q));
      }
      const px = x + s.dx * u - s.dz * v,
        pz = z + s.dz * u + s.dx * v;
      if (car || time - passenger.end >= 6.5) obj.scale.setScalar(1);
      obj.position.set(px, height(px, pz) + 0.029 + 0.068 * smooth(1.081, 0.807, v) + up, pz);
      obj.rotation.y = angle;
      obj.geometry = walking ? passenger.walking : passenger.stand;
    }
  }
  private outfit(obj: T.Mesh, player: Point, who: object = obj) {
    const p = obj.position;
    for (const { shelter, dx, dz } of busStops) {
      const x = p.x - shelter.x,
        z = p.z - shelter.z;
      if (Math.abs(x) > 7 || Math.abs(z) > 7) continue;
      const u = Math.abs(x * dx + z * dz),
        v = z * dx - x * dz;
      if (v < -1.29 || v > 1.865) continue;
      const shift = smooth(7, 4.17, u) * (1.875 - v);
      p.x -= dz * shift;
      p.z += dx * shift;
      p.y = height(p.x, p.z) + 0.024;
    }
    const nx = Math.cos(obj.rotation.y),
      nz = -Math.sin(obj.rotation.y);
    for (const o of this.city.nearby(p.x, p.z)) {
      if (o.bottom > p.y + 1.66 || o.top < p.y + 0.14) continue;
      const dx = p.x - o.x,
        dz = p.z - o.z;
      const along = Math.abs(dx * nz - dz * nx) - 0.5 * (o.w * Math.abs(nz) + o.d * Math.abs(nx));
      if (along > 1.63) continue;
      const side = dx * nx + dz * nz;
      const clearance = 0.5 * (o.w * Math.abs(nx) + o.d * Math.abs(nz)) + 0.473;
      if (Math.abs(side) >= clearance) continue;
      const amount = (side < 0 ? -1 : 1) * Math.min(1.92, clearance - Math.abs(side)) * smooth(1.63, 0.24, along);
      const y = height(p.x, p.z);
      p.x += nx * amount;
      p.z += nz * amount;
      p.y += height(p.x, p.z) - y;
    }
    for (const o of this.city.nearby(p.x, p.z)) {
      if (
        o.bottom > p.y + 1.66 ||
        o.top < p.y + 0.14 ||
        Math.abs(p.x - o.x) > o.w / 2 + 0.26 ||
        Math.abs(p.z - o.z) > o.d / 2 + 0.26
      )
        continue;
      const y = height(p.x, p.z);
      this.city.move(p, 0, 0, 0.389);
      p.y += height(p.x, p.z) - y;
      break;
    }
    this.space.move(who, p, player, nx, nz);
    const size = obj.scale.y;
    p.y += lanternDeck(p.x, p.z);
    this.view.contacts.stamp(p.x, p.z, obj.rotation.y, 1.037 * size, 1.122 * size, 0.434);
    if (Math.abs(p.x - this.view.camera.position.x) + Math.abs(p.z - this.view.camera.position.z) < 22) {
      for (const sign of [-1, 1]) {
        const phase = (this.view.light.time.value * 1.017 + p.x * 0.047 + p.z * 0.029 + (sign < 0 ? 0.5 : 0)) % 1;
        const u = phase < 0 ? phase + 1 : phase;
        const x = 0.109 * size * sign;
        const z =
          ((obj.geometry.userData.walk ? 0.722 * (clamp(u / 0.555) - smooth(0.555, 1, u) - 0.5) : 0) - 0.043) * size;
        const contact = obj.geometry.userData.walk ? 1 - Math.sin(clamp((u - 0.499) * 6.271, 0, Math.PI)) : 1;
        if (contact > 0.032)
          this.view.contacts.stamp(
            p.x + x * nx - z * nz,
            p.z + z * nx + x * nz,
            obj.rotation.y,
            0.363 * size,
            0.516 * size,
            0.694 * contact,
            p.y - 0.038,
          );
      }
    }
    const pair = this.clothes.get(obj.geometry);
    if (!pair) return;
    obj.geometry = this.view.light.wet.value > pair.threshold && !sheltered(obj.position) ? pair.wet : pair.dry;
  }
  private crosswalks(time: number, player: Point) {
    const eye = this.view.camera.position;
    const late = this.view.light.hour.value < 6 || this.view.light.hour.value > 22.7;
    let count = 0;
    for (const signal of this.walkSignals) {
      if (dist(eye, signal) > 123) continue;
      const { x, z, offset, shift, core, links } = signal;
      const clock = time + 2 + shift;
      const period = Math.floor(clock / protectedCycle);
      const phase = clock % protectedCycle;
      for (let i = 0; i < links.length; i++) {
        const link = links[i];
        const dx = Math.sign(link.x - x),
          dz = Math.sign(link.z - z);
        const travelers = late ? 1 : 2 + ((i + shift) % 2);
        for (let j = 0; j < travelers && count < this.crossingPool.length; j++) {
          const id = (i * 7 + j * 11 + shift) % this.crowd.length;
          const obj = this.crossingPool[count++];
          const progress = clamp(
            (phase - walkBegins - 0.383 - 0.207 * j - 0.171 * (id % 3)) / (11.527 + 0.392 * (id % 4)),
          );
          const onFoot = progress > 0 && progress < 1;
          const dir = (period + i + j + shift) % 2 ? 1 : -1;
          const reach = Math.max(offset + 1.933, core ? 9.871 : 8.987) + 0.167 * (id % 3);
          const u = reach * (progress * 2 - 1) * dir;
          const v = (core ? 8.097 : 6.557) + (j - (travelers - 1) * 0.5) * 0.846;
          const px = x + v * dx - u * dz,
            pz = z + v * dz + u * dx;
          obj.position.set(px, height(px, pz) + 0.052, pz);
          obj.rotation.y = Math.atan2(dz * dir, -dx * dir) + (onFoot ? 0 : 0.143 * Math.sin(0.87 * time + id));
          obj.visible = true;
          obj.geometry = onFoot ? this.crowd[id].userData.stride : this.standby[id];
          this.outfit(obj, player);
        }
      }
    }
    for (; count < this.crossingPool.length; count++) this.crossingPool[count].visible = false;
  }
  private sidewalks(time: number, player: Point) {
    const eye = this.view.camera.position;
    const range = this.view.low ? 74 : 112;
    let seen = 0;
    for (const route of this.avenues) {
      const { street, offset, phase, speed } = route;
      const a = street.points[0],
        b = street.points[street.points.length - 1];
      if (
        street.points.length === 2 &&
        (eye.x < Math.min(a.x, b.x) - 132 ||
          eye.x > Math.max(a.x, b.x) + 132 ||
          eye.z < Math.min(a.z, b.z) - 132 ||
          eye.z > Math.max(a.z, b.z) + 132)
      )
        continue;
      if (
        street.points.length > 2 &&
        (Math.abs(eye.x - a.x) > street.length + 132 || Math.abs(eye.z - a.z) > street.length + 132)
      )
        continue;
      const closed = a === b;
      const padStart = closed
        ? 0
        : dist(a, crossing) < 1
          ? 17.83
          : a.x === -931
            ? 64.17
            : Math.min(9.15, street.length * 0.34);
      const padEnd = closed
        ? 0
        : dist(b, crossing) < 1
          ? 17.83
          : b.x === -931
            ? 64.17
            : Math.min(9.15, street.length * 0.34);
      const run = street.length - padStart - padEnd;
      const delta = (speed * time) / run;
      const t = (phase + delta) % 2;
      const u = (padStart + Math.min(t, 2 - t) * run) / street.length;
      const forward = closed ? offset > 0 : t < 1;
      const { x, z, angle } = closed
        ? aroundCourt(street, phase * 0.5 + (forward ? delta : -delta), offset)
        : along(street, u, offset);
      if (Math.hypot(eye.x - x, eye.z - z) > range) continue;
      const obj = this.walkers[seen++];
      obj.visible = true;
      obj.position.set(x, height(x, z) + 0.023, z);
      obj.rotation.y = angle + (forward ? Math.PI : 0);
      this.outfit(obj, player, route);
      if (seen === this.walkers.length) break;
    }
    for (let j = seen; j < this.walkers.length; j++) this.walkers[j].visible = false;
    const near = dist(eye, crossing) < range + 27;
    const timeSlot = (time + 2) / 36;
    this.crowd.forEach((person, i) => {
      person.visible = near;
      if (!near) return;
      const a = (Math.floor(i / 8) * Math.PI) / 4;
      const direction = (Math.floor(timeSlot) + i) % 2 === 0 ? 1 : -1;
      const n = clamp(((timeSlot % 1) * 36 - 20.41 - (i % 4) * 0.277) / 13.27);
      const r = (i % 2 === 0 ? 16.5 : 17.272) * direction * (n * 2 - 1);
      const side =
        ~~(i / 8) % 2 === 1 ? ((i % 8) - 3.5) * 0.596 : ((i % 8) - 3.5) * 0.513 + (i % 2 === 0 ? -11.237 : 11.237);
      const x = crossing.x + Math.cos(a) * r - Math.sin(a) * side;
      const z = crossing.z + Math.sin(a) * r + Math.cos(a) * side;
      person.rotation.y = -a - (direction * Math.PI) / 2;
      person.position.set(x, 0.083, z);
      person.geometry = n > 0 && n < 1 ? person.userData.stride : this.standby[i];
      this.outfit(person, player);
    });
  }
  dispose() {
    for (const mesh of this.clothes.keys()) mesh.dispose();
    this.clothes.clear();
    this.crowd.forEach((p, i) => {
      this.standby[i].dispose();
      p.userData.stride.dispose();
    });
  }
  nextBus(index: number, time: number) {
    return this.network.nextBus(index, time);
  }
  drive(dt: number, time: number) {
    this.network.tick(dt, time);
  }
  tick(dt: number, time: number, player: Point, menu: boolean, onboard = false, offRoad = false) {
    if (offRoad) player = { x: 1e5, z: 1e5 };
    const light = this.view.light;
    const eye = this.view.camera.position;
    const direction = this.view.camera.getWorldDirection(this.facing);
    const beams = this.beams;
    beams.length = 0;
    this.details.reset();
    if (!onboard) this.network.tick(dt, time, player, menu);
    for (const car of this.cars) {
      const { x, z } = car.p;
      const a = Math.sin(car.yaw),
        b = -Math.cos(car.yaw);
      const d = dist(this.view.camera.position, car.p);
      const obj = car.model;
      obj.visible = d < (this.view.low ? 133 : 251) && !(menu && dist(car.p, player) < 14);
      if (obj.visible) {
        obj.position.set(x, height(x, z) + 0.021, z);
        if (car.service) {
          const dwell = car.service.dwell;
          const open = smooth(3.86, 3.467, dwell) * smooth(0.196, 0.721, dwell);
          obj.children[0].position.z = -0.41 * open;
          obj.children[1].position.z = 0.41 * open;
        }
        if (light.dark.value + light.dusk.value > 0.16 && d < 76) {
          const ahead = (x - eye.x) * direction.x + (z - eye.z) * direction.z;
          if (ahead > -14) beams.push(car);
        }
        obj.rotation.set(Math.atan((height(x + a, z + b) - height(x - a, z - b)) * 0.5), -car.yaw, 0, "YXZ");
        this.details.add(car, d, time);
        this.view.contacts.stamp(x, z, -car.yaw, car.bus ? 3.463 : 2.927, car.bus ? 9.457 : 5.879, 0.692);
      }
    }
    this.details.finish();
    const positions = light.carLights.value;
    const params = light.carParams.value;
    const range = (car: Car) => (car.p.x - eye.x) ** 2 + (car.p.z - eye.z) ** 2;
    if (beams.length > 6) beams.sort((a, b) => range(a) - range(b));
    params.fill(0);
    for (let i = 0; i < Math.min(6, beams.length); i++) {
      const car = beams[i],
        j = i * 4;
      positions[j] = car.p.x;
      positions[j + 1] = car.p.z;
      positions[j + 2] = Math.sin(car.yaw);
      positions[j + 3] = -Math.cos(car.yaw);
      params[j] = car.model.position.y;
      params[j + 1] = car.bus ? 3.706 : 2.18;
      params[j + 2] = car.braking ? 1 : 1 - smooth(0.21, 5.71, car.speed);
      params[j + 3] = 1 - smooth(46, 76, Math.sqrt(range(car)));
    }
    for (const item of this.people) {
      const { x, z, r, obj } = item;
      const n = (((item.distance + item.side * item.speed * time) % (8 * r)) + 8 * r) % (8 * r);
      const face = (-Math.floor(n / (2 * r)) * Math.PI) / 2;
      const dx = Math.cos(face),
        dz = Math.sin(face),
        u = (n % (2 * r)) - r;
      const f = clamp((Math.abs(u) - r + 4.64) / 4.64);
      const inset = f * f * 1.16;
      const across = u - Math.sign(u) * inset,
        normal = r - inset;
      const px = x + dx * across - dz * normal;
      let pz = z + dz * across + dx * normal;
      if (z === -77 && face === 0) {
        for (const stop of stops) {
          const stairs = Math.abs(Math.abs(px - stop) - 9.116);
          if (stairs < 6.24) pz -= (pz + 51.873) * smooth(6.24, 1.774, stairs);
        }
      }
      const d = Math.hypot(px - this.view.camera.position.x, pz - this.view.camera.position.z);
      obj.visible = d < (this.view.low ? 67 : 116);
      if (!obj.visible) continue;
      obj.position.set(px, height(px, pz) + 0.024, pz);
      obj.rotation.y = -face - (item.side * Math.PI) / 2 + Math.sign(u) * Math.atan2(f, 2 - f);
      this.outfit(obj, player);
    }
    this.sidewalks(time, player);
    this.crosswalks(time, player);
    this.queue(time);
    this.sunset.tick(time, player, this.dressWalker);
    this.gulls.tick(dt, time, player);
    this.flakes.visible =
      light.wet.value < 0.42 &&
      ((Math.abs(player.x + 189) < 63 && Math.abs(player.z - 219) < 63) ||
        (Math.abs(player.x + 337) < 61 && Math.abs(player.z + 188) < 62) ||
        (Math.abs(player.x - 267) < 65 && Math.abs(player.z + 211) < 67) ||
        (Math.abs(player.x + 330) < 55 && Math.abs(player.z - 294) < 54));
    this.flakes.position.copy(this.view.camera.position);
  }
}
