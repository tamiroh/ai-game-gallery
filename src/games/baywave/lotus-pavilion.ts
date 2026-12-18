import type { Grounds } from "./grounds";
import { Fx, type Kit, type V } from "./kit";
import { lanternPond } from "./lantern-pond";
import { TAU } from "./map";
import { lantern, cream } from "./scenery";

const ink = 0x1a2737,
  red = 0xb8201c,
  sea = 0x104a55,
  gold = 0xf5ae35;
const { cos, sin, PI, abs } = Math;
function roof(k: Kit, y: number, width: number, apex: number, lift: number, trim: number, n: number) {
  const peak = (u: number, v: number, d = 0): V => {
    const r = width + (apex - width) * v;
    const h = lift * (0.43 * v + 0.57 * v * v) + 0.166 * width * abs(u) ** 4 * (1 - v) ** 2;
    return [r * u, y + h + d, r];
  };
  const sheet = (u: number, v: number) => peak(2 * u - 1, v);
  k.sheet(n, 9, sheet, (_, v) => (v < 0.32 ? trim : ink), Fx.roof);
  k.sheet(
    8,
    4,
    (u, v) => peak(2 * u - 1, v, -0.177),
    () => red,
    Fx.woodgrain,
  );
  for (let i = 0; i < n; i++) {
    const u = (i * 2) / n - 1,
      v = ((i + 1) * 2) / n - 1;
    k.quad(peak(u, 0, -0.211), peak(v, 0, -0.211), peak(v, 0), peak(u, 0), sea, Fx.lacquer);
    k.rod(peak(u, 0, 0.012), peak(v, 0, 0.012), 0.051, gold, Fx.chrome, 7, 0.051, false);
    k.rod(peak(u, 0, -0.217), peak(v, 0, -0.217), 0.047, ink, Fx.lacquer, 6, 0.047, false);
    k.oval(...peak(u, 0, -0.114), 0.105, 0.108, 0.127, gold, Fx.chrome, 6, 4);
    const h = i === 0 ? 0.121 : 0.045;
    for (let j = 0; j < 6; j++) {
      const t = j / 6,
        s = (j + 1) / 6;
      k.rod(
        peak(u, t, h * 0.41),
        peak(u, s, h * 0.41),
        h,
        i === 0 ? gold : sea,
        i === 0 ? Fx.chrome : Fx.lacquer,
        6,
        h,
        false,
      );
    }
    if (i % 2 === 1) {
      for (let j = 0; j < 3; j++) {
        const t = j / 4;
        k.rod(peak(u, t, -0.223), peak(u, t + 0.25, -0.223), 0.059, ink, Fx.woodgrain, 5, 0.059, false);
      }
    }
  }
  const [x, h, z] = peak(1, 0, 0.027);
  k.rod([x - 0.22, h - 0.19, z - 0.22], [x + 0.17, h + 0.328, z + 0.17], 0.116, red, Fx.lacquer, 9, 0.037);
  k.oval(x + 0.164, h + 0.319, z + 0.164, 0.197, 0.238, 0.199, gold, Fx.chrome, 8, 6);
}
function pier(k: Kit) {
  k.box(3.147, 0.211, 3.147, 0.717, 0.364, 0.739, ink, Fx.basalt);
  k.post(3.147, 0.385, 3.147, 0.372, 0.168, gold, Fx.chrome, 9, 0.311);
  k.post(3.147, 0.506, 3.147, 0.282, 3.864, red, Fx.lacquer, 12, 0.223);
  for (const h of [0.566, 0.868, 3.262, 3.681]) {
    k.post(3.147, h, 3.147, h < 1 ? 0.295 : 0.258, 0.111, h === 0.868 || h === 3.681 ? gold : ink, Fx.chrome, 12);
  }
  for (let j = 0; j < 3; j++) {
    const d = 0.721 + 0.266 * j;
    k.box(3.147, 3.97 + 0.177 * j, 3.147, d, 0.162, d, j === 1 ? gold : sea, Fx.lacquer);
  }
}
function beam(k: Kit) {
  k.box(0, 4.079, 3.147, 7.481, 0.287, 0.241, ink, Fx.woodgrain);
  k.box(0, 4.273, 3.147, 7.82, 0.159, 0.413, red, Fx.lacquer);
  k.box(0, 4.289, 3.358, 7.876, 0.057, 0.039, gold, Fx.chrome);
  for (const d of [-1, 1]) {
    k.rod([3.16 * d, 3.269, 3.147], [1.813 * d, 3.99, 3.147], 0.116, red, Fx.lacquer, 8);
    k.box(2.964 * d, 3.844, 3.127, 1.227, 0.187, 0.355, sea, Fx.lacquer);
    k.box(2.833 * d, 4.041, 3.293, 0.167, 0.173, 0.113, gold, Fx.chrome, 0, 0, (d * PI) / 4);
    k.rod([2.362 * d, 4.21, 3.432], [2.362 * d, 3.977, 3.906], 0.039, gold, Fx.chrome, 6);
    lantern(k, 2.362 * d, 3.492, 3.872, 0xff753c, 0.407);
    k.post(2.362 * d, 2.511, 3.872, 0.06, 0.477, gold, Fx.lacquer, 6, 0.028);
  }
  for (let j = -3; j <= 3; j++) {
    k.box(j * 0.473, 3.813, 3.213, 0.411, 0.297, 0.101, sea, Fx.lacquer);
    k.box(j * 0.473, 3.858, 3.282, 0.134, 0.139, 0.103, gold, Fx.chrome, 0, 0, PI / 4);
  }
}
function screen(k: Kit) {
  k.box(0, 6.858, 0.92, 1.894, 1.743, 0.117, 0xffc268, Fx.ricePaper);
  k.box(0.967, 6.853, 0.939, 0.185, 1.791, 0.158, red, Fx.lacquer);
  for (const h of [6.163, 7.599]) k.box(0, h, 0.983, 2.069, 0.122, 0.127, ink, Fx.woodgrain);
  for (const d of [-1, 1]) k.box(d * 0.71, 6.849, 1, 0.097, 1.594, 0.107, ink, Fx.woodgrain);
  k.ring(0, 6.843, 1.022, 0.55, 0.035, red, Fx.lacquer, 22);
  for (let j = 0; j < 8; j++) {
    const a = (TAU * j) / 8;
    k.oval(0.269 * sin(a), 6.843 + 0.269 * cos(a), 1.022, 0.19, 0.411, 0.089, red, Fx.lacquer, 7, 5, 0, 0, -a);
  }
  k.rod([0, 6.843, 1.047], [0, 6.843, 1.116], 0.121, cream, Fx.ricePaper, 9);
}
export function lotusPavilion(g: Grounds) {
  g.draw((k) =>
    k.local(0, lanternPond.level, 0, 0, () => {
      for (let j = 0; j < 4; j++) {
        k.local(0, 0, 0, (j * PI) / 2, () => {
          pier(k);
          beam(k);
          roof(k, 4.513, 4.333, 0.977, 1.661, sea, 24);
          screen(k);
          roof(k, 7.554, 2.224, 0.263, 1.228, sea, 14);
        });
      }
      k.box(0, 6.071, 0, 2.577, 0.225, 2.569, ink, Fx.lacquer);
      for (let j = 0; j < 4; j++) {
        const w = 6.13 - 1.236 * j;
        k.box(0, 4.381 - j * 0.062, 0, w, 0.06, w, [sea, red, gold, ink][j], Fx.woodgrain);
      }
      k.rod([0, 4.394, 0], [0, 3.783, 0], 0.022, ink, Fx.chrome);
      k.oval(0, 3.599, 0, 0.944, 0.443, 0.946, 0xffd49b, Fx.ricePaper, 15, 6);
      for (let i = 0; i < 10; i++) {
        const t = (i * TAU) / 10;
        k.oval(
          0.412 * sin(t),
          3.594,
          0.412 * cos(t),
          0.224,
          0.118,
          0.634,
          i % 2 ? 0xff7776 : cream,
          Fx.ricePaper,
          7,
          5,
          -0.446,
          t,
        );
      }
      k.post(0, 8.688, 0, 0.303, 1.708, gold, Fx.chrome, 12, 0.041);
      for (let j = 0; j < 5; j++)
        k.post(0, 8.917 + 0.182 * j, 0, 0.468 - 0.057 * j, 0.099, j % 2 ? gold : ink, Fx.chrome, 12);
      k.oval(0, 10.145, 0, 0.39, 0.409, 0.39, 0xffd67a, Fx.lamp);
    }),
  );
  for (const d of [-1, 1]) for (const q of [-1, 1]) g.solid(d * 3.147, q * 3.147, 0.71, 0.71, 4.666, lanternPond.level);
  g.lamp(0, 0, 11.82, 0xffbc6d, 1.291);
}
