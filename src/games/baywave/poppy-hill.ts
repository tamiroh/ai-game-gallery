import { Grounds } from "./grounds";
import { seat } from "./hillside-furniture";
import { Fx, type Kit, type V, tone } from "./kit";
import { ladybird } from "./ladybird";
import { walkway } from "./landscape";
import { height, TAU } from "./map";
import { poppies } from "./poppies";
import { poppyHill } from "./poppy-music";
import { type Scenery } from "./scenery";

const { PI, sin, cos } = Math;
const spruce = 0x0b6456,
  green = 0x4c9f47,
  gold = 0xfab532,
  peach = 0xff7851,
  red = 0xe93b36;
const tracks: [number, number[][]][] = [
  [
    4.624,
    [
      [515.372, -1043.016],
      [530.411, -1039.736],
      [556.382, -1034.282],
      [578.421, -1037.345],
      [603.685, -1039.135],
      [628.434, -1034.611],
      [644.112, -1038.411],
    ],
  ],
  [
    4.277,
    [
      [523.94, -1039.184],
      [530.417, -1049.181],
      [545.12, -1053.741],
      [564.872, -1054.893],
      [576.457, -1062.287],
      [587.312, -1063.822],
      [603.632, -1055.516],
      [623.119, -1051.631],
      [635.012, -1044.61],
      [638.135, -1036.783],
    ],
  ],
  [
    3.798,
    [
      [542.271, -1026.116],
      [542.524, -1037.724],
      [541.593, -1045.147],
      [540.236, -1052.733],
    ],
  ],
  [
    3.788,
    [
      [621.822, -1026.146],
      [621.744, -1035.649],
      [621.873, -1042.687],
      [621.261, -1052.085],
    ],
  ],
  [
    4.046,
    [
      [572.135, -1026.387],
      [572.235, -1035.886],
      [572.452, -1041.251],
      [569.376, -1048.544],
      [569.744, -1057.734],
    ],
  ],
  [
    4.034,
    [
      [589.362, -1037.993],
      [592.492, -1045.867],
      [592.749, -1054.56],
      [590.36, -1062.94],
    ],
  ],
  [
    3.718,
    [
      [569.398, -1048.06],
      [575.803, -1043.672],
      [583.677, -1042.677],
      [592.582, -1046.102],
    ],
  ],
  [
    3.248,
    [
      [551.322, -1035.826],
      [553.241, -1044.681],
      [559.271, -1054.158],
    ],
  ],
  [
    3.338,
    [
      [602.395, -1039.045],
      [605.842, -1045.142],
      [613.039, -1053.793],
    ],
  ],
];
const seats = [
  [532.113, -1034.323, 3.141592653589793],
  [547.074, -1041.875, 1.5707963267948966],
  [561.427, -1041.496, 0],
  [588.142, -1048.873, 0],
  [615.632, -1045.116, -1.5707963267948966],
  [615.606, -1031.274, 3.141592653589793],
];
const lights = [
  [567.623, -1042.528],
  [585.731, -1056.071],
  [573.746, -1054.381],
  [600.524, -1046.738],
  [637.38, -1031.017],
  [532.154, -1044.391],
  [544.93, -1048.863],
  [527.723, -1035.818],
  [632.316, -1038.719],
  [604.041, -1049.073],
  [560.626, -1039.327],
  [564.197, -1051.163],
  [577.221, -1058.036],
  [585.375, -1046.762],
];
const trees = [
  [610.961, -1059.537],
  [632.271, -1053.172],
  [554.486, -1029.151],
  [599.351, -1031.817],
  [575.713, -1068.931],
  [562.885, -1066.192],
  [525.221, -1030.484],
];
const colors = [5, 1, 3, 2, 1, 4, 6];
function stem(k: Kit) {
  k.post(0, -0.531, 0, 2.667, 0.948, 0x895543, Fx.brick, 32);
  k.post(0, 0.362, 0, 2.841, 0.113, 0xe7c098, Fx.limestone, 32);
  k.post(0, 0.466, 0, 2.537, 0.024, 0x407a4c, Fx.grass, 32);
  k.post(0, 0.483, 0, 1.429, 0.328, spruce, Fx.lacquer, 24, 0.886);
  k.post(0, 0.659, 0, 1.247, 0.097, gold, Fx.chrome, 21, 1.202);
  k.post(0, 0.71, 0, 0.617, 3.831, spruce, Fx.lacquer, 18, 0.426);
  for (let i = 0; i < 9; i++) {
    const a = (i * TAU) / 9;
    k.local(0, 1.365 + 0.656 * (i % 3), 0, a, () => {
      const leaf = (u: number, t: number): V => [
        (u - 0.5) * 0.933 * Math.pow(Math.max(0, sin(t * PI)), 0.689),
        t * 0.784 + 0.644 * sin(t * PI) + 0.206 * (2 * u - 1) ** 2 * sin(t * PI),
        0.402 + 2.339 * t,
      ];
      k.sheet(6, 13, leaf, (u) => tone(green, u < 0.5 ? 0.856 : 1.113), Fx.lacquer);
      for (let j = 0; j < 13; j++)
        k.rod(leaf(0.5, j / 13), leaf(0.5, (j + 1) / 13), 0.028, gold, Fx.chrome, 6, 0.027, false);
    });
  }
  for (let j = 0; j < 14; j++) {
    const a = (j * TAU) / 14;
    k.oval(2.139 * sin(a), 0.557, 2.139 * cos(a), 0.953, 0.531, 0.654, 0x7d9e34, Fx.leaf, 9, 6, 0, a);
    k.oval(2.081 * sin(a), 0.797, 2.081 * cos(a), 0.209, 0.193, 0.226, j % 3 ? gold : peach, Fx.lamp, 8, 6);
  }
}
function corolla(k: Kit) {
  k.oval(0, -0.534, 0, 3.951, 1.003, 3.977, spruce, Fx.lacquer, 26, 9);
  k.oval(0, -0.248, 0, 5.031, 0.869, 4.994, gold, Fx.lacquer, 28, 9);
  for (let i = 0; i < 14; i++) {
    const a = (i * TAU) / 14;
    k.local(0, 0, 0, a, () => {
      const l = 3.188 + (i % 2 === 0 ? 0.596 : 0);
      const p = (u: number, t: number): V => {
        const r = t * (1 - 0.117 * (u * u));
        const width = (1.528 + 0.75 * t) * (0.216 + Math.pow(Math.max(0, sin(t * PI)), 0.537));
        return [
          u * width * 0.584,
          -0.22 - 0.451 * sin(PI * r) + 0.454 * r ** 2 + 0.281 * u * u + 0.106 * sin(u * PI * 3) * r + 0.116 * (i % 2),
          1.371 + r * l,
        ];
      };
      k.sheet(
        15,
        14,
        (u, v) => p(2 * u - 1, v),
        (u, v) => tone(i % 2 ? peach : red, 0.631 + 0.426 * v + 0.104 * sin(PI * u * 7)),
        Fx.lacquer,
      );
      for (let j = 0; j < 15; j++) {
        k.rod(p((j / 15 - 0.5) * 2, 1), p(((j + 1) / 15 - 0.5) * 2, 1), 0.037, 0xffbd63, Fx.lamp, 6, 0.037, false);
        const t = j / 15,
          t2 = (j + 1) / 15;
        k.rod(p(0, t), p(0, t2), 0.031, gold, Fx.chrome, 7, 0.028, false);
      }
      k.oval(0, 0.064, 2.262, 0.339, 0.237, 0.349, 0xffda47, Fx.lamp, 11, 7);
    });
  }
}
function poppy(g: Grounds) {
  g.draw((k) => {
    stem(k);
    k.local(0, 4.527, 0, 0, () => k.pitch(0, 0.334, () => corolla(k)));
  });
  g.solid(0, 0, 4.751, 4.11, 4.868, -0.561);
  g.solid(0, 0, 3.117, 5.236, 2.697, -0.477);
  g.solid(0, 0, 7.873, 7.442, 3.884, 3.936);
  g.lamp(0, 0, 11.523, 0xffba56, 0.648);
  for (const d of [-1, 1]) g.lamp(d * 4.051, 0, 7.256, 0xff7f69, 0.386);
}
export function poppyGarden(s: Scenery) {
  const g = new Grounds(s, 0, 0);
  const paths = tracks.map(([width, pts], i) =>
    walkway(s, pts, width, i === 0 ? Fx.cobble : Fx.stone, i < 2 ? 0xe1b585 : 0xd59463, 0.071 - 0.004 * i),
  );
  const { x, z } = poppyHill;
  const clock = new Grounds(s, x, z, height(x, z));
  poppy(clock);
  const beetle = ladybird(clock);
  clock.finish(421);
  for (const [i, [x, z, angle]] of seats.entries()) seat(g, x, z, angle, i === 2 || i === 4 || i === 1);
  for (const [i, [x, z]] of lights.entries()) {
    const b = new Grounds(s, x, z, height(x, z));
    b.post(0, 0, spruce, i % 2 ? 0xffd572 : 0xffb283, 3.721);
  }
  for (const [i, [x, z]] of trees.entries()) g.tree(x, z, 6.124 + 0.941 * cos(2.461 * i), colors[i]);
  g.finish(498);
  poppies(s, paths);
  return beetle;
}
