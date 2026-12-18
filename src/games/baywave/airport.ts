import * as T from "three";
import { Fx, Kit, type V } from "./kit";
import { clamp, smooth, TAU } from "./map";
import { iron, railColor, type Scenery } from "./scenery";
import { jetCabin } from "./jet-cabin";
import { searchDog } from "./shepherd";
import { airRescue } from "./air-rescue";
import { rescueDrill } from "./rescue-drill";
import { weatherCourt } from "./weather-court";
import { towerScope } from "./tower-scope";
import { towerVisit } from "./tower-visit";
import { controlRoom } from "./skyport-tower";
import { tugLane } from "./tug-lane";
import { southGate } from "./south-gate";
import { apronBus } from "./apron-bus";
import { apron } from "./apron";
import { Beacons } from "./beacons";
import { Grounds } from "./grounds";
import { airfoil, jetMotion } from "./jet-wings";
import { turbine } from "./jet-works";
import { hangars } from "./hangars";
import { shoreExchange } from "./shore-exchange";
import { flightBoard } from "./flight-board";
import { luggageBelt } from "./baggage";
import { concourse } from "./concourse";
import { skyportHall } from "./skyport-hall";
import { airfield, entry, exit, runway, stands, standX, taxiway, turnRadius } from "./runway";

const shell = 0xf4f5ee,
  ink = 0x22304e,
  ocean = 0x267394,
  orange = 0xff6236,
  steel = 0x6f8396;

export type Flight = {
  x: number;
  y: number;
  z: number;
  yaw: number;
  pitch: number;
  roll: number;
  power: number;
  speed: number;
  departure: number;
  remaining: number;
  duration: number;
};

function airplane(k: Kit, color: number, moving = false) {
  const y = 3.636;
  const loft = [
    [-17.634, 0.046, -0.354],
    [-17.519, 0.35, -0.326],
    [-17.225, 0.715, -0.276],
    [-16.472, 1.063, -0.139],
    [-14.761, 1.594, -0.067],
    [-12, 1.876, 0],
    [9, 1.876, 0],
    [12.916, 1.374, 0.426],
    [15.743, 0.763, 0.86],
    [18.77, 0.223, 1.225],
  ];
  for (let j = 1; j < loft.length; j++) {
    const [z, r, h] = loft[j - 1],
      [z1, r1, h1] = loft[j];
    const segments = 24;
    const point = (i: number, z: number, r: number, h: number): V => [
      Math.sin((i * TAU) / segments) * r,
      y + h + Math.cos((i * TAU) / segments) * r,
      z,
    ];
    for (let i = 0; i < segments; i++) {
      const shade = i >= 7 && i <= 16 ? color : i === 6 || i === 17 ? orange : shell;
      k.quad(point(i, z, r, h), point(i, z1, r1, h1), point(i + 1, z1, r1, h1), point(i + 1, z, r, h), shade, Fx.white);
    }
  }
  k.oval(0, y - 0.357, -17.623, 0.106, 0.115, 0.092, shell);
  for (const side of [-1, 1]) {
    const station = (z: number) => {
      const j = loft.findIndex((p) => p[0] >= z);
      const [a, u, v] = loft[j - 1],
        [b, f, g] = loft[j];
      const t = (z - a) / (b - a);
      return [u + (f - u) * t, v + (g - v) * t];
    };
    const cockpit = [
      [-16.824, -15.935, 0, 0],
      [-16.418, -15.526, 0.845, 0.539],
      [-15.386, -14.841, 1.241, 0.743],
      [-14.252, -14.16, 1.321, 0.923],
    ];
    for (let j = 1; j < cockpit.length; j++) {
      const at = (i: number, v: number): V => {
        const a = cockpit[j - 1],
          b = cockpit[j];
        const u = i / 6;
        const z = (1 - u) * (a[0] * (1 - v) + a[1] * v) + u * (b[0] * (1 - v) + b[1] * v);
        const theta = (1 - u) * (a[2] * (1 - v) + a[3] * v) + u * (b[2] * (1 - v) + b[3] * v);
        const [r, rise] = station(z);
        return [side * (r + 0.036) * Math.sin(theta), y + rise + (r + 0.036) * Math.cos(theta), z];
      };
      for (let i = 0; i < 6; i++) {
        for (let m = 0; m < 3; m++) {
          const a = at(i, m / 3),
            b = at(i + 1, m / 3),
            c = at(i + 1, (m + 1) / 3),
            d = at(i, (m + 1) / 3);
          if (side < 0) k.quad(a, b, c, d, ink, Fx.glass);
          else k.quad(b, a, d, c, ink, Fx.glass);
        }
        for (const v of [0, 1]) k.rod(at(i, v), at(i + 1, v), 0.031, ink, Fx.panel, 5, 0.032, false);
      }
      if (side === 1 || j !== 1) k.rod(at(0, 0), at(0, 1), 0.046, shell, Fx.white, 5);
      if (j === cockpit.length - 1) k.rod(at(6, 0), at(6, 1), 0.042, ink, Fx.panel, 5);
    }
    k.local(0, y, 0, (side * Math.PI) / 2, () => {
      const skin = (h: number) => Math.sqrt(1.876 ** 2 - h * h);
      const band = (x: number, h: number, width: number, extent: number, col: number, fx = Fx.paint, lift = 0.026) => {
        const count = Math.ceil(extent / 0.209);
        const at = (d: number, i: number): V => {
          const a = h + extent * (i / count - 0.5);
          return [x + (d * width) / 2, a, skin(a) + lift];
        };
        for (let i = 0; i < count; i++)
          k.quad(at(-1, i), at(1, i), at(1, i + 1), at(-1, i + 1), col, fx, 1, 1 / count, 0, i / count);
      };
      for (let j = 0; j < 23; j++) {
        const x = (10.363 - j * 0.809) * side;
        const trim = j % 5 === 3 ? 0x7a8695 : 0x606b7f;
        k.oval(x, 0.354, skin(0.354), 0.398, 0.548, 0.078, trim, Fx.panel, 8, 4, -0.19, 0, 0, 0.66);
        k.oval(
          x,
          0.354,
          skin(0.354) + 0.036,
          0.332,
          0.493,
          0.062,
          j % 6 === 4 ? 0xb9b9aa : 0x25506c,
          j % 6 === 4 ? Fx.panel : Fx.glass,
          8,
          4,
          -0.19,
          0,
          0,
          0.66,
        );
      }
      for (const x of [11.314 * side, -8.48 * side]) {
        band(x, -0.053, 0.952, 1.971, steel, Fx.panel);
        band(x, -0.052, 0.864, 1.868, shell, Fx.white, 0.047);
        k.oval(x, 0.358, skin(0.358) + 0.064, 0.244, 0.339, 0.081, ink, Fx.glass, 8, 5, -0.19, 0, 0, 0.67);
        k.box(x + 0.212, -0.097, 1.934, 0.19, 0.056, 0.038, steel, Fx.chrome);
        k.box(x + 0.139, -0.203, 1.937, 0.047, 0.137, 0.031, orange);
        k.box(x - 0.203, -0.191, 1.932, 0.198, 0.094, 0.022, 0x923322, Fx.panel);
      }
      band(side * 6.495, 1.116, 5.798, 0.755, 0xffffff, Fx.directory + 12, 0.018);
      band(side * 6.495, 0.686, 5.798, 0.052, color, Fx.white);
      for (const x of [1.464, 2.277]) {
        const dx = side * x;
        for (const d of [-1, 1]) {
          band(dx + d * 0.327, 0.02, 0.026, 1.341, steel, Fx.panel, 0.014);
          band(dx, 0.02 + d * 0.662, 0.656, 0.029, steel, Fx.panel, 0.014);
        }
      }
    });
    const wing = (
      inner: number,
      outer: number,
      root: number,
      tip: number,
      start: number,
      sweep: number,
      w: number,
      end: number,
    ) => {
      const a: V = [inner * side, root, start],
        b: V = [inner * side, root, start + w];
      const c: V = [outer * side, tip, start + sweep + end],
        d: V = [outer * side, tip, start + sweep];
      const p: V = [a[0], a[1] - 0.486, a[2]],
        q: V = [b[0], b[1] - 0.136, b[2]],
        r: V = [c[0], c[1] - 0.087, c[2]],
        s: V = [d[0], d[1] - 0.19, d[2]];
      const panel = (a: V, b: V, c: V, d: V, tint: number) =>
        side > 0 ? k.quad(a, b, c, d, tint) : k.quad(d, c, b, a, tint);
      panel(a, b, c, d, shell);
      panel(p, s, r, q, 0xaeb9c3);
      panel(a, d, s, p, steel);
      panel(b, q, r, c, steel);
      panel(d, c, r, s, color);
    };
    wing(1.243, 17.57, 2.483, 3.976, -4.033, 11.022, 7.389, 1.891);
    wing(0.431, 7.252, 4.25, 4.676, 12.134, 4.271, 4.861, 1.24);
    airfoil(k, side, color);
    k.oval(side * 18.123, 5.416, 8.467, 0.234, 0.213, 0.334, side < 0 ? 0xff3e39 : 0x45ffd4, Fx.neon, 6, 4);
    const x = side * 5.413;
    k.box(x, 2.696, -1.014, 0.435, 1.751, 2.53, steel, Fx.paint, 0.331);
    k.rod([x, 1.866, -4.682], [x, 1.866, -0.464], 1.21, color, Fx.white, 18, 0.916);
    k.rod([x, 1.866, -4.717], [x, 1.866, -4.441], 1.23, railColor, Fx.chrome, 18);
    if (!moving) turbine(k, x, 1.866, -4.828);
    k.rod([x, 1.866, -1.003], [x, 1.866, 0.686], 0.883, iron, Fx.chrome, 12, 0.464);
    k.oval(side * 2.471, 2.253, -3.396, 0.324, 0.283, 0.325, 0xffe4bd, Fx.neon);
    const fin = [
      [side * 0.165, 4.536, 10.735],
      [side * 0.185, 4.381, 17.67],
      [side * 0.133, 11.087, 18.14],
      [side * 0.146, 11.081, 16.086],
    ] as V[];
    k.quad(fin[0], fin[1], fin[2], fin[3], color);
    k.quad(fin[3], fin[2], fin[1], fin[0], color);
    k.rod([side * 0.164, 5.232, 12.444], [side * 0.149, 10.497, 17.282], 0.317, orange, Fx.paint, 6, 0.206);
  }
  k.box(0, 8.329, 18.067, 0.267, 5.387, 0.114, color, Fx.white, 0.027);
  k.post(0, 5.519, 0, 0.144, 0.207, orange, Fx.neon);
}
function landingGear(k: Kit) {
  for (const x of [0, -3.344, 3.344]) {
    const z = x === 0 ? -10.794 : 2.023;
    k.post(x, 0.499, z, 0.115, 2.118, steel);
    k.rod([x, 0.583, z], [x, 1.863, z + 0.652], 0.077, railColor, Fx.chrome, 7);
    k.post(x, 1.348, z, 0.172, 0.643, 0x999da1, Fx.chrome, 8);
    for (const side of [-1, 1]) {
      const axle = (u: number, v: number, r: number, c: number, fx = Fx.chrome) => {
        k.rod([x + side * u, 0.563, z], [x + side * v, 0.563, z], r, c, fx, 16);
      };
      axle(0.057, 0.431, 0.554, 0x23202b, Fx.rubber);
      axle(0.388, 0.45, 0.338, steel);
      axle(0.413, 0.462, 0.269, ink, Fx.panel);
      axle(0.457, 0.499, 0.169, shell);
      for (let i = 0; i < 6; i++) {
        const a = (i * TAU) / 6;
        k.oval(
          x + side * 0.472,
          0.563 + 0.217 * Math.sin(a),
          z + 0.217 * Math.cos(a),
          0.041,
          0.069,
          0.069,
          shell,
          Fx.chrome,
          5,
          3,
        );
      }
    }
  }
}
function flightLoop(s: Scenery, boards: ReturnType<typeof flightBoard>) {
  const root = new T.Group(),
    k = new Kit();
  airplane(k, 0x1a5ea3, true);
  const motion = jetMotion(s, root);
  s.view.mesh(k, root);
  landingGear(k);
  const gear = s.view.mesh(k, root);
  s.view.scene.add(root);
  const lights = new Beacons();
  for (const d of [-1, 1]) {
    lights.add(18.21 * d, 5.451, 8.442, d < 0 ? 0xff2213 : 0x1eff92, 1.114);
    lights.add(2.471 * d, 2.253, -3.584, 0xfff9cf, 1.477);
  }
  lights.add(0, 5.836, 0, 0xff4c13, 0.938, -1);
  lights.add(0, 11.141, 18.197, 0xfff7ea, 0.763, -1);
  lights.install(s, root);
  const liftoff = -425,
    touchdown = -191;
  const path = new T.CatmullRomCurve3(
    [
      [runway, 0.211, liftoff],
      [runway, 7.38, -504],
      [928, 47, -686],
      [826, 96, -834],
      [611, 142, -951],
      [413, 168, -953],
      [269, 181, -862],
      [153, 195, -333],
      [113, 201, 156],
      [111, 194, 687],
      [319, 147, 979],
      [663, 149, 1034],
      [905, 144, 831],
      [runway, 129, 647],
      [runway, 112, 459],
      [runway, 85, 274],
      [runway, 64, 157],
      [runway, 43, 64],
      [runway, 18, -58],
      [runway, 5, -140],
      [runway, 0.137, touchdown],
    ].map(([x, y, z]) => new T.Vector3(x, y, z)),
  );
  path.arcLengthDivisions = 1824;
  const scope = towerScope(s, path);
  const turn = 8,
    taxi = 39,
    cruise = 63;
  const turning = (Math.PI * turnRadius) / turn;
  const departure = 46.25,
    approach = 55;
  const takeoff = (2 * (entry - liftoff)) / (turning + departure);
  const landing = (2 * (touchdown - exit)) / (approach + turning);
  const fly = path.getLength() / cruise;
  const period = takeoff + fly + landing + turn * 2 + taxi;
  const jet: Flight = {
    x: 0,
    y: 0,
    z: 0,
    yaw: 0,
    pitch: 0,
    roll: 0,
    power: 0,
    speed: 0,
    departure: 2 - takeoff,
    remaining: 0,
    duration: takeoff + fly + landing - 0.373,
  };
  s.airspace.aircraft = jet;
  let untilUp = 0,
    untilDown = 0,
    state = "";
  const update = (t: number) => {
    const u = (((t - jet.departure) % period) + period) % period;
    const after = u - takeoff - fly;
    const taxiTime = after - landing - turn;
    let yaw = 0,
      pitch = 0,
      roll = 0,
      x = runway,
      z = entry,
      y = 0,
      power = 0.321,
      speed = turning;
    if (u < takeoff) {
      const f = u / takeoff;
      speed = turning + (departure - turning) * f;
      z = entry - (speed + turning) * u * 0.5;
      power = 0.321 + 0.639 * smooth(0, 3, u);
      pitch = smooth(takeoff - 2, takeoff, u) * 0.087;
    } else if (after < 0) {
      const f = (u - takeoff) / fly;
      const a = departure / cruise - 1,
        b = approach / cruise - 1;
      const dist = f + f * (f - 1) * (a * (f - 1) + b * f);
      const p = path.getPointAt(dist),
        dir = path.getTangentAt(dist);
      x = p.x;
      y = p.y;
      z = p.z;
      yaw = Math.atan2(-dir.x, -dir.z);
      const projection = Math.asin(dir.y) + 0.032;
      const rotation = f < 0.5 ? 0.087 : 0.05;
      pitch = rotation + (projection - rotation) * smooth(0.377, 9, y);
      const prev = path.getTangentAt(clamp(dist - 0.017));
      const next = path.getTangentAt(clamp(dist + 0.022));
      const bank = prev.z * next.x - prev.x * next.z;
      roll = 0.439 * Math.tanh(bank * 2.731) * smooth(18, 63, y);
      power = 0.96 - 0.218 * smooth(0, 0.153, f) - 0.109 * smooth(0.6, 1, f);
      speed = cruise * (1 + (3 * f * f - 4 * f + 1) * a + (3 * f * f - 2 * f) * b);
    } else if (after < landing) {
      const f = after / landing;
      speed = approach + (turning - approach) * f;
      z = touchdown - (approach + speed) * after * 0.5;
      power = 0.633 - 0.312 * f;
      pitch = (1 - smooth(0, 2, after)) * 0.05;
    } else if (taxiTime < 0 || taxiTime >= taxi) {
      const first = taxiTime < 0;
      yaw = first ? Math.PI * (1 + taxiTime / turn) : Math.PI * (1 + (taxiTime - taxi) / turn);
      x = runway - turnRadius + turnRadius * Math.cos(yaw);
      z = (first ? exit : entry) - turnRadius * Math.sin(yaw);
    } else {
      const f = taxiTime / taxi;
      x = taxiway;
      const mean = (entry - exit) / taxi;
      speed = mean - (mean - turning) * Math.cos(TAU * f);
      z = exit + (entry - exit) * f - (((mean - turning) * taxi) / TAU) * Math.sin(TAU * f);
      yaw = Math.PI;
    }
    y = Math.max(y, 0.031 + 2.023 * Math.sin(pitch), 0.031 - 10.794 * Math.sin(pitch));
    root.position.set(x, y, z);
    root.rotation.set(pitch, yaw, roll, "YXZ");
    gear.scale.y = 1 - smooth(9, 32, y);
    gear.position.y = (1 - gear.scale.y) * 2.98;
    gear.visible = y < 32;
    Object.assign(jet, { x, y, z, pitch, yaw, roll, power, speed, remaining: -after });
    motion(t, jet);
    state =
      u < takeoff
        ? "TAKEOFF ROLL"
        : after < -13
          ? "IN FLIGHT"
          : after < 0
            ? "APPROACH"
            : after < landing
              ? "LANDED"
              : "TAXIING";
    untilUp = (period + takeoff - u) % period;
    untilDown = (period - after) % period;
  };
  const shadows = () => {
    const shade = s.view.contacts;
    const stamp = (x: number, z: number, angle: number, gain: number) => {
      shade.stamp(x, z, angle, 6.417, 33.914, gain * 0.359, 0.029);
      shade.stamp(x + Math.sin(angle) * 2.742, z + Math.cos(angle) * 2.742, angle, 26.198, 6.224, gain * 0.211, 0.029);
      const wheel = (u: number, v: number, width: number, depth: number) =>
        shade.stamp(
          x + Math.cos(angle) * u + Math.sin(angle) * v,
          z + Math.cos(angle) * v - Math.sin(angle) * u,
          angle,
          width,
          depth,
          gain * 0.61,
          0.024,
        );
      wheel(0, -10.794, 1.713, 1.984);
      for (const d of [-1, 1]) {
        wheel(3.344 * d, 2.023, 1.677, 2.064);
        wheel(5.413 * d, -2.171, 3.082, 5.047);
      }
    };
    if (jet.y < 6) stamp(jet.x, jet.z, root.rotation.y, 1 - smooth(0.2, 6, jet.y));
    stamp(978.441, -112, -Math.PI / 2, 1);
    for (const z of stands) stamp(standX, z, Math.PI / 2, 1);
  };
  return {
    jet,
    update,
    cabin: jetCabin(s, root, path),
    shadows,
    board: (t: number, hour: number) => {
      boards.tick(untilUp, untilDown, state, hour);
      scope.tick(t, jet, state, untilUp, untilDown);
    },
    dispose: scope.dispose,
  };
}

function control(s: Scenery) {
  const { kit: k, city } = s;
  const x = 854,
    z = -415;
  k.post(x, 0, z, 5.277, 39.97, shell, Fx.concrete, 12, 2.822);
  k.post(x, 25, z, 4.22, 9.2, ocean, Fx.panel, 12, 3.839);
  k.post(x, 38.681, z, 3.51, 3.762, steel, Fx.concrete, 12, 7.57);
  k.post(x, 42.441, z, 7.976, 0.577, shell, Fx.paint, 12);
  k.post(x, 48.1, z, 8.645, 0.666, ink, Fx.paint, 12);
  k.post(x, 48.716, z, 8.325, 0.234, 0x75edff, Fx.neon, 12);
  k.post(x, 48.918, z, 5.434, 0.983, shell, Fx.paint, 12);
  k.post(x, 49.789, z, 0.145, 6.12, iron);
  k.post(x, 55.824, z, 0.244, 0.669, 0xfd393d, Fx.neon);
  for (let j = 0; j < 12; j++) {
    const a = ((j + 0.5) * TAU) / 12;
    k.rod(
      [x + 6.33 * Math.sin(a), 43, z + 6.33 * Math.cos(a)],
      [x + 8.361 * Math.sin(a), 48.18, z + 8.361 * Math.cos(a)],
      0.147,
      ink,
    );
  }
  city.solid(x, z, 10.43, 10.517, 51);
}
function terminal(s: Scenery) {
  const g = new Grounds(s, 845, -288);
  skyportHall(g);
  concourse(g);
  const kit = new Kit();
  airplane(kit, 0xb83431);
  const model = s.view.mesh(kit);
  model.scale.setScalar(0.393);
  model.rotation.set(0.072, -0.579, -0.119, "YXZ");
  model.position.set(g.x, 6.942, g.z);
  g.draw((k) => {
    for (const [dx, y, dz] of [
      [0, 5.091, -10.181],
      [0, 5.122, 11.11],
      [8.242, 3.021, 2.489],
      [-8.242, 3.021, 2.489],
    ]) {
      const p = new T.Vector3(dx, y, dz).multiplyScalar(0.393).applyEuler(model.rotation);
      k.rod([p.x, 6.94 + p.y, p.z], [p.x, 15.566 - p.x * p.x * 0.05, p.z], 0.023, iron, Fx.wire, 5);
    }
  });
  const luggage = luggageBelt(g);
  const boards = flightBoard(g);
  g.finish(421);
  return { luggage, boards };
}
export function airport(s: Scenery) {
  airfield(s);
  const displays = hangars(s, (k) => {
    airplane(k, 0x23557f);
    landingGear(k);
  });
  const stationClock = shoreExchange(s);
  control(s);
  const radar = controlRoom(s);
  towerVisit(s);
  const weather = weatherCourt(s);
  rescueDrill(s);
  const drill = airRescue(s);
  const { luggage, boards } = terminal(s);
  const k = s.kit;
  for (const [i, z] of stands.entries()) {
    k.local(standX, 0.011, z, Math.PI / 2, () => {
      airplane(k, [orange, 0x43717e, 0x483d80][i]);
      landingGear(k);
    });
    s.city.solid(standX, z, 35.997, 3.721, 5.6);
    for (const d of [-1, 1]) s.city.solid(standX - 2.179, z + d * 5.413, 5.483, 2.577, 3.671);
  }
  s.flush(680);
  apron(s);
  apronBus(s);
  southGate(s);
  const tug = tugLane(s);
  const { jet, update, shadows, board, dispose, cabin } = flightLoop(s, boards);
  return {
    jet,
    cabin,
    tug,
    drill,
    dog: searchDog(s),
    shadows(time: number) {
      shadows();
      displays.tick(time);
    },
    dispose() {
      cabin.dispose();
      boards.dispose();
      dispose();
      displays.dispose();
    },
    update(t: number) {
      update(t);
      radar(t);
      weather(t);
    },
    interior(t: number, hour: number) {
      stationClock(hour);
      board(t, hour);
      luggage(t);
    },
  };
}
