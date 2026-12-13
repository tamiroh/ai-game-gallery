import type { Score } from "./east-audio";
import { TAU, clamp, dice } from "./map";
import { hz, sample } from "./studio";
import { harmony, sequence, melody, pulse } from "./tarantella";
const { sin, cos, exp, floor, min } = Math;
function resonator(f: number, q: number, rate = 24000) {
  const a = exp((-Math.PI * f) / (rate * q)),
    b = 2 * a * cos((TAU * f) / rate);
  let s = 0,
    v = 0;
  return (input: number) => {
    const y = (1 - a) * input + b * s - a * a * v;
    v = s;
    s = y;
    return y;
  };
}
function course(r: () => number, f: number, mandolin: boolean) {
  const phase = 24000 / f;
  const cycle = floor(phase);
  const prior = phase - cycle;
  const samples = new Float32Array(cycle + 2);
  const ratio = mandolin ? 0.112 + 0.067 * r() : 0.173 + 0.118 * r();
  let avg = 0;
  const spin = Math.floor(0.25 * cycle * r());
  for (let i = 0; i < samples.length; i++) {
    const t = ((i + spin) % cycle) / cycle;
    const p = t < ratio ? t / ratio : 1 - (t - ratio) / (1 - ratio);
    const x = 2 * p - 1 + (r() - 0.5) * (mandolin ? 0.54 : 0.122);
    avg += x;
    samples[i] = x;
  }
  for (let i = 0; i < samples.length; i++) samples[i] -= avg / samples.length;
  const soft = mandolin ? 0.127 : 0.21,
    factor = exp(-(mandolin ? 4.67 : 2.45) / f);
  let i = 0,
    base = 0;
  return () => {
    const n = samples.length;
    const p = (i + 2) % n;
    const a = (i + 1) % n,
      b = (i + 3) % n;
    const now = (samples[a] + samples[b]) * soft + samples[p] * (1 - 2 * soft);
    const before = (samples[i] + samples[p]) * soft + samples[a] * (1 - 2 * soft);
    const next = factor * ((1 - prior) * now + prior * before);
    samples[i] = next;
    i = a;
    base += 0.006 * (next - base);
    return next - base;
  };
}
function pluck(score: Score, start: number, note: number, gain: number, hold: number, mandolin: boolean, pan: number) {
  const { r, add } = score;
  const f = hz(note + 0.019 * r());
  for (let u = 0; u < (mandolin ? 2 : 1); u++) {
    const pitch = f * (u === 0 ? 1 : 1.002738);
    const string = course(r, pitch, mandolin);
    const thud = resonator(mandolin ? 392 : 126, 6),
      body = resonator(mandolin ? 1164 : 446, 8);
    const direction = r() < 0.5 ? 1 : -1;
    let last = 0;
    add(start + 0.0031 * u, hold, pan + (u ? 0.094 : 0), (t, q) => {
      const x = string();
      const attack = exp(-212 * t) * ((r() - 0.5) * 0.587 + 0.21) * direction;
      const pick = x - last;
      last = x;
      const air = (mandolin ? 0.119 : 0.053) * thud(x + attack) + 0.219 * body(x + attack);
      const phase = TAU * t * pitch;
      const fundamental = sin(phase + 0.132 * sin(phase * 2.007) * exp(-11 * t)) * exp(-(mandolin ? 3.44 : 2.713) * t);
      const damp = 1 - clamp(6.01 * q - 5.011);
      const click = attack + pick * (mandolin ? 0.881 : 0.246);
      return gain * damp * (0.43 * x + 0.416 * fundamental + 0.53 * air + click);
    });
  }
}
function reed({ add, r }: Score, start: number, midi: number, amp: number, hold: number) {
  const f = hz(midi - 0.063 + r() * 0.098);
  const phase = r() * TAU;
  add(start, hold, 0.446 + 0.217 * r(), (t, q) => {
    const a = TAU * t * f + phase + 0.074 * sin(31.2 * t) + 0.048 * sin(t * 13.63);
    const b = a * 1.004 + 0.714;
    const voice =
      0.503 * (sin(a) + sin(b)) +
      0.236 * sin(2 * a + 0.473) +
      0.174 * sin(3 * b) +
      0.085 * sin(4 * a + 0.87) +
      0.055 * sin(5 * a);
    const bellows = 1 - exp(-69 * t);
    const envelope = (0.91 - 0.297 * q + 0.118 * sin(7 * t)) * (1 - exp(-33 * hold * (1 - q)));
    return amp * voice * bellows * envelope;
  });
}
export function serenade(score: Score) {
  const { r, add, noise } = score;
  for (let i = 0; i < sequence.length; i++) {
    const chord = harmony[sequence[i]],
      notes = melody[i];
    const start = i * 6 * pulse;
    const bridge = i >= 16 && i < 22;
    for (let j = 0; j < 6; j++) {
      const t = start + j * pulse;
      const push = j === 0 ? 1.12 : j === 3 ? 1.013 : 0.877;
      const bass = j % 3 === 0;
      if (bass) pluck(score, t + 0.002, chord[j === 3 ? 1 : 0], 0.361 * push, 0.562, false, -0.397);
      for (let m = 0; m < 4 && !bass; m++) {
        const muted = j % 3 === 2;
        if (muted && m === 0) continue;
        const roll = 0.007 * (muted ? 3 - m : m);
        pluck(
          score,
          t + roll + 0.0017 * r(),
          chord[m + 2],
          muted ? 0.0741 : 0.112,
          muted ? 0.198 : 0.322,
          false,
          -0.574 + 0.03 * m,
        );
      }
      if (j % 3 === 1) {
        reed(score, t + 0.014, chord[2], 0.064, 0.272);
        reed(score, t + 0.021, chord[4], 0.056, 0.258);
      }
      if (j === 0 || j === 3) {
        reed(score, t + 0.013, chord[j === 0 ? 0 : 1], 0.134, 0.483);
        reed(score, t + 0.026, chord[5], 0.054, 0.364);
        add(t + 0.003, 0.162, -0.491, (t) => 0.127 * sin((116.8 + 51 * exp(-47 * t)) * TAU * t) * exp(-27 * t));
      }
      if (!notes[j]) continue;
      let beats = 1;
      while (j + beats < 6 && !notes[j + beats]) beats++;
      const tremolo = beats > 1;
      const count = tremolo ? beats * 3 : 1;
      const f = notes[j],
        hold = pulse * beats;
      if (bridge || beats > 1) reed(score, t + 0.013, bridge ? f : f - 12, bridge ? 0.264 : 0.113, hold + 0.041);
      const amount = bridge ? 0.092 : tremolo ? 0.156 : 0.243;
      for (let a = 0; a < count; a++) {
        const at = t + (hold * a) / count;
        const volume = amount * (1 - 0.237 * (a % 2)) * push;
        pluck(
          score,
          at + 0.0046 * r(),
          f - (bridge ? 12 : 0),
          volume,
          tremolo ? 0.149 : 0.278,
          true,
          -0.109 + 0.041 * r(),
        );
      }
      if (j === 0 && i % 2 === 0) pluck(score, t + 0.037, chord[5], 0.117, 0.273, true, -0.189);
    }
  }
  noise(0.81, 0.195, (t) => 0.00486 + 0.0017 * sin(TAU * t * 0.5) + 0.00148 * sin(2.13 * t));
}
export function courtyard(left: Float32Array, right: Float32Array) {
  const n = left.length;
  for (const [a, b] of [
    [left, right],
    [right, left],
  ]) {
    let lo = 0,
      high = 0;
    const delay = a === left ? 1221 : 1781;
    const other = a === left ? 3316 : 2552;
    const dry = a.slice();
    for (let i = 0; i < n; i++) {
      const t = 0.216 * dry[(i + n - delay) % n] + 0.127 * b[(i + n - other) % n] + 0.064 * dry[(i + n - 4751) % n];
      lo += 0.011 * (t - lo);
      high += 0.46 * (t - high);
      a[i] = 0.74 * Math.tanh(1.372 * (a[i] + high - lo));
    }
  }
}
const cymbals = new WeakMap<BaseAudioContext, AudioBuffer[]>();
export function tambourine(ctx: AudioContext, output: AudioNode, index: number) {
  if (!cymbals.has(ctx)) {
    const r = dice(8616);
    const buffers = Array.from({ length: 4 }, (_, i) => {
      const faces = Array.from({ length: 12 }, () => resonator(3901 + r() * 7621, 31 + r() * 31, 32000));
      let prev = 0;
      const hit = i % 2 === 0;
      const v = hit ? 0.573 : 0.369;
      return sample(ctx, 0.238, (t) => {
        const x = r() - 0.5;
        const noise = x - prev;
        prev = x;
        const double = t > 0.024 ? exp(-91 * (t - 0.024)) * 0.718 : 0;
        const burst = exp(-71 * t) + double;
        let y = 0;
        for (const ring of faces) y += ring(noise * burst * 0.413);
        const head = sin(TAU * (231 + 45 * exp(-44 * t)) * t) * exp(-32 * t);
        return Math.tanh(v * (y * 2.743 + noise * burst * 0.315 + head * (hit ? 0.784 : 0.146))) * min(1, t * 1339);
      });
    });
    cymbals.set(ctx, buffers);
  }
  const source = ctx.createBufferSource();
  source.buffer = cymbals.get(ctx)![index % 4];
  const vol = ctx.createGain();
  vol.gain.value = 0.474;
  source.connect(vol).connect(output);
  source.start();
}
