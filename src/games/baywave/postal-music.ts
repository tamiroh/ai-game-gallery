import { TAU, clamp } from "./map";
import type { Score } from "./east-audio";
import { hz } from "./studio";
const { sin, exp, PI } = Math;
const waltz = [
  [50, 57, 64, 66, 78, 81, 85, 81],
  [46, 57, 61, 66, 76, 73, 69, 66],
  [47, 54, 62, 66, 73, 74, 78, 85],
  [42, 54, 61, 66, 81, 76, 73, 69],
  [43, 54, 59, 62, 71, 78, 86, 83],
  [50, 57, 62, 66, 81, 78, 73, 74],
  [40, 55, 59, 64, 69, 71, 78, 76],
  [45, 55, 61, 64, 73, 76, 81, 85],
];
function hoot({ add, noise, r }: Score) {
  noise(0.271, 0.073, (t) => 0.031 + 0.144 * (0.5 + 0.5 * sin((t * TAU * 18) / 16 - PI)) ** 4);
  for (let i = 0; i < 18; i++) {
    const start = (i * 16) / 18 + 0.273;
    let a = 0,
      b = 0;
    add(start, 0.667, 0.086 * sin(1.579 * i), (t, q) => {
      const x = r() - 0.5;
      a += 0.141 * (x - a);
      b += 0.026 * (x - b);
      const flurry = sin(q * PI) ** 2 * (0.727 + 0.266 * sin(78 * t));
      return 0.627 * flurry * (a - b);
    });
  }
  for (const [at, key] of [
    [2.372, 66],
    [6.124, 69],
    [10.173, 66],
    [14.072, 64],
  ]) {
    for (const [delay, n, length] of [
      [0, key + 5, 0.217],
      [0.289, key, 0.562],
    ]) {
      const f = hz(n);
      add(at + delay, length, 0.01, (t, q) => {
        const a = f * TAU * t * (1 + 0.072 * exp(-q * 7) - 0.044 * q) + 0.17 * sin(TAU * t * 5);
        return 0.363 * clamp(t * 34) * sin(PI * q) ** 1.63 * (sin(a) + 0.135 * sin(2 * a));
      });
    }
  }
}
export function postalMusic(s: Score, bird: boolean) {
  if (bird) return hoot(s);
  const { add, bell } = s;
  for (const [i, [bass, g, h, j, ...melody]] of waltz.entries()) {
    const at = i * 2;
    const w = TAU * hz(bass);
    add(
      at,
      1.849,
      -0.347,
      (t, q) => 0.257 * clamp(36 * t) * exp(-q * 4.39) * (sin(w * t) + 0.449 * sin(2 * w * t) + 0.239 * sin(3 * w * t)),
    );
    for (const b of [2 / 3, 4 / 3]) {
      for (const [k, n] of [g, h, j].entries()) {
        const f = TAU * hz(n);
        add(at + b + k * 0.017, 0.821, 0.114 + 0.136 * k, (t, q) => {
          const a = f * t + 0.018 * sin(38 * t);
          return (
            0.098 *
            clamp(107 * t) *
            exp(-q * 3.741) *
            (sin(a) + 0.6 * sin(a * 1.003) + 0.17 * sin(a * 3) * exp(-11 * t))
          );
        });
      }
    }
    for (const [m, n] of melody.entries()) {
      const time = at + [0.009, 2 / 3, 1, 4 / 3][m];
      const f = hz(n),
        p = 0.211 * sin(i * 0.787) + 0.056 * m;
      add(time, 1.737, p, (t, q) => {
        const a = TAU * f * t;
        return (
          0.188 *
          clamp(731 * t) *
          exp(-q * 4.25) *
          (sin(a) + 0.547 * sin(1.004 * a) + 0.317 * sin(5.016 * a) * exp(-t * 11.2))
        );
      });
      bell(time + 0.176, f * 0.499, 0.089, 3.31, -p);
    }
  }
}
