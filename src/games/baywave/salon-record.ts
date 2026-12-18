import type { Score } from "./east-audio";
import { TAU, clamp } from "./map";
import { hz } from "./studio";

const { sin, exp } = Math;
const changes = [
  [41, 57, 60, 62, 65],
  [38, 54, 60, 63, 69],
  [43, 58, 62, 65, 69],
  [36, 58, 62, 64, 67],
  [41, 57, 60, 62, 65],
  [45, 55, 61, 64, 70],
  [38, 53, 60, 62, 69],
  [36, 55, 58, 64, 67],
  [46, 53, 57, 62, 65],
  [47, 56, 59, 62, 65],
  [41, 57, 60, 64, 67],
  [38, 54, 60, 65, 69],
  [43, 53, 58, 62, 69],
  [36, 55, 58, 62, 64],
  [41, 53, 57, 60, 67],
  [36, 58, 61, 64, 67],
];
const lead = [
  [69, 72, 74, 72],
  [69, 66, 63, 62],
  [65, 67, 74, 72],
  [70, 69, 67, 64],
  [65, 69, 74, 76],
  [79, 76, 73, 70],
  [69, 65, 62, 65],
  [67, 64, 62, 60],
  [62, 65, 69, 72],
  [71, 68, 65, 62],
  [60, 64, 67, 69],
  [72, 75, 78, 81],
  [79, 74, 70, 67],
  [76, 74, 70, 67],
  [69, 65, 62, 60],
  [64, 67, 70, 67],
];
function record({ add, r, noise }: Score) {
  noise(0.443, 0.062, (t) => 0.016 + 0.006 * sin(t * TAU * 1.3125));
  for (let i = 0; i < 94; i++) {
    let grit = 0;
    const v = 0.119 * r() ** 3;
    add(r() * 32, 0.021, 0.19 * r() - 0.093, (t) => {
      grit += 0.687 * (r() - 0.5 - grit);
      return v * grit * exp(-462 * t);
    });
  }
}
export function salonRecord(score: Score) {
  const { add, r } = score;
  record(score);
  changes.forEach(([root, ...chord], i) => {
    const at = i * 2;
    const next = changes[(i + 1) % changes.length][0];
    const bass = [root, root + 7, root + 12, next + (next > root ? -1 : 1)];
    bass.forEach((key, j) => {
      const f = TAU * hz(key);
      add(at + j * 0.5, 0.47, -0.094, (t, q) => {
        const a = f * t + 0.18 * sin(7.85 * t) * exp(-4.1 * t);
        return (
          0.185 *
          clamp(t * 127) *
          exp(-2.981 * q) *
          (sin(a) + 0.557 * sin(2.003 * a) + 0.237 * sin(3 * a) * exp(-8 * t))
        );
      });
      const off = j % 2 === 1;
      let z = 0;
      add(at + j * 0.5 + (off ? 0.022 : 0), off ? 0.396 : 0.154, 0.286, (t, q) => {
        const noise = r() - 0.5;
        z += 0.579 * (noise - z);
        return (noise - z) * (off ? 0.129 : 0.083) * clamp(t * 211) * exp(-5 * q);
      });
    });
    const rhythm = i % 4 === 3 ? [0.004, 0.839, 1.491] : [0.31, 0.497, 1.323, 1.497];
    for (const beat of rhythm)
      chord.forEach((key, m) => {
        const f = hz(key);
        add(at + beat + 0.012 * m, 0.547, -0.253, (t, q) => {
          const a = t * TAU * f + 0.19 * sin(t * TAU * 1.3);
          return (
            0.063 *
            clamp(t * 317) *
            exp(-6.81 * q) *
            (sin(a) + 0.464 * sin(a * 2.006) + 0.137 * sin(a * 3.15) * exp(-9 * t))
          );
        });
      });
    const phrase =
      i % 4 === 2
        ? [
            [0.013, 0.72],
            [0.818, 0.203],
            [1.017, 0.47],
            [1.676, 0.262],
          ]
        : i % 4 === 3
          ? [
              [0.031, 0.379],
              [0.508, 0.266],
              [0.819, 0.622],
              [1.829, 0.142],
            ]
          : [
              [0.032, 0.313],
              [0.357, 0.204],
              [0.623, 0.776],
              [1.529, 0.383],
            ];
    phrase.forEach(([beat, len], m) => {
      const pitch = hz(lead[i][m]);
      const volume = (m === 2 ? 0.173 : 0.151) * (0.92 + 0.157 * r());
      const reed = (delay: number, gain: number, pan: number) =>
        add(at + beat + delay, len, pan, (t, q) => {
          const flutter = 0.187 * sin(34 * t) * clamp(4 * t) + 0.328 * sin(8.1679 * (t + at + beat));
          const a = pitch * TAU * t + flutter + 0.284 * exp(-27 * t);
          const env = clamp(t * 31) * clamp((1 - q) * 6.31) * (0.946 + 0.071 * sin(t * 34));
          const c =
            sin(a + 0.046 * sin(a * 2.001)) +
            0.263 * sin(3 * a) +
            0.145 * sin(2.003 * a) +
            0.102 * sin(5 * a) * exp(-3 * t);
          return c * env * volume * gain;
        });
      reed(0, 1, 0.139);
      reed(0.086, 0.161, -0.279);
    });
  });
}
