import { type Kit, type V } from "../kit";
import { TAU } from "../map";
import { Stage, Ink, pose, fade } from "./stage";
import { enamel } from "./boardwalk-signs";
import { ivory, ink, butter } from "./relics";
import { Ensemble } from "./ensemble";
const { PI, sin, cos } = Math;
const iron = 0x253248,
  ruby = 0xb33228,
  cherry = 0xf44132,
  cream = 0xffd8a4,
  stone = 0x593949,
  chrome = 0xc1a498,
  cyan = 0x7dfff1;
const x = 13.488,
  z = 105.323;
function cup(k: Kit) {
  const surface = (u: number, v: number): V => {
    const a = u * TAU,
      r = 0.463 + 0.42 * sin(v * 1.505);
    return [r * sin(a), 1.26 * v, r * cos(a)];
  };
  k.sheet(28, 10, surface, (_, v) => (v < 0.757 || v > 0.93 ? ivory : ruby), Ink.porcelain);
  k.post(0, 0, 0, 0.486, 0.137, cream, Ink.porcelain, 18);
  k.post(0, 1.178, 0, 0.878, 0.029, 0x431d25, Ink.lacquer, 24);
  k.ring(0.861, 0.729, 0, 0.346, 0.092, ivory, Ink.porcelain, 19);
}
function counter(s: Stage) {
  const k = s.k;
  k.box(0, 0.612, -1.942, 7.242, 1.104, 1.422, ruby, Ink.bricks);
  k.box(0, 1.153, -1.94, 7.562, 0.143, 1.73, cream, Ink.lacquer);
  k.box(0, 1.026, -1.134, 7.417, 0.095, 0.113, cyan, Ink.neon);
  k.box(0, 0.228, -1.174, 7.396, 0.195, 0.287, stone, Ink.shine);
  for (let j = -3; j <= 3; j++) {
    const u = j * 1.028;
    k.post(u, 0.121, -0.544, 0.29, 0.073, chrome, Ink.shine, 10);
    k.post(u, 0.174, -0.544, 0.069, 0.579, chrome, Ink.shine, 8);
    k.post(u, 0.616, -0.544, 0.263, 0.07, chrome, Ink.shine, 12);
    k.oval(u, 0.713, -0.544, 0.633, 0.21, 0.637, ruby, Ink.lacquer, 12, 6, 0, 0, 0, 0.674);
    k.post(u, 1.221, -1.554, 0.21, 0.022, ivory, Ink.porcelain, 12);
    k.rod([u + 0.148, 1.253, -1.633], [u + 0.231, 1.253, -1.422], 0.012, chrome, Ink.shine, 5);
    if (j % 2 === 0) {
      k.post(u, 2.956, -1.484, 0.014, 1.32, iron, 0, 5);
      k.post(u, 2.659, -1.484, 0.257, 0.419, ruby, Ink.lacquer, 12, 0.086);
      k.oval(u, 2.649, -1.484, 0.436, 0.213, 0.431, cream, Ink.neon, 10, 6);
    }
  }
  k.box(0, 0.647, -5.264, 7.867, 1.038, 1.011, ruby, Ink.bark);
  k.box(0, 1.168, -5.217, 8.186, 0.161, 1.236, cream, Ink.porcelain);
  for (const j of [-1, 1]) {
    k.box(2.637 * j, 2.521, -5.324, 2.451, 2.527, 0.436, stone, Ink.bark);
    k.front(2.637 * j, 2.53, -5.089, 2.227, 2.367, 0xdf7744, Ink.stalls, 1, 1, 6, 3);
    for (let i = 0; i < 4; i++) {
      k.box(2.639 * j, 1.39 + i * 0.564, -4.875, 2.281, 0.065, 0.445, iron, Ink.shine);
      for (let q = 0; q < 6; q++) {
        const a = 2.639 * j - 0.853 + q * 0.343;
        const tint = [butter, ruby, stone, cyan, cherry, ivory][(i * 3 + q + (j + 1)) % 6];
        k.post(a, 1.416 + i * 0.564, -4.902, 0.101, 0.323, tint, Ink.lacquer, 6, 0.114);
        k.post(a, 1.766 + i * 0.564, -4.902, 0.091, 0.055, cream, Ink.porcelain, 6);
      }
    }
    k.box(1.507 * j, 1.659, -4.813, 0.41, 0.773, 0.597, 0x632f38, Ink.bark);
    k.post(1.507 * j, 2.046, -4.813, 0.096, 0.362, iron, Ink.shine, 9, 0.274);
  }
  k.box(0, 1.822, -4.952, 2.021, 0.993, 0.684, chrome, Ink.shine);
  k.box(0, 1.861, -4.551, 1.813, 0.768, 0.142, ruby, Ink.lacquer);
  k.box(0, 2.147, -4.443, 1.715, 0.069, 0.09, cream, Ink.neon);
  for (const d of [-1, 1]) {
    k.rod([d * 0.568, 1.883, -4.472], [d * 0.568, 1.883, -4.309], 0.143, ink, Ink.shine, 11);
    k.rod([d * 0.568, 1.883, -4.333], [d * 0.822, 1.797, -4.243], 0.054, iron, Ink.lacquer, 8);
  }
  k.rod([0, 3.124, -5.834], [0, 3.124, -5.691], 0.601, iron, Ink.bark, 24);
  k.ring(0, 3.124, -5.643, 0.581, 0.05, cyan, Ink.neon, 32);
  for (let j = 0; j < 12; j++)
    k.box(
      0.476 * sin((j * PI) / 6),
      3.124 + 0.476 * cos((j * PI) / 6),
      -5.639,
      0.047,
      0.09,
      0.066,
      ivory,
      Ink.luminous,
      0,
      0,
      (-j * PI) / 6,
    );
}
function diner(s: Stage) {
  const k = s.k,
    sign = enamel(s, 9).tile;
  k.box(0, 0.039, 0, 12, 0.204, 12, 0xb38772, Ink.slate);
  k.flat(0, 0.151, 0, 11.664, 11.81, 0xffcab2, Ink.checker, 19, 19);
  k.box(0, 4.34, 0, 13.49, 0.311, 13.19, iron, Ink.ceiling);
  for (let i = 0; i < 4; i++) {
    k.local(0, 0, 0, (i * PI) / 2, () => {
      k.box(0, 4.579, 6.536, 13.254, 0.654, 0.329, ruby, Ink.grille);
      k.box(0, 4.323, 6.746, 13.389, 0.09, 0.116, cream, Ink.neon);
      k.box(0, 4.8, 6.721, 13.356, 0.058, 0.074, cherry, Ink.neon);
      k.box(0, 4.08, 4.38, 8.924, 0.172, 0.347, 0xffd898, Ink.neon);
      if (i % 2 === 0 || i === 3) {
        k.box(0, 4.914, 6.619, 6.273, 1.672, 0.316, iron, Ink.lacquer);
        k.front(0, 4.908, 6.796, 6.063, 1.514, 0xffffff, sign);
      }
      k.box(5.79, 2.125, 5.79, 0.376, 4.172, 0.373, ruby, Ink.lacquer);
      k.box(5.79, 2.125, 6.01, 0.076, 4.127, 0.113, cream, Ink.neon);
    });
  }
  k.box(0, 2.061, -5.853, 8.072, 4.283, 0.296, cream, Ink.mosaic);
  k.box(5.881, 2.116, 0, 0.294, 4.212, 11.764, ruby, Ink.bricks);
  k.local(5.718, 2.638, 0, -PI / 2, () => {
    k.front(0, 0, 0, 8.191, 2.783, 0xc47879, Ink.skyline, 5, 1);
    for (const d of [-1, 1]) k.box(0, 1.546 * d, 0.104, 11.647, 0.111, 0.117, cream, Ink.neon);
  });
  for (const j of [-1, 1]) {
    const u = 1.387 + 2.684 * j;
    k.box(5.268, 0.45, u, 1.219, 0.594, 2.624, ruby, Ink.lacquer);
    k.box(5.567, 0.831, u, 0.312, 0.816, 2.612, cherry, Ink.lacquer);
    k.post(4.252, 0.13, u, 0.139, 0.82, iron, Ink.shine);
    k.box(4.252, 0.916, u, 1.286, 0.125, 1.962, cream, Ink.lacquer);
    k.post(4.256, 0.986, u, 0.084, 0.225, cyan, Ink.porcelain);
    k.oval(4.256, 1.237, u, 0.151, 0.579, 0.136, cherry, Ink.luminous);
  }
  counter(s);
}

export function cloudCup(s: Stage) {
  s.k.local(x, 0, z, -PI / 2, () => diner(s));
  s.wall(x + 5.85, z, 0.284, 8.091);
  s.wall(x + 5.27, z, 1.17, 8.166);
  s.wall(x, z + 5.871, 11.767, 0.247);
  s.wall(x - 1.352, z + 4.778, 5.49, 2.278);
  s.wall(x + 1.564, z, 2.443, 7.514);
  for (const d of [-1, 1]) {
    for (const j of [-1, 1]) s.post(x + 5.798 * d, z + 5.798 * j, 0.231);
    s.light(x + 2.7 * d, 3.37, z, 9.774, d === 1 ? 0xfc7643 : 0xffe2c1, 3.612);
  }
  const curfew = s.draw(
    x + 5.61,
    3.124,
    z,
    (k) => {
      k.box(0, 0.163, 0, 0.052, 0.411, 0.046, cherry, Ink.neon);
      k.box(0.11, -0.08, 0, 0.28, 0.063, 0.046, butter, Ink.neon, 0, 0, -0.611);
    },
    -PI / 2,
  );
  const cups = Array.from({ length: 7 }, (_, i) => pose(x + 1.554, 1.251, z + 1.028 * (i - 3), 0.27 * i, 0.127));
  s.copies(cup, cups);
  const roof = s.draw(x - 0.75, 4.596, z, cup, -0.314);
  roof.scale.setScalar(3.48);
  const drops = new Ensemble(s, 76, (k) => k.oval(0, 0, 0, 1, 1, 1, cream, Ink.neon, 8, 5)).noShadow();
  const tube = s.hum(x - 0.971, z, 19.213, 52, "tube", 0.43);
  const music = s.hum(x + 2.414, z, 13, 60, "reed", 0.693);
  let last = -1;
  s.each(({ t, p, focus, sound }) => {
    const amount = fade(18, 4, Math.hypot(x - p.x, z - p.z));
    curfew.rotation.z = t * 0.59;
    roof.rotation.z = 0.14 * sin(0.662 * t);
    roof.rotation.y = -1.747 + 0.416 * sin(0.391 * t);
    roof.position.y = 5.171 + 0.688 * sin(t * 1.231);
    for (let j = 0; j < 48; j++) {
      const u = (t * 0.127 + j / 48) % 1,
        r = 1.213 + u * 1.183;
      const g = 16.343 * u + t * 0.327 + j * 0.13;
      const size = 0.439 * (1 - u) * Math.min(1, u * 8);
      drops.put(
        roof.position.x + r * cos(g),
        roof.position.y + 4.297 + u * 8.892,
        z + r * sin(g),
        size,
        size * 1.497,
        size,
      );
    }
    cups.forEach((m, i) => {
      for (let j = 0; j < 4; j++) {
        const u = (t * 0.77 + j * 0.237 + i * 0.148) % 1;
        const d = 0.053 * Math.sqrt(1 - u);
        drops.put(
          m.elements[12] + 0.071 * sin(t + i + u * 7),
          1.397 + u * (1.332 + 0.307 * sin(t + i)),
          m.elements[14],
          d,
          d * 1.612,
          d,
        );
      }
    });
    drops.flush();
    tube.gain = 0.226 + amount * 0.473;
    music.gain = 0.176 + 0.34 * amount + focus * 0.52;
    const i = Math.floor(t * 0.991);
    if (i !== last && amount > 0.416) {
      last = i;
      sound(
        "drip",
        x + 1.554,
        z + ((i % 7) - 3) * 1.028,
        2 ** ([0, 7, 12, 11, 4, -1, 2, 7][i % 8] / 12),
        0.332 * amount,
      );
    }
  });
  s.flush();
}
