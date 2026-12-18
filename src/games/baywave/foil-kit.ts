import { Fx, type Kit, type V } from "./kit";
import { raisedLetters } from "./raised-letters";

const { PI, sin } = Math;
export const trim = {
  ink: 0x192540,
  black: 0x142437,
  white: 0xfffae8,
  lemon: 0xffd03b,
  sky: 0x86e6f2,
  steel: 0x99bccb,
  coral: 0xff503b,
  navy: 0x0e4989,
};
const { ink, black, white, sky, steel } = trim;
export const rigs = [
  { c: 0xff4826, b: 0xffb21b, key: 0x0b6a88, number: "23", skin: 0xad5d3c, hair: 0x251624 },
  { c: 0x0cb6ad, b: 0xd1ef3c, key: 0x154d96, number: "51", skin: 0x875039, hair: 0x211c26 },
  { c: 0xffbb1e, b: 0xff4c31, key: 0x703598, number: "26", skin: 0xf5b68a, hair: 0xb6623d },
  { c: 0xf03578, b: 0xff9353, key: 0x3a3cb9, number: "16", skin: 0xce774c, hair: 0x4e291e },
  { c: 0x147ed1, b: 0x26eee1, key: 0xf23450, number: "32", skin: 0xf1a36f, hair: 0x301a28 },
];
export type Gear = (typeof rigs)[number];
export const stepZ = -0.536;
export const wishbone = 1.228;
export const boomLength = 2.144;
export function boomX(z: number) {
  return 0.331 * Math.max(0, sin((PI * z) / boomLength)) ** 0.671;
}
export function foilBoard(k: Kit, { c, b, key }: Gear, wing = true) {
  const outline = (u: number, v: number, y = 0): V => {
    const t = sin(PI * (0.026 + 0.967 * v)) ** 0.274;
    const width = t * (0.446 - 0.194 * v + 0.199 * sin(v * PI * 0.93));
    return [u * width, 0.035 + 0.177 * v ** 6 - 0.069 * u * u + y, 1.091 - 2.383 * v];
  };
  k.sheet(
    9,
    16,
    (u, v) => outline(2 * u - 1, v),
    () => c,
    Fx.lacquer,
    1,
  );
  k.sheet(
    9,
    16,
    (u, v) => outline(1 - 2 * u, v, -0.151),
    () => b,
    Fx.lacquer,
    1,
  );
  for (const d of [-1, 1]) {
    k.sheet(
      1,
      14,
      (u, v) => outline(d, v, -u * 0.151),
      () => white,
      Fx.lacquer,
    );
    k.sheet(
      1,
      14,
      (u, v) => {
        const p = outline(d, v, -0.063 - u * 0.043);
        p[0] += 0.005 * d;
        return p;
      },
      () => key,
      Fx.lacquer,
    );
    k.sheet(
      1,
      8,
      (u, v) => outline(d * (0.83 + u * 0.113), v * 0.919, 0.005),
      () => b,
      Fx.lacquer,
    );
    for (const [v, m] of [
      [0.719, b],
      [0.784, white],
      [0.852, key],
    ]) {
      k.sheet(
        7,
        2,
        (s, t) => outline(s * 0.729 * d, v + 0.043 * t + 0.051 * s, 0.006),
        () => m,
        Fx.lacquer,
        2,
      );
    }
  }
  for (const v of [0, 1])
    k.sheet(
      8,
      1,
      (u, t) => outline(u * 2 - 1, v, -0.151 * t),
      () => white,
      Fx.lacquer,
    );
  k.oval(0, 0.038, 0.291, 0.776, 0.087, 1.312, black, Fx.rubber, 18, 6, 0, 0, 0, 0.52);
  for (let i = -5; i <= 5; i++) k.box(0, 0.081, 0.299 + i * 0.088, 0.671, 0.008, 0.014, key, Fx.rubber);
  k.post(0, 0.058, stepZ, 0.126, 0.055, black, Fx.rubber, 14);
  k.post(0, 0.112, stepZ, 0.074, 0.097, steel, Fx.chrome, 12);
  if (!wing) return;
  k.oval(0, -0.125, 0.478, 0.136, 0.069, 0.461, black, Fx.rubber);
  k.oval(0, -0.637, 0.484, 0.058, 1.002, 0.169, black, Fx.lacquer, 10, 6, -0.052, 0, 0, 0.57);
  k.rod([0, -1.089, -0.078], [0, -1.082, 1.097], 0.047, ink, Fx.lacquer, 12, 0.021);
  k.oval(0, -1.091, 0.007, 1.197, 0.065, 0.24, ink, Fx.lacquer, 20, 5);
  k.oval(0, -1.09, 1.051, 0.594, 0.047, 0.141, c, Fx.lacquer, 13, 6);
  for (const d of [-1, 1])
    k.oval(0.527 * d, -1.107, 0.023, 0.179, 0.059, 0.173, b, Fx.lacquer, 9, 4, 0, -0.28 * d, -0.21 * d);
}
function cut(u: number, v: number, offset = 0): V {
  const z = 0.221 * v * v - 0.041 * sin(v * PI) + u * (2.15 - 1.827 * v ** 2.33);
  const y = v * 4.724 + 0.211 + u * (0.749 - 0.885 * v);
  const x = -0.163 * sin(PI * u) ** 0.849 * (1 - 0.748 * v);
  return [x + offset, y, z];
}
function fabric(k: Kit, from: number, to: number, color: number, sides = 2) {
  const bend = (v: number, u: number) => v + 0.149 * sin(v * PI) * u;
  k.sheet(
    12,
    Math.max(1, Math.round((to - from) * 24)),
    (u, v) => cut(u, bend(from + (to - from) * v, u)),
    () => color,
    Fx.silk,
    sides,
  );
}
export function clearSail(k: Kit) {
  fabric(k, 0.074, 0.34, sky, 1);
}
export function foilSail(k: Kit, { c, b, key, number }: Gear) {
  const panel = (from: number, to: number, color: number) => fabric(k, from, to, color);
  panel(0, 0.031, key);
  panel(0.031, 0.059, b);
  panel(0.059, 0.074, white);
  panel(0.34, 0.356, key);
  panel(0.356, 0.399, c);
  panel(0.399, 0.455, white);
  panel(0.455, 0.527, b);
  panel(0.527, 0.679, c);
  panel(0.679, 0.696, white);
  panel(0.696, 0.819, key);
  panel(0.819, 0.908, b);
  panel(0.908, 0.961, c);
  panel(0.961, 1, key);
  for (const d of [-1, 1]) {
    k.sheet(
      1,
      22,
      (u, v) => cut(0.024 + u * 0.052, v, d * 0.008),
      () => b,
      Fx.satin,
    );
    k.sheet(
      1,
      22,
      (u, v) => cut(0.849 + u * 0.073, v, d * 0.012),
      () => white,
      Fx.satin,
    );
    k.sheet(
      1,
      22,
      (u, v) => cut(0.948 + u * 0.051, v, d * 0.013),
      () => ink,
      Fx.satin,
    );
    k.local(-0.057 + 0.102 * d, 3.191, 0.787, d * PI * 0.5, () => {
      k.oval(0, 0, 0, 0.776, 0.774, 0.044, white, Fx.satin, 20, 6);
      k.ring(0, 0, 0.018, 0.337, 0.013, key, Fx.lacquer, 24);
      raisedLetters(k, number, 0, 0, 0.031, 0.302, ink, 1.181, Fx.satin);
    });
    const handle = (j: number): V => {
      const z = (j * boomLength) / 20;
      return [d * boomX(z), wishbone, z];
    };
    for (let j = 0; j < 20; j++) {
      k.rod(handle(j), handle(j + 1), 0.028, j < 2 || j >= 16 ? black : j % 5 ? ink : b, Fx.rubber, 7, 0.028, false);
    }
  }
  for (const v of [0.074, 0.34, 0.527, 0.696, 0.819, 0.961]) {
    for (let j = 0; j < 8; j++) {
      const arc = (u: number) => cut(u, v + 0.149 * sin(v * PI) * u);
      k.rod(arc(j / 8), arc((j + 1) / 8), 0.011, steel, Fx.chrome, 6, 0.011, false);
    }
  }
  for (let j = 0; j < 16; j++) {
    const m = (v: number) => cut(0, v);
    k.rod(m(j / 16), m((j + 1) / 16), 0.046 - 0.00129 * j, j > 13 ? b : ink, Fx.lacquer, 7, 0.045 - 0.00129 * j, false);
  }
  k.post(0, -0.093, 0, 0.049, 0.351, black, Fx.rubber, 10);
  k.post(0, 1.041, -0.025, 0.062, 0.238, c, Fx.chrome, 9);
  k.oval(0, 4.956, 0.222, 0.127, 0.141, 0.127, white, Fx.lamp, 8, 5);
  k.rod([0, 0.965, 2.146], [0, wishbone + 0.025, boomLength], 0.016, ink, Fx.chrome);
}
