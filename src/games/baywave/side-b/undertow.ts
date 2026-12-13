import type { Kit } from "../kit";
import { TAU, dice } from "../map";
import { type Stage, Ink, pose, fade, cable } from "./stage";
import { Ensemble } from "./ensemble";
import { ink, ivory, butter } from "./relics";

const { PI, sin, cos, hypot, max } = Math;
const wood = 0x764036,
  wine = 0x752843,
  peach = 0xff8c64,
  cream = 0xffdda6,
  rose = 0xa6344a,
  blue = 0x365875,
  iron = 0x30243b;
const tiles = [0xb73e37, 0x1a5f72, 0x653957];
const paints = [0xeac08f, 0x79aeb4, 0xb67685];
const lots = [
  [-63, -131, 1.356, 1],
  [-44, -119, 0.618, 2],
  [-23, -141, 0.683, 0],
  [0, -127, -0.21, 2],
  [23, -144, -0.834, 1],
  [51, -123, 0.187, 0],
  [74, -109, -0.384, 2],
  [-55, -171, 0.72, 0],
  [-31, -177, -2.362, 1],
  [-8, -165, 0.213, 0],
  [13, -181, 1.831, 2],
  [39, -163, -2.617, 1],
  [68, -164, -0.911, 0],
  [86, -138, -1.659, 1],
];

function house(k: Kit, i: number) {
  const plaster = paints[i],
    tile = tiles[i];
  k.box(0, 2.914, 0, 12.68, 5.734, 10.147, plaster, Ink.bricks);
  k.box(0, 0.227, 0, 12.882, 0.377, 10.331, wood, Ink.bark);
  k.box(0, -0.023, 0, 12.757, 0.137, 10.263, 0xf3b076, Ink.ceiling);
  k.box(0, 5.768, 0, 13.218, 0.266, 10.674, wood, Ink.bark);
  for (const d of [-1, 1]) {
    k.box(3.241 * d, 7.164, 0, 7.861, 0.297, 11.457, tile, Ink.grille, 0, 0, -0.422 * d);
    k.box(6.759 * d, 5.557, 0, 0.367, 0.329, 11.627, iron, Ink.shine);
    k.local(0, 0, 0, d < 0 ? PI : 0, () => {
      k.tri([-6.366, 5.771, 5.08], [6.366, 5.771, 5.08], [0, 8.603, 5.08], plaster, Ink.bricks);
      k.front(0, 6.931, 5.107, 1.711, 1.057, wood, Ink.windows, 2, 1);
      k.box(0.651, 1.861, 5.231, 2.186, 3.653, 0.263, wood, Ink.bark);
      k.box(0.641, 1.847, 5.37, 1.744, 3.369, 0.154, tile, Ink.grille);
      k.front(0.633, 2.427, 5.469, 1.342, 1.307, 0xe39a69, Ink.stalls);
      k.oval(1.189, 1.441, 5.517, 0.147, 0.149, 0.211, butter, Ink.shine, 6, 4);
      k.box(0.512, 3.927, 5.457, 4.118, 0.254, 1.836, tile, Ink.grille, 0.178);
      k.box(0.512, 3.724, 6.11, 4.122, 0.105, 0.273, iron, Ink.bark);
      k.oval(-0.972, 2.976, 5.282, 0.361, 0.66, 0.369, butter, Ink.neon, 7, 5);
      for (const j of [-1, 1]) {
        const x = j * 3.908;
        k.box(x, 2.646, 5.157, 3.612, 2.414, 0.196, wood);
        k.front(x, 2.68, 5.268, 3.426, 2.183, j > 0 ? 0xff9956 : 0xe0724e, Ink.stalls, 2, 1, i + 3, 4);
        k.box(x, 2.671, 5.316, 0.116, 2.171, 0.115, iron);
        k.box(x, 1.47, 5.311, 3.821, 0.279, 0.663, wood, Ink.bark);
        k.box(x, 3.891, 5.338, 3.737, 0.184, 0.667, tile);
      }
    });
    k.local(6.39 * d, 0, 0, (d * PI) / 2, () => {
      k.front(0, 2.732, 0, 8.727, 3.316, plaster, Ink.windows, 4, 1, i * 2, 3);
      k.box(0, 1.226, 0.1, 9.366, 0.146, 0.317, wood);
      k.box(0, 4.251, 0.16, 9.366, 0.218, 0.426, wood);
    });
  }
  k.rod([0, 8.713, -5.824], [0, 8.713, 5.824], 0.217, tile, Ink.porcelain, 8);
  k.box(-3.482, 7.667, -2.641, 1.082, 3.78, 1.31, wood, Ink.bricks);
  k.box(-3.481, 9.638, -2.644, 1.296, 0.186, 1.687, iron, Ink.grille);
  k.post(1.691, 8, 3.071, 0.054, 3.577, iron, Ink.shine, 5);
  k.box(1.686, 11.131, 3.071, 2.873, 0.073, 0.073, iron, Ink.shine);
  for (let i = 0; i < 7; i++) k.box(0.489 + 0.389 * i, 11.172, 3.071, 0.063, 0.052, 1.237 - 0.14 * i, iron);
}

type Wall = (x: number, z: number, w: number, d: number, angle?: number) => void;
function breakfast(k: Kit, block: Wall) {
  k.box(-0.371, 0.859, 0, 3.842, 0.145, 1.804, wood, Ink.bark);
  k.box(-0.372, 0.956, 0, 1.131, 0.033, 2.162, wine, Ink.damask);
  block(-0.371, 0, 3.788, 1.794);
  for (const d of [-1, 1]) {
    for (const j of [-1, 1]) {
      const x = -0.373 + 1.114 * j,
        z = 1.427 * d;
      k.box(-0.371 + 1.681 * j, 0.432, 0.687 * d, 0.131, 0.862, 0.133, wood, Ink.bark);
      k.post(x, 0.938, 0.583 * d, 0.307, 0.032, ivory, Ink.porcelain, 11);
      k.post(x + 0.455, 0.94, 0.464 * d, 0.091, 0.193, cream, Ink.porcelain, 9, 0.127);
      k.post(x + 0.455, 1.13, 0.464 * d, 0.104, 0.014, iron);
      k.box(x, 0.482, z, 0.883, 0.127, 0.782, rose, Ink.damask);
      k.box(x, 0.819, z + 0.352 * d, 0.849, 0.832, 0.116, wood, Ink.bark);
      k.box(x, 0.924, z + 0.363 * d, 0.61, 0.43, 0.148, wine, Ink.damask);
      for (const side of [-1, 1]) k.box(x + 0.341 * side, 0.245, z, 0.09, 0.487, 0.561, wood, Ink.bark);
      block(x, z, 0.891, 0.814);
    }
  }
  k.oval(-0.421, 1.146, 0, 0.433, 0.413, 0.433, blue, Ink.porcelain);
  k.post(-0.421, 1.232, 0, 0.103, 0.312, blue, Ink.lacquer, 10, 0.166);
  for (let i = 0; i < 5; i++) {
    const t = (TAU * i) / 5,
      u = -0.421 + 0.318 * cos(t),
      v = 0.31 * sin(t),
      y = 1.936 + 0.147 * cos(t * 2);
    k.rod([-0.421, 1.374, 0], [u, y, v], 0.018, 0x286642, 0, 5);
    k.oval(u, y, v, 0.173, 0.314, 0.173, peach, Ink.neon, 7, 5, 0, 0, 0.471);
  }
}
function bedroom(k: Kit, block: Wall) {
  k.box(0.47, 0.288, -0.413, 3.842, 0.574, 4.26, wood, Ink.bark);
  k.box(0.47, 1.074, -2.611, 3.967, 1.611, 0.243, wood, Ink.bark);
  k.oval(0.47, 0.632, -0.413, 3.979, 0.438, 4.441, ivory, Ink.cloth, 15, 8, 0, 0, 0, 0.176);
  k.oval(0.47, 0.734, 0.367, 4.141, 0.664, 3.147, wine, Ink.damask, 15, 7, 0, 0, 0, 0.197);
  k.oval(0.47, 1.013, -0.941, 4.061, 0.226, 0.684, cream, Ink.cloth, 15, 6, 0, 0, 0, 0.312);
  block(0.47, -0.454, 4.083, 4.512);
  for (const d of [-1, 1])
    k.oval(0.464 + 0.991 * d, 0.949, -1.91, 1.683, 0.411, 0.911, ivory, Ink.cloth, 12, 7, 0, 0.117 * d, 0, 0.63);
  const x = -2.551;
  k.box(x, 0.511, -2.04, 1.196, 0.979, 1.29, wood, Ink.bark);
  for (const y of [0.34, 0.776]) {
    k.box(x, y, -1.361, 1.011, 0.376, 0.123, wine, Ink.bark);
    k.oval(x, y, -1.276, 0.104, 0.143, 0.172, butter, Ink.shine);
  }
  k.rod([x, 1.373, -2.147], [x, 1.373, -1.912], 0.363, rose, Ink.lacquer, 14);
  k.rod([x, 1.373, -1.912], [x, 1.373, -1.897], 0.297, ivory, Ink.luminous, 14);
  k.box(x + 0.061, 1.443, -1.856, 0.062, 0.226, 0.061, iron, 0, 0, 0, -0.817);
  for (const j of [-1, 1])
    k.oval(x + 0.27 * j, 1.701, -2.027, 0.281, 0.139, 0.266, butter, Ink.shine, 8, 5, 0, 0, -j * 0.461);
  block(x, -2.04, 1.216, 1.316);
}
function broadcast(k: Kit, block: Wall) {
  k.box(0.276, 0.379, -1.846, 3.164, 0.711, 1.082, wood, Ink.bark);
  k.box(0.276, 1.391, -1.846, 2.336, 1.747, 1.161, iron, Ink.lacquer);
  k.front(0.147, 1.428, -1.247, 1.876, 1.447, 0xffd79a, Ink.testCard);
  for (let i = 0; i < 2; i++)
    k.rod([1.237, 1.396 + i * 0.486, -1.27], [1.237, 1.396 + i * 0.486, -1.193], 0.109, cream, Ink.shine, 8);
  for (const d of [-1, 1]) k.rod([0.236, 2.24, -1.781], [0.236 + 1.052 * d, 3.073, -1.661], 0.016, iron, Ink.shine, 5);
  block(0.276, -1.846, 3.173, 1.148);
  k.oval(0.39, 0.41, 2.274, 4.187, 0.812, 1.671, blue, Ink.damask, 12, 6, 0, 0, 0, 0.351);
  k.oval(0.39, 0.992, 2.816, 4.262, 1.719, 0.819, blue, Ink.damask, 12, 8, -0.164, 0, 0, 0.412);
  for (const d of [-1, 1])
    k.oval(0.39 + d * 1.877, 0.736, 2.112, 0.541, 1.028, 1.91, wine, Ink.damask, 10, 6, 0, 0, 0, 0.427);
  block(0.39, 2.325, 4.241, 1.78);
}

function utility(s: Stage) {
  const points = [
    [-73, -155],
    [-51, -151],
    [-27, -153],
    [-4, -149],
    [17, -157],
    [33, -133],
    [50, -141],
    [73, -133],
    [91, -118],
  ];
  const posts = [];
  const k = s.k;
  for (let i = 0; i < points.length; i++) {
    const [x, z] = points[i];
    posts.push(pose(x, 0, z));
    s.post(x, z, 0.192);
    if (i) {
      const [u, v] = points[i - 1];
      for (const d of [-1, 1]) {
        cable(k, [x, 10.127, z + d], [u, 10.127, v + d], 1.879, 0.037, ink, 0, 9);
        cable(k, [x, 7.713, z + 0.39 * d], [u, 7.713, v + 0.39 * d], 1.155, 0.026, iron, 0, 9);
      }
    }
  }
  s.copies((k) => {
    k.post(0, -0.16, 0, 0.203, 10.813, wood, Ink.bark, 8, 0.129);
    for (let j = 0; j <= 2; j++) k.box(0, 9.713 - j * 0.562, 0, 0.131, 0.178, 2.612, iron);
    k.post(0, 0.619, 0, 0.231, 1.224, iron, Ink.lacquer);
    k.post(0.462, 6.16, 0, 0.418, 1.345, blue, Ink.grille, 10);
    k.box(0, 7.689, 0, 2.262, 0.123, 0.133, wood);
    for (const d of [-1, 1]) k.post(0, 9.795, d, 0.088, 0.417, cream, Ink.porcelain, 7);
  }, posts);
  s.flush()?.layers.set(1);
}
export function undertow(s: Stage) {
  const k = s.k,
    r = dice(4649);
  const homes = tiles.map((_, i) => new Ensemble(s, lots.length, (k) => house(k, i)));
  const lights = lots.map(([x, z, yaw, style], i) => {
    const block: Wall = (u, v, w, d, a = 0) =>
      s.wall(x + u * cos(yaw) + v * sin(yaw), z + v * cos(yaw) - u * sin(yaw), w, d, yaw + a);
    k.local(x, 0, z, yaw, () => {
      [breakfast, bedroom, broadcast][style](k, block);
      k.flat(0, 0.036, 0.019, 9.113, 7.737, tiles[style], Ink.damask, 3, 3);
      for (const j of [-1, 1]) {
        k.flat(0, 0.045, j * 3.662, 8.966, 0.141, cream, Ink.bark);
        k.flat(4.277 * j, 0.046, 0, 0.121, 7.461, cream, Ink.bark);
      }
      const offset = i % 2 ? 1 : -1;
      const u = 3.664 * offset,
        v = 2.917 * (i % 3 ? 1 : -1);
      k.post(u, 0, v, 0.367, 0.093, iron, Ink.shine);
      k.post(u, 0.087, v, 0.047, 1.941, wood, Ink.bark);
      k.post(u, 1.588, v, 0.557, 0.71, cream, Ink.luminous, 14, 0.254);
      k.post(u, 1.564, v, 0.575, 0.07, wine, Ink.bark, 14);
      block(u, v, 0.543, 0.54);
    });
    const light = s.light(x, 2.539, z, 12.71, style === 2 ? 0x78f5ff : 0xff9763, 3.146);
    return { height: 12.21 + r() * 9.341, lift: 0.014 + r() * 0.118, light, passed: false };
  });
  s.flush();
  utility(s);
  const sound = s.hum(0, -130, 68, 45, "reed", 0.472);
  s.hum(56, -159, 63, 53, "tube", 0.573);
  s.hum(-51, -138, 42, 59, "bell", 0.368);
  s.each(({ p, t, focus, sound: play, dt }) => {
    let closest = 1e3;
    lots.forEach(([x, z, yaw, style], i) => {
      const u = lights[i],
        d = hypot(x - p.x, z - p.z);
      const rise = fade(29, 9.4, d);
      closest = Math.min(d, closest);
      u.lift += (rise - u.lift) * (1 - Math.exp(-dt * 2.136));
      const f = max(fade(16.83, 9.971, d), u.lift);
      const y = f * (u.height + 0.37 * cos(t * 0.856 + i) + focus * 2.23) + 0.159;
      homes[style].put(
        x,
        y,
        z,
        1,
        1,
        1,
        yaw + 0.13 * f * sin(i + t * 0.247),
        f * 0.087 * sin(t * 0.441 + i),
        f * 0.106 * cos(t * 0.538 + i),
      );
      u.light.gain = 1.86 + 3.141 * f;
      if (!u.passed && d < 17) {
        u.passed = true;
        play("hinge", x, z, 0.693 + 0.117 * style, 0.437);
        play("vowel", x, z, 0.763 + 0.158 * (i % 3), 0.542);
      } else if (u.passed && d > 25) u.passed = false;
    });
    for (const group of homes) group.flush();
    sound.gain = 0.224 + 0.437 * fade(25, 9, closest);
  });
}
