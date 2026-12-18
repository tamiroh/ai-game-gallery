import { bowl } from "./food-trucks";
import { Fx, type Kit, tone } from "./kit";
import { cream, iron, wood } from "./scenery";

const steel = 0xa8b6c0,
  oil = 0x272538,
  honey = 0xffb438,
  paper = 0xffedd2;
function cab(k: Kit, c: number, plate: number) {
  k.box(-2.36, 2.538, 0, 1.581, 0.176, 2.439, c, Fx.lacquer);
  k.box(-2.453, 2.624, 0, 1.438, 0.066, 2.251, cream, Fx.chrome);
  k.box(-3.126, 1.472, 0, 0.09, 0.107, 2.375, oil, Fx.lacquer);
  k.box(-3.187, 0.594, 0, 0.181, 0.178, 2.554, steel, Fx.chrome);
  k.box(-3.298, 0.641, 0.344, 0.071, 0.254, 0.588, iron, Fx.lacquer);
  k.local(-3.338, 0.641, 0.344, -Math.PI / 2, () => k.front(0, 0, 0, 0.529, 0.211, paper, plate));
  for (let j = -2; j <= 2; j++)
    k.box(-3.175, 1.024 + j * 0.076, 0, 0.094, 0.046, 1.131, j % 2 ? oil : steel, Fx.chrome);
  for (const d of [-1, 1]) {
    k.box(-3.099, 1.937, d * 1.133, 0.132, 1.087, 0.134, c, Fx.lacquer);
    k.box(-2.844, 1.923, d * 1.183, 0.048, 1.063, 0.04, oil);
    k.box(-2.519, 1.442, d * 1.193, 1.127, 0.101, 0.055, c, Fx.lacquer);
    k.box(-1.864, 1.934, d * 1.178, 0.121, 1.077, 0.126, c, Fx.lacquer);
    k.box(-1.794, 1.079, d * 1.199, 0.027, 0.607, 0.031, iron);
    k.box(-2.008, 1.266, d * 1.234, 0.216, 0.058, 0.069, steel, Fx.chrome);
    k.box(-3.212, 0.818, d * 0.854, 0.057, 0.071, 0.361, 0xff7b29, Fx.lacquer);
    k.box(-3.227, 1.251, d * 0.854, 0.082, 0.078, 0.441, oil);
    k.rod([-3.192, 1.567, d * 0.314], [-3.187, 1.851, d * 0.881], 0.024, oil, Fx.paint, 5);
    k.rod([-3.017, 1.522, d * 1.131], [-3.026, 1.73, d * 1.431], 0.029, steel, Fx.chrome, 6);
    k.box(-3.037, 1.897, d * 1.441, 0.144, 0.394, 0.214, iron, Fx.lacquer);
    k.box(-2.963, 1.91, d * 1.442, 0.034, 0.337, 0.173, steel, Fx.chrome);
    for (const x of [-2.16, 2.16]) {
      for (let j = 0; j < 6; j++) {
        const a = (Math.PI * j) / 3;
        k.rod(
          [x + 0.16 * Math.sin(a), 0.414 + 0.16 * Math.cos(a), d * 1.331],
          [x + 0.16 * Math.sin(a), 0.414 + 0.16 * Math.cos(a), d * 1.371],
          0.031,
          iron,
          Fx.chrome,
          5,
        );
      }
    }
  }
}
function panels(k: Kit, c: number, sign: number, plate: number) {
  const mid = 0.713;
  k.box(mid, 2.733, 0, 4.923, 0.115, 2.569, c, Fx.lacquer);
  k.box(mid, 2.113, -1.234, 3.033, 0.977, 0.122, iron, Fx.lacquer);
  k.local(mid, 2.113, -1.313, Math.PI, () => k.front(0, 0, 0, 2.954, 0.918, 0xffffff, sign));
  k.box(mid, 2.667, -1.323, 3.141, 0.09, 0.151, 0xffdca2, Fx.lamp);
  k.box(mid, 1.471, -1.237, 4.94, 0.079, 0.067, c, Fx.chrome);
  k.box(mid, 1.321, -1.246, 4.947, 0.047, 0.061, cream);
  k.local(0.736, 3.296, -0.193, Math.PI, () => k.front(0, 0, 0, 2.881, 0.851, 0xffffff, sign));
  for (const d of [-1, 1]) {
    const x = mid + 2.019 * d;
    k.box(x, 2.066, -1.203, 0.644, 1.044, 0.107, tone(c, 0.793), Fx.lacquer);
    for (let j = 0; j < 6; j++) k.box(x, 1.685 + 0.151 * j, -1.296, 0.524, 0.043, 0.13, cream, Fx.chrome, -0.416);
    k.box(3.148, 1.783, d * 0.537, 0.047, 1.804, 1.033, tone(c, 0.823), Fx.panel);
    k.box(3.174, 1.787, d * 0.537, 0.036, 1.739, 0.974, c, Fx.lacquer);
    k.box(3.211, 2.104, d * 0.531, 0.058, 0.586, 0.799, iron);
    k.box(3.243, 2.109, d * 0.531, 0.037, 0.498, 0.713, 0x354569, Fx.glass);
    k.box(3.227, 1.57, d * 0.143, 0.091, 0.074, 0.144, steel, Fx.chrome);
    for (const y of [1.157, 2.415]) k.box(3.224, y, d * 0.993, 0.071, 0.112, 0.255, steel, Fx.chrome);
    k.box(3.171, 0.837, d * 0.962, 0.076, 0.237, 0.362, 0xff522e, Fx.lamp);
    k.box(3.183, 0.726, d * 0.962, 0.081, 0.079, 0.366, honey, Fx.lamp);
  }
  k.box(3.141, 0.545, 0, 0.158, 0.141, 2.552, steel, Fx.chrome);
  k.local(3.214, 0.812, 0, Math.PI / 2, () => k.front(0, 0, 0, 0.599, 0.213, cream, plate));
  for (let j = 0; j < 3; j++)
    k.box(-0.612, 3.012 + 0.067 * j, -0.808, 0.927, 0.048, 0.456 - 0.044 * j, iron, Fx.chrome);
  k.box(1.756, 3.069, -0.796, 1.311, 0.219, 0.633, cream, Fx.panel);
  for (let j = 0; j < 8; j++) k.box(1.315 + j * 0.123, 3.177, -0.796, 0.058, 0.036, 0.518, iron, Fx.chrome);
}
function sample(k: Kit, kind: number, j: number) {
  if (kind === 0) {
    bowl(k);
    return;
  }
  k.post(0, 0, 0, 0.21, 0.03, paper, Fx.porcelain, 13);
  if (kind === 2) {
    k.post(0, 0.032, 0, 0.109, 0.192, cream, Fx.porcelain, 10, 0.133);
    k.post(0, 0.219, 0, 0.114, 0.015, 0x69392a, Fx.porcelain, 10);
    k.oval(-0.132, 0.125, 0, 0.174, 0.119, 0.076, cream, Fx.porcelain, 8, 5);
    return;
  }
  for (let i = -1; i <= 1; i++) {
    const x = i * 0.096;
    if (kind === 4) {
      k.oval(x, 0.129, 0.013, 0.152, 0.183, 0.348, j % 2 ? 0xe2a34b : 0xc46733, Fx.flour, 9, 6, 0, 0, 0.177 * i);
      for (let m = -1; m <= 1; m++)
        k.oval(x, 0.209, m * 0.061, 0.106, 0.023, 0.031, 0xf7b75f, Fx.paint, 5, 3, 0, -0.524);
    } else {
      const u = kind === 1 ? [0xff5f24, 0xffd146, 0x8fc843] : [0xffbbb1, 0xfff6da, 0x85b859];
      k.oval(x, 0.103, 0.075 * Math.cos(i * 2), 0.177, 0.147, 0.173, u[(i + j + 1) % 3], Fx.porcelain, 9, 6);
      if (kind === 1)
        k.oval(x + 0.029, 0.17, 0.071 * Math.cos(i * 2), 0.089, 0.048, 0.118, 0x35835a, Fx.leaf, 6, 4, 0, 0, 0.673);
    }
  }
}
export function catering(k: Kit, c: number, sign: number, theme: number, seed: number) {
  const plate = Fx.plate + (Math.abs(seed) % 7);
  cab(k, c, plate);
  panels(k, c, sign, plate);
  k.box(0.729, 1.769, -0.927, 4.219, 0.091, 0.522, wood, Fx.woodgrain);
  for (let j = -6; j <= 6; j++) {
    const x = 0.719 + j * 0.291;
    k.post(x, 1.814, -0.938, 0.091, 0.366, [honey, 0x478472, 0xd35d38, cream][(j + theme + 6) % 4], Fx.porcelain, 8);
    k.post(x, 2.172, -0.938, 0.094, 0.074, steel, Fx.chrome, 8, 0.053);
    k.box(x, 1.981, -0.855, 0.132, 0.137, 0.026, paper);
  }
  for (let j = 0; j < 3; j++) k.local(0.715 + (j - 1) * 0.626, 1.435, 1.333, 0, () => sample(k, theme, j));
}
