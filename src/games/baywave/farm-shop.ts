import * as T from "three";
import { Grounds } from "./grounds";
import { Fx, Kit, tone, type V } from "./kit";
import { walkway, lawn } from "./landscape";
import { dice, height, irrigation, watering, TAU } from "./map";
import { raisedLetters } from "./raised-letters";
import type { Scenery } from "./scenery";
import { bicycle } from "./streetlife";

const wood = 0xb56d3e,
  oak = 0xe99d57,
  bark = 0x694237,
  white = 0xffedb4,
  navy = 0x283345;
const leaf = 0x588b3a,
  forest = 0x13634a,
  seed = 0x794129,
  yellow = 0xffbc22,
  scarlet = 0xf34821;
const amberLight = 0xffdb94;
const fruit = [0xe72b22, 0xf78823, 0x9ac837, 0xfcca29, 0x7ba65a, 0x654288, 0x5e802c, 0xf1b982];
const { sin, cos, PI } = Math;

export function crate(k: Kit, id: number) {
  const tint = id % 3 === 1 ? forest : wood;
  k.box(0, 0.089, 0, 1.343, 0.161, 0.969, tint, Fx.deck);
  for (const d of [-1, 1]) {
    for (const v of [-1, 1]) k.box(0.633 * d, 0.213, v * 0.452, 0.098, 0.427, 0.091, oak, Fx.woodgrain);
    for (let i = 0; i < 2; i++) {
      k.box(0, 0.133 + i * 0.187, d * 0.483, 1.334, 0.136, 0.057, tint, Fx.woodgrain);
      k.box(d * 0.664, 0.147 + i * 0.187, 0, 0.059, 0.119, 0.974, tint, Fx.woodgrain);
    }
  }
  const n = id === 4 ? 3 : 5,
    m = id === 4 ? 2 : 3;
  const r = dice(id * 578 + 113);
  for (let j = 0; j < n * m; j++) {
    const dx = j % n,
      x = ((dx + 0.5) / n - 0.5) * 1.239;
    const z = ((Math.floor(j / n) + 0.5) / m - 0.5) * 0.83;
    const scale = 0.95 + 0.139 * r();
    const d = (1.271 / n) * scale,
      h = d * (id === 4 ? 0.916 : id === 5 ? 1.389 : 0.972);
    const c = tone(fruit[id], 0.833 + 0.254 * r());
    const y = 0.223 + h * 0.319 + 0.017 * r();
    k.oval(x, y, z, d, h, d, c, Fx.paint, 7, 5, r() - 0.5, j, r() - 0.5);
    if (id === 7) continue;
    k.oval(x, y + h * 0.49, z, 0.081, 0.063, 0.096, forest, Fx.paint, 5, 3);
    if (id === 4)
      for (const m of [-1, 1])
        k.oval(x + m * 0.116, y + 0.084, z, 0.079, 0.232, 0.257, forest, Fx.paint, 6, 4, 0, 0, -m * 0.389);
  }
  k.box(0, 0.239, 0.519, 0.453, 0.242, 0.032, white);
  for (let j = -1; j <= 1; j++) k.box(0.079 * j, 0.235, 0.541, 0.055, 0.099 - 0.036 * cos(id * j), 0.026, navy);
}
export function scales(k: Kit) {
  k.box(0, 0.151, 0, 0.663, 0.291, 0.581, scarlet, Fx.lacquer);
  k.post(0, 0.261, 0, 0.212, 0.573, scarlet, Fx.lacquer);
  k.rod([0, 0.432, 0], [0, 0.432, 0.263], 0.326, forest, Fx.chrome, 16);
  k.rod([0, 0.432, 0.263], [0, 0.432, 0.279], 0.277, white, Fx.paint, 16);
  for (let j = 0; j < 16; j++) {
    const a = (j * TAU) / 16;
    k.box(0.228 * sin(a), 0.432 + 0.228 * cos(a), 0.288, 0.019, 0.055, 0.013, navy, Fx.paint, 0, 0, -a);
  }
  k.rod([0, 0.431, 0.306], [0.14, 0.553, 0.306], 0.022, scarlet, Fx.paint, 5);
  k.post(0, 0.826, 0, 0.312, 0.121, 0xb8ab96, Fx.chrome, 14, 0.477);
  for (let j = 0; j < 3; j++)
    k.oval(0.173 * sin(2 * j), 1.029, 0.174 * cos(2 * j), 0.313, 0.257, 0.333, fruit[j], Fx.paint, 8, 5);
}
function food(g: Grounds, x: number, z: number) {
  for (const d of [-1, 1]) {
    g.draw((k) => {
      const a = x + d * 4.682;
      for (const j of [-1, 1]) k.box(a + d * 2.41 * j, 0.416, z, 0.152, 0.821, 1.541, bark, Fx.woodgrain);
      k.box(a, 0.713, z, 5.481, 0.337, 1.613, oak, Fx.deck);
      k.box(a, 0.426, z + 0.722, 5.413, 0.536, 0.136, wood, Fx.deck);
      k.box(a, 0.882, z - 0.523, 5.496, 0.323, 0.679, bark, Fx.woodgrain);
    });
    g.solid(x + d * 4.682, z, 5.518, 1.626, 1.321);
    g.detail(x + d * 4.682, z, 63, (k) => {
      for (let i = 0; i < 4; i++) k.local((i - 1.5) * 1.369, 0.987, 0.171, 0.0, () => crate(k, i + (d > 0 ? 4 : 0)));
      for (let i = -1; i <= 1; i++) {
        const q = i * 1.39;
        k.local(q, 1.114, -0.576, 0, () => {
          k.box(0, 0, 0, 1.314, 0.06, 0.517, wood, Fx.deck);
          for (let j = 0; j < 5; j++) {
            const c = fruit[(i + 8 + (d === 1 ? 5 : 1)) % 8];
            k.post((j - 2) * 0.244, 0.033, 0, 0.107, 0.358, c, Fx.lacquer, 8);
            k.post((j - 2) * 0.244, 0.121, 0, 0.112, 0.143, white, Fx.paint, 8);
            k.post((j - 2) * 0.244, 0.392, 0, 0.116, 0.055, forest, Fx.lacquer, 8);
          }
        });
      }
    });
  }
}
function stand(s: Scenery) {
  const g = new Grounds(s, -430.383, 16.571, 28);
  const tin = 0x9db3a7;
  g.draw((k) => {
    k.flat(0, 0.032, 0, 18.276, 13.799, 0xc4854a, Fx.deck);
    for (const d of [-1, 1]) {
      for (const x of [-8.388, -1.837, 1.837, 8.388]) {
        k.box(x, 1.983, d * 5.541, 0.215, 3.936, 0.223, bark, Fx.woodgrain);
        k.box(x, 0.241, d * 5.541, 0.348, 0.481, 0.357, tin, Fx.stone);
        k.box(x, 4.643, d * 2.831, 0.157, 0.14, 6.506, wood, Fx.woodgrain, 0.249 * d);
        g.solid(x, d * 5.541, 0.348, 0.361, 4.231);
      }
      k.box(0, 3.871, d * 5.624, 17.996, 0.394, 0.272, bark, Fx.woodgrain);
      k.box(0, 3.684, d * 5.623, 17.896, 0.073, 0.337, amberLight, Fx.lamp);
      for (let i = -13; i <= 13; i++) {
        const c = i % 2 ? scarlet : white;
        k.box(0.689 * i, 4.656, d * 3.181, 0.693, 0.13, 6.716, c, Fx.panel, 0.249 * d);
        k.box(0.689 * i, 3.677, d * 6.379, 0.686, 0.493, 0.077, c, Fx.panel);
        k.rod([0.689 * i, 3.433, d * 6.34], [0.689 * i, 3.431, d * 6.414], 0.343, c, Fx.paint, 12);
      }
      k.box(8.371 * d, 3.937, 0, 0.253, 0.351, 11.734, wood, Fx.woodgrain);
      k.box(8.371 * d, 4.586, 0, 0.198, 1.397, 0.226, wood);
      k.local(0, 4.766, d * 6.416, d > 0 ? 0 : PI, () => {
        k.box(0, 0, 0, 10.667, 1.789, 0.233, forest, Fx.woodgrain);
        for (const m of [-1, 1]) {
          k.box(0, 0.858 * m, 0.118, 10.821, 0.12, 0.136, oak, Fx.woodgrain);
          k.box(m * 5.368, 0, 0.118, 0.123, 1.838, 0.151, oak, Fx.woodgrain);
          k.oval(4.508 * m, -0.087, 0.148, 0.851, 0.736, 0.295, scarlet, Fx.lacquer, 12, 6);
          for (const j of [-1, 1])
            k.oval(4.526 * m + j * 0.162, 0.331, 0.131, 0.46, 0.177, 0.134, 0x9cba36, Fx.paint, 7, 5, 0, 0, j * 0.46);
        }
        raisedLetters(k, "FARM SHOP", 0, 0, 0.141, 0.832, white, 1.062, Fx.lamp);
      });
      k.local(d * 8.406, 0, 0, (d * PI) / 2, () => {
        for (let i = -2; i <= 2; i++) {
          const c = i % 2 === 0 ? white : forest;
          k.box(i * 1.249, 3.477, 0.174, 1.222, 0.977, 0.078, c, Fx.silk);
          k.front(i * 1.249, 3.487, 0.221, 0.941, 0.344, 0xffffff, Fx.sign + (i % 2 === 0 ? 14 : 17));
        }
      });
    }
    k.box(0, 5.487, 0, 18.612, 0.197, 0.227, forest);
    k.box(6.367, 0.562, -3.871, 3.873, 1.013, 1.428, wood, Fx.deck);
    k.box(6.366, 1.122, -3.871, 3.958, 0.166, 1.584, oak, Fx.woodgrain);
  });
  food(g, 0, 3.081);
  g.solid(6.366, -3.871, 3.967, 1.566, 1.689);
  g.guest(6.061, -5.134, PI);
  g.guest(-4.862, 4.672, 0.224);
  g.detail(6.366, -3.871, 62, (k) => {
    k.local(-0.918, 1.213, 0, 0, () => scales(k));
    for (let i = -1; i <= 1; i++) {
      k.box(0.842 + i * 0.464, 1.581, 0.074, 0.421, 0.74, 0.464, 0xd9a96c, Fx.wicker);
      k.box(0.842 + i * 0.464, 1.822, 0.075, 0.446, 0.087, 0.496, 0xb5794a);
      for (const d of [-1, 1])
        k.oval(
          0.842 + i * 0.464 + d * 0.109,
          1.99,
          0.084,
          0.184,
          0.441,
          0.178,
          d > 0 ? leaf : scarlet,
          Fx.paint,
          8,
          5,
          0,
          0,
          -d * 0.518,
        );
    }
  });
  g.detail(-5.842, -3.897, 77, (k) => {
    for (let j = -1; j <= 1; j++)
      k.local(j * 1.543, 0.042, 0, 0.132 * j, () => {
        crate(k, j + 3);
        if (j !== 0) return;
        k.local(0, 0.628, 0, -0.392, () => crate(k, 7));
      });
  });
  g.solid(-5.842, -3.897, 4.561, 1.332, 1.168);
  g.lamp(4.032, 0.162, 10.886, amberLight, 0.71);
  g.lamp(-4.61, 0.128, 10.847, amberLight, 0.761);
  g.finish(391);
}

function foliage(k: Kit, x: number, y: number, z: number, a: number, r: number, c: number) {
  const w = 0.189 * r,
    d = 0.464 * r;
  const tip: V = [x + d * sin(a), y + 0.234 * r, z + d * cos(a)];
  const l: V = [x + w * cos(a) + 0.553 * d * sin(a), y + 0.163 * r, z - w * sin(a) + 0.553 * d * cos(a)];
  const u: V = [x - w * cos(a) + 0.553 * d * sin(a), y + 0.163 * r, z + w * sin(a) + 0.553 * d * cos(a)];
  const mid: V = [x + 0.519 * d * sin(a), y + 0.227 * r, z + 0.519 * d * cos(a)];
  for (const [m, n] of [
    [l, mid],
    [mid, u],
  ]) {
    k.quad([x, y, z], n, tip, m, c, Fx.leaf);
    k.quad([x, y, z], m, tip, n, tone(c, 0.777), Fx.leaf);
  }
}
function seedling(kind: number, near: boolean) {
  const k = new Kit();
  if (kind === 0) {
    k.oval(0, 0.331, 0, 0.64, 0.59, 0.637, 0x95bc34, Fx.leaf, near ? 9 : 5, near ? 6 : 4);
    if (near)
      for (let j = 0; j < 11; j++) foliage(k, 0, j * 0.04, 0, j * 2.397, 1.241 - j * 0.056, j % 2 ? leaf : 0x82aa38);
  } else if (kind === 1) {
    k.oval(0, 0.164, 0, 0.327, 0.361, 0.35, 0xf47828, Fx.paint, near ? 7 : 5, 4);
    k.oval(0, 0.457, 0, 0.387, 0.486, 0.443, leaf, Fx.leaf, 6, 4);
    if (near) for (let j = 0; j < 7; j++) foliage(k, 0, 0.247 + 0.039 * j, 0, j * 2.399, 0.841, 0x89b438);
  } else if (kind === 2) {
    k.rod([0, 0, 0], [0.041, 1.981, 0], 0.043, 0x46864b, Fx.leaf, 6);
    if (near)
      for (let j = 0; j < 9; j++)
        foliage(k, 0, 0.132 + 0.191 * j, 0, 2.37 * j, 0.953 + 0.214 * sin(j), j % 2 ? 0x3d732c : 0x5f9c36);
    k.rod([0.041, 1.948, -0.033], [0.041, 1.862, 0.174], 0.223, seed, Fx.paint, near ? 14 : 7);
    if (near) {
      for (let i = 0; i < 15; i++) {
        const a = (i * TAU) / 15;
        k.oval(
          0.041 + 0.283 * sin(a),
          1.934 + 0.289 * cos(a),
          0.107 + 0.087 * cos(a),
          0.163,
          0.354,
          0.077,
          i % 2 === 0 ? yellow : 0xffdc40,
          Fx.leaf,
          6,
          4,
          0.222,
          0,
          -a,
        );
      }
      k.oval(0.041, 1.869, 0.17, 0.357, 0.371, 0.193, 0x6a3730, Fx.paint, 9, 5, 0.173);
    } else k.rod([0.041, 1.972, 0], [0.041, 1.92, 0.097], 0.414, yellow, Fx.leaf, 9);
  } else {
    k.post(0, 0, 0, 0.037, 1.759, leaf, Fx.leaf, 5);
    for (let j = 0; j < 6; j++) {
      const y = 0.346 + 0.202 * j;
      if (near) foliage(k, 0, y, 0, 2.29 * j, 0.953 + j * 0.044, j % 2 ? leaf : 0x469345);
      else if (j % 2 === 0) k.oval(0, y, 0, 0.632, 0.449, 0.523, leaf, Fx.leaf, 5, 3);
      const x = 0.223 * sin(j * 2.15),
        z = 0.223 * cos(j * 2.15);
      const c = j === 5 ? 0xb6c733 : j === 2 ? 0xf96d2e : scarlet;
      k.oval(x, y, z, 0.248, 0.222, 0.249, c, Fx.lacquer, near ? 7 : 5, 4);
      if (near) {
        k.rod([0, y + 0.177, 0], [x, y + 0.1, z], 0.023, leaf, Fx.leaf, 5);
        k.oval(x, y + 0.102, z, 0.152, 0.067, 0.141, forest, Fx.leaf, 5, 3);
      }
    }
  }
  return k.build();
}
export function vegetableBeds(s: Scenery, base: number, source: number) {
  const g = new Grounds(s, 0, 0, base),
    r = dice(source);
  const plots: T.Matrix4[][] = [[], [], [], []];
  function bed(x: number, z: number, w: number, d: number, kind: number, angle = 0) {
    const y = height(x, z),
      t = kind === 2 ? 0.856 : kind === 3 ? 1.031 : kind === 1 ? 0.669 : 0.983;
    const nx = Math.max(1, Math.floor(w / t)),
      nz = Math.max(1, Math.floor(d / t));
    const a = y - g.base;
    g.draw((k) => {
      k.box(x, a + 0.106, z, w, 0.512, d, wood, Fx.woodgrain);
      k.flat(x, a + 0.371, z, w - 0.151, d - 0.169, 0x865138, Fx.rubble);
      for (const sign of [-1, 1]) {
        k.box(x + sign * (w * 0.5 - 0.041), a + 0.301, z, 0.112, 0.291, d, oak, Fx.woodgrain);
        k.box(x, a + 0.301, z + sign * (d * 0.5 - 0.048), w, 0.291, 0.112, oak, Fx.woodgrain);
        if (kind === 3) {
          k.box(x + sign * (w * 0.5 - 0.161), a + 1.36, z, 0.103, 2.101, 0.104, bark);
          k.box(x, a + 1.441 + 0.727 * sign, z, w, 0.054, 0.051, bark);
        }
      }
      for (let j = 0; j < nx; j++)
        k.box(
          x + ((j + 0.5) / nx - 0.5) * (w - 0.27),
          a + 0.379,
          z,
          (w / nx) * 0.642,
          0.055,
          d - 0.216,
          0x673d2c,
          Fx.rubble,
        );
    });
    g.solid(x, z, w, d, kind >= 2 ? 2.109 : 0.887);
    for (let j = 0; j < nx; j++)
      for (let i = 0; i < nz; i++) {
        const u = x + ((j + 0.5) / nx - 0.5) * (w - 0.211) + 0.037 * r();
        const v = z + ((i + 0.5) / nz - 0.5) * (d - 0.213) + 0.058 * r();
        const scale = 0.836 + r() * 0.291;
        const rot = new T.Matrix4().makeRotationY(angle + (kind === 2 ? 0.852 * (r() - 0.5) : TAU * r()));
        rot.scale(new T.Vector3(scale, scale * (1 + 0.127 * cos(i * 4 + j)), scale));
        rot.setPosition(u, y + 0.383, v);
        plots[kind].push(rot);
      }
  }
  const finish = () => {
    for (const [i, list] of plots.entries()) {
      if (list.length) s.instances(seedling(i, true), list, 214, seedling(i, false), i >= 2 ? 71 : 47);
    }
    g.finish(397);
  };
  return { bed, finish };
}
function beds(s: Scenery) {
  const { bed, finish } = vegetableBeds(s, 28, 9416);
  for (let j = 0; j < 4; j++) {
    bed(-450.768, -3.136 + j * 4.318, 10.339, 2.115, [0, 3, 0, 1][j]);
    bed(-450.739, 21.828 + j * 4.714, 10.357, 2.236, [1, 0, 3, 2][j]);
  }
  for (let j = 0; j < 3; j++) {
    bed(-455.136 + 4.396 * j, 51.115, 2.154, 12.957, [3, 1, 0][j]);
    bed(-455.136 + 4.396 * j, 68.819, 2.394, 10.523, [2, 3, 2][j], 1.321);
    bed(-435.682 + j * 5.643, 2.314, 3.412, 5.84, j === 0 ? 3 : j === 1 ? 0 : 1);
  }
  for (const d of [-1, 1]) {
    for (let j = 0; j < 3; j++) bed(-430.269 + 6.456 * d, 44.631 + j * 9.571, 2.493, 5.426, 2, -d * 1.21);
    bed(-430.269 + 5.444 * d, 73.775, 6.333, 2.327, 3);
  }
  finish();
}

function farmLanes(s: Scenery) {
  const g = new Grounds(s, 0, 0, 28);
  lawn(s, -459.859, -9.223, -416.436, 78.863, 0x8fb047);
  lawn(s, -421.786, 23.139, -401.639, 48.176, 0x8baa4a);
  lawn(s, -473.57, 1.837, -458.934, 13.754, 0x8caa4b);
  const lane = (path: number[][], w: number, up: number, main = false) =>
    walkway(s, path, w, main ? Fx.cobble : Fx.sand, main ? 0xc78653 : 0xd8b277, up);
  lane(
    [
      [-440.96, -32.415],
      [-440.932, -12.56],
      [-442.526, -2.59],
      [-442.489, 16.49],
      [-441.896, 38.862],
      [-441.93, 60.989],
      [-441.673, 83.613],
      [-441.418, 100.613],
    ],
    2.855,
    0.067,
    true,
  );
  lane(
    [
      [-423.198, -32.017],
      [-423.018, -11.194],
      [-419.29, -3.84],
      [-418.718, 16.664],
      [-418.513, 31.913],
      [-418.618, 53.466],
      [-419.042, 77.748],
      [-422.451, 85.727],
      [-422.982, 100.136],
    ],
    2.816,
    0.066,
  );
  lane(
    [
      [-459.713, -32.024],
      [-459.65, -12.791],
      [-459.481, -1.478],
      [-459.43, 17.125],
      [-459.234, 41.278],
      [-459.729, 63.455],
      [-459.174, 82.419],
      [-459.113, 100.412],
    ],
    2.678,
    0.064,
  );
  lane(
    [
      [-482.47, 8.709],
      [-469.755, 8.864],
      [-464.736, 11.375],
      [-459.682, 15.324],
      [-455.376, 16.48],
      [-445.17, 16.578],
      [-438.721, 16.574],
      [-430.346, 16.581],
      [-418.703, 16.562],
    ],
    3.258,
    0.087,
    true,
  );
  lane(
    [
      [-459.243, 39.969],
      [-450.65, 39.887],
      [-441.823, 39.521],
      [-430.257, 33.97],
      [-418.555, 33.817],
      [-399.476, 33.717],
      [-383.162, 33.893],
    ],
    3.317,
    0.082,
    true,
  );
  lane(
    [
      [-442.332, 7.815],
      [-431.937, 7.918],
      [-418.792, 7.202],
      [-409.427, 6.876],
      [-383.138, 6.521],
    ],
    2.513,
    0.052,
  );
  lane(
    [
      [-430.288, 7.827],
      [-430.392, 16.564],
      [-430.38, 24.974],
      [-430.327, 34.291],
      [-430.372, 54.31],
      [-430.383, 76.61],
    ],
    2.558,
    0.069,
  );
  lane(
    [
      [-482.834, 74.697],
      [-461.453, 74.944],
      [-454.227, 77.477],
      [-442.234, 77.927],
      [-430.352, 78.377],
      [-419.374, 78.465],
    ],
    2.854,
    0.059,
    true,
  );
  lane(
    [
      [-459.453, 60.794],
      [-450.454, 60.773],
      [-442.321, 60.746],
      [-438.733, 59.133],
      [-435.782, 58.969],
      [-430.79, 58.923],
      [-424.19, 58.974],
      [-421.906, 59.044],
      [-418.524, 62.031],
      [-412.223, 65.949],
      [-383.527, 66.266],
    ],
    2.531,
    0.048,
  );
  lane(
    [
      [-459.382, -7.978],
      [-454.321, -8.568],
      [-441.954, -7.192],
      [-423.61, -6.326],
      [-419.148, -4.068],
    ],
    2.984,
    0.063,
  );
  s.flush(431);
  for (const [x, z, size] of [
    [-468.832, 3.878, 7.983],
    [-473.477, 12.874, 7.414],
    [-464.421, 19.442, 7.433],
    [-462.974, 31.412, 7.312],
    [-436.338, 27.147, 7.578],
    [-424.826, 27.317, 7.385],
    [-414.273, 27.474, 8.813],
    [-403.427, 26.681, 7.132],
    [-407.533, 43.427, 6.67],
    [-414.837, 44.712, 7.416],
    [-399.921, 45.478, 8.891],
    [-424.623, 37.48, 6.922],
    [-437.82, 41.188, 6.921],
    [-422.876, 80.918, 7.984],
    [-437.721, 81.998, 7.431],
  ]) {
    g.tree(x, z, size, 2);
  }
  g.planter(-407.261, 38.916, 7.667, 1.638, wood, true);
  g.seat(-407.68, 37.162, PI);
  g.sitter(-407.68, 37.172, PI);
  g.seat(-434.013, 28.934, PI / 2);
  g.sitter(-434.01, 28.924, PI / 2);
  g.guest(-410.664, 28.369, 1.244);
  g.guest(-409.826, 28.472, -1.726);
  g.solid(-413.276, 40.935, 0.818, 2.124, 1.176);
  g.detail(-413.276, 40.935, 81, (k) => bicycle(k, 0xeb6122, true), 0.079);
  for (const [x, z] of [
    [-445.013, 13.218],
    [-445.11, 36.713],
    [-425.644, 30.223],
    [-438.181, -4.516],
    [-420.827, 38.737],
    [-438.847, 55.284],
    [-414.314, 30.679],
    [-438.412, 69.717],
    [-418.153, -10.148],
    [-445.143, 55.413],
    [-402.779, 69.589],
  ])
    g.post(x, z, forest);
  g.finish(429);
}
function sprinklers(s: Scenery) {
  const k = new Kit();
  const heads = irrigation.map(({ x, z }, i) => {
    const y = height(x, z);
    s.kit.post(x, y + 0.283, z, 0.076, 1.089, forest, Fx.lacquer);
    s.kit.post(x, y + 1.193, z, 0.117, 0.132, 0xe1a335, Fx.chrome);
    for (const d of [-1, 1]) {
      k.rod([0, 0, 0], [d * 0.291, 0.039, 0], 0.044, 0x9faeb3, Fx.chrome);
      k.rod([d * 0.257, 0.034, 0], [d * 0.332, 0.117, 0], 0.064, yellow, Fx.chrome);
    }
    k.post(0, -0.021, 0, 0.126, 0.147, scarlet);
    const mesh = s.view.mesh(k);
    mesh.position.set(x, y + 1.361, z);
    return { x, z, y: y + 1.476, mesh, offset: (i * TAU) / 3.13, spin: i % 2 ? 0.781 : -0.884 };
  });
  s.flush(197);
  k.oval(0, 0, 0, 0.061, 0.08, 0.052, 0x9cdee9, Fx.cascade, 5, 3);
  const spray = new T.InstancedMesh(k.build(), s.view.material, heads.length * 224);
  spray.instanceMatrix.setUsage(T.DynamicDrawUsage);
  spray.frustumCulled = false;
  s.view.scene.add(spray);
  const matrix = new T.Matrix4();
  return (time: number, hour: number, wet: number) => {
    const flow = watering(hour, wet);
    let count = 0;
    const n = s.view.low ? 52 : 112;
    for (const head of heads) {
      const { x, y, z, offset, mesh, spin } = head;
      const range = mesh.position.distanceToSquared(s.view.camera.position);
      mesh.visible = range < 88 ** 2;
      if (!mesh.visible || flow < 0.027) continue;
      mesh.rotation.y = offset + time * spin;
      if (range > 66 ** 2) continue;
      for (let i = 0; i < n; i++) {
        const t = (time + i * 0.618033989) % 1;
        const a = offset + (time - t) * spin + 0.018 * sin(i * 31.32);
        const v = (3.92 + 0.237 * sin(49.71 * i)) * (0.514 + 0.486 * flow);
        const yp = y + t * (v - 4.905 * t);
        if (yp < y - 1.1) continue;
        const d = 0.333 + t * (5.016 + 0.279 * cos(4.869 * i) - 0.297 * t) * flow;
        const u = sin(a) * d,
          w = cos(a) * d;
        const scale = (0.649 + 0.231 * cos(i * 3.875)) * (1 + 0.712 * t);
        for (let j = -1; j <= 1; j += 2) {
          matrix.makeScale(scale, scale, scale);
          matrix.setPosition(x + j * w, yp, z - j * u);
          spray.setMatrixAt(count++, matrix);
        }
      }
    }
    spray.count = count;
    spray.visible = count > 0;
    if (count) spray.instanceMatrix.needsUpdate = true;
  };
}
export function farmShop(s: Scenery) {
  farmLanes(s);
  stand(s);
  beds(s);
  return sprinklers(s);
}
