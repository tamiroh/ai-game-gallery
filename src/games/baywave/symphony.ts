import { bars } from "./waltz";
import type { Score } from "./east-audio";
import { clamp, TAU } from "./map";
import { hz } from "./studio";

const { sin, exp, sqrt } = Math;
type Tone = "violin" | "cello" | "horn" | "flute" | "reed";
const mask = 2047;
function resonator(tone: Tone, key: number) {
  const n = mask + 1;
  const wave = new Float32Array(n + 1);
  const f = hz(key);
  const formant = (a: number, b: number) => exp(-(a * a) / (b * b));
  const count = Math.min(42, Math.floor(8330 / f));
  for (let h = 1; h <= count; h++) {
    const t = h * f;
    const bright =
      0.278 + 0.63 * formant(t - 487, 164) + 0.539 * formant(t - 962, 116) + 0.539 * formant(t - 2476, 742);
    const weight =
      tone === "flute"
        ? ([0, 1, 0.267, 0.133, 0.021, 0.008][h] ?? 0)
        : tone === "horn"
          ? (exp(-t / 1283) * (0.46 + 0.683 * formant(t - 482, 357))) / h ** 0.71
          : tone === "reed"
            ? ((h % 2 ? 0.52 : 0.343) * (0.231 + formant(t - 1292, 678) + 0.23 * formant(t - 3038, 675))) / h ** 0.667
            : tone === "cello"
              ? (0.29 + 0.51 * formant(t - 282, 78) + 0.65 * formant(t - 593, 214) + 0.302 * formant(t - 1532, 350)) /
                h ** 0.981
              : bright / h ** 0.883;
    if (!weight) continue;
    const shift = h * h * 0.376 + h * 0.49;
    for (let i = 0; i < n; i++) wave[i] += weight * sin((h * TAU * i) / n + shift);
  }
  let square = 0;
  for (const s of wave) square += s * s;
  const scale = 0.54 / sqrt(square / n);
  for (let i = 0; i < n; i++) wave[i] *= scale;
  wave[n] = wave[0];
  return wave;
}
export function symphony({ r, add, noise }: Score) {
  const waves = new Map<string, Float32Array>();
  function play(tone: Tone, key: number, at: number, len: number, gain: number, pan: number, n = 1, pluck = false) {
    const tag = tone + key;
    if (!waves.has(tag)) waves.set(tag, resonator(tone, key));
    const wave = waves.get(tag)!;
    const string = tone === "cello" || tone === "violin";
    const attack = pluck ? 0.008 : Math.min(len * 0.376, tone === "horn" ? 0.157 : string ? 0.061 : 0.082);
    const release = pluck ? 0.068 : 0.101;
    for (let j = 0; j < n; j++) {
      const offset = r() * 0.015,
        position = pan + r() * 0.134 - 0.067;
      const drift = 1 + (r() - 0.5) * (n > 1 ? 0.00823 : 0.0012);
      const vibrato = TAU * (4.561 + r() * 1.47);
      const amount = (pluck ? 0.0002 : string ? 0.0045 : tone === "horn" ? 0.0011 : 0.0023) * (0.688 + r() * 0.53);
      const wobble = r() * TAU,
        slide = 0.0032 + 0.006 * r();
      const freq = (hz(key) * (mask + 1)) / 24000;
      const amplitude = (gain * (0.857 + 0.282 * r())) / sqrt(n);
      let phase = r() * mask,
        flutter = 0;
      add(at + offset, len + release, position, (t, q) => {
        const a = clamp(t / attack),
          b = clamp((len + release - t) / (release * 1.42));
        const bow = pluck ? exp(-q * 3.72) : 0.843 + 0.144 * sin(q * 3.92 - 0.24);
        const air = exp(-28.3 * t);
        flutter += 0.278 * (r() - 0.5 - flutter);
        phase += freq * (drift - slide * air + amount * sin(wobble + t * vibrato) * a);
        const i = (phase | 0) & mask,
          f = phase % 1;
        const s = wave[i] + (wave[i + 1] - wave[i]) * f;
        const fizz = flutter * (string ? 0.082 + 0.251 * air : tone === "flute" ? 0.217 + 0.141 * air : 0.024);
        return amplitude * bow * (s + fizz) * a * b;
      });
    }
  }
  function harp(at: number, key: number, v: number) {
    const f = TAU * hz(key),
      phase = r() * TAU;
    add(at, 1.8, 0.523 + r() * 0.151, (t) => {
      const p = f * t;
      return (
        v *
        (sin(p) +
          0.33 * sin(p * 1.0037) +
          0.477 * sin(p * 2.001 + phase) * exp(-t * 3) +
          0.23 * sin(3.007 * p) * exp(-t * 5.21)) *
        exp(-3.39 * t) *
        clamp(t * 312)
      );
    });
  }
  function drum(at: number, key: number, v: number) {
    const f = hz(key) * TAU;
    let sound = 0;
    add(at, 1.441, -0.293, (t) => {
      const p = t * f + 0.33 * sin(f * t * 0.62) * exp(-12 * t);
      sound += 0.32 * (r() - 0.5 - sound);
      return (
        v *
        (sin(p) +
          0.65 * sin(1.513 * p + 0.47) * exp(-t * 2) +
          0.533 * sin(2.038 * p) * exp(-t * 4) +
          sound * exp(-t * 26) * 4) *
        exp(-3.734 * t)
      );
    });
  }
  function cymbal(at: number) {
    for (const pan of [-0.571, 0.236]) {
      let b = 0,
        l = 0;
      add(at, 3.346, pan, (t) => {
        const sample = r() - 0.5;
        b += 0.872 * (sample - b);
        l += 0.373 * (sample - l);
        return (b - l) * exp(-t * 2.106) * 0.268 * (0.834 + 0.15 * sin(11 * t));
      });
    }
  }
  bars.forEach(({ chord, theme }, i) => {
    const t = i * 2;
    const [root, fifth, tenor, alto, middle, high] = chord;
    const quiet = i >= 8 && i < 12,
      climax = i >= 12,
      accent = i % 4 === 0;
    const v = quiet ? 0.731 : climax ? 1.117 : 0.987;
    let start = t;
    for (let j = 0; j < theme.length; j += 2) {
      const key = theme[j],
        length = theme[j + 1] / 6;
      const lead = v * (j === 0 ? 1.047 : j % 4 === 0 ? 0.988 : 0.897);
      if (quiet) {
        play("reed", key, start, length * 0.938, 0.076 * lead, 0.157);
        play("flute", key + 12, start + 0.012, length * 0.966, 0.067 * lead, -0.288);
      } else {
        play("violin", key, start, length * 0.989, 0.094 * lead, -0.462, 4);
        if (i === 2 || i === 6 || climax)
          play("flute", key + (key < 81 ? 12 : 0), start, length * 0.967, 0.036 * lead, -0.116);
        if (climax || i === 3) play("horn", key - 12, start + 0.009, length * 0.948, 0.052 * lead, 0.361, 2);
      }
      start += length;
    }
    play("cello", root, t, quiet ? 0.661 : 1.211, 0.084 * v, 0.679, 2, quiet);
    play("cello", fifth, t + 4 / 3, 0.548, 0.06 * v, 0.697, 2, true);
    play("cello", tenor, t, quiet ? 0.468 : 1.776, 0.052 * v, 0.414, 2, quiet);
    if (!quiet) {
      play("horn", alto, t + 0.031, 1.811, 0.054 * v, 0.253, 2);
      play("horn", middle, t + 0.047, 1.684, 0.035 * v, 0.364);
    }
    for (const j of [1, 2]) {
      const at = t + (j * 2) / 3;
      play("violin", middle, at, 0.447, 0.044 * v, -0.213, 2, quiet);
      play("violin", high, at, 0.43, 0.039 * v, 0.116, 2, quiet);
      if (quiet) play("cello", alto, at, 0.314, 0.052, 0.446, 2, true);
    }
    const cascade = i % 4 === 3 || quiet || climax;
    for (let j = 0; j < 6; j++) {
      const key = [tenor, alto, middle, high, middle, alto][j];
      if (cascade || j % 2 === 0) harp(t + j / 3, key + (cascade && i % 2 === 1 ? 12 : 0), cascade ? 0.043 : 0.026);
    }
    if (accent || (!quiet && i % 2 === 0)) drum(t, root + 12, (accent ? 0.106 : 0.061) * v);
    if (i === 0 || i === 12 || i === 15) cymbal(t + 0.017);
    if (i === 6 || i === 11 || i === 14) for (let j = 0; j < 9; j++) drum(t + 1 + j / 9, 45, 0.017 + j * 0.007);
  });
  noise(0.058, 0.006, (t) => 0.021 + 0.009 * sin((t * TAU) / 8));
}

export function auditorium(left: Float32Array, right: Float32Array) {
  const n = left.length;
  const tail = (channel: Float32Array, other: Float32Array, spacing: number) => {
    const result = new Float32Array(n);
    for (const [delay, amp] of [
      [1034, 0.193],
      [1617, 0.139],
      [2539, 0.121],
      [3671, 0.107],
      [4383, 0.084],
      [5681, 0.057],
    ]) {
      const offset = delay + spacing;
      const source = delay % 3 === 0 ? other : channel;
      for (let i = 0; i < n; i++) result[i] += amp * source[(i + n - offset) % n];
    }
    for (const interval of [1499, 1999, 2321, 2753, 3449]) {
      const d = interval + spacing;
      const ring = new Float32Array(d);
      let l = 0;
      for (let i = -48000; i < n; i++) {
        const j = (i + n) % n,
          k = (i + 48000) % d;
        const sample = ring[k];
        l += (sample - l) * 0.59;
        ring[k] = 0.658 * l + channel[j] * 0.045 + other[j] * 0.033;
        if (i >= 0) result[i] += l;
      }
    }
    return result;
  };
  const a = tail(left, right, 0),
    b = tail(right, left, 173);
  for (let i = 0; i < n; i++) {
    left[i] += a[i];
    right[i] += b[i];
  }
}
