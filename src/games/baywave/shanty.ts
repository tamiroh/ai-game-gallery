import type { Score } from "./east-audio";
import { TAU } from "./map";
import { hz } from "./studio";

const { sin, exp, min, PI } = Math;
const roots = [38, 38, 43, 45, 38, 43, 45, 38, 47, 43, 38, 45, 47, 43, 45, 38];
const air = [
  [69, 71, 74, 74, 73, 71],
  [69, 66, 62, 66, 0, 69],
  [67, 71, 74, 79, 0, 78],
  [76, 0, 73, 69, 0, 67],
  [66, 69, 74, 78, 76, 74],
  [71, 0, 67, 62, 67, 71],
  [73, 71, 69, 76, 73, 69],
  [74, 0, 0, 0, 0, 78],
  [78, 76, 74, 71, 74, 78],
  [79, 0, 83, 79, 0, 78],
  [81, 78, 74, 69, 0, 66],
  [64, 69, 73, 76, 0, 81],
  [78, 0, 74, 71, 74, 78],
  [79, 78, 76, 74, 71, 67],
  [69, 71, 73, 76, 0, 73],
  [74, 0, 0, 74, 0, 0],
];

export function regatta(score: Score) {
  const { add, r, noise, bell } = score;
  function reed(at: number, key: number, duration: number, pan: number, power: number) {
    const f = hz(key),
      slide = r() * 0.221 - 0.118;
    add(at, duration, pan, (t, u) => {
      const a = f * TAU * t + 0.087 * sin(35.6 * t + pan) + slide * exp(-21 * t);
      const wave =
        sin(a) + 0.336 * sin(a * 2 + 0.72) + 0.263 * sin(a * 3 + 0.71) + 0.081 * sin(5 * a) + 0.033 * sin(6 * a);
      const pair = 0.474 * sin(a * 1.006) + 0.139 * sin(a * 2.012 + 1.221) + 0.079 * sin(a * 4.028);
      const shape = min(t * 64, 1, (1 - u) * duration * 21);
      return power * shape * (wave + pair) * (0.633 + 0.294 * exp(-4 * u)) * (1 + 0.057 * sin(37.28 * t));
    });
  }
  function choir(at: number, key: number, length: number, loud: number) {
    const f = hz(key);
    for (const d of [-1, 1]) {
      const start = at + 0.017 * r(),
        phase = r() * TAU;
      const vibrato = 4.693 + 0.582 * r();
      const pitch = f * TAU * (1 + d * 0.004) * 0.5;
      add(start, length, d * 0.657, (t, u) => {
        const a = pitch * t + 0.129 * sin(vibrato * TAU * t + phase) + 0.284 * exp(-13 * t);
        const throat =
          sin(a) +
          0.493 * sin(2 * a) +
          0.645 * sin(3 * a) +
          0.341 * sin(4 * a) +
          0.338 * sin(5 * a) +
          0.192 * sin(6 * a);
        return loud * throat * sin(u * PI) ** 0.412 * (0.981 + 0.066 * sin(t * 29.73));
      });
    }
  }
  for (const [j, notes] of air.entries()) {
    const root = roots[j],
      minor = root === 47;
    for (const offset of [0, 0.5]) {
      const start = j + offset;
      const f = hz(root + (offset ? 7 : 0));
      add(start, 0.478, offset ? 0.221 : -0.186, (t, q) => {
        const a = f * t * TAU + 0.072 * sin(2 * PI * q);
        return 0.237 * min(1, t * 118) * exp(-q * 3.317) * (sin(a) + 0.473 * sin(a * 2.019) + 0.15 * sin(3.01 * a));
      });
      add(start, 0.173, -0.106, (t) => 0.193 * exp(-19 * t) * sin(264 * t + 5.816 * (1 - exp(-41 * t))));
      const chord = [root + 12, root + (minor ? 15 : 16), root + 19];
      for (const [n, k] of chord.entries()) reed(start + 0.146 + n * 0.012, k, 0.19, 0.41 + n * 0.11, 0.042);
      if (j % 4 !== 3 || offset) {
        let high = 0;
        add(start + 0.32, 0.146, -0.647, (t) => {
          const x = r() - 0.5;
          high += 0.33 * (x - high);
          return (x - high) * 0.14 * exp(-t * 18.104);
        });
      }
    }
    for (let i = 0; i < 6; i++) {
      const key = notes[i];
      if (!key) continue;
      const at = j + i / 6;
      let len = 1;
      while (i + len < 6 && !notes[i + len]) len++;
      reed(at, key, 0.014 + len / 6, -0.22, i % 3 ? 0.126 : 0.162);
      if (j % 4 >= 2 && i % 3 === 0) choir(at, key, 0.482, j >= 8 ? 0.061 : 0.044);
    }
  }
  for (const t of [0.006, 3.887, 7.937, 11.937]) bell(t, 587.333, 0.041, 1.633, -0.752);
  noise(0.086, 0.021, (t) => 0.072 + 0.018 * sin(1.571 * t));
}
