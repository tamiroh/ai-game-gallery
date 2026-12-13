import type { Score } from "./east-audio";
import { TAU } from "./map";
import { hz } from "./studio";

const { sin, cos, exp, sqrt } = Math;
function song({ add }: Score, at: number, pitch: number, pan: number, level: number, speed: number) {
  for (let echo = 0; echo < 4; echo++) {
    const weight = level * (echo === 0 ? 1 : 0.37 ** echo),
      stereo = echo % 2 === 0 ? pan : -pan;
    let phase = 0;
    add(at + echo * 0.419, 3.362 * speed, stereo, (t, q) => {
      const rise = 0.56 + 0.619 * sin(q * 3.094 + 1.16) + 0.715 * q - 0.076 * sin(q * 11.08 + 0.2);
      const vibrato = 1 + 0.012 * sin(q * 64) + 0.004 * cos(63.425 * t);
      phase += (pitch * rise * vibrato * TAU) / 24000;
      const air = 0.084 * sin(4 * phase + 0.4) + 0.031 * sin(7 * phase) * exp(-q * 6);
      const call =
        0.661 * sin(phase + 0.231 * sin(phase * 2)) + 0.473 * sin(phase * 2 + 0.86) + 0.228 * sin(phase * 3 + 0.311);
      return weight * sin(q * Math.PI) ** 2 * (call + air);
    });
  }
}
export function reef(score: Score) {
  const { add, r, noise, bell } = score;
  noise(0.036, 0.0046, (t) => 0.084 + 0.033 * cos((t * TAU) / 4) + 0.027 * sin((t * TAU) / 8));
  noise(0.103, 0.0211, (t) => 0.025 + 0.012 * sin((t * TAU) / 2));
  for (const [at, key, pan, level, speed] of [
    [0.18, 43, -0.64, 0.087, 1.18],
    [4.721, 38, 0.567, 0.124, 0.843],
    [6.413, 61, 0.114, 0.032, 0.543],
    [10.336, 47, 0.371, 0.104, 1.15],
    [13.42, 40, -0.64, 0.083, 0.931],
  ]) {
    song(score, at, hz(key), pan, level, speed);
  }
  for (let k = 0; k < 4; k++) {
    const chord = [
      [38, 57, 64, 65, 72],
      [34, 53, 60, 62, 69],
      [41, 57, 60, 64, 67],
      [36, 55, 62, 67, 69],
    ][k];
    chord.forEach((note, i) => {
      const f = hz(note);
      for (const d of [-1, 1]) {
        add(k * 4 + 0.06 * i + 0.213, 6.241, d * (0.193 + 0.131 * i), (t, q) => {
          const phase = t * f * TAU * (1 + 0.0021 * d) + 0.143 * sin(t * 3 + d);
          const a = i ? 0.0171 : 0.051;
          return a * sin(q * Math.PI) ** 2 * (sin(phase) + 0.23 * sin(phase * 2.001) + 0.09 * sin(phase * 3.003));
        });
      }
    });
  }
  for (const [at, n] of [
    [0.42, 81],
    [0.783, 84],
    [1.51, 88],
    [3.421, 76],
    [4.77, 77],
    [5.251, 81],
    [7.386, 72],
    [8.316, 76],
    [8.701, 79],
    [9.11, 84],
    [11.714, 69],
    [12.252, 74],
    [13.41, 79],
    [15.1, 72],
  ]) {
    const pan = sin(at * 12.415) * 0.628;
    for (let i = 0; i < 4; i++) bell(at + 0.362 * i, hz(n) * 0.5, 0.061 * 0.44 ** i, 1.431, i % 2 ? -pan : pan);
  }
  for (let n = 0; n < 34; n++) {
    const start = r() * 16,
      dir = r() * 1.784 - 0.892;
    const pitch = 233 + 671 * r() ** 2;
    const v = 0.0131 + r() ** 2 * 0.087;
    const count = 3 + Math.floor(7 * r());
    for (let i = 0; i < count; i++) {
      const f = pitch * (0.784 + 0.418 * r() + sqrt(i / count) * 0.783);
      const a = r() * 0.247 + 0.047;
      add(start + 0.061 * i + r() * 0.046, a, dir * 0.846 + 0.154 * r(), (t, q) => {
        const angle = t * f * TAU * (1 + 0.22 * q);
        return v * exp(-7.53 * q) * Math.min(1, q * 68.4) * (sin(angle) + 0.141 * sin(2.241 * angle));
      });
    }
  }
  for (let i = 0; i < 196; i++) {
    const f = 731 + r() * 4367;
    const v = 0.006 + 0.038 * r() ** 2;
    add(
      16 * r(),
      0.0041 + r() * 0.032,
      r() * 1.934 - 0.967,
      (t, q) => v * exp(-q * 7.3) * (sin(f * TAU * t * (1 - q * 0.227)) + r() - 0.5),
    );
  }
}
