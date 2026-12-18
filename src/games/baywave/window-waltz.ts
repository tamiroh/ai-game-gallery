import type { Score } from "./east-audio";
import { hz } from "./studio";
import { clamp, TAU } from "./map";

const { exp, sin } = Math;
const chords = [
  [45, 52, 60, 64],
  [38, 53, 60, 65],
  [43, 53, 59, 62],
  [36, 52, 59, 64],
  [41, 52, 57, 60],
  [47, 53, 57, 62],
  [40, 52, 56, 62],
  [45, 52, 60, 64],
  [43, 52, 57, 60],
  [38, 54, 57, 60],
  [43, 53, 59, 62],
  [48, 52, 59, 64],
  [41, 53, 57, 64],
  [38, 53, 57, 60],
  [40, 52, 56, 62],
  [45, 52, 57, 60],
];
const tune = [
  [76, 0, 72, 74, 76, 79],
  [77, 0, 0, 76, 74],
  [71, 0, 67, 69, 71, 74],
  [76, 0, 72],
  [69, 0, 72, 0, 76],
  [77, 0, 0, 74, 71],
  [68, 69, 71, 0, 74],
  [72, 0, 0, 71, 69],
  [79, 0, 76, 77, 79, 81],
  [78, 0, 0, 76, 74],
  [71, 0, 74, 0, 77, 79],
  [76, 0, 0, 74, 72],
  [69, 0, 72, 74, 76],
  [77, 0, 74, 69, 65],
  [68, 0, 71, 0, 76, 74],
  [69, 0, 0, 0, 64, 68],
];

export function windowWaltz({ add, bell, r }: Score, glass: boolean) {
  const string = (at: number, note: number, length: number, v: number, pan: number) => {
    const angular = TAU * hz(note);
    add(at, length, pan, (t, q) => {
      const a = angular * t;
      const onset = exp(-t * 11);
      const f = a + 0.134 * onset * sin(a * 2.002);
      const note =
        sin(f) + 0.373 * sin(1.0021 * a) + 0.384 * sin(a * 2.009) * exp(-q * 2.862) + 0.196 * sin(a * 3.016) * onset;
      const felt = (r() - 0.5) * 0.43 * exp(-t * 108);
      return v * (note + felt) * exp(-q * 3.791) * clamp(t * 241);
    });
  };
  const line = (at: number, note: number, length: number, v: number, pan: number) => {
    const angular = hz(note) * TAU;
    add(at, length, pan, (t, q) => {
      const a = t * angular + 0.177 * sin(t * 32.34) * clamp(6 * t);
      const air = sin(a + 0.582 * sin(a)) + 0.223 * sin(2.003 * a) + 0.174 * sin(3.002 * a) + 0.115 * sin(4.008 * a);
      return v * air * clamp(t * 13) * clamp((length - t) * 5.7) * (0.692 + 0.332 * sin(q * 3.14));
    });
  };
  for (const [i, b] of chords.entries()) {
    const start = i * 2,
      bar = tune[i];
    string(start, b[0] + (glass ? 12 : 0), 1.231, glass ? 0.143 : 0.209, -0.157);
    if (glass) {
      for (const [j, n] of [1, 2, 3, 2, 1].entries()) {
        string(start + (j + 1) / 3, b[n] + 12, 1.362, 0.082 + 0.021 * (j % 2), -0.546 + j * 0.223);
      }
      line(start + 0.09, b[2], 1.977, 0.039, -0.322);
    } else {
      line(start + 0.003, b[1], 2.067, 0.081, -0.488);
      for (const j of [1, 2]) {
        const at = start + (2 * j) / 3 + 0.017;
        for (let a = 1; a <= 3; a++) string(at + a * 0.012, b[a], 0.574, 0.073, 0.079 + 0.128 * a);
      }
    }
    for (let j = 0; j < bar.length; j++) {
      const n = bar[j];
      if (!n) continue;
      let end = j + 1;
      while (end < 6 && !bar[end]) end++;
      const at = start + j / 3 + (j % 2 ? 0.013 : 0),
        len = (end - j) / 3,
        pan = (n - 73) * 0.041;
      const accent = j === 0 ? 1 : 0.787;
      if (glass) {
        bell(at, hz(n), 0.186 * accent, 2.814, pan);
        bell(at + 0.227, hz(n), 0.033, 3.07, -0.43 - pan);
        if (len > 0.65) bell(at + 0.046, hz(n + 12), 0.051, 3.416, 0.457);
      } else {
        line(at, n, len + 0.123, 0.169 * accent, pan + 0.136);
        string(at + 0.013, n - 12, len + 0.367, 0.131 * accent, -0.19);
        if (j === 0) string(at + 0.017, n, 1.919, 0.074, -0.364);
      }
    }
  }
}
