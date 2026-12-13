import { rooftop, farBlocks } from "./market-roofs";
import type { V } from "../kit";
import type { Matrix4 } from "three";
import { Ink, Stage, cable, pose } from "./stage";
import { ink } from "./relics";
import { gold } from "./postage";
import { trimmings, midnight, bronze, vermilion, strip, medallion, blade } from "./market-signs";

const { floor, round, sin, cos, abs, PI } = Math;
const plasters = [0x8b4362, 0x264760, 0x554279, 0x763331, 0x213552, 0x5e3449, 0x3d5171];
const awnings = [0x821435, 0x132150, 0x105255, 0x633144, 0x5e265b];
const shopGlass = [0xff7853, 0x299db0, 0x9a58bc, 0x643d66, 0xff9d58, 0x3567b3, 0x72a97f];
const iron = 0x1c1529;
const light = 0xffd290;

function frontage(
  s: Stage,
  x: number,
  z: number,
  yaw: number,
  w: number,
  height: number,
  plaster: number,
  busy: boolean,
) {
  const k = s.k;
  const units = Math.max(1, round(w / (busy ? 7.69 : 10)));
  const width = w / units;
  const storeys = round((height - 5.12) / 3.21);
  k.local(x, 0, z, yaw, () => {
    k.front(0, (height + 5.01) * 0.5, 0.026, w - 0.38, height - 5.817, plaster, Ink.windows, round(w / 2.124), storeys);
    k.box(0, 4.919, 0.456, w + 0.176, 0.208, 1.674, midnight);
    k.box(0, 5.052, 1.214, w + 0.18, 0.082, 0.126, gold, Ink.shine);
    for (let i = 0; i < storeys; i++) {
      const y = 5.78 + ((height - 5.82) * (i + 1)) / storeys;
      k.box(0, y - 0.448, 0.152, w + 0.11, 0.157, 0.539, plaster);
      if (!busy || i % 3 !== 0) continue;
      k.box(0, y - 0.321, 0.722, w, 0.139, 1.178, iron);
      k.box(0, y + 0.376, 1.189, w, 0.067, 0.094, bronze, Ink.lacquer);
      for (let j = -w * 0.5; j < w * 0.5; j += 2.627) k.box(j, y - 0.016, 1.189, 0.066, 0.741, 0.073, iron);
    }
    for (let i = 0; i < units; i++) {
      const order = Math.round(abs(x * 317 + z * 137 + i * 103));
      const id = 3 + ((floor(5 * s.rng()) + i) % 5),
        colour = trimmings[id];
      const sx = width * (i - (units - 1) / 2);
      const cloth = awnings[floor(s.rng() * awnings.length)];
      const window = shopGlass[floor(s.rng() * shopGlass.length)];
      const flag = busy && s.rng() > 0.513;
      const roundSign = busy && !flag && s.rng() > 0.281;
      const type = s.rng();
      const vents = busy && s.rng() > 0.544;
      k.local(sx, 0, 0.08, 0, () => {
        k.box(0, 0.331, 0.144, width, 0.533, 0.35, iron);
        k.front(0, 1.762, 0.126, width - 0.134, 2.996, window, Ink.stalls, Math.max(2, round(width / 2.71)), 1);
        for (const d of [-1, 1])
          k.box((width * 0.5 - 0.056) * d, 2.487, 0.279, 0.194, 4.974, 0.617, bronze, Ink.lacquer);
        k.box(0, 4.052, 0.338, width - 0.171, 1.414, 0.613, cloth, Ink.lacquer);
        k.front(
          0,
          4.06,
          0.653,
          Math.min(5.513, width - 0.61),
          1.21,
          0xffffff,
          strip(s, id, order % 3 ? order % 12 : -1),
        );
        k.box(0, 3.236, 0.633, width, 0.156, 1.406, midnight);
        k.box(0, 3.132, 1.227, width - 0.108, 0.041, 0.126, colour, Ink.luminous);
        if (busy && type < 0.47) {
          for (let j = 0; j < 7; j++) {
            const u = width / 7;
            k.box((j - 3) * u, 2.893, 0.731, u, 0.053, 1.24, j % 2 ? cloth : colour, Ink.cloth, 0.276);
            k.box((j - 3) * u, 2.581, 1.273, u * 0.979, 0.434, 0.093, j % 2 ? cloth : colour, Ink.cloth);
          }
        } else if (type > 0.77) {
          k.box(0, 1.609, 0.273, 0.091, 3.031, 0.131, bronze);
          for (const d of [-1, 1]) {
            k.box(d * 0.179, 1.424, 0.389, 0.049, 0.561, 0.073, gold, Ink.shine);
            k.box(d * 0.25, 0.709, 0.25, 0.051, 0.876, 0.054, iron);
          }
        }
        if (flag) {
          k.local(width * 0.41, 7.368, 1.561, PI / 2, () => {
            k.box(0, 0, 0, 1.354, 5.306, 0.611, iron);
            k.box(-0.671, 0, 0, 0.054, 5.143, 0.491, colour, Ink.neon);
            const tile = blade(s, id);
            for (const dir of [0, PI]) k.local(0, 0, 0, dir, () => k.front(0, 0, 0.318, 1.212, 4.998, 0xffffff, tile));
          });
        } else if (roundSign) {
          k.local(width * 0.43, 4.832, 1.77, PI / 2, () => {
            k.box(0.318, 0.091, 0, 1.791, 0.133, 0.122, bronze);
            k.box(-0.586, 0, 0, 1.461, 1.478, 0.216, ink);
            const tile = medallion(s, id);
            for (const dir of [0, PI])
              k.local(-0.586, 0, 0, dir, () => k.front(0, 0, 0.117, 1.423, 1.423, 0xffffff, tile));
          });
        }
        if (vents) {
          k.box(-1, 5.786, 0.519, 1.43, 0.839, 0.764, 0x584661, Ink.lacquer);
          k.front(-1, 5.801, 0.909, 1.286, 0.714, 0xc9aec4, Ink.fan);
          k.box(-2.138, 5.141, 0.557, 0.058, 3.361, 0.072, bronze);
        }
      });
      if (busy)
        s.light(
          x + sx * cos(yaw) + 2.311 * sin(yaw),
          2.753,
          z - sx * sin(yaw) + 2.311 * cos(yaw),
          9.53,
          colour,
          3.42,
          0.12,
        );
    }
  });
}

function block(s: Stage, l: number, b: number, r: number, t: number) {
  const k = s.k;
  const x = (l + r) * 0.5,
    z = (b + t) * 0.5,
    w = r - l,
    d = t - b;
  const h = 8.753 + floor(s.rng() ** 1.82 * 6) * 3.145;
  const plaster = plasters[floor(s.rng() * plasters.length)];
  k.box(x, h * 0.5, z, w, h, d, plaster, Ink.bricks);
  k.box(x, h - 0.128, z, w + 0.389, 0.456, d + 0.38, iron);
  k.box(x, h + 0.131, z, w + 0.516, 0.124, d + 0.526, plaster, Ink.lacquer);
  k.box(x, h + 1.441, z, 5.326, 2.651, 6.729, plaster, Ink.bricks);
  k.post(x + 3.43, h - 0.077, z - 1.931, 0.064, 6.723, iron, 0, 5);
  k.oval(x + 3.43, h + 6.718, z - 1.931, 0.136, 0.183, 0.136, vermilion, Ink.neon, 6, 4);
  for (let i = 0; i < 4; i++) k.box(x + 3.43, h + 4.872 + i * 0.472, z - 1.93, 1.667 - 0.294 * i, 0.04, 0.045, iron);
  rooftop(s, x, h + 0.223, z, w, d);
  s.wall(x, z, w + 0.861, d + 0.901);
  if (t > -70 && t < 69) frontage(s, x, t, 0, w, h, plaster, abs(t) < 10 || abs(t) > 30);
  if (b < 68 && b > -68) frontage(s, x, b, PI, w, h, plaster, abs(b) < 10 || abs(b) > 30);
  if (r < 56) frontage(s, r, z, PI / 2, d, h, plaster, true);
  if (l > -56) frontage(s, l, z, -PI / 2, d, h, plaster, true);
}

export function nightStreets(s: Stage) {
  const k = s.k;
  s.fence(-58.5, -69.72, 58.5, 69.72);
  k.flat(0, 0.001, 0, 340, 340, 0x262034, Ink.wet);
  k.flat(0, 0.009, 0, 14.849, 142, 0x363345, Ink.mosaic, 16, 146);
  for (const z of [-45, 0, 45]) {
    k.flat(0, 0.019, z, 119, 11.73, 0x292544, Ink.mosaic, 126, 12);
    for (const d of [-1, 1]) {
      k.flat(0, 0.021, z + 4.961 * d, 121, 0.039, gold, Ink.luminous);
      k.flat(0, 0.022, z + 5.381 * d, 123, 0.161, bronze, Ink.lacquer);
    }
  }
  for (const d of [-1, 1]) {
    k.flat(6.78 * d, 0.016, 0, 0.059, 139, light, Ink.luminous);
    k.flat(7.12 * d, 0.018, 0, 0.184, 139, bronze, Ink.lacquer);
    k.flat(32.5 * d, 0.013, 0, 11.432, 140, 0x38304a, Ink.mosaic, 12, 148);
    for (const j of [-1, 1]) k.flat(32.5 * d + j * 5.133, 0.014, 0, 0.078, 140, gold, Ink.luminous);
  }
  s.flush();
  for (const [l, r] of [
    [-62, -40],
    [-25, -8],
    [8, 25],
    [40, 62],
  ]) {
    for (const [b, t] of [
      [-70, -53],
      [-38, -22],
      [-18, -7],
      [7, 18],
      [22, 38],
      [53, 70],
    ]) {
      block(s, l, b, r, t);
    }
    s.flush();
  }
  for (const yaw of [0, PI * 0.5, PI, -PI * 0.5]) {
    const along = cos(yaw),
      side = sin(yaw);
    const near = abs(along) > 0.5 ? 73.51 : 62.314;
    const width = abs(along) > 0.5 ? 140 : 169;
    k.local(-near * side, 0, -near * along, yaw, () => {
      k.box(0, 7.379, -6.31, width, 15.937, 12.588, midnight, Ink.bricks);
      k.front(0, 9.884, 0, width, 11.18, 0x674454, Ink.skyline, 61, 4);
      k.front(0, 2.246, 0.01, width, 3.813, 0x763156, Ink.stalls, 44, 1);
      k.box(0, 4.121, 0.341, width, 0.132, 0.87, vermilion, Ink.luminous);
      for (let j = -12; j <= 12; j++) {
        const h = 15.919 + (yaw === 0 && abs(j) < 3 ? 7 : 67) * s.rng() ** 1.84;
        const d = 14.33 + s.rng() * 27;
        const w = 12.073 + s.rng() * 12;
        const x = j * 14.7;
        const col = plasters[floor(s.rng() * plasters.length)];
        k.box(x, h / 2, -d - 6.731, w, h, 13.393, col);
        k.front(x, h / 2, -d, w, h, col, Ink.skyline, floor(w * 0.47), round(h / 3.1));
        for (const u of [-1, 1])
          k.local(x + u * (w / 2 + 0.018), h / 2, -d - 6.711, u * PI * 0.5, () =>
            k.front(0, 0, 0, 13.37, h, col, Ink.skyline, 5, round(h / 3.1)),
          );
        k.box(x, h - 0.396, -d - 6.722, w + 0.613, 0.792, 14, iron);
        k.box(x, h + 2.826, -d - 6.763, 6, 6.14, 6.21, midnight);
        k.oval(x, h + 6.081, -d - 6.763, 0.318, 0.383, 0.319, vermilion, Ink.neon, 6, 4);
        k.box(x - w * 0.46, h * 0.5, -d + 0.148, 0.149, h, 0.189, trimmings[floor(8 * s.rng())], Ink.luminous);
      }
    });
  }
  s.flush()!.layers.set(1);
  farBlocks(s);
  overhead(s);
}

function overhead(s: Stage) {
  const k = s.k,
    small: Matrix4[] = [],
    large: Matrix4[] = [],
    caps = [];
  for (const x of [0, -32.5, 32.5]) {
    const w = x ? 7.61 : 8.046;
    for (const z of [-63, -56, -34, -28, -13, -8, 9, 16, 25, 32, 55, 63]) {
      const base = 6.758 + s.rng() * 1.343 + (x ? 0 : 1.032);
      const dip = 0.792 + s.rng() * 0.715;
      const slant = (s.rng() - 0.5) * 3;
      const point = (v: number, y: number): V => [x + (v - 0.5) * w * 2, base + y, z + slant * v];
      cable(k, point(0, 0), point(1, 0), dip, 0.036, iron, 0, 10);
      cable(k, point(0, 0.237), point(1, 0.137), dip + 0.421, 0.02, bronze, 0, 10);
      for (let j = 1; j < 10; j++) {
        const u = j / 10;
        const a = point(u, -4 * dip * u * (1 - u));
        const size = 0.768 + s.rng() * 0.416;
        caps.push(pose(...a, 0, size));
        const set = (j + z + 13) % 3 === 0 ? large : small;
        set.push(pose(...a, 0, size));
      }
    }
  }
  s.copies((k) => {
    k.post(0, -0.362, 0, 0.021, 0.367, iron, 0, 4);
    for (const y of [-0.961, -0.361]) k.post(0, y, 0, 0.16, 0.062, iron, Ink.lacquer, 8);
  }, caps).layers.set(1);
  for (const set of [small, large]) {
    s.copies((k) => {
      const col = set === small ? 0xff4a23 : 0xffce93;
      k.oval(0, -0.631, 0, 0.557, 0.653, 0.557, col, Ink.neon, 10, 7, 0, 0, 0, 0.797);
      k.post(0, -1.186, 0, 0.029, 0.203, vermilion, Ink.cloth, 4);
      k.box(0, -0.651, 0.278, 0.169, 0.169, 0.016, iron, Ink.lacquer, 0, 0, PI * 0.25);
      k.box(0, -0.651, 0.297, 0.067, 0.067, 0.016, light, Ink.luminous, 0, 0, PI * 0.25);
    }, set).layers.set(1);
  }
  s.flush()!.layers.set(1);
}
