import { TAU, smooth } from "./map";
import type { Score } from "./east-audio";
import { hz } from "./studio";

const { sin, cos, PI, exp, floor, pow } = Math;

const songBars = [
  [3, 2, 0, 0, 3, 3],
  [-1, -1, 0, 2, 3, 2],
  [0, 2, 2, 0, 0, 0],
  [-1, 3, 2, 0, 3, 0],
  [3, 2, 0, 0, 3, 3],
  [-1, 0, 2, 0, 1, 0],
  [-1, 3, 2, 0, 1, 0],
  [-1, -1, 0, 2, 3, 2],
  [0, 2, 2, 0, 3, 0],
  [-1, 3, 2, 0, 3, 3],
  [-1, -1, 0, 2, 3, 2],
  [3, 2, 0, 0, 0, 3],
];
const patterns = [
  ["b4", "3", "2", "4", "q3", "5", "4", "3"],
  ["b5", "3", "4", "3", "b4", "3", "4", "5"],
  ["b5", "3", "1", "2", "q", "3", "45", "2"],
  ["b4", "3", "2", "5", "q4", "3", "5", "4"],
  ["b5", "2", "4", "3", "q4", "5", "3", "4"],
  ["b4", "3", "5", "2", "b3", "4", "5", "3"],
  ["b5", "3", "4", "2", "q5", "3", "4", "5"],
  ["b4", "3", "4", "5", "b5", "4", "3", "4"],
  ["b4", "3", "2", "3", "q4", "3", "2", "5"],
  ["b5", "3", "4", "2", "b3", "4", "3", "5"],
  ["b45", "3", "4", "3", "b4", "3", "4", "5"],
  ["b5", "2", "4", "3", "q345", "", "", ""],
];
const tuning = [40, 45, 50, 55, 59, 64];
const pickOrder = patterns.flatMap((sequence, i) => {
  const bass = songBars[i].findIndex((v) => v >= 0);
  return sequence.map((stroke, j) => {
    const strings = Array.from(stroke, (q) => (q === "b" ? bass : q === "q" ? 2 : Number(q)));
    const time = 8 * i + j;
    return { strings, start: time / 3 + (j % 2 ? 0.031 : 0) + 0.008 * sin(1.71 * time), bar: i };
  });
});
const leftHand = songBars.map((bar) => {
  const stops = bar
    .map((fret, string) => ({ fret, string }))
    .filter((q) => q.fret > 0)
    .sort((a, b) => a.fret - b.fret || a.string - b.string);
  const mean = stops.reduce((sum, q) => sum + q.fret, 0) / stops.length;
  return { stops, mean };
});
export function playingAt(t: number) {
  const time = t % 32;
  const phase = time * 3,
    beat = floor(phase),
    fraction = phase - beat;
  const bar = floor(beat / 8);
  const { strings } = pickOrder[beat];
  const next = pickOrder[(beat + 1) % 96].strings;
  const a = leftHand[bar],
    b = leftHand[(bar + 1) % leftHand.length];
  const mix = smooth(7.461, 7.978, phase % 8);
  return {
    a,
    b,
    mix,
    fret: a.mean + mix * (b.mean - a.mean),
    strum: sin(phase * PI * 2) * 0.021 * (strings.length || 0.2),
    touch: cos(phase * PI * 2),
    string: (strings[0] ?? 3) + ((next[0] ?? 3) - (strings[0] ?? 3)) * smooth(0.261, 0.861, fraction),
  };
}
function pluck(
  { add, r }: Score,
  at: number,
  note: number,
  pan: number,
  length: number,
  strength: number,
  bass: boolean,
) {
  const f = hz(note + 0.058 * (r() - 0.5)),
    angle = TAU * f;
  const edge = (bass ? 0.211 : 0.154) + 0.038 * r();
  const tones = Array.from({ length: 10 }, (_, i) => {
    const j = i + 1;
    return {
      gain: sin(PI * edge * j) * pow(j, -1.254),
      pitch: angle * j * (1 + 0.000019 * j * j),
      decay: 1.326 + 0.24 * j + 0.027 * j * j,
      phase: 0.012 * j * (r() - 0.5),
    };
  });
  let tap = 0,
    soft = 0;
  add(at, length, pan, (t, q) => {
    const noise = r() - 0.5;
    tap += 0.61 * (noise - tap);
    soft += 0.06 * (noise - soft);
    const start = t + 0.000063 * (1 - exp(-t * 81)) + 0.000031 * sin(TAU * 4.61 * t) * smooth(0.081, 0.541, t);
    let amp = 0;
    for (const { gain, pitch, decay, phase } of tones) amp += gain * sin(pitch * start + phase) * exp(-t * decay);
    const box = 0.134 * sin(TAU * 103.23 * t) * exp(-t * 26) + 0.14 * sin(TAU * 207.77 * t) * exp(-t * 36);
    const pick = (soft * 1.337 + tap * 0.217) * exp(-t * 94);
    return strength * (amp + box + pick) * smooth(0, 0.00141, t) * smooth(1, 0.911, q);
  });
}
export function fireflySong(score: Score) {
  const { r, add } = score;
  for (const [i, { strings, start, bar }] of pickOrder.entries()) {
    for (const [j, string] of strings.entries()) {
      const fret = songBars[bar][string];
      if (fret < 0) continue;
      const key = tuning[string] + fret;
      let gap = 1.961;
      for (let offset = 1; offset < 7; offset++) {
        const step = pickOrder[(i + offset) % 96];
        const next = step.start + (step.start <= start ? 32 : 0);
        if (step.strings.includes(string) || songBars[step.bar][string] !== fret) {
          gap = Math.min(gap, next - start);
          break;
        }
      }
      const at = start + j * 0.0227 + 0.0072 * r();
      const gain = (0.201 + 0.071 * r()) * (i % 4 === 0 ? 1.042 : 0.831) * (string < 2 ? 1.131 : 1);
      const pan = (string - 2.5) * 0.079;
      pluck(score, at, key, pan, gap, gain, string < 3);
      add(at + 0.04, 0.661, -pan, (t) => gain * 0.131 * sin(TAU * t * hz(key + 0.071)) * exp(-t * 5.331));
    }
    if (i % 8 === 7 && i < 93) {
      let rasp = 0;
      add(start + 0.193, 0.112, -0.18, (t, q) => {
        rasp += 0.228 * (r() - 0.5 - rasp);
        return 0.031 * sin(PI * q) ** 2 * (0.211 * sin(t * TAU * (939 + q * 177)) + rasp);
      });
    }
  }
}
export function logFire({ add, r, noise }: Score) {
  const flare = (t: number) => 0.228 + 0.113 * cos((TAU * t) / 4) + 0.05 * sin((TAU * t * 9) / 16);
  noise(0.114, 0.031, flare);
  noise(0.516, 0.151, (t) => 0.623 * flare(t - 0.066));
  for (let j = 0; j < 73; j++) {
    const at = r() * 16,
      pan = (r() - 0.5) * 1.23,
      p = 395 + 2131 * r();
    const level = 0.132 + r() * 0.279;
    let filter = 0;
    add(at, 0.081 + r() * 0.117, pan, (t, q) => {
      filter += 0.94 * (r() - 0.5 - filter);
      return level * exp(-q * 13.47) * (0.267 * sin(TAU * t * p) + filter);
    });
  }
}
