import { Ink, pose, wash, type Stage } from "./stage";
import { enamel } from "./boardwalk-signs";
import { records } from "./records";
import { ink, ivory, butter } from "./relics";
import type { Kit } from "../kit";
import type { Matrix4 } from "three";

const { min, max, round, floor, PI, sin, cos } = Math;
const iron = 0x31283b,
  red = 0x942f2b,
  shale = 0x343c58,
  sand = 0xeba787;
const plasters = [0xb35757, 0x566588, 0x994539, 0xaf706a, 0x704462, 0xb1836d, 0x346474, 0xcd8871];
const roofs = [0x464565, 0xa33938, 0x334d61, 0x644156, 0x18454b];
const windows = [0xe77456, 0x26999a, 0xb2597f, 0xffb65d, 0x654178, 0x673247];

type Parts = { tanks: Matrix4[]; antennae: Matrix4[]; compressors: Matrix4[]; pots: Matrix4[]; lamps: Matrix4[] };

function roof(k: Kit, w: number, tall: number, d: number, paint: number, tint: number, pitched: boolean) {
  if (pitched) {
    const peak = min(w * 0.292, 2.74),
      slope = Math.atan2(peak, w / 2);
    for (const side of [-1, 1]) {
      k.local(0, tall, (side * d) / 2, side < 0 ? PI : 0, () => {
        k.tri([-w / 2, -0.016, 0], [w / 2, -0.016, 0], [0, peak - 0.033, 0], paint, Ink.wall);
        k.box(0, 0.571, 0.024, w * 0.229, 0.639, 0.151, iron, Ink.grille);
        for (let j = 0; j < 4; j++) k.box(0, 0.385 + j * 0.127, 0.116, w * 0.238, 0.043, 0.096, tint);
      });
      k.box(
        w * 0.25 * side,
        tall + peak * 0.5,
        0,
        (0.5 * w) / cos(slope) + 0.847,
        0.275,
        d + 1.062,
        tint,
        Ink.grille,
        0,
        0,
        -slope * side,
      );
      k.box((w * 0.5 + 0.239) * side, tall - 0.166, 0, 0.236, 0.383, d + 1.183, iron, Ink.lacquer);
    }
    k.rod(
      [0, tall + peak + 0.123, -d * 0.5 - 0.691],
      [0, tall + peak + 0.123, d * 0.5 + 0.691],
      0.173,
      tint,
      Ink.porcelain,
      7,
    );
  } else {
    k.box(0, tall - 0.041, 0, w + 0.568, 0.324, d + 0.583, tint, Ink.wall);
    k.box(0, tall + 0.137, 0, w - 0.513, 0.177, d - 0.613, iron, Ink.slate);
    k.box(-w * 0.21, tall + 1.489, -d * 0.239, w * 0.326, 2.88, d * 0.416, paint, Ink.bricks);
    k.box(-w * 0.21, tall + 2.93, -d * 0.239, w * 0.343, 0.153, d * 0.428, tint, Ink.grille);
    k.front(-w * 0.21, tall + 1.407, -d * 0.026, 1.384, 2.497, iron, Ink.grille);
  }
}

function veranda(k: Kit, w: number, n: number, tint: number) {
  for (let j = 0; j < n; j++) {
    const y = 4.614 + j * 3.12;
    k.box(0, y, 0.334, w + 0.34, 0.244, 1.316, tint, Ink.wall);
    if (j > 3) continue;
    k.box(0, y + 0.694, 0.995, w + 0.117, 0.782, 0.101, tint, Ink.grille);
    k.box(0, y + 1.232, 0.987, w + 0.223, 0.103, 0.127, iron, Ink.shine);
    for (let i = -2; i <= 2; i++) k.box(i * w * 0.24, y + 0.743, 0.951, 0.078, 1.105, 0.117, iron);
  }
}

function storefront(s: Stage, w: number, id: number, tint: number, main: boolean, through: boolean) {
  const k = s.k;
  const { tile, paper, tint: neon } = enamel(s, id);
  const cover = s.rng() > 0.272;
  if (!through) {
    const glazing = windows[(id * 5 + floor(id / 6)) % windows.length];
    const units = round(w / 3.82);
    k.front(0, 1.795, 0.032, w - 0.192, 3.368, glazing, Ink.stalls, units, 1, id * 3, 3 * id);
    k.box(0, 0.316, 0.128, w, 0.322, 0.381, tint, Ink.bricks);
    k.box(0, 3.418, 0.219, w + 0.12, 0.249, 0.541, iron);
    for (let i = 0; i <= units; i++) {
      const x = (i / units - 0.5) * (w - 0.239);
      k.box(x, 1.852, 0.13, 0.163, 3.591, 0.327, tint, Ink.bark);
      k.box(x, 0.575, 0.227, 0.194, 0.802, 0.256, iron, Ink.lacquer);
    }
    k.box(0, 2.566, 0.151, w, 0.094, 0.178, tint);
  }
  const width = min(w * 0.781, 5.643);
  k.box(0, 4.018, 0.344, width + 0.216, 1.343, 0.662, iron);
  k.front(0, 4.017, 0.69, width, 1.251, 0xffffff, tile);
  if (cover) {
    const striped = id % 3 !== 0;
    const patches = striped ? max(11, round(w * 1.94)) : 1;
    for (let i = 0; i < patches; i++) {
      const col = i % 2 === 0 ? paper : ivory;
      const x = (w + 0.181) * ((i + 0.5) / patches - 0.5);
      const span = (w + 0.181) / patches;
      k.quad(
        [x - span / 2, 2.862, 1.618],
        [x + span / 2, 2.862, 1.618],
        [x + span / 2, 3.426, 0.119],
        [x - span / 2, 3.426, 0.119],
        col,
        Ink.bark,
      );
      k.front(x, 2.716, 1.615, span, 0.307, col, Ink.porcelain);
    }
    k.box(0, 3.053, 0.874, w + 0.261, 0.088, 1.62, iron, Ink.bark, 0.359);
    k.box(0, 2.616, 1.566, w + 0.27, 0.101, 0.093, iron);
    k.box(0, 2.812, 1.067, w * 0.937, 0.103, 0.132, 0xffcf99, Ink.neon);
  } else {
    k.box(0, 3.198, 0.453, w + 0.417, 0.198, 1.113, iron);
    k.box(0, 3.093, 0.975, w + 0.417, 0.112, 0.108, neon, Ink.neon);
  }
  if (main || id % 2) {
    const side = id % 2 ? 1 : -1;
    const x = (w * 0.5 - 0.523) * side;
    const height = main ? 4.534 : 3.942;
    const size = main ? 1.912 : 1.459;
    const badge = enamel(s, id, true).tile;
    k.box(x, height, 0.83, 0.242, 0.174, 2.243, iron, Ink.shine);
    k.box(x, height, 1.819, 0.402, size + 0.14, size + 0.14, iron);
    for (const j of [-1, 1])
      k.local(x + j * 0.217, height, 1.819, (PI * j) / 2, () => k.front(0, 0, 0, size, size, 0xffffff, badge));
    k.box(x, height, 1.915 + size * 0.5, 0.188, size * 0.864, 0.112, neon, Ink.neon);
  }
}

function lowrise(
  s: Stage,
  parts: Parts,
  side: number,
  x0: number,
  x1: number,
  z0: number,
  z1: number,
  id: number,
  main: boolean,
) {
  const x = side * (x0 + x1) * 0.5,
    z = (z1 + z0) / 2,
    yaw = (-side * PI) / 2;
  const w = z1 - z0,
    d = x1 - x0;
  const k = s.k,
    r = s.rng;
  const count = main ? 1 + floor(2.622 * r()) : 1 + floor(r() ** 1.6 * 7);
  const h = 4.979 + count * 3.12;
  const pitched = count < 4 && r() > 0.28;
  const col = plasters[floor(r() * plasters.length)],
    tint = roofs[floor(r() * roofs.length)];
  const mark = (lx: number, y: number, lz: number, turn = 0) => pose(x - side * lz, y, z + side * lx, yaw + turn);
  const busy = main || r() > 0.315;
  const through = main && id === 8;
  if (!through) s.wall(x, z, d + 0.024, w + 0.024);
  k.local(x, 0, z, yaw, () => {
    const base = through ? 3.687 : 0;
    k.box(0, (h + base) / 2, 0, w, h - base, d, col, id % 2 ? Ink.bricks : Ink.wall);
    if (through) records(s, x, z, w, d);
    else k.box(0, 0.414, 0, w + 0.071, 0.664, d + 0.087, tint, Ink.wall);
    roof(k, w, h, d, col, tint, pitched);
    if (!pitched) {
      if (id % 3) parts.tanks.push(mark(w * 0.22, h + 0.222, -d * 0.191));
      parts.antennae.push(mark(-w * 0.19, h + 3.021, -d * 0.246));
    } else if (id % 2 === 1) parts.antennae.push(mark(0, h + min(w * 0.292, 2.74), d * 0.29));
    for (let side = 0; side < 4; side++) {
      const front = side === 0;
      const width = side % 2 ? d : w;
      const depth = side % 2 ? w : d;
      k.local(0, 0, 0, (side * PI) / 2, () =>
        k.local(0, 0, depth / 2, 0, () => {
          const panes = round(width / 2.62);
          k.front(
            0,
            (h + 4.477) * 0.5,
            0.019,
            width - 0.488,
            h - 4.833,
            col,
            Ink.windows,
            panes,
            count,
            floor(id * 0.512) % 7,
            id % 5,
          );
          if (front && busy) {
            storefront(s, width, id, tint, main, through);
            if (main || id % 2) veranda(k, width, count, wash(col, tint, 0.26));
            return;
          }
          if (through) return;
          if (!front && side !== 2 && id % 4 === 1) veranda(k, width, count, wash(col, tint, 0.36));
          k.box(0, 4.339, 0.181, width + 0.237, 0.173, 0.554, tint);
          const mode = (id + side) % 5;
          const windowCount = max(2, panes - 1);
          k.box(width * 0.5 - 0.317, h * 0.48, 0.124, 0.142, h * 0.958, 0.154, iron, Ink.shine);
          if (mode === 0 || mode === 4) {
            const panel = mode === 0 ? tint : iron;
            const span = width * 0.587;
            k.box(-width * 0.063, 1.854, 0.117, span, 3.373, 0.191, panel, Ink.ceiling);
            for (const d of [-1, 1]) {
              k.box(-width * 0.063 + (d * span) / 2, 1.817, 0.192, 0.193, 3.563, 0.263, iron, Ink.shine);
              k.box(-width * 0.063 + span * 0.268 * d, 1.88, 0.226, 0.244, 0.073, 0.074, ivory);
            }
            k.box(-width * 0.063, 3.68, 0.342, span + 0.491, 0.381, 0.684, col, Ink.grille);
            if (mode === 0) {
              k.front(-width * 0.063, 1.917, 0.225, 1.664, 1.664, 0xffffff, enamel(s, id, true).tile);
              k.box(-width * 0.063, 3.431, 0.576, span - 0.382, 0.099, 0.083, butter, Ink.neon);
            }
            return;
          }
          if (mode === 3) {
            k.front(0, 2.512, 0.082, width - 0.813, 1.329, col, Ink.windows, panes, 1, id % 9, 3);
            k.box(0, 1.822, 0.181, width - 0.513, 0.162, 0.512, tint);
            k.box(-width * 0.219, 1.199, 0.215, 1.091, 0.673, 0.48, shale, Ink.grille);
            k.box(-width * 0.219, 1.579, 0.215, 1.201, 0.117, 0.57, iron);
            k.front(-width * 0.229, 1.266, 0.462, 0.417, 0.212, 0xffffff, enamel(s, id).tile);
            return;
          }
          k.front(-width * 0.119, 2.239, 0.043, width * 0.578, 1.851, col, Ink.windows, windowCount, 1, id % 9, 3);
          k.box(-width * 0.119, 1.289, 0.139, width * 0.57, 0.153, 0.411, tint);
          k.box(-width * 0.119, 3.334, 0.136, width * 0.622, 0.163, 0.442, iron);
          if (mode === 2) {
            for (let j = -5; j <= 5; j++)
              k.box(-width * 0.119 + 0.05 * width * j, 2.251, 0.212, 0.038, 1.842, 0.061, iron);
          }
          const px = width * 0.282;
          k.box(px, 1.518, 0.122, 1.932, 2.888, 0.198, iron, Ink.grille);
          k.box(px, 1.584, 0.232, 1.655, 2.741, 0.047, tint, Ink.bark);
          k.front(px, 1.968, 0.26, 1.116, 0.928, windows[id % 6], id % 3 ? Ink.windows : Ink.stalls, 2, 1);
          k.box(px + 0.623, 1.294, 0.305, 0.127, 0.282, 0.144, sand, Ink.shine);
          k.box(px, 3.176, 0.35, 2.402, 0.153, 0.892, tint);
          k.box(px, 3.016, 0.478, 0.882, 0.137, 0.259, id % 2 ? butter : ivory, Ink.luminous);
        }),
      );
    }
  });
  if (busy) {
    const tint = enamel(s, id);
    s.light(
      side * (x0 - 1.931),
      2.914,
      z,
      main ? 10.017 : 8.17,
      tint.tint,
      main ? 3.021 : 1.861,
      id % 7 ? 0.032 : 0.516,
    );
    if (main) s.hum(side * x0, z, 13.492, [60, 53, 57, 64, 55, 48][id % 6], id % 2 ? "hiss" : "tube", 0.277);
  }
  if (id % 3 !== 2) parts.lamps.push(mark(-w * 0.33, 3.834, -d * 0.5 - 0.171, PI));
  const y = 3.078;
  parts.compressors.push(mark(w * 0.295, y, -d * 0.5 - 0.311, PI));
  if (main || id % 2 === 0) parts.compressors.push(mark(-w * 0.29, y + 0.33, -d * 0.5 - 0.311, PI));
  if (r() > 0.39) {
    const a = side * (x0 - 0.47),
      b = z + w * 0.373;
    parts.pots.push(pose(a, 0.091, b, yaw, 0.671 + r() * 0.311));
    s.post(a, b, 0.214);
  }
}

function accessories(s: Stage, parts: Parts) {
  s.copies((k) => {
    k.post(0, 0, 0, 0.037, 4.868, ink, Ink.shine, 5);
    for (const y of [3.016, 4.331]) {
      k.box(0, y, 0, 2.008, 0.049, 0.043, ink);
      for (let i = -2; i <= 2; i++) k.box(i * 0.421, y, 0, 0.055, 0.046, 1.091 - 0.196 * i, iron);
    }
    k.post(0, 4.833, 0, 0.083, 0.21, 0xff2c2c, Ink.neon, 6);
  }, parts.antennae).layers.set(1);
  s.copies((k) => {
    k.post(0, 1.321, 0, 1.599, 3.121, 0xad694f, Ink.bark, 16);
    k.post(0, 4.431, 0, 1.861, 1.069, red, Ink.lacquer, 16, 0.147);
    for (let i = 0; i < 4; i++) {
      const a = i * PI * 0.5;
      k.post(1.21 * cos(a), 0, 1.21 * sin(a), 0.098, 1.418, iron, 0, 6);
      k.post(0, 1.34 + 0.941 * i, 0, 1.618, 0.096, iron, Ink.shine, 16);
    }
  }, parts.tanks);
  s.copies((k) => {
    k.box(0, 0, 0, 1.432, 0.931, 0.581, 0xded4c0, Ink.grille);
    k.front(-0.223, 0, 0.297, 0.768, 0.774, iron, Ink.fan);
    k.box(0.421, 0.217, 0.315, 0.252, 0.116, 0.043, red);
    k.box(0.492, -0.251, 0.314, 0.062, 0.052, 0.021, butter, Ink.neon);
    for (const d of [-1, 1]) k.box(0.498 * d, -0.534, 0, 0.077, 0.148, 0.667, iron);
  }, parts.compressors).layers.set(1);
  s.copies((k) => {
    k.post(0, 0, 0, 0.193, 0.472, red, Ink.porcelain, 8, 0.29);
    k.post(0, 0.396, 0, 0.316, 0.119, sand, Ink.lacquer, 9);
    for (let i = 0; i < 6; i++) {
      const a = i * 2.459;
      k.oval(
        0.224 * cos(a),
        0.81 + 0.172 * sin(i * 5.193),
        0.224 * sin(a),
        0.264,
        0.933,
        0.168,
        i % 2 ? 0x296b6a : 0x7aab6e,
        Ink.blades,
        6,
        4,
        0,
        -a,
        -0.79,
      );
    }
  }, parts.pots);
  s.copies((k) => {
    k.box(0, 0, 0, 0.852, 0.476, 0.396, iron, Ink.lacquer);
    k.front(0, 0, 0.206, 0.708, 0.379, 0xffb065, Ink.stalls, 1, 1);
    k.rod([0, 0.086, 0], [0.631, 0.697, 0], 0.012, iron);
  }, parts.lamps).layers.set(1);
}

export function boardwalk(s: Stage) {
  const parts: Parts = { tanks: [], antennae: [], compressors: [], pots: [], lamps: [] };
  const lots = [
    [7.49, 19.56],
    [24.41, 36.13],
    [45.374, 57.17],
    [64.74, 83.74],
  ];
  const rows = [
    [43, 55],
    [58.47, 68.911],
    [75.22, 87.38],
    [99, 111.634],
    [115.456, 126.801],
    [131.04, 142.48],
  ];
  for (const d of [-1, 1]) {
    const row = d === 1 ? [14, 1, 12, 9, 2, 0] : [7, 11, 4, 5, 8, 6];
    lots.forEach(([x0, x1], i) => {
      rows.forEach(([z0, z1], j) => {
        if (d === 1 && i === 0 && j === 3) return;
        if (i === 2 && (j === 1 || j === 2)) return;
        if (i === 3 && j === 4) return;
        const id = i ? (i * 7 + j * 3 + (d < 0 ? 4 : 2)) % 16 : row[j];
        const u = i ? 1.648 * s.rng() : 0;
        lowrise(s, parts, d, x0 + u, x1, z0 + 0.346 * s.rng(), z1, id, !i);
      });
      s.flush();
    });
  }
  accessories(s, parts);
}
