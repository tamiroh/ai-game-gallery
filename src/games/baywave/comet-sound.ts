import type { Score } from "./east-audio";
import { crankAngle } from "./coast-walk";
import { TAU, smooth } from "./map";

const { sin, cos, exp } = Math;
export function cycleMotor({ add, r, noise }: Score) {
  noise(0.111, 0.028, (t) => 0.047 + 0.014 * cos(3 * crankAngle(t)));
  add(0, 16, -0.058, (t) => {
    const a = crankAngle(t);
    return 0.041 * sin(122 * a) + 0.023 * sin(246 * a + 0.79 * sin(6 * a)) + 0.018 * sin(511 * a);
  });
  for (let i = 0; i < 72; i++) {
    const strike = ((i + 0.5) * TAU) / 6;
    let low = 0,
      high = 16;
    for (let j = 0; j < 17; j++) {
      const m = (low + high) * 0.5;
      if (crankAngle(m) < strike) low = m;
      else high = m;
    }
    const pan = i % 2 ? 0.41 : -0.41;
    const hz = 91 + (i % 3) * 6,
      attack = 0.82 + 0.27 * r();
    let hiss = 0;
    add(low, 0.437, pan, (t, q) => {
      const frame = TAU * hz * t + 2.8 * (1 - exp(-t * 91));
      const chug = sin(frame) + 0.337 * sin(frame * 1.965) + 0.187 * sin(frame * 3.151);
      hiss += 0.112 * (r() - 0.5 - hiss);
      return attack * ((0.312 * chug + 0.623 * hiss) * exp(-q * 6.71) + 0.065 * sin(17 * frame) * exp(-q * 31));
    });
    let a = 0,
      b = 0;
    add(low + 0.079, 0.251, -pan, (t) => {
      const s = r() - 0.5;
      a += 0.526 * (s - a);
      b += 0.182 * (s - b);
      return 0.421 * (a - b) * exp(-24 * t) + 0.067 * sin(t * TAU * 524) * exp(-23 * t);
    });
    add(low + 0.131, 0.268, 0.21 * pan, (t) => 0.071 * sin(TAU * (hz * 0.99 + 6.84) * t) * exp(-16 * t));
  }
}
export function saltRun({ add, r, noise }: Score) {
  const pass = (t: number) => (t < 8 ? (t - 3.541) * 1.427 : (t - 11.782) * 1.14);
  noise(0.083, 0.017, (t) => 0.191 / (1 + pass(t) ** 2) + 0.013);
  for (const [when, pan, f] of [
    [0.421, -0.731, 163],
    [8.171, 0.761, 227],
  ]) {
    for (const d of [-1, 1]) {
      const delay = (d + 1) * 0.092;
      let hiss = 0;
      add(when + delay, 6.787, d * pan, (t, q) => {
        const x = t - 3.172;
        const range = Math.sqrt(x * x + 0.463);
        const a = TAU * f * (t - 0.161 * range) + 0.924 * sin(t * 12);
        const rhythm =
          (sin(a) + 0.279 * sin(a * 1.5) + 0.319 * sin(2 * a) + 0.112 * sin(a * 3.008) + 0.071 * sin(a * 6)) *
          (0.391 + 0.224 * cos(a * 0.25));
        hiss += 0.139 * (r() - 0.5 - hiss);
        const sky =
          (smooth(0.0, 0.17, q) * smooth(1, 0.812, q) * (0.621 + 0.214 * d * Math.tanh(x))) / (0.863 + 0.751 * x * x);
        return sky * (rhythm + 0.621 * hiss + 0.137 * sin(0.457 * a));
      });
    }
  }
}
