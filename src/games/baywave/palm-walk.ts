import { palmRow } from "./breakers";
import { Grounds } from "./grounds";
import { walkway } from "./landscape";
import { Fx } from "./kit";
import { cream, type Scenery } from "./scenery";
import { raisedLetters } from "./raised-letters";

const plum = 0x302358,
  blue = 0x087e89,
  rose = 0xeb547a,
  sand = 0xe2bd96;
const { PI } = Math;
function lanes(s: Scenery) {
  const path = (points: number[][], w: number, y: number, c = sand, fx = Fx.tile) => walkway(s, points, w, fx, c, y);
  path(
    [
      [746, 126.315],
      [746, 237.755],
    ],
    6.257,
    0.034,
    0xcd8d73,
    Fx.cobble,
  );
  path(
    [
      [746, 151.854],
      [758, 151.856],
      [769, 151.851],
      [776.682, 149.745],
      [791, 149.665],
      [804.545, 149.671],
      [809.648, 152.831],
    ],
    2.913,
    0.042,
  );
  path(
    [
      [746, 180.837],
      [758.837, 180.776],
      [769, 180.673],
      [775.021, 179.373],
      [777.965, 178.866],
    ],
    3.361,
    0.049,
    0xce9a7b,
  );
  path(
    [
      [746, 201.753],
      [756, 201.753],
      [765, 201.729],
      [779, 202.096],
      [791.614, 203.782],
      [805.65, 205.141],
      [810.941, 207.061],
    ],
    2.766,
    0.038,
  );
  path(
    [
      [787.04, 237.613],
      [787.04, 226],
      [787.069, 216.681],
      [789.203, 207.748],
      [791.355, 202.86],
      [791.346, 195.183],
    ],
    2.793,
    0.046,
    0xc58877,
    Fx.cobble,
  );
  path(
    [
      [809.638, 126.778],
      [809.639, 144.182],
      [809.598, 153.609],
      [809.046, 161.37],
      [809.154, 172.372],
      [809.099, 178.398],
      [809.242, 180.824],
      [810.448, 185.475],
      [809.442, 194.374],
      [809.555, 201.187],
      [810.941, 207.061],
    ],
    1.95,
    0.033,
    0xce9a7b,
  );
  path(
    [
      [809.099, 178.398],
      [805.27, 178.382],
    ],
    2.867,
    0.044,
  );
  path(
    [
      [791.326, 149.644],
      [791.341, 158.14],
    ],
    3.101,
    0.035,
    0xc58877,
    Fx.cobble,
  );
  path(
    [
      [775.087, 150.249],
      [773.64, 156.714],
      [773.592, 171.443],
      [774.156, 177.23],
      [776.13, 181.132],
      [777.628, 186.288],
      [776.965, 192.987],
      [777.467, 202.057],
    ],
    2.548,
    0.031,
    0xd4a07b,
  );
  path(
    [
      [809.631, 181.97],
      [833.154, 181.97],
    ],
    1.94,
    0.042,
  );
  s.flush(482);
}
function entrances(g: Grounds) {
  for (const d of [-1, 1]) {
    const z = d < 0 ? 132.45 : 231.33;
    g.draw((k) => {
      for (const a of [-1, 1]) {
        const x = 746 + 4.699 * a;
        g.solid(x, z, 0.678, 0.711, 5.77);
        k.post(x, 0, z, 0.174, 5.671, plum, Fx.panel, 9);
        k.post(x, 0.031, z, 0.332, 1.11, blue, Fx.chrome, 9, 0.263);
        for (let i = 0; i < 3; i++) k.post(x, 1.104 + 0.127 * i, z, 0.216, 0.077, [rose, 0xffb628, cream][i], Fx.lamp);
        k.oval(x, 5.846, z, 0.69, 0.69, 0.69, 0xffdb76, Fx.lamp, 10, 6);
      }
      k.box(746, 4.772, z, 9.526, 0.44, 0.322, plum, Fx.chrome);
      k.box(746, 5.098, z, 9.391, 0.219, 0.342, rose, Fx.lacquer);
      k.box(746, 4.571, z, 9.347, 0.089, 0.376, cream, Fx.lamp);
      k.box(746, 5.394, z, 6.373, 1.569, 0.435, blue, Fx.panel);
      for (const sign of [-1, 1])
        k.local(746, 0, z, sign > 0 ? 0 : PI, () => {
          raisedLetters(k, "PALM WALK", 0, 5.685, 0.269, 0.454, cream, 1.093, Fx.lamp);
          raisedLetters(k, "SUNSET ROLL", 0, 5.001, 0.257, 0.244, 0xffdda6, 1.285, Fx.lamp);
          for (const j of [-1, 1]) {
            k.box(j * 2.433, 5.038, 0.224, 0.476, 0.043, 0.069, 0xffb948, Fx.lamp);
            k.box(j * 2.684, 5.133, 0.224, 0.054, 0.193, 0.076, 0xffb948, Fx.lamp);
          }
        });
    });
    g.lamp(746, z, 12.172, 0xffc7ae, 0.677);
  }
}
function promenade(g: Grounds) {
  const trees = [];
  for (const d of [-1, 1]) {
    const x = 746 + d * 6.36;
    for (const [i, z] of [
      136.411, 146.886, 156.938, 166.612, 175.918, 186.224, 196.617, 207.71, 216.943, 226.716,
    ].entries()) {
      g.draw((k) => {
        k.box(x, 0.006, z, 2.474, 0.089, 2.479, blue, Fx.stone);
        k.flat(x, 0.059, z, 2.28, 2.31, cream, Fx.tile);
        k.flat(x, 0.068, z, 2.103, 2.133, 0x86ae49, Fx.grass);
      });
      trees.push([x, z, 8.78 + Math.cos(i * 1.17 + d) * 1.891, 0.71 * d]);
      if (i % 3 === 1) {
        g.post(x - d * 0.98, z - 1.441, plum, 0xffb353, 3.757);
      }
    }
    for (const z of [141.721, 161.862, 171.413, 191.313, 212.412, 221.881]) {
      const a = (-d * PI) / 2;
      if ((z < 142 || z > 221) !== (d === 1)) {
        g.seat(x, z, a);
        if (z > 170 || d > 0) g.sitter(x, z, a);
      } else g.planter(x, z, 1.547, 4.983, d > 0 ? blue : plum, true);
    }
    for (const z of [151.854, 180.83, 201.753]) {
      for (const p of [-1, 1]) g.post(x, p * 2.687 + z, plum, 0xffdb81, 4.117);
    }
    g.draw((k) => {
      for (const [u, col, width] of [
        [3.73, blue, 0.226],
        [3.911, rose, 0.099],
        [4.227, plum, 0.31],
      ]) {
        k.flat(746 + d * u, 0.027, 182.176, width, 110.394, col);
      }
    });
  }
  palmRow(g, trees);
}
export function palmWalk(s: Scenery) {
  lanes(s);
  const g = new Grounds(s, 0, 0);
  entrances(g);
  promenade(g);
  for (const [x, z] of [
    [775.937, 159.173],
    [795.876, 151.999],
    [793.899, 199.878],
    [806.194, 202.622],
    [785.47, 213.777],
    [794.646, 230.111],
  ])
    g.post(x, z, blue, 0xffb677);
  for (const [x, z, n] of [
    [798.221, 212.411, 3],
    [792.971, 207.54, 4],
    [804.083, 152.719, 6],
    [794.266, 217.914, 3],
    [792.247, 232.478, 4],
    [776.481, 146.667, 2],
    [778.39, 198.417, 4],
  ]) {
    g.tree(x, z, 5.963, n);
  }
  for (const [x, z, d] of [
    [793.469, 213.679, 5.791],
    [794.659, 224.781, 5.423],
    [789.918, 228.782, 2.939],
  ]) {
    g.planter(x, z, 1.147, d, 0x997365, true);
  }
  g.seat(792.218, 213.647, -PI / 2);
  g.sitter(792.181, 213.599, -PI / 2);
  g.finish(443);
}
