import type { Grounds } from "./grounds";
import { modelYacht } from "./model-yachts";
import { desk } from "./workshop-floor";
import { person } from "./citizens";
import { Fx, type Kit, tone, type V } from "./kit";
import { TAU } from "./map";
import { raisedLetters } from "./raised-letters";
import { cream, iron } from "./scenery";

const { sin, cos, PI } = Math;
const brass = 0xd58838,
  cedar = 0xc57841,
  oak = 0x894423,
  rope = 0xbd885d,
  red = 0xd33923,
  blue = 0x13466c,
  sea = 0x108486;
const n = 24,
  depth = -3.227,
  origin = -1.139;
function hull(i: number, q: number, side = 1): V {
  const t = i / n;
  const edge = 1.891 * (1 - 0.52 * (1 - t) ** 4.66) * (1 - t ** 3.93) ** 0.749;
  return [
    (t - 0.5) * 14.386 + q * (0.962 * t ** 7 - 0.127),
    0.641 + 0.13 * (1 - t) ** 4 + 0.531 * t ** 6 + q * (2.18 + 0.291 * (1 - t) ** 6 + 0.46 * t ** 3),
    edge * (0.02 + 0.98 * sin(1.37 * q ** 0.926)) * side,
  ];
}
function slats(k: Kit) {
  const strakes = [red, red, red, 0xd38139, blue, blue, cream, blue, sea, cream, 0xf59432, cedar];
  for (let i = 0; i < n; i++) {
    k.rod(hull(i, 0, 0), hull(i + 1, 0, 0), 0.162, oak, Fx.woodgrain, 6, 0.162, false);
    for (const d of [-1, 1]) {
      const a = d > 0 ? i : i + 1,
        b = a + d;
      k.rod(hull(a, 1, d), hull(b, 1, d), 0.092, oak, Fx.woodgrain, 7, 0.092, false);
      const edge = (t: number, y: number) => hull(t, y, d);
      for (let row = 0; row < 12; row++) {
        const extra = d === -1 ? 1 : row < 4 ? 1 : row < 7 ? 0.772 : row < 9 ? 0.589 : row === 11 ? 0.417 : 0.321;
        if (i + 0.1 > extra * n) continue;
        const c = tone(strakes[row], 0.926 + 0.073 * cos(0.714 * row + 2.69 * Math.floor((i + row * 0.47) / 4)));
        const lo = row / 12,
          hi = (row + 1) / 12;
        const finish = d === -1 || row < 5 ? Fx.woodgrain : Fx.lacquer;
        k.quad(edge(a, lo), edge(b, lo), edge(b, hi), edge(a, hi), c, finish);
        k.quad(edge(b, lo), edge(a, lo), edge(a, hi), edge(b, hi), cedar, Fx.woodgrain);
        if (row % 2 === 0 || row > 8) k.rod(edge(a, hi), edge(b, hi), 0.014, oak, Fx.paint, 5, 0.014, false);
      }
      if (d > 0 && i % 4 === 2) {
        k.rod(hull(i, 1, -1), hull(i, 1, 1), 0.082, cedar, Fx.woodgrain, 6);
      }
    }
  }
  for (let i = 0; i <= n; i++) {
    for (const d of [-1, 1]) {
      for (let j = 0; j < 7; j++) {
        k.rod(hull(i, j / 7, d * 0.943), hull(i, (j + 1) / 7, d * 0.943), 0.069, cedar, Fx.woodgrain, 7, 0.069, false);
      }
      const p = hull(i, 0.475, d);
      k.oval(...p, 0.067, 0.075, 0.069, brass, Fx.chrome, 7, 4);
    }
  }
  for (let j = 0; j < 12; j++) {
    const a = j / 12,
      b = (j + 1) / 12;
    k.quad(hull(0, a, -1), hull(0, a, 1), hull(0, b, 1), hull(0, b, -1), strakes[j], Fx.paint);
  }
  k.rod(hull(n, 0, 1), hull(n, 1, 1), 0.14, oak, Fx.woodgrain, 8);
  k.box(-7.312, 2.22, 0, 0.141, 0.591, 1.587, blue, Fx.paint);
  k.local(-7.417, 2.201, 0, -PI / 2, () => raisedLetters(k, "ORCA", 0, 0, 0, 0.299, cream, 1.247));
}
function block(k: Kit, x: number, h: number, z: number, c: number) {
  k.rod([x, h, z - 0.133], [x, h, z + 0.133], 0.246, c, Fx.paint, 12);
  for (const d of [-1, 1]) {
    k.rod([x, h, z + 0.111 * d], [x, h, z + 0.155 * d], 0.149, iron, Fx.chrome, 10);
    k.rod([x, h, z + 0.14 * d], [x, h, z + 0.177 * d], 0.065, brass, Fx.chrome, 8);
  }
}
function cradle(k: Kit) {
  for (const side of [-1, 1]) {
    k.box(0, 0.131, 1.334 * side, 13.816, 0.201, 0.311, oak, Fx.woodgrain);
    k.box(0, 0.214, 1.332 * side, 13.617, 0.068, 0.294, brass, Fx.chrome);
  }
  for (let i = 3; i <= 21; i += 3) {
    const u = hull(i, 0)[0];
    k.box(u, 0.26, 0, 0.496, 0.214, 4.207, oak, Fx.woodgrain);
    k.box(u, 0.47, 0, 0.447, 0.272, 0.919, cedar, Fx.woodgrain);
    for (const d of [-1, 1]) {
      const v = hull(i, 0.451, d);
      k.rod([u, 0.372, 2.006 * d], v, 0.123, cedar, Fx.woodgrain, 5);
      k.rod(
        [u, 0.389, 1.164 * d],
        [u, v[1] - 0.361, d * (Math.abs(v[2]) * 0.731 + 0.521)],
        0.067,
        oak,
        Fx.woodgrain,
        6,
      );
      k.box(u, 0.243, 1.929 * d, 0.508, 0.169, 0.284, brass, Fx.chrome);
    }
  }
  for (const i of [6, 18]) {
    const u = hull(i, 0)[0];
    k.box(u, 7.487, 0, 0.277, 0.338, 5.143, iron, Fx.panel);
    for (const side of [-1, 1]) {
      const z = 2.302 * side;
      block(k, u, 7.261, z, brass);
      block(k, u, 4.989, z, red);
      for (const d of [-1, 1]) k.rod([u + d * 0.157, 7.23, z], [u + d * 0.157, 4.962, z], 0.022, iron, Fx.paint, 5);
      k.rod([u, 4.942, z], hull(i, 0.555, side * 1.033), 0.061, rope, Fx.wicker, 8);
      for (let j = 0; j < 6; j++)
        k.rod(hull(i, j * 0.093, 1.051 * side), hull(i, (j + 1) * 0.093, 1.051 * side), 0.061, rope, Fx.wicker, 8);
    }
  }
}
function timbers(k: Kit) {
  for (const side of [-1, 1]) k.box(side * 1.636, 0.24, 0, 0.296, 0.421, 1.202, oak, Fx.woodgrain);
  for (let j = 0; j < 7; j++)
    for (let i = 0; i < 3; i++) {
      const x = j * 0.087 * sin(j * 4.321 + i * 2.71);
      const y = 0.476 + j * 0.116,
        z = (i - 1) * 0.344;
      k.box(x, y, z, 5.989, 0.104, 0.321, tone(cedar, 0.782 + 0.293 * cos(i * 5.493 - j * 1.081)), Fx.woodgrain);
    }
  for (const side of [-1, 1]) {
    const x = side * 1.315;
    k.box(x, 1.239, 0, 0.117, 0.043, 1.147, iron);
    for (const d of [-1, 1]) k.box(x, 0.855, d * 0.562, 0.111, 0.788, 0.029, iron);
  }
}
function barrel(k: Kit, c: number) {
  k.post(0, 0.071, 0, 0.341, 0.937, c, Fx.paint, 13);
  for (const y of [0.073, 0.346, 0.673, 0.991]) k.post(0, y, 0, 0.354, 0.046, iron, Fx.chrome, 13);
  k.post(0, 1.017, 0, 0.321, 0.027, 0xd1c0a8, Fx.chrome, 14);
  k.post(0.216, 1.031, 0, 0.064, 0.054, c, Fx.chrome, 9);
  k.box(0, 0.541, 0.35, 0.214, 0.217, 0.017, cream, Fx.paint, 0, 0, PI * 0.25);
}
function coils(k: Kit) {
  const p = (a: number, r: number, y: number): V => [r * cos(a), y, r * sin(a)];
  const n = 22;
  for (let j = 0; j < 5; j++)
    for (let i = 0; i < n; i++) {
      const a = (i * TAU) / n,
        b = ((i + 1) * TAU) / n;
      const r = 0.41 + 0.042 * sin(j * 0.64 + i * 0.23);
      const y = 0.106 + j * 0.061;
      k.rod(p(a, r, y), p(b, r, y), 0.037, rope, Fx.wicker, 5, 0.037, false);
    }
}
function workbench(k: Kit) {
  desk(k, 0, 0, 7.633, 1.664, 1.073, blue);
  k.box(0, 0.543, 0.796, 7.226, 0.472, 0.126, sea, Fx.panel);
  for (let i = -3; i <= 3; i++) {
    k.box(i * 1.008, 0.561, 0.866, 0.926, 0.484, 0.076, cedar, Fx.woodgrain);
    k.box(i * 1.008, 0.629, 0.932, 0.303, 0.044, 0.072, brass, Fx.chrome);
  }
  k.local(-1.676, 1.722, 0, -0.052, () => modelYacht(k, blue, 1, true));
  k.box(-1.694, 1.128, 0, 2.919, 0.101, 0.887, oak, Fx.woodgrain);
  for (const d of [-1, 1]) {
    k.box(-1.661 + 0.817 * d, 1.351, 0, 0.116, 0.404, 0.627, brass, Fx.chrome);
    k.box(-1.661 + 0.817 * d, 1.252, 0, 0.149, 0.201, 0.726, oak, Fx.chrome);
  }
  k.box(1.767, 1.119, -0.043, 1.966, 0.032, 1.224, 0x2e6584, Fx.paint);
  for (let j = -5; j <= 5; j++) {
    const x = 1.776 + j * 0.158;
    k.flat(x, 1.138, -0.046, 0.009, 1.02, cream);
    k.flat(1.768, 1.138, j * 0.105 - 0.031, 1.873, 0.009, cream);
    k.flat(x, 1.143, 0.01, 0.034, 0.148 + 0.543 * (1 - (j / 6) ** 2), cream);
  }
  k.box(1.424, 1.152, 0.477, 1.287, 0.023, 0.087, brass, Fx.paint, 0, -0.153);
  k.rod([2.741, 1.149, 0.035], [2.851, 1.166, 0.541], 0.023, red, Fx.paint, 6);
  for (const [i, c] of [red, sea, brass, cream, blue].entries()) {
    const x = i < 3 ? 0.272 : 3.238,
      z = i < 3 ? -0.44 + 0.422 * i : 0.399 - 1.013 * (i - 3);
    k.post(x, 1.078, z, 0.169, 0.332, c, Fx.paint, 12);
    k.post(x, 1.362, z, 0.189, 0.042, iron, Fx.chrome, 12);
    k.post(x, 1.413, z, 0.166, 0.009, c, Fx.lacquer, 12);
    k.box(x, 1.22, z + 0.161, 0.146, 0.078, 0.011, cream);
    if (i % 2 === 0) k.rod([x, 1.281, z], [x + 0.107, 1.718, z - 0.102], 0.027, cedar, Fx.woodgrain, 6);
  }
  for (const d of [-1, 1]) k.box(d * 3.526, 1.551, -0.921, 0.134, 3.103, 0.19, iron);
  k.box(1.564, 2.057, -0.932, 3.798, 1.493, 0.107, oak, Fx.woodgrain);
  k.box(1.567, 2.054, -0.864, 3.733, 1.332, 0.081, sea, Fx.panel);
  for (let j = 0; j < 9; j++) {
    const x = 0.051 + j * 0.373,
      y = 1.85 + 0.126 * sin(j * 1.873);
    k.post(x, y, -0.737, 0.056, 0.363, cedar, Fx.woodgrain, 9);
    k.post(x, y + 0.307, -0.737, 0.063, 0.081, brass, Fx.chrome, 8);
    k.post(x, y + 0.38, -0.737, 0.027, 0.187, iron, Fx.chrome, 7, 0.044);
    k.box(x, y - 0.013, -0.721, 0.197, 0.041, 0.157, brass, Fx.chrome);
  }
  k.box(1.571, 2.843, -0.752, 3.932, 0.147, 0.519, blue);
  k.box(1.574, 2.746, -0.57, 3.731, 0.062, 0.072, 0xffe6aa, Fx.lamp);
  raisedLetters(k, "MODEL DESK", 1.549, 1.564, -0.766, 0.159, cream, 1.164);
}
function draftsman(k: Kit, seed: number) {
  person(k, seed, "serve", false, "crew");
  k.box(0, 1.196, -0.48, 0.385, 0.288, 0.027, blue, Fx.paint, -0.693);
  for (const side of [-1, 1]) {
    k.rod([0.183 * side, 1.077, -0.39], [0.183 * side, 1.312, -0.586], 0.026, cream, Fx.washi, 9);
  }
  for (let j = -3; j <= 3; j++)
    k.box(0.011 * j, 1.205 + j * 0.018, -0.461 - j * 0.015, 0.211 - 0.017 * j, 0.005, 0.008, cream);
}
export function shipwright(g: Grounds) {
  g.solid(origin, depth, 14.269, 4.257, 3.386);
  g.solid(origin + 7.429, depth, 1.201, 1.056, 4.126);
  g.draw((k) =>
    k.local(origin, 0.02, depth, 0, () => {
      slats(k);
      cradle(k);
    }),
  );
  for (const [x, z, a] of [
    [-4.133, -0.686, 0],
    [3.613, -0.826, 0.03],
    [-9.108, -3.812, -1.344],
  ]) {
    g.solid(x, z, 0.536, 0.541, 1.773);
    g.detail(x, z, 91, (k) => k.local(0, 0.029, 0, 0, () => draftsman(k, Math.floor(136311 + 14201 * x))), a);
  }
  g.solid(-5.792, -8.127, 6.123, 1.212, 1.266);
  g.detail(-5.792, -8.127, 118, timbers);
  for (const [x, z, c] of [
    [-10.77, -7.993, red],
    [-9.948, -7.973, sea],
    [-11.633, -8.051, blue],
    [1.817, -8.335, blue],
    [2.625, -8.31, red],
  ]) {
    g.solid(x, z, 0.707, 0.704, 1.057);
    g.detail(x, z, 87, (k) => barrel(k, c));
  }
  for (const [x, z] of [
    [-0.914, -8.141],
    [-1.708, -8.16],
    [1.077, -8.292],
    [10.737, -5.873],
  ]) {
    g.detail(x, z, 83, (k) => coils(k));
  }
  g.lamp(-2.213, -2.963, 12.837, 0xffbd69, 0.686);
  g.solid(-7.722, 7.638, 7.621, 1.872, 1.447);
  g.solid(-6.055, 7.638, 2.64, 1.076, 4.661);
  g.detail(-7.722, 7.638, 146, workbench, PI);
  g.lamp(-6.171, 6.848, 7.413, 0xffce8a, 0.461);
  g.solid(-9.741, 6.246, 0.521, 0.522, 1.799);
  g.detail(-9.741, 6.246, 81, (k) => k.local(0, 0.045, 0, 0, () => person(k, 312471, "serve", false, "agent")), PI);
}
