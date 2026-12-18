import type { Score } from "./east-audio";
import { TAU, clamp } from "./map";
import { hz } from "./studio";

const { sin, exp } = Math;
const cycle = [
  [49, 56, 63, 68, 72],
  [53, 60, 63, 68, 75],
  [46, 56, 61, 65, 72],
  [42, 53, 60, 65, 68],
  [49, 60, 63, 68, 75],
  [44, 55, 60, 65, 72],
  [46, 56, 61, 68, 73],
  [44, 55, 60, 63, 68],
];
const melody = [
  [80, 84, 87, 84, 80],
  [75, 80, 82, 84, 77],
  [77, 80, 84, 87, 85],
  [80, 77, 72, 73, 75],
  [77, 80, 87, 89, 87],
  [87, 84, 80, 82, 75],
  [80, 77, 73, 77, 80],
  [79, 80, 82, 75, 72],
];
export function honeyBells({ add, bell, r }: Score, lead: boolean) {
  for (const [i, [root, ...chord]] of cycle.entries()) {
    const t = i * 2;
    if (!lead) {
      for (const [j, key] of [root, ...chord].entries()) {
        const f = TAU * hz(key);
        const side = j ? 0.383 * (j % 2 ? 1 : -1) : 0;
        const at = t + j * 0.062;
        add(at, 3.576, side, (s, q) => {
          const p = f * s + 0.117 * sin(s * 28 + key);
          return (
            (j ? 0.126 : 0.269) *
            clamp(s * 6) *
            exp(-q * 3.7) *
            (sin(p) + 0.447 * sin(p * 1.004) + 0.156 * sin(2 * p + 0.41))
          );
        });
        if (j > 0) bell(at + 0.621, hz(key + 12), 0.161 - j * 0.011, 2.422, side * 0.92);
      }
      continue;
    }
    for (const [j, key] of melody[i].entries()) {
      const note = t + [0.02, 0.342, 0.672, 1.342, 1.664][j];
      const f = hz(key),
        v = [0.341, 0.225, 0.311, 0.287, 0.153][j];
      bell(note, f, v, 3.628, j % 2 ? 0.093 : -0.082);
      const ring = TAU * f;
      add(note, 1.176, 0.018, (s, q) => {
        const a = ring * s;
        const metal = sin(a * 2.491) + 0.361 * sin(a * 4.332) + 0.238 * sin(a * 5.311);
        const attack = exp(-s * 61);
        return (
          v *
          clamp(s * 335) *
          exp(-q * 5.131) *
          (0.391 * sin(a * 0.5) + 0.286 * exp(-11 * s) * metal + 0.13 * attack * (r() - 0.5))
        );
      });
      bell(note + 0.326, f * 0.997, v * 0.196, 2.723, j % 2 ? -0.471 : 0.489);
    }
    for (const u of [0, 0.665, 1.33]) {
      add(t + u, 0.154, -0.173, (s, q) => (0.124 * sin(s * 4383) + 0.132 * (r() - 0.5)) * exp(-q * 8));
    }
  }
}
