import type { Score } from "./east-audio";
import { clamp, TAU, smooth } from "./map";
import { hz } from "./studio";

const { sin, exp } = Math;
const F = [41, 57, 60, 64, 67],
  Dm = [38, 53, 57, 60, 65],
  Bb = [34, 53, 57, 62, 65],
  C = [36, 52, 58, 62, 67];
const Gm = [43, 58, 62, 65, 69],
  A = [33, 55, 61, 64, 69],
  D = [38, 54, 60, 64, 69],
  Am = [45, 57, 60, 64, 67];
const changes = [F, Dm, Gm, C, F, D, Gm, C, Am, D, Gm, C, Dm, A, Bb, F, Gm, C, F, Dm, Gm, C, Bb, F];
const tune = [
  [72, 0, 77, 81, 79, 0, 77, 76],
  [74, 0, 69, 0, 65, 69, 72, 74],
  [70, 0, 0, 69, 67, 70, 74, 0],
  [72, 0, 0, 0, 64, 67, 70, 74],
  [77, 0, 76, 0, 72, 0, 69, 67],
  [66, 0, 69, 72, 76, 0, 74, 0],
  [74, 70, 69, 67, 65, 0, 62, 0],
  [64, 0, 67, 70, 74, 76, 79, 82],
  [84, 0, 81, 0, 79, 0, 0, 76],
  [78, 0, 81, 0, 84, 0, 88, 0],
  [86, 0, 82, 0, 81, 79, 77, 0],
  [76, 79, 82, 0, 84, 0, 0, 0],
  [81, 0, 0, 77, 74, 0, 72, 69],
  [73, 0, 76, 79, 81, 0, 0, 0],
  [82, 0, 81, 0, 77, 0, 74, 0],
  [72, 0, 0, 0, 67, 69, 72, 77],
  [79, 0, 74, 0, 70, 0, 67, 0],
  [64, 0, 67, 0, 70, 74, 76, 79],
  [81, 0, 0, 0, 77, 0, 72, 0],
  [69, 0, 0, 0, 65, 0, 62, 0],
  [62, 65, 69, 70, 74, 0, 77, 0],
  [76, 0, 74, 0, 70, 0, 67, 0],
  [70, 0, 74, 77, 81, 82, 81, 79],
  [77, 0, 0, 0, 0, 0, 0, 0],
];

export function filmScore({ add, bell, noise, r }: Score) {
  function keys(at: number, key: number, v: number, p: number, d: number) {
    const f = hz(key);
    add(at, d, p, (t, q) => {
      const a = t * f * TAU;
      const tone =
        sin(a + 0.228 * sin(a * 2.011) * exp(-t * 7.97)) +
        0.413 * sin(2.014 * a) +
        0.193 * sin(3.018 * a) * exp(-t * 6.416);
      return v * (tone + 0.643 * sin(a * 1.0019)) * exp(-q * 3.616) * clamp(t * 378);
    });
  }
  function reed(at: number, key: number, l: number, v: number) {
    const f = hz(key);
    const p = (r() - 0.5) * 0.369;
    add(at, l, p, (t, q) => {
      const a = t * f * TAU + 0.167 * sin(34 * t) * clamp(t * 5) - 2.32 * exp(-61 * t);
      return (
        v *
        (sin(a) + 0.208 * sin(3 * a) + 0.144 * sin(4 * a) + 0.071 * sin(5 * a)) *
        clamp(t * 39) *
        smooth(1, 0.66, q) *
        (0.762 + 0.237 * exp(-t * 6))
      );
    });
  }
  for (const [bar, chord] of changes.entries()) {
    const t = bar * 2;
    const soft = bar >= 12 && bar <= 21,
      final = bar === 23;
    const v = soft ? 0.092 : 0.127;
    keys(t, chord[0], 0.155, -0.351, final ? 1.641 : 0.749);
    if (!final) keys(t + 1, chord[0] + 7, 0.102, -0.316, 0.646);
    for (let i = 1; i < chord.length; i++) {
      const p = i % 2 ? -0.374 : 0.34;
      if (soft || final) {
        keys(t + i * (final ? 0.046 : 0.271), chord[i], 0.076, p, 1.173);
      } else {
        keys(t + 0.512 + i * 0.012, chord[i], 0.059, p, 0.489);
        keys(t + 1.521 + i * 0.009, chord[i], 0.048, p, 0.391);
      }
    }
    if (bar < 12 || bar >= 20) {
      for (let j = 0; j < (final ? 1 : 2); j++) {
        let a = 0;
        add(t + j + 0.484, 0.196, 0.681, (s) => {
          const v = r() - 0.5;
          a += 0.286 * (v - a);
          return 0.129 * (v - a) * exp(-s * 21);
        });
      }
    }
    const row = tune[bar];
    for (let i = 0; i < 8; i++) {
      const key = row[i];
      if (!key) continue;
      let run = 1;
      while (i + run < 8 && !row[i + run]) run++;
      const at = t + 0.25 * i + (i % 2 ? (soft ? 0.013 : 0.051) : 0);
      const duration = 0.248 * run * (soft ? 0.99 : 0.921);
      if (bar < 19 || bar > 21) reed(at, key, duration, v);
      keys(at, key, soft ? 0.072 : 0.093, 0.124, Math.min(1.38, duration * 1.53));
      if (i === 0 && (bar % 4 === 0 || final)) bell(at, hz(key + 12), 0.047, 3.92, 0.224);
    }
  }
  for (const [at, length, from, to] of [
    [0.42, 3.63, 67, 118],
    [4.16, 7.68, 46, 109],
    [21.86, 5.42, 89, 61],
    [30.41, 6.62, 65, 104],
    [38.02, 4.41, 103, 65],
  ]) {
    add(at, length, 0.055, (t, q) => {
      const phase = TAU * t * (from + (to - from) * q * 0.5) + 0.167 * sin(t * 32);
      const blade = sin(phase * 2) + 0.584 * sin(phase * 3.019) + 0.647 * (r() - 0.5);
      return 0.031 * sin(q * Math.PI) ** 2 * (blade + 0.658 * sin(phase));
    });
  }
  noise(
    0.63,
    0.418,
    (t) => 0.014 + 0.094 * smooth(11.4, 13.8, t) * smooth(21.37, 18.31, t) * (0.71 + 0.279 * sin(2.712 * t)),
  );
  for (const [at, n] of [
    [44.977, 554],
    [45.21, 830],
    [45.461, 1108],
  ])
    bell(at, n, 0.073, 4.322, -0.106);
}
