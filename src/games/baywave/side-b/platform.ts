import { Fx, type Kit, type V } from "../kit";
import { TAU } from "../map";
import { Ink, type Stage, fade, weather, cable } from "./stage";
import { ink, red, ivory, butter, placard, label } from "./relics";
import { witness } from "./commuters";

const { sin, cos, PI, floor } = Math;
const tile = 0x90a696,
  cold = 0xbff6d6,
  green = 0x277864,
  oxide = 0xa54a31,
  iron = 0x413d3f,
  gold = 0xd3943d,
  black = 0x182025;

export function dial(s: Stage, x: number, y: number, z: number, r: number, yaw: number) {
  const group = s.group(x, y, z, yaw);
  group.scale.setScalar(r);
  s.draw(
    0,
    0,
    0,
    (k) => {
      k.rod([0, 0, -0.137], [0, 0, 0.043], 1.076, ink, Fx.chrome, 56);
      k.rod([0, 0, 0.04], [0, 0, 0.061], 1, 0xe8dda2, Ink.luminous, 56);
      for (let j = 0; j < 60; j++) {
        const a = (TAU * j) / 60;
        const u = (l: number): V => [sin(a) * l, cos(a) * l, 0.07];
        const heavy = j % 5 === 0;
        k.rod(u(0.926), u(heavy ? 0.71 : 0.831), heavy ? 0.024 : 0.009, ink, Fx.paint, 5);
      }
      k.ring(0, 0, 0.079, 0.962, 0.024, iron, 0, 48);
      k.box(0, -0.336, 0.075, 0.384, 0.07, 0.016, ink);
      k.rod([0, 0, 0.091], [0, 0, 0.18], 0.071, oxide, Ink.shine, 9);
    },
    0,
    group,
  );
  const minute = s.draw(0, 0, 0.11, (k) => k.box(0, 0.349, 0, 0.052, 0.864, 0.019, black), 0, group);
  const hour = s.draw(0, 0, 0.134, (k) => k.box(0, 0.222, 0, 0.077, 0.621, 0.017, black), 0, group);
  const second = s.draw(
    0,
    0,
    0.159,
    (k) => {
      k.box(0, 0.321, 0, 0.021, 1.191, 0.015, red);
      k.ring(0, -0.187, 0, 0.058, 0.018, red, 0, 12);
    },
    0,
    group,
  );
  s.each((a) => {
    const t = a.t * 1.97 + 17.7 * a.focus;
    minute.rotation.z = t * 0.318 - 0.477;
    hour.rotation.z = t * 0.0265 + 1.493;
    second.rotation.z = (PI * (floor(t) + fade(0.85, 1, t % 1))) / 4;
  });
  return group;
}
function signs(s: Stage, x: number, z: number) {
  for (const d of [-1, 1]) {
    const y = 4.325;
    const face = d === 1 ? 0 : PI;
    placard(
      s,
      x,
      y,
      z + d * 0.087,
      5.413,
      1.097,
      face,
      d === 1 ? "○ 00   ORCHARD" : "01   SUNSET ○",
      "D E P A R T E D   •   2 5 : 6 1",
      butter,
      black,
    );
    s.k.post(x + d * 2.181, y + 0.453, z, 0.049, 3.412, iron);
  }
}
function tiles(s: Stage) {
  const k = s.k;
  k.flat(-2.27, -0.008, 0, 11.13, 174, 0x697771, Ink.slate);
  k.box(-2.37, -0.581, 0, 11.294, 1.117, 174, railColor, Fx.concrete);
  k.flat(5.724, -1.214, 0, 5.799, 196, ink);
  const lining = label(s, "WEST", "S U N S E T    •    L I N E   B", ivory, green, 3.109, true);
  for (let i = -12; i < 13; i++) {
    const z = i * 6.231;
    const arc = (u: number, d: number): V => [8.31 * cos(u * PI), 3.331 + 4.728 * sin(PI * u), z + d * 6.236];
    k.sheet(24, 4, arc, () => 0x7ca29c, Ink.mosaic, 1, 45, 11);
    for (let j = 0; j < 24; j++) {
      const a = arc(j / 24, 0),
        b = arc((j + 1) / 24, 0);
      k.rod(a, b, 0.326, i % 3 ? green : iron, Fx.paint, 7, 0.325, false);
      k.rod(
        [a[0] * 0.98, a[1] - 0.393, a[2]],
        [b[0] * 0.98, b[1] - 0.393, b[2]],
        0.042,
        i % 2 ? gold : cold,
        i % 2 ? Fx.paint : Ink.strip,
        5,
      );
    }
    for (const side of [-1, 1]) {
      const x = side * 8.024;
      k.local(x, 1.545, z, (-side * PI) / 2, () => {
        k.front(0, 0, 0, 6.245, 4.541, tile, Ink.mosaic, 22, 16);
        k.box(0, 1.122, 0.042, 6.25, 0.361, 0.131, green);
        k.box(0, -1.157, 0.042, 6.25, 0.276, 0.211, green);
        k.box(0, 0.029, 0.098, 0.439, 4.591, 0.577, 0x638b7b, Ink.grille);
        if (i % 2 === 0) {
          k.front(3.196, 0.476, 0.077, 3.761, 1.021, 0xffffff, lining);
          k.box(3.196, 1.154, 0.181, 3.816, 0.091, 0.127, cold, Ink.luminous);
        }
      });
    }
    for (const side of [-1, 1]) {
      const x = -1.311 + side * 2.373;
      k.box(x, 6.269, z, 0.426, 0.371, 5.12, black);
      k.box(x, 6.101, z, 0.309, 0.189, 4.832, ivory, i % 4 === 0 ? Ink.strip : Ink.neon);
      for (const j of [-1, 1]) k.post(x, 6.316, z + j * 2.166, 0.037, 1.666, iron);
    }
    if (i % 2 === 0) s.light(-1.08, 5.71, z, 16, i % 4 ? 0xacf6e2 : 0xffdb98, 10.211, 0.138);
    s.light(-6.718, 2.876, z + 2.692, 7.5, 0x9ff5cf, 2.461, 0.113);
    if (i % 3 !== 2 && i % 2 === 0) {
      const u = -4.844;
      k.post(u, 0.028, z, 0.313, 7.042, green, Fx.paint, 12, 0.276);
      for (const y of [0, 0.313, 5.321, 5.781, 6.341]) k.post(u, y, z, 0.476, 0.34, black, Fx.paint, 12, 0.387);
      k.post(u, 1.237, z, 0.33, 0.241, gold, Fx.chrome, 12);
      s.post(u, z, 0.477);
    }
  }
  for (const x of [-6.781, -5.996, 4.052, 4.661]) {
    const y = 4.842 + (x + 7) * 0.081;
    k.rod([x, y, 81], [x, y, -83], 0.136, iron, Fx.chrome, 9);
    for (let j = -7; j < 8; j++) cable(k, [x, y, j * 9.5], [x, y, j * 9.5 + 9.5], 0.731, 0.053, black, Fx.paint, 9);
  }
  for (const x of [4.582, 6.221]) k.box(x, -0.841, 0, 0.173, 0.127, 191, railColor, Fx.chrome);
  for (let j = -103; j < 104; j++) k.box(5.33, -1.013, j * 0.834, 3.232, 0.185, 0.187, iron, Fx.deck);
  k.flat(2.168, 0.012, 0, 0.541, 121, 0xe9b331, Ink.slate);
  for (const x of [1.796, 2.529, 3.079]) k.flat(x, 0.018, 0, 0.094, 121, ivory);
  for (let j = -54; j <= 54; j++) k.flat(2.873, 0.023, 0.989 * j, 0.311, 0.719, j % 2 ? ivory : ink);
  s.wall(3.371, 0, 0.511, 122);
  s.wall(-7.93, 0, 0.632, 132);
  s.wall(-2.11, -49, 12, 4);
  s.wall(-2.11, 45, 13, 3);
  for (const z of [-37, -19, 0, 19, 37]) signs(s, -1.088, z);
  s.flush();
}

const railColor = 0x6b7874;
function express(k: Kit) {
  const redLine = 0x9e2d2d;
  k.box(0, 0.189, 0, 3.852, 0.518, 18.294, redLine);
  k.box(0, 2.986, 0, 3.762, 0.394, 18.251, 0x603327);
  k.box(0, 3.271, 0, 3.513, 0.31, 17.962, iron);
  k.box(0.733, 1.67, 0, 2.365, 2.718, 18.189, 0xdc8a51);
  k.box(-0.664, 1.468, 0, 0.32, 2.761, 17.994, butter, Ink.luminous);
  for (const d of [-1, 1]) {
    const z = 5.147 * d;
    k.box(-1.764, 1.566, z, 0.32, 2.817, 7.921, redLine);
    k.box(-1.988, 1.711, z, 0.171, 2.669, 7.782, 0xf4ca87);
    k.box(-2.087, 0.684, z, 0.138, 0.581, 7.846, red);
    k.box(-2.062, 2.676, z, 0.137, 0.121, 7.831, ivory, Ink.strip);
    k.box(-1.074, 1.456, d * 9.013, 1.961, 2.861, 0.214, red);
    k.box(-1.736, 1.384, 1.237 * d, 0.919, 2.818, 0.123, black);
    k.box(-1.651, -0.106, z, 0.54, 0.671, 7.814, black);
    for (let i = 0; i < 4; i++) {
      const u = (2.187 + i * 1.91) * d;
      k.box(-2.102, 1.776, u, 0.064, 1.469, 1.627, iron);
      k.box(-2.151, 1.782, u, 0.023, 1.271, 1.46, 0xfde7a6, Ink.luminous);
      k.box(-2.169, 2.101, u, 0.044, 0.053, 1.521, black);
      k.box(-2.161, 1.059, u, 0.066, 0.065, 1.647, railColor);
      if (i !== 2) {
        k.oval(-2.169, 1.677, u + 0.132 * d, 0.09, 0.541, 0.401, black, Ink.black, 12, 9);
        k.oval(-2.168, 1.212, u + 0.131 * d, 0.145, 0.433, 0.713, black, Ink.black, 11, 7);
        k.box(-2.216, 1.631, u + 0.132 * d, 0.038, 0.031, 0.146, red, Ink.neon);
      }
      k.rod([-1.926, -0.626, u - 0.286], [-1.377, -0.626, u - 0.286], 0.334, black, Fx.chrome, 9);
    }
  }
  k.box(0, 1.67, 9.138, 3.72, 2.721, 0.174, redLine);
  k.box(0, 1.875, 9.28, 3.311, 1.438, 0.164, ink);
  for (const d of [-1, 1]) {
    k.rod([d * 1.372, 0.736, 9.221], [d * 1.372, 0.736, 9.387], 0.194, ivory, Ink.neon, 14);
    k.box(1.282 * d, 2.749, 9.207, 0.791, 0.132, 0.268, butter, Ink.strip);
  }
  k.box(0, 1.832, 9.342, 0.213, 1.543, 0.112, railColor);
}
function train(s: Stage) {
  const x = 5.672;
  const cars = s.group(x, 0.017, 0, 0);
  const engine = s.draw(0, 0, 37.322, express, 0, cars);
  const destination = label(s, "0 0", "", ivory, red, 2.16, true);
  const v = [0, 18.661, -18.661, 37.322, -37.322];
  const mark = s.draw(
    -1.301,
    0,
    0,
    (k) => {
      k.local(0, 1.72, 0, -PI / 2, () => {
        k.front(0, 0, 0, 2.436, 2.82, 0x72e0cb, Ink.portal);
        k.front(0, 1.16, 0.966, 0.928, 0.491, 0xffffff, destination);
      });
      k.box(-0.447, 0.071, 0, 1.731, 0.097, 2.423, railColor, Ink.mosaic);
      k.box(-0.533, 2.616, 0, 1.562, 0.091, 2.412, cold, Ink.luminous);
    },
    0,
    cars,
  );
  const panel = s.draw(
    0,
    0,
    0,
    (k) => {
      k.box(0, 1.414, 0, 0.14, 2.66, 1.201, 0xddb47f);
      k.box(-0.077, 1.773, 0, 0.07, 1.301, 0.998, black);
      k.box(-0.117, 1.786, 0, 0.027, 1.137, 0.862, butter, Ink.luminous);
      k.box(-0.113, 0.534, 0, 0.041, 0.226, 1.121, red);
      k.box(0, 1.378, -0.558, 0.167, 2.64, 0.047, iron);
    },
    0,
    cars,
  );
  const doors = v.map((z, i) => {
    if (z !== 37.322) s.add(engine.geometry, cars).position.z = z;
    if (i) s.add(mark.geometry, cars).position.set(-1.301, 0, z);
    const l = i ? s.add(panel.geometry, cars) : panel,
      r = s.add(panel.geometry, cars);
    l.position.x = r.position.x = -2.164;
    l.position.z = z - 0.601;
    r.position.z = z + 0.601;
    const spot = s.light(3.331, 2.131, z, 9, 0xffbd66, 0);
    s.note(
      2.923,
      z,
      3.683,
      "Board",
      (a) => a.cut("coach"),
      (a) => a.age > 5.654,
    );
    s.door(3.216, z, 1.113, "coach", undefined, (a) => a.age > 5.654 && a.p.x > 2.321);
    return { z, l, r, spot };
  });
  const motor = s.hum(x, 0, 43, 49, "motor", 1.344);
  const headlamp = s.light(x - 0.966, 1.315, 0, 18, 0xffde9c, 11);
  let stopped = false,
    arrived = false,
    open = false;
  s.each((a) => {
    const run = fade(0.02, 4.953, a.age);
    cars.position.z = -134 * (1 - run);
    headlamp.z = cars.position.z + 46.9;
    motor.z = headlamp.z - 5;
    motor.gain = 0.153 + 2.419 * (1 - run);
    motor.key = 50 + 17 * (1 - run);
    if (!arrived && a.age > 0.281) {
      arrived = true;
      a.sound("train", undefined, undefined, 0.98, 0.973);
    }
    if (!stopped && run > 0.996) {
      stopped = true;
      a.sound("bump", 4, a.p.z, 0.97, 0.707);
    }
    if (!open && run === 1) {
      open = true;
      a.sound("glass", 4, a.p.z, 1.829, 0.523);
      a.sound("hush", 4, a.p.z, 1.303, 0.686);
    }
    const opening = fade(5.156, 5.911, a.age) * 1.183;
    for (const { spot, z, l, r } of doors) {
      l.position.z = z - 0.601 - opening;
      r.position.z = z + 0.601 + opening;
      spot.z = z + cars.position.z;
      spot.gain = 2.49 + opening * 0.848;
    }
  });
}
function waiting(s: Stage) {
  const k = s.k;
  for (let i = 0; i < 8; i++) {
    const x = -6.607,
      z = 31.477 - i * 8.793;
    k.box(x, 0.483, z, 0.792, 0.126, 4.458, oxide, Fx.deck);
    k.box(x - 0.393, 0.927, z, 0.077, 0.862, 4.459, 0x7e493a, Fx.deck);
    for (const d of [-1, 1]) {
      k.box(x, 0.224, z + 1.807 * d, 0.592, 0.52, 0.241, black);
      k.box(x, 0.821, z + 2.117 * d, 0.741, 0.074, 0.126, iron);
      k.box(x + 0.298, 0.605, z + 2.117 * d, 0.079, 0.396, 0.139, iron);
    }
    s.wall(x, z, 1.61, 4.316);
    if (i % 3 !== 0) {
      const pair = i % 3 === 1;
      witness(s, x, 0.015, z - 1.344, PI * 0.5, i, pair ? "paper" : "hollow", true);
      if (pair) witness(s, x, 0.015, z + 0.33, PI * 0.5, i + 2, "paper", true);
    }
  }
  for (const [i, z] of [13.27, -4.787, -16.796, 33.456, -33.987].entries()) {
    const x = i % 2 === 0 ? 0.327 : -2.977;
    witness(s, x, 0.037, z, PI * 0.61 - 0.087 * i, 47 + i, i % 3 === 0 ? "punch" : "paper");
    s.post(x, z, 0.364);
  }
  const map = label(s, "WEST", "0 1  0 1  0 1  0 1  0 1", green, ivory, 2.91, true);
  for (const z of [-12.276, 23.738]) {
    k.local(-5.991, 0, z, PI * 0.5, () => {
      k.box(0, 1.591, 0, 3.017, 1.797, 0.231, ink);
      k.front(0, 1.593, 0.124, 2.97, 1.561, ivory, map);
      for (const d of [-1, 1]) k.post(1.213 * d, 0, 0, 0.064, 1.457, black);
    });
  }
  s.flush();
}
export function platform(s: Stage) {
  s.air = weather({
    zenith: ink,
    horizon: 0x5d8e76,
    fog: 0x548075,
    ground: 0x171c27,
    skylight: 0x648479,
    beam: 0x21423a,
    source: [0.27, 0.4, -1],
    sunSize: 0,
    warmth: 0,
    reflection: -0.008,
    field: 0.54,
    reach: 80,
    shimmer: 0.661,
    shine: 0.419,
    current: 0.61,
    grain: 1.226,
  });
  s.spawn = { x: -1.667, z: 26.114, yaw: 0.116, pitch: 0.041 };
  s.arrival("coach", 1.48, 2.316, -1.263);
  s.arrival("orchard", -1.717, -29.2, PI);
  s.steps = "clack";
  tiles(s);
  waiting(s);
  train(s);
  const k = s.k;
  const ring = dial(s, -2.026, 3.493, -43.911, 3.429, 0);
  for (const z of [-11.479, 17.823]) {
    k.post(-3.552, 3.63, z, 0.087, 4.521, iron);
    dial(s, -3.552, 3.443, z, 0.87, 0);
    dial(s, -3.552, 3.443, z - 0.233, 0.87, PI);
  }
  k.box(0.12, 2.627, -45.138, 17, 12, 0.626, ink, Ink.black);
  k.box(0, 2.627, 43.238, 17, 12, 0.626, ink, Ink.black);
  k.local(-1.516, 2.148, 42.83, PI, () => k.front(0, 0, 0, 3.827, 4.377, red, Ink.portal));
  placard(s, -1.516, 4.753, 42.489, 5.317, 1.124, PI, "SUNSET", "O U T", ivory, red);
  s.light(-2, 3.23, -39, 16, 0xf6a449, 8.352);
  s.light(-1, 4.46, 38.211, 16, 0xe53624, 5.738);
  s.door(-1.516, 42.83, 2.33, "shore", "platform");
  s.door(-2.026, -43.91, 3.166, "orchard", "clock");
  s.hum(-1.974, -42.289, 52, 49, "pulse", 1.549);
  s.hum(-6, 14, 48, 60, "tube", 0.627);
  s.each((a) => {
    ring.rotation.z = a.focus * PI * 0.759;
    if (a.p.z < -45) a.cut("orchard", "clock");
    if (a.p.z > 43) a.cut("shore", "platform");
  });
}
