import type { Euler } from "three";
import type { Kit, V } from "../kit";
import { gold, enamel, pearlWhite } from "./postage";

const { PI, sin, cos } = Math;
const ivory = 0xfff6dc,
  ink = 0x11121f,
  accent = 0xd12c32;
type Finish = { shine: number; lacquer: number; luminous: number; black: number; neon: number };

export function airletter(k: Kit, finish: Finish) {
  k.box(0, 0, 0, 1, 0.633, 0.028, ivory, finish.luminous);
  for (const d of [-1, 1]) {
    const top: V = [0, -0.031, d * 0.024];
    k.rod([-0.49, 0.304, d * 0.018], top, 0.011, ink, 0, 4);
    k.rod([0.49, 0.304, d * 0.018], top, 0.011, ink, 0, 4);
    for (const j of [-1, 1]) {
      k.rod([0.49 * j, -0.308, d * 0.017], [0.096 * j, 0.014, d * 0.017], 0.006, 0x93414a, 0, 4);
      for (let i = 0; i < 5; i++) {
        k.box(
          0.469 * j,
          -0.248 + i * 0.124,
          d * 0.016,
          0.051,
          0.063,
          0.006,
          (i + (j > 0 ? 1 : 0)) % 2 ? accent : enamel,
          0,
          0,
          0,
          -0.37,
        );
      }
    }
  }
  k.rod([0, -0.033, -0.04], [0, -0.033, 0.04], 0.091, accent, finish.lacquer, 14);
}

export function plume(k: Kit, d: number, fx: number) {
  for (let i = 0; i < 5; i++) {
    const a = 0.631 - 0.121 * i;
    k.oval(
      d * (0.318 - i * 0.038),
      0.188 - i * 0.086,
      0,
      0.789 - i * 0.087,
      0.136,
      0.051,
      i % 2 ? pearlWhite : ivory,
      fx,
      11,
      6,
      0,
      0,
      a * d,
    );
    k.oval(
      d * (0.381 - i * 0.042),
      0.204 - i * 0.088,
      0.025,
      0.375 - 0.049 * i,
      0.012,
      0.013,
      gold,
      fx,
      7,
      4,
      0,
      0,
      a * d,
    );
  }
}

export function flap(angle: Euler, d: number, t: number, offset: number) {
  const swing = sin(6.17 * t + offset + 0.61 * sin(t * 1.34));
  angle.z = d * (0.119 + swing * 0.461 + 0.058 * sin(12.34 * t));
  angle.y = d * 0.324 * cos(t * 6.17 + offset);
}

export function pillar(k: Kit, finish: Finish, tint: number, logo?: number, panel?: number) {
  k.post(0, 0, 0, 0.456, 0.078, ink, finish.shine, 20);
  k.post(0, 0.071, 0, 0.432, 0.213, enamel, finish.lacquer, 20, 0.281);
  k.post(0, 0.246, 0, 0.267, 0.23, 0x132951, finish.shine, 20);
  k.post(0, 0.452, 0, 0.328, 1.241, enamel, finish.lacquer, 26, 0.349);
  for (const dy of [0.085, 0.269, 0.439, 0.512, 1.35, 1.49, 1.682])
    k.post(0, dy, 0, dy > 0.4 ? 0.371 : 0.292, 0.033, gold, finish.shine, 23);
  k.post(0, 1.666, 0, 0.451, 0.085, enamel, finish.lacquer, 28);
  k.post(0, 1.734, 0, 0.421, 0.032, tint, finish.luminous, 28);
  k.oval(0, 1.759, 0, 0.802, 0.373, 0.807, enamel, finish.lacquer, 24, 10);
  k.post(0, 1.939, 0, 0.089, 0.058, gold, finish.shine, 14);
  k.oval(0, 2.014, 0, 0.087, 0.103, 0.089, tint, finish.luminous, 10, 7);
  for (const dir of [0, PI]) {
    k.local(0, 0, 0, dir, () => {
      k.box(0, 1.043, 0.275, 0.534, 0.856, 0.207, 0x14336a, finish.lacquer);
      k.box(0, 1.17, 0.371, 0.592, 0.18, 0.087, gold, finish.shine);
      k.box(0, 1.169, 0.419, 0.539, 0.117, 0.019, ink, finish.black);
      k.box(0, 1.285, 0.397, 0.662, 0.058, 0.201, enamel, finish.lacquer, -0.087);
      k.box(0, 1.26, 0.444, 0.547, 0.017, 0.053, tint, finish.neon);
      if (logo !== undefined) k.front(0, 0.866, 0.39, 0.447, 0.447, 0xffffff, logo);
      else {
        k.box(0, 0.871, 0.389, 0.388, 0.257, 0.015, ivory, finish.luminous);
        for (const d of [-1, 1]) {
          k.rod([0.189 * d, 0.991, 0.399], [0, 0.85, 0.399], 0.01, enamel, 0, 5);
          k.rod([0.189 * d, 0.751, 0.399], [0.064 * d, 0.893, 0.399], 0.006, enamel, 0, 5);
        }
        k.rod([0, 0.852, 0.399], [0, 0.852, 0.408], 0.036, accent, finish.lacquer, 12);
      }
      if (panel !== undefined) k.front(0, 1.406, 0.391, 0.548, 0.149, 0xffffff, panel);
      else
        for (let i = 0; i < 4; i++)
          k.box(-0.182 + 0.12 * i, 1.408, 0.389, 0.084, 0.049, 0.016, i % 2 ? ivory : accent, finish.luminous);
      k.box(0, 0.592, 0.369, 0.186, 0.079, 0.05, gold, finish.shine);
      k.oval(0, 0.592, 0.4, 0.039, 0.051, 0.01, ink, finish.black);
      for (const d of [-1, 1]) k.box(d * 0.254, 0.9, 0.378, 0.02, 0.45, 0.019, 0x81c2de, finish.shine);
    });
  }
}
