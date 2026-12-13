import * as T from "three";
import { type Kit, Fx, type V } from "./kit";
import { Grounds } from "./grounds";
import { badge } from "./signs";
import { brassRoom } from "./bluehour";
import { cream, iron } from "./scenery";
import { floorSlab } from "./skyscrapers";
import { fanlight } from "./arcades";
import { notice, drainPipe, pot } from "./architecture";
import { person } from "./citizens";
import { TAU } from "./map";

const wine = 0x8c1c38,
  tangerine = 0xff6744,
  plum = 0x34203c,
  gold = 0xeeb353;
const lemon = 0xffd568,
  honey = 0xffb952,
  mint = 0x3aeddf,
  indigo = 0x243457,
  patina = 0x226573;
const wall = 0xb25e43,
  highlight = 0xe09867;
export function brassLogo(k: Kit, size: number, c = lemon) {
  type Coord = [number, number];
  function stroke(coords: Coord[], radius = 0.034, rounded = false) {
    const points = coords.map(([x, y]) => new T.Vector3(size * x, size * y, 0));
    if (rounded) {
      const path = new T.CatmullRomCurve3(points);
      k.tube(path, () => size * radius, c, Fx.neon, 32, 8);
    } else {
      for (let j = 1; j < coords.length; j++) {
        const a = points[j - 1],
          b = points[j];
        k.rod([a.x, a.y, 0], [b.x, b.y, 0], radius * size, c, Fx.neon, 8);
      }
    }
    for (const a of points)
      k.oval(a.x, a.y, 0, size * radius * 2.07, size * radius * 2.07, size * radius * 2.07, c, Fx.neon, 7, 4);
  }
  stroke([
    [-2.061, -0.518],
    [-2.061, 0.52],
  ]);
  stroke(
    [
      [-2.061, 0.52],
      [-1.638, 0.52],
      [-1.493, 0.452],
      [-1.452, 0.271],
      [-1.491, 0.143],
      [-1.719, 0.051],
      [-1.493, -0.029],
      [-1.394, -0.21],
      [-1.463, -0.427],
      [-1.644, -0.509],
      [-2.057, -0.509],
    ],
    0.035,
    true,
  );
  stroke(
    [
      [-1.907, 0.047],
      [-1.697, 0.05],
    ],
    0.031,
  );
  stroke([
    [-1.171, -0.518],
    [-1.171, 0.52],
  ]);
  stroke(
    [
      [-1.171, 0.52],
      [-0.77, 0.52],
      [-0.604, 0.464],
      [-0.529, 0.244],
      [-0.612, 0.039],
      [-0.937, -0.056],
    ],
    0.036,
    true,
  );
  stroke(
    [
      [-0.945, -0.056],
      [-0.573, -0.515],
    ],
    0.039,
  );
  stroke(
    [
      [-0.394, -0.513],
      [0.02, 0.548],
      [0.411, -0.513],
    ],
    0.036,
  );
  stroke(
    [
      [-0.274, -0.193],
      [0.28, -0.193],
    ],
    0.027,
  );
  for (const x of [0.591, 1.438]) {
    const shape: Coord[] = [
      [0.551, 0.394],
      [0.448, 0.491],
      [0.251, 0.521],
      [0.063, 0.451],
      [0.016, 0.269],
      [0.074, 0.141],
      [0.49, -0.056],
      [0.567, -0.172],
      [0.552, -0.372],
      [0.408, -0.493],
      [0.19, -0.513],
      [0.039, -0.436],
      [-0.016, -0.332],
    ];
    stroke(
      shape.map(([u, v]) => [x + u, v]),
      0.039,
      true,
    );
  }
  for (const side of [-1, 1]) {
    for (let i = -1; i <= 1; i++) {
      stroke(
        [
          [2.304 * side, i * 0.156],
          [(3.481 - Math.abs(i) * 0.393) * side, i * 0.156],
        ],
        0.027,
      );
    }
    stroke(
      [
        [2.257 * side, -0.236],
        [2.364 * side, 0],
        [2.257 * side, 0.241],
      ],
      0.019,
    );
  }
}
function marquee(k: Kit) {
  const slab = (y: number, w: number, h: number, c: number, fx = Fx.panel, lip = 0.162) => {
    floorSlab(k, { y, w, d: 5.76, radius: 1.774, z: 2.493 }, h, c, 11, fx, lip);
  };
  slab(4.03, 20.77, 0.247, plum);
  slab(4.291, 20.531, 0.093, mint, Fx.neon);
  slab(4.39, 20.496, 0.294, patina);
  slab(4.693, 20.445, 1.661, plum);
  slab(6.377, 20.518, 0.117, tangerine, Fx.neon);
  slab(6.513, 21.269, 0.23, indigo);
  slab(6.756, 21.571, 0.087, honey, Fx.neon);
  for (const side of [-1, 1]) {
    k.box(side * 7.101, 5.531, 5.552, 3.157, 1.536, 0.119, gold, Fx.chrome);
    badge(k, side * 7.101, 5.531, 5.631, 2.98, 1.391, side === 1 ? "jazz" : "piano");
    k.local(side * 10.517, 5.531, 2.114, side * Math.PI * 0.5, () => badge(k, 0, 0, 0.028, 3.172, 1.181, "brass"));
  }
  k.local(0, 5.527, 5.608, 0, () => brassLogo(k, 1.401));
  for (let i = -27; i <= 27; i++) {
    k.oval(i * 0.341, 4.498, 5.581, 0.111, 0.119, 0.1, lemon, Fx.neon, 6, 4);
    if (i % 3 === 0) k.oval(i * 0.332, 4.035, 4.891, 0.251, 0.081, 0.268, lemon, Fx.neon, 6, 4);
  }
}

function facade(k: Kit) {
  const size = 23.114;
  k.box(0, 6.386, 0, 46.233, 12.776, 38.09, wall, Fx.brick);
  for (const z of [18.831, -18.831]) {
    const angle = z > 0 ? 0 : Math.PI;
    k.local(0, 0, z, angle, () => {
      for (const side of [-1, 1]) {
        for (let i = 0; i < 3; i++) {
          const x = (12.362 + i * 4.211) * side;
          k.box(x, 6.443, 0.327, 4.029, 12.869, 0.432, highlight, Fx.brick);
          fanlight(k, x, 4.862, 0.561, 3.349, 6.245, indigo, cream, 0x84b0bb, i === 1);
          k.box(x, 2.21, 0.633, 3.051, 3.766, 0.298, indigo);
          k.box(x, 2.21, 0.814, 2.727, 3.359, 0.097, gold, Fx.chrome);
          badge(k, x, 2.259, 0.901, 2.44, 3.058, i === 0 ? "piano" : i === 1 ? "brass" : "jazz");
          k.box(x, 4.512, 0.543, 4.213, 0.191, 1.091, cream);
          k.box(x, 4.38, 1.061, 4.219, 0.088, 0.093, honey, Fx.lamp);
        }
        for (let i = 0; i < 4; i++) {
          const x = side * (10.36 + i * 4.211);
          k.box(x, 6.774, 0.321, 0.419, 13.452, 0.808, plum);
          k.box(x, 6.817, 0.773, 0.146, 12.894, 0.111, gold, Fx.chrome);
        }
      }
      k.box(0, 4.203, 0.271, 20.271, 8.851, 0.274, indigo, Fx.panel);
      k.box(0, 0.092, 2.511, 8.442, 0.118, 4.193, wine);
      for (let i = -3; i <= 3; i++) {
        const x = i * 2.697;
        k.box(x, 2.039, 0.493, 2.588, 3.937, 0.135, i === 0 ? 0x598f9e : 0x3b455d, Fx.glass);
        k.box(x, 3.548, 0.619, 2.426, 0.676, 0.221, lemon, Fx.lamp);
        k.box(x, 0.514, 0.631, 2.416, 0.962, 0.11, plum);
        k.box(x, 0.932, 0.725, 2.489, 0.052, 0.091, gold, Fx.chrome);
        for (const d of [-1, 1]) k.box(x + 1.281 * d, 2, 0.739, 0.131, 4, 0.196, gold, Fx.chrome);
      }
    });
  }
  for (const side of [-1, 1]) {
    k.local(size * side, 0, 0, side * Math.PI * 0.5, () => {
      k.front(0, 7.534, 0.038, 36.418, 8.915, 0xc8a8b4, Fx.window + 22, 9, 2);
      for (let i = -4; i <= 4; i++) {
        k.box(i * 4.479, 6.463, 0.196, 0.638, 12.813, 0.638, highlight, Fx.brick);
        k.box(i * 4.479, 6.38, 0.582, 0.124, 12.871, 0.138, honey, Fx.lamp);
      }
    });
  }
  for (const level of [11.966, 12.674]) k.box(0, level, 0, 47.146, 0.247, 39.881, cream2, Fx.stone);
  k.box(0, 13.067, 0, 47.061, 0.491, 39.794, plum, Fx.panel);
  k.box(0, 13.323, 0, 47.399, 0.144, 40.162, honey, Fx.lamp);
  for (let i = 0; i < 4; i++) {
    const w = 31.68 - 5.91 * i,
      d = 33.874 - 4.491 * i,
      h = 13.497 + i * 2.955;
    k.box(0, h + 1.415, 0, w, 3.078, d, i === 2 ? wall : highlight, Fx.brick);
    k.box(0, h + 2.718, 0, w + 0.481, 0.532, d + 0.533, indigo, Fx.panel);
    k.box(0, h + 2.929, 0, w + 0.511, 0.09, d + 0.616, i % 2 ? mint : lemon, Fx.lamp);
  }
  for (const phi of [0, Math.PI]) {
    k.local(0, 0, 0, phi, () => {
      for (let j = -3; j <= 3; j++) {
        const x = j * 2.838,
          h = 28.812 - Math.abs(j) * 2.947;
        k.box(x, h / 2 + 3.559, 18.326, 2.821, h - 6.821, 3.315, j % 2 ? wine : plum, Fx.panel);
        for (const d of [-1, 1]) {
          k.box(x + d * 1.309, (h + 5.281) * 0.5, 20.104, 0.273, h - 5.291, 0.353, gold, Fx.chrome);
          k.box(x + d * 1.176, (h + 6.826) * 0.5, 20.271, 0.136, h - 6.922, 0.067, j % 2 ? mint : honey, Fx.neon);
        }
        k.box(x, h, 18.491, 3.021, 0.336, 3.731, cream, Fx.stone);
        k.box(x, h - 0.292, 18.513, 2.867, 0.178, 3.76, tangerine, Fx.neon);
      }
      k.box(0, 13.048, 20.535, 16.322, 6.683, 0.907, plum, Fx.panel);
      for (const sign of [-1, 1]) {
        k.box(0, 13.048 + sign * 3.31, 20.994, 16.581, 0.184, 0.187, gold, Fx.chrome);
        k.box(0, 13.048 + sign * 2.984, 21.018, 15.981, 0.086, 0.084, mint, Fx.neon);
      }
      badge(k, 0, 13.061, 21.042, 14.872, 5.518, "brass");
      k.ring(0, 20.254, 20.533, 2.16, 0.111, honey, Fx.neon, 36);
      k.rod([0, 20.254, 20.421], [0, 20.254, 20.594], 1.931, indigo, Fx.panel, 32);
      for (const s of [-1, 1]) {
        const x = s * 0.714;
        k.oval(x - 0.187, 19.691 + s * 0.144, 20.657, 0.954, 0.631, 0.13, honey, Fx.neon, 13, 7, 0, 0, 0.42);
        k.box(x + 0.16, 20.613 + s * 0.164, 20.67, 0.161, 1.862, 0.13, honey, Fx.neon);
      }
      k.box(0.141, 21.432, 20.667, 1.648, 0.382, 0.123, honey, Fx.neon, 0, 0, 0.223);
      for (let i = 0; i < 3; i++)
        k.box(0, 7.139 + 0.544 * i, 20.132, 19.486, 0.141, 0.289, i === 1 ? lemon : tangerine, Fx.neon);
    });
  }
  k.post(0, 25.389, 0, 3.991, 0.987, plum, Fx.panel, 16);
  for (let i = 0; i < 8; i++) {
    const a = (i * TAU) / 8;
    k.post(2.72 * Math.sin(a), 25.677, 2.72 * Math.cos(a), 0.267, 3.441, gold, Fx.chrome);
    k.oval(2.72 * Math.sin(a), 29.198, 2.72 * Math.cos(a), 0.711, 0.748, 0.717, honey, Fx.lamp);
  }
  k.post(0, 25.523, 0, 0.836, 12.873, gold, Fx.chrome, 10, 0.111);
  k.oval(0, 38.863, 0, 0.778, 1.54, 0.776, tangerine, Fx.neon);
}
const cream2 = 0xeac491;

export function theatre(g: Grounds) {
  const { x, z } = brassRoom;
  g.structure(x, z, 46.4, 39.493, 24.61);
  g.draw((k) =>
    k.local(x, 0, z, Math.PI, () => {
      facade(k);
      for (const a of [0, Math.PI]) {
        k.local(0, 0, 0, a, () =>
          k.local(0, 0, 19.095, 0, () => {
            marquee(k);
            k.flat(0, 0.069, 5.575, 5.241, 10.111, wine, Fx.silk);
            for (const s of [-1, 1]) {
              k.flat(2.486 * s, 0.073, 5.631, 0.063, 9.772, gold);
              for (let i = 0; i <= 4; i++) {
                const u = s * 2.723,
                  v = i * 2.029 + 1.721;
                k.post(u, 0.066, v, 0.181, 0.122, iron, Fx.chrome, 9, 0.091);
                k.post(u, 0.161, v, 0.044, 1.055, gold, Fx.chrome);
                k.oval(u, 1.207, v, 0.162, 0.162, 0.162, honey, Fx.chrome);
                if (!i) continue;
                const p = (t: number): V => [u, 1.124 - 1.041 * t * (1 - t), v - 2.029 * t];
                for (let j = 0; j < 8; j++) k.rod(p(j / 8), p((j + 1) / 8), 0.043, 0xb02347, Fx.silk, 6, 0.043, false);
              }
            }
          }),
        );
      }
    }),
  );
  for (const sign of [-1, 1]) {
    const angle = sign < 0 ? Math.PI : 0;
    const edge = z + sign * 19.095;
    g.lamp(x, edge + sign * 2, 15.42, honey, 0.784);
    g.lamp(x, edge + sign * 8.721, 12.783, tangerine, 0.493);
    g.detail(
      x,
      edge,
      172,
      (k) => {
        for (let j = -3; j <= 3; j++) {
          const dx = j * 2.697;
          k.box(dx, 1.927, 0.608, 0.071, 2.961, 0.118, gold, Fx.chrome);
          for (const d of [-1, 1]) {
            k.rod([dx + d * 0.169, 0.968, 0.796], [dx + d * 0.169, 1.681, 0.796], 0.029, gold, Fx.chrome);
            k.box(dx + d * 0.169, 1.124, 0.691, 0.069, 0.084, 0.397, gold, Fx.chrome);
            k.box(dx + d * 0.169, 1.613, 0.691, 0.069, 0.084, 0.397, gold, Fx.chrome);
          }
        }
        for (const d of [-1, 1]) {
          pot(k, d * 9.916, 0.043, 1.119, 1.947, 737 + d);
          drainPipe(k, d * 22.583, 11.917);
          k.box(d * 5.414, 0.997, 2.441, 1.079, 2.054, 0.192, indigo, Fx.panel);
          notice(k, d * 5.414, 1.032, 2.572, 0.961, 1.758, d === 1 ? 3 : 5);
          k.local(d * 3.571, 0.04, 4.476, Math.PI + d * 0.32, () => person(k, 84114 + d + sign * 32, "serve"));
        }
      },
      angle,
    );
    for (const d of [-1, 1]) {
      for (let i = 0; i <= 4; i++) g.solid(x + d * 2.723, edge + sign * (1.721 + i * 2.029), 0.152, 0.152, 1.167);
      g.solid(x + d * 5.414, edge + 2.441 * sign, 1.072, 0.271, 2.024);
      g.solid(x + d * 3.571, edge + 4.476 * sign, 0.641, 0.615, 1.927);
      g.solid(x + d * 9.916, edge + sign * 1.119, 1.884, 1.863, 1.893);
      g.lamp(x + d * 15.377, edge + sign * 1.741, 12.761, d > 0 ? 0x5dfffc : honey, 0.593);
    }
  }
  for (const [u, v, a] of [
    [5.377, -24.444, 0.317],
    [6.672, -24.321, -1.489],
    [5.87, -25.783, 3.76],
    [-7.256, -22.541, 1.14],
    [-8.613, -23.214, -0.377],
    [-14.32, -24.471, 3.14],
    [8.966, 22.733, 0.536],
    [8.29, 21.53, 2.754],
  ]) {
    g.guest(x + u, z + v, a);
  }
}
