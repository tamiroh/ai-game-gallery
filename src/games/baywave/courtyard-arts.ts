import { Fx, type Kit, type V } from "./kit";
import { dice, TAU } from "./map";
import { pot } from "./architecture";
import { easel, supplies } from "./art-walk";
import { person } from "./citizens";
import type { Furniture } from "./court-furniture";
import { cream, iron, wood } from "./scenery";
import { finch } from "./songbirds";

const { sin, cos } = Math;
const gold = 0xeda634,
  berry = 0xc54037,
  ink = 0x233147,
  lemon = 0xffcc41;

const sunsets = [
  [0x57babc, 0x4487b3, 0xfdc051, 0x25756c, 0x174476],
  [0xf19168, 0xb94442, 0xffdc75, 0x7f5166, 0x443455],
  [0x8454a1, 0xc6546b, 0xfd9783, 0x593374, 0x302354],
  [0x294771, 0x287277, 0xffeabb, 0x265368, 0x171c35],
  [0xf7bd64, 0xd86338, 0xffed74, 0xbe5747, 0x522b49],
];

export function seascape(k: Kit, seed: number) {
  const [sky, sea, sun, mid, far] = sunsets[seed % 5],
    r = dice(seed);
  const x = r() * 0.553 - 0.28;
  k.front(0, 0, 0, 0.966, 0.584, sky);
  k.oval(x, 0.14, 0.007, 0.158, 0.158, 0.003, sun, Fx.paint, 14, 6);
  for (let j = 0; j < 6; j++)
    k.front(
      r() * 0.673 - 0.318,
      0.031 + r() * 0.211,
      0.012,
      0.109 + 0.121 * r(),
      0.007 + r() * 0.012,
      j % 2 ? sun : cream,
    );
  for (const d of [1, -1]) {
    const left = d < 0 ? -0.481 : -0.089,
      right = d > 0 ? 0.481 : 0.098;
    k.tri([left, -0.07, 0.018], [right, -0.07, 0.018], [d * (0.144 + r() * 0.217), 0.064 + r() * 0.141, 0.018], mid);
    for (let j = 0; j < 6; j++) {
      const w = 0.018 + r() * 0.057,
        h = 0.061 + r() * 0.126;
      k.front((0.439 - j * 0.063) * d, -0.075 + h * 0.5, 0.022, w, h, far);
    }
  }
  k.front(0, -0.175, 0.028, 0.965, 0.233, sea);
  for (let j = 0; j < 17; j++)
    k.front(
      r() * 0.814 - 0.39,
      -0.091 - r() * 0.174,
      0.031,
      0.019 + r() * 0.086,
      0.004 + r() * 0.007,
      j % 3 ? sun : cream,
    );
  for (let j = 0; j < 8; j++)
    k.front(x + r() * 0.113 - 0.058, -0.078 - j * 0.027, 0.033, 0.05 + r() * 0.112, 0.012, sun);
  if (seed % 4 === 0) {
    k.tri([-0.331, -0.217, 0.039], [0.138, -0.217, 0.039], [-0.107, 0.118, 0.039], far);
    k.tri([-0.194, -0.189, 0.042], [-0.033, -0.189, 0.042], [-0.107, 0.118, 0.042], cream);
    k.front(-0.107, -0.102, 0.043, 0.104, 0.053, berry);
    k.front(-0.107, 0.123, 0.043, 0.091, 0.083, sun);
    k.tri([-0.178, 0.149, 0.046], [-0.037, 0.149, 0.046], [-0.107, 0.224, 0.046], berry);
  } else
    for (const u of [-0.225, 0.271]) {
      const y = u > 0 ? -0.14 : -0.223;
      k.front(u, y + 0.021, 0.039, 0.234, 0.041, far);
      k.front(u, y + 0.114, 0.041, 0.008, 0.221, mid);
      k.tri([u - 0.109, y + 0.063, 0.039], [u - 0.014, y + 0.063, 0.039], [u - 0.014, y + 0.222, 0.039], cream);
      k.tri([u + 0.018, y + 0.063, 0.039], [u + 0.079, y + 0.063, 0.039], [u + 0.018, y + 0.181, 0.039], sun);
    }
}

export const artists: Furniture = {
  w: 6.751,
  d: 4.471,
  floor: Fx.deck,
  lamp: [-0.089, -0.94],
  blocks: [
    [-2.164, -1.011, 1.289, 1.162, 2.002],
    [2.164, -1.011, 1.289, 1.162, 2.002],
    [-0.091, -0.983, 1.416, 0.731, 1.176],
    [-2.107, 0.159, 0.778, 0.793, 1.873],
    [2.814, 0.582, 0.413, 0.411, 0.865],
  ],
  draw(k, seed, c) {
    for (const d of [-1, 1]) {
      k.local(d * 2.164, 0, -0.769, -d * 0.133, () => {
        easel(k);
        k.local(0, 1.352, 0.021, 0, () => seascape(k, seed + 3 * d));
      });
      k.post(d * 0.759, 0, -1.319, 0.046, 2.257, iron, Fx.panel, 6);
    }
    k.local(-0.091, 0, -0.983, 0, () => supplies(k));
    k.local(-2.107, 0, 0.159, -0.158, () => {
      person(k, seed, "serve");
      k.oval(0.176, 1.119, -0.472, 0.338, 0.051, 0.318, wood, Fx.woodgrain, 9, 4);
      for (let i = 0; i < 4; i++)
        k.oval(0.109 + i * 0.049, 1.152, -0.53, 0.054, 0.026, 0.041, [c, berry, lemon, cream][i], Fx.lacquer, 6, 4);
      k.rod([-0.208, 1.111, -0.431], [-0.101, 1.359, -0.873], 0.013, wood, Fx.paint, 5);
      k.oval(-0.101, 1.357, -0.872, 0.049, 0.05, 0.071, berry, Fx.lacquer, 6, 4);
    });
    k.box(0, 2.271, -1.319, 1.652, 0.197, 0.204, c, Fx.panel);
    k.box(0, 2.202, -1.22, 1.387, 0.098, 0.066, 0xffd380, Fx.lamp);
    pot(k, 2.814, 0, 0.582, 0.924, seed, true);
  },
};

function duck(k: Kit, c: number, beak: number) {
  const p = (i: number): V => [0.161 * cos((i * TAU) / 8), 0.092 + i * 0.0177, 0.161 * sin((i * TAU) / 8)];
  k.post(0, 0.008, 0, 0.277, 0.119, iron, Fx.panel, 10, 0.213);
  for (let j = 0; j < 32; j++) k.rod(p(j), p(j + 1), 0.054, iron, Fx.chrome, 6, 0.054, false);
  k.oval(0, 0.764, 0.042, 0.705, 0.529, 1.214, c, Fx.lacquer, 13, 7, 0.026);
  k.oval(0, 1.182, -0.331, 0.584, 0.603, 0.611, c, Fx.lacquer, 12, 8);
  k.oval(0, 0.913, 0.524, 0.42, 0.308, 0.542, c, Fx.lacquer, 9, 6, -0.452);
  k.oval(0, 1.082, -0.648, 0.534, 0.161, 0.33, beak, Fx.lacquer, 10, 5, 0.153);
  k.oval(0, 1.048, -0.644, 0.459, 0.119, 0.335, berry, Fx.lacquer, 10, 5, 0.173);
  k.oval(0, 1.014, 0.193, 0.568, 0.124, 0.628, ink, Fx.rubber, 10, 5);
  for (const d of [-1, 1]) {
    k.oval(0.203 * d, 1.233, -0.548, 0.119, 0.146, 0.103, cream, Fx.lacquer, 9, 5);
    k.oval(0.213 * d, 1.234, -0.586, 0.075, 0.096, 0.071, ink, Fx.lacquer, 8, 5);
    k.oval(0.223 * d, 1.26, -0.609, 0.032, 0.035, 0.033, cream, Fx.lacquer, 6, 4);
    k.oval(0.311 * d, 0.839, 0.212, 0.187, 0.28, 0.763, cream, Fx.lacquer, 10, 5, -0.219);
    k.rod([d * 0.216, 0.581, -0.213], [d * 0.451, 0.581, -0.213], 0.059, ink, Fx.rubber, 7);
    k.rod([d * 0.212, 1.054, -0.265], [d * 0.41, 1.054, -0.265], 0.042, ink, Fx.rubber, 7);
    k.oval(d * 0.416, 1.054, -0.265, 0.099, 0.108, 0.109, beak, Fx.lacquer, 7, 5);
  }
}
export const pondRiders: Furniture = {
  w: 7.786,
  d: 5.458,
  floor: Fx.rubber,
  blocks: [
    [-1.773, -0.132, 1.511, 1.501, 1.461],
    [1.773, -0.132, 1.511, 1.501, 1.461],
  ],
  draw(k, seed, c) {
    for (const d of [-1, 1]) {
      const u = d * 1.773;
      k.local(u, 0, -0.132, d * (1.956 + (seed % 4) * 0.184), () =>
        duck(k, d === 1 ? lemon : cream, d === 1 ? 0xe45127 : c),
      );
      k.post(u, 0, -0.132, 1.514, 0.005, cream, Fx.rubber, 20);
      k.post(u, 0.004, -0.132, 1.452, 0.005, d === 1 ? 0x299dbe : 0x389c80, Fx.rubber, 20);
      for (let i = 0; i < 8; i++) {
        const a = (i * TAU) / 8;
        k.post(u + 1.211 * cos(a), 0.008, -0.132 + 1.211 * sin(a), i % 2 ? 0.081 : 0.142, 0.005, cream, Fx.rubber, 9);
      }
    }
    for (let j = -3; j <= 3; j++)
      for (const d of [-1, 1]) {
        k.flat(j * 0.952, 0.01, 2.317 * d, 0.731, 0.131, cream);
      }
  },
};
export const birdBath: Furniture = {
  w: 5.262,
  d: 4.277,
  lamp: [1.534, -1.32],
  blocks: [
    [-0.524, -0.202, 1.954, 1.957, 1.146],
    [1.534, -1.32, 0.752, 0.789, 2.514],
    [-2.017, -1.271, 0.589, 0.49, 1.164],
  ],
  draw(k, seed, c) {
    k.local(-0.524, 0, -0.202, 0, () => {
      k.post(0, 0, 0, 0.628, 0.178, c, Fx.porcelain, 15, 0.542);
      k.post(0, 0.177, 0, 0.422, 0.641, cream, Fx.marble, 12, 0.208);
      k.post(0, 0.651, 0, 0.34, 0.121, gold, Fx.chrome, 12);
      k.post(0, 0.743, 0, 0.294, 0.381, c, Fx.porcelain, 20, 1.012);
      k.post(0, 1.069, 0, 1.015, 0.127, cream, Fx.marble, 20);
      k.post(0, 1.187, 0, 0.821, 0.021, 0x29a7c3, Fx.pond, 20);
      for (let j = 0; j < 20; j++) {
        const a = ((j + 0.5) * TAU) / 20;
        k.local(0.996 * sin(a), 1.143, 0.996 * cos(a), a, () =>
          k.box(0, 0, 0, 0.207, 0.063, 0.024, j % 2 ? gold : c, Fx.lacquer),
        );
      }
      for (const d of [1, -1]) k.local(0.858 * d, 1.167, -0.271, 1.846 * d + 0.34 * sin(seed), () => finch(k));
    });
    k.local(1.534, 0, -1.32, -0.413, () => {
      k.post(0, 0, 0, 0.28, 0.156, iron, Fx.panel, 8);
      k.post(0, 0.121, 0, 0.082, 1.643, wood, Fx.woodgrain, 7);
      k.box(0, 1.662, 0, 0.815, 0.119, 0.688, cream, Fx.siding);
      k.box(0, 1.981, 0, 0.659, 0.773, 0.536, c, Fx.woodgrain);
      for (const d of [-1, 1]) k.box(d * 0.211, 2.442, 0, 0.551, 0.071, 0.797, berry, Fx.woodgrain, 0, 0, -0.442 * d);
      k.oval(0, 2.114, 0.269, 0.247, 0.247, 0.032, ink, Fx.paint, 11, 6);
      k.rod([0, 1.881, 0.213], [0, 1.881, 0.517], 0.034, wood, Fx.paint, 6);
      k.box(0, 1.594, 0.257, 0.531, 0.066, 0.093, 0xffcd77, Fx.lamp);
    });
    pot(k, -2.017, 0, -1.271, 1.154, seed + 427, true);
  },
};
