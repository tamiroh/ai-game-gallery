import { Kit, Fx, tone, type V } from "./kit";
import { TAU, dice, type Point } from "./map";
import { Grounds } from "./grounds";
import { person } from "./citizens";
import { badge, type Emblem } from "./signs";
import { parasol } from "./beach";
import { cream, iron, wood, bench, lantern } from "./scenery";
import { flyer, pot } from "./architecture";

const gold = 0xf2a334,
  teal = 0x13757a,
  navy = 0x294464;
const coral = 0xf35543,
  warm = 0xffd586,
  ice = 0x88cece;
export const cafeColors = [0x20867d, 0xf45042, 0xffaf25, 0x22639b, 0xeb5a73, 0x0a7561];
export function bollard(k: Kit, x: number, z: number, c: number) {
  k.post(x, 0, z, 0.148, 0.088, iron, Fx.chrome, 7);
  k.post(x, 0.082, z, 0.087, 0.763, c, Fx.chrome, 8, 0.072);
  k.post(x, 0.601, z, 0.093, 0.138, cream, Fx.lamp);
  k.post(x, 0.819, z, 0.103, 0.048, c);
}
export function strings(k: Kit, a: Point, b: Point, h: number, dip: number, shade: number, cloth = false) {
  const n = Math.round(Math.hypot(a.x - b.x, a.z - b.z) / 1.733);
  const p = (i: number): V => {
    const t = i / n;
    return [a.x + (b.x - a.x) * t, h - dip * 4 * t * (1 - t), a.z + (b.z - a.z) * t];
  };
  for (let i = 0; i < n; i++) {
    const lo = p(i),
      hi = p(i + 1);
    k.rod(lo, hi, 0.021, navy, Fx.paint, 4, 0.021, false);
    if (cloth) {
      const j = p(i + 0.5);
      j[0] += 0.082 * Math.cos(i * 0.967);
      j[1] -= 0.724;
      const col = i % 3 === 0 ? shade : i % 3 === 1 ? cream : gold;
      k.tri(lo, hi, j, col);
      k.tri(j, hi, lo, col);
      k.oval(lo[0], lo[1] - 0.114, lo[2], 0.17, 0.213, 0.17, warm, Fx.lamp, 5, 4);
    } else {
      k.post(lo[0], lo[1] - 0.236, lo[2], 0.026, 0.244, iron, Fx.paint, 4);
      lantern(k, lo[0], lo[1] - 0.449, lo[2], i % 2 === 0 ? shade : warm, 0.185);
    }
  }
}
export function table(g: Grounds, x: number, z: number, c: number, angle = 0, cover = true) {
  const side = Math.abs(Math.sin(angle)) > 0.5;
  g.solid(x, z, side ? 1.217 : 2.566, side ? 2.566 : 1.217, 1.017);
  g.detail(
    x,
    z,
    113,
    (k) => {
      if (cover) parasol(k, c, 2.893, 1.755);
      k.post(0, 0, 0, 0.343, 0.102, iron, Fx.panel, 9, 0.138);
      k.post(0, 0.074, 0, 0.066, 0.726, wood);
      k.post(0, 0.731, 0, 0.673, 0.084, 0xb67147, Fx.deck, 14);
      k.post(0, 0.769, 0, 0.678, 0.019, gold, Fx.chrome, 14);
      for (const d of [-1, 1]) {
        k.box(0.987 * d, 0.483, 0, 0.557, 0.123, 0.643, c, Fx.panel);
        k.box(1.197 * d, 0.803, 0, 0.083, 0.6, 0.638, c, Fx.panel, 0, 0, -0.108 * d);
        for (const i of [-1, 1]) {
          k.box(d * 0.781, 0.246, i * 0.237, 0.057, 0.491, 0.069, iron);
          k.box(d * 1.173, 0.236, i * 0.237, 0.062, 0.481, 0.065, iron);
        }
        k.post(d * 0.413, 0.817, 0.061, 0.122, 0.039, cream, Fx.porcelain, 9);
        k.post(d * 0.391, 0.846, 0.067, 0.061, 0.173, ice, Fx.glass, 9, 0.079);
        k.post(d * 0.391, 0.923, 0.067, 0.078, 0.103, d > 0 ? 0xfc8623 : 0x48bca2, Fx.chrome, 9);
        k.rod([d * 0.39, 0.999, 0.071], [d * 0.334, 1.108, 0.026], 0.008, cream, Fx.paint, 5);
      }
      if (!cover) pot(k, 0, 0.824, 0, 0.404, 441, true);
    },
    angle,
  );
}
function goods(k: Kit, id: number) {
  const r = dice(id + 771);
  for (let j = 0; j < 4; j++) {
    const x = 1.14 - j * 0.773;
    k.box(x, 1.146, 1.145, 0.74, 0.067, 0.564, 0xbc7442, Fx.deck);
    const fruit = [0xfe8737, 0xd5283c, 0x84b33a, 0xfbd534, 0x75224d][Math.floor(r() * 5)];
    for (let i = 0; i < 9; i++) {
      const y = 1.239 + (i > 6 ? 0.116 : 0);
      const u = x + ((i % 3) - 1) * 0.171;
      const v = 1.153 + (i < 3 ? -0.101 : i < 7 ? 0.117 : 0);
      k.oval(u, y, v, 0.177, 0.173 + 0.051 * r(), 0.183, fruit, Fx.paint, 6, 4);
      if (i % 3 === 0) k.oval(u + 0.026, y + 0.087, v, 0.078, 0.029, 0.069, 0x539a4b, Fx.leaf, 4, 3, 0.151, 0, 0.467);
    }
  }
}
function snack(k: Kit, id: number) {
  for (const d of [-1, 1]) {
    k.post(0.821 * d, 1.133, 1.108, 0.236, 0.137, cream, Fx.porcelain, 13, 0.327);
    k.post(0.821 * d, 1.251, 1.108, 0.314, 0.035, 0xffa737, Fx.paint, 12);
    k.oval(0.719 * d, 1.296, 1.108, 0.174, 0.067, 0.156, cream);
    k.oval(0.714 * d, 1.325, 1.111, 0.097, 0.031, 0.091, 0xff9b18);
    k.oval(0.913 * d, 1.302, 1.094, 0.137, 0.076, 0.242, 0x879d3a, Fx.leaf, 6, 5);
    for (const j of [-1, 1]) k.rod([0.932 * d, 1.184, 1.086], [1.094 * d, 1.637, 1.084 + 0.076 * j], 0.014, wood);
    lantern(k, 1.874 * d, 2.212, 1.652, id % 2 === 0 ? 0xfb654f : warm);
  }
  k.box(0, 1.277, 1.047, 0.432, 0.31, 0.126, 0xe9d8b5, Fx.panel);
}
function serviceDoor(k: Kit, id: number, c: number, brand: Emblem | number) {
  k.local(0, 0, -1.458, Math.PI, () => {
    k.box(-1.42, 1.142, 0.021, 1.236, 2.21, 0.095, cream, Fx.panel);
    k.box(-1.42, 1.107, 0.094, 1.017, 2.083, 0.083, c, Fx.woodgrain);
    k.box(-1.42, 1.608, 0.134, 0.738, 0.63, 0.041, navy, Fx.chrome);
    k.front(-1.42, 1.608, 0.158, 0.62, 0.517, ice, Fx.glass);
    k.box(-1.763, 1.018, 0.18, 0.071, 0.193, 0.079, gold, Fx.chrome);
    k.box(-1.664, 1.021, 0.241, 0.276, 0.041, 0.066, gold, Fx.chrome);
    k.box(-1.421, 2.391, 0.067, 1.487, 0.077, 0.321, c, Fx.panel);
    k.box(-1.421, 2.318, 0.147, 0.641, 0.062, 0.09, warm, Fx.lamp);
    k.box(0.842, 1.391, 0.041, 2.468, 1.234, 0.118, navy, Fx.panel);
    k.front(0.842, 1.394, 0.102, 2.346, 1.097, 0xf1d19e, Fx.woodgrain);
    for (let j = 0; j < 3; j++) flyer(k, 0.094 + j * 0.748, 1.403, 0.113, 0.656, 0.926, (id * 7 + j + 14) % 24);
    for (const d of [-1, 1]) {
      k.box(d * 2.202, 1.412, 0.025, 0.136, 2.781, 0.139, c, Fx.panel);
      k.box(0.84, 1.411 + d * 0.662, 0.046, 2.521, 0.095, 0.22, cream);
      k.local(2.311 * d, 1.731, -1.48, (d * Math.PI) / 2, () => {
        k.box(0, 0, 0.01, 1.842, 0.806, 0.114, cream);
        badge(k, 0, 0, 0.075, 1.736, 0.697, brand);
      });
    }
    k.box(0.841, 0.497, 0.036, 1.571, 0.332, 0.062, iron, Fx.panel);
    for (let i = -2; i <= 2; i++) k.box(0.841, 0.497 + 0.053 * i, 0.088, 1.494, 0.033, 0.044, teal, Fx.chrome, 0.298);
  });
}
export function kiosk(g: Grounds, x: number, z: number, angle: number, id: number, c: number, brand: Emblem | number) {
  const side = Math.abs(Math.sin(angle)) > 0.5;
  g.solid(x, z, side ? 2.866 : 4.72, side ? 4.72 : 2.866, 3.519);
  g.draw((k) =>
    k.local(x, 0, z, angle, () => {
      k.box(0, 0.536, 0, 4.622, 1.072, 2.833, c, Fx.siding);
      k.box(0, 1.748, -1.334, 4.639, 2.549, 0.227, wood, Fx.deck);
      k.box(0, 1.043, 1.123, 4.853, 0.167, 0.828, 0xdeae74, Fx.deck);
      k.box(0, 2.994, 0, 5.073, 0.233, 3.78, c, Fx.panel, 0.109);
      k.box(0, 2.589, 1.84, 5.021, 0.384, 0.134, cream);
      k.box(0, 3.452, 0.373, 3.326, 1.237, 0.142, navy);
      badge(k, 0, 3.524, 0.474, 3.197, 1.144, brand);
      for (const d of [-1, 1]) k.box(d * 2.216, 1.647, 0, 0.17, 2.676, 2.861, c, Fx.siding);
    }),
  );
  g.detail(
    x,
    z,
    97,
    (k) => {
      for (let j = -5; j <= 5; j++) {
        const col = j % 2 === 0 ? cream : c;
        k.box(j * 0.472, 3.143, 0, 0.471, 0.091, 3.868, col, Fx.panel, 0.109);
        k.box(j * 0.456, 2.587, 1.925, 0.456, 0.511, 0.066, col);
      }
      k.box(0, 2.556, 1.37, 3.294, 0.103, 0.257, warm, Fx.lamp);
      serviceDoor(k, id, c, brand);
      k.local(0.286, 0.052, 0.235, Math.PI - 0.086, () => person(k, id, "serve"));
      for (const a of [-1, 1])
        for (let i = 0; i < 3; i++) {
          k.box(1.392 * a, 1.477 + 0.467 * i, -0.913, 0.971, 0.078, 0.623, tone(wood, 1.29));
          for (let j = 0; j < 3; j++)
            k.post(
              a * (1.164 + 0.251 * j),
              1.511 + 0.467 * i,
              -0.763,
              0.08,
              0.297,
              cafeColors[(id + i + j) % 6],
              Fx.chrome,
            );
        }
      if (id % 3 === 2) goods(k, id);
      else snack(k, id);
      for (const d of [-1, 1]) k.box(0, 0.491 + 0.279 * d, 1.431, 4.549, 0.084, 0.089, cream);
      badge(k, 0, 0.473, 1.464, 1.771, 0.652, brand);
    },
    angle,
  );
  g.lamp(x + Math.sin(angle) * 1.5, z + Math.cos(angle) * 1.5, 8.715, warm, 0.544);
}
export function pergola(g: Grounds, x: number, z: number, angle: number, c: number, count = 3) {
  const length = 4.135 * count;
  const side = Math.abs(Math.sin(angle)) > 0.5;
  const along = Math.sign(side ? Math.sin(angle) : Math.cos(angle));
  g.draw((k) =>
    k.local(x, 0, z, angle, () => {
      k.flat(0, 0.054, 0, length + 0.775, 4.473, 0xaf7244, Fx.deck);
      for (let i = 0; i <= count; i++) {
        const x = i * 4.135 - length / 2;
        for (const d of [-1, 1]) {
          k.post(x, 0, 1.816 * d, 0.139, 3.758, c, Fx.paint, 7, 0.101);
          k.post(x, 0.164, 1.816 * d, 0.156, 0.512, brass, Fx.chrome);
        }
        k.box(x, 3.813, 0, 0.233, 0.313, 4.587, c);
      }
      for (const d of [-1, 1]) {
        k.box(0, 3.577, d * 1.809, length + 0.792, 0.297, 0.224, c);
        k.box(0, 3.429, d * 1.79, length + 0.225, 0.073, 0.081, warm, Fx.lamp);
      }
    }),
  );
  const at = (dx: number, dz: number) => [x + along * (side ? dz : dx), z + along * (side ? -dx : dz)] as const;
  for (let i = 0; i <= count; i++) {
    for (const d of [-1, 1]) g.solid(...at(i * 4.135 - length / 2, 1.816 * d), 0.348, 0.348, 4.114);
    if (i === count) continue;
    g.solid(...at((i + 0.5) * 4.135 - length / 2, -0.995), side ? 0.81 : 2.44, side ? 2.44 : 0.81, 1.214);
  }
  g.detail(
    x,
    z,
    128,
    (k) => {
      for (let j = 0; j <= count * 8; j++) k.box(j * 0.5169 - length * 0.5, 4.04, 0, 0.172, 0.199, 4.631, wood);
      for (let i = 0; i < count; i++) {
        const x = (i + 0.5) * 4.135 - length * 0.5;
        bench(k, x, 0.067, -0.995);
        for (const d of [-1, 1]) {
          k.oval(x, 4.119, d * 1.731, 4.271, 0.749, 1.829, teal === c ? 0x689e3a : 0x9b83c6, Fx.leaf, 10, 6);
          if (i % 2 === 0) lantern(k, x, 2.996, d * 1.784, 0xffba65, 0.18);
        }
      }
    },
    angle,
  );
  g.lamp(x, z, 9.62, warm, 0.471);
}
const brass = 0xcd8141;
export function pavilion(k: Kit, c: number, r: number, top: number) {
  k.post(0, 0, 0, r, 0.061, 0xa05d3a, Fx.deck, 12);
  for (let i = 0; i < 12; i++) {
    const point = (t: number, u: number, h: number): V => [
      u * Math.cos((TAU * t) / 12),
      h,
      u * Math.sin((TAU * t) / 12),
    ];
    const a = point(i, r * 0.874, 0),
      b = point(i, r * 1.079, top),
      d = point(i + 1, r * 1.079, top);
    if (i % 2 === 0) k.post(a[0], 0, a[2], 0.241, top, cream, Fx.paint, 8, 0.161);
    const tip = point(i, 0, top + r * 0.59);
    const color = i % 2 ? cream : c;
    k.tri(tip, d, b, color);
    k.tri(tip, b, d, tone(color, 0.7));
    k.rod(b, d, 0.119, c, Fx.chrome, 6);
    k.rod(b, tip, 0.11, navy);
    k.oval(b[0], b[1] - 0.184, b[2], 0.229, 0.266, 0.229, warm, Fx.lamp, 6);
  }
  k.post(0, top + r * 0.522, 0, 0.213, r * 0.391, brass, Fx.chrome);
  k.oval(0, top + r * 0.917, 0, 0.632, 0.641, 0.632, coral, Fx.lamp);
}
