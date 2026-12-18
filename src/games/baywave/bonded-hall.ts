import { bannerCloth } from "./cloth";
import { arch, fanlight } from "./arcades";
import { clockFace, timepiece } from "./carillon";
import { compass, lifesaver } from "./beacon-quay";
import { Grounds } from "./grounds";
import { Fx, type Kit } from "./kit";
import { cream, iron, wood, type Scenery } from "./scenery";
import { badge } from "./signs";

const { PI } = Math;
const patina = 0x2a756e,
  bronze = 0xd88b3d,
  paint = 0x1e4a5a,
  red = 0xbb4937,
  brick = 0x9e4639;
const lamp = 0xffca74,
  stone = 0xf0ca99;
const center = { x: 335, z: 96.27 },
  span = 9.14,
  edge = 4.17,
  clock = 13.36;

function canopy(k: Kit) {
  for (const d of [-1, 1]) {
    k.box(0, 9.027, d * 2.413, 46.65, 0.27, 5.619, patina, Fx.roof, d * 0.498);
    for (let j = -5; j <= 5; j++) {
      const x = (j * span) / 2;
      k.rod([x, 10.454, 0], [x, 7.711, d * 4.885], 0.102, paint, Fx.paint, 5);
      k.rod([x, 10.242, 0], [x, 7.352, d * 4.226], 0.104, paint, Fx.paint, 5);
      k.rod([x, 7.395, 0], [x, 9.14, d * 1.551], 0.066, bronze, Fx.chrome, 4);
    }
    k.box(0, 7.695, d * 4.743, 46.768, 0.338, 0.31, paint);
    k.box(0, 7.638, d * 4.918, 46.8, 0.057, 0.056, bronze);
    k.box(0, 7.48, d * edge, 46, 0.47, 0.781, brick, Fx.brick);
    k.box(0, 7.209, d * edge, 46, 0.193, 1.064, stone, Fx.stone);
  }
  for (let i = -5; i <= 5; i++) {
    k.box((i * span) / 2, 7.33, 0, 0.154, 0.266, 8.455, paint);
    k.post((i * span) / 2, 7.33, 0, 0.085, 2.831, bronze);
  }
  k.box(0, 10.324, 0, 46.8, 0.422, 0.402, paint);
}

function cupola(k: Kit) {
  k.box(0, 11.77, 0, 5.074, 8.842, 5.074, brick, Fx.brick);
  for (let j = 0; j < 4; j++)
    k.local(0, 0, 0, (j * PI) / 2, () => {
      k.box(2.352, 11.885, 2.352, 0.521, 8.342, 0.521, stone, Fx.stone);
      k.local(0, clock, 2.575, 0, () => clockFace(k, 1.971));
      k.box(0, 15.789, 2.717, 5.497, 0.192, 0.125, bronze, Fx.chrome);
      k.rod([2.811, 16.408, 2.811], [0, 19.515, 0], 0.091, bronze, Fx.chrome);
    });
  for (const y of [10.76, 15.686, 16.315]) k.box(0, y, 0, 5.682, 0.321, 5.682, stone, Fx.stone);
  k.box(0, 16.034, 0, 5.343, 0.45, 5.343, paint);
  k.local(0, 0, 0, PI / 4, () => k.post(0, 16.449, 0, 4.08, 3.274, patina, Fx.roof, 4, 0.365));
  k.post(0, 19.642, 0, 0.305, 0.774, bronze, Fx.chrome, 10, 0.149);
  k.oval(0, 20.34, 0, 0.472, 0.501, 0.472, lamp, Fx.lamp);
  k.post(0, 20.443, 0, 0.093, 1.67, bronze, Fx.chrome, 7, 0.057);
  bannerCloth(k, 0, 21.439, 0, 1.942, 0.986, red);
}

function walls(g: Grounds) {
  for (const d of [-1, 1]) {
    for (let i = -2; i <= 2; i++) {
      const x = i * span;
      const z = d * edge;
      g.draw((k) =>
        k.local(x, 0, z, d === -1 ? PI : 0, () => {
          arch(k, 3.69, 2.835, 0.537, 0.524, stone, brick);
          k.box(0, 7.389, 0.413, 8.154, 0.079, 0.089, lamp, Fx.lamp);
          if (!i) {
            k.box(0, 8.094, 1.14, 9.048, 3.641, 0.369, paint);
            for (const side of [-1, 1]) {
              k.box(0, 8.094 + side * 1.839, 1.16, 9.312, 0.146, 0.539, bronze);
              k.box(3.561 * side, 8.486, 0.584, 0.143, 3.45, 1.211, paint);
            }
            badge(k, 0, 8.094, 1.346, 8.896, 3.491, "dock");
          }
        }),
      );
      if (Math.abs(i) === 2) {
        g.structure(x, z, 7.457, 0.526, 6.867);
        g.draw((k) => k.box(x, 3.346, z, 7.46, 6.693, 0.508, brick, Fx.brick));
        for (const sign of [-1, 1])
          g.detail(
            x,
            z,
            151,
            (k) => {
              for (const a of [-1, 1])
                fanlight(k, 1.257 * a, 0.936, 0.274, 1.849, 3.39, paint, stone, 0x448886, a === d);
              k.box(0, 0.485, 0.338, 7.464, 0.778, 0.237, paint, Fx.stone);
              k.box(0, 4.688, 0.337, 5.314, 0.151, 0.321, stone, Fx.stone);
              k.box(0, 5.241, 0.287, 3.172, 0.929, 0.118, paint);
              k.front(0, 5.241, 0.357, 3.051, 0.841, cream, Fx.sign + 31);
            },
            sign === 1 ? 0 : PI,
          );
      }
    }
    for (let i = -2.5; i <= 2.51; i++) {
      const x = i * span,
        z = d * edge;
      g.draw((k) => {
        k.box(x, 3.51, z, 0.779, 7.02, 0.972, brick, Fx.brick);
        k.box(x, 0.703, z, 1.028, 1.406, 1.092, paint, Fx.stone);
        k.box(x, 1.412, z, 1.141, 0.149, 1.162, stone, Fx.stone);
        k.box(x, 6.988, z, 1.023, 0.436, 1.129, stone, Fx.stone);
      });
      g.solid(x, z, 1.801, 1.106, 7.482);
      g.detail(
        x,
        z,
        124,
        (k) => {
          k.box(0, 3.741, 0.677, 0.154, 0.353, 0.461, paint);
          k.post(0, 3.31, 0.943, 0.268, 0.761, lamp, Fx.lamp, 8, 0.331);
          k.post(0, 4.065, 0.943, 0.466, 0.293, paint, Fx.paint, 8, 0.07);
          k.post(0, 3.219, 0.943, 0.277, 0.162, bronze, Fx.chrome, 7);
          for (const a of [-0.168, 0.168]) k.box(a, 3.729, 1.158, 0.036, 0.785, 0.041, paint);
        },
        d === -1 ? PI : 0,
      );
      g.lamp(x, z + d * 1.37, 7.67, lamp, 0.446);
    }
    const x = 22.81 * d;
    g.draw((k) =>
      k.local(x, 0, 0, (d * PI) / 2, () => {
        arch(k, 3.194, 3.397, 0.721, 0.557, stone, brick);
        k.box(0, 7.472, 0, 8.73, 0.404, 0.911, brick, Fx.brick);
        for (const a of [-1, 1]) {
          k.tri([0, 10.431, a * 0.319], [-4.764 * a, 7.583, a * 0.319], [4.764 * a, 7.583, a * 0.319], brick, Fx.brick);
          k.rod([0, 10.404, a * 0.386], [4.71 * a, 7.671, a * 0.386], 0.186, stone, Fx.stone, 5);
          k.rod([0, 10.404, a * 0.386], [-4.71 * a, 7.671, a * 0.386], 0.186, stone, Fx.stone, 5);
        }
        k.rod([0, 8.406, -0.438], [0, 8.406, 0.438], 0.777, bronze, Fx.chrome, 18);
        k.rod([0, 8.406, -0.45], [0, 8.406, 0.45], 0.612, 0xffcf79, Fx.lamp, 18);
        for (const s of [-1, 1]) k.box(0, 8.406, s * 0.469, 1.357, 0.084, 0.078, paint);
        for (const s of [-1, 1]) k.box(0, 8.406, s * 0.469, 0.084, 1.357, 0.078, paint);
      }),
    );
  }
}

function model(k: Kit, color: number) {
  k.box(0, 0.293, 0, 4.19, 0.586, 1.433, paint, Fx.panel);
  k.box(0, 0.623, 0, 4.334, 0.133, 1.55, wood, Fx.deck);
  k.box(0, 0.714, 0, 3.77, 0.091, 0.78, bronze, Fx.chrome);
  for (const s of [-1, 1]) k.post(s * 0.723, 0.748, 0, 0.062, 0.312, bronze, Fx.chrome);
  k.oval(0, 1.197, 0, 3.637, 0.584, 0.739, color, Fx.paint, 18, 6, 0, 0, 0, 0.74);
  k.box(0, 1.396, 0, 2.872, 0.179, 0.671, cream);
  for (const s of [-1, 1]) {
    k.box(0, 1.452, s * 0.346, 2.87, 0.054, 0.019, red);
    for (let i = -5; i <= 5; i++)
      k.rod([i * 0.224, 1.239, s * 0.303], [i * 0.224, 1.239, s * (0.393 - i * i * 0.0031)], 0.044, paint, Fx.glass, 7);
  }
  k.box(0.183, 1.599, 0, 1.943, 0.348, 0.569, cream);
  k.box(0.07, 1.739, 0, 1.993, 0.088, 0.648, paint, Fx.panel);
  for (let j = -1; j <= 1; j++) {
    k.post(0.477 * j, 1.781, 0, 0.131, 0.386, color);
    k.post(0.477 * j, 2.158, 0, 0.149, 0.082, iron);
    for (const d of [-1, 1])
      for (const s of [-1, 1]) k.box(0.477 * j + d * 0.079, 1.611, s * 0.29, 0.102, 0.106, 0.027, paint);
  }
  for (const x of [-1.228, 1.174]) {
    k.post(x, 1.389, 0, 0.031, 1.249, wood, Fx.paint, 6, 0.018);
    for (const d of [-1, 1]) k.rod([x, 2.52, 0], [x * 1.091, 1.401, d * 0.31], 0.011, paint, Fx.paint, 4);
  }
  k.rod([-1.203, 2.524, 0], [1.174, 2.524, 0], 0.011, paint, Fx.paint, 4);
  for (let i = 0; i < 13; i++) {
    const x = i * 0.174 - 1.082;
    for (const d of [-1, 1])
      k.tri([x + 0.074 * d, 2.531, 0], [x - 0.074 * d, 2.531, 0], [x, 2.33, 0], [cream, red, paint, bronze][i % 4]);
  }
  bannerCloth(k, 1.173, 2.52, 0, 0.364, 0.21, red);
}

function interior(g: Grounds) {
  g.draw((k) => {
    k.flat(0, 0.032, 0, 45.67, 8.391, 0x9b6243, Fx.deck);
    k.flat(0, 0.037, 0, 45.79, 3.742, 0xdfbb85, Fx.tile);
    k.flat(0, 0.038, 0, 6.681, 8.496, 0xdfbb85, Fx.tile);
    compass(k, 0, 0, 3.02, 0.045);
    for (const d of [-1, 1]) k.flat(0, 0.043, 1.843 * d, 45.79, 0.108, paint, Fx.marking);
  });
  for (let i = -2; i <= 2; i++) {
    const x = i * span;
    g.lamp(x, 0, 8.713, 0xffba69, 0.826);
    g.detail(x, 0, 140, (k) => {
      for (const d of [-1, 1]) {
        k.post(d * 1.89, 5.859, 0, 0.031, 2.332, iron, Fx.paint, 6);
        k.post(d * 1.89, 5.721, 0, 0.625, 0.36, paint, Fx.paint, 10, 0.127);
        k.oval(d * 1.89, 5.659, 0, 0.664, 0.456, 0.664, lamp, Fx.lamp);
      }
    });
  }
  for (const d of [-1, 1]) {
    const x = d * span * 2;
    for (const a of [-1, 1]) {
      g.solid(x, a * 2.754, 4.363, 1.583, 2.27);
      g.detail(x, 2.754 * a, 109, (k) => model(k, a === d ? red : patina), a < 0 ? 0 : PI);
      g.detail(x + 3.087, 2.877 * a, 91, (k) => lifesaver(k, 0, 1.171, 0, a < 0 ? 0 : PI));
      g.solid(x + 3.087, 2.877 * a, 0.69, 0.313, 1.583);
    }
    g.guest(x + 0.412, 1.292, PI - 0.395);
    g.guest(x - 1.035, -1.374, -0.31);
    for (const a of [-1, 1]) {
      g.seat(10.716 * d, a * 2.781, a < 0 ? 0 : PI);
      if (a === d) g.sitter(10.319 * d, a * 2.781, a < 0 ? 0 : PI);
      g.planter(6.553 * d, 2.917 * a, 1.716, 1.058, paint, true);
    }
  }
}
export function bondedHall(s: Scenery) {
  const g = new Grounds(s, center.x, center.z);
  g.draw((k) => {
    canopy(k);
    cupola(k);
  });
  walls(g);
  interior(g);
  g.finish(795);
  return timepiece(s, clock, 1.971, 2.575, center);
}
