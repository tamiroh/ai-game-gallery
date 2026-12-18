import { crabShack } from "./crab-shack";
import { strings, table } from "./quayside";
import { parkPier } from "./park-pier";
import { pierPost } from "./pier-post";
import { Grounds } from "./grounds";
import { Fx, type Kit, type V } from "./kit";
import { rack } from "./midtown";
import { lawn, walkway } from "./landscape";
import { raisedLetters } from "./raised-letters";
import { cream, iron, palm, type Scenery } from "./scenery";

const { PI, sin } = Math;
const red = 0xd83627,
  blue = 0x153674,
  ochre = 0xf19d3d,
  gold = 0xffb23d,
  green = 0x18575d,
  sea = 0x118a97,
  warm = 0xffd890;
const walk = 561.943;

function paths(s: Scenery) {
  const route = (points: number[][], w: number, fx: Fx, c: number, h: number) => walkway(s, points, w, fx, c, h);
  route(
    [
      [576.891, 141.812],
      [576.804, 144.658],
      [571.652, 150.834],
      [571.604, 159.481],
      [571.683, 168.177],
      [574.674, 176.482],
      [574.517, 182.941],
    ],
    3.061,
    Fx.cobble,
    0xcd895c,
    0.049,
  );
  route(
    [
      [walk, 144.141],
      [576.882, 144.197],
      [583.913, 144.174],
    ],
    3.246,
    Fx.tile,
    0xd4a172,
    0.062,
  );
  route(
    [
      [walk, 159.481],
      [566.184, 159.481],
      [571.694, 159.481],
    ],
    2.835,
    Fx.tile,
    0xd4a172,
    0.058,
  );
  route(
    [
      [walk, 174.533],
      [573.814, 174.532],
      [583.913, 174.571],
    ],
    3.419,
    Fx.tile,
    0xd4a172,
    0.056,
  );
  route(
    [
      [walk, 46.186],
      [walk, 63],
      [walk, 89],
      [walk, 123],
      [walk, 157],
      [walk, 181],
      [561.7, 192],
      [558.671, 203.129],
      [558.523, 215.771],
      [558.633, 227.688],
      [560.078, 230.717],
    ],
    3.817,
    Fx.deck,
    0xbb8054,
    0.042,
  );
  route(
    [
      [556.462, 89],
      [573.789, 89],
      [597.952, 89],
      [614.089, 89],
    ],
    5.344,
    Fx.cobble,
    0xca976e,
    0.057,
  );
  route(
    [
      [597.913, 45.826],
      [597.913, 61.674],
      [597.913, 76.689],
      [597.913, 89],
      [597.913, 100.659],
      [600.745, 109.663],
    ],
    3.492,
    Fx.tile,
    0xc99871,
    0.044,
  );
  route(
    [
      [561.934, 51.977],
      [581.453, 51.977],
      [597.913, 51.553],
      [608.973, 49.243],
      [637.132, 49.576],
    ],
    3.617,
    Fx.cobble,
    0xca906b,
    0.049,
  );
  route(
    [
      [614.083, 72.184],
      [614.083, 77.889],
      [614.083, 92.286],
      [613.817, 99.349],
      [608.663, 103.582],
      [597.814, 102.966],
      [578.435, 103.221],
      [walk, 105.811],
    ],
    3.341,
    Fx.tile,
    0xd6ab83,
    0.061,
  );
  route(
    [
      [556.447, 124],
      [566, 124],
      [583.729, 124],
    ],
    4.666,
    Fx.cobble,
    0xcb926d,
    0.052,
  );
  route(
    [
      [579.456, 88.974],
      [579.577, 103.294],
      [578.461, 112.969],
      [571.852, 123.914],
    ],
    3.839,
    Fx.tile,
    0xd6a477,
    0.054,
  );
  route(
    [
      [walk, 183],
      [574.181, 182.936],
      [583.846, 183.181],
    ],
    3.977,
    Fx.tile,
    0xd09c72,
    0.059,
  );
}
function lamp(g: Grounds, x: number, z: number, h = 5.642) {
  g.solid(x, z, 0.413, 0.417, h);
  g.draw((k) => {
    k.post(x, 0.015, z, 0.217, h, green, Fx.paint, 10, 0.092);
    k.post(x, 0.026, z, 0.42, 0.179, iron, Fx.chrome, 9, 0.363);
    k.post(x, 0.127, z, 0.311, 0.671, blue, Fx.paint, 10, 0.24);
    for (const y of [0.277, 0.704]) k.post(x, y, z, 0.32, 0.087, gold, Fx.chrome, 9);
    k.post(x, h - 0.564, z, 0.126, 0.334, green, Fx.panel, 9, 0.368);
    k.post(x, h - 0.227, z, 0.379, 0.088, ochre, Fx.chrome, 12);
    k.oval(x, h + 0.161, z, 0.728, 0.784, 0.714, warm, Fx.lamp, 10, 6);
    k.post(x, h + 0.413, z, 0.437, 0.28, green, Fx.panel, 11, 0.107);
    k.post(x, h + 0.673, z, 0.083, 0.143, gold, Fx.chrome, 8, 0.041);
  });
  g.lamp(x, z, 11.36, 0xffbf68, 0.652);
}
function palms(g: Grounds, x: number, z: number, i: number) {
  g.draw((k) => {
    k.post(x, 0.026, z, 1.017, 0.238, 0xe5c18d, Fx.stone, 16);
    k.post(x, 0.245, z, 0.856, 0.053, green, Fx.grass, 16);
    palm(k, x, z, 7.25 + 1.62 * sin(i * 1.246), i * 7741 + 47);
  });
  g.solid(x, z, 1.324, 1.331, 6.118);
}
function signal(k: Kit, x: number, y: number, z: number, i: number) {
  const flags = [
    [red, cream],
    [cream, blue],
    [gold, red],
    [blue, cream],
    [red, gold],
    [gold, blue],
    [cream, red],
    [blue, gold],
    [cream, sea],
    [blue, red],
  ];
  const id = i % flags.length,
    [primary, accent] = flags[id];
  const color = (u: number, v: number) => {
    const a = Math.abs(u - 0.5),
      b = Math.abs(v - 0.5);
    const mark = [
      a < 0.111 || b < 0.121,
      b < 0.169,
      u < v,
      a + b < 0.347,
      b < 0.085,
      u < 0.5 === v < 0.5,
      a * a + b * b < 0.094,
      v > 0.617 || v < 0.291,
      Math.abs(a - b) < 0.091,
      u < 0.48,
    ][id];
    return mark ? accent : primary;
  };
  const size = 1.25 + (i % 3) * 0.166;
  k.rod([x, y + 0.543, z], [x, y - 0.696, z], 0.021, cream, Fx.wicker, 5);
  k.sheet(
    12,
    9,
    (u, v) => [x + size * u, y + v * 1.037 - 0.552 - u * 0.122, z + 0.123 * u * sin(u * 7 + v * 2.317)],
    color,
    Fx.flag,
    2,
  );
}
function bunting(k: Kit, a: number, b: number, z: number, i: number) {
  const steps = 27;
  const pos = (t: number): V => [a + t * (b - a), 7.841 - 6.105 * t * (1 - t), z];
  for (let j = 0; j < steps; j++) k.rod(pos(j / steps), pos((j + 1) / steps), 0.026, iron, Fx.paint, 5, 0.026, false);
  for (let j = 0; j < 8; j++) {
    const [x, y] = pos((j + 0.15) / 8);
    signal(k, x, y - 0.543, z, i + j);
    k.post(x, y - 0.04, z, 0.083, 0.137, green, Fx.paint, 7);
    k.oval(x, y - 0.117, z, 0.226, 0.252, 0.227, warm, Fx.lamp, 8, 4);
  }
}
function mast(g: Grounds, x: number, z: number, h: number) {
  g.solid(x, z, 0.39, 0.39, h);
  g.draw((k) => {
    k.post(x, 0.029, z, 0.157, h, cream, Fx.paint, 11, 0.081);
    k.post(x, 0.025, z, 0.403, 0.266, green, Fx.paint, 10, 0.281);
    k.post(x, 0.191, z, 0.252, 1.121, blue, Fx.panel, 10, 0.173);
    for (const h of [0.34, 1.16]) k.post(x, h, z, 0.263, 0.094, ochre, Fx.chrome, 10);
    k.post(x, h - 0.222, z, 0.117, 0.232, gold, Fx.chrome, 10);
    k.oval(x, h + 0.091, z, 0.341, 0.361, 0.341, warm, Fx.lamp, 9, 5);
    k.post(x, 5.654, z, 0.181, 0.353, green, Fx.paint, 9);
    k.oval(x, 4.478, z, 0.571, 0.851, 0.571, warm, Fx.lamp, 10, 6);
    for (const u of [4.099, 4.791]) k.post(x, u, z, 0.283, 0.122, green, Fx.paint, 9);
  });
  g.lamp(x, z, 11.677, 0xffc681, 0.613);
}
function welcome(g: Grounds) {
  const a = 568.472,
    b = 587.311,
    c = 606.15;
  for (const d of [-1, 1]) {
    const z = 89 + 4.517 * d;
    mast(g, a, z, 9.141);
    mast(g, b, z, 8.883);
    mast(g, c, z, 10.631);
    g.draw((k) => {
      bunting(k, a, b, z, d < 0 ? 0 : 4);
      bunting(k, b, c, z, d > 0 ? 8 : 5);
      k.rod([c, 9.912, z], [c, 6.234, 89], 0.034, green, Fx.paint, 6);
      k.rod([c, 6.054, z], [c, 5.298, z - d * 1.037], 0.092, green, Fx.chrome, 6);
      signal(k, c, 9.625, z, d > 0 ? 2 : 0);
      signal(k, a, 8.362, z, d < 0 ? 7 : 6);
      k.post(c, 6.641, z, 0.279, 0.201, gold, Fx.chrome, 8);
    });
  }
  g.draw((k) =>
    k.local(c, 0, 89, PI * 0.5, () => {
      k.box(0, 6.241, 0, 9.28, 0.22, 0.462, green);
      k.box(0, 5.899, 0, 8.966, 1.268, 0.343, blue, Fx.panel);
      for (const d of [-1, 1]) {
        k.box(0, 5.891 + 0.604 * d, 0, 9.06, 0.073, 0.472, gold, Fx.chrome);
        k.local(0, 5.872, d * 0.229, d === 1 ? 0 : PI, () =>
          raisedLetters(k, "LUMINA QUAY", 0, 0, 0, 0.646, warm, 1.104, Fx.lamp),
        );
      }
    }),
  );
}
function anchor(k: Kit) {
  const brass = 0xe4a744;
  k.box(0, 0.263, 0, 5.478, 0.488, 2.837, 0x97543e, Fx.brick);
  k.box(0, 0.512, 0, 5.716, 0.179, 3.012, 0xd29465, Fx.stone);
  k.box(0, 1.217, 0, 3.366, 1.297, 1.983, green, Fx.marble);
  k.box(0, 1.823, 0, 3.613, 0.13, 2.146, brass, Fx.chrome);
  for (const d of [-1, 1])
    k.local(0, 1.201, d * 1.023, d > 0 ? 0 : PI, () => {
      k.box(0, 0, 0, 2.881, 0.763, 0.12, blue, Fx.panel);
      raisedLetters(k, "LUMINA", 0, 0.047, 0.103, 0.316, gold, 1.256);
      k.box(0, -0.227, 0.077, 2.711, 0.033, 0.027, cream);
      for (const e of [-1, 1]) k.box(0.089 + e * 2.31, -0.571, 0.218, 0.281, 0.141, 0.273, warm, Fx.lamp);
    });
  k.rod([0.067, 1.847, 0], [-0.379, 6.626, 0], 0.27, green, Fx.bronze, 11, 0.159);
  k.ring(-0.429, 6.957, 0, 0.471, 0.144, brass, Fx.bronze, 24);
  k.rod([-1.843, 5.832, 0], [1.432, 6.172, 0], 0.149, green, Fx.bronze, 12);
  for (const d of [-1, 1]) {
    k.oval(d * 1.657 - 0.21, 6.019 + 0.169 * d, 0, 0.539, 0.482, 0.47, brass, Fx.chrome, 12, 8);
    const pt = (u: number): V => [0.09 + d * 2.193 * sin(u * 1.413), 2.067 + 1.765 * u ** 1.931 + 0.261 * u * d, 0];
    for (let i = 0; i < 13; i++)
      k.rod(pt(i / 13), pt((i + 1) / 13), 0.248 - i * 0.006, green, Fx.bronze, 10, 0.242 - i * 0.006, false);
    const [x, y, z] = pt(1);
    k.rod([x - 0.087 * d, y - 0.158, z], [x + d * 0.316, y + 0.614, z], 0.491, brass, Fx.bronze, 5, 0.041);
    k.oval(x - 0.11 * d, y - 0.084, 0, 0.557, 0.417, 0.541, green, Fx.bronze, 9, 5);
  }
  for (let j = 0; j < 18; j++) {
    const q = j / 17,
      x = -0.456 - 0.664 * sin(q * PI * 1.257),
      y = 6.907 - 5.039 * q,
      z = 0.277 + 0.071 * sin(q * PI);
    k.local(x, y, z, j % 2 === 0 ? 0 : PI / 2, () => k.ring(0, 0, 0, 0.179, 0.043, iron, Fx.chrome, 11));
  }
}
function lawns(g: Grounds) {
  for (const [x, z, w, d] of [
    [570.973, 98.416, 11.93, 6.328],
    [587.873, 97.817, 11.242, 5.769],
    [606.277, 97.624, 9.179, 5.627],
    [570.321, 114.696, 10.672, 9.511],
    [582.19, 116.108, 3.271, 6.773],
    [567.871, 134.074, 4.022, 8.325],
  ]) {
    lawn(g.s, x - w * 0.5, z - d * 0.5, x + w * 0.5, z + d * 0.5, 0x8baa51);
    g.draw((k) => {
      for (const s of [-1, 1]) {
        k.flat(x + w * 0.5 * s, 0.037, z, 0.266, d + 0.273, 0xdcbe86, Fx.stone);
        k.flat(x, 0.038, z + s * d * 0.5, w, 0.271, 0xdcbe86, Fx.stone);
      }
    });
  }
  g.s.flush(423);
  for (const [x, z, i] of [
    [570.374, 99.465, 4],
    [584.773, 96.842, 1],
    [593.021, 98.077, 0],
    [610.19, 96.953, 0],
    [604.21, 108.879, 2],
    [581.838, 115.183, 1],
    [567.396, 137.022, 1],
    [568.239, 130.384, 3],
  ]) {
    g.tree(x, z, 6.041 + 1.547 * sin(z), i);
  }
  for (const [x, z, i] of [
    [574.693, 98.271, 48],
    [567.272, 111.54, 54],
    [566.9, 117.695, 55],
    [583.773, 107.289, 61],
    [608.171, 76.917, 39],
  ])
    palms(g, x, z, i);
  for (const [x, z, w, d] of [
    [566.164, 98.119, 1.142, 5.446],
    [570.171, 95.864, 5.831, 1.093],
    [588.131, 99.181, 5.558, 1.236],
    [605.591, 95.772, 4.971, 1.216],
    [602.592, 99.608, 1.49, 1.682],
    [567.111, 114.48, 1.293, 2.93],
    [582.191, 118.33, 2.793, 1.251],
    [568.394, 133.764, 1.849, 3.184],
  ])
    g.planter(x, z, w, d, 0xb06949, true);
  for (const [x, z, a] of [
    [565.053, 98.617, -PI * 0.5],
    [570.167, 94.797, PI],
    [588.073, 100.249, 0],
    [581.737, 111.213, -PI * 0.5],
    [606.401, 94.622, PI],
    [596.583, 110.11, PI],
    [558.318, 99.371, -PI * 0.5],
    [558.366, 112.993, -PI * 0.5],
    [558.378, 131.452, -PI * 0.5],
  ]) {
    g.seat(x, z, a);
    if (x > 568 || z > 109) g.sitter(x, z, a);
  }
  for (const [x, z] of [
    [558.108, 103.013],
    [558.252, 116.206],
    [558.311, 135.124],
    [581.278, 127.717],
    [589.171, 107.833],
    [602.157, 97.987],
    [604.285, 82.161],
    [565.376, 109.683],
    [566.081, 119.567],
  ])
    lamp(g, x, z, 4.632);
  g.draw((k) => k.local(571.647, 0.034, 114.668, PI / 2, () => anchor(k)));
  g.solid(571.647, 114.668, 3.019, 5.691, 6.709);
  g.lamp(571.647, 114.668, 8.876, 0xffbc62, 0.732);
  g.guest(574.447, 113.191, 2.113);
  g.guest(569.891, 101.439, -1.594);
  g.solid(593.732, 107.946, 5.963, 2.412, 3.485);
  g.detail(593.732, 107.946, 126, (k) => rack(k, 5), PI);
  g.lamp(593.732, 107.366, 7.319, 0xffcb8a, 0.387);
}
function terrace(g: Grounds) {
  const x = 567.13,
    z = 159.481;
  for (const d of [-1, 1]) {
    g.draw((k) => {
      k.flat(x, 0.036, z + d * 5.186, 5.347, 7.12, 0xda995b, Fx.deck);
      k.flat(x, 0.04, z + d * 5.186, 5.041, 6.844, 0xb47957, Fx.deck);
    });
    for (let j = 0; j < 2; j++) {
      const p = z + (3.101 + 4.032 * j) * d;
      table(g, x, p, j ? red : sea);
      g.sitter(x + 0.974 * d, p, (-d * PI) / 2, 0.551);
      if (j === 1 || d < 0) g.sitter(x - 0.976 * d, p, (d * PI) / 2, 0.549);
    }
    const a = z + d * 9.804;
    lamp(g, x - 2.126, a, 4.996);
    lamp(g, x + 2.129, a, 4.996);
    g.planter(x, a, 3.109, 1.099, 0xb15b42, true);
    g.draw((k) => {
      strings(k, { x: x - 2.126, z: a }, { x: x + 2.129, z: a }, 4.562, 0.418, 0xff7951);
      if (d < 0) strings(k, { x: x - 2.126, z: z - 9.804 }, { x: x - 2.126, z: z + 9.804 }, 4.964, 0.733, 0xff8662);
    });
  }
  for (const [u, v] of [
    [558.654, 142.937],
    [558.481, 151.893],
    [558.319, 164.543],
    [558.331, 173.721],
    [558.479, 190.417],
  ]) {
    g.seat(u, v, -PI / 2);
    if (v > 147 && v < 172) g.sitter(u, v - 0.132, -PI / 2);
  }
  for (const [u, v] of [
    [558.397, 155.068],
    [558.343, 168.391],
    [558.204, 194.079],
    [581.822, 170.967],
    [577.871, 179.469],
    [581.543, 151.668],
    [578.912, 147.464],
  ])
    lamp(g, u, v, 4.382);
  for (const [u, v] of [
    [567.018, 147.651],
    [571.287, 178.014],
    [577.485, 150.238],
    [577.532, 168.771],
    [566.971, 178.517],
  ])
    palms(g, u, v, u + v);
  for (const [u, v, w, d] of [
    [567.001, 140.667, 3.648, 1.141],
    [579.142, 151.845, 4.12, 1.026],
    [579.268, 167.293, 4.613, 1.104],
    [579.533, 171.241, 3.128, 1.187],
    [567.049, 171.414, 4.89, 1.076],
    [569.101, 179.526, 5.721, 1.143],
    [558.409, 159.672, 1.288, 5.281],
  ])
    g.planter(u, v, w, d, 0xa95f3a, true);
  g.seat(579.134, 172.263);
  g.sitter(579.537, 172.263);
  g.tree(580.921, 148.639, 6.572, 4);
  g.tree(580.435, 178.652, 7.589, 0);
}
function nearPond(g: Grounds) {
  for (const x of [568.239, 575.701, 586.936, 593.879]) g.tree(x, 55.113, 6.763 + 1.217 * sin(x), x > 586 ? 2 : 1);
  for (const x of [572.098, 590.359]) {
    g.seat(x, 55.918);
    g.sitter(x - 0.187, 55.918);
    g.planter(x, 54.988, 4.341, 1.031, 0x99523b, true);
  }
  for (const x of [567.172, 578.034, 587.279, 594.384, 607.831])
    g.tree(x, x > 601 ? 46.172 : 47.648, 6.187 + 0.933 * sin(x), x > 590 ? 1 : 0);
  for (const [x, z, a] of [
    [577.342, 83.372, PI],
    [585.716, 83.392, PI],
    [566.659, 56.568, PI * 0.5],
    [567.183, 79.611, 0.814 * PI],
    [592.879, 82.929, -PI * 0.69],
    [602.988, 75.98, -PI * 0.5],
  ]) {
    g.seat(x, z, a);
    if (x > 581 || z < 81) g.sitter(x, z, a);
  }
  for (const [x, z, i] of [
    [567.455, 60.397, 17],
    [566.733, 71.41, 19],
    [566.882, 76.712, 24],
    [571.319, 82.97, 27],
    [590.53, 82.61, 29],
    [601.942, 80.874, 34],
    [610.643, 81.922, 31],
  ])
    palms(g, x, z, i);
  for (const [x, z, w, d] of [
    [576.225, 84.436, 4.771, 1.073],
    [586.251, 84.427, 4.911, 1.067],
    [594.164, 58.729, 1.946, 1.081],
    [566.128, 65.704, 1.276, 4.127],
    [609.14, 52.132, 4.533, 1.164],
    [607.036, 73.272, 5.229, 1.277],
  ])
    g.planter(x, z, w, d, 0xa36446, true);
  for (const [x, z] of [
    [558.112, 55.227],
    [558.427, 72.206],
    [594.215, 78.763],
    [592.934, 57.204],
    [600.932, 59.193],
    [610.631, 73.228],
  ])
    lamp(g, x, z);
}
export function luminaQuay(s: Scenery) {
  const g = new Grounds(s, 0, 0);
  paths(s);
  nearPond(g);
  welcome(g);
  lawns(g);
  terrace(g);
  parkPier(g);
  const cards = pierPost(g);
  const pincers = crabShack(g);
  g.finish(513);
  return (t: number) => {
    cards(t);
    pincers(t);
  };
}
