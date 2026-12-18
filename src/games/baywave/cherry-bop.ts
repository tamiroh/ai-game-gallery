import { type Score } from "./east-audio";
import { clamp, TAU } from "./map";
import { hz } from "./studio";

const { sin, exp } = Math;
const changes = [
  [33, 52, 57, 61, 67],
  [38, 54, 57, 60, 64],
  [40, 56, 59, 62, 66],
  [42, 52, 58, 61, 66],
  [47, 54, 57, 62, 66],
];
const bars = [0, 1, 0, 0, 1, 1, 0, 3, 4, 2, 0, 2, 1, 2, 0, 2];
const lines = [
  [64, 69, 72, 73, 76, 0, 73, 69],
  [66, 69, 72, 0, 0, 69, 66, 64],
  [69, 0, 0, 72, 73, 69, 64, 61],
  [60, 61, 64, 0, 0, 0, 61, 64],
  [66, 0, 69, 72, 74, 0, 78, 76],
  [74, 72, 69, 0, 66, 69, 67, 66],
  [64, 69, 73, 76, 81, 0, 0, 76],
  [78, 76, 73, 70, 66, 0, 64, 61],
  [62, 66, 69, 71, 74, 0, 78, 0],
  [76, 0, 74, 71, 68, 69, 71, 0],
  [72, 73, 76, 79, 81, 0, 0, 0],
  [0, 80, 81, 80, 76, 74, 71, 68],
  [69, 72, 74, 76, 78, 0, 76, 74],
  [71, 68, 64, 0, 0, 64, 69, 71],
  [73, 0, 76, 0, 69, 0, 0, 64],
  [68, 71, 74, 0, 76, 74, 71, 68],
];
export function cherryBop(score: Score) {
  const { add, r, noise } = score;
  noise(0.032, 0.517, (t) => 0.0096 + 0.0021 * sin(TAU * 0.75 * t));
  const guitar = (start: number, key: number, length: number, slide: boolean, volume: number) => {
    const f = hz(key);
    const signal = (t: number, q: number) => {
      const kick = slide ? 2.597 : 0;
      const a =
        TAU * f * (t + 0.000166 * sin(31 * t) * clamp(t * 6)) + (kick + 0.086) * exp(-t * 33) + 0.094 * sin(13 * t);
      const edge = exp(-9 * t);
      const tone =
        sin(a) + 0.53 * sin(2.001 * a) + (0.31 + 0.087 * edge) * sin(3.003 * a) + edge * 0.146 * sin(5.014 * a);
      return volume * clamp(t * 637) * exp(-2.38 * q) * (tone + 0.178 * edge * sin(4.013 * a));
    };
    add(start, length, -0.166, signal);
    add(start + 0.116, length, 0.465, (t, q) => 0.206 * signal(t, q));
  };
  for (const [bar, id] of bars.entries()) {
    const [root, ...notes] = changes[id];
    const next = changes[bars[(bar + 1) % bars.length]][0];
    const minor = id === 4;
    const base = 2 * bar;
    const phrase = lines[bar];
    for (let i = 0; i < 4; i++) {
      const end = bar === 15 && i === 3;
      const at = base + i * 0.5;
      const strong = i % 2 === 0;
      const skip = (bar === 3 || bar === 10) && i === 3;
      const slap = strong ? 0.159 : 0.127;
      const bass = [
        root,
        root + (minor ? 3 : 4),
        root + 7,
        id === bars[(bar + 1) % 16] ? root + 9 : next + (next >= root ? -1 : 1),
      ][i];
      const f = hz(bass);
      add(at, 0.446, -0.154, (t, q) => {
        const a = TAU * f * t + 0.243 * sin(12 * t) + 0.492 * exp(-t * 61);
        const pick = (r() - 0.5) * 0.919 * exp(-87 * t);
        return (
          slap *
          clamp(t * 579) *
          exp(-q * 2.991) *
          (sin(a) + 0.554 * sin(2 * a) + 0.32 * sin(3.01 * a) * exp(-11 * t) + pick)
        );
      });
      for (let j = 0; j < 2; j++) {
        const n = 2 * i + j,
          start = at + (j ? 0.319 : 0),
          key = phrase[n];
        if (key) {
          const bend = n > 0 && key - phrase[n - 1] === 1;
          const length = (j ? 0.201 : 0.344) + (phrase[n + 1] === 0 ? 0.228 : 0) + (phrase[n + 2] === 0 ? 0.187 : 0);
          guitar(start + (j ? 0.004 : 0.001), key, length, bend, j ? 0.067 : 0.092);
          if (bar % 4 === 2 && (!j || n === 5) && key >= 72)
            guitar(start + 0.006, key - 12, length * 0.821, false, 0.033);
        }
        let low = 0;
        const accent = (!j && i === 0 && bar % 4 === 0) || (skip && j);
        add(start, accent ? 0.467 : j ? 0.119 : 0.142, 0.529, (_, q) => {
          const a = r() - 0.5;
          low += 0.484 * (a - low);
          return (accent ? 0.223 : j ? 0.116 : 0.087) * (a - low) * exp(-q * 6.462);
        });
      }
      if (!skip)
        for (const [n, key] of notes.entries()) {
          const lead = (strong ? 3 - n : n) * 0.008;
          const start = at + (strong ? 0.326 : 0.014) + lead;
          add(start, strong ? 0.127 : 0.223, 0.313, (t, q) => {
            const a = TAU * t * hz(key) + 0.044 * sin(37 * t);
            return (
              (strong ? 0.026 : 0.049) * exp(-q * 4.483) * (sin(a) + 0.574 * sin(2.003 * a) + 0.198 * sin(4.03 * a))
            );
          });
        }
      if (strong || end) {
        add(at, 0.281, 0.016, (t) => 0.213 * sin(TAU * 55 * t - 7.214 * exp(-t * 45)) * exp(-15 * t));
      } else if (!skip) {
        let dust = 0;
        add(at + 0.011, 0.248, -0.37, (t, q) => {
          const x = r() - 0.5;
          dust += 0.568 * (x - dust);
          return (0.37 * (x - dust * 0.588) + 0.13 * sin(1122 * t) * exp(-33 * t)) * exp(-q * 5.32);
        });
        for (let j = 0; j < 3; j++) add(at + 0.008 * j, 0.112, 0.281, (t) => 0.131 * (r() - 0.5) * exp(-43 * t));
      }
    }
    if (bar % 4 === 3) {
      for (const [i, key] of [52, 54, 49, 45].entries()) {
        add(
          base + 1.518 + 0.119 * i,
          0.197,
          0.453 - 0.241 * i,
          (t, q) =>
            (0.11 * sin(TAU * t * hz(key) + 0.327 * exp(-t * 45)) + 0.153 * (r() - 0.5) * exp(-67 * t)) *
            exp(-5.31 * q),
        );
      }
    }
  }
}
