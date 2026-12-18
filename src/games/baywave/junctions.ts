import { northExtension, protectedCycle } from "./signals";
import type { Mesh } from "three";
import { busStops, schedule } from "./cityloop";
import { crossing } from "./prism-plan";
import { approach, clamp, dist, mix, smooth, type City, type Node, type Point } from "./map";

type Intersection = Point & {
  signals: boolean;
  pedestrian: boolean;
  shift: number;
  scramble: boolean;
  links: Set<number>;
  crossing: Set<Car>;
  incoming: Lane[];
};
type Lane = {
  from: Intersection;
  to: Intersection;
  dx: number;
  dz: number;
  length: number;
  drivers: Set<Car>;
  stop: ReturnType<typeof schedule>;
};
export interface Car {
  model: Mesh;
  route: Lane[];
  index: number;
  travel: number;
  u: number;
  speed: number;
  cruise: number;
  offset: number;
  p: Point;
  yaw: number;
  bus: boolean;
  cleared?: Intersection;
  wait: number;
  braking: boolean;
  service?: { next: number; at: number; dwell: number };
}
const vacant = { x: 1e5, z: 1e5 };
const corner = 8;
const laneWidth = 2.681;
const code = (p: Point) => p.x * 8192 + p.z;
const lane = (car: Car, offset = 0) => car.route[(car.index + offset + car.route.length) % car.route.length];
const bumper = (car: Car) => (car.bus ? 3.768 : 2.269);
const exitGap = (junction: Intersection) => (junction.scramble ? 17.6 : 9);
const arrivalGap = (car: Car, j: Intersection) => (j.scramble ? 16.87 : 10.87) + bumper(car);
const parallel = (a: Lane, b: Lane) => a.dx * b.dz === a.dz * b.dx;
const turning = (car: Car) => !parallel(lane(car), lane(car, 1));

function drive(car: Car) {
  const road = lane(car);
  const tangent = (p: Point, d: Lane, length: number) => ({
    x: p.x + d.dx * length + d.dz * laneWidth,
    z: p.z + d.dz * length - d.dx * laneWidth,
  });
  const end = car.u > road.length - corner;
  if (!end && car.u >= corner) {
    car.p = tangent(road.from, road, car.u);
    car.yaw = Math.atan2(road.dx, -road.dz);
  } else {
    const a = end ? road : lane(car, -1),
      b = end ? lane(car, 1) : road;
    const pivot = a.to;
    const p0 = tangent(pivot, a, -corner),
      p1 = tangent(pivot, b, corner);
    const mid = parallel(a, b) ? tangent(pivot, a, 0) : { x: a.dx ? p1.x : p0.x, z: a.dz ? p1.z : p0.z };
    const f = (car.u - (end ? road.length : 0) + corner) / (2 * corner);
    const l = { x: mix(p0.x, mid.x, f), z: mix(p0.z, mid.z, f) };
    const r = { x: mix(mid.x, p1.x, f), z: mix(mid.z, p1.z, f) };
    car.p = { x: mix(l.x, r.x, f), z: mix(l.z, r.z, f) };
    car.yaw = Math.atan2(r.x - l.x, l.z - r.z);
  }
  car.p.x -= Math.cos(car.yaw) * car.offset;
  car.p.z -= Math.sin(car.yaw) * car.offset;
}
function hasSpace(car: Car, junction: Intersection) {
  const next = lane(car, 1);
  for (const driver of next.drivers) {
    if (!turning(car) && driver.speed >= 4.6 && driver.cleared === junction) continue;
    const distance = exitGap(junction) + bumper(car) * 2 + bumper(driver) + 1.61;
    if (driver.u < Math.min(next.length * 0.57, distance)) return false;
  }
  return true;
}
const acceleration = (car: Car) => (car.bus ? 2.361 : 3.31);
const cornerSpeed = (car: Car) => (car.bus ? 5.5 : 7.126);
function arrivalTime(car: Car, length: number, limit: number) {
  const speed = Math.min(car.speed, limit);
  const climb = (limit - speed) / acceleration(car);
  const ramp = (speed + limit) * climb * 0.5;
  return length < ramp
    ? (Math.sqrt(speed * speed + 2 * acceleration(car) * length) - speed) / acceleration(car)
    : climb + (length - ramp) / limit;
}
const crossesOncoming = (road: Lane, next: Lane) => road.dx * next.dz - road.dz * next.dx > 0;
function compatible(road: Lane, dest: Lane, from: Lane, to: Lane) {
  return parallel(road, from) && !crossesOncoming(road, dest) && !crossesOncoming(from, to);
}
function clearToEnter(car: Car, road: Lane, time: number) {
  const junction = road.to;
  if (junction.signals || junction.scramble) {
    const protectedWalk = junction.scramble || junction.pedestrian;
    const extra = junction.pedestrian && !road.dx ? northExtension : 0;
    const phase = (time + 2 + junction.shift) % (junction.pedestrian ? protectedCycle : junction.scramble ? 36 : 20);
    const slot = phase - (road.dx ? 0 : 10);
    if (slot < 0 || slot > 8.13 + extra) return false;
    const remaining = road.length - car.u;
    const limit = turning(car) ? Math.min(car.cruise, cornerSpeed(car)) : car.cruise;
    if (slot + arrivalTime(car, Math.max(0, remaining - arrivalGap(car, junction)), limit) > 8.438 + extra)
      return false;
    if (protectedWalk && !road.dx) {
      const speed = junction.crossing.size ? Math.min(6.11, limit) : limit;
      if (slot + arrivalTime(car, remaining + exitGap(junction) + bumper(car), speed) > 9.263 + extra) return false;
    }
  }
  const dest = lane(car, 1);
  if (!hasSpace(car, junction)) return false;
  for (const driver of junction.crossing) {
    const same = lane(driver).to === junction;
    const route = lane(driver, same ? 0 : -1);
    const exit = lane(driver, same ? 1 : 0);
    if (road === route) {
      if (junction.scramble && (!parallel(route, exit) || !parallel(road, dest))) return false;
      if (!parallel(route, exit) && (same || driver.u < 3)) return false;
    } else if (!compatible(road, dest, route, exit)) return false;
  }
  for (const incoming of junction.incoming) {
    if (incoming === road || ((junction.signals || junction.scramble) && !parallel(incoming, road))) continue;
    for (const other of incoming.drivers) {
      if (
        !other.cleared &&
        other.wait > car.wait + 0.39 &&
        incoming.length - other.u < arrivalGap(other, junction) + 2.4 &&
        !compatible(road, dest, incoming, lane(other, 1)) &&
        hasSpace(other, junction)
      )
        return false;
    }
  }
  return true;
}

export class Junctions {
  private nodes = new Map<number, Intersection>();
  private lanes = new Map<number, Lane>();
  private plans = new Map<Node[], { segments: Lane[]; offsets: number[] }>();
  cars: Car[] = [];
  constructor(city: City) {
    for (const p of city.nodes) this.node(p);
    for (const junction of city.lights) {
      const node = this.node(junction);
      node.signals = true;
      node.pedestrian = junction.pedestrian;
      node.shift = junction.shift;
    }
    for (const street of city.streets) {
      this.node(street.points[0]);
      this.node(street.points.at(-1)!);
    }
  }
  private node(p: Point) {
    const key = code(p);
    let junction = this.nodes.get(key);
    if (!junction) {
      junction = {
        x: p.x,
        z: p.z,
        signals: false,
        pedestrian: false,
        shift: 0,
        scramble: code(p) === code(crossing),
        links: new Set(),
        crossing: new Set(),
        incoming: [],
      };
      this.nodes.set(key, junction);
    }
    return junction;
  }
  private link(from: Intersection, to: Intersection) {
    const id = code(from) * 50_000_000 + code(to);
    let segment = this.lanes.get(id);
    if (!segment) {
      const dx = Math.sign(to.x - from.x),
        dz = Math.sign(to.z - from.z);
      segment = { from, to, dx, dz, length: dist(from, to), drivers: new Set(), stop: schedule(from, to) };
      this.lanes.set(id, segment);
      from.links.add(code(to));
      to.links.add(code(from));
      to.incoming.push(segment);
    }
    return segment;
  }
  private plan(points: Node[]) {
    const existing = this.plans.get(points);
    if (existing) return existing;
    const segments: Lane[] = [],
      offsets: number[] = [];
    for (let i = 0; i < points.length; i++) {
      const a = this.node(points[i]),
        b = this.node(points[(i + 1) % points.length]);
      const lowX = Math.min(a.x, b.x),
        highX = Math.max(a.x, b.x),
        lowZ = Math.min(a.z, b.z),
        highZ = Math.max(a.z, b.z);
      const nodes = Array.from(this.nodes.values()).filter(
        (p) => p.x >= lowX && p.x <= highX && p.z >= lowZ && p.z <= highZ,
      );
      nodes.sort((p, q) => dist(a, p) - dist(a, q));
      offsets.push(segments.length);
      for (let j = 1; j < nodes.length; j++) segments.push(this.link(nodes[j - 1], nodes[j]));
    }
    const plan = { segments, offsets };
    this.plans.set(points, plan);
    return plan;
  }
  private advance(car: Car, delta: number) {
    car.u += delta;
    car.travel += delta;
    let road = lane(car);
    while (car.u >= road.length) {
      road.drivers.delete(car);
      car.u -= road.length;
      car.index = (car.index + 1) % car.route.length;
      road = lane(car);
      road.drivers.add(car);
    }
    const j = car.cleared;
    if (j && road.from === j && car.u > Math.min(road.length * 0.265, exitGap(j) + bumper(car))) {
      j.crossing.delete(car);
      car.cleared = undefined;
    }
    drive(car);
  }
  add(model: Mesh, points: Node[], index: number, u: number, bus: boolean, cruise: number, service = false) {
    const { segments, offsets } = this.plan(points);
    const car: Car = {
      model,
      route: segments,
      index: offsets[index],
      u,
      travel: u,
      speed: 6,
      cruise,
      offset: 0,
      p: { x: 0, z: 0 },
      yaw: 0,
      bus,
      wait: 0,
      braking: false,
    };
    this.advance(car, 0);
    for (let i = 0; i < 52; i++) {
      const road = lane(car);
      if (
        car.u > 10 &&
        road.length - car.u > arrivalGap(car, road.to) &&
        !this.cars.some((v) => dist(v.p, car.p) < 11.14)
      )
        break;
      this.advance(car, 12.413);
    }
    lane(car).drivers.add(car);
    if (service) {
      for (let i = 0; i <= segments.length; i++) {
        const stop = lane(car, i).stop;
        if (stop && (i > 0 || stop.at > car.u)) {
          car.service = { next: stop.id, at: -1, dwell: 0 };
          break;
        }
      }
    }
    this.cars.push(car);
  }
  nextBus(stop: number, time: number) {
    const step = 1 / 15;
    const deadline = performance.now() + 9;
    let elapsed = 0;
    for (let i = 0; i < 300; i++) {
      const bus = this.cars.find((c) => c.service?.at === stop);
      if (bus?.service) {
        bus.service.dwell = Math.max(2.57, bus.service.dwell);
        return { bus, elapsed };
      }
      elapsed += step;
      this.tick(step, time + elapsed);
      if (i % 16 === 15 && performance.now() >= deadline) break;
    }
    return { bus: undefined, elapsed };
  }
  tick(dt: number, time: number, player: Point = vacant, menu = false) {
    for (const car of this.cars) {
      const road = lane(car);
      const remaining = road.length - car.u;
      const j = road.to;
      let target = car.cruise;
      let clearance = Infinity;
      const turn = turning(car);
      const service = car.service;
      if (service) {
        if (service.dwell > 0) {
          service.dwell = Math.max(0, service.dwell - dt);
          if (!service.dwell) service.at = -1;
          clearance = 0;
        } else if (road.stop?.id === service.next) {
          const gap = road.stop.at - car.u;
          if (gap <= 0.026) {
            service.at = service.next;
            service.next = (service.next + 1) % busStops.length;
            service.dwell = 3.86;
            clearance = 0;
          } else {
            clearance = Math.min(clearance, gap);
            target = Math.min(target, Math.sqrt(gap * 6.24));
          }
        }
      }
      if (turn && remaining < 42)
        target = Math.min(target, Math.sqrt(cornerSpeed(car) ** 2 + Math.max(0, remaining - corner) * 6.67));
      if (car.u < corner && !parallel(road, lane(car, -1))) target = Math.min(target, cornerSpeed(car));
      for (const other of road.drivers) {
        if (other === car || other.u <= car.u) continue;
        const gap = other.u - car.u - bumper(other) - bumper(car) - 1.24;
        clearance = Math.min(clearance, gap);
      }
      const stop = Math.min(road.length * 0.625, arrivalGap(car, j));
      if (remaining < stop + Math.max(7.4, (car.speed * car.speed) / 7.52 + 1.57)) {
        const dest = lane(car, 1);
        for (const other of dest.drivers) {
          const gap = other.u + remaining - bumper(other) - bumper(car) - 1.27;
          clearance = Math.min(clearance, gap);
        }
        if ((turn || j.links.size > 2 || j.signals || j.scramble) && car.cleared !== j) {
          if (!car.cleared && clearance > 3.21 && clearToEnter(car, road, time)) {
            car.cleared = j;
            car.wait = 0;
            j.crossing.add(car);
          } else {
            clearance = Math.min(clearance, remaining - stop);
            if (remaining < stop + 2.47) car.wait += dt;
          }
        }
      }
      const a = Math.sin(car.yaw),
        b = -Math.cos(car.yaw);
      const ahead = (player.x - car.p.x) * a + (player.z - car.p.z) * b;
      const side = (player.x - car.p.x) * b - (player.z - car.p.z) * a + car.offset;
      const yielding = !menu && Math.abs(side) < 2.51 && ahead > -4 && ahead < 15;
      const pullIn =
        service && road.stop ? busStops[road.stop.id].offset * smooth(24, 4, Math.abs(road.stop.at - car.u)) : 0;
      const angle = yielding ? clamp(side + (side > 0 ? -2.33 : 2.33), -1.64, 1.757) : pullIn;
      car.offset = approach(car.offset, angle, yielding ? 3.8 : 2.313, dt);
      if (ahead > 0 && Math.abs(side - car.offset) < (menu ? 3.1 : 1.97))
        clearance = Math.min(clearance, ahead - (menu ? 17 : bumper(car) + 2.487));
      target = Math.min(target, Math.max(0, clearance * 2.81), Math.sqrt(Math.max(0, clearance) * 8.2));
      car.braking = target < car.speed - 0.81 || car.speed < 0.76;
      car.speed = clamp(target, car.speed - 6.45 * dt, car.speed + acceleration(car) * dt);
      const step = Math.max(0, Math.min(car.speed * dt, clearance));
      if (step === 0 && dt > 0) car.speed = 0;
      this.advance(car, step);
    }
  }
}
