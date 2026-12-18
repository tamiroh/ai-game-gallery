import { flightView, insideJet } from "./air-tour";
import { HillChimes } from "./music-hill";
import { inCoastLift, overlook } from "./coast-route";
import { lionGate } from "./lion-dance";
import { publicPhone } from "./side-b/telephone";
import { galleryView } from "./rosa";
import { puttingLevel } from "./links";
import { bluePool } from "./pearl-rise";
import { reefCenter } from "./reef";
import { campfire, comet } from "./coast-walk";
import { trackPose } from "./circuit";
import { controlDeck, scopeLean } from "./control-deck";
import { ridingLevel, sheltered } from "./map";
import { depot } from "./terminal";
import { foundry, elephant, loftHeight, singingEngine } from "./machine";
import { keep } from "./canal";
import { fetchView, discPark, runAt } from "./disc-run";
import { otterView } from "./otter-point";
import { pelicanView } from "./pelican-camera";
import { pony } from "./carousel";
import { specialRoom, clockTower, crownTower, jadeCircle, opera } from "./visits";
import * as T from "three";
import { Meadow } from "./meadow";
import { Cockpit } from "./cockpit";
import { Helicopter } from "./helicopter";
import { Channels } from "./guide";
import { busStops } from "./cityloop";
import { atBao, baoSeat } from "./square-sites";
import { teaSeat } from "./tea";
import { waterLevel, bridge, createFleet, moveFleet } from "./water";
import {
  City,
  bunnyLane,
  ballpark,
  bandstand,
  cinemaCourt,
  civicHalls,
  cape,
  wharf,
  starHill,
  springs,
  height,
  smooth,
  clamp,
  spawn,
  venues,
  wrap,
  approach,
  rail,
  tower,
  wheelAngle,
} from "./map";
import { Scenery } from "./scenery";
import { cabinAt } from "./harbor";

import { Rider } from "./rider";
import { Life } from "./life";
import { View } from "./renderer";
import { Trails } from "./trails";
import { tapes } from "./tapes";
import { Simulation, startHour, type Action, type Control, type Settings } from "./simulation";
import type { Point } from "./map";
import { districts, type Progress } from "./districts";

const landmarks: (Point & { h: number; lift?: number })[] = [
  { x: 580.686, z: -1052.418, h: 8.384, lift: 1.674 },
  { ...bunnyLane, h: 12.496, lift: 1.658 },
  { x: 3098, z: -984, h: 48, lift: 1.941 },
  { x: 3051, z: -982, h: 26, lift: 1.476 },
  { x: 3124, z: -960, h: 24, lift: 1.39 },
  { x: 2965, z: -872, h: 69, lift: 2.17 },
  { x: 1760, z: 1324, h: 37.76 },
  { x: 2038, z: -1234, h: 57, lift: 1.736 },
  { x: 3193, z: 853, h: 32, lift: 2.24 },
  { x: 2903, z: 50, h: 24, lift: 1.47 },
  { x: 1509.17, z: -65, h: 23, lift: 1.681 },
  { x: 2464, z: 939, h: 28 },
  { x: 2421, z: 1007, h: 44 },
  { x: 1505, z: 801, h: 51 },
  { x: 1505, z: 863, h: 51 },
  { x: 1505, z: 976, h: 51 },
  { x: 1505, z: 1058, h: 51 },
  { x: opera.x, z: opera.z + 16, h: 79 },
  { ...clockTower, h: 69 },
  { ...crownTower, h: 284 },
  { ...keep, h: 53 },
  { x: jadeCircle.x, z: jadeCircle.z + 108, h: 15 },
  { x: jadeCircle.x, z: jadeCircle.z - 108, h: 15 },
  { x: jadeCircle.x + 89, z: jadeCircle.z, h: 15 },
  { x: jadeCircle.x - 89, z: jadeCircle.z, h: 15 },
  { x: depot.x, z: depot.z + 37, h: 54 },
  ...civicHalls.map((site) => ({ ...site, h: 61, lift: 1.076 })),
  { x: cinemaCourt.x, z: cinemaCourt.z + cinemaCourt.screen, h: 18.961, lift: 1.574 },
  { ...tower, h: 117 },
  { ...bandstand, h: 16.877, lift: 1.64 },
  { ...lionGate, h: 13.463, lift: 2.391 },
  { x: 186, z: 97, h: 58 },
  { x: -152, z: -584, h: 57 },
];
function skylineView(x: number, z: number, dx: number, dz: number) {
  let strength = 0;
  if (Math.abs(x - comet.x) < 17 && Math.abs(z - comet.z) < 28) {
    const u = comet.x - x,
      v = comet.z - z,
      along = u * dx + v * dz;
    if (along > 3.86)
      strength =
        1.691 *
        smooth(3.86, 9.713, along) *
        smooth(28, 18, along) *
        smooth(along * 0.778, along * 0.231, Math.abs(u * dz - v * dx));
  }
  if (z > -637 && z < -563 && Math.abs(x - elephant.x) < 41 && loftHeight(x, z) < 0.18) {
    const u = elephant.x - x,
      v = elephant.z - 4.342 - z;
    const along = u * dx + v * dz,
      lateral = Math.abs(v * dx - u * dz);
    if (along > 6.37) {
      const gate = Math.max(smooth(-603, -599, z), smooth(15, 8, Math.abs(x - elephant.x)));
      strength =
        2.691 *
        smooth(6.37, 16.073, along) *
        smooth(47, 26, along) *
        smooth(along * 0.714, along * 0.233, lateral) *
        gate;
    }
  }
  if (x > 1653 && x < 1678 && z < -557 && z > -602 && dx > 0.237) {
    const u = singingEngine.x - 2.048 - x,
      v = singingEngine.z - z;
    const along = u * dx + v * dz,
      across = Math.abs(u * dz - v * dx);
    if (along > 5) {
      const edge = smooth(1653, 1659, x) * smooth(-602, -597, z) * smooth(-557, -563, z);
      strength = Math.max(
        strength,
        edge * 2.343 * smooth(5, 13, along) * smooth(36, 21, along) * smooth(along * 0.776, along * 0.239, across),
      );
    }
  }
  for (const q of landmarks) {
    const u = q.x - x,
      v = q.z - z;
    const along = u * dx + v * dz,
      lateral = Math.abs(v * dx - u * dz);
    const limit = Math.min(298, q.h * 3.517);
    if (along < 8 || along > limit || lateral > along * 0.669) continue;
    const approach =
      smooth(limit, Math.min(q.h * 1.721, 178), along) * smooth(0.321 * q.h + 3, 0.716 * q.h + 11, along);
    const peak = smooth(0.215, 0.46, Math.atan2(q.h - 2.63, along + 6));
    strength = Math.max(strength, peak * smooth(along * 0.669, along * 0.254, lateral) * approach * (q.lift ?? 1));
  }
  return strength;
}

type Districts = Awaited<ReturnType<typeof districts>>;

export class World {
  readonly hillChimes = new HillChimes();
  view: View;
  city: City;
  scenery: Scenery;
  readonly air: Districts["air"];
  readonly hoops: Districts["hoops"];
  readonly cycling: Districts["cycling"];
  readonly train: Districts["train"];
  readonly cable: Districts["cable"];
  life: Life;
  hero: Rider;
  readonly ducks: Districts["ducks"];
  private cockpit: Cockpit;
  private helicopter: Helicopter;
  sim: Simulation;
  time = 4;
  readonly fleet: ReturnType<typeof createFleet>;
  private closeBoats: typeof this.fleet = [];
  private performanceTime = 0;
  private trails: Trails;
  private meadow: Meadow;
  private readonly call: ReturnType<typeof publicPhone>;
  private rings: ReturnType<typeof tapes>;
  private yaw = 0;
  private pitch = 0;
  private liftView = 0;
  private height = 1;
  private roll = 0;
  private overPitch = 0;
  private orbit = 0;
  private bias = 0;
  private desiredYaw = 0;
  private tether = 0;
  private cooldown = 0;
  private blend = 1;
  private titlePos = new T.Vector3();
  private titleLook = new T.Quaternion();
  private dragging = false;
  readonly race: Districts["race"];
  readonly cats: Districts["cats"];
  readonly football: Districts["football"];
  carhop?: Point;
  readonly footfalls: Districts["training"]["steps"];
  readonly streetPiano: Districts["streetPiano"];
  private trip = "none";
  private horizon = 0;
  jam = -1;
  photo = false;
  first = false;
  photoZoom = 1;
  photoSubject = true;
  static async create(canvas: HTMLCanvasElement, emit: (event: Action, index?: number) => void, progress: Progress) {
    const view = new View(canvas);
    const s = new Scenery(view, new City());
    const channels = new Channels();
    try {
      await progress("Preparing the skyline", 3);
      view.prepareSkyline();
      const fleet = createFleet();
      const sites = await districts(s, fleet, progress);
      await progress("Painting the signs", 83);
      view.prepareSigns();
      await progress("Opening the shutters", 84);
      view.prepareWindows();
      await progress("Waking the streets", 85);
      view.prepareStreets();
      s.airspace.prepare(s.city);
      await progress("Lighting the windows", 88);
      view.lamps.shade.bake(s.city);
      await progress("Starting the city buses", 90);
      const life = new Life(view, s.city);
      await progress("Charting the routes", 94);
      return new World(s, life, fleet, sites, emit, channels);
    } catch (e) {
      channels.dispose();
      s.dispose();
      view.dispose();
      throw e;
    }
  }
  private constructor(
    s: Scenery,
    life: Life,
    fleet: ReturnType<typeof createFleet>,
    private readonly districts: Districts,
    emit: (event: Action, index?: number) => void,
    private channels: Channels,
  ) {
    const v = (this.view = s.view);
    this.city = s.city;
    this.scenery = s;
    this.fleet = fleet;
    this.air = districts.air;
    this.cable = districts.cable;
    this.race = districts.race;
    this.streetPiano = districts.streetPiano;
    this.football = districts.football;
    this.footfalls = districts.training.steps;
    this.cats = districts.cats;
    this.cycling = districts.cycling;
    this.ducks = districts.ducks;
    this.hoops = districts.hoops;
    this.train = districts.train;
    this.life = life;
    this.hero = new Rider(v);
    this.rings = tapes(v);
    this.call = publicPhone(s);
    this.trails = new Trails(v);
    this.meadow = new Meadow(s);
    this.helicopter = new Helicopter(s);
    this.cockpit = new Cockpit(s);
    this.sim = new Simulation(
      this.city,
      this.life,
      this.train,
      emit,
      this.fleet,
      this.cable,
      s.ground,
      s.airspace,
      channels,
    );
    this.sim.start();
    s.prepare(spawn, true);
  }
  resetCamera(intro = false) {
    const p = this.sim;
    this.orbit = this.bias = this.pitch = this.cooldown = this.roll = this.overPitch = 0;
    this.yaw = this.desiredYaw = p.yaw;
    this.dragging = false;
    this.height = p.ground + 1.37;
    this.tether = 4.88;
    this.blend = intro ? 0 : 1;
    this.trip = "none";
    this.horizon = this.liftView = 0;
    this.photoZoom = 1;
    this.photoSubject = true;
  }
  seatView() {
    const s = this.sim;
    if (s.viewpoints) s.seat = (s.seat + 1) % s.viewpoints.length;
    else s.cabView = !s.cabView;
    if (s.trip === "deck") s.changeDeck(s.tripTime * 0.114 + this.orbit);
    if (s.trip === "fishing") s.fish.records = s.seat === 1;
    this.orbit = this.bias = 0;
  }
  cameraHeld(value: boolean) {
    this.dragging = value;
  }
  look(dx: number, dy: number) {
    if (this.sim.diving && !this.photo) {
      if (!this.sim.seat) this.sim.dive.look(dx, dy);
      return;
    }
    if (this.first && !this.sim.riding && !this.photo && this.sim.trip === "none")
      this.sim.yaw = wrap(this.sim.yaw + dx);
    else this.orbit = wrap(this.orbit + dx);
    this.bias = clamp(this.bias - dy, -1.06, 0.905);
    this.cooldown = 1.71;
  }
  zoom(factor: number) {
    this.photoZoom = clamp(this.photoZoom * factor, 0.5, 3.2);
  }
  private title() {
    const c = this.view.camera;
    const f = c.aspect;
    const tall = smooth(1.32, 0.869, f);
    const drift = Math.sin(this.time * 0.242) * 0.023;
    const gaze = 0.405 + drift + 0.071 * tall;
    const spin = gaze + Math.atan((1 - tall) * 0.382 * f * 0.522);
    const d = 3.598 + tall * 0.59;
    c.position.set(
      spawn.x - d * Math.sin(spin),
      1.191 + tall * 0.36 + Math.sin(this.time * 0.378) * 0.021,
      spawn.z + d * Math.cos(spin),
    );
    c.rotation.set(-0.009 + 0.126 * tall, -gaze, 0, "YXZ");
    c.fov = 57 + 6 * tall;
    this.titlePos.copy(c.position);
    this.titleLook.copy(c.quaternion);
  }
  private raceView(dt: number) {
    const s = this.sim,
      q = s.trial,
      c = this.view.camera;
    if (this.trip !== s.trip) {
      this.orbit = this.bias = this.cooldown = 0;
      this.trip = s.trip;
    }
    const cockpit = s.seat === 1 && !this.photo;
    const wide = s.seat === 2;
    const end = q.phase === "finish" && !this.photo;
    const speed = smooth(0, 63, q.speed);
    const rush = smooth(0, 0.31, q.elapsed) * (q.boost ? 1 : 0);
    this.cooldown -= dt;
    if (!this.dragging && !this.photo && this.cooldown < 0 && q.speed > 2) {
      this.orbit = approach(this.orbit, 0, 4.594, dt);
      this.bias = approach(this.bias, 0, 4.318, dt);
    }
    const rumble = clamp((Math.abs(q.offset) - 6.734) * 1.67) * smooth(5, 28, q.speed);
    const shake = (0.012 * rumble + 0.048 * q.impact + 0.008 * rush) * Math.sin(q.clock * 119.37);
    const tall = smooth(1.19, 0.462, c.aspect);
    const base = s.yaw - q.body;
    const look = wrap(trackPose(q.distance + q.speed * 0.289 + 2.863).yaw - base);
    const side = q.drift * 0.289;
    let bank = 0;
    if (cockpit) {
      this.yaw = s.yaw + this.orbit + look * 0.26;
      this.pitch = this.bias - 0.199 + q.pitch * 0.488 + shake * 0.139;
      c.position.set(s.p.x - 0.121 * Math.sin(s.yaw), 1.172 + shake, s.p.z + 0.121 * Math.cos(s.yaw));
      c.fov = 78.84 + speed * 4.15 + tall * 18.153;
      bank = q.lean * 0.513;
    } else {
      const orbit = end ? smooth(0.366, 3.5, q.aftermath) * 3.414 + 0.431 * Math.sin(0.426 * q.aftermath) : 0;
      const yaw = base + this.orbit + side + look * 0.124 + orbit;
      const d = (wide && !end ? 10.65 : 6.952) + (end ? 0.821 : 1.043 * speed) + tall * (end ? 3.644 : 1.512);
      const incline = clamp((wide ? 0.394 : 0.306) - this.bias, -0.114, 1.232);
      const h = 0.724 + shake + d * Math.sin(incline);
      const length = d * Math.cos(incline);
      this.yaw = yaw + (end ? 0 : look * 0.127);
      this.pitch = this.bias + (end ? -0.113 : wide ? -0.258 : -0.217) - 0.024 * speed;
      c.position.set(s.p.x - Math.sin(yaw) * length, Math.max(0.394, h), s.p.z + Math.cos(yaw) * length);
      c.fov = (wide ? 65 : 57.3) + speed * 12.231 + 12.476 * tall;
      bank = q.lean * 0.284;
    }
    this.horizon = approach(this.horizon, rush, 7.079, dt);
    c.rotation.set(this.pitch, -this.yaw, bank, "YXZ");
    c.fov = (c.fov + this.horizon * 6.677) / this.photoZoom;
  }
  private panorama(dt: number) {
    const { sim, view, time } = this;
    const c = view.camera,
      kind = sim.trip,
      t = sim.tripTime;
    if (kind !== this.trip) {
      this.orbit = this.bias = 0;
      this.trip = kind;
      this.horizon = this.train.direction > 0 ? Math.PI * 0.5 : Math.PI * 1.5;
    }
    if (kind === "fetch") {
      const limit = sim.seat === 3 ? 0.544 : 0.264;
      this.orbit = clamp(this.orbit, -limit, limit);
      this.bias = clamp(this.bias, -limit * 0.744, limit * 0.744);
      this.yaw = fetchView(c, this.performanceTime, sim.seat, this.orbit, this.bias, this.photoZoom);
      return;
    }
    if (kind === "otters") {
      const limit = sim.seat === 3 ? 0.716 : 0.232;
      this.orbit = clamp(this.orbit, -limit, limit);
      this.bias = clamp(this.bias, -limit * 0.76, limit * 0.76);
      this.yaw = otterView(c, this.performanceTime, sim.seat, this.orbit, this.bias, this.photoZoom, waterLevel);
      return;
    }
    if (kind === "pelican") {
      if (sim.seat !== 3) {
        this.orbit = clamp(this.orbit, -1.691, 1.691);
        this.bias = clamp(this.bias, -0.821, 0.776);
      }
      this.yaw = pelicanView(c, t, sim.seat, this.orbit, this.bias, this.photoZoom);
      return;
    }
    if (kind === "airliner") {
      if (insideJet(sim.seat)) {
        const a = sim.seat === 2 ? 0.592 : 0.324;
        this.orbit = clamp(this.orbit, -a, a);
        this.bias = clamp(this.bias, -0.358, 0.347);
      }
      this.yaw = flightView(c, this.air.jet, sim.seat, t, this.orbit, this.bias, this.photoZoom, sim.airspace);
      return;
    }
    const seat =
      kind === "rosa"
        ? galleryView(t, sim.seat, c.aspect)
        : sim.golfing
          ? sim.golf.camera(sim.seat, c.aspect)
          : sim.viewFromSeat;
    if (seat) {
      if (
        !this.photo &&
        (((sim.playingTennis || sim.golfing) && !this.dragging) ||
          (kind === "fishing" && sim.fish.phase !== "ready" && sim.fish.phase !== "miss"))
      ) {
        this.orbit *= Math.exp(-10 * dt);
        this.bias *= Math.exp(-10 * dt);
      }
      this.yaw =
        this.orbit + seat.yaw + (kind === "balloon" && sim.seat === 1 ? 0.289 * smooth(0.73, 1.633, c.aspect) : 0);
      this.pitch = this.bias + seat.pitch;
      c.position.set(seat.x, seat.y, seat.z);
      if (kind === "serenade" && sim.seat === 0) {
        const tall = smooth(0.877, 0.431, c.aspect);
        c.position.z += 1.655 * tall;
        this.yaw += 0.032 * tall * Math.sin(t * 0.263);
        this.pitch -= tall * 0.023;
      }
      if (kind === "serenade" && sim.seat === 3) {
        const tall = smooth(0.791, 0.431, c.aspect);
        c.position.z += 0.253 * tall;
        this.yaw += 0.072 * tall;
      }
      if (kind === "temple" && sim.seat === 0) {
        const tall = smooth(1.23, 0.43, c.aspect);
        c.position.x += tall * 6.649;
        c.position.z += tall * 0.081;
        this.pitch -= tall * 0.037;
      }
      if (sim.playingTennis) {
        const tall = smooth(1.27, 0.451, c.aspect);
        c.position.y += tall * 4.115;
        c.position.z += tall * (sim.seat === 2 ? 9.515 : 4.218);
        if (sim.seat === 2) {
          c.position.x -= tall * 3.811;
          this.yaw += 0.298 * tall;
        }
        this.pitch -= tall * (sim.seat === 2 ? 0.211 : sim.seat === 0 ? 0.082 : 0.055);
      }
    } else if (kind === "transit") {
      const train = sim.transit.current;
      const seat = sim.cabView ? train.cab : train.center;
      const v = train.speed / train.route.speed;
      this.yaw = seat.angle + this.orbit + (train.direction < 0 ? Math.PI : 0);
      if (!sim.cabView) this.yaw += Math.PI * 0.5 * (train.line === 0 ? 1 : train.direction);
      this.pitch = this.bias - (sim.cabView ? 0.111 : 0.05);
      c.position.set(seat.x, seat.y + (train.line === 0 ? 2.658 : 3.078) + Math.sin(t * 9.42) * 0.028 * v, seat.z);
    } else if (kind === "stars") {
      this.yaw = 0.386 + this.orbit;
      c.position.set(starHill.x, starHill.y + 78.469, starHill.z - 17.8);
      this.pitch = 0.494 + this.bias;
    } else if (kind === "tea") {
      const pavilion = atBao(sim.p),
        seat = pavilion ? baoSeat : teaSeat;
      this.yaw = this.orbit + seat.yaw;
      c.position.set(seat.x, seat.y + 0.014 * Math.sin(t * 1.472), seat.z);
      this.pitch = this.bias - (pavilion ? 0.439 : 0.294);
    } else if (kind === "spa") {
      this.yaw = this.orbit - 0.582;
      c.position.set(
        springs.x + 2.166,
        height(springs.x, springs.z) + 1.517 + 0.019 * Math.sin(t * 1.622),
        springs.z - 3.441,
      );
      this.pitch = this.bias - 0.086;
    } else if (kind === "beacon") {
      this.yaw = 2.041 + this.orbit + 0.032 * Math.sin(t * 0.19);
      const rise = smooth(0, 2.611, t);
      const r = 8.11 - 3.412 * rise;
      c.position.set(
        cape.x + r * Math.sin(this.yaw),
        height(cape.x, cape.z) + 2.218 + 32.545 * rise,
        cape.z - r * Math.cos(this.yaw),
      );
      this.pitch = this.bias - 0.238 * rise;
    } else if (kind === "stands") {
      c.position.set(ballpark.x - 6, 9.568, ballpark.z + 73);
      this.yaw = this.orbit + 0.133;
      this.pitch = this.bias - 0.128;
    } else if (kind === "fireworks") {
      c.position.set(wharf.x, 2.073, wharf.z + 19);
      this.yaw = this.orbit + Math.PI;
      this.pitch = this.bias + 0.238;
    } else if (kind === "bus") {
      const bus = sim.bus;
      if (bus) {
        const a = Math.sin(bus.yaw),
          b = -Math.cos(bus.yaw),
          { x, z } = bus.p;
        const tilt = Math.atan((height(x + a, z + b) - height(x - a, z - b)) * 0.5);
        const bob = 0.019 * Math.sin(t * 12.6) * smooth(0, 9, bus.speed);
        const y = 4.361 + bob,
          along = 2.581 * Math.cos(tilt) - y * Math.sin(tilt);
        c.position.set(
          x + a * along + b * 0.459,
          height(x, z) + 0.021 + Math.cos(tilt) * y + Math.sin(tilt) * 2.581,
          z + b * along - a * 0.459,
        );
        this.yaw = bus.yaw + this.orbit;
        this.pitch = this.bias - 0.123 + tilt * 0.66 * Math.cos(this.orbit);
      } else {
        const { x, z, dx, dz } = busStops[sim.stop];
        c.position.set(x, height(x, z) + 1.609, z);
        this.yaw = Math.atan2(-dx, dz);
        this.pitch = 0;
      }
    } else if (kind === "carousel") {
      const ride = pony(sim.cart, time);
      c.position.set(ride.x, ride.y, ride.z);
      this.yaw = ride.yaw + this.orbit + 0.136;
      this.pitch = this.bias - 0.189;
    } else if (kind === "wheel") {
      const seat = cabinAt(sim.cart, time);
      const angle = wheelAngle + this.orbit + 0.23 * Math.sin(t * 0.18);
      c.position.set(seat.x + Math.sin(wheelAngle) * 2.448, seat.y + 0.234, seat.z + Math.cos(wheelAngle) * 2.448);
      this.yaw = Math.PI - angle;
      this.pitch = this.bias - 0.34 * smooth(6, 45, seat.y);
    } else if (kind === "cable") {
      const { cable } = this;
      const dir = cable.direction;
      this.yaw = dir * Math.PI * 0.5 + this.orbit + dir * 0.387;
      this.pitch = this.bias - (dir === 1 ? 0.356 : 0.013);
      c.position.set(cable.x + dir * 2.411, cable.y + 1.69, cable.z + 0.57);
    } else if (sim.onDeck) {
      this.yaw = sim.yaw + this.orbit;
      this.pitch = this.bias - 0.212;
      const scope = kind === "control" ? scopeLean(sim.p, this.yaw, this.pitch) : 0;
      const lean = kind === "terrace" ? overlook(sim.p, this.yaw, this.pitch) : scope;
      this.pitch -= 0.111 * scope * (1 - smooth(0.781, 1.207, -this.pitch));
      c.position.set(
        sim.p.x + lean * Math.sin(this.yaw),
        sim.ground + 1.632 + 0.23 * lean + 0.209 * scope + 0.029 * Math.sin(sim.phase) * clamp(sim.speed * 0.25),
        sim.p.z - lean * Math.cos(this.yaw),
      );
    } else if (kind === "deck") {
      const rise = smooth(0, 3.14, t);
      const a = t * 0.114 + this.orbit;
      c.position.set(tower.x + Math.sin(a) * 12.49, 3.21 + rise * 109, tower.z + Math.cos(a) * 12.49);
      this.yaw = Math.PI - a;
      this.pitch = this.bias - 0.4 * rise;
    } else {
      this.horizon = approach(this.horizon, this.train.direction > 0 ? Math.PI * 0.5 : Math.PI * 1.5, 1.834, dt);
      const end = Math.sin(this.horizon);
      const sway = (Math.cos(time * 3.677) * 0.041 * this.train.speed) / 23;
      if (sim.seat === 1) {
        this.yaw = this.orbit + 0.157;
        this.pitch = this.bias - 0.061;
        c.position.set(this.train.x + 0.242, 10.283 + sway * 0.494, rail - 0.281);
      } else if (sim.seat === 2) {
        const side = 9.081 + 3.794 * (1 - end * end);
        this.yaw = this.orbit + Math.atan2(end * 22.471, side);
        this.pitch = this.bias - Math.atan2(7.535, Math.hypot(end * 22.471, side));
        c.position.set(this.train.x - 33.802 * end, 17.783, rail + side);
      } else {
        this.yaw = this.horizon + this.orbit + 0.42 * end;
        this.pitch = this.bias - 0.153;
        const up = 1.472 * (1 - smooth(0.951, 0.999, Math.abs(end)));
        c.position.set(this.train.x + end * 19.423, 11.217 + up + sway, rail + 1.16);
      }
    }
    c.rotation.set(this.pitch, -this.yaw, 0, "YXZ");
    c.fov =
      (seat
        ? sim.golfing
          ? seat.fov
          : kind === "rosa"
            ? seat.fov + (!sim.seat || sim.seat > 8 ? 22.316 * smooth(1.324, 0.46, c.aspect) : 0)
            : kind === "flock"
              ? seat.fov + (sim.seat === 2 ? 32.711 : 20.138) * smooth(1.283, 0.423, c.aspect)
              : kind === "windmill"
                ? seat.fov + 26.261 * smooth(1.242, 0.433, c.aspect)
                : kind === "serenade"
                  ? seat.fov + (sim.seat === 0 ? 47.6 : sim.seat > 3 ? 16 : 26.27) * smooth(1.654, 0.436, c.aspect)
                  : kind === "temple" && sim.seat === 0
                    ? seat.fov + 22.343 * smooth(1.11, 0.412, c.aspect)
                    : kind === "jazz"
                      ? seat.fov + (sim.seat === 0 ? 37 : 20) * smooth(1.36, 0.44, c.aspect)
                      : kind === "tennis"
                        ? seat.fov +
                          (sim.seat === 2 ? 8 * smooth(1.7, 1.195, c.aspect) : 0) +
                          25.1 * smooth(1.19, 0.413, c.aspect)
                        : kind === "balloon"
                          ? seat.fov + 18 * smooth(0.92, 0.457, c.aspect)
                          : kind === "symphony"
                            ? seat.fov + 28 * smooth(1.32, 0.49, c.aspect)
                            : kind === "musicbox"
                              ? seat.fov + 40 * smooth(1.237, 0.406, c.aspect)
                              : kind === "butterfly"
                                ? Math.max(seat.fov, (360 / Math.PI) * Math.atan(0.321 / c.aspect))
                                : seat.fov + 11 * smooth(0.89, 0.418, c.aspect)
        : kind === "transit" || (kind === "rail" && sim.seat === 1) || sim.onDeck
          ? Math.max(78, (360 / Math.PI) * Math.atan(0.629 / c.aspect))
          : kind === "tea" && atBao(sim.p)
            ? 73 + 27 * smooth(1.13, 0.411, c.aspect)
            : kind === "stars"
              ? 61.5 + 24 * smooth(1, 0.405, c.aspect)
              : kind === "stands"
                ? 42
                : kind === "fireworks"
                  ? Math.min(119, Math.max(55.986, (360 / Math.PI) * Math.atan(0.695 / c.aspect)))
                  : 66) / this.photoZoom;
  }
  private regattaView(dt: number) {
    const s = this.sim,
      c = this.view.camera,
      race = s.regatta,
      q = race.player;
    const { x, z, yaw, heel } = q;
    const y = s.ground - 0.716;
    if (this.trip !== s.trip) {
      this.trip = s.trip;
      this.orbit = this.bias = this.cooldown = 0;
    }
    if (!this.photo && !this.dragging && this.cooldown <= 0 && race.active) {
      this.orbit *= Math.exp(-dt * 2.448);
      this.bias *= Math.exp(-dt * 1.712);
    }
    this.cooldown -= dt;
    const tall = smooth(1.48, 0.445, c.aspect);
    const speed = Math.min(1, q.speed / 12);
    const onboard = s.seat === 1,
      side = s.seat === 2,
      heli = s.seat === 3;
    const orbiting = race.phase === "ready" || race.phase === "countdown" || race.finished;
    const a = race.finished
      ? smooth(0, 2.634, race.finishTime)
      : race.phase === "ready"
        ? 1
        : smooth(0, 2.77, race.countdown);
    const neutral = yaw + 0.161 - 0.081 * tall;
    const launch = race.finished
      ? 2.441 + Math.sin(race.finishTime * 0.189) * 0.496
      : 2.766 + 0.184 * Math.sin(race.clock * 0.294);
    const view = heli ? yaw + 0.173 : side ? yaw + 1.337 : neutral + a * launch;
    let fov = 52.146 + 6.49 * speed + tall * 17.037;
    if (onboard) {
      const shift = -1.264;
      this.yaw = yaw + this.orbit + 0.037;
      this.pitch = clamp(this.bias - 0.033, -1.361, 1.411);
      c.position.set(
        x + shift * Math.cos(yaw) + 1.103 * Math.sin(yaw),
        y + 1.565 - 0.584 * heel,
        z + shift * Math.sin(yaw) - 1.103 * Math.cos(yaw),
      );
      fov = 82 + 25 * tall;
    } else {
      this.yaw = view + this.orbit;
      const distance = heli ? 62 + 24 * tall : side ? 11.917 + 1.941 * tall : 13.798 + 1.87 * speed + 1.742 * a;
      const base = heli ? -0.864 : side ? -0.023 : -0.201 + a * 0.157;
      const pitch = clamp(base + this.bias, -1.417, 0.281);
      const rise = heli ? 1.037 : side ? 3.338 : 3.039 - 0.811 * speed + (-0.528 + 0.647 * tall) * a;
      const above = Math.max(0.784, rise - distance * Math.sin(pitch));
      const l = distance * Math.cos(pitch);
      const u = -Math.sin(this.yaw),
        v = Math.cos(this.yaw);
      const sway = orbiting && !this.photo ? 0.074 * Math.sin(race.clock * 0.717) : 0;
      c.position.set(x + u * l, y + above + sway, z + v * l);
      this.pitch = Math.atan2(rise - above, l) - (side ? 0.024 : 0);
      if (heli) fov = 54.492 + 13 * tall;
    }
    c.rotation.set(this.pitch, -this.yaw, onboard ? 0.263 * heel : 0, "YXZ");
    c.fov = (2 * Math.atan(Math.tan((fov * Math.PI) / 360) / this.photoZoom) * 180) / Math.PI;
  }
  private floatingView(dt: number) {
    const c = this.view.camera;
    const { seat, pool: q } = this.sim;
    const { x, z, y } = q;
    const tall = smooth(1.244, 0.431, c.aspect);
    if (!this.photo && !this.dragging && this.cooldown <= 0 && q.speed > 1.104) {
      this.bias *= Math.exp(-dt * 1.433);
      this.orbit *= Math.exp(-dt * 1.816);
    }
    this.cooldown -= dt;
    const fp = seat === 1;
    this.yaw = q.yaw + this.orbit + (seat === 2 ? Math.PI : 0);
    let fov = 54.732 + 16.1 * tall;
    if (fp) {
      c.position.set(x - 0.196 * Math.cos(q.yaw), y + 1.057, z - 0.196 * Math.sin(q.yaw));
      this.pitch = clamp(-0.119 + this.bias, -1.327, 1.076);
      fov = 74.491 + 19.43 * tall;
    } else {
      const roof = seat === 3,
        portrait = seat === 2;
      const pitch = clamp((roof ? -1.101 : portrait ? -0.141 : -0.326) + this.bias, -1.403, 0.111);
      const distance = roof ? 13.568 + 5.91 * tall : portrait ? 4.91 : 4.253 + 1.197 * tall;
      const length = distance * Math.cos(pitch);
      const u = x - length * Math.sin(this.yaw),
        v = z + length * Math.cos(this.yaw);
      const above = Math.max(
        Math.abs(u - bluePool.x) - bluePool.width * 0.5,
        Math.abs(v - bluePool.z) - bluePool.depth * 0.5,
      );
      const h = Math.max(0.814, 0.633 - distance * Math.sin(pitch), smooth(-1.246, 1.914, above) * 4.02);
      c.position.set(u, y + h, v);
      this.pitch = pitch + Math.atan2(0.633 - distance * Math.sin(pitch) - h, length);
      if (portrait) fov -= 11.946;
    }
    c.rotation.set(this.pitch, -this.yaw, fp ? -q.lean * 0.039 : 0, "YXZ");
    c.fov = (2 * Math.atan(Math.tan((fov * Math.PI) / 360) / this.photoZoom) * 180) / Math.PI;
  }
  private soaringView(dt: number) {
    const s = this.sim,
      q = s.glider,
      c = this.view.camera;
    if (this.trip !== s.trip) {
      this.orbit = this.bias = this.cooldown = 0;
      this.trip = s.trip;
    }
    const fp = s.seat === 1 && !this.photo;
    const tall = smooth(1.36, 0.444, c.aspect);
    const wide = s.seat === 2;
    const dash = clamp(q.speed / 32);
    this.cooldown -= dt;
    if (!this.photo && !this.dragging && this.cooldown <= 0) {
      this.orbit = approach(this.orbit, 0, 3.3, dt);
      this.bias = approach(this.bias, 0, 2.221, dt);
    }
    const heading = q.yaw + this.orbit;
    this.yaw = heading;
    if (fp) {
      this.pitch = this.bias - 0.224 + q.pitch * 0.522;
      const b = -q.bank * 0.372;
      const side = -0.653 * Math.sin(b),
        nose = 0.187;
      c.position.set(
        q.x + side * Math.cos(q.yaw) + nose * Math.sin(q.yaw),
        q.y + 0.739 * Math.cos(b),
        q.z + side * Math.sin(q.yaw) - nose * Math.cos(q.yaw),
      );
      this.roll = -q.bank * 0.367;
    } else {
      this.pitch = this.bias - (wide ? 0.347 : 0.304) + 0.178 * q.pitch;
      const distance = (wide ? 27.672 : 17.336) + 2.14 * dash + 9.839 * tall;
      const off = Math.cos(this.pitch) * distance;
      const x = q.x - Math.sin(heading) * off,
        z = q.z + Math.cos(heading) * off;
      const altitude = q.y + 3.875 + 0.437 * tall - Math.sin(this.pitch) * distance;
      const near = height(x, z) + 3;
      c.position.set(x, Math.max(near, altitude), z);
      this.roll = -q.bank * 0.088;
    }
    c.rotation.set(this.pitch, -this.yaw, this.roll, "YXZ");
    const fov = (fp ? 79.713 : wide ? 49.576 : 54.536) + dash * 4.86 + tall * (fp ? 16.66 : 13.747);
    c.fov = (2 * Math.atan(Math.tan((fov * Math.PI) / 360) / this.photoZoom) * 180) / Math.PI;
  }
  private boating(dt: number) {
    const sim = this.sim,
      cam = this.view.camera;
    const first = this.first && !this.photo;
    this.cooldown -= dt;
    if (!this.photo && !this.dragging && this.cooldown < 0 && Math.abs(sim.speed) > 0.374) {
      this.orbit = approach(this.orbit, 0, 2.871, dt);
      this.bias = approach(this.bias, 0, 2.1, dt);
    }
    this.yaw += wrap(sim.yaw + this.orbit - this.yaw) * (1 - Math.exp(-dt * (first ? 22.5 : 8.94)));
    this.pitch = approach(this.pitch, clamp(this.bias - (first ? 0.103 : 0.236), -1.331, 1.175), 12.67, dt);
    const x = Math.sin(this.yaw),
      z = -Math.cos(this.yaw);
    const h = sim.ground + 1.463 + 0.042 * Math.sin(this.time * 2.137);
    if (first) {
      cam.position.set(sim.p.x - 0.312 * Math.cos(sim.yaw), h, sim.p.z - 0.312 * Math.sin(sim.yaw));
    } else {
      const length = (this.photo ? 5.48 : 7.64) + smooth(1.107, 0.478, cam.aspect) * 1.82;
      const horizontal = Math.cos(this.pitch) * length;
      cam.position.set(
        sim.p.x - x * horizontal,
        Math.max(h - Math.sin(this.pitch) * length, sim.ground + 0.438),
        sim.p.z - z * horizontal,
      );
    }
    cam.rotation.set(this.pitch, -this.yaw, 0.011 * Math.cos(this.time * 2.137), "YXZ");
    cam.fov = (first ? 73 : 57.92) / this.photoZoom;
  }
  private flightView(dt: number) {
    const s = this.sim,
      f = s.flight!,
      cam = this.view.camera;
    const fp = this.first && !this.photo;
    this.cooldown -= dt;
    if (!this.photo && !this.dragging && this.cooldown < 0 && s.speed > 1) {
      this.orbit = approach(this.orbit, 0, 2.67, dt);
      this.bias = approach(this.bias, 0, 1.688, dt);
    }
    this.yaw += wrap(s.yaw + this.orbit - this.yaw) * (1 - Math.exp(-dt * (fp ? 29 : 10.15)));
    const tall = smooth(1.171, 0.431, cam.aspect);
    const lift = smooth(4, 78, f.altitude);
    const y = f.altitude + 1.736;
    this.pitch = approach(
      this.pitch,
      clamp(this.bias - (fp ? 0.13 : 0.207) - lift * (fp ? 0.208 : 0.261), -1.531, 1.22),
      10.447,
      dt,
    );
    this.roll = approach(this.roll, (fp ? 0.69 : 0.186) * f.roll, 5.6, dt);
    if (fp) {
      cam.position.set(
        s.p.x + Math.sin(s.yaw) * 1.199,
        y + 0.026 * Math.sin(this.time * 2.7),
        s.p.z - Math.cos(s.yaw) * 1.199,
      );
    } else {
      const d = (this.photo ? 13.36 : 16.85) + tall * 7.118;
      const pitch = Math.min(this.pitch, Math.asin(clamp((f.altitude + 1.321) / d)));
      const u = Math.cos(pitch) * d;
      cam.position.set(s.p.x - u * Math.sin(this.yaw), y - d * Math.sin(pitch) + 0.721, s.p.z + u * Math.cos(this.yaw));
    }
    cam.rotation.set(this.pitch, -this.yaw, this.roll, "YXZ");
    cam.fov = (fp ? 74.31 : 54.68 + tall * 15.03) / this.photoZoom;
  }
  private follow(dt: number) {
    const sim = this.sim;
    if (this.trip !== "none") this.resetCamera();
    const cam = this.view.camera,
      p = sim.p;
    const speed = Math.abs(sim.speed);
    const riding = sim.riding;
    const fp = this.first && !this.photo;
    const v = clamp(speed / 22);
    this.blend = clamp(this.blend + dt * 1.039);
    this.cooldown -= dt;
    if (!this.photo && !this.dragging && this.cooldown <= 0 && speed > 0.26) {
      this.orbit = approach(this.orbit, 0, 3.591, dt);
      this.bias = approach(this.bias, 0, 2.256, dt);
    }
    this.desiredYaw = sim.yaw + this.orbit;
    this.yaw +=
      wrap(this.desiredYaw - this.yaw) * (1 - Math.exp(-dt * (this.dragging || fp ? 32 : riding ? 9.52 : 14.153)));
    const x = Math.sin(this.yaw),
      z = -Math.cos(this.yaw);
    const rise = sim.afloat ? 0 : ridingLevel(p, p.x + x * 3.77, p.z + z * 3.77) - ridingLevel(p);
    const slope = Math.atan2(rise, 3.77);
    const frame = !this.photo && !this.dragging && this.cooldown <= 0 ? this.football.framing(p.x, p.z) : 0;
    this.overPitch = this.photo ? 0 : approach(this.overPitch, frame, 4.861, dt);
    const tall = fp && riding ? smooth(1.03, 0.445, cam.aspect) : 0;
    this.pitch = approach(
      this.pitch,
      this.bias -
        this.overPitch * (fp ? 0.219 : 0.437) +
        slope * (fp ? 0.946 : 0.54) +
        (fp ? (riding ? -0.146 + 0.089 * tall : -0.067) : -0.154 - 0.054 * v),
      this.dragging ? 24 : fp ? 18.628 : 9.77,
      dt,
    );
    const ground = sim.ground;
    const bob = sim.afloat
      ? 0.039 * Math.sin(this.time * 2.367)
      : riding
        ? Math.sin(this.time * 10.37) * 0.004 * Math.min(1, speed / 3)
        : Math.sin(sim.phase * 2) * 0.037 * clamp(speed / 2);
    const bend = sim.chute;
    const y =
      ground +
      (fp ? 1.617 : sim.afloat ? 1.436 : riding ? 1.366 : 1.392) +
      bob * (1 - bend) -
      bend * (fp ? 0.623 : 0.313);
    this.height = approach(this.height, y, 24, dt);
    this.roll = approach(this.roll, -sim.steering * v * (fp ? 0.065 : 0.033), 5.8, dt);
    let tight = 0,
      crest = 0;
    if (fp) {
      if (riding) {
        const dx = Math.sin(sim.yaw),
          dz = -Math.cos(sim.yaw);
        const grade = sim.afloat
          ? 0.041
          : Math.atan2(
              ridingLevel(p, p.x + dx * 0.689, p.z + dz * 0.689) - ridingLevel(p, p.x - dx * 0.689, p.z - dz * 0.689),
              1.378,
            );
        const shift = 1.55 * Math.sin(grade) + 0.147;
        const lean = sim.steering * clamp(speed / 7);
        const side = lean * (sim.afloat ? 0.137 : 0.226);
        const h = 1.591 * Math.cos(grade) - 0.127 * Math.sin(grade) + bob - 0.042 * lean * lean;
        cam.position.set(p.x - dx * shift - dz * side, ground + h, p.z - dz * shift + dx * side);
      } else cam.position.set(p.x + 0.079 * x, Math.max(this.height, ground + 1.421 - 0.61 * bend), p.z + 0.079 * z);
    } else {
      const range = this.photo ? 4.12 : sim.afloat ? 6.56 + 0.826 * v : riding ? 5.682 + 0.426 * v : 4.381;
      const horizontal = Math.cos(this.pitch);
      const dx = -x * horizontal - z * 0.289 * this.overPitch,
        dz = -z * horizontal + x * 0.289 * this.overPitch;
      let dy = -Math.sin(this.pitch) + (sim.afloat ? 0.021 : 0.095);
      if (!sim.afloat && p.x > 2810) {
        const ray = dy;
        for (let along = 0.92; along < range + 0.64; along += 0.712) {
          const surface = ridingLevel(p, p.x + dx * along, p.z + dz * along);
          dy = Math.max(dy, (surface + 0.853 - this.height) / along);
        }
        crest = Math.atan2(dy - 0.095, horizontal) - Math.atan2(ray - 0.095, horizontal);
      }
      let free = range;
      for (let t = 0.197; t < range; t += 0.157) {
        if (sim.obstruction(p.x + t * dx, this.height + t * dy, p.z + t * dz)) {
          free = Math.max(0.073, t - 0.161);
          break;
        }
      }
      this.tether = Math.min(free, approach(this.tether, free, 8, dt));
      const d = this.tether;
      tight = this.photo ? 0 : 1 - smooth(1, 4.6, d);
      const cx = p.x + dx * d,
        cz = p.z + dz * d;
      cam.position.set(
        cx,
        Math.max(this.height + dy * d + 0.377 * tight, sim.afloat ? -1.442 : ridingLevel(p, cx, cz) + 0.27),
        cz,
      );
    }
    let tunnel = 0;
    if (sim.afloat && !fp) {
      tunnel = bridge(cam.position.x, cam.position.z);
      cam.position.y = Math.min(cam.position.y, 3.7 - tunnel * 3.393);
    }
    const adaptive = !fp && !this.photo && !sim.afloat;
    const focus = adaptive && !this.dragging && this.cooldown < 0 ? skylineView(p.x, p.z, x, z) * (1 - tight) : 0;
    this.liftView = adaptive ? approach(this.liftView, focus, 2.894, dt) : 0;
    cam.rotation.set(
      this.pitch - crest - 0.091 * tight + tunnel * 0.127 + this.liftView * 0.126,
      -this.yaw,
      this.roll,
      "YXZ",
    );
    cam.fov =
      (this.photo
        ? 56 / this.photoZoom
        : fp
          ? 71 + 5 * v + 27.43 * tall
          : 57.7 + 6.28 * v + 15 * tight + 7.3 * this.liftView) + (cam.aspect < 1 ? 7 : 0);
    if (this.blend < 1) {
      const t = smooth(0, 1, this.blend);
      cam.position.lerp(this.titlePos, 1 - t);
      cam.quaternion.slerp(this.titleLook, 1 - t);
    }
    const visible = fp || this.tether > (this.photo ? 1.12 : 1.95);
    this.hero.root.visible = this.photoSubject && visible;
    this.hero.vehicle.visible = this.photoSubject && (riding ? visible : !!sim.parked);
    if (!fp && this.blend > 0.84) this.view.light.focus.value.set(p.x, ground + 1.18, p.z, 1);
  }
  tick(dt: number, playing: boolean, menu: boolean, input: Control, settings: Settings, clock?: number) {
    const { sim, view, hero } = this;
    const step = playing || menu || this.jam >= 0 ? dt : 0;
    const byBus = sim.trip === "bus";
    if (byBus && playing) this.time += sim.catchBus(this.time, !settings.time);
    this.time += step;
    const time = this.time;
    if (step || clock === undefined) this.performanceTime = clock ?? time;
    if (byBus && step) this.life.drive(step, time);
    view.light.focus.value.w = 0;
    view.focusDepth = sim.trip === "butterfly" ? 0.561 : 0;
    this.train.tick(time, sim.trip === "rail" && sim.seat === 1);
    sim.transit.tick(time);
    this.cable.tick(time);
    this.air.update(time);
    sim.baggage.advance(step, sim.p, sim.ride ? 0.692 : 0.357);
    this.districts.toyPlanes(time);
    this.districts.platter(time);
    this.districts.juicer(time);
    this.districts.swallows(time);
    moveFleet(this.fleet, time);
    if (playing) {
      if (input.look || input.tilt) this.look(input.look * dt, (input.tilt ?? 0) * dt);
      if (
        sim.trip !== "none" &&
        !sim.paddling &&
        !sim.racing &&
        !sim.golfing &&
        !sim.playingTennis &&
        !sim.inClub &&
        !sim.diving &&
        !sim.gliding &&
        !sim.floating &&
        !sim.sailing &&
        !sim.onDeck &&
        (input.steer || input.throttle)
      )
        this.look(input.steer * dt * 1.617, input.throttle * dt);
      if (sim.onDeck) sim.deckLook = this.orbit;
      sim.update(input, settings, dt, time, clock);
      if (sim.inClub) sim.jazz.update(clock ?? time);
    }
    const { rock, rise } = this.districts.swan(sim, time, this.photoSubject);
    if (menu) {
      this.title();
      hero.vehicle.visible = hero.root.visible = true;
      hero.place(spawn, 0, true, 0, 0, 0, time, false);
    } else if (this.jam >= 0) {
      const stage = specialRoom(this.jam),
        room = venues[this.jam];
      const cam = view.camera;
      const portrait = smooth(1.35, 0.468, cam.aspect);
      hero.vehicle.visible = hero.root.visible = false;
      if (stage) {
        const seat = stage.view(time);
        const depth = 4.013 + portrait * 2.143;
        const framing = (2 * Math.atan(3.268 / (depth * cam.aspect)) * 180) / Math.PI;
        cam.position.set(seat.x, seat.y, seat.z + portrait * 2.143);
        cam.rotation.set(seat.pitch - 0.047 * portrait - 0.086 * smooth(1.826, 2.21, cam.aspect), -seat.yaw, 0, "YXZ");
        cam.fov = Math.max(seat.fov, framing);
      } else {
        cam.position.set(room.x + 2 - room.depth + 5.617 + portrait * 1.734, 2.483, room.z);
        cam.rotation.set(-0.382 - 0.101 * portrait, Math.PI / 2, 0, "YXZ");
        cam.fov = 57.413 + portrait * 10.3;
      }
    } else if (sim.gliding) {
      hero.vehicle.visible = hero.root.visible = false;
      this.soaringView(dt);
    } else if (sim.diving) {
      hero.vehicle.visible = hero.root.visible = false;
      const dive = sim.dive,
        cam = view.camera;
      this.yaw = dive.yaw + this.orbit;
      this.pitch = clamp(dive.pitch + this.bias, -1.564, 1.564);
      cam.position.set(reefCenter.x + dive.x, reefCenter.y + dive.y, reefCenter.z + dive.z);
      cam.rotation.set(this.pitch, -this.yaw, 0.0063 * Math.sin(dive.beat * 6.283), "YXZ");
      cam.fov =
        (2 *
          Math.atan(Math.tan(((64.479 + smooth(1.21, 0.41, cam.aspect) * 29.351) * Math.PI) / 360) / this.photoZoom) *
          180) /
        Math.PI;
      if (!this.photo) dive.aim(cam.fov, cam.aspect);
    } else if (sim.sailing) {
      hero.vehicle.visible = hero.root.visible = false;
      this.regattaView(dt);
    } else if (sim.racing) {
      hero.vehicle.visible = hero.root.visible = false;
      this.raceView(dt);
    } else if (sim.floating) {
      hero.vehicle.visible = hero.root.visible = false;
      this.floatingView(dt);
    } else if (sim.paddling) {
      this.boating(dt);
      hero.root.visible = false;
      hero.vehicle.visible = this.photoSubject && (!this.first || this.photo);
      hero.pedal(sim.p, rise, sim.yaw, sim.phase, sim.steering, rock);
    } else if (sim.trip !== "none") {
      hero.vehicle.visible = hero.root.visible = false;
      this.panorama(dt);
    } else if (sim.flight) {
      hero.vehicle.visible = hero.root.visible = false;
      this.flightView(dt);
    } else {
      this.follow(dt);
      hero.place(
        sim.p,
        sim.yaw,
        sim.riding,
        Math.abs(sim.speed),
        sim.steering,
        sim.phase,
        time,
        sim.brake,
        this.first && !this.photo,
        sim.wheelSpin,
        sim.afloat,
        sim.parked,
        sim.chute,
      );
    }
    const v = view.light;
    const p = menu ? spawn : sim.p;
    this.cockpit.update(sim, sim.flying && !menu && this.first && !this.photo, time);
    this.helicopter.update(sim, time, !menu && this.photoSubject && (!this.first || this.photo));
    this.districts.marinas(time, menu ? -1 : sim.marina);
    const eye = view.camera.position;
    const ships = this.closeBoats;
    ships.length = 0;
    for (const vessel of this.fleet) {
      if ((vessel.x - eye.x) ** 2 + (vessel.z - eye.z) ** 2 < 172 ** 2) ships.push(vessel);
    }
    if (ships.length > 4)
      ships.sort((a, b) => (a.x - eye.x) ** 2 + (a.z - eye.z) ** 2 - (b.x - eye.x) ** 2 - (b.z - eye.z) ** 2);
    const boats = v.vessels.value;
    boats.fill(0);
    for (let i = 0; i < Math.min(ships.length, 4); i++) {
      const { x, z, yaw, size } = ships[i];
      boats[i * 4] = x;
      boats[i * 4 + 1] = z;
      boats[i * 4 + 2] = yaw;
      boats[i * 4 + 3] = size;
    }
    if (sim.sailing && !menu) {
      const racers = sim.regatta.boats;
      for (const boat of racers) {
        const i = boat.id * 4;
        boats[i] = boat.x;
        boats[i + 1] = boat.z;
        boats[i + 2] = Math.PI * 0.5 - boat.yaw;
        boats[i + 3] = this.photo && !this.photoSubject && !boat.id ? 0 : 7.681 * Math.min(1, boat.speed / 6);
      }
    }
    if ((sim.afloat || sim.paddling || (sim.sailing && this.photoSubject)) && !menu) {
      v.wake.value.set(
        p.x,
        p.z,
        sim.yaw + (sim.paddling && sim.speed < 0 ? Math.PI : 0),
        Math.min(1, Math.abs(sim.speed) / (sim.paddling ? 4.5 : 15)),
      );
    } else v.wake.value.w = -1;
    v.lightsOn.value =
      !menu &&
      this.jam < 0 &&
      sim.venue < 0 &&
      sim.riding &&
      !sim.flying &&
      (sim.trip === "none" || sim.racing) &&
      this.photoSubject
        ? (0.18 + v.dark.value * 0.89) * (sheltered(p) && !sim.racing ? 0.414 : 1)
        : 0;
    v.lampAt.value.set(p.x, sim.ground + (sim.racing ? 0.827 : 1.164), p.z);
    v.lampDir.value.set(Math.sin(sim.yaw), -0.189, -Math.cos(sim.yaw)).normalize();
    v.observatory.value = !menu && sim.trip === "stars" ? smooth(0.0, 0.62, sim.tripTime) : 0;
    v.wet.value = menu || sim.trip === "stars" || sim.trip === "symphony" || sim.inClub || sim.diving ? 0 : sim.wet;
    const cabin = !menu && sim.trip === "airliner" && insideJet(sim.seat);
    this.air.cabin.seat(cabin ? sim.seat : 0, time, this.air.jet);
    view.inCabin = cabin;
    if (cabin) {
      v.readingLight.value.set(eye.x, eye.y + 0.538, eye.z, 0.388 + v.dark.value * 0.491);
    } else if (sim.trip === "control") {
      v.readingLight.value.set(controlDeck.x, controlDeck.level + 3.608, controlDeck.z, 1.624 + v.dark.value * 1.689);
    } else if (sim.trip === "lounge") {
      const angle = sim.visiting!.view(sim.tripTime).yaw;
      v.readingLight.value.set(
        eye.x + 0.57 * Math.sin(angle),
        eye.y + 1.13,
        eye.z - 0.57 * Math.cos(angle),
        1.071 + v.dark.value * 0.524,
      );
    } else if (sim.trip === "serenade" && sim.seat < 4)
      v.readingLight.value.set(3179.517, 72.342, 880.971, 0.961 - v.dark.value * 0.453);
    else if (sim.trip === "rosa" && sim.seat <= 8)
      v.readingLight.value.set(eye.x, eye.y + 1.723, eye.z, 2.12 + 1.621 * v.dark.value);
    else if (sim.trip === "flock" && sim.seat < 3)
      v.readingLight.value.set(eye.x - 0.371, eye.y + 1.863, eye.z - 0.179, 1.202 + 2.173 * v.dark.value);
    else if (sim.trip === "windmill" && sim.seat < 3)
      v.readingLight.value.set(eye.x + 0.81, eye.y + 1.247, eye.z - 0.349, 2.127 + 1.229 * v.dark.value);
    else if (sim.trip === "temple") v.readingLight.value.set(3006.121, 105.33, -960.283, 0.657 + v.dark.value * 0.671);
    else if (sim.trip === "butterfly")
      v.readingLight.value.set(eye.x - 0.89, eye.y + 1.741, eye.z - 0.611, 0.441 + v.dark.value * 0.328);
    else if (sim.trip === "musicbox")
      v.readingLight.value.set(
        eye.x * 0.18 + foundry.x * 0.82,
        11.751,
        foundry.z + 10.273,
        1.217 + v.dark.value * 1.862,
      );
    else if (sim.trip === "terrace" && inCoastLift(eye, eye.y))
      v.readingLight.value.set(eye.x, eye.y + 1.279, eye.z, 0.923 + v.dark.value * 1.216);
    else if (sim.trip === "transit") v.readingLight.value.set(eye.x, eye.y + 0.92, eye.z, 0.53 + v.dark.value * 0.461);
    else if (sim.sailing) v.readingLight.value.set(p.x + 1.551, 3.017, p.z - 1.477, 0.546 + 1.714 * v.dark.value);
    else if (sim.floating) v.readingLight.value.set(p.x + 1.014, sim.pool.y + 2.761, p.z - 1.465, 1.076 * v.dark.value);
    else if (sim.golfing)
      v.readingLight.value.set(
        sim.golf.green.x + sim.golf.ball.x,
        puttingLevel + 3.186,
        sim.golf.green.z + sim.golf.ball.z,
        v.dark.value * 0.941,
      );
    else if (sim.trip === "fetch") {
      const q = runAt(this.performanceTime);
      v.readingLight.value.set(
        discPark.x + q.x + 0.593,
        1.453 + q.height,
        discPark.z + q.z + 1.537,
        0.101 + v.dark.value * 0.618,
      );
    } else if (sim.trip === "otters")
      v.readingLight.value.set(
        eye.x - 0.674,
        0.733,
        sim.seat === 0 ? 445.46 : 447.17,
        0.298 + (sim.seat === 3 ? 2.554 : 1.546) * v.dark.value,
      );
    else if (Math.abs(eye.x - campfire.x) < 16 && Math.abs(eye.z - campfire.z) < 16)
      v.readingLight.value.set(
        campfire.x,
        1.29,
        campfire.z,
        (0.197 + v.dark.value * (0.646 + 0.162 * Math.sin(11 * time) + 0.091 * Math.sin(25 * time))) *
          (1 - 0.691 * sim.wet),
      );
    else if (sim.playingTennis) v.readingLight.value.set(p.x, 5.987, p.z - 11, 0.751 * v.dark.value);
    else if (sim.racing) v.readingLight.value.set(p.x, 3.887, p.z + 1.174, v.dark.value * 0.817);
    else if (this.jam === 3) v.readingLight.value.set(eye.x, eye.y + 1.66, eye.z - 3.726, 0.791 + v.dark.value * 0.896);
    else v.readingLight.value.w = 0;
    const clearance = eye.y - height(eye.x, eye.z);
    view.camera.near =
      sim.trip === "airliner"
        ? insideJet(sim.seat)
          ? 0.166
          : 1.498
        : sim.gliding
          ? sim.seat === 1
            ? 0.087
            : 0.87
          : sim.playingTennis
            ? 0.781
            : sim.onDeck ||
                sim.visiting ||
                sim.trip === "transit" ||
                (sim.trip === "pelican" && sim.seat !== 3) ||
                (sim.trip === "rail" && sim.seat === 1) ||
                this.jam >= 3
              ? 0.082
              : clamp((clearance - 4) * 0.024, 0.085, this.first && !this.photo ? 0.454 : sim.flying ? 5.67 : 0.811);
    view.musicStand(sim.inClub && !this.photo, sim.jazz.playing, dt);
    view.camera.updateProjectionMatrix();
    const shades = view.contacts;
    shades.reset(eye);
    if (hero.root.visible && (!sim.afloat || menu)) {
      const actor = hero.root.position;
      if (!sim.ride && !menu)
        shades.stamp(actor.x, actor.z, hero.root.rotation.y, 0.942, 1.177, 0.547, actor.y - 0.048);
      if (sim.ride || menu || sim.parked) {
        const bike = hero.vehicle.position;
        shades.stamp(bike.x, bike.z, hero.vehicle.rotation.y, 1.144, 2.841, 0.674, bike.y - 0.048);
      }
    }
    this.helicopter.shadows(shades, sim);
    this.air.shadows(time);
    this.air.tug(sim.baggage, time, eye);
    this.districts.crowd(time, p);
    this.districts.carp(time, p);
    this.districts.funicular(sim);
    this.districts.flyingClub(sim, time);
    this.districts.poolside(sim, time, this.photo, this.photoSubject && !menu);
    this.districts.soaring(sim, this.photo, this.photoSubject && !menu);
    this.districts.belfry(sim);
    if (sim.golfing && !this.photo)
      v.focus.value.set(
        sim.golf.green.x + sim.golf.ball.x,
        puttingLevel + 0.349,
        sim.golf.green.z + sim.golf.ball.z,
        2,
      );
    this.districts.putting(sim, time, this.photo);
    this.districts.court(sim, time, this.photo);
    this.districts.athletics(time, p);
    this.districts.training(time, p);
    this.districts.sunfin(time);
    this.districts.weatherVane(time);
    this.districts.ballgame(this.performanceTime, p);
    this.districts.practice(this.performanceTime, p);
    this.districts.kingfisher(this.performanceTime);
    this.districts.blower(this.performanceTime);
    this.districts.welding(this.performanceTime, eye, shades);
    this.districts.rink(time, p, this.performanceTime);
    for (const update of this.districts.penguins) update(this.performanceTime, p);
    this.streetPiano.tick(time, sim);
    this.hillChimes.tick(time, sim, this.view.light.hillNotes.value, playing);
    this.cats.tick(sim, playing ? step : 0, time);
    this.air.dog.tick(sim, playing ? step : 0, time);
    this.football.tick(sim, playing ? step : 0);
    this.call(sim);
    this.districts.portside(time, sim.clockHour);
    this.race.tick(sim, time, !menu && this.photoSubject, this.photo);
    this.cycling.tick(time, p, sim.wet, sim.clockHour);
    this.life.tick(
      step,
      time,
      p,
      menu,
      byBus,
      sim.flying || sim.afloat || !!sim.p.under || !!sim.p.overpass || sim.trip !== "none",
    );
    this.scenery.prepare(view.camera.position, this.blend < 0.1);
    this.districts.updateHarbor(time, sim.clockHour, sim.trip === "wheel" ? sim.cart : undefined);
    this.districts.spray(time, p);
    this.districts.fountains(time);
    this.districts.orrery(time);
    this.districts.birds(time);
    view.light.rhythm.value = this.performanceTime;
    this.districts.starlight.tick(this.performanceTime);
    this.districts.locomotive(this.performanceTime, sim.clockHour);
    this.districts.akebono(this.performanceTime);
    this.districts.squareClock(this.performanceTime, sim.clockHour);
    this.districts.roaster(this.performanceTime);
    this.districts.freight(this.performanceTime);
    this.districts.harborCranes(this.performanceTime);
    this.districts.mobiles(time, p);
    this.districts.stevedores(this.performanceTime);
    this.districts.reef(time, p);
    this.districts.orchard(time);
    this.districts.skiff(sim, time);
    this.districts.buskers(sim, this.performanceTime);
    this.districts.mills(sim, this.performanceTime);
    this.districts.sheep(sim.flock);
    this.districts.studio.tick(sim, time);
    this.districts.dragonDance(sim, this.performanceTime);
    this.districts.campus(sim, time, this.jam === 3);
    this.districts.hothouse(sim, time);
    this.districts.commuter(sim, time, sim.cabView);
    this.districts.terminal(sim, this.performanceTime);
    this.districts.albaClock(sim.clockHour);
    this.districts.hallClocks(sim.clockHour);
    this.districts.luna(time);
    this.districts.sweets(this.performanceTime);
    this.districts.records(this.performanceTime);
    this.districts.fm(this.performanceTime);
    this.districts.hotel(sim.clockHour);
    this.districts.terrace(sim, this.performanceTime);
    this.districts.signalClock(this.performanceTime, sim.clockHour);
    this.districts.schoolClock(sim.clockHour);
    this.districts.spinner(time);
    this.districts.mural.tick();
    this.air.interior(time, sim.hour);
    this.districts.gears(this.performanceTime);
    this.districts.umbrellas(time, sim.wet);
    this.districts.bells(time, sim.wet);
    this.districts.gramophone(time);
    this.districts.models(time);
    this.districts.quay(time);
    this.districts.schooner(time, this.train.x);
    this.districts.engine(this.performanceTime);
    this.air.drill(this.performanceTime);
    for (const crane of this.districts.cranes) crane(time, sim.clockHour);
    this.districts.splash(time, p, Math.abs(sim.speed));
    this.districts.turnVases(time);
    this.districts.washers(time);
    this.districts.freewheel(time);
    this.districts.sprinklers(time, sim.clockHour, sim.wet);
    this.districts.moorings(time);
    this.districts.sailboats(sim, time, this.photo, this.photoSubject && !menu);
    this.districts.orchestra(sim, this.performanceTime);
    this.districts.balloons(sim, this.performanceTime);
    this.districts.motors(this.performanceTime, p.x, p.z);
    this.districts.coaster(sim, time);
    this.districts.otters(this.performanceTime);
    this.districts.guitar(this.performanceTime);
    this.districts.wedding(this.performanceTime);
    this.districts.bunny(this.performanceTime);
    this.districts.beetle(this.performanceTime);
    this.districts.fetchDog(this.performanceTime);
    this.districts.fireflies();
    this.districts.slalom(time);
    this.districts.polish(this.performanceTime);
    this.districts.park(time, p.x, p.z);
    this.districts.signals(sim.racing ? sim.trial.countdown : 0, !sim.racing || sim.trial.phase === "lap");
    this.districts.line(!menu && sim.trip === "fishing", sim.fish, sim.tripTime);
    this.districts.recital(!menu && sim.trip === "symphony", this.performanceTime);
    this.districts.club(!menu && sim.inClub, sim.jazz.time);
    this.districts.blueWater(!menu && sim.diving, sim.dive);
    this.districts.lounge(sim, this.performanceTime);
    this.districts.dimSum(this.performanceTime, sim);
    this.districts.kicks(this.performanceTime, time, sim.wet);
    this.districts.blossoms(this.performanceTime, p);
    this.districts.swing(this.performanceTime);
    this.carhop = this.districts.softServe(this.performanceTime, sim.p);
    this.districts.story(this.performanceTime, sim.p);
    this.districts.angler(this.performanceTime, sim.p);
    this.districts.floatSquare(this.performanceTime, sim.wet);
    this.districts.kinetic(this.performanceTime);
    this.districts.gardens(this.performanceTime, sim.clockHour, p, playing ? step : 0);
    this.districts.telescope(time);
    this.districts.bamboo(this.performanceTime);
    this.ducks.tick(sim, time, this.performanceTime);
    this.districts.wharfShow(this.performanceTime, p);
    this.districts.windFarm(time);
    this.districts.organ(this.performanceTime);
    this.districts.gallery.tick(time);
    this.districts.toss(this.performanceTime);
    this.districts.bloom(time);
    this.districts.lightStation(time);
    this.hoops.tick(time, p, sim.wet);
    this.trails.update(view, sim, step, menu);
    this.meadow.update(eye);
    this.rings(p, sim.collected, time, menu || this.photo || this.jam >= 0 || sim.trip !== "none");
    shades.surroundings(this.city);
    shades.finish();
    const mirrors =
      !menu &&
      this.jam < 0 &&
      this.first &&
      !this.photo &&
      sim.ride &&
      !sim.afloat &&
      !sim.flying &&
      sim.trip === "none";
    view.draw(time, menu ? startHour : sim.clockHour, mirrors ? this.hero.vehicle : undefined, sim.yaw);
  }
  get heading() {
    return this.yaw;
  }
  dispose() {
    this.channels.dispose();
    this.districts.studio.dispose();
    this.districts.gallery.dispose();
    this.districts.starlight.dispose();
    this.districts.mural.dispose();
    this.air.dispose();
    this.cockpit.dispose();
    this.hero.dispose();
    this.life.dispose();
    this.scenery.dispose();
    this.view.dispose();
  }
}
