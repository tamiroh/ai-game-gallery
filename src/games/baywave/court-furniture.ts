import { bicycle } from "./streetlife";
import { festoon } from "./kites";
import { person, reader } from "./citizens";
import { Fx, type Kit, type V } from "./kit";
import { bench, cream, iron, wood } from "./scenery";
import { drying } from "./cloth";
import { cup } from "./tram-cafe";
import { flyer } from "./architecture";
import { dice, TAU } from "./map";

export interface Furniture {
  w: number;
  d: number;
  blocks: number[][];
  draw: (k: Kit, seed: number, tint: number) => void;
  lamp?: number[];
  floor?: Fx;
}

const oak = 0x895033,
  maple = 0xf2ac5c,
  ink = 0x233344,
  lemon = 0xffcf6c;
const { PI, sin, cos } = Math;
const colors = [0xcc4938, 0x267566, 0x174576, 0xeeb527, 0xf27348, 0x615084, 0xd8daa1, 0x91bdd6];

function readingBench(k: Kit, x: number, z: number, seed: number) {
  bench(k, x, 0, z);
  const shift = seed % 2 ? 0.521 : -0.524;
  if (seed % 5 !== 0) k.local(x + shift, -0.247, z + 0.019, PI, () => reader(k, seed));
  if (seed % 11 < 3) {
    k.local(x - shift, -0.247, z + 0.019, PI + 0.161, () => {
      person(k, seed + 217, "seated");
      const color = colors[(seed + 3) % 8];
      k.post(0.151, 1.067, -0.51, 0.067, 0.212, color, Fx.lacquer, 9);
      k.post(0.151, 1.277, -0.51, 0.066, 0.021, cream, Fx.chrome, 9);
      k.post(0.151, 1.124, -0.51, 0.068, 0.051, cream, Fx.panel, 9);
      k.post(0.144, 1.298, -0.533, 0.026, 0.009, ink, Fx.paint, 7);
    });
  }
}

function bollard(k: Kit, x: number, z: number, c: number) {
  k.post(x, 0, z, 0.166, 0.117, ink, Fx.panel, 9);
  k.post(x, 0.1, z, 0.128, 0.833, c, Fx.lacquer, 9, 0.11);
  k.post(x, 0.781, z, 0.133, 0.184, lemon, Fx.lamp, 9);
  k.post(x, 0.957, z, 0.156, 0.11, ink, Fx.panel, 9, 0.071);
}

function books(k: Kit, x: number, z: number, seed: number, tint: number) {
  const r = dice(seed);
  k.local(x, 0, z, 0, () => {
    k.post(0, 0, 0, 0.257, 0.114, ink, Fx.panel, 8);
    k.box(0, 0.422, 0, 0.219, 0.796, 0.194, oak, Fx.woodgrain);
    k.box(0, 1.273, -0.211, 1.323, 1.139, 0.11, oak, Fx.siding);
    for (const d of [-1, 1]) {
      k.box(d * 0.635, 1.272, 0, 0.077, 1.194, 0.51, tint, Fx.woodgrain);
      k.box(d * 0.358, 1.994, 0, 0.886, 0.116, 0.739, tint, Fx.panel, 0, 0, -0.416 * d);
      k.box(d * 0.317, 1.943, 0, 0.662, 0.271, 0.369, oak, Fx.siding);
    }
    for (let j = 0; j < 3; j++) {
      const y = 0.742 + j * 0.527;
      k.box(0, y, 0, 1.358, 0.091, 0.544, maple, Fx.woodgrain);
      if (j === 2) break;
      let left = -0.577;
      while (left < 0.421) {
        const w = 0.049 + 0.106 * r(),
          h = 0.271 + 0.155 * r();
        const u = left + w * 0.5;
        k.box(u, y + 0.037 + h * 0.5, 0.049, w, h, 0.289, colors[Math.floor(r() * 8)], Fx.panel);
        k.front(u, y + h - 0.031, 0.201, w * 0.81, 0.041, cream);
        left += w + 0.011;
      }
    }
    k.box(0, 1.828, 0.298, 1.18, 0.053, 0.118, lemon, Fx.lamp);
    k.box(0, 1.272, 0.292, 0.044, 1.088, 0.046, tint, Fx.woodgrain);
    k.oval(0.067, 1.261, 0.349, 0.064, 0.068, 0.073, lemon, Fx.chrome, 6, 4);
  });
}
export const libraryBench: Furniture = {
  w: 6.047,
  d: 3.538,
  blocks: [
    [-0.614, -0.582, 2.369, 0.832, 1.32],
    [1.829, -0.461, 1.332, 0.529, 2.193],
    [-2.41, -0.651, 0.328, 0.331, 1.038],
  ],
  floor: Fx.cobble,
  lamp: [1.826, -0.453],
  draw(k, seed, c) {
    readingBench(k, -0.614, -0.582, seed);
    books(k, 1.829, -0.461, seed, c);
    bollard(k, -2.41, -0.651, c);
  },
};

function parasol(k: Kit, tint: number) {
  k.post(0, 0.04, 0, 0.053, 3.028, cream, Fx.panel, 7);
  const p = (i: number, h: number, r: number): V => [r * sin((i * TAU) / 12), h, r * cos((i * TAU) / 12)];
  for (let j = 0; j < 12; j++) {
    const c = j % 2 ? tint : cream;
    const a = p(j, 2.417, 1.901),
      b = p(j + 1, 2.417, 1.901),
      cone: V = [0, 3.011, 0];
    k.tri(a, b, cone, c);
    k.tri(b, a, cone, c);
    k.rod([0, 2.803, 0], a, 0.019, oak, Fx.paint, 4);
    k.quad(p(j, 2.168, 1.901), p(j + 1, 2.168, 1.901), b, a, c, Fx.paint);
    k.quad(p(j + 1, 2.168, 1.901), p(j, 2.168, 1.901), a, b, c, Fx.paint);
  }
  k.post(0, 2.97, 0, 0.092, 0.123, maple, Fx.chrome, 6, 0.046);
}

export const bistro: Furniture = {
  w: 5.517,
  d: 5.339,
  blocks: [
    [0, 0, 1.776, 1.74, 1.23],
    [-1.371, 0, 0.727, 0.761, 1.19],
    [1.371, 0, 0.727, 0.761, 1.19],
  ],
  floor: Fx.tile,
  lamp: [0, 0],
  draw(k, seed, c) {
    parasol(k, c);
    k.post(0, 0, 0, 0.437, 0.165, ink, Fx.panel, 10, 0.125);
    k.post(0, 0.161, 0, 0.106, 0.731, ink, Fx.panel, 7);
    k.post(0, 0.826, 0, 0.927, 0.112, wood, Fx.deck, 16);
    k.post(0, 0.877, 0, 0.944, 0.032, maple, Fx.chrome, 16);
    k.post(0, 2.516, 0, 0.167, 0.097, lemon, Fx.lamp, 8);
    for (const d of [-1, 1]) {
      const x = d * 1.371;
      k.local(x, 0, 0, (d * PI) / 2, () => {
        for (const s of [-1, 1]) {
          for (const e of [-1, 1]) {
            k.rod([s * 0.299, 0.022, e * 0.311], [s * 0.236, 0.543, e * 0.234], 0.034, iron, Fx.paint, 5);
          }
          k.box(s * 0.263, 0.758, 0.274, 0.058, 0.629, 0.081, oak, Fx.woodgrain);
        }
        k.box(0, 0.483, 0, 0.644, 0.124, 0.621, c, Fx.woodgrain);
        k.box(0, 0.941, 0.276, 0.647, 0.236, 0.078, c, Fx.woodgrain);
        if (d === 1 || seed % 3 === 0) k.local(0, -0.237, 0, 0, () => person(k, seed + 17 * d, "seated"));
      });
      cup(k, 0.527 * d, 0.938, 0.203 * d);
    }
    k.post(0.012, 0.937, -0.457, 0.254, 0.037, cream, Fx.porcelain, 11);
    for (let i = -1; i <= 1; i++)
      k.oval(0.078 * i, 0.997, -0.461, 0.091, 0.087, 0.261, 0xbf612c, Fx.paint, 7, 3, 0.041, 0.549 * i, 0);
  },
};

export const laundry: Furniture = {
  w: 6.332,
  d: 3.345,
  blocks: [
    [0, 0, 5.589, 0.437, 2.618],
    [1.919, -0.79, 0.729, 0.588, 0.524],
  ],
  draw(k, seed, c) {
    for (const d of [-1, 1]) {
      const x = d * 2.587;
      k.post(x, 0, 0, 0.277, 0.317, 0xb29585, Fx.concrete, 7, 0.182);
      k.post(x, 0.193, 0, 0.057, 2.449, iron, Fx.chrome, 7);
      k.oval(x, 2.644, 0, 0.173, 0.197, 0.173, c, Fx.lacquer, 8, 4);
    }
    k.rod([-2.579, 2.342, 0], [2.579, 2.342, 0], 0.028, cream, Fx.paint, 5);
    for (let i = 0; i < 5; i++) {
      const x = (i - 2) * 0.962;
      const shirt = (seed + i) % 3 === 1;
      drying(k, x, 2.353, 0.014, 0.675, shirt ? 0.888 : 1.151, colors[(seed + 3 * i) % 8], shirt);
      for (const d of [-1, 1]) k.box(x + d * 0.209, 2.343, 0.041, 0.053, 0.134, 0.076, (seed + i) % 2 ? maple : c);
    }
    k.box(1.919, 0.234, -0.79, 0.728, 0.441, 0.579, oak, Fx.wicker);
    k.box(1.919, 0.419, -0.79, 0.789, 0.093, 0.639, wood, Fx.woodgrain);
    k.oval(1.919, 0.479, -0.79, 0.666, 0.233, 0.461, cream, Fx.paint, 7, 4);
    k.oval(2.017, 0.49, -0.737, 0.329, 0.256, 0.393, c, Fx.paint, 6, 3);
  },
};

export const noticeBoard: Furniture = {
  w: 5.036,
  d: 3.518,
  blocks: [[0, -0.681, 3.921, 0.2, 2.768]],
  lamp: [0, -0.137],
  floor: Fx.stone,
  draw(k, seed, c) {
    for (const d of [-1, 1]) {
      k.post(d * 1.861, 0, -0.681, 0.099, 2.799, iron, Fx.panel, 8);
      k.post(d * 1.861, 0.01, -0.681, 0.207, 0.284, iron, Fx.panel, 8, 0.132);
    }
    k.box(0, 1.578, -0.681, 3.77, 1.894, 0.172, oak, Fx.woodgrain);
    k.box(0, 2.681, -0.681, 4.18, 0.187, 0.831, c, Fx.panel, 0.116);
    k.box(0, 2.518, -0.414, 3.384, 0.063, 0.082, lemon, Fx.lamp);
    for (let j = -1; j <= 1; j++) {
      flyer(k, j * 1.137, 1.563 + 0.108 * Math.sin(j + seed), -0.567, 1.014, 1.417, (seed + 7 * j + 24) % 24);
      k.box(j * 1.137, 2.218 + 0.103 * Math.sin(j + seed), -0.53, 0.156, 0.059, 0.079, cream);
    }
    k.local(0, 1.541, -0.79, PI, () => flyer(k, 0, 0, 0, 1.042, 1.519, (seed + 13) % 24));
  },
};

function planter(k: Kit, x: number, z: number, w: number, seed: number, tint: number) {
  const r = dice(seed);
  k.box(x, 0.266, z, w, 0.519, 1.183, tint, Fx.woodgrain);
  k.box(x, 0.487, z, w + 0.068, 0.151, 1.246, wood, Fx.panel);
  k.flat(x, 0.571, z, w - 0.129, 0.972, 0x63452c, Fx.stone);
  const n = Math.ceil(w / 0.577);
  const a = [0xd53b69, 0xff7636, 0xe4b630, 0x996be1, cream];
  for (let i = 0; i < n; i++) {
    const u = x + ((i + 0.5) / n - 0.5) * (w - 0.231);
    k.oval(u, 0.652, z, 0.824, 0.717, 0.958, i % 2 ? 0x689e31 : 0x326944, Fx.leaf, 6, 4, 0, 0, i * 1.75);
    for (let j = -1; j <= 1; j++) {
      const b = u + r() * 0.329 - 0.143,
        v = z + j * 0.329,
        y = 0.938 + r() * 0.143;
      k.oval(b, y, v, 0.292, 0.216, 0.332, a[(seed + (r() > 0.743 ? 1 : 0)) % 5], Fx.leaf, 6, 4, 0, 0, j * 0.52);
      k.oval(b, y + 0.101, v, 0.118, 0.077, 0.118, 0xffd335, Fx.leaf, 5, 3);
    }
  }
}

export const flowerBench: Furniture = {
  w: 4.608,
  d: 3.734,
  blocks: [
    [0, -0.836, 4.366, 1.226, 1.061],
    [0, 0.416, 2.387, 0.813, 1.256],
  ],
  floor: Fx.tile,
  draw(k, seed, c) {
    readingBench(k, 0, 0.416, seed);
    planter(k, 0, -0.836, 4.326, seed, c);
  },
};

export const canopy: Furniture = {
  w: 8.49,
  d: 5.32,
  blocks: [
    [-3.224, 0, 1.236, 4.159, 3.713],
    [3.224, 0, 1.236, 4.159, 3.713],
    [-1.267, -1.242, 2.374, 0.841, 1.317],
    [1.265, -1.242, 2.374, 0.841, 1.317],
  ],
  lamp: [0, 0],
  floor: Fx.deck,
  draw(k, seed, c) {
    const count = 8 + (seed % 6);
    for (const d of [-1, 1]) {
      for (const v of [-1.807, 1.807]) {
        k.box(d * 3.237, 1.694, v, 0.186, 3.38, 0.186, oak, Fx.woodgrain);
        k.box(d * 3.237, 0.303, v, 0.323, 0.573, 0.323, c, Fx.lacquer);
        k.rod([d * 3.237, 2.465, v], [d * 2.361, 3.31, v], 0.092, wood, Fx.woodgrain, 5);
      }
      k.box(0, 3.326, d * 1.807, 7.781, 0.217, 0.173, wood, Fx.woodgrain);
      readingBench(k, 1.266 * d, -1.242, seed + 41 * d);
      k.local(d * 3.224, 0, 0, PI / 2, () => planter(k, 0, 0, 3.157, seed, c));
      for (let j = 0; j < 9; j++) {
        const u = j * 0.35 - 1.389;
        k.box(d * 3.288, 1.861, u, 0.063, 2.823, 0.061, cream, Fx.panel);
        k.oval(d * 3.218, 3.356, u, 0.696, 0.74, 1.037, j % 2 ? 0x509347 : 0x6b892f, Fx.leaf, 7, 4, j * 0.436);
        k.oval(d * 3.086, 3.137, u, 0.247, 0.487, 0.211, seed % 2 ? 0xcf7ded : 0xed8a84, Fx.leaf, 5, 4);
      }
      for (let j = 1; j < 8; j++) k.box(d * 3.287, j * 0.361 + 0.302, 0, 0.073, 0.063, 3.687, cream);
    }
    for (let j = 0; j < count; j++)
      k.box((j / (count - 1) - 0.5) * 7.389, 3.512, 0, 0.217, 0.207, 4.489, oak, Fx.woodgrain);
    festoon(k, [-3.231, 3.248, 1.801], [3.231, 3.248, 1.801], 0.31, 15, seed % 3);
  },
};

export const terrace: Furniture = {
  w: 6.877,
  d: 4.82,
  blocks: [
    [0, -0.017, 5.823, 2.838, 1.864],
    [-3.031, -1.318, 0.221, 0.21, 3.973],
    [3.031, -1.318, 0.221, 0.21, 3.973],
  ],
  lamp: [0, -1.218],
  floor: Fx.tile,
  draw(k, seed, c) {
    for (const d of [-1, 1]) {
      const x = 3.031 * d;
      k.post(x, 0, -1.318, 0.097, 4.179, ink, Fx.panel, 7);
      k.post(x, 3.896, -1.318, 0.236, 0.419, lemon, Fx.lamp, 9, 0.211);
      k.post(x, 4.309, -1.318, 0.299, 0.194, c, Fx.lacquer, 8, 0.064);
    }
    const fleck = dice(seed);
    for (let i = 0; i < 3; i++) {
      const z = 0.924 - 0.927 * i,
        y = 0.468 * i;
      k.box(0, y * 0.5 + 0.164, z, 5.781, 0.337 + y, 0.899, wood, Fx.woodgrain);
      k.box(0, y + 0.403, z, 5.843, 0.164, 0.867, c, Fx.lacquer);
      k.box(0, y + 0.421, z + 0.421, 5.857, 0.056, 0.084, cream);
      for (let j = -2; j <= 2; j++) {
        const u = j * 1.12;
        if (fleck() < 0.224) k.local(u, y - 0.285, z + 0.079, PI, () => person(k, seed + 13 * j + 754 * i, "seated"));
      }
    }
    festoon(k, [-3.032, 3.884, -1.312], [3.032, 3.884, -1.312], 0.432, 12, seed % 4);
  },
};

export const tuneUp: Furniture = {
  w: 6.442,
  d: 4.269,
  blocks: [
    [0.493, -1.243, 4.489, 0.656, 2.062],
    [-0.51, 0.648, 2.076, 0.658, 1.411],
    [-2.274, -0.989, 0.484, 0.522, 1.163],
  ],
  lamp: [-0.131, -0.758],
  floor: Fx.concrete,
  draw(k, seed, c) {
    k.box(0.493, 0.452, -1.243, 4.381, 0.893, 0.572, c, Fx.lacquer);
    k.box(0.493, 0.931, -1.243, 4.484, 0.083, 0.733, oak, Fx.woodgrain);
    k.box(0.493, 1.533, -1.51, 4.342, 1.337, 0.104, ink, Fx.panel);
    k.box(0.493, 2.238, -1.379, 4.418, 0.17, 0.471, c, Fx.lacquer);
    k.box(0.493, 2.141, -1.185, 4.155, 0.06, 0.072, lemon, Fx.lamp);
    for (let j = 0; j < 9; j++) {
      const x = 0.489 + (j - 4) * 0.474;
      k.box(x, 0.686, -0.931, 0.331, 0.058, 0.054, cream, Fx.chrome);
      k.box(x, 0.409, -0.931, 0.331, 0.058, 0.054, cream, Fx.chrome);
      const h = 0.345 + ((seed * j) % 4) * 0.068;
      k.post(x, 1.921 - h, -1.371, 0.029, h, cream, Fx.chrome, 5);
      k.post(x, 1.921 - h, -1.371, 0.052, 0.229, j % 3 ? 0xf4553b : lemon, Fx.paint, 7);
      k.rod([x, 1.845, -1.366], [x - 0.082, 1.939, -1.366], 0.037, cream, Fx.chrome, 6);
      k.rod([x, 1.845, -1.366], [x + 0.083, 1.939, -1.366], 0.037, cream, Fx.chrome, 6);
    }
    k.local(-0.51, 0.259, 0.648, PI * 0.5, () => bicycle(k, colors[(seed + 2) % 8], false));
    k.box(-0.51, 0.099, 0.648, 0.943, 0.177, 0.543, ink);
    k.box(-0.628, 0.469, 0.648, 0.097, 0.863, 0.136, c);
    k.post(-2.274, 0, -0.989, 0.243, 0.117, iron, Fx.panel, 8);
    k.post(-2.274, 0.107, -0.989, 0.086, 0.834, c, Fx.lacquer, 7);
    k.post(-2.274, 0.924, -0.989, 0.039, 0.231, iron, Fx.chrome, 6);
    k.box(-2.274, 1.132, -0.989, 0.434, 0.079, 0.118, ink);
  },
};
export const harvest: Furniture = {
  w: 7.163,
  d: 5.278,
  blocks: [
    [-1.967, -0.088, 1.992, 4.236, 2.023],
    [1.967, -0.088, 1.992, 4.236, 2.023],
  ],
  draw(k, seed, c) {
    for (const d of [-1, 1]) {
      const x = d * 1.967;
      k.box(x, 0.258, -0.081, 1.981, 0.511, 4.191, wood, Fx.woodgrain);
      k.flat(x, 0.526, -0.081, 1.778, 4.018, 0x80513b, Fx.stone);
      for (const u of [-0.964, 0.964]) {
        for (const v of [-2.1, 1.943]) k.box(x + u, 0.327, v, 0.128, 0.641, 0.138, oak);
        k.box(x + u, 0.527, -0.08, 0.129, 0.113, 4.177, oak, Fx.woodgrain);
      }
      for (let i = -2; i <= 2; i++) {
        const z = 0.744 * i - 0.081;
        for (const sign of [-1, 1]) {
          const u = x + sign * 0.371;
          if (d < 0) {
            k.oval(u, 0.751, z, 0.733, 0.466, 0.678, 0x56983d, Fx.leaf, 7, 4, 0.174, i, 0.592 * i);
            k.oval(u, 0.924, z, 0.431, 0.417, 0.41, 0x84b43a, Fx.leaf, 7, 5, 0, 0, 0.543);
            continue;
          }
          k.post(u, 0.511, z, 0.029, 1.566, oak, Fx.woodgrain, 5);
          k.rod([u, 0.542, z], [u + 0.049, 1.961, z - 0.036], 0.045, 0x396039, Fx.paint, 4, 0.011);
          for (let j = 0; j < 5; j++) {
            const a = j * 2.595 + seed + sign;
            const v = u + 0.152 * sin(a),
              b = z + 0.139 * cos(a);
            k.oval(v, 0.849 + 0.251 * j, b, 0.436, 0.106, 0.278, 0x48903e, Fx.leaf, 5, 3, 0.215, a, 0.451);
            if (j % 2 === 0)
              k.oval(
                v,
                0.703 + 0.251 * j,
                b,
                0.196,
                0.168,
                0.192,
                (seed + j + i) % 4 === 2 ? 0xec9a2d : 0xda3921,
                Fx.paint,
                6,
                4,
              );
          }
        }
      }
      k.box(x, 0.253, 2.084, 0.748, 0.288, 0.088, c, Fx.panel);
      for (let i = -2; i <= 2; i++) k.box(x + i * 0.115, 0.249, 2.13, 0.057, 0.139, 0.024, cream);
    }
  },
};
