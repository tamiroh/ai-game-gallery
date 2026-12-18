import { parasol } from "./beach";
import { person } from "./citizens";
import { picnic } from "./clover-park";
import { Grounds } from "./grounds";
import { Fx, type Kit, type V } from "./kit";
import { TAU } from "./map";
import { petFountain } from "./disc-run";
import { pawBadge } from "./pawprint";
import { raisedLetters } from "./raised-letters";
import type { Scenery } from "./scenery";
import { bicycle } from "./streetlife";

const { PI, sin, cos } = Math;
const duck = 0xffb22d,
  pumpkin = 0xff6428,
  ink = 0x323042,
  cream = 0xfff2cb,
  mint = 0x60d5bf,
  teal = 0x077767,
  cocoa = 0x8c4230,
  steel = 0xc8e0de;

function entrance(g: Grounds, x: number, z: number, r: number, angle: number) {
  const dx = r * cos(angle),
    dz = -r * sin(angle);
  for (const d of [-1, 1]) g.solid(x + dx * d, z + dz * d, 0.394, 0.394, 4.427);
  g.solid(x, z, dx ? Math.abs(2 * dx) + 0.43 : 0.43, Math.abs(2 * dz) + 0.43, 1.993, 3.595);
  g.draw((k) =>
    k.local(x, 0, z, angle, () => {
      for (const d of [-1, 1]) {
        const u = d * r;
        k.post(u, 0.017, 0, 0.191, 4.181, teal, Fx.lacquer, 10, 0.158);
        k.post(u, 0.023, 0, 0.436, 0.567, cocoa, Fx.brick, 12, 0.384);
        k.post(u, 0.528, 0, 0.416, 0.131, cream, Fx.limestone, 12);
        k.post(u, 0.657, 0, 0.297, 0.195, duck, Fx.lacquer, 9, 0.215);
        k.post(u, 2.981, 0, 0.266, 0.153, duck, Fx.lacquer, 9);
        k.oval(u, 4.678, 0, 0.758, 0.931, 0.758, duck, Fx.lamp, 13, 8);
        k.rod([u, 2.826, 0], [u * 0.651, 3.978, 0], 0.102, teal, Fx.lacquer, 8);
        g.lamp(x + dx * d, z + dz * d, 8.421, 0xffb464, 0.446);
      }
      k.box(0, 3.906, 0, 2 * r + 0.619, 0.346, 0.296, teal, Fx.lacquer);
      k.box(0, 4.158, 0, 2 * r + 0.677, 0.193, 0.359, mint, Fx.lacquer);
      k.box(0, 4.391, 0, 5.971, 1.312, 0.484, teal, Fx.lacquer);
      k.box(0, 4.991, 0, 5.943, 0.081, 0.502, cream, Fx.lamp);
      for (const a of [0, PI]) {
        k.local(0, 0, 0, a, () => {
          raisedLetters(k, "PAWPRINT", 0, 4.396, 0.253, 0.594, cream, 0.932, Fx.white);
          for (const d of [-1, 1]) pawBadge(k, 2.511 * d, 4.381, 0.219, 0.469, duck, Fx.lamp);
        });
      }
    }),
  );
}

function biscuits(k: Kit, count: number, c: number) {
  for (let i = 0; i < count; i++) {
    k.local(0, 0.052 * i, 0, 0.175 * sin(i * 1.514), () => {
      k.box(0, 0.021, 0, 0.259, 0.041, 0.107, c, Fx.satin);
      for (const d of [-1, 1]) {
        for (const e of [-1, 1]) k.post(0.113 * d, 0, 0.053 * e, 0.061, 0.044, c, Fx.satin, 9);
      }
      for (let j = -1; j <= 1; j++) k.post(j * 0.058, 0.042, 0, 0.009, 0.003, cocoa, Fx.satin, 6);
    });
  }
}

function barkery(s: Scenery) {
  const g = new Grounds(s, 2853.711, 417.769);
  g.draw((k) => {
    k.post(0, 0.023, 0, 3.448, 0.033, 0xe1b786, Fx.cobble, 26);
    k.box(0, 0.754, 0, 3.174, 0.839, 1.619, pumpkin, Fx.lacquer);
    k.box(0, 0.399, 0, 3.247, 0.172, 1.646, cream, Fx.lacquer);
    k.box(0, 1.213, 0, 3.567, 0.138, 1.913, cocoa, Fx.woodgrain);
    k.box(0, 1.267, 0, 3.591, 0.051, 1.931, duck, Fx.lacquer);
    for (const d of [-1, 1]) {
      k.box(1.432 * d, 1.876, 0, 0.113, 2.328, 0.171, cream, Fx.lacquer);
      k.rod([1.423 * d, 2.133, 0], [1.434 * d, 2.796, 1.218], 0.053, teal, Fx.lacquer, 7);
      k.box(1.434 * d, 2.03, 0.153, 0.161, 0.296, 0.344, mint, Fx.lacquer);
      k.oval(1.434 * d, 2.411, 0.417, 0.231, 0.296, 0.231, cream, Fx.lamp, 9, 7);
      k.rod([1.434 * d, 2.792, 0.417], [1.434 * d, 2.493, 0.417], 0.016, teal);
      k.rod([1.187 * d, 0.412, -1.06], [1.187 * d, 0.412, 1.065], 0.053, steel, Fx.chrome, 8);
      for (const h of [-1, 1]) {
        k.local(1.187 * d, 0.417, h * 0.958, 0, () =>
          k.pitch(0, PI / 2, () => {
            k.post(0, -0.077, 0, 0.379, 0.154, ink, Fx.rubber, 20);
            k.post(0, -0.086, 0, 0.311, 0.172, cream, Fx.lacquer, 20);
            k.post(0, -0.096, 0, 0.223, 0.192, teal, Fx.lacquer, 18);
            k.post(0, -0.112, 0, 0.127, 0.224, duck, Fx.chrome, 15);
          }),
        );
      }
    }
    for (let i = -5; i <= 5; i++) {
      const x = i * 0.397,
        col = i % 2 ? cream : pumpkin;
      for (const d of [-1, 1]) {
        k.box(x, 2.994, 0.618 * d, 0.398, 0.119, 1.397, col, Fx.satin, d * 0.284);
        k.oval(x, 2.699, 1.264 * d, 0.404, 0.253, 0.129, col, Fx.satin, 11, 6);
      }
    }
    k.rod([-2.223, 3.201, 0], [2.223, 3.201, 0], 0.066, cocoa, Fx.lacquer, 9);
    k.box(0, 3.387, 0.451, 3.781, 0.717, 0.18, teal, Fx.lacquer);
    raisedLetters(k, "BARKERY", 0, 3.397, 0.557, 0.447, cream, 0.843, Fx.lamp);
    for (const d of [-1, 1]) pawBadge(k, 1.536 * d, 3.379, 0.557, 0.349, duck, Fx.lamp);
    k.box(0, 0.824, 0.816, 1.413, 0.486, 0.062, cream, Fx.lacquer);
    raisedLetters(k, "TREATS", 0, 0.841, 0.861, 0.206, cocoa, 0.922, Fx.paint);
  });
  g.detail(0, 0, 95, (k) => {
    for (let i = -1; i <= 1; i++) {
      const x = 0.861 * i;
      k.box(x, 1.351, 0.562, 0.767, 0.079, 0.61, cream, Fx.porcelain);
      for (let j = 0; j < 4; j++) {
        k.local(x + 0.179 * (j % 2 ? 1 : -1), 1.39, 0.546 + (j > 1 ? 0.135 : -0.135), 0, () =>
          biscuits(k, 2 + ((i + j + 1) % 3), [0xf0bc72, 0xcf8544, 0xeb9955][i + 1]),
        );
      }
      k.local(x, 1.512, 0.881, 0, () => {
        k.box(0, 0, 0, 0.342, 0.236, 0.028, teal, Fx.lacquer);
        raisedLetters(k, ["S", "M", "L"][i + 1], 0, 0, 0.018, 0.153, cream, 0.82, Fx.white);
      });
    }
    for (const d of [-1, 1]) {
      k.post(d * 1.52, 1.306, 0.653, 0.141, 0.384, 0xdc9962, Fx.wicker, 11);
      for (let j = 0; j < 4; j++)
        k.oval(
          1.51 * d + 0.074 * cos(j * 1.73),
          1.789,
          0.666 + 0.073 * sin(j * 1.73),
          0.073,
          0.437,
          0.065,
          0xeca854,
          Fx.satin,
          8,
          6,
          0.122,
          j,
          -0.219,
        );
      k.post(d * 1.186, 1.301, -0.464, 0.189, 0.557, mint, Fx.lacquer, 13);
      k.post(d * 1.186, 1.849, -0.464, 0.193, 0.111, duck, Fx.lacquer, 13);
      pawBadge(k, d * 1.186, 1.561, -0.277, 0.214, cream);
    }
    k.local(0, 0.066, -1.156, PI, () => person(k, 55113, "serve"));
    k.local(0.762, 0.065, 1.904, -0.29, () => person(k, 3171, "stand"));
    k.local(1.448, 0.065, 2.165, 0.311, () => person(k, 6254, "stand"));
  });
  g.solid(0, 0, 3.364, 1.962, 1.344);
  g.solid(0, -1.156, 0.583, 0.561, 1.741);
  g.solid(0.762, 1.904, 0.551, 0.528, 1.754);
  g.solid(1.448, 2.165, 0.566, 0.566, 1.724);
  g.solid(0, 0, 4.284, 2.377, 1.242, 2.562);
  for (const d of [-1, 1]) g.solid(d * 1.429, 0.024, 0.136, 0.151, 2.951);
  g.lamp(0, 1.583, 6.473, 0xffbd6f, 0.472);
  g.finish(352);
}

function spaniel(k: Kit) {
  k.oval(0, 0.672, 0, 1.611, 1.392, 1.224, duck, Fx.lacquer, 17, 11);
  k.oval(0, 0.618, 0.296, 1.218, 1.132, 0.937, cream, Fx.lacquer, 14, 9);
  k.oval(0, 1.197, 0.026, 1.629, 0.423, 1.314, pumpkin, Fx.lacquer, 18, 9);
  pawBadge(k, 0, 1.184, 0.693, 0.37, teal, Fx.lacquer);
  k.oval(0, 1.932, 0, 2.084, 1.782, 1.723, duck, Fx.lacquer, 23, 15);
  k.oval(0, 2.255, 0.674, 0.325, 0.923, 0.364, cream, Fx.lacquer, 13, 9, 0.423);
  k.oval(0, 1.589, 0.771, 0.811, 0.484, 0.517, ink, Fx.lacquer, 15, 8);
  for (const d of [-1, 1]) {
    k.oval(d * 1.071, 1.876, 0.034, 0.762, 1.601, 0.906, cocoa, Fx.lacquer, 15, 11, 0.071, 0.029, d * 0.221);
    k.oval(d * 0.455, 2.077, 0.721, 0.281, 0.353, 0.245, ink, Fx.lacquer, 12, 9, 0.102, d * 0.422);
    k.oval(d * 0.455 - 0.043, 2.143, 0.831, 0.083, 0.086, 0.064, cream, Fx.lamp, 8, 6);
    k.oval(d * 0.544, 1.834, 0.684, 0.436, 0.208, 0.163, 0xff9570, Fx.lacquer, 11, 6, 0.017, d * 0.573);
    k.oval(d * 0.232, 1.817, 0.752, 0.626, 0.486, 0.673, cream, Fx.lacquer, 15, 9, 0.219);
    k.oval(d * 0.572, 0.473, 0.418, 0.556, 0.744, 0.533, duck, Fx.lacquer, 13, 8, 0.291);
    k.oval(d * 0.541, 0.257, 0.622, 0.621, 0.358, 0.614, cream, Fx.lacquer, 12, 7);
    for (let j = -1; j <= 1; j++)
      k.oval(d * 0.547 + 0.157 * j, 0.219, 0.824, 0.202, 0.229, 0.251, cream, Fx.lacquer, 9, 6);
  }
  k.oval(0, 1.952, 1.044, 0.446, 0.266, 0.254, ink, Fx.lacquer, 12, 7);
  k.oval(-0.067, 1.984, 1.166, 0.119, 0.046, 0.029, cream, Fx.lamp, 8, 5);
  k.oval(0, 1.473, 0.894, 0.372, 0.211, 0.31, pumpkin, Fx.lacquer, 13, 8);
}

function petSpring(s: Scenery) {
  const g = new Grounds(s, petFountain.x, petFountain.z);
  g.draw((k) => {
    k.post(0, 0.013, 0, 5.054, 0.052, 0xeec88b, Fx.cobble, 32);
    k.post(0, 0.035, 0, 3.448, 0.29, teal, Fx.tile, 32);
    k.post(0, 0.297, 0, 3.537, 0.21, cream, Fx.limestone, 32);
    k.post(0, 0.49, 0, 3.288, 0.034, 0x31c4cd, Fx.pool, 32);
    k.post(0, 0.511, 0, 1.42, 0.468, teal, Fx.tile, 22);
    k.post(0, 0.891, 0, 1.523, 0.175, duck, Fx.lacquer, 22);
    k.local(0, 1.021, 0, -0.75, () => spaniel(k));
    for (let i = 0; i < 14; i++) {
      const a = (TAU * i) / 14;
      k.local(0, 0, 0, a, () => {
        k.post(0, 0.468, 2.949, 0.153, 0.143, teal, Fx.lacquer, 10, 0.111);
        k.post(0, 0.585, 2.949, 0.086, 0.097, cream, Fx.lamp, 9);
        k.post(0, 0.514, 2.161, 0.201, 0.061, 0x9ee8ee, Fx.cascade, 10);
      });
    }
    for (const d of [-1, 1]) {
      k.local(0, 0, 0, (d * PI) / 2, () => {
        k.post(0, 0.044, 3.851, 0.61, 0.222, teal, Fx.lacquer, 18, 0.516);
        k.post(0, 0.251, 3.851, 0.523, 0.072, duck, Fx.lacquer, 18);
        k.post(0, 0.321, 3.851, 0.442, 0.014, 0x4dbfde, Fx.pool, 18);
        k.rod([0, 0.498, 3.321], [0, 0.498, 3.652], 0.059, steel, Fx.chrome);
        k.post(0, 0.331, 3.634, 0.031, 0.167, 0x8fe1f1, Fx.cascade);
      });
      g.solid(d * 3.851, 0, 1.16, 1.222, 0.388);
    }
  });
  g.detail(0, 0, 103, (k) => {
    for (let j = 0; j < 14; j++) {
      const a = (j * TAU) / 14;
      const point = (i: number): V => {
        const t = i / 10,
          r = 2.949 - 0.788 * t;
        return [sin(a) * r, 0.633 - 0.097 * t + (j % 2 ? 2.197 : 1.162) * t * (1 - t), cos(a) * r];
      };
      for (let i = 0; i < 10; i++) k.rod(point(i), point(i + 1), 0.023, 0x72dcf3, Fx.cascade, 6, 0.018, false);
    }
    k.local(0, 0, 0, -0.75, () => {
      const p = (t: number): V => [0, 2.613 - 2.066 * t * t + 0.297 * t * (1 - t), 0.911 + t * 1.761];
      for (let j = 0; j < 18; j++) k.rod(p(j / 18), p((j + 1) / 18), 0.066, 0x98eef9, Fx.cascade, 8, 0.062, false);
      k.oval(...p(1), 0.479, 0.169, 0.353, 0xddffff, Fx.cascade, 11, 6);
    });
  });
  g.solid(0, 0, 6.807, 3.111, 0.618);
  g.solid(0, 0, 4.776, 5.333, 0.618);
  g.solid(0, 0, 3.031, 6.876, 0.618);
  g.solid(0, 0, 2.978, 3.061, 3.99);
  g.lamp(-1.167, 1.684, 8.443, 0xffca71, 0.584);
  g.lamp(1.862, -1.054, 6.649, 0x8ff5ff, 0.317);
  g.finish(371);
}

const lights = [
  [2829.504, 418.243],
  [2840.864, 429.802],
  [2856.744, 427.566],
  [2870.698, 429.454],
  [2910.207, 436.551],
  [2925.884, 430.723],
  [2940.314, 436.371],
  [2813.746, 371.355],
  [2828.928, 363.946],
  [2839.102, 376.35],
  [2855.06, 380.382],
  [2860.432, 395.893],
  [2910.261, 395.489],
  [2918.975, 405.611],
  [2863.395, 415.536],
  [2820.304, 382.122],
  [2815.542, 396.05],
  [2841.648, 414.202],
  [2838.449, 401.173],
  [2895.989, 364.531],
  [2893.632, 377.899],
  [2872.281, 376.257],
  [2870.737, 360.928],
  [2914.015, 381.044],
];
function bicycleStand(g: Grounds, x: number, z: number) {
  g.detail(x, z, 114, (k) => {
    for (let i = -1; i <= 1; i++) {
      k.local(i * 0.776, 0, 0.171 * (i % 2), -0.138, () => bicycle(k, [teal, duck, pumpkin][i + 1], i === 0));
      for (const d of [-1, 1]) k.post(i * 0.776 + 0.317 * d, 0.017, -0.527, 0.031, 0.941, steel, Fx.chrome, 7);
      k.rod([i * 0.776 - 0.316, 0.958, -0.527], [i * 0.776 + 0.316, 0.958, -0.527], 0.031, steel, Fx.chrome, 7);
    }
  });
  g.solid(x, z, 2.573, 2.13, 1.177);
}
export function pawprintGrove(s: Scenery) {
  barkery(s);
  petSpring(s);
  const g = new Grounds(s, 0, 0);
  entrance(g, 2813.414, 421.296, 3.833, -PI / 2);
  entrance(g, 2831.839, 449.45, 4.033, 0);
  for (const [i, [x, z]] of lights.entries()) g.post(x, z, teal, i % 3 === 1 ? 0xffb75f : 0xffde99, 3.908);
  for (const [x, z, a] of [
    [2813.234, 410.639, PI / 2],
    [2816.238, 381.474, PI / 2],
    [2827.227, 394.471, -PI / 2],
    [2862.318, 440.123, PI],
    [2873.351, 362.531, 0],
    [2921.794, 383.123, PI / 2],
    [2890.333, 440.23, PI / 2],
    [2856.94, 378.262, -PI / 2],
  ]) {
    g.seat(x, z, a);
    if (x < 2850 || z < 368) g.sitter(x, z, a);
  }
  bicycleStand(g, 2841.036, 439.624);
  bicycleStand(g, 2910.726, 442.835);
  for (const [i, [x, z, color]] of [
    [2832.48, 410.661, pumpkin],
    [2931.251, 422.614, teal],
    [2882.323, 384.036, duck],
    [2881.438, 444.248, teal],
    [2827.533, 434, duck],
    [2942.391, 432, pumpkin],
  ].entries()) {
    const sign = i % 2 ? 1 : -1;
    picnic(g, x, z, color, 0.083 * sign);
    g.draw((k) => k.local(x - 1.518 * sign, 0.045, z - 0.746, 0, () => parasol(k, color, 2.723, 1.927)));
    g.solid(x - 1.518 * sign, z - 0.746, 0.183, 0.182, 2.838);
    g.detail(x, z, 81, (k) => {
      k.local(-sign * 1.196, -0.732, 0.162, -sign * 1.687, () => person(k, 33721 + i * 73, "picnic"));
      if (i % 3 !== 0) k.local(0.397, -0.732, -0.945, PI + 0.345 * sign, () => person(k, 6761 + i * 129, "picnic"));
    });
    g.solid(x - sign * 1.196, z + 0.162, 0.791, 0.694, 1.186);
    if (i % 3 !== 0) g.solid(x + 0.397, z - 0.945, 0.783, 0.691, 1.169);
  }
  g.finish(524);
}
