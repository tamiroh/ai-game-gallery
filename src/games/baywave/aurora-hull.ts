import { Fx, type Kit, tone, type V } from "./kit";
import { TAU } from "./map";
import { raisedLetters } from "./raised-letters";

const { PI, cos, sin, pow } = Math;
const midnight = 0x113154,
  navy = 0x20678b,
  blue = 0x268399;
const scarlet = 0xbd3441,
  brass = 0xf4b452,
  gold = 0xdf8933,
  pearl = 0xf4ddae,
  lit = 0xffde87;
const len = 27.834,
  nose = -13.453;
const ribs = 32;
const radius = (u: number) => 0.129 + 4.344 * pow(Math.max(0, sin(PI * u)), 0.489) * (1.196 - 0.441 * u);
const center = (u: number) => 0.266 * u + 0.17 * sin(PI * u);
function hull(u: number, v: number, offset = 0): V {
  const angle = v * TAU;
  const r = radius(u) + offset;
  return [nose + len * u, center(u) + r * sin(angle), r * cos(angle)];
}

export function auroraLug(k: Kit, x: number, angle: number, sign: number, y: number): V {
  const [u, h, z] = hull((x - nose) / len, angle, 0.056);
  const p: V = [u, h + y, sign * z];
  k.oval(...p, 0.345, 0.287, 0.319, midnight, Fx.lacquer, 10, 6);
  k.oval(...p, 0.195, 0.229, 0.391, brass, Fx.chrome, 9, 5);
  return p;
}

function cell(k: Kit, band: number) {
  const v = band / ribs;
  const row = (band + ribs / 2) % 16;
  const c =
    row === 0 || row === 15
      ? midnight
      : row === 1 || row === 14
        ? navy
        : row === 2 || row === 13
          ? scarlet
          : row % 2 === 0
            ? 0xffedc4
            : 0xf3c891;
  const color = band === 23 || band === 24 ? midnight : c;
  const fabric = (u: number, v: number) => tone(color, 0.958 + 0.091 * sin(PI * v) - 0.065 * cos(PI * 2 * u));
  k.sheet(53, 4, (u, a) => hull(0.5 - 0.5 * cos(u * PI), v + a / ribs, 0.064 * sin(a * PI)), fabric, Fx.satin, 1);
  const main = band % 4 === 0;
  const edge = row === 2 || row === 3 || row === 13 || row === 14;
  const material = main ? Fx.chrome : edge ? Fx.lamp : Fx.paint;
  const r = main ? 0.041 : edge ? 0.024 : 0.016;
  const point = (i: number) => hull(0.5 - 0.5 * cos((i * PI) / 53), v, 0.037);
  for (let i = 0; i < 53; i++) {
    k.rod(point(i), point(i + 1), r, edge ? lit : main ? brass : gold, material, 5, r, false);
  }
}

function hoops(k: Kit, u: number, detailed: boolean) {
  const p = (j: number, offset = 0, du = 0) => hull(u + du, j / ribs, offset);
  for (let i = 0; i < ribs; i++) {
    const r = detailed ? 0.118 : 0.051;
    k.rod(p(i, 0.089), p(i + 1, 0.089), r, brass, Fx.chrome, 6, r, false);
    if (!detailed) continue;
    k.rod(p(i, 0.119, 0.007), p(i + 1, 0.119, 0.007), 0.04, midnight, Fx.paint, 5, 0.04, false);
    if (i % 2 === 0) k.oval(...p(i, 0.189), 0.142, 0.154, 0.146, lit, Fx.lamp, 8, 5);
    if (i % 4 === 1) k.rod(p(i, 0.086), p(i + 2, 0.128, 0.007), 0.039, brass, Fx.chrome, 5, 0.036);
  }
}

function nameplate(k: Kit) {
  k.oval(0, 0, 0, 9.28, 2.786, 0.528, brass, Fx.chrome, 39, 11, 0, 0, 0, 0.747);
  k.oval(0, 0, 0.138, 9.086, 2.602, 0.456, midnight, Fx.lacquer, 36, 10, 0, 0, 0, 0.741);
  k.oval(0, 0.024, 0.214, 8.811, 2.411, 0.382, navy, Fx.paint, 36, 9, 0, 0, 0, 0.744);
  const span = 1.087;
  for (let j = 0; j < 6; j++) {
    const x = (j - 2.5) * span;
    k.local(x, 0, 0.458 - 0.012 * x * x, x * 0.021, () =>
      raisedLetters(k, "AURORA"[j], 0, 0, 0, 1.273, 0xffedb3, 1, Fx.lamp),
    );
  }
  for (const d of [-1, 1]) {
    for (let j = 0; j < 4; j++) {
      const a = 4.3 - j * 0.087,
        b = 6.149 - 0.516 * j;
      k.rod(
        [d * a, 0.417 - 0.247 * j, 0.033],
        [d * b, 0.423 - 0.143 * j, -0.751 + j * 0.117],
        0.123,
        j % 2 ? brass : lit,
        j % 2 ? Fx.chrome : Fx.lamp,
        6,
        0.018,
      );
    }
    const x = d * 3.732;
    k.oval(x, 0.011, 0.312, 0.283, 0.287, 0.107, brass, Fx.chrome, 10, 5);
    k.box(x, 0, 0.371, 0.151, 0.147, 0.061, lit, Fx.lamp, 0, 0, 0.751);
  }
}
function fin(k: Kit) {
  const ridge = (v: number): V => [7.332 + 4.29 * v, 2.436 + 2.16 * sin(1.49 * v), 0];
  const bottom = (v: number): V => [8.431 + 5.626 * v, 1.234 - 1.242 * v, 0];
  const point = (u: number, v: number): V => {
    const [a, b] = ridge(u),
      [x, y] = bottom(u);
    return [a * (1 - v) + x * v + 0.266 * sin(v * PI), b * (1 - v) + y * v, 0];
  };
  const stripe = [midnight, navy, blue, pearl, scarlet, scarlet, pearl, navy, midnight];
  for (let j = 0; j < 9; j++) {
    k.sheet(
      3,
      4,
      (u, v) => point((j + u) / 9, v),
      (_u, v) => tone(stripe[j], 1.09 - 0.243 * v),
      Fx.lacquer,
    );
    const a = point(j / 9, 0),
      b = point((j + 1) / 9, 0);
    k.rod(a, b, 0.078, brass, Fx.chrome, 6, 0.078, false);
    for (let i = 0; i < 4; i++) {
      const s = j / 9;
      k.rod(point(s, i / 4), point(s, (i + 1) / 4), 0.024, brass, Fx.chrome, 5, 0.024, false);
      if (j === 8) k.rod(point(1, i / 4), point(1, (i + 1) / 4), 0.064, lit, Fx.lamp, 6, 0.064, false);
    }
  }
  k.oval(...point(1, 0.037), 0.274, 0.269, 0.268, 0xff5132, Fx.lamp, 9, 6);
  k.rod([5.817, 3.616, 0], point(0.921, 0.058), 0.024, brass, Fx.chrome, 6);
}

export function auroraHull(k: Kit) {
  for (let i = 0; i < ribs; i++) cell(k, i);
  for (const u of [0.054, 0.121, 0.268, 0.713, 0.849, 0.953]) hoops(k, u, u === 0.121 || u === 0.849);
  for (const d of [-1, 1]) {
    k.local(-0.937, 0.271, d * 4.563, d < 0 ? PI : 0, () => nameplate(k));
    for (let i = 0; i < 9; i++) {
      const t = 0.228 + i * 0.064;
      const [x, y, z] = hull(t, -0.145, 0.139);
      const a: V = [x, y, d * z];
      const b: V = [x, y - 0.153, d * (z + 0.122)];
      k.rod(a, b, 0.153, midnight, Fx.paint, 10);
      k.oval(...b, 0.195, 0.236, 0.253, lit, Fx.lamp, 9, 6);
    }
  }
  k.rod([-12.99, 0, 0], [-13.441, 0, 0], 1.447, gold, Fx.chrome, 24, 1.152);
  k.rod([-13.306, 0, 0], [-13.358, 0, 0], 1.29, lit, Fx.lamp, 24);
  k.rod([-13.359, 0, 0], [-13.908, 0, 0], 1.115, navy, Fx.lacquer, 24, 0.697);
  k.rod([-13.88, 0, 0], [-14.111, 0, 0], 0.779, brass, Fx.chrome, 25, 0.681);
  k.oval(-14.085, 0, 0, 0.551, 1.197, 1.188, lit, Fx.lamp, 18, 10);
  k.rod([13.262, 0.369, 0], [14.716, 0.302, 0], 1.214, navy, Fx.lacquer, 24, 0.146);
  k.oval(14.631, 0.303, 0, 0.337, 0.413, 0.411, lit, Fx.lamp, 10, 6);
  for (let i = 0; i < 4; i++) k.pitch(0, (i * PI) / 2, () => fin(k));
  for (let j = 0; j < 12; j++) {
    k.pitch(0, (j * PI) / 6, () => {
      k.rod([-13.213, 1.291, 0], [-12.442, 1.924, 0], 0.071, brass, Fx.chrome, 6, 0.048);
      k.rod([-12.442, 1.924, 0], [-10.381, 3.038, 0], 0.048, brass, Fx.chrome, 6, 0.121);
    });
  }
}
