import { Fx, Kit } from "./kit";
import { cream, iron, type Scenery } from "./scenery";
import { TAU } from "./map";
import { hip, palmRow, boards } from "./breakers";
import { diveClub } from "./reef";
import { person } from "./citizens";
import { Grounds } from "./grounds";
import { badge } from "./signs";
import { strings } from "./quayside";
import { pennant } from "./beach";

const { PI, sin, cos } = Math;
const rope = 0xbb8b53,
  foam = 0xfff3d6,
  navy = 0x14385a,
  aqua = 0x14aea6,
  teal = 0x056a7a,
  lemon = 0xf9cc37,
  tomato = 0xf94830;
const tankColors = [0xebad20, 0x71bddd, 0xdf512a, 0xe6d3ac, 0x1dafad, 0xeab732];
function ring(k: Kit, x: number, y: number, z: number) {
  for (let j = 0; j < 28; j++) {
    const a = (j * TAU) / 28,
      b = ((j + 1) * TAU) / 28;
    const c = j % 7 > 2 ? tomato : foam;
    k.rod(
      [x + 0.377 * cos(a), y + 0.377 * sin(a), z],
      [x + 0.377 * cos(b), y + 0.377 * sin(b), z],
      0.091,
      c,
      Fx.paint,
      10,
      0.094,
    );
  }
  k.ring(x, y, z, 0.507, 0.021, rope, Fx.paint, 24);
}
function mascot(k: Kit) {
  k.local(0, 0, 0, -0.27, () => {
    k.oval(0, 0, 0, 2.953, 1.567, 1.161, tomato, Fx.neon, 27, 16, 0, 0, 0.147);
    for (const d of [-1, 1]) {
      k.oval(d * 0.536, 0.093 * d, 0.0, 0.349, 1.527, 1.118, navy, Fx.paint, 16, 10, 0, 0, 0.181);
      k.oval(d * 0.536, 0.093 * d, 0.0, 0.289, 1.537, 1.141, foam, Fx.lamp, 16, 10, 0, 0, 0.187);
      k.oval(0.976, 0.33, 0.413 * d, 0.253, 0.273, 0.106, navy, Fx.paint, 14, 9, 0, 0.316 * d);
      k.oval(1.017, 0.389, 0.467 * d, 0.076, 0.075, 0.041, foam, Fx.lamp, 9, 6);
      k.oval(-0.007, -0.106, 0.614 * d, 0.716, 0.44, 0.172, lemon, Fx.paint, 14, 9, 0, 0.572 * d, 0.462);
      k.oval(-1.574, 0.22 * d - 0.214, 0, 0.827, 0.531, 0.389, 0xff8541, Fx.neon, 17, 9, 0, 0, -d * 0.618);
    }
    k.oval(-0.139, 0.691, 0, 1.158, 0.548, 0.223, lemon, Fx.neon, 16, 9, 0, 0, 0.293);
    for (let i = 0; i < 3; i++)
      k.oval(
        1.513 + 0.23 * i,
        0.511 + 0.456 * i,
        0,
        0.267 + 0.131 * i,
        0.267 + 0.131 * i,
        0.267 + 0.131 * i,
        0x66f5ee,
        Fx.neon,
        14,
        11,
      );
  });
}
function tanks(k: Kit) {
  k.box(0, 0.102, 0, 2.11, 0.16, 0.56, navy, Fx.rubber);
  for (const d of [-1, 1]) {
    k.post(d * 1.037, 0.051, 0, 0.044, 1.204, iron, Fx.chrome);
    k.box(0, 0.784, d * 0.211, 2.163, 0.058, 0.055, iron, Fx.chrome);
  }
  tankColors.forEach((c, i) => {
    const x = i * 0.334 - 0.836;
    k.post(x, 0.08, 0, 0.151, 0.169, iron, Fx.rubber, 9);
    k.post(x, 0.199, 0, 0.141, 0.836, c, Fx.chrome, 12);
    k.oval(x, 1.04, 0, 0.284, 0.243, 0.282, c, Fx.chrome, 12, 6);
    k.post(x, 1.109, 0, 0.054, 0.153, navy, Fx.chrome);
    k.post(x, 0.841, 0, 0.147, 0.097, foam, Fx.paint, 12);
    k.post(x, 0.61, 0, 0.147, 0.069, navy, Fx.rubber, 12);
    k.rod([x - 0.083, 1.224, 0], [x + 0.083, 1.224, 0], 0.035, iron, Fx.chrome);
    k.oval(x - 0.093, 1.224, 0, 0.05, 0.112, 0.11, navy, Fx.paint, 7, 6);
  });
}
function gear(k: Kit) {
  for (const d of [-1, 1]) k.post(1.4 * d, 0.019, 0, 0.037, 2.141, iron, Fx.chrome, 7);
  k.box(0, 2.115, 0, 2.86, 0.063, 0.063, iron, Fx.chrome);
  for (let j = 0; j < 4; j++) {
    const c = [aqua, tomato, lemon, 0x6397ce][j];
    k.local(0.658 * (j - 1.5), 0, 0, 0.7, () => {
      k.rod([0, 2.153, 0], [0, 1.914, 0], 0.02, rope, Fx.paint);
      k.oval(0, 1.507, 0, 0.431, 0.838, 0.231, navy, Fx.rubber, 10, 7, 0, 0, 0, 0.647);
      k.oval(0, 1.764, 0, 0.481, 0.362, 0.244, c, Fx.paint, 10, 7, 0, 0, 0, 0.636);
      k.box(0, 1.573, 0.121, 0.021, 0.677, 0.012, cream);
      for (const d of [-1, 1]) {
        k.rod([d * 0.173, 1.837, 0], [d * 0.337, 1.189, 0], 0.081, navy, Fx.rubber, 9, 0.054);
        k.rod([d * 0.2, 1.731, 0], [d * 0.24, 1.591, 0], 0.083, c, Fx.paint, 8, 0.079);
        k.rod([d * 0.098, 1.23, 0], [d * 0.152, 0.363, 0], 0.101, navy, Fx.rubber, 9, 0.053);
        k.rod([d * 0.13, 0.748, 0], [d * 0.145, 0.523, 0], 0.085, c, Fx.paint, 8, 0.07);
      }
    });
  }
}
function reception(k: Kit) {
  k.box(0, 0.031, 0, 11.42, 0.566, 6.728, rope, Fx.deck);
  k.box(0, 1.873, -0.427, 11.37, 3.193, 4.927, 0x147d91, Fx.siding);
  for (const i of [-1, 1]) {
    k.box(i * 5.515, 1.993, 0.16, 0.179, 3.447, 6.397, teal, Fx.siding);
    k.box(i * 5.532, 2.04, 3.177, 0.248, 3.381, 0.251, cream, Fx.panel);
    k.box(i * 5.526, 2.198, -3.1, 0.266, 3.554, 0.261, cream);
  }
  k.box(0, 2.014, 2.091, 10.86, 2.317, 0.156, navy, Fx.panel);
  k.box(0, 2.041, 2.197, 10.4, 1.751, 0.1, 0x53879a, Fx.glass);
  for (const i of [-1, 1]) k.box(2.731 * i, 2.021, 2.285, 0.076, 2.133, 0.153, cream);
  k.box(0, 0.84, 3.26, 11.136, 1.176, 0.263, 0x2f95a9, Fx.siding);
  k.box(0, 1.417, 3.294, 11.41, 0.136, 0.73, cream, Fx.panel);
  k.box(0, 0.373, 3.399, 11.32, 0.161, 0.14, teal, Fx.panel);
  for (const d of [-1, 1]) {
    k.box(4.32 * d, 0.851, 3.411, 1.947, 0.791, 0.061, rope, Fx.panel);
    badge(k, 4.32 * d, 0.852, 3.452, 1.861, 0.732, "reef");
  }
  hip(k, 12.664, 7.801, 3.788, 1.082, aqua);
  k.box(0, 3.567, 3.771, 12.727, 0.271, 0.221, foam, Fx.panel);
  k.box(0, 3.388, 3.71, 12.631, 0.126, 0.197, lemon, Fx.lamp);
  for (let j = 0; j < 28; j++) {
    const p = (j - 13.5) * 0.443;
    k.box(p, 3.467, 4.041, 0.445, 0.067, 0.899, j % 2 ? aqua : foam, Fx.panel, 0.477);
    k.box(p, 3.198, 4.419, 0.444, 0.172, 0.069, j % 2 ? aqua : foam, Fx.panel);
  }
  k.local(0.171, 5.563, 0, 0.131, () => mascot(k));
}
function gate(k: Kit) {
  for (const d of [-1, 1]) {
    const x = 3.574 * d;
    k.box(x, 2.761, 0, 0.304, 5.621, 0.294, teal, Fx.siding);
    for (let j = 0; j < 3; j++) k.box(x, 0.324 + j * 0.426, 0, 0.321, 0.233, 0.317, foam);
    k.box(x, 4.417, 0, 0.474, 0.151, 0.467, foam);
    k.oval(x, 5.64, 0, 0.367, 0.397, 0.367, lemon, Fx.lamp);
    k.rod([x, 3.374, 0], [2.417 * d, 4.591, 0], 0.094, aqua, Fx.paint, 7);
  }
  k.box(0, 4.644, 0, 8.124, 0.327, 0.367, teal, Fx.panel);
  k.box(0, 4.461, 0, 8.194, 0.076, 0.36, 0xffce66, Fx.lamp);
  for (let j = 0; j < 2; j++)
    k.local(0, 0, 0, j * PI, () => {
      k.box(0, 5.053, 0.246, 5.814, 2.279, 0.124, foam, Fx.panel);
      badge(k, 0, 5.053, 0.328, 5.602, 2.123, "reef");
      for (const d of [-1, 1]) ring(k, 3.428 * d, 4.873, 0.297);
    });
}
export function seasideDiving(s: Scenery) {
  const g = new Grounds(s, diveClub.x, diveClub.z);
  const x = 9.413,
    z = 3.294;
  g.draw((k) => {
    k.local(x, 0, z, PI, () => reception(k));
    k.local(0, 0, -3.346, 0, () => gate(k));
    strings(k, { x: -12.151, z: -1.347 }, { x: -3.574, z: -3.346 }, 4.323, 0.7, foam, true);
    for (const d of [-1, 1]) {
      k.post(-8.751 + d * 3.4, -0.072, -1.347, 0.082, 4.343, rope, Fx.paint);
      pennant(k, x + 6.789 * d, 0.021, z - 4.141, d > 0 ? lemon : tomato, 1.367);
    }
    k.flat(0, 0.018, -2.944, 5.912, 7.874, 0xddac69, Fx.deck);
    k.flat(8.479, 0.032, -3.021, 9.214, 4.243, 0xcd915b, Fx.deck);
  });
  g.structure(x, z, 11.33, 6.786, 5.114);
  for (const d of [-1, 1]) {
    g.solid(d * 3.574, -3.346, 0.344, 0.352, 5.864);
    g.solid(-8.751 + d * 3.4, -1.347, 0.174, 0.176, 4.283);
  }
  g.detail(
    x,
    z,
    116,
    (k) => {
      k.local(0.931, 0.317, 2.743, 0.16, () => person(k, 4522, "stand"));
      k.box(-1.994, 1.569, 3.153, 0.72, 0.164, 0.41, iron, Fx.panel);
      k.box(-1.994, 1.827, 3.186, 0.574, 0.413, 0.092, navy);
      k.front(-1.994, 1.827, 3.241, 0.51, 0.326, 0x40bda9, Fx.lamp);
      ring(k, 2.671, 2.177, 2.427);
      ring(k, -4.379, 2.177, 2.427);
      for (let j = 0; j < 6; j++) {
        const u = 3.713 + j * 0.269;
        k.oval(u, 1.716, 3.282, 0.232, 0.421, 0.33, tankColors[j], Fx.paint, 7, 6, 0, 0, 0, 0.44);
        k.box(u, 1.739, 3.453, 0.229, 0.143, 0.054, navy, Fx.glass);
      }
    },
    PI,
  );
  for (const [px, pz, w, fn] of [
    [6.06, -1.227, 2.232, tanks],
    [13.34, -1.167, 3.052, gear],
    [-9.286, 1.665, 3.811, (k: Kit) => boards(k, 0, 0)],
  ] as const) {
    g.detail(px, pz, 128, fn, PI);
    g.solid(px, pz, w, 0.681, 2.28);
  }
  g.guest(8.386, -0.967, 0.073);
  g.guest(10.411, -1.067, -0.731);
  g.seat(-7.102, -3.496, PI);
  g.lamp(0, -3.316, 12, 0x93ebff, 0.794);
  g.lamp(8.8, -2.171, 13, 0xffc174, 0.838);
  g.finish();
  palmRow(new Grounds(s, 0, 0), [
    [2649.446, 1335.813, 9.1],
    [2617.316, 1334.874, 10.2],
    [2625.376, 1341.821, 8.571],
  ]);
}
