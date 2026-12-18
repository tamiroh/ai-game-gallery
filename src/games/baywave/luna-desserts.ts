import { Fx, type Kit, type V } from "./kit";
import { TAU } from "./map";
import { face, pupil } from "./street-cats";

const { sin, cos } = Math;
const cream = 0xffecd0,
  sugar = 0xfff5e7,
  cocoa = 0x623133,
  berry = 0xe5233d,
  gold = 0xd1832a,
  honey = 0xffc957,
  pink = 0xf77c94,
  matcha = 0x90bb54,
  mint = 0x53ccbe,
  apricot = 0xf98948,
  biscuit = 0xcf8843,
  sky = 0x61dbea;
function cherry(k: Kit, x: number, y: number, z: number) {
  k.oval(x, y, z, 0.115, 0.113, 0.118, berry, Fx.lacquer, 10, 6);
  k.rod([x, y + 0.041, z], [x + 0.046, y + 0.147, z - 0.027], 0.007, 0x538546, Fx.paint, 5);
  k.oval(x + 0.073, y + 0.111, z - 0.024, 0.119, 0.031, 0.062, matcha, Fx.paint, 7, 4, -0.36, 0, -0.531);
}
function whip(k: Kit, x: number, y: number, z: number, r: number) {
  k.oval(x, y, z, r * 2, r * 1.421, r * 2, sugar, Fx.paint, 10, 5);
  k.post(x, y, z, r * 0.893, r * 1.353, sugar, Fx.paint, 10, 0.016);
  k.oval(x + 0.014, y + r * 1.254, z, r * 0.674, r * 0.785, r * 0.582, sugar, Fx.paint, 8, 4, 0, 0, -0.728);
}
export function shell(k: Kit, x: number, y: number, z: number, color: number, r: number) {
  k.post(x, y - 0.286 * r, z, r * 0.974, 0.571 * r, sugar, Fx.paint, 14);
  for (const d of [-1, 1]) {
    k.oval(x, y + d * 0.351 * r, z, r * 2, r * 0.746, r * 2, color, Fx.paint, 14, 6);
    k.post(x, y + d * 0.196 * r - r * 0.071, z, r * 1.013, 0.142 * r, color, Fx.paint, 14);
  }
}

function parfait(k: Kit) {
  k.post(0, 0, 0, 0.151, 0.029, sky, Fx.lacquer, 16);
  k.post(0, 0.016, 0, 0.075, 0.124, cream, Fx.chrome, 12, 0.037);
  for (const [i, c] of [pink, cream, berry, pink, mint, cream, honey].entries()) {
    const y = 0.126 + i * 0.048;
    k.post(0, y, 0, 0.083 + i * 0.02, 0.051, c, Fx.lacquer, 18, 0.104 + i * 0.02);
  }
  k.post(0, 0.456, 0, 0.229, 0.025, sky, Fx.chrome, 18);
  for (let i = 0; i < 8; i++) {
    const a = (TAU * i) / 8;
    k.oval(0.153 * cos(a), 0.494, 0.153 * sin(a), 0.114, 0.111, 0.126, i % 2 ? sugar : berry, Fx.paint, 9, 6);
  }
  k.oval(0, 0.576, 0, 0.272, 0.263, 0.266, mint, Fx.paint, 14, 8);
  k.box(-0.131, 0.628, -0.062, 0.107, 0.336, 0.033, biscuit, Fx.paint, 0, 0, 0.38);
  k.rod([0.116, 0.516, -0.094], [0.211, 0.817, -0.126], 0.023, cocoa, Fx.paint);
  whip(k, 0, 0.705, 0, 0.084);
  cherry(k, 0.047, 0.787, -0.004);
}
function stack(k: Kit) {
  for (const [i, c] of [apricot, matcha, pink, mint, honey].entries())
    shell(k, sin(i) * 0.031, 0.103 + i * 0.164, 0, c, 0.118);
}
function flan(k: Kit) {
  k.post(0, 0, 0, 0.276, 0.027, gold, Fx.lacquer, 20);
  k.post(0, 0.017, 0, 0.216, 0.264, honey, Fx.lacquer, 20, 0.154);
  k.post(0, 0.267, 0, 0.155, 0.037, cocoa, Fx.lacquer, 20, 0.138);
  whip(k, -0.014, 0.332, 0, 0.096);
  cherry(k, 0.026, 0.427, 0);
}
function slice(k: Kit) {
  const pt = (i: number, y: number): V => [i === 0 ? 0 : i === 1 ? 0.211 : -0.211, y, i === 0 ? 0.28 : -0.154];
  for (const [i, c] of [cream, honey, cream, pink, cream, honey, sugar].entries()) {
    const y = 0.043 * i;
    for (let j = 0; j < 3; j++) {
      const m = (j + 1) % 3;
      k.quad(pt(j, y), pt(m, y), pt(m, y + 0.043), pt(j, y + 0.043), c);
    }
    if (i === 6) k.tri(pt(0, y + 0.043), pt(1, y + 0.043), pt(2, y + 0.043), c);
  }
  for (let j = -1; j <= 1; j++) whip(k, 0.129 * j, 0.337, -0.074, 0.068);
  k.oval(0, 0.416, -0.02, 0.186, 0.228, 0.176, berry, Fx.lacquer, 12, 8, -0.377);
  for (const d of [-1, 1])
    k.oval(0.046 * d, 0.517, -0.053, 0.132, 0.046, 0.058, matcha, Fx.paint, 8, 4, 0, 0.171, d * 0.344);
}
function tart(k: Kit) {
  k.post(0, 0.008, 0, 0.215, 0.093, biscuit, Fx.paint, 24, 0.254);
  k.post(0, 0.087, 0, 0.241, 0.054, cream, Fx.paint, 24);
  for (let j = 0; j < 12; j++) {
    const a = (j * TAU) / 12;
    k.oval(
      0.198 * sin(a),
      0.158,
      0.198 * cos(a),
      0.081,
      0.137,
      0.097,
      j % 3 ? berry : apricot,
      Fx.lacquer,
      8,
      5,
      0.372,
      a,
    );
  }
  whip(k, 0, 0.19, 0, 0.14);
  cherry(k, -0.032, 0.319, 0.022);
}
function luna(k: Kit) {
  k.post(0, 0, 0, 0.232, 0.082, apricot, Fx.paint, 18, 0.217);
  k.post(0, 0.058, 0, 0.227, 0.032, cocoa, Fx.lacquer, 18);
  k.post(0, 0.09, 0, 0.219, 0.091, cream, Fx.paint, 20);
  k.post(0, 0.173, 0, 0.223, 0.033, pink, Fx.lacquer, 18);
  k.local(0, 0.365, 0, 0, () => {
    face(k, 2);
    k.local(0, 0.021, 0, 0, () => pupil(k, 2));
  });
  k.oval(0, 0.189, 0.221, 0.085, 0.091, 0.074, honey, Fx.chrome, 9, 6);
}
const flavors = [parfait, luna, slice, stack, flan, tart];
const icing = [mint, apricot, berry, matcha, gold, pink];
export function dessert(k: Kit, i: number) {
  const tint = icing[i];
  k.post(0, 0, 0, 0.214, 0.043, cream, Fx.porcelain, 22, 0.326);
  k.post(0, 0.041, 0, 0.329, 0.017, tint, Fx.lacquer, 22);
  k.post(0, 0.052, 0, 0.296, 0.016, sugar, Fx.porcelain, 22);
  k.local(0, 0.068, 0, 0, () => flavors[i](k));
}
