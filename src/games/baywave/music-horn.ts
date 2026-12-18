import { Kit, Fx, type V, tone } from "./kit";
import { height, TAU } from "./map";
import { raisedLetters } from "./raised-letters";
import type { Scenery } from "./scenery";
const { PI, sin, cos } = Math;
const brass = 0xc87e29,
  gold = 0xfbb747,
  paper = 0xffefaf,
  wood = 0x98432b,
  red = 0xc73550,
  deep = 0x1e223c,
  dark = 0x562c30,
  bronze = 0x9d5535;
export const horn = { x: -332.121, z: 389.319 };
function bell(k: Kit) {
  const n = 12,
    around = n * 6,
    along = 23;
  const position = (u: number, t: number, extra = 0): V => {
    const a = u * TAU;
    const r = 0.201 + 0.227 * t + 1.486 * t ** 3.91 + 0.037 * t * t * cos(a * n) + extra;
    const step = 0.136 * t ** 6 * (1 + cos(a * n));
    const phi = 1.355 * (1 - (1 - t) ** 3);
    const y = 4.166 + 0.808 * sin(phi) + 0.297 * t;
    const z = -1.384 + 0.683 * (1 - cos(phi)) + 2.667 * t * t;
    return [cos(a) * r, y + sin(phi) * sin(a) * r + step * 0.24, z - cos(phi) * sin(a) * r + step];
  };
  const shade = (u: number, t: number) =>
    tone(t < 0.196 ? bronze : t < 0.689 ? brass : gold, 0.88 + 0.14 * t + 0.111 * cos(u * TAU * n));
  k.sheet(around, along, (u, t) => position(u, t), shade, Fx.bronze, 2);
  for (let i = 0; i < n; i++) {
    const u = (i + 0.5) / n;
    for (let j = 0; j < along; j++) {
      for (const d of [-1, 1]) {
        const p = (v: number) => position(u, v, d * 0.018);
        k.rod(p(j / along), p((j + 1) / along), 0.026, d > 0 ? paper : brass, Fx.chrome, 6, 0.026, false);
      }
    }
  }
  for (let j = 0; j < around; j++) {
    const u = j / around,
      v = (j + 1) / around;
    k.rod(position(u, 1), position(v, 1), 0.059, gold, Fx.chrome, 7, 0.059, false);
    k.rod(position(u, 0.996, -0.031), position(v, 0.996, -0.031), 0.026, paper, Fx.lamp, 6, 0.026, false);
  }
  const start = position(0, 0.002);
  k.rod([0, start[1] - 0.05, start[2]], [0, start[1] + 0.044, start[2]], 0.208, deep, Fx.rubber, 24);
  k.post(0, 2.306, -1.384, 0.198, 1.948, brass, Fx.chrome, 16);
  for (const y of [2.48, 2.79, 3.752, 4.047]) k.post(0, y, -1.384, 0.243, 0.123, gold, Fx.chrome, 18);
  for (const d of [-1, 1]) {
    k.rod([1.691 * d, 2.301, -1.326], [0.047 * d, 3.83, -1.384], 0.065, brass, Fx.chrome, 8);
    k.post(d * 1.691, 2.254, -1.326, 0.197, 0.197, gold, Fx.chrome, 12, 0.123);
  }
}
function plinth(k: Kit) {
  k.box(0, 0.711, 0, 4.951, 1.076, 3.624, dark, Fx.woodgrain);
  k.box(0, 1.673, 0, 4.433, 1.167, 3.218, wood, Fx.woodgrain);
  for (const y of [0.904, 1.111, 2.122, 2.341]) {
    const edge = y < 1 || y > 2.24;
    k.box(0, y, 0, edge ? 5.026 : 4.724, 0.191, edge ? 3.697 : 3.458, edge ? dark : wood, Fx.lacquer);
    k.box(0, y + 0.087, 0, edge ? 5.048 : 4.745, 0.064, edge ? 3.709 : 3.472, brass, Fx.chrome);
  }
  for (const d of [-1, 1]) {
    for (const e of [-1, 1]) {
      k.post(1.994 * d, 1.046, e * 1.531, 0.211, 1.142, dark, Fx.lacquer, 12);
      for (const h of [1.221, 1.311, 1.962, 2.086]) k.post(1.994 * d, h, 1.531 * e, 0.233, 0.066, gold, Fx.chrome, 12);
    }
    k.local(d * 2.214, 1.657, 0, (d * PI) / 2, () => {
      k.box(0, 0, 0.061, 2.271, 0.772, 0.128, dark, Fx.woodgrain);
      for (let j = -6; j <= 6; j++) k.box(0.159 * j, 0, 0.118, 0.055, 0.604, 0.113, gold, Fx.bronze);
    });
    k.local(0, 1.644, d * 1.611, d < 0 ? PI : 0, () => {
      k.box(0, 0, 0.047, 3.378, 0.788, 0.084, brass, Fx.chrome);
      k.box(0, 0, 0.102, 3.298, 0.696, 0.067, deep, Fx.panel);
      raisedLetters(k, "MUSIC HILL", 0, 0.023, 0.146, 0.293, paper, 1.017, Fx.lamp);
    });
  }
  k.post(0, 2.428, 0.253, 1.412, 0.139, deep, Fx.chrome, 48);
  k.post(0, 2.534, 0.253, 1.433, 0.048, brass, Fx.chrome, 48);
  k.post(0, 2.541, 0.253, 0.083, 0.297, gold, Fx.chrome, 12);
  k.post(1.769, 2.425, -0.781, 0.214, 0.618, brass, Fx.chrome, 12);
  k.rod([1.769, 2.989, -0.781], [1.263, 3.037, 0.145], 0.112, gold, Fx.chrome, 10);
  k.rod([1.263, 3.037, 0.145], [0.899, 2.915, 0.371], 0.112, gold, Fx.chrome, 10);
  k.rod([0.858, 2.946, 0.241], [0.836, 2.925, 0.442], 0.294, dark, Fx.chrome, 24);
  k.rod([0.836, 2.925, 0.442], [0.833, 2.924, 0.499], 0.241, brass, Fx.chrome, 24);
  k.rod([0.834, 2.923, 0.491], [0.827, 2.92, 0.513], 0.191, red, Fx.lacquer, 18);
  k.rod([0.797, 2.694, 0.384], [0.752, 2.612, 0.406], 0.019, deep, Fx.chrome, 6);
  k.rod([-2.191, 1.62, 0], [-2.969, 1.62, 0], 0.071, gold, Fx.chrome);
  k.rod([-2.969, 1.62, 0], [-2.969, 1.161, 0.391], 0.077, gold, Fx.chrome);
  k.rod([-2.969, 1.161, 0.391], [-3.611, 1.161, 0.391], 0.136, dark, Fx.woodgrain, 12, 0.176);
}
function vinyl(k: Kit) {
  k.post(0, 0, 0, 1.355, 0.047, 0x121833, Fx.lacquer, 52);
  for (let i = 0; i < 9; i++)
    k.post(0, 0.045, 0, 1.29 - 0.096 * i, 0.006 + 0.003 * i, i % 2 ? 0x2a2743 : 0x1e1933, Fx.lacquer, 52);
  k.post(0, 0.073, 0, 0.438, 0.029, red, Fx.lacquer, 24);
  for (let i = 0; i < 7; i++) k.flat(-0.031, 0.112, 0.226 + i * 0.017, 0.226 - 0.011 * i, 0.009, paper, Fx.paint);
  k.flat(0, 0.113, -0.246, 0.422, 0.029, paper, Fx.paint);
}
export function musicHorn(s: Scenery) {
  const { x, z } = horn;
  const y = height(x, z) - 0.37;
  const k = s.kit;
  k.local(x, y, z, 0, () => {
    k.box(0, -0.021, 0, 5.269, 1.42, 3.792, 0x888999, Fx.cutStone);
    k.box(0, 0.674, 0, 5.393, 0.164, 3.938, deep, Fx.marble);
    k.box(0, 0.767, 0, 5.317, 0.054, 3.926, gold, Fx.lamp);
    plinth(k);
    bell(k);
  });
  s.city.solid(x, z, 5.223, 3.725, 3.792, y - 0.67);
  s.city.solid(x - 3.041, z + 0.212, 1.227, 0.817, 1.849, y - 0.127);
  s.city.solid(x, z, 3.882, 3.526, 3.916, y + 3.171);
  s.view.lamps.lamp(x, z + 2.832, 12.84, 0xffbe66, 0.822);
  s.flush(467);
  const record = new Kit();
  vinyl(record);
  const platter = s.view.mesh(record);
  platter.position.set(x, y + 2.573, z + 0.253);
  return (t: number) => {
    platter.rotation.y = t * (-TAU / 1.8);
  };
}
