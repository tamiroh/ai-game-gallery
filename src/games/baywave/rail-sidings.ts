import type { Grounds } from "./grounds";
import { Fx, type Kit } from "./kit";
import { cream, iron } from "./scenery";
import { raisedLetters } from "./raised-letters";
import { TAU } from "./map";

const { PI, cos, sin } = Math;
const gold = 0xefab39,
  cedar = 0x98451f,
  red = 0xc52819,
  indigo = 0x1c4677,
  deep = 0x102d4c,
  steel = 0x8296a0,
  black = 0x22222b;
const sides = [-1, 1],
  rail = 0.188,
  gauge = 0.834;

function siding(g: Grounds, x: number, z: number) {
  g.draw((k) => {
    k.flat(x, 0.041, z, 25.733, 3.459, 0x82766e, Fx.cutStone);
    for (const n of sides) {
      k.flat(x, 0.043, z + n * 1.804, 25.932, 0.142, gold);
      k.box(x, 0.119, z + gauge * n, 25.394, 0.097, 0.081, iron, Fx.panel);
      k.box(x, rail - 0.026, z + gauge * n, 25.399, 0.052, 0.14, steel, Fx.chrome);
    }
    for (let i = -17; i <= 17; i++) {
      k.box(x + i * 0.701, 0.061, z, 0.283, 0.069, 2.741, cedar, Fx.woodgrain);
    }
    for (const n of sides) {
      const u = x + 11.812 * n;
      for (const d of sides) {
        k.rod([u + n * 0.639, rail, z + gauge * d], [u, 1.201, z + gauge * d], 0.128, iron, Fx.chrome, 7);
        k.rod([u - n * 0.642, rail, z + gauge * d], [u, 1.201, z + gauge * d], 0.128, iron, Fx.chrome, 7);
      }
      k.box(u, 1.138, z, 0.239, 0.419, 2.913, red, Fx.lacquer);
      for (let i = -2; i <= 2; i++) k.box(u, 1.136, z + i * 0.545, 0.249, 0.416, 0.218, cream, Fx.lacquer);
      k.post(u, 1.241, z, 0.071, 0.432, iron, Fx.chrome);
      k.oval(u, 1.692, z, 0.356, 0.351, 0.32, 0xe83219, Fx.red, 8, 5);
    }
  });
  for (const n of sides) g.solid(x + n * 11.812, z, 1.36, 2.913, 1.787);
  g.detail(x, z, 96, (k) => {
    for (let i = -17; i <= 17; i++)
      for (const n of sides) {
        k.box(i * 0.701, 0.112, n * gauge, 0.22, 0.061, 0.381, iron, Fx.chrome);
        k.post(i * 0.701, 0.121, n * (gauge + 0.148), 0.033, 0.06, gold, Fx.chrome, 6);
      }
  });
}
function axle(k: Kit, x: number, r: number, c: number) {
  const y = rail + r;
  k.rod([x, y, -1.124], [x, y, 1.124], r * 0.185, iron, Fx.chrome, 10);
  for (const d of sides) {
    k.rod([x, y, d * 0.691], [x, y, d * 0.776], r + 0.046, black, Fx.chrome, 18);
    k.rod([x, y, d * 0.766], [x, y, d * 1.007], r, steel, Fx.chrome, 20);
    k.rod([x, y, d * 1.001], [x, y, d * 1.021], r * 0.834, c, Fx.lacquer, 18);
    for (let j = 0; j < 8; j++) {
      const a = (TAU * j) / 8;
      k.rod(
        [x, y, d * 1.023],
        [x + cos(a) * r * 0.823, y + sin(a) * r * 0.823, d * 1.023],
        r * 0.069,
        iron,
        Fx.chrome,
        5,
      );
    }
    k.rod([x, y, d * 1.004], [x, y, d * 1.173], r * 0.299, gold, Fx.chrome, 11);
  }
}
export function bogie(k: Kit, x: number) {
  for (const n of sides) {
    const u = x + n * 0.995;
    axle(k, u, 0.494, black);
    for (const d of sides) {
      k.box(u, 0.744, d * 1.148, 0.434, 0.447, 0.247, iron, Fx.chrome);
      k.box(u, 0.71, d * 1.281, 0.236, 0.205, 0.062, steel, Fx.chrome);
      k.box(x, 0.954, d * 1.107, 2.789, 0.233, 0.197, iron, Fx.panel);
      k.rod([u, 0.892, 1.121 * d], [x, 0.501, 1.121 * d], 0.131, iron, Fx.panel, 7);
      for (let i = 0; i < 5; i++)
        k.post(x + n * 0.239, 0.613 + i * 0.089, d * 1.115, 0.193, 0.052, black, Fx.chrome, 8);
    }
  }
  k.box(x, 1.103, 0, 2.167, 0.227, 2.299, iron);
}
function tanker(k: Kit) {
  const h = 3.201;
  k.box(0, 1.349, 0, 14.091, 0.358, 3.013, deep, Fx.panel);
  k.rod([-5.324, h, 0], [5.324, h, 0], 1.638, indigo, Fx.lacquer, 32);
  for (const d of sides) {
    const x = d * 6.772;
    k.oval(d * 5.277, h, 0, 2.498, 3.261, 3.271, indigo, Fx.lacquer, 24, 16);
    k.box(0, 1.504, d * 1.508, 14.086, 0.099, 0.159, gold, Fx.chrome);
    for (const u of [1.841, 4.847]) {
      k.rod([d * u - 0.133, h, 0], [d * u + 0.133, h, 0], 1.667, cream, Fx.lacquer, 32);
      k.rod([d * u - 0.048, h, 0], [d * u + 0.048, h, 0], 1.692, red, Fx.lacquer, 32);
    }
    k.box(4.349 * d, 1.669, 0, 1.846, 0.341, 2.001, deep, Fx.lacquer);
    k.box(x, 1.574, 0, 0.532, 0.151, 2.993, steel, Fx.panel);
    k.box(7.142 * d, 1.234, 0, 0.404, 0.514, 3.069, red, Fx.lacquer);
    for (const n of sides) {
      k.rod([d * 7.246, 1.266, n * 1.032], [d * 7.811, 1.266, n * 1.032], 0.194, iron, Fx.chrome, 9);
      k.rod([d * 7.792, 1.266, n * 1.032], [d * 7.922, 1.266, n * 1.032], 0.319, black, Fx.chrome, 14);
      k.post(x, 1.581, 1.395 * n, 0.064, 1.169, gold, Fx.chrome, 7);
      for (let j = 0; j < 3; j++) k.box(6.64 * d, 0.497 + j * 0.328, 1.478 * n, 0.682, 0.098, 0.233, steel, Fx.chrome);
      for (const m of sides) k.post(6.64 * d + 0.287 * m, 0.413, 1.431 * n, 0.038, 1.187, gold, Fx.chrome, 6);
    }
    for (const y of [2.236, 2.747]) k.rod([x, y, -1.426], [x, y, 1.426], 0.054, gold, Fx.chrome, 7);
    k.local(0, 0, 0, d === 1 ? 0 : PI, () => {
      k.box(0, h, 1.574, 3.321, 1.424, 0.143, deep, Fx.lacquer);
      for (const n of sides) k.box(0, h + n * 0.681, 1.654, 3.297, 0.049, 0.072, gold, Fx.chrome);
      raisedLetters(k, "HIBIKI", 0, h + 0.185, 1.663, 0.441, cream, 1.122, Fx.lamp);
      raisedLetters(k, "FUEL", 0, h - 0.336, 1.659, 0.281, gold, 1.311);
      k.box(-3.411, 2.913, 1.587, 1.422, 0.786, 0.126, cream, Fx.porcelain);
      raisedLetters(k, "125", -3.416, 2.911, 1.661, 0.373, deep);
      for (const n of sides) {
        k.post(3.313 + n * 0.373, 1.371, 1.768, 0.054, 3.382, gold, Fx.chrome, 7);
        k.rod([3.313 + n * 0.373, 1.383, 1.382], [3.313 + n * 0.373, 1.383, 1.794], 0.057, gold, Fx.chrome, 7);
        k.rod([3.313 + n * 0.373, 4.697, 1.765], [3.313 + n * 0.373, 4.863, 0.541], 0.061, gold, Fx.chrome, 7);
      }
      for (let j = 0; j < 10; j++)
        k.rod([2.958, 1.558 + j * 0.334, 1.754], [3.669, 1.558 + j * 0.334, 1.754], 0.051, steel, Fx.chrome, 6);
    });
  }
  k.box(0, 4.864, 0, 7.891, 0.158, 1.379, steel, Fx.panel);
  k.post(0, 4.92, 0, 0.551, 0.438, indigo, Fx.lacquer, 16);
  k.post(0, 5.324, 0, 0.617, 0.12, gold, Fx.chrome, 18);
  for (const n of sides) {
    for (let j = -1; j <= 1; j++) k.post(2.107 * j, 4.926, n * 0.654, 0.043, 1.089, steel, Fx.chrome, 6);
    for (const y of [5.478, 6.013]) k.rod([-2.157, y, n * 0.654], [2.157, y, n * 0.654], 0.046, gold, Fx.chrome, 6);
  }
  for (const n of sides) bogie(k, n * 4.349);
}
export function trolley(k: Kit, c: number) {
  for (const d of sides) {
    const x = d * 1.123;
    axle(k, x, 0.292, red);
    k.box(0, 0.612, 0.651 * d, 3.297, 0.212, 0.186, c, Fx.lacquer);
    k.box(x, 0.578, 0, 0.13, 0.253, 1.79, iron);
    k.box(d * 1.617, 0.784, 0, 0.162, 0.316, 2.398, c, Fx.lacquer);
    k.box(d * 1.71, 0.793, 0, 0.036, 0.113, 2.403, cream);
  }
  for (let i = -4; i <= 4; i++) k.box(i * 0.331, 0.803, 0, 0.302, 0.165, 2.266, cedar, Fx.woodgrain);
  for (const d of sides) {
    k.box(0, 0.852, 1.142 * d, 3.076, 0.176, 0.104, c, Fx.lacquer);
    for (const n of sides) k.rod([n * 0.594, 0.867, 0.327 * d], [0, 1.973, 0.323 * d], 0.066, c, Fx.lacquer, 8);
    k.rod([-0.63, 1.017, 0.329 * d], [0.636, 1.017, 0.329 * d], 0.056, iron, Fx.panel, 7);
  }
  k.rod([0, 1.964, -0.532], [0, 1.964, 0.532], 0.12, gold, Fx.chrome, 9);
  k.box(0, 1.965, 0, 2.687, 0.168, 0.372, c, Fx.lacquer, 0, 0, 0.277);
  k.rod([-0.378, 1.89, 0], [-0.651, 0.806, 0], 0.062, steel, Fx.chrome);
  for (const d of sides) {
    const x = d * 1.246,
      y = 1.967 + d * 0.354;
    k.rod([x, y, -0.987], [x, y, 0.987], 0.091, gold, Fx.chrome, 8);
    for (const n of sides) k.rod([x, y, 0.371 * n], [x, y, 0.943 * n], 0.113, cedar, Fx.woodgrain, 8);
  }
  k.ring(-0.542, 0.932, -0.411, 0.416, 0.049, black, Fx.chrome, 16);
  for (let j = 0; j < 8; j++)
    k.rod(
      [-0.542, 0.932, -0.412],
      [-0.542 + 0.433 * cos((j * PI) / 4), 0.932 + 0.433 * sin((j * PI) / 4), -0.412],
      0.037,
      red,
      Fx.lacquer,
      6,
    );
}
function flatCar(k: Kit) {
  for (const n of sides) {
    axle(k, n * 2.339, 0.418, black);
    k.box(0, 0.956, n * 1.193, 7.281, 0.346, 0.174, red, Fx.lacquer);
    k.box(0, 1.119, n * 1.199, 7.341, 0.071, 0.207, gold, Fx.chrome);
    k.box(n * 3.633, 1.102, 0, 0.186, 0.476, 2.761, black, Fx.panel);
    for (let j = -2; j <= 2; j++) {
      k.box(j * 1.539, 1.71, n * 1.237, 0.152, 1.29, 0.159, red, Fx.lacquer);
      k.box(j * 1.54, 1.139, n * 1.239, 0.202, 0.252, 0.201, steel, Fx.chrome);
    }
  }
  k.box(0, 1.208, 0, 7.154, 0.166, 2.365, cedar, Fx.deck);
  for (let j = -2; j <= 2; j++) {
    const y = 1.304 + j * 0.192;
    k.box(0, y + 0.392, 0, 6.79, 0.181, 1.793, j % 2 ? 0x94501f : 0xb16a30, Fx.woodgrain);
    for (const d of sides) k.box(3.397 * d, y + 0.392, 0, 0.018, 0.168, 1.777, 0xe39e4d, Fx.woodgrain);
  }
  for (const j of [-2.31, 0, 2.31]) {
    k.box(j, 1.729, 0, 0.119, 0.949, 1.891, iron, Fx.chrome);
    k.box(j, 2.193, 0, 0.125, 0.073, 1.927, red, Fx.lacquer);
  }
}

export function railSidings(g: Grounds) {
  const x = -48.029,
    z = -11.674,
    v = 11.943;
  siding(g, x, z);
  siding(g, x, v);
  g.detail(x, z, 264, tanker);
  g.solid(x, z, 15.841, 3.493, 5.22);
  for (const [i, a] of [-8.013, -2.141].entries()) {
    g.detail(x + a, v, 157, (k) => trolley(k, i === 0 ? 0xe5771f : 0x298284), PI * i);
    g.solid(x + a, v, 3.465, 2.397, 2.277);
  }
  g.detail(x + 5.913, v, 211, flatCar);
  g.solid(x + 5.913, v, 7.49, 2.732, 2.352);
  g.guest(x - 4.712, v - 2.672, -0.263, 0.052, "admire");
  g.guest(x + 3.843, z + 2.967, 0.312, 0.047, "camera");
  for (const n of sides) {
    g.lamp(x + n * 5.716, z + 3.448, 10.114, 0xffda88, 0.959);
    g.lamp(x + n * 6.611, v - 3.14, 10.422, 0xffce8a, 0.866);
    for (const m of sides) {
      const u = x + n * 8.917;
      g.draw((k) => {
        k.box(u, 0.236, 3.933 * m, 0.479, 0.469, 0.492, iron, Fx.lacquer);
        k.box(u, 0.491, 3.957 * m, 0.511, 0.089, 0.524, gold, Fx.chrome);
        k.box(u, 0.614, 3.976 * m, 0.473, 0.236, 0.36, iron, Fx.lacquer, 0.586 * m);
        k.box(u, 0.684, 4.124 * m, 0.441, 0.128, 0.176, 0xffce8b, Fx.lamp, 0.586 * m);
      });
      g.solid(u, 3.947 * m, 0.562, 0.645, 0.856);
    }
  }
  g.s.flush(335);
}
