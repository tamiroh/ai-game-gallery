import { type Stage, Ink, pose, cable } from "./stage";
import type { Kit } from "../kit";
import type { Matrix4 } from "three";
import { TAU, dice } from "../map";
import { ivory, ink, butter, label } from "./relics";
import { enamel } from "./boardwalk-signs";
const { PI, cos, sin } = Math;
const red = 0xd63128,
  navy = 0x25344c,
  green = 0x79e7da,
  honey = 0xf47e42,
  rust = 0x804132;
function soda(k: Kit, title: number, paint: number, r: () => number) {
  k.box(0, 1.061, 0, 1.51, 2.013, 0.734, paint, Ink.lacquer);
  k.box(0, 1.517, 0.392, 1.426, 0.994, 0.186, navy, Ink.grille);
  k.front(0, 1.514, 0.49, 1.317, 0.931, 0xe7cc93, Ink.luminous);
  k.box(-0.171, 0.842, 0.393, 0.904, 0.254, 0.111, ink);
  k.front(-0.171, 0.841, 0.454, 0.871, 0.216, 0xffffff, title);
  k.box(0.487, 0.813, 0.398, 0.291, 0.364, 0.125, ink, Ink.grille);
  k.front(0.487, 0.902, 0.463, 0.177, 0.078, green, Ink.neon);
  k.rod([0.452, 0.781, 0.461], [0.452, 0.781, 0.496], 0.051, butter, Ink.shine, 8);
  k.box(-0.09, 0.341, 0.382, 1.03, 0.293, 0.091, navy);
  k.front(-0.09, 0.339, 0.434, 0.958, 0.221, ink, Ink.black);
  for (let j = 0; j < 3; j++) {
    const y = 1.101 + j * 0.304;
    k.box(0, y, 0.545, 1.319, 0.064, 0.134, navy, Ink.shine);
    for (let i = 0; i < 8; i++) {
      const x = -0.578 + i * 0.166;
      const tint = [honey, red, navy, green, 0x7b3461][Math.floor(r() * 5)];
      k.post(x, y + 0.048, 0.557, 0.054, 0.179, tint, Ink.lacquer, 6);
      k.post(x, y + 0.196, 0.557, 0.046, 0.056, ivory, Ink.porcelain, 6);
      k.front(x, y, 0.616, 0.083, 0.033, i % 3 ? green : 0xff381f, Ink.neon);
    }
  }
  for (const j of [-1, 1]) k.box(0.526 * j, 0.107, 0, 0.187, 0.227, 0.725, navy);
}
function machines(s: Stage) {
  const sodas: Matrix4[][] = [[], []];
  const r = dice(7148);
  const sign = label(s, "COLA", "", ivory, red, 4, true);
  const k = s.k;
  const sites = [
    [6.877, 112.896, -1],
    [-6.815, 116.501, 1],
    [-6.92, 80, 1],
    [6.911, 44.917, -1],
    [20.195, 76.616, 1],
    [-20.11, 62.617, -1],
    [36.667, 51.616, 1],
    [-36.714, 127.444, -1],
    [-36.991, 87.262, -1],
    [36.846, 101.713, 1],
    [57.956, 112.14, 1],
    [-57.868, 98.922, -1],
    [-84.271, 78, -1],
    [84.271, 84, 1],
    [60, 61, -1],
    [-60, 61, 1],
    [9.742, 147, -1],
    [-8.628, 149.127, 1],
  ];
  sites.forEach(([x, z, d], i) => {
    const yaw = (PI / 2) * d;
    sodas[i % 2].push(pose(x, 0.121, z, yaw));
    s.wall(x + 0.08 * d, z, 0.961, 1.485);
    s.light(x + 1.046 * d, 1.771, z, 6.527, i % 2 ? 0xff9574 : 0x91fff3, 1.914, i % 2 ? 0.11 : 0.321);
    if (i < 4 || i % 3 === 0) return;
    k.local(x, 0.121, z, yaw, () => {
      k.post(1.19, 0, 0, 0.312, 1.044, navy, Ink.grille, 9);
      k.post(1.19, 1.023, 0, 0.344, 0.192, ivory, Ink.lacquer, 10, 0.239);
      k.post(1.19, 1.214, 0, 0.177, 0.014, ink, Ink.black, 9);
      k.post(1.19, 0.74, 0, 0.321, 0.072, green, Ink.luminous, 9);
    });
    s.post(x, z - d * 1.19, 0.327);
  });
  sodas.forEach((set, i) => s.copies((k) => soda(k, sign, i ? red : 0xb9d9d6, r), set).layers.set(1));
  s.flush();
}

function rope(s: Stage) {
  const k = s.k,
    r = dice(5964);
  const shades = [0xd47478, 0xffebcd, 0x558697, 0xe8d0ab, 0x68446a, 0xff7141];
  for (const d of [-1, 1]) {
    for (const [x1, x2] of [
      [19.47, 26.168],
      [56.988, 66.9],
    ]) {
      for (const n of [46, 51, 78, 82, 103, 118, 122, 135]) {
        if (x1 > 50 && (n === 78 || n === 82 || n === 118 || n === 122)) continue;
        const h = 4.871 + r() * 0.978;
        const offset = r() * 2.26 - 1.13;
        const sag = 0.841 + 0.117 * r();
        cable(k, [x1 * d, h, n], [x2 * d, h, n + offset], sag, 0.021, iron, 0, 8);
        const count = x1 > 50 ? 8 : 5;
        for (let i = 1; i < count; i++) {
          const size = 0.71 + 0.371 * r();
          const u = i / count,
            a = (x1 + (x2 - x1) * u) * d,
            y = h - 4 * sag * u * (1 - u),
            z = n + u * offset;
          const color = shades[Math.floor(r() * shades.length)];
          const cloth = (u: number, v: number): [number, number, number] => [
            a + 0.766 * (u - 0.5),
            y - size * (1 - v),
            z + 0.073 * sin(u * 14.31) + 0.182 * (1 - v),
          ];
          k.sheet(4, 2, cloth, (_, v) => (v === 0 && i % 2 === 1 ? ivory : color), Ink.cloth);
          for (const sign of [-1, 1]) k.box(a + sign * 0.29, y, z, 0.071, 0.183, 0.072, butter, Ink.lacquer);
        }
      }
    }
  }
  s.flush()?.layers.set(1);
}
const iron = 0x212032;
function markings(s: Stage) {
  const k = s.k;
  const covers = [];
  for (const d of [-1, 1]) {
    for (const x of [41, 60.942, 87]) {
      for (const z of [53.331, 66.741, 76.089, 100.24, 117.67, 135.38]) {
        if (x === 41 && z > 119) continue;
        covers.push(pose((x - 0.826) * d, 0.109, z));
      }
    }
    for (const z of [39.374, 93.117]) {
      for (let i = 0; i < 8; i++) k.flat(7.936 * d, 0.103, z + (i - 3.5) * 0.684, 2.461, 0.391, 0xd1b8a7, Ink.asphalt);
      for (const j of [-1, 1]) {
        k.flat(47.733 * d, 0.101, z + 2.949 * j, 75.043, 0.128, 0xe3bd92, Ink.wet);
        for (const u of [27.61, 52.09, 73.38]) {
          k.flat(u * d, 0.109, z + 3.726 * j, 3.14, 0.472, navy, Ink.grille);
        }
      }
      for (let i = 0; i < 14; i++) k.flat(d * (10.747 + 5.631 * i), 0.111, z, 2.242, 0.102, 0xeb9843, Ink.shine);
    }
    for (const u of [39.117, 42.883]) {
      k.flat(u * d, 0.113, 80, 0.097, 75.97, 0xe0c9ab, Ink.lacquer);
    }
  }
  s.copies((k) => {
    k.post(0, 0, 0, 0.514, 0.025, iron, Ink.shine, 16);
    k.post(0, 0.022, 0, 0.431, 0.016, rust, Ink.grille, 14);
    for (let j = 0; j < 8; j++)
      k.post(0.47 * sin((TAU * j) / 8), 0.027, 0.47 * cos((TAU * j) / 8), 0.026, 0.014, ivory, Ink.shine, 5);
  }, covers).layers.set(1);
  s.flush()?.layers.set(1);
}
function quay(s: Stage) {
  const k = s.k;
  const benches: Matrix4[] = [],
    posts: Matrix4[] = [],
    lanterns: Matrix4[] = [];
  for (const d of [-1, 1]) {
    for (let j = 0; j < 11; j++) {
      const x = d * (11.67 + j * 17.774);
      const z = j % 2 === 0 ? 35.643 : 28.473;
      if (x > -152 && x < -135) continue;
      lanterns.push(pose(x, 0, z));
      s.post(x, z, 0.147);
      s.light(x, 3.481, z, 9.162, j % 2 ? green : 0xff9173, 3.327);
      const u = x + 2.483 * d;
      if (j % 3 === 0 || j === 7) continue;
      benches.push(pose(u, 0.143, z));
      s.wall(u, z, 3.162, 0.861);
    }
    for (let j = 0; j < 22; j++) {
      const x = (6.721 + j * 8.563) * d;
      if ((x > 110 && x < 128) || (x < -133 && x > -149)) continue;
      posts.push(pose(x, 0.162, 27.418));
      s.post(x, 27.418, 0.156);
    }
  }
  s.copies((k) => {
    k.post(0, 0, 0, 0.17, 0.761, iron, Ink.lacquer);
    k.post(0, 0.721, 0, 0.247, 0.163, honey, Ink.neon);
    k.post(0, 0.852, 0, 0.202, 0.086, ink, Ink.lacquer);
  }, posts);
  s.copies((k) => {
    k.post(0, 0, 0, 0.169, 4.414, navy, Ink.lacquer);
    k.post(0, 0.224, 0, 0.308, 0.612, red, Ink.lacquer);
    k.post(0, 3.532, 0, 0.346, 0.423, rust, Ink.shine);
    k.post(0, 3.946, 0, 0.476, 0.988, butter, Ink.neon, 8, 0.29);
    k.post(0, 4.911, 0, 0.592, 0.366, navy, Ink.lacquer, 8, 0.116);
  }, lanterns);
  s.copies((k) => {
    for (let i = 0; i < 4; i++) k.box(0, 0.46, 0.178 * i - 0.318, 3.116, 0.117, 0.143, rust, Ink.bark);
    for (let i = 0; i < 3; i++) k.box(0, 0.681 + 0.167 * i, 0.357, 3.142, 0.128, 0.139, red, Ink.bark);
    for (const d of [-1, 1]) {
      k.box(1.253 * d, 0.217, 0, 0.137, 0.476, 0.723, iron);
      k.box(1.253 * d, 0.751, 0.329, 0.127, 0.73, 0.156, iron);
    }
  }, benches);
  for (const d of [-1, 1]) {
    const x = 95.836 * d;
    k.box(x, 0.081, 19.144, 2.771, 0.241, 17.972, rust, Ink.bark);
    k.box(x, 0.224, 13.113, 9.772, 0.196, 6.238, rust, Ink.bark);
    for (const j of [-1, 1]) {
      k.post(x + 4.448 * j, 0, 10.42, 0.247, 1.83, rust, Ink.bark);
      k.post(x + 4.448 * j, 1.432, 10.42, 0.264, 0.266, ivory, Ink.luminous);
      s.post(x + 4.448 * j, 10.42, 0.256);
    }
    const print = enamel(s, d > 0 ? 0 : 7, true);
    k.box(x + 1.164 * d, 1.422, 19.964, 0.1, 2.862, 0.129, navy, Ink.lacquer);
    k.front(x + 1.164 * d, 2.168, 20.062, 1.173, 1.173, 0xffffff, print.tile);
    s.post(x + 1.164 * d, 19.964, 0.111);
  }
  const before = s.floor;
  s.floor = (x, z, y) => {
    const dist = Math.abs(Math.abs(x) - 95.836);
    if (dist < 4.886 && Math.abs(z - 13.113) < 3.119) return 0.322;
    if (dist < 1.385 && z > 10.16 && z < 27.4) return 0.201;
    return before(x, z, y);
  };
  s.flush();
}

export function sideStreets(s: Stage) {
  machines(s);
  rope(s);
  markings(s);
  quay(s);
}
