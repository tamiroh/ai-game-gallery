import { person } from "./citizens";
import { type Grounds } from "./grounds";
import { type Kit, Fx } from "./kit";
import { raisedLetters } from "./raised-letters";
import { star } from "./postcard";
import { sodaTints } from "./soft-serve";
import { diner, service } from "./soda-sites";

const { PI } = Math;
const { pearl, deep, melon, berry, cherry, soda, cranberry, gold, mint, steel, ink } = sodaTints;
const { top, z, pitch } = service;
const run = 5.977;
const depth = 0.734;
function bar(k: Kit) {
  k.box(0, 0.461, z, run * 2, 0.857, depth * 2 - 0.193, cherry, Fx.lacquer);
  k.box(0, 0.104, z, run * 2 - 0.31, 0.167, depth * 2 - 0.151, deep, Fx.panel);
  k.box(0, 0.931, z, run * 2 + 0.114, 0.182, depth * 2, steel, Fx.chrome);
  k.box(0, top - 0.033, z, run * 2 + 0.136, 0.066, depth * 2 + 0.023, pearl, Fx.porcelain);
  const edge = z + depth;
  k.box(0, 0.439, edge - 0.097, run * 2, 0.267, 0.026, cranberry, Fx.panel);
  for (const h of [0.267, 0.563, 0.787, 0.969]) {
    k.box(
      0,
      h,
      edge - 0.05,
      run * 2 + 0.01,
      0.04,
      0.108,
      h === 0.787 ? pearl : steel,
      h === 0.787 ? Fx.lamp : Fx.chrome,
    );
  }
  for (let i = -13; i <= 13; i++) {
    const x = 0.432 * i;
    k.box(x, 0.426, edge - 0.071, 0.112, 0.123, 0.033, i % 2 === 0 ? pearl : melon, Fx.lacquer, 0, 0, PI / 4);
  }
  for (const s of [-1, 1]) {
    const u = s * 5.661;
    k.post(u, 0.078, z, 0.311, 0.764, cherry, Fx.lacquer, 16);
    k.box(s * (run - 0.063), 1.172, -4.486, 0.24, 2.294, 2.087, melon, Fx.panel);
    k.box(s * (run - 0.063), 2.286, -4.486, 0.306, 0.089, 2.113, pearl, Fx.lamp);
    k.box(s * 4.397, 0.534, -5.183, 2.881, 1.001, 0.901, soda, Fx.panel);
    k.box(s * 4.397, 1.019, -5.181, 2.932, 0.087, 0.963, steel, Fx.chrome);
    for (const j of [0, 1, 2]) {
      k.box(s * (3.469 + j * 0.936), 0.499, -4.715, 0.871, 0.772, 0.044, pearl);
      k.box(s * (3.469 + j * 0.936), 0.81, -4.661, 0.367, 0.044, 0.083, cherry);
    }
    k.post(5.555 * s, 2.614, z - 0.456, 0.051, 0.916, steel, Fx.chrome, 9);
    k.post(5.555 * s, 2.483, z - 0.456, 0.401, 0.246, cherry, Fx.lacquer, 18, 0.065);
    k.oval(5.555 * s, 2.493, z - 0.456, 0.662, 0.169, 0.661, pearl, Fx.lamp, 12, 5);
  }
}
function menu(k: Kit, shakes: boolean) {
  k.box(0, 0, 0, 3.322, 1.531, 0.129, steel, Fx.chrome);
  k.box(0, 0.003, 0.065, 3.239, 1.428, 0.053, deep, Fx.panel);
  k.box(0, 0.414, 0.094, 3.203, 0.477, 0.034, shakes ? soda : cranberry, Fx.lacquer);
  raisedLetters(k, shakes ? "SODA BAR" : "LUNCH", 0, 0.427, 0.134, 0.267, pearl, 1.047, Fx.lamp);
  for (const s of [-1, 1]) star(k, 1.416 * s, 0.427, 0.134, 0.124, gold);
  const labels = shakes
    ? ["CHERRY COLA   2", "ROOT FLOAT    3", "MALT SHAKE    3"]
    : ["SWIRL BURGER  6", "TUNA MELT     5", "CURLY FRIES   2"];
  for (const [i, label] of labels.entries())
    raisedLetters(k, label, 0, 0.024 - 0.263 * i, 0.12, 0.15, i === 0 ? mint : pearl, 1.231, Fx.lamp);
}
function sodaTap(k: Kit) {
  k.box(0, 0.03, 0, 1.051, 0.06, 0.578, steel, Fx.chrome);
  k.box(0, 0.067, 0, 0.971, 0.035, 0.521, ink, Fx.mesh);
  k.box(0, 0.311, -0.202, 1.016, 0.549, 0.118, mint, Fx.panel);
  k.box(0, 0.661, 0, 1.076, 0.326, 0.549, cherry, Fx.lacquer);
  k.box(0, 0.817, 0, 1.11, 0.049, 0.578, steel, Fx.chrome);
  for (const [j, c] of [berry, gold, melon, 0xa458aa].entries()) {
    const x = j * 0.25 - 0.375;
    k.post(x, 0.423, 0.142, 0.024, 0.081, ink, Fx.lacquer, 8, 0.057);
    k.box(x, 0.663, 0.279, 0.204, 0.242, 0.036, pearl);
    k.rod([x, 0.669, 0.291], [x, 0.669, 0.331], 0.075, c, Fx.lacquer, 12);
    k.box(x, 0.423, 0.026, 0.041, 0.169, 0.044, steel, Fx.chrome);
    k.box(x, 0.315, 0.086, 0.051, 0.172, 0.031, ink, Fx.rubber, 0.513);
  }
}
function register(k: Kit) {
  k.box(0, 0.071, 0, 0.756, 0.142, 0.561, deep, Fx.lacquer);
  k.box(0, 0.134, 0, 0.768, 0.042, 0.575, steel, Fx.chrome);
  k.box(0, 0.252, 0.098, 0.663, 0.302, 0.316, cherry, Fx.lacquer);
  k.box(0, 0.196, -0.131, 0.681, 0.096, 0.294, cherry, Fx.lacquer, -0.33);
  k.box(0, 0.433, 0.091, 0.681, 0.172, 0.182, steel, Fx.chrome);
  k.box(0, 0.429, 0.183, 0.611, 0.136, 0.041, ink, Fx.lacquer);
  raisedLetters(k, "12.55", 0.059, 0.431, 0.215, 0.071, mint, 1.091, Fx.lamp);
  for (let i = 0; i < 4; i++)
    for (let j = -4; j <= 4; j++)
      k.post(0.071 * j, 0.235 - 0.018 * i, -0.061 - 0.059 * i, 0.023, 0.028, j < 3 ? pearl : gold, Fx.porcelain, 7);
  k.box(0, 0.236, 0.264, 0.546, 0.111, 0.034, pearl, Fx.lacquer);
  star(k, 0, 0.237, 0.284, 0.048, cherry, Fx.paint, 5);
}
function serviceCounter(k: Kit) {
  for (const sign of [-1, 1]) {
    k.local(sign * 4.189, 2.452, -5.548, 0, () => menu(k, sign < 0));
    k.local(sign * 3.827, 0.044, -3.96, PI + sign * 0.117, () => person(k, sign < 0 ? 76461 : 1275, "serve"));
    k.local(sign * 4.807, top, z + 0.022, 0, () => {
      if (sign < 0) sodaTap(k);
      else register(k);
    });
    for (let j = 0; j < 3; j++) {
      const u = sign * (2.863 + 0.261 * j);
      k.post(u, top, z - 0.263, 0.099, 0.254 + j * 0.102, pearl, Fx.porcelain, 10, 0.119);
      for (let i = 0; i < 6 + j * 2; i++)
        k.post(u, top + 0.034 + i * 0.044, z - 0.263, 0.108 + 0.0027 * i, 0.011, i % 2 ? soda : cherry, Fx.lacquer, 10);
    }
    for (let j = 0; j < 9; j++) {
      const t = j % 3;
      const x = sign * (3.314 + j * 0.271);
      const c = [0xf67c1c, 0x4fbda9, 0xbd3156][t];
      k.post(x, 1.064, -5.199, 0.113, 0.366, c, Fx.lacquer, 9);
      k.post(x, 1.401, -5.199, 0.118, 0.092, c, Fx.lacquer, 9, 0.048);
      k.post(x, 1.461, -5.199, 0.048, 0.158, c, Fx.lacquer, 9);
      k.post(x, 1.573, -5.199, 0.053, 0.076, steel, Fx.chrome, 9);
      k.post(x, 1.135, -5.199, 0.117, 0.166, pearl, Fx.paint, 9);
      k.rod([x, 1.219, -5.092], [x, 1.219, -5.067], 0.052, c, Fx.paint, 8);
    }
  }
}
export function sodaFountain(g: Grounds) {
  const a = diner.x - g.x;
  g.draw((k) => k.local(a, 0, 0, -PI / 2, () => bar(k)));
  g.detail(a, 0, 75, serviceCounter, -PI / 2);
  g.solid(a - z, 0, 2 * depth + 0.016, run * 2 + 0.142, 1.087);
  g.solid(a - z, 0, 1.038, pitch * 7.073, 2.451, top);
  g.solid(a + 4.493, 0, 2.093, run * 2 + 0.043, 2.351);
}
