import { person } from "./citizens";
import { Grounds } from "./grounds";
import { Fx, type Kit } from "./kit";
import { walkway } from "./landscape";
import { TAU } from "./map";
import { strings, table } from "./quayside";
import type { Scenery } from "./scenery";
import { badge } from "./signs";
import { Vapour } from "./steam";

const { sin, cos, PI } = Math;
const steel = 0x27283b,
  chrome = 0xc0b9b1,
  red = 0xdf4037,
  mustard = 0xffad2c,
  teal = 0x2fc2a9,
  cream = 0xffefcb;
const chocolate = 0x66303a,
  salmon = 0xff8969,
  cheddar = 0xffcc34,
  lettuce = 0x77b035;
const trucks = [
  { label: 6, col: mustard, awning: 0xff8a21 },
  { label: "noodles", col: red, awning: 0xc02c34 },
  { label: "gelato", col: teal, awning: 0xf75f88 },
] as const;

function cab(k: Kit, col: number) {
  k.local(-2.798, 0, 0, -PI * 0.5, () => {
    k.box(0, 0.983, 0, 2.576, 1.024, 2.094, col, Fx.panel);
    k.oval(0, 1.178, 0.781, 2.583, 0.986, 0.977, col, Fx.lacquer, 16, 9, 0, 0, 0, 0.342);
    k.box(0, 2.122, -0.181, 2.547, 1.361, 1.744, cream, Fx.panel);
    k.box(0, 2.14, 0.677, 2.416, 1.31, 0.706, 0x2d4d66, Fx.motorGlass, -0.124);
    k.box(0, 2.091, 0.678, 0.064, 1.281, 0.741, cream, Fx.lacquer, -0.124);
    k.box(0, 1.468, 0.854, 2.424, 0.291, 0.616, col, Fx.lacquer);
    k.box(0, 2.848, -0.016, 2.681, 0.22, 2.247, cream, Fx.lacquer);
    k.box(0, 2.916, -0.063, 2.617, 0.131, 2.003, col, Fx.lacquer);
    k.box(0, 0.563, 1.202, 2.701, 0.177, 0.227, chrome, Fx.chrome);
    k.box(0, 0.894, 1.219, 0.888, 0.456, 0.133, steel);
    k.front(0, 0.742, 1.297, 0.586, 0.238, cream, Fx.plate + 3);
    for (let j = 0; j < 3; j++) k.box(0, 0.913 + j * 0.074, 1.314, 0.782, 0.027, 0.046, chrome, Fx.chrome);
    for (const d of [-1, 1]) {
      k.rod([d * 0.866, 1.164, 1.101], [d * 0.866, 1.164, 1.266], 0.222, chrome, Fx.chrome, 14);
      k.rod([d * 0.866, 1.164, 1.257], [d * 0.866, 1.164, 1.314], 0.17, cream, Fx.lamp, 14);
      k.box(d * 1.036, 1.497, 1.057, 0.242, 0.107, 0.168, 0xff6e21, Fx.lamp);
      k.box(d * 1.261, 2.158, -0.081, 0.048, 1.011, 1.528, 0x254765, Fx.glass);
      k.box(d * 1.293, 2.141, 0.376, 0.04, 1.078, 0.059, cream);
      k.box(d * 1.304, 1.387, -0.635, 0.06, 0.091, 0.352, chrome, Fx.chrome);
      k.rod([d * 1.296, 1.581, 0.831], [d * 1.588, 1.879, 0.582], 0.033, steel, Fx.chrome);
      k.box(d * 1.588, 1.996, 0.587, 0.219, 0.381, 0.087, steel, Fx.panel);
      k.rod([0.24 * d, 1.673, 1.113], [d * 0.97, 2.184, 1.031], 0.019, steel, Fx.chrome, 4);
    }
  });
}
function tires(k: Kit, col: number) {
  k.box(-0.013, 0.517, 0, 7.247, 0.366, 2.44, steel, Fx.rubber);
  for (const d of [-1, 1])
    for (const x of [-2.843, 2.627]) {
      k.rod([x, 0.526, d * 0.78], [x, 0.526, d * 1.414], 0.497, steel, Fx.rubber, 18);
      k.rod([x, 0.526, d * 1.418], [x, 0.526, d * 1.462], 0.321, chrome, Fx.chrome, 15);
      k.rod([x, 0.526, d * 1.459], [x, 0.526, d * 1.498], 0.256, col, Fx.lacquer, 15);
      for (let i = 0; i < 5; i++) {
        const a = (i * TAU) / 5;
        k.oval(x + cos(a) * 0.192, 0.526 + sin(a) * 0.192, d * 1.51, 0.052, 0.053, 0.061, chrome, Fx.chrome, 4, 3);
      }
      k.rod([x, 0.526, d * 1.469], [x, 0.526, d * 1.548], 0.127, chrome, Fx.chrome, 9);
    }
}
export function burger(k: Kit) {
  k.post(0, 0, 0, 0.168, 0.068, 0xd68632, Fx.porcelain, 12, 0.178);
  k.oval(0, 0.073, 0, 0.411, 0.064, 0.392, lettuce, Fx.leaf, 8, 4);
  k.post(0, 0.076, 0, 0.186, 0.074, chocolate, Fx.paint, 13, 0.192);
  k.box(0, 0.151, 0, 0.327, 0.021, 0.318, cheddar, Fx.paint, 0, 0.72);
  k.post(0, 0.163, 0, 0.176, 0.034, red, Fx.lacquer, 13);
  k.oval(0, 0.238, 0, 0.376, 0.146, 0.378, 0xd98831, Fx.porcelain, 13, 7);
  for (let j = 0; j < 9; j++)
    k.oval(0.117 * cos(j * 2.71), 0.297, 0.117 * sin(j * 2.71), 0.013, 0.013, 0.027, cream, Fx.paint, 5, 3, 0, j);
}
export function bowl(k: Kit) {
  k.post(0, 0, 0, 0.111, 0.186, red, Fx.porcelain, 14, 0.238);
  k.post(0, 0.183, 0, 0.241, 0.029, cream, Fx.porcelain, 14);
  k.post(0, 0.207, 0, 0.227, 0.01, 0xe48524, Fx.porcelain, 14);
  for (let j = 0; j < 4; j++) {
    k.oval(
      0.101 * cos(2 * j),
      0.22,
      0.092 * sin(2 * j),
      0.108,
      0.03,
      0.172,
      j % 2 ? salmon : 0xffdb75,
      Fx.paint,
      8,
      5,
      0,
      j,
    );
  }
  k.oval(0.11, 0.237, 0.084, 0.14, 0.051, 0.123, cream, Fx.porcelain);
  k.oval(0.114, 0.249, 0.085, 0.071, 0.052, 0.076, 0xff9518, Fx.porcelain);
  for (const d of [-1, 1])
    k.rod([-0.108, 0.212, -0.08], [-0.274, 0.594, -0.056 + d * 0.049], 0.009, 0x8b493a, Fx.woodgrain, 6, 0.017);
}
function cone(k: Kit, i: number, r = 1) {
  k.post(0, 0, 0, 0.024 * r, 0.312 * r, 0xcb813f, Fx.deck, 12, 0.131 * r);
  k.post(0, 0.238 * r, 0, 0.129 * r, 0.093 * r, 0xe39b4c, Fx.deck, 12, 0.139 * r);
  k.oval(0, 0.396 * r, 0, 0.319 * r, 0.287 * r, 0.322 * r, [0xf57094, cream, teal][i], Fx.paint, 11, 7);
  k.oval(0.014 * r, 0.541 * r, 0, 0.239 * r, 0.211 * r, 0.237 * r, [cream, 0xff8c9a, chocolate][i], Fx.paint, 11, 7);
  k.oval(0.058 * r, 0.651 * r, 0.039 * r, 0.093 * r, 0.091 * r, 0.076 * r, red, Fx.lacquer, 8, 5);
  k.rod([0.07 * r, 0.657 * r, 0.039 * r], [0.112 * r, 0.74 * r, 0.041 * r], 0.01 * r, chocolate, Fx.paint, 5);
}
function serving(k: Kit, kind: number) {
  k.local(0.499, 0.514, 0.564, -PI - 0.079, () => person(k, kind + 981, "stand"));
  for (let j = 0; j < 2; j++) {
    const y = 1.33 + 0.677 * j;
    k.box(1.024, y, -0.96, 4.935, 0.077, 0.611, 0xbd8355, Fx.deck);
    for (let i = 0; i < 12; i++) {
      const x = (i - 5.5) * 0.396 + 1.032;
      k.post(x, y + 0.04, -0.966, 0.123, 0.286, [teal, cheddar, red, cream][(i + j * 3) % 4], Fx.porcelain, 8);
      k.post(x, y + 0.342, -0.966, 0.123, 0.049, chrome, Fx.chrome, 8);
      k.box(x, y + 0.201, -0.857, 0.166, 0.101, 0.039, cream);
    }
  }
  k.box(-0.92, 1.573, 1.451, 0.527, 0.324, 0.469, steel, Fx.panel);
  k.front(-0.92, 1.621, 1.695, 0.416, 0.108, 0x7dffcc, Fx.lamp);
  k.box(-0.92, 1.451, 1.458, 0.697, 0.083, 0.532, chrome, Fx.chrome);
  for (let i = 0; i < 3; i++) {
    const x = 1.011 + i * 0.721;
    k.local(x, 1.421, 1.467, 0, () => {
      k.post(0, 0, 0, 0.291, 0.033, cream, Fx.porcelain, 12);
      k.local(0, 0.033, 0, 0, () => {
        if (!kind) burger(k);
        else if (kind === 1) bowl(k);
        else {
          k.post(0, 0, 0, 0.092, 0.164, chrome, Fx.chrome, 9, 0.122);
          cone(k, i);
        }
      });
    });
  }
  for (const d of [-1, 1]) {
    k.post(d * 1.823 + 1.004, 2.02, 1.839, 0.031, 0.748, steel);
    k.oval(d * 1.823 + 1.004, 2.177, 1.839, 0.329, 0.553, 0.325, 0xffb851, Fx.lamp, 10, 7);
  }
}
export function foodTruck(g: Grounds, x: number, z: number, angle: number, kind: number, vapour: Vapour) {
  const { label, col, awning } = trucks[kind];
  const side = Math.abs(sin(angle)) > 0.51;
  g.solid(x, z, side ? 2.91 : 7.867, side ? 7.867 : 2.91, 3.198);
  g.lamp(x + sin(angle) * 1.875, z + cos(angle) * 1.875, 9.214, 0xffcf7a, 0.84);
  g.draw((k) =>
    k.local(x, 0, z, angle, () => {
      cab(k, col);
      tires(k, col);
      k.box(1.039, 0.952, 0, 5.581, 0.933, 2.756, col, Fx.panel);
      k.box(1.038, 1.979, -1.293, 5.583, 2.219, 0.186, cream, Fx.siding);
      k.box(1.038, 2.941, 0, 5.565, 0.263, 2.788, cream, Fx.panel);
      k.box(1.038, 3.115, 0, 5.698, 0.157, 2.909, col, Fx.lacquer);
      k.box(1.038, 1.361, 1.311, 5.227, 0.116, 1.058, 0xaa6643, Fx.deck);
      k.box(1.031, 1.288, 1.672, 5.177, 0.144, 0.166, cream);
      k.box(1.031, 0.697, 1.389, 2.573, 0.101, 0.112, cream);
      for (const d of [-1, 1]) {
        k.box(1.041 + d * 2.619, 2.061, 0, 0.348, 1.718, 2.758, cream, Fx.panel);
        k.box(1.041 + d * 2.583, 1.94, 1.393, 0.212, 1.616, 0.128, col, Fx.lacquer);
        k.box(1.041 + d * 2.578, 2.446, 2.159, 0.08, 0.097, 1.941, col, Fx.panel, 0.193);
        k.rod([1.041 + d * 2.578, 1.662, 1.447], [1.041 + d * 2.578, 2.431, 2.261], 0.037, chrome, Fx.chrome, 6);
        k.box(3.863, 1.948, d * 0.642, 0.086, 1.514, 1.162, col, Fx.panel);
        k.box(3.929, 1.998, d * 0.652, 0.071, 0.747, 0.898, steel, Fx.glass);
        k.box(3.872, 0.827, d * 1.079, 0.125, 0.302, 0.293, red, Fx.lamp);
        k.box(1.038, 3.686, d * 1.132, 3.824, 1.147, 0.219, steel);
        k.local(1.038, 3.687, d * 1.251, d > 0 ? 0 : PI, () => badge(k, 0, 0, 0, 3.624, 0.973, label));
      }
      k.box(3.799, 0.536, 0, 0.254, 0.16, 2.644, chrome, Fx.chrome);
      badge(k, 0.666, 0.991, 1.402, 1.962, 0.504, label);
      k.local(1.023, 1.977, -1.419, PI, () => badge(k, 0, 0, 0, 3.761, 1.722, label));
      for (let j = 0; j < 13; j++) {
        const c = j % 2 ? cream : awning;
        k.box(1.036 + (j - 6) * 0.442, 2.851, 2.013, 0.443, 0.101, 1.997, c, Fx.silk, 0.146);
        k.box(1.036 + (j - 6) * 0.442, 2.583, 2.989, 0.44, 0.296, 0.067, c);
      }
      k.box(1.034, 2.683, 1.918, 4.942, 0.092, 0.218, 0xffdc92, Fx.lamp);
      if (kind === 2) k.local(-2.838, 2.916, 0, 0, () => cone(k, 0, 2.921));
      else {
        k.post(3.329, 3.188, -0.337, 0.239, 0.521, chrome, Fx.chrome, 9);
        k.post(3.329, 3.694, -0.337, 0.392, 0.236, steel, Fx.panel, 12, 0.159);
      }
    }),
  );
  g.detail(x, z, 99, (k) => serving(k, kind), angle);
  const pos = (u: number, v: number): [number, number] => [
    x + u * cos(angle) + v * sin(angle),
    z - u * sin(angle) + v * cos(angle),
  ];
  if (kind === 1) {
    for (let j = 0; j < 3; j++) {
      const [u, v] = pos(1.011 + j * 0.721, 1.467);
      vapour.add(g.x + u, g.base + 1.68, g.z + v, 0.15, 7, 0.23, 0.2);
    }
  }
  if (kind !== 2) {
    const [u, v] = pos(3.329, -0.337);
    vapour.add(g.x + u, g.base + 3.944, g.z + v, 0.648, 9, 0.223, 0.223);
  }
  for (const u of [-0.859, 1.21]) {
    const [a, b] = pos(u, u < 0 ? 2.34 : 2.774);
    g.guest(a, b, angle + 0.184 * u);
  }
}

export function collegeKitchen(s: Scenery) {
  const g = new Grounds(s, 0, 0);
  const steam = new Vapour();
  g.draw((k) => {
    for (const z of [-346.66, -354.971, -362.733]) {
      k.box(591.219, 4.831, z, 3.421, 0.139, 0.16, steel);
      for (const d of [-1, 1]) {
        const x = 591.219 + d * 0.889;
        k.rod([x, 4.121, z], [x, 4.841, z], 0.032, steel);
        k.oval(x, 3.973, z, 0.419, 0.635, 0.418, d < 0 ? 0xff6e35 : 0xffd466, Fx.lamp, 9, 6);
        k.post(x, 3.648, z, 0.148, 0.097, steel);
      }
      g.lamp(591.219, z, 7.671, 0xffba6a, 0.666);
    }
    for (const [x, z, width] of [
      [591.219, -346.66, 2.658],
      [556.497, -467.12, 4.033],
    ]) {
      k.local(x, 0, z, 0, () => {
        if (width > 4) {
          for (const d of [-1, 1]) {
            k.post(d * 3.157, 0.02, 0, 0.124, 5.736, teal);
            g.solid(x + d * 3.157, z, 0.283, 0.28, 5.716);
          }
          k.box(0, 5.423, 0, 6.564, 0.231, 0.321, steel);
        }
        k.box(0, 5.474, 0, width + 0.113, 1.584, 0.221, steel);
        for (const a of [0, PI]) k.local(0, 5.474, 0, a, () => badge(k, 0, 0, 0.121, width, 1.431, "south"));
        for (const d of [-1, 1]) k.box(0, 5.474 + 0.807 * d, 0, width + 0.114, 0.063, 0.27, 0xffbc58, Fx.lamp);
      });
    }
  });
  g.draw((k) => {
    k.flat(572, 0.016, -410.721, 38.428, 31.532, 0xb67557, Fx.cobble);
    k.flat(573, 0.019, -410.62, 34.216, 27.379, 0xf1bb7e, Fx.tile);
    for (const x of [562.41, 577.22]) {
      for (const z of [-415.83, -400.02]) k.flat(x, 0.022, z, 8.721, 7.426, 0xac7651, Fx.deck);
    }
  });
  const walk = (path: number[][], width: number, lift: number) => walkway(s, path, width, Fx.tile, 0xcd9067, lift);
  walk(
    [
      [556.846, -473.47],
      [557.628, -463.22],
      [560.292, -455.698],
      [560.369, -451.27],
      [564.732, -445.23],
      [569.681, -436.843],
      [569.701, -423.241],
    ],
    2.461,
    0.026,
  );
  walk(
    [
      [569.701, -423.241],
      [569.815, -410.576],
      [569.73, -404.944],
      [569.361, -396.63],
      [576.876, -388.14],
      [580.66, -376.18],
      [588.23, -371.029],
      [591.219, -367.979],
    ],
    4.131,
    0.031,
  );
  walk(
    [
      [591.219, -367.979],
      [591.219, -344.838],
    ],
    1.956,
    0.034,
  );
  walk(
    [
      [542.143, -430.762],
      [541.581, -418.722],
      [543.795, -409.272],
      [543.799, -392.76],
      [543.814, -381.163],
      [540.671, -374.847],
      [539.103, -345.433],
    ],
    3.79,
    0.037,
  );
  walk(
    [
      [543.795, -409.272],
      [554.321, -408.226],
      [569.677, -407.774],
      [582.748, -408.126],
      [595, -408.898],
    ],
    4.86,
    0.041,
  );
  s.flush(365);
  foodTruck(g, 557.684, -422.784, PI * 0.5, 0, steam);
  foodTruck(g, 580.528, -423.214, 0, 1, steam);
  foodTruck(g, 583.994, -394.429, PI, 2, steam);
  for (const x of [562.41, 577.22]) {
    for (const z of [-415.83, -400.02]) {
      for (const d of [-1, 1]) {
        const tint = x > 570 ? teal : 0xff7142;
        table(g, x + 1.984 * d, z, d < 0 ? tint : mustard, 0, d > 0);
        if (d < 0 || z > -409) g.sitter(x + 1.984 * d - 0.951, z, PI * 0.5, 0.517);
      }
    }
  }
  const corners = [
    { x: 554.27, z: -412.371 },
    { x: 562.713, z: -426.931 },
    { x: 589.101, z: -422.984 },
    { x: 590.82, z: -398.764 },
    { x: 575.966, z: -395.064 },
    { x: 554.41, z: -396.513 },
  ];
  for (let j = 0; j < corners.length; j++) {
    const a = corners[j],
      b = corners[(j + 1) % corners.length];
    g.draw((k) => {
      k.post(a.x, 0, a.z, 0.114, 6.981, steel, Fx.paint, 7, 0.083);
      k.post(a.x, 0.091, a.z, 0.237, 0.749, red, Fx.panel, 8, 0.172);
      k.oval(a.x, 7.128, a.z, 0.49, 0.628, 0.486, cream, Fx.lamp, 8, 5);
      strings(k, a, b, 6.924, j === 1 ? 1.119 : 1.616, j % 2 ? salmon : teal, j % 2 === 0);
    });
    g.solid(a.x, a.z, 0.317, 0.317, 6.972);
    g.lamp(a.x, a.z, 13.194, 0xffb359, 0.678);
  }
  g.draw((k) => {
    strings(k, corners[1], corners[4], 6.923, 1.543, 0xff9855);
    strings(k, corners[2], corners[5], 6.932, 1.84, 0xffefbd, true);
    strings(k, corners[0], corners[3], 6.922, 1.965, 0xff6246);
  });
  for (const [x, z] of [
    [549.24, -403.328],
    [549.88, -394.811],
    [557.127, -392.048],
    [566.677, -391.374],
    [573.967, -428.217],
    [584.773, -383.12],
    [594.88, -392.313],
    [594.09, -416.581],
    [592.339, -403.482],
    [563.466, -434.362],
    [572.017, -447.217],
    [588.12, -388.06],
    [561.08, -427.964],
  ])
    g.tree(x, z, 7.231 + 0.677 * sin(z), z < -411 ? 2 : 4);
  for (const [x, z] of [
    [548, -413],
    [564.113, -421.31],
    [585.114, -416.37],
    [562.234, -444.134],
    [577.2, -373.84],
    [547.543, -388.873],
  ])
    g.post(x, z, steel);
  g.planter(553.724, -401.59, 1.623, 5.671, 0xbe8369, true);
  g.planter(588.523, -416.499, 1.528, 6.724, 0xbe8369, true);
  g.planter(565.634, -430.461, 1.434, 7.345, 0xbe8369, true);
  g.planter(554.511, -390.457, 8.371, 1.443, 0xbe8369, true);
  g.seat(586.793, -416.657, -PI * 0.5);
  g.sitter(586.793, -416.657, -PI * 0.5);
  g.seat(555.334, -401.633, PI * 0.5);
  g.seat(553.223, -392.328, PI);
  g.sitter(553.223, -392.328, PI);
  g.finish(437);
  steam.finish(s);
}
