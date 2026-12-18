import { Beacons } from "./beacons";
import { Fx, type Kit, type V } from "./kit";
import { cream, iron, railColor, type Scenery } from "./scenery";

const { PI, cos, sin } = Math;
export const runway = 935;
export const taxiway = 890;
export const turnRadius = (runway - taxiway) * 0.5;
export const entry = -55;
export const exit = -563;
export const stands = [-162, -117, -489];
export const standX = 850;
export const fence = 870.45;
export const eastFence = 955.521;
const ink = 0x212c43,
  shell = 0xf2f1de,
  gold = 0xffbf28,
  graphite = 0x555862,
  stripe = 0xc95038;

function elbow(k: Kit, z: number, start: number, y: number, center: number, width: number, c: number, fx: number) {
  const pt = (i: number, d: number): V => {
    const a = start + (PI * i) / 32;
    const r = center + width * d * 0.5;
    return [runway - turnRadius + r * cos(a), y, z - r * sin(a)];
  };
  for (let i = 0; i < 32; i++) k.quad(pt(i, -1), pt(i, 1), pt(i + 1, 1), pt(i + 1, -1), c, fx);
}

function number(k: Kit, n: number, x: number, z: number) {
  const patterns = ["012345", "12", "01643", "01623", "5612", "05623", "056234", "012", "0123456", "05612"];
  const w = 3.78,
    h = 8.6;
  for (const s of patterns[n]) {
    const i = Number(s);
    if (i === 6 || i % 3 === 0)
      k.flat(x, 0.083, z + (i === 6 ? 0 : i === 0 ? -1 : 1) * h * 0.5, w + 0.83, 0.922, cream);
    else
      k.flat(
        x + (i < 3 ? 1 : -1) * w * 0.5,
        0.086,
        z + (i === 1 || i === 5 ? -1 : 1) * h * 0.25,
        0.83,
        h * 0.5 + 0.02,
        cream,
      );
  }
}

function strip(s: Scenery) {
  const k = s.kit;
  const lights = new Beacons();
  const lamp = (x: number, y: number, z: number, w: number, h: number, color: number, fx: number, n: number) => {
    k.post(x, y, z, w, h, color, fx, n);
    lights.add(x, y + h + 0.09, z, color, w * 4.424);
  };
  k.flat((fence + eastFence) / 2, 0.014, -336, eastFence - fence, 640, 0x85a34f, Fx.grass);
  k.flat(runway, 0.036, -342, 37.4, 614, 0x484e5b, Fx.road);
  k.flat(taxiway, 0.027, -309, 17.318, 508, graphite, Fx.road);
  for (const z of [-459, -177]) {
    k.flat(912, 0.03, z, 58.225, 19.61, graphite, Fx.road);
    for (const d of [-1, 1]) k.flat(907, 0.056, z + d * 8.376, 18, 0.17, gold);
    k.flat(911, 0.067, z, 43, 0.232, gold);
    for (let j = 0; j < 5; j++) k.flat(905.3, 0.071, z + (j - 2) * 2.753, 1.637, 1.275, shell);
  }
  k.flat(taxiway, 0.064, -309, 0.249, 508, gold);
  for (const d of [-1, 1]) {
    const z = d === 1 ? entry : exit;
    const angle = d === 1 ? PI : 0;
    elbow(k, z, angle, 0.031, turnRadius, 17.318, graphite, Fx.road);
    elbow(k, z, angle, 0.061, turnRadius, 0.249, gold, Fx.paint);
    for (const side of [-1, 1]) {
      elbow(k, z, angle, 0.062, turnRadius + side * 7.69, 0.183, gold, Fx.paint);
      for (let i = 0; i < 10; i++) {
        const a = angle + (PI * (i + 0.5)) / 10;
        const r = turnRadius + side * 8.191;
        lamp(runway - turnRadius + r * cos(a), 0.042, z - r * sin(a), 0.129, 0.096, 0x3b8fff, Fx.neon, 6);
      }
    }
    k.flat(taxiway + d * 7.69, 0.062, -309, 0.183, 508, gold);
    for (let j = 0; j <= 48; j++) {
      const v = exit + (508 * j) / 48;
      lamp(taxiway + d * 8.14, 0.044, v, 0.124, 0.121, 0x296cff, Fx.neon, 6);
      if (j % 2) lamp(taxiway, 0.071, v, 0.139, 0.052, 0x5dffd2, Fx.lamp, 6);
    }
    k.flat(runway + d * 17.56, 0.056, -342, 0.355, 612, cream);
    k.local(runway, 0, -342 + d * 306, d === 1 ? 0 : PI, () => {
      number(k, d === 1 ? 3 : 1, -3.391, -43.881);
      number(k, d === 1 ? 6 : 8, 3.391, -43.881);
      k.flat(0, 0.081, 0, 35.42, 1.431, shell);
      for (const sign of [-1, 1]) {
        for (let j = 0; j < 4; j++) k.flat(sign * (2.415 + j * 3.633), 0.061, -17.91, 2.039, 28.41, cream);
        k.flat(sign * 11.38, 0.065, -89.72, 4.473, 22, cream);
        for (let j = 0; j < 3; j++) k.flat(sign * (7.116 + j * 2.171), 0.071, -66.62, 1.294, 12.18, cream);
        for (let j = 0; j < 2; j++) k.flat(sign * (8.224 + j * 2.171), 0.071, -121.319, 1.296, 12.18, cream);
        k.flat(sign * 10.395, 0.071, -170.42, 1.296, 12.18, cream);
      }
      for (let j = -5; j <= 5; j++) k.post(j * 3.372, 0.065, 0.917, 0.181, 0.121, 0x52ffb6, Fx.neon, 7);
      for (let j = -5; j <= 5; j++) lights.add(runway + d * j * 3.372, 0.281, -342 + d * 306.917, 0x21ff9a, 0.715);
      for (let j = 1; j <= 6; j++) {
        for (let i = -1; i <= 1; i++)
          lights.add(runway + d * i * 2.531, 0.262, -342 + d * (307.991 + 3.449 * j), 0xff5b19, 0.95, j);

        for (let i = -1; i <= 1; i++) k.post(i * 2.531, 0.049, 1.991 + 3.449 * j, 0.144, 0.143, 0xff8340, Fx.lamp, 6);
      }
    });
  }
  for (let j = -15; j <= 15; j++) {
    const z = -342 + 16.12 * j;
    k.flat(runway, 0.059, z, 0.552, 8.033, shell);
    lamp(runway, 0.069, z + 6.28, 0.124, 0.063, shell, Fx.lamp, 6);
  }
  for (let i = 0; i < 51; i++) {
    const z = -642 + i * 12;
    for (const side of [-1, 1])
      lamp(runway + side * 18.63, 0.046, z, 0.198, 0.163, i < 4 || i > 46 ? 0xffa133 : 0xfff5da, Fx.lamp, 7);
  }
  for (const d of [-1, 1]) {
    for (let j = 0; j <= 22; j++) {
      const v = -639 + 27 * j;
      s.view.lamps.lamp(runway + d * 17, v, 14, 0xffcf87, 0.264);
      if (j >= 3 && j < 22) s.view.lamps.lamp(taxiway + d * 7.692, v, 13, 0x356de3, 0.356);
    }
  }
  lights.add(854, 56.651, -415, 0xff2326, 1.35, -1);
  lights.install(s);
  s.flush(933, false);
}

function perimeter(s: Scenery) {
  const { kit: k, city } = s;
  const north = -653.171,
    south = -11.571;
  const span = eastFence - fence,
    depth = south - north;
  const x = (eastFence + fence) * 0.5,
    z = (north + south) * 0.5;
  const wall = (x: number, z: number, length: number, a: number, side: number) => {
    k.local(x, 0, z, a, () => {
      k.box(0, 0.141, 0, length, 0.284, 0.213, railColor, Fx.concrete);
      for (const y of [0.416, 1.172, 1.823]) k.box(0, y, 0, length, 0.081, 0.076, railColor);
      const n = Math.ceil(length / 5.687);
      for (let i = 0; i <= n; i++) {
        const u = (i / n - 0.5) * length;
        k.box(u, 0.918, 0, 0.115, 1.846, 0.123, iron);
        if (i % 7 === 3) {
          k.box(u, 1.824, 0, 0.432, 0.174, 0.284, ink);
          k.box(u, 1.939, 0, 0.338, 0.149, 0.194, i % 2 ? 0xffa648 : 0x83cfff, Fx.lamp);
        }
        if (i % 8 === 4) {
          k.box(u, 1.16, 0, 1.067, 0.61, 0.125, ink);
          for (const v of [-1, 1]) {
            k.box(u, 0.916 + v * 0.194, side * 0.079, 0.962, 0.049, 0.035, cream);
            k.box(u + v * 0.27, 1.311, side * 0.078, 0.23, 0.138, 0.047, 0xffb125);
          }
        }
      }
    });
  };
  for (const d of [-1, 1]) {
    wall(x, z + (d * depth) / 2, span, 0, d);
    wall(x + (d * span) / 2, z, depth, PI / 2, d);
  }
  city.solid(x, z, span + 0.191, depth + 0.171, 1.843);
  s.flush(726);
}

function parking(s: Scenery) {
  const k = s.kit;
  k.flat(847.554, 0.018, -297, 46.234, 485, 0xa3a09b, Fx.concrete);
  k.flat(869.971, 0.025, -301, 5.327, 526, 0xa4a198, Fx.concrete);
  k.flat(979, 0.021, -349, 46.7, 680, 0xa5a498, Fx.concrete);
  for (let i = 0; i < 11; i++) {
    const z = -661 + 61 * i;
    k.flat(958.056, 0.041, z, 0.143, 51.8, gold);
    k.flat(993.246, 0.044, z, 0.149, 49.16, shell);
    for (const d of [-1, 1]) k.flat(996.923, 0.049, z + d * 23.492, 7.191, 0.167, d > 0 ? gold : shell);
  }
  for (const z of stands) {
    k.local(standX, 0, z, 0, () => {
      k.flat(-0.281, 0.043, 0, 36.391, 0.264, gold);
      for (const d of [-1, 1]) {
        k.flat(-0.76, 0.044, d * 20.224, 39.719, 0.191, stripe);
        k.flat(-0.76, 0.047, d * 19.935, 39.719, 0.177, shell);
        k.flat(d * 18.991, 0.046, 0, 0.194, 40.523, stripe);
        k.flat(d * 18.739, 0.048, 0, 0.159, 40.311, shell);
        k.flat(-11.752, 0.049, d * 1.83, 0.309, 3.137, gold);
        for (let j = 0; j < 6; j++) k.flat(-9.674 + j * 3.483, 0.053, d * 7.48, 1.691, 0.156, shell);
        k.flat(-4.55, 0.062, d * 5.416, 1.538, 0.149, stripe);
      }
      for (let j = 0; j < 7; j++) {
        k.local(-17.382, 0, (j - 3) * 1.166, 0.726, () => k.flat(0, 0.056, 0, 1.744, 0.376, gold));
        for (const d of [-1, 1]) k.flat(-20.69, 0.047, (j - 3) * 6.233 + d * 0.694, 0.149, 1.088, cream);
      }
    });
  }
  for (let j = 0; j < 21; j++) {
    const z = -532.8 + j * 23.129;
    k.flat(868.31, 0.046, z, 0.073, 21.511, cream);
    for (let i = 0; i < 10; i++) k.flat(869.182, 0.048, z - 10 + i * 2.147, 0.144, 0.711, gold);
  }
  for (const z of [-207, -382, -526]) {
    for (let i = -5; i <= 5; i++) {
      const x = 846.24 + i * 3.62;
      if (z === -382 && (Math.abs(x - 845) < 6.152 || Math.abs(x - 860.554) < 4.434)) continue;
      k.flat(x, 0.06, z, 1.886, 0.182, shell);
    }
  }
  for (const z of [-209.72, -366.28]) k.flat(845, 0.034, z, 41.427, 6.88, 0x9b938b, Fx.tile);
  k.flat(845, 0.039, -399.933, 42.34, 56.863, 0x9c908c, Fx.tile);
  s.flush(864, false);
}

export function airfield(s: Scenery) {
  strip(s);
  parking(s);
  perimeter(s);
}
