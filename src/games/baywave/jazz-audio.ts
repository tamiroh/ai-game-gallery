import { clamp, TAU } from "./map";
import { hz } from "./studio";
import { beat, chorus, compPattern, shellBeats, split } from "./bluehour";
import type { Score } from "./east-audio";

const { sin, exp } = Math;
const fs = 24000;
function table(key: number, muted: boolean) {
  const n = 2048,
    f = hz(key),
    data = new Float32Array(n + 1);
  for (let h = 1; h <= Math.floor(8460 / f); h++) {
    const a = h * f;
    const band = (v: number, scale: number) => exp(-(((a - v) / scale) ** 2));
    const e =
      0.422 + 0.93 * band(516, 283) + 0.534 * band(1327, 392) + 0.734 * band(2112, 387) + 0.342 * band(3786, 682);
    const gain = (e * (h % 2 === 1 ? 0.863 : 0.972) * exp(-a / (muted ? 1292 : 4725))) / h ** 0.894;
    const phase = h * h * 0.189 + h * 0.313;
    for (let i = 0; i < n; i++) data[i] += gain * sin((TAU * i * h) / n + phase);
  }
  const norm = 0.581 / Math.sqrt(data.reduce((sum, q) => sum + q * q, 0) / n);
  for (let i = 0; i < n; i++) data[i] *= norm;
  data[n] = data[0];
  return (x: number) => {
    const p = (x - Math.floor(x)) * n;
    const j = Math.floor(p);
    return data[j] + (p - j) * (data[j + 1] - data[j]);
  };
}
export function horn(score: Score) {
  const { add, r } = score;
  const reeds = new Map<number, [(x: number) => number, (x: number) => number]>();
  let prev = 58,
    last = -1;
  return (at: number, key: number, length: number, power: number) => {
    if (!reeds.has(key)) reeds.set(key, [table(key, true), table(key, false)]);
    const [low, high] = reeds.get(key)!;
    const legato = at - last < 0.071;
    const start = legato ? clamp((prev - key) * 0.021, -0.145, 0.132) : -(0.012 + 0.032 * r());
    const target = hz(key) * (0.998 + r() * 0.004);
    const duration = length + 0.057;
    const vibrato = 4.917 + 0.795 * r();
    const fall = length > 0.479 && r() < 0.413;
    let cycle = r(),
      grit = 0,
      air = 0,
      wind = 0,
      reed = 0;
    add(at, duration, -0.076 + 0.073 * sin(at * 0.512), (t, q) => {
      const white = r() * 2 - 1;
      grit += 0.12 * (white - grit);
      air += 0.477 * (white - air);
      wind += 0.026 * (white - wind);
      reed += 0.004 * (white - reed);
      const shake = sin(TAU * t * vibrato + 0.187 * wind);
      const wobble = clamp((t - 0.107) * 4.683);
      const attack = 1 - exp(-t * (legato ? 163 : 79));
      const bend = start * exp(-t * 54) - 0.007 * exp(-t * 11.37);
      const slide = fall ? clamp((t - length + 0.08) * 7.3) ** 1.881 : 0;
      cycle += (target / fs) * (1 + bend + wobble * 0.009 * shake + 0.0029 * wind + 0.019 * reed - 0.099 * slide);
      const pressure =
        (legato ? 0.954 : 0.878) +
        0.116 * exp(-((q - 0.21) ** 2) * 7) +
        0.044 * wobble * shake +
        0.173 * reed -
        0.1 * q;
      const powerUp = clamp((attack * power * pressure - 0.479) * 1.826 + 0.176 * exp(-t * 11));
      const breath = 0.073 + 0.196 * exp(-t * 54) + 0.059 * clamp((q - 0.79) * 4);
      const mouth = 0.369 * grit + 0.5 * (air - wind);
      const tail = clamp((duration - t) / 0.104);
      const horn = (1 - powerUp) * low(cycle) + powerUp * high(cycle + 0.0018 * wind);
      return (
        0.387 * power * pressure * tail * (attack * horn + (mouth * breath + grit * 0.041) * (0.663 + 0.524 * attack))
      );
    });
    last = at + length;
    prev = key;
  };
}
export function upright({ add, r }: Score, at: number, key: number, v: number) {
  const f = hz(key);
  let knock = 0,
    sound = 0;
  const detune = 1 + 0.0019 * (r() - 0.5);
  add(at, 0.669, 0.469, (t, q) => {
    const wood = r() - 0.5;
    knock += 0.648 * (wood - knock);
    sound += 0.1 * (knock - sound);
    const p = TAU * f * (detune * t + 0.000474 * (1 - exp(-t * 40)));
    const neck = (0.144 * sin(p * 4.009) + 0.073 * sin(p * 6.037) + 0.096 * sin(p * 8.091)) * exp(-12.667 * t);
    const belly =
      0.613 * sin(p) +
      0.317 * sin(p * 2.0009 + 0.471) * exp(-2.988 * t) +
      0.211 * sin(p * 3.004 + 0.628) * exp(-3.877 * t);
    const finger = 0.7 * (knock - sound) * exp(-t * 72) + 0.512 * sound * exp(-22 * t);
    const body = 0.067 * sin(701 * t) * exp(-t * 10.49);
    return v * ((neck + belly) * clamp(t * 249) * exp(-3.175 * t) + finger + body) * clamp((1 - q) * 3.783);
  });
}
function chord({ add, r }: Score, at: number, notes: number[], v: number, length: number) {
  notes.forEach((key, i) => {
    const f = hz(key),
      detune = 1 + 0.00324 * (r() - 0.5);
    const color = v * (0.817 + 0.212 * r()) * (i === notes.length - 1 ? 1.184 : 1);
    add(at + 0.0041 * i, length, -0.71 + 0.15 * (i / notes.length), (t, q) => {
      const p = TAU * f * t;
      const tine = 0.36 * exp(-t * 7.76);
      const voice = sin(p + 0.616 * tine * sin(2.002 * p)) + 0.433 * sin(detune * p) + tine * sin(2.004 * p + 0.717);
      const hammer = 0.128 * exp(-t * 14.21) * (sin(p * 4.002) + sin(p * 5.046));
      return color * clamp(t * 167) * exp(-2.964 * q) * (voice + hammer);
    });
  });
}
export function ride({ add, r }: Score, at: number, v: number, accent = false) {
  const tint = 0.98 + r() * 0.077;
  let low = 0,
    mid = 0;
  const length = accent ? 1.019 : 0.697;
  add(at, length, -0.389, (t, q) => {
    const n = r() - 0.5;
    mid += 0.67 * (n - mid);
    low += 0.151 * (mid - low);
    const p = TAU * t * tint;
    const wash =
      0.488 * (mid - low) +
      0.668 * (n - mid) +
      0.043 * sin(6426 * p + 0.867 * sin(3932 * p)) +
      0.04 * sin(5358 * p + 1.163 * sin(2171 * p));
    const tap = 0.093 * sin(3067 * p) + 0.076 * sin(2471 * p + 0.4) + 0.052 * sin(7214 * p);
    return v * (wash * exp(-4.616 * q) + tap * exp(-31 * t) + (n - low) * 0.474 * exp(-136 * t));
  });
}
function drums({ add, r }: Score, at: number, n: number, end: boolean) {
  if (n !== 3 || end) {
    const intensity = n === 0 ? 0.419 : 0.283;
    add(at, 0.266, 0.247, (t, q) => {
      const p = TAU * (67 * t + 0.723 * (1 - exp(-t * 56)));
      return intensity * exp(-5.663 * q) * (sin(p) + 0.151 * sin(p * 2.023) + 0.237 * (r() - 0.5) * exp(-t * 63));
    });
  }
  if (n % 2 === 1) {
    let low = 0,
      air = 0;
    add(at + 0.017, 0.281, 0.152, (t, q) => {
      const x = r() - 0.5;
      low += 0.35 * (x - low);
      air += 0.795 * (x - air);
      const snap =
        0.37 * sin(TAU * (209 * t + 0.264 * (1 - exp(-84 * t)))) + 0.156 * sin(TAU * 326 * t) + 0.066 * sin(2872 * t);
      return 0.246 * exp(-4.187 * q) * (0.794 * (air - 0.629 * low) + snap * exp(-31 * t));
    });
    add(at - 0.009, 0.136, 0.274, (t) => 0.152 * exp(-t * 41) * (r() * 2 - 1));
  }
  let brush = 0,
    body = 0;
  add(at - 0.049 < 0 ? 31.951 : at - 0.049, 0.493, 0.091, (_, q) => {
    const x = r() - 0.5;
    brush += 0.382 * (x - brush);
    body += 0.13 * (brush - body);
    return 0.197 * (brush - body) * Math.pow(Math.abs(sin(Math.PI * (q + 0.034))), 1.043);
  });
}
export function jazz(score: Score) {
  const r = score.r,
    solo = horn(score);
  chorus.forEach((bar, n) => {
    const root = n * 2;
    const accent = n % 4 === 0;
    for (let j = 0; j < 4; j++) {
      const t = root + j * beat;
      drums(score, t, j, n % 4 === 3);
      upright(score, t + 0.006 + r() * 0.011, bar.bass[j], j === 0 ? 0.694 : 0.553 + 0.072 * r());
    }
    for (const i of shellBeats)
      ride(score, root + split(i) + 0.009 * r(), i === 0 && accent ? 0.411 : i % 3 ? 0.193 : 0.276, accent && i === 0);
    for (const tick of compPattern[n % 4]) {
      const keys = bar.chord[tick < 6 ? 0 : bar.chord.length - 1];
      chord(score, root + split(tick) + 0.002, keys, 0.059 + 0.023 * r(), tick % 3 === 0 ? 0.726 : 0.392);
    }
    for (let i = 0; i < bar.phrase.length; i += 3) {
      const [tick, key, length] = bar.phrase.slice(i, i + 3);
      const onset = split(tick);
      const span = split(tick + length) - onset;
      const level = (tick % 3 === 0 ? 0.897 : 0.819) + r() * 0.102;
      solo(root + onset + 0.018 + 0.009 * r(), key, span * (length >= 3 ? 0.937 : 0.868), level);
    }
  });
}
export function smallRoom(left: Float32Array, right: Float32Array) {
  const size = left.length;
  let m = 0,
    n = 0,
    dcL = 0,
    dcR = 0;
  const a = left.slice(),
    b = right.slice();
  const echoes = [
    [0.0281, 0.149],
    [0.0473, 0.082],
    [0.0817, 0.083],
    [0.1036, 0.076],
    [0.138, 0.065],
    [0.217, 0.06],
    [0.261, 0.036],
    [0.3484, 0.031],
    [0.411, 0.021],
  ].map(([d, v]) => [Math.floor(d * fs), Math.floor(d * fs * 1.0897), v]);
  for (let i = 0; i < size; i++) {
    let l = a[i],
      r = b[i];
    for (const echo of echoes) {
      l += b[(i + size - echo[0]) % size] * echo[2];
      r += a[(i + size - echo[1]) % size] * echo[2];
    }
    m += 0.371 * (l - m);
    n += 0.371 * (r - n);
    const u = Math.tanh(0.867 * l + 0.364 * m),
      v = Math.tanh(0.867 * r + 0.364 * n);
    dcL += 0.00148 * (u - dcL);
    dcR += 0.00148 * (v - dcR);
    left[i] = u - dcL;
    right[i] = v - dcR;
  }
}
