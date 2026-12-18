import { person } from "./citizens";
import { Fx, type Kit, type V } from "./kit";
import { lifering } from "./portside";
import { raisedLetters } from "./raised-letters";
import { cream, wood } from "./scenery";
import type { Shack } from "./surf-shops";

const { PI, sin, cos } = Math;
const navy = 0x243959,
  sea = 0x19b8a1,
  gold = 0xffb839;
const palette = [0xf4433b, 0xffb62a, sea, 0x477ada, 0xfb637c, 0x197b93, 0xff8343];
function surfboard(k: Kit, id: number, h: number, lean: number) {
  const c = palette[id % palette.length];
  const width = ((id % 2 ? 0.415 : 0.37) * h) / 2.989;
  const y = (v: number) => v * h + 0.101;
  const x = (v: number) => width * (0.871 + 0.197 * v) * sin(PI * v) ** 0.547;
  const outline = (a: number, t: number, d = 0): V => {
    const half = x(t);
    return [a * half + lean * h * (t - 0.491), y(t), 0.122 * sin(PI * (t - 0.58)) ** 8 + 0.069 * (1 - a * a) + d];
  };
  k.sheet(
    5,
    19,
    (u, v) => outline(u * 2 - 1, v),
    () => c,
    Fx.lacquer,
  );
  k.sheet(
    4,
    18,
    (u, v) => outline(u * 2 - 1, v, -0.107),
    () => cream,
    Fx.paint,
  );
  for (const sign of [-1, 1]) {
    for (let i = 0; i < 20; i++) {
      const t = i / 20,
        s = (i + 1) / 20;
      k.quad(outline(sign, t), outline(sign, s), outline(sign, s, -0.107), outline(sign, t, -0.107), cream);
      k.quad(outline(sign, s), outline(sign, t), outline(sign, t, -0.107), outline(sign, s, -0.107), cream);
    }
  }
  for (const [a, b, ink] of id % 3 === 2
    ? [
        [-0.57, -0.22, cream],
        [-0.179, -0.05, navy],
      ]
    : [[-0.069, 0.069, cream]]) {
    k.sheet(
      2,
      16,
      (u, v) => outline(a + u * (b - a), 0.014 + 0.971 * v, 0.008),
      () => ink,
      Fx.paint,
      1,
    );
  }
  for (const [a, b, ink] of [
    [0.219, 0.317, cream],
    [0.341, 0.376, navy],
    [0.409, 0.421, gold],
  ]) {
    k.sheet(
      8,
      3,
      (u, v) => outline(u * 1.924 - 0.962, a + (b - a) * v + (id % 2 ? u : 1 - u) * 0.093, 0.016),
      () => ink,
      Fx.paint,
      1,
    );
  }
  const [p, q, z] = outline(0, 0.721, 0.021);
  k.rod([p, q, z], [p, q, z + 0.021], 0.12, cream, Fx.paint, 12);
  k.rod([p, q, z + 0.018], [p, q, z + 0.034], 0.082, navy, Fx.paint, 12);
  k.box(p, q, z + 0.056, 0.034, 0.091, 0.023, c, Fx.paint, 0, 0, -0.31);
  for (const sign of [-1, 1]) {
    const [x, y, z] = outline(sign * 0.46, 0.187, -0.088);
    k.box(x, y, z - 0.064, 0.027, 0.234, 0.173, navy, Fx.rubber, 0.247);
  }
}
export function boardRail(k: Kit, count: number, start: number) {
  const w = count * 1.021;
  k.box(0, 0.075, 0, w, 0.142, 0.689, wood, Fx.deck);
  k.box(0, 1.137, -0.214, w, 0.121, 0.116, wood, Fx.woodgrain);
  for (let j = 0; j <= count; j++) {
    const x = (j - count * 0.5) * 1.021;
    if (j % 2 === 0 || j === count) k.post(x, 0, -0.194, 0.046, 1.207, navy);
    k.rod([x, 1.179, -0.236], [x, 1.179, 0.322], 0.034, wood, Fx.chrome, 7);
    k.rod([x, 1.179, 0.261], [x, 1.179, 0.336], 0.048, gold, Fx.rubber, 7);
    if (j === count) break;
    k.local(x + 0.514, 0.019, 0, 0, () =>
      surfboard(k, j + start, 2.511 + 0.412 * cos(j * 2.819) ** 2, j % 3 === 1 ? 0.032 : -0.068),
    );
  }
}

export function suits(k: Kit) {
  k.box(0, 0.113, 0, 2.971, 0.162, 0.658, navy);
  for (const sign of [-1, 1]) k.post(sign * 1.426, 0, 0, 0.041, 2.275, cream, Fx.chrome);
  k.rod([-1.462, 2.255, 0], [1.461, 2.255, 0], 0.046, cream, Fx.chrome);
  for (let i = 0; i < 4; i++) {
    const x = (i - 1.5) * 0.66,
      trim = palette[i],
      wet = i % 2 ? 0x173044 : 0x2b4256;
    k.local(x, 2.148, 0, 0.268, () => {
      k.post(0, -0.047, 0, 0.017, 0.184, cream, Fx.chrome, 6);
      k.oval(0, -0.437, 0, 0.47, 0.733, 0.253, wet, Fx.rubber, 8, 5, 0, 0, 0, 0.554);
      k.oval(0, -0.128, 0, 0.191, 0.174, 0.168, trim, Fx.rubber, 8, 4);
      for (const sign of [-1, 1]) {
        k.rod([0, -0.126, 0.137], [0.195 * sign, -0.229, 0.118], 0.046, trim);
        k.rod([0.188 * sign, -0.196, 0], [0.267 * sign, -0.686, 0], 0.102, wet, Fx.rubber, 8, 0.043);
        k.rod([0.251 * sign, -0.558, 0], [0.261 * sign, -0.62, 0], 0.071, trim, Fx.rubber, 8, 0.062);
        k.rod([0.102 * sign, -0.682, 0], [0.14 * sign, -1.552, 0], 0.114, wet, Fx.rubber, 8, 0.076);
        k.rod([0.126 * sign, -1.276, 0], [0.139 * sign, -1.409, 0], 0.094, trim, Fx.rubber, 8, 0.088);
      }
      k.box(0, -0.386, 0.129, 0.018, 0.441, 0.016, cream);
    });
  }
}

export function surfRack(s: Shack) {
  s.solid(0, -6.344, 7.577, 0.818, 3.117);
  s.solid(-3.626, -2.071, 0.871, 3.189, 2.511);
  s.solid(3.581, -2.396, 1.137, 3.948, 1.124);
  s.solid(0, -7.84, 4.349, 0.997, 2.947);
  s.detail(123, (k) => {
    k.local(0, 0.057, -6.341, 0, () => boardRail(k, 7, 1));
    k.local(0, 0.017, -7.84, PI, () => boardRail(k, 4, 0));
    k.local(-3.626, 0.071, -2.071, PI * 0.5, () => suits(k));
    k.local(3.581, 0.069, -2.396, -PI * 0.5, () => {
      k.box(0, 0.457, 0, 3.924, 0.916, 0.894, navy, Fx.panel);
      k.box(0, 0.946, 0, 4.023, 0.106, 1.02, wood, Fx.deck);
      raisedLetters(k, "SURF", 0, 0.52, 0.49, 0.361, cream, 1.184);
      for (const sign of [-1, 1]) lifering(k, sign * 1.439, 0.561, 0.509, 0.277);
      for (let i = 0; i < 7; i++) {
        k.post(-1.693 + i * 0.178, 1.003, 0, 0.081, 0.227, cream, Fx.lacquer, 7);
        k.post(-1.693 + i * 0.178, 1.128, 0, 0.084, 0.064, palette[i]);
        k.post(-1.693 + i * 0.178, 1.226, 0, 0.061, 0.081, navy);
      }
      k.oval(0.745, 1.171, 0.009, 0.586, 0.347, 0.607, gold, Fx.lacquer, 9, 5);
      k.oval(0.856, 1.074, 0.311, 0.551, 0.104, 0.439, gold, Fx.lacquer, 9, 4);
      k.box(1.446, 1.277, 0, 0.466, 0.588, 0.131, 0x2b5068, Fx.panel);
      k.box(1.446, 1.279, 0.081, 0.399, 0.488, 0.059, 0x99ddd2, Fx.glass);
    });
  });
  s.solid(2.83, -3.761, 0.57, 0.52, 1.735);
  s.detail(75, (k) => {
    k.local(2.83, 0.051, -3.761, -0.989, () => person(k, 6281, "stand"));
    k.local(-2.62, 0.059, -5.414, 0, () => person(k, 979, "stand"));
  });
  s.solid(-2.62, -5.414, 0.551, 0.542, 1.677);
}
