import { Grounds } from "./grounds";
import { Fx, type Kit, type V } from "./kit";
import { cream, iron, railColor, vending, type Scenery } from "./scenery";
import { raisedLetters } from "./raised-letters";
import { departureGate, shuttle } from "./map";
import { cone, valise } from "./apron";
import { groundCrew } from "./ground-crew";

const { PI } = Math;
const ink = 0x19304a,
  sea = 0x176b92,
  turquoise = 0x2ca9af,
  gold = 0xffbe32,
  coral = 0xf16534,
  silk = 0xeeeadd;
function bird(k: Kit, x: number, y: number, z: number, r: number) {
  const at = (x1: number, y1: number): V => [x + r * x1, y + r * y1, z];
  for (const side of [-1, 1]) {
    const a = at(-0.041, -0.334),
      b = at(side * 0.373, 0.087),
      c = at(side * 0.792, 0.404),
      d = at(side * 0.313, 0.266);
    if (side === 1) k.quad(a, b, c, d, cream, Fx.lamp);
    else k.quad(d, c, b, a, cream, Fx.lamp);
  }
  k.rod(at(-0.025, -0.297), at(0.031, 0.092), 0.109 * r, cream, Fx.lamp, 9, 0.081 * r);
  k.rod(at(0.031, 0.112), at(0.146, 0.143), 0.074 * r, gold, Fx.lamp, 8, 0.017 * r);
}

function boarding(g: Grounds) {
  g.draw((k) => {
    k.flat(0, 0.064, 0, 7.419, 13.177, 0x668696, Fx.tile);
    k.flat(0, 0.078, 0, 2.948, 3.588, 0x26576c, Fx.tile);
    for (const d of [-1, 1]) {
      k.flat(0, 0.089, 5.918 * d, 7.267, 0.115, gold);
      k.flat(0, 0.088, d * 3.21, 7.332, 2.429, 0xd4d3c1, Fx.tile);
      k.flat(0, 0.094, d * 4.307, 7.294, 0.118, coral);
      k.flat(0, 0.094, d * 2.134, 7.294, 0.118, coral);
      for (let j = -3; j <= 3; j++) {
        const q = j * 0.912;
        for (const u of [-1, 1])
          k.local(q, 0, d * 3.21 + u * 0.311, u * 0.929, () => k.flat(0, 0.107, 0, 0.921, 0.146, 0xe5ad36));
      }
    }
    k.box(-0.511, 0.648, 0, 0.882, 1.186, 2.673, ink, Fx.panel);
    k.box(-0.562, 0.719, 0, 0.859, 0.776, 2.579, sea, Fx.panel);
    k.box(-0.511, 1.244, 0, 1.029, 0.134, 2.843, cream, Fx.white);
    k.box(-0.511, 1.17, 0, 0.995, 0.044, 2.79, 0xffc348, Fx.lamp);
    for (const d of [-1, 1]) {
      k.post(0.887, 0.054, d * 5.625, 0.172, 4.139, iron, Fx.chrome, 10);
      k.post(0.887, 0.055, d * 5.625, 0.246, 0.694, ink, Fx.panel, 12);
      k.post(0.887, 0.714, d * 5.625, 0.19, 0.176, coral, Fx.paint, 10);
      k.box(0.887, 2.461, d * 5.626, 0.453, 0.679, 0.429, sea);
      k.box(0.886, 2.542, d * 5.631, 0.505, 0.086, 0.474, gold, Fx.lamp);
      for (const u of [-1, 1]) {
        k.rod([0.887, 2.953, d * 5.625], [0.887 + u * 2.374, 4.284, d * 5.625], 0.096, cream, Fx.white, 9);
        k.rod([0.887, 3.39, d * 5.625], [0.887, 4.193, d * (5.625 + u * 1.733)], 0.076, railColor, Fx.chrome);
      }
    }
    const at = (x: number, d: number, offset = 0): V => [x + 0.187, 4.229 + 0.043 * x * x + offset, d * 7.219];
    for (let j = -6; j < 6; j++) {
      const x = j * 0.583,
        u = x + 0.583;
      k.quad(at(x, -1), at(u, -1), at(u, 1), at(x, 1), j % 3 ? cream : 0x9fd0cb);
      k.quad(at(x, -1, 0.159), at(x, 1, 0.159), at(u, 1, 0.159), at(u, -1, 0.159), j % 3 ? 0xe7e7de : 0x61adb9);
      for (const d of [-1, 1]) k.rod(at(x, d), at(u, d), 0.154, coral, Fx.paint, 7, 0.151, false);
      if (j % 2 === 0) k.rod(at(x, -1, -0.014), at(x, 1, -0.014), 0.062, railColor, Fx.chrome, 6);
    }
    for (const x of [-3.506, 3.506]) {
      k.rod(at(x, -1, 0.061), at(x, 1, 0.061), 0.211, ink, Fx.panel);
      k.rod(at(x, -1, -0.138), at(x, 1, -0.138), 0.059, 0x92f1fa, Fx.lamp);
    }
    for (let i = -5; i <= 5; i++) {
      const z = i * 1.386;
      k.box(-0.26, 4.134, z, 4.242, 0.049, 0.129, i % 3 === 0 ? 0xffcc71 : silk, Fx.lamp);
    }
    k.box(-2.281, 3.713, 0, 0.502, 1.291, 12.077, ink, Fx.panel);
    k.box(-2.526, 3.731, -4.417, 0.074, 1.145, 2.841, gold, Fx.lamp);
    k.box(-2.527, 3.731, 4.771, 0.073, 1.14, 2.226, sea);
  });
  g.solid(-0.511, 0, 0.978, 2.814, 1.325);
  for (const d of [-1, 1]) {
    g.solid(0.887, d * 5.625, 0.503, 0.504, 4.36);
    g.lamp(-0.75, d * 3.197, 8.691, 0xffd49a, 0.812);
    groundCrew(g, 0.409, 0.581 * d, d > 0 ? 1.011 : 2.173);
  }
  g.detail(0, 0, 137, (k) => {
    k.local(-2.604, 3.73, 0, -PI / 2, () => {
      raisedLetters(k, "SB 36", -4.41, 0, 0.017, 0.459, ink, 1.162, Fx.paint);
      raisedLetters(k, "BAY FLIGHT", 0.327, 0, 0.027, 0.542, cream, 1.081, Fx.lamp);
      bird(k, 4.812, 0, 0.059, 0.949);
    });
    k.local(-0.994, 0.71, 0, -PI / 2, () => raisedLetters(k, "SEABIRD", 0, 0, 0.04, 0.261, cream, 1.123, Fx.lamp));
    for (const side of [-1, 1]) {
      const z = side * 0.641;
      k.post(-0.451, 1.311, z, 0.046, 0.221, iron, Fx.chrome);
      k.box(-0.532, 1.522, z, 0.097, 0.373, 0.518, ink, Fx.panel, 0, 0, 0.143);
      k.box(-0.473, 1.522, z, 0.014, 0.332, 0.464, 0x39859c, Fx.lamp, 0, 0, 0.141);
      k.box(-0.851, 1.416, z + 0.084 * side, 0.199, 0.192, 0.222, iron, Fx.rubber);
      k.box(-0.851, 1.508, z + 0.084 * side, 0.141, 0.028, 0.138, 0x54ffba, Fx.neon);
      k.box(-0.842, 1.349, z - side * 0.267, 0.181, 0.062, 0.236, silk);
      k.box(-0.842, 1.383, z - side * 0.297, 0.181, 0.021, 0.059, gold);
      k.local(-2.232, 3.705, side * 6.081, side > 0 ? 0 : PI, () => bird(k, 0, 0, 0.012, 0.267));
    }
  });
}

export function southGate(s: Scenery) {
  const g = new Grounds(s, departureGate.x, departureGate.z);
  boarding(g);
  g.finish(421);
  lounge(s);
  crossings(s);
}

function lounge(s: Scenery) {
  const g = new Grounds(s, 834.177, -200.677);
  g.draw((k) => {
    k.flat(0, 0.061, 0, 12.439, 7.846, 0xab9990, Fx.tile);
    for (const d of [-1, 1]) {
      k.flat(0, 0.077, d * 3.711, 12.183, 0.1, silk);
      k.flat(d * 6.012, 0.078, 0, 0.123, 7.487, silk);
      const x = d * 4.799;
      k.post(x, 0.041, -1.069, 0.193, 3.762, sea, Fx.panel, 12);
      k.post(x, 0.038, -1.069, 0.299, 0.42, ink, Fx.concrete, 10);
      k.post(x, 0.427, -1.069, 0.221, 0.171, gold, Fx.white, 10);
      for (const m of [-1, 1]) {
        k.rod([x, 2.481, -1.069], [x, 3.621, m === 1 ? 2.733 : -2.767], 0.094, railColor, Fx.chrome, 7);
        k.rod([x, 2.481, -1.069], [x + 1.038 * m, 3.447, -1.069], 0.088, cream, Fx.paint, 6);
      }
    }
    k.box(0, 1.873, -2.55, 5.463, 3.522, 0.422, ink, Fx.panel);
    k.box(0, 0.636, -2.328, 5.363, 1.001, 0.083, sea, Fx.panel);
    k.box(0, 1.244, -2.281, 5.266, 0.044, 0.071, gold, Fx.lamp);
    k.box(0, 3.192, -2.284, 5.286, 0.066, 0.08, cream, Fx.lamp);
    k.box(0, 3.414, 0, 11.381, 0.15, 6.64, ink, Fx.panel);
    for (let j = -5; j <= 5; j++) {
      const z = j * 0.59;
      k.box(0, 3.797, z, 11.687, 0.136, 0.713, j % 3 === 1 ? 0x94c1c8 : cream, Fx.paint);
      k.box(0, 3.328, z, 10.946, 0.054, 0.142, j % 3 === 0 ? 0xffd498 : railColor, j % 3 === 0 ? Fx.lamp : Fx.chrome);
    }
    for (const d of [-1, 1]) {
      k.box(d * 5.723, 3.622, 0, 0.256, 0.462, 6.79, turquoise, Fx.panel);
      k.box(0, 3.621, d * 3.237, 11.667, 0.364, 0.188, sea, Fx.panel);
      k.box(0, 3.719, d * 3.341, 11.749, 0.105, 0.081, gold, Fx.white);
    }
  });
  for (const d of [-1, 1]) g.solid(d * 4.799, -1.069, 0.554, 0.558, 3.73);
  g.solid(0, -2.55, 5.466, 0.47, 3.641);
  g.detail(0, 0, 143, (k) => {
    raisedLetters(k, "HIBIKI SKYPORT", 0, 0.692, -2.251, 0.341, silk, 1.018, Fx.lamp);
    for (const d of [-1, 1]) {
      const x = d * 3.799;
      vending(k, x, 0.059, -2.441, 0, d === -1);
      for (let i = 0; i < 6; i++) {
        const t = d * (1.363 + i * 0.683);
        k.rod([t, 0.089, 0.536], [t, 0.494, 0.536], 0.047, iron, Fx.chrome, 8);
        k.box(t, 0.12, 0.536, 0.107, 0.109, 0.66, railColor, Fx.chrome);
        k.box(t, 0.472, 0.536, 0.609, 0.189, 0.626, 0x253648, Fx.paint);
        k.box(t, 0.581, 0.536, 0.58, 0.081, 0.598, i === 2 ? coral : sea, Fx.lacquer);
        k.box(t, 0.893, 0.191, 0.58, 0.762, 0.119, i === 2 ? coral : sea, Fx.lacquer, -0.143);
        k.box(t, 1.22, 0.151, 0.562, 0.091, 0.134, silk);
        k.post(t + d * 0.338, 0.51, 0.577, 0.034, 0.278, iron, Fx.chrome);
        k.box(t + d * 0.338, 0.79, 0.555, 0.073, 0.068, 0.563, ink);
      }
    }
  });
  for (const d of [-1, 1]) {
    g.solid(d * 3.799, -2.441, 1.291, 0.837, 2.063);
    g.solid(d * 3.068, 0.53, 4.121, 0.972, 1.286);
    g.lamp(d * 2.628, 0.553, 8.184, 0xffd29a, 0.634);
  }
  g.sitter(-1.363, 0.594, 0, 0.623);
  g.sitter(3.412, 0.594, 0, 0.623);
  g.guest(4.372, 2.428, -0.413, 0.062, "camera");
  g.guest(-3.891, 2.279, PI + 0.213, 0.061);
  for (const [x, z, h, n] of [
    [1.586, 1.594, 2, 1],
    [-2.251, 1.466, 1, 2],
    [3.766, 2.258, 2, 3],
    [-4.634, 2.273, 2, 6],
  ]) {
    g.detail(x, z, 96, (k) => {
      for (let j = 0; j < h; j++) k.local(0, 0.069 + j * 0.31, 0, j * 0.25, () => valise(k, 0, 0, 0, n + j));
    });
    g.solid(x, z, 0.682, 0.579, 0.337 * h);
  }
  g.finish(416);
}

function crossings(s: Scenery) {
  const g = new Grounds(s, shuttle.x, shuttle.z);
  g.draw((k) => {
    const n = shuttle.x - 845;
    k.flat(-n, 0.057, -1.85, 4.617, 20.127, 0x8f989b, Fx.tile);
    k.flat(-24.709, 0.059, 3.072, 21.844, 4.507, 0x9c9995, Fx.tile);
    for (const side of [-1, 1]) {
      const u = side * 3.214;
      k.flat(0, 0.062, side * 8.336, 6.173, 0.162, gold);
      k.flat(side * 3.012, 0.062, 0, 0.154, 16.579, gold);
      for (let i = -3; i <= 3; i++) {
        k.flat(side * 3.782, 0.05, i * 2.432, 0.166, 1.622, silk);
        if (Math.abs(i) !== 1) k.flat(side * 2.614, 0.078, i * 2.112, 0.169, 1.093, silk);
      }
      k.flat(-12.039, 0.081, u, 2.929, 2.859, 0xd7ceae, Fx.tile);
      k.flat(-4.391, 0.062, u, 4.02, 2.815, 0xb9bbae, Fx.tile);
      for (const j of [-1, 1]) {
        const z = u + 1.329 * j;
        k.flat(-12.053, 0.096, z, 2.912, 0.182, coral);
        k.flat(-4.622, 0.07, z, 3.684, 0.196, coral);
      }
      for (let j = -4; j <= 4; j++) k.flat(-n, 0.073, u + j * 0.378, 3.99, 0.156, cream);
      for (let i = 0; i < 10; i++) {
        if (i === 1 || i === 2 || i === 5 || i === 6) continue;
        k.flat(-n + 2.093 * side, 0.081, i * 1.967 - 11.146, 0.109, 1.462, silk);
      }
      k.flat(-24.757, 0.072, 3.072 + 1.919 * side, 21.813, 0.158, silk);
    }
    for (let j = 0; j < 9; j++) k.flat(-34.13 + j * 0.526, 0.084, 3.072, 0.261, 3.458, silk);
    for (let j = 0; j < 7; j++) k.flat(-28.943 + 1.711 * j, 0.084, 3.072, 1.171, 0.129, cream);
  });
  for (const d of [-1, 1]) {
    cone(g, d * 2.63, 7.864);
    cone(g, d * 2.63, -7.864);
  }
  g.finish(331);
}
