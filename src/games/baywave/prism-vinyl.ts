import { clamp, TAU } from "./map";
import { revolution } from "./prism-plan";
import { hz } from "./studio";
import type { Score } from "./east-audio";

const { sin, exp } = Math;
const changes = [
  [38, 53, 60, 64, 69],
  [43, 53, 59, 64, 69],
  [36, 52, 59, 62, 67],
  [33, 55, 61, 64, 69],
  [38, 53, 57, 60, 64],
  [43, 53, 57, 59, 64],
  [40, 55, 59, 62, 66],
  [33, 55, 61, 65, 70],
  [41, 52, 57, 60, 67],
  [40, 50, 56, 60, 67],
  [33, 52, 55, 59, 62],
  [44, 54, 60, 65, 70],
  [43, 53, 59, 62, 69],
  [42, 52, 58, 61, 68],
  [41, 52, 57, 60, 67],
  [33, 55, 61, 64, 70],
];
const licks = [
  [0, 0.55, 72, 1.1],
  [0, 1.832, 76, 0.593],
  [0, 2.61, 77, 1.31],
  [1, 0.842, 76, 0.49],
  [1, 1.594, 74, 0.64],
  [1, 2.518, 71, 1.633],
  [2, 0.598, 69, 0.772],
  [2, 1.59, 67, 1.491],
  [3, 2.52, 69, 0.38],
  [3, 3.031, 73, 0.488],
  [4, 0.024, 74, 1.532],
  [4, 2.04, 72, 0.391],
  [4, 2.621, 69, 0.996],
  [5, 0.87, 64, 0.722],
  [5, 2.032, 67, 0.626],
  [5, 2.949, 69, 0.718],
  [6, 0.524, 71, 1.183],
  [6, 2.053, 74, 1.31],
  [7, 0.951, 73, 0.728],
  [7, 2.031, 70, 0.644],
  [8, 0.03, 69, 1.642],
  [8, 1.832, 72, 0.696],
  [8, 2.822, 76, 2.034],
  [9, 1.331, 75, 0.36],
  [9, 1.722, 76, 0.61],
  [9, 2.496, 80, 1.186],
  [10, 0.08, 79, 0.48],
  [10, 0.71, 76, 0.53],
  [10, 1.412, 72, 0.76],
  [10, 2.608, 71, 0.84],
  [11, 0.52, 70, 0.614],
  [11, 2.086, 68, 1.479],
  [12, 0.581, 67, 1.413],
  [13, 0.57, 66, 0.62],
  [13, 1.49, 64, 0.837],
  [13, 2.792, 61, 0.421],
  [14, 0.12, 60, 1.249],
  [14, 1.634, 64, 0.78],
  [14, 2.976, 65, 1.612],
  [15, 1.08, 64, 0.44],
  [15, 1.731, 61, 0.517],
  [15, 2.651, 64, 0.66],
];

export function prismVinyl({ add, r, noise, bell }: Score) {
  const beat = revolution / 4;
  noise(0.654, 0.036, (t) => 0.011 + 0.0039 * sin((TAU * t) / revolution));
  changes.forEach(([root, ...chord], i) => {
    const at = i * revolution;
    const next = changes[(i + 1) % changes.length][0];
    for (let j = 0; j < 6; j++) {
      const v = 0.196 * r() ** 3;
      add(at + (j === 0 ? 0.127 : revolution * r()), 0.018, r() - 0.5, (t) => v * (r() - 0.5) * exp(-443 * t));
    }
    for (const [u, w, amp] of [
      [0, 1.02, 1],
      [1.51, 0.378, 0.799],
      [2.61, i % 4 === 3 ? 0.377 : 1.1, 0.639],
    ]) {
      for (const [n, key] of chord.entries()) {
        const f = TAU * hz(key);
        add(at + u * beat + n * 0.007, w * beat + 0.146, -0.45 + 0.209 * n, (t, q) => {
          const a = f * t + 0.036 * sin(32 * t) + 0.017 * sin((t * TAU) / revolution);
          const hammer = 0.99 * sin(2.01 * a) * exp(-t * 11);
          return (
            0.083 *
            amp *
            clamp(t * 181) *
            (sin(a + hammer) + 0.363 * sin(2.003 * a) + 0.157 * sin(3.001 * a)) *
            exp(-2.23 * q)
          );
        });
      }
    }
    for (const [u, key, w] of [
      [0.028, root, 1.22],
      [1.56, root + 12, 0.391],
      [2.249, root + 7, 0.527],
      [3.069, root, 0.412],
      [3.566, next + (i % 2 ? -1 : 1), 0.4],
    ]) {
      const f = hz(key) * TAU;
      add(at + u * beat, w * beat, -0.082, (t, q) => {
        const a = t * f + 0.36 * sin(38 * t) * exp(-t * 27);
        return (
          0.249 *
          (sin(a) + 0.436 * sin(2.002 * a) + 0.173 * sin(3 * a) * exp(-t * 15)) *
          clamp(t * 272) *
          exp(-1.769 * q)
        );
      });
    }
    for (const u of i % 4 === 3 ? [0, 1.572, 2.553, 3.54] : [0, 1.812, 2.531]) {
      add(
        at + u * beat,
        0.282,
        0.013,
        (t) => 0.359 * sin(TAU * (54 * t + 2.321 * (1 - exp(-41 * t)))) * exp(-t * 18.12),
      );
    }
    for (const u of [1.033, 3.044]) {
      let last = 0;
      add(at + u * beat, 0.194, 0.136, (t) => {
        const x = r() - 0.5;
        last += 0.496 * (x - last);
        return (0.581 * last + 0.109 * sin(TAU * 183 * t)) * exp(-23 * t);
      });
    }
    for (let j = 0; j < 8; j++) {
      const delay = j % 2 ? 0.536 : 0;
      let low = 0;
      const volume = j % 2 ? 0.132 : 0.083;
      add(at + (Math.floor(j / 2) + delay) * beat, j === 7 ? 0.204 : 0.125, -0.467, (t) => {
        const x = r() - 0.5;
        low += 0.795 * (x - low);
        return volume * (x - low) * exp(-(j === 7 ? 19 : 51) * t);
      });
    }
    if (i === 7 || i === 15)
      for (let j = 0; j < 3; j++) bell(at + (2.97 + j * 0.327) * beat, hz(chord[j] + 24), 0.032, 5.341, 0.556);
  });
  for (const [bar, u, key, length] of licks) {
    const f = TAU * hz(key);
    for (const [shift, amp, pan] of [
      [0, 0.143, 0.124],
      [0.327, 0.029, -0.616],
      [0.61, 0.013, 0.681],
    ]) {
      add(bar * revolution + u * beat + shift, length * beat + 0.099, pan, (t, q) => {
        const a = f * t + 0.091 * sin(32 * t) * clamp(t * 6) - 0.814 * (1 - exp(-t * 42));
        return (
          amp *
          clamp(t * 52) *
          exp(-1.883 * q) *
          (sin(a + 0.531 * sin(a) * exp(-t * 6)) + 0.279 * sin(2.002 * a) + 0.117 * sin(3.013 * a))
        );
      });
    }
  }
}
