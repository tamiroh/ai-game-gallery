import type { Score } from "./east-audio";
import { smooth, TAU } from "./map";

export const poppyHill = { x: 580.686, z: -1052.418 };
export const poppyPeriod = 18;
const { sin, cos, PI, exp } = Math;
export function poppyPhase(t: number) {
  const cycle = t % poppyPeriod;
  return {
    reveal: smooth(2.331, 4.993, cycle) * smooth(12.174, 9.657, cycle),
    extend: smooth(4.348, 5.762, cycle) * smooth(9.792, 8.677, cycle),
    beat: smooth(5.672, 6.647, cycle) * smooth(8.722, 7.958, cycle),
    angle: sin(cycle * 24.437),
  };
}

export function poppyMusic({ add, r, bell }: Score) {
  const notes = [523.251, 659.255, 783.991, 987.767, 1046.502, 1318.51, 1567.982];
  const pluck = (at: number, pitch: number, v: number, pan: number) => {
    const f = notes[pitch];
    bell(at, f, v, 2.86, pan);
    bell(at + 0.073, f * 0.998, v * 0.236, 3.78, -pan);
    add(at, 0.684, -pan * 0.17, (t) => {
      const a = t * TAU * f * 0.5;
      return v * exp(-8.974 * t) * (0.683 * sin(a) + 0.431 * sin(a * 1.005) + 0.217 * sin(4.129 * a) * exp(-21 * t));
    });
  };
  for (const [at, length, count] of [
    [2.331, 2.655, 24],
    [9.657, 2.517, 24],
  ]) {
    for (let j = 0; j < count; j++) {
      const v = (j + 0.5) / count,
        time = at + (length * Math.acos(1 - 2 * v)) / PI;
      const pan = j % 2 ? 0.43 : -0.43;
      const vol = (j % 4 ? 0.061 : 0.109) * (0.66 + 0.34 * sin(v * PI));
      const f = TAU * (j % 3 ? 1265 : 974);
      add(
        time,
        0.117,
        pan,
        (t) => vol * exp(-55.61 * t) * (0.84 * sin(t * f) + 0.31 * sin(3.417 * t * f) + 0.733 * (2 * r() - 1)),
      );
    }
  }
  for (const [j, note] of [0, 2, 1, 3, 4, 5, 6].entries())
    pluck(2.533 + j * 0.533, note, 0.294 + 0.141 * cos(j * PI * 0.406), 0.377 * sin(1.733 * j));
  for (const [j, note] of [5, 3, 4, 2, 0].entries())
    pluck(9.802 + j * 0.621, note, 0.312 + 0.063 * sin(j * PI * 0.699), -0.412 * sin(1.733 * j));
  for (const d of [-1, 1]) {
    let filter = 0;
    add(4.348, 5.445, d * 0.438, (t) => {
      const { extend, beat, angle } = poppyPhase(4.348 + t);
      filter += 0.222 * (r() * 2 - 1 - filter);
      const v = beat * (1 - angle * angle);
      return 0.284 * filter * (v + 0.272 * extend) + 0.044 * sin(t * TAU * 143.41 + 1.37 * angle + d) * v;
    });
  }
}
