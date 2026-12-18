import { hz } from "./studio";
import { TAU, clamp } from "./map";
import type { Score } from "./east-audio";

const { sin, exp, PI } = Math;
const steps = [
  [67, 64, 69],
  [65, 62, 67],
  [69, 71, 76],
  [72, 69, 67],
  [67, 64, 72],
  [69, 69, 74],
  [72, 64, 71],
  [69, 72, 74],
];
export function pistonPhase(time: number, i: number) {
  return PI * (time - i * 0.5) * (i === 1 ? -1 : 1);
}
export function canarySong({ r, add, noise }: Score) {
  for (let j = 0; j < 8; j++) {
    for (let i = 0; i < 3; i++) {
      const t = j * 2 + i * 0.5;
      const side = (i - 1) * 0.542;
      const trill = i === 2 && j % 2 === 1;
      const h = steps[j][i];
      for (const [delay, pan, gain] of [
        [0, side, 0.253],
        [0.063, -0.173 * side, 0.076],
        [0.201, -0.619 * side, 0.048],
      ]) {
        let air = 0;
        add(t + delay, 0.326, pan, (u, q) => {
          const a = TAU * hz(h) * (u - 0.0048 * (1 - exp(-u * 51)) + 0.0167 * u * q * q) + 0.094 * sin(47 * u);
          air += 0.375 * (r() - 0.5 - air);
          const w = clamp(56 * u) * exp(-1.863 * q) * (1 - q * q);
          return gain * w * (sin(a) + 0.29 * sin(2 * a + 0.276) + 0.14 * sin(3 * a) * exp(-5 * q) + 0.39 * air);
        });
        if (trill)
          add(
            t + delay + 0.187,
            0.193,
            pan,
            (u, q) => gain * 0.716 * clamp(u * 92) * exp(-3 * q) * sin(TAU * hz(h - 2) * (u + 0.004 * sin(27 * u))),
          );
      }
      let v = 0,
        g = 0;
      add(t + 0.018, 0.25, side, (_, q) => {
        const a = r() - 0.5;
        v += 0.601 * (a - v);
        g += 0.108 * (a - g);
        return 0.35 * (v - g) * sin(PI * q) * exp(-1.47 * q);
      });
      for (const end of [0, 1]) {
        let b = 0;
        add(t + end, 0.266, side, (u, q) => {
          b += 0.191 * (r() - 0.5 - b);
          const p = (121 + 37 * i - 16 * end) * TAU * u;
          return 0.274 * (b * 0.724 + sin(p + 1.297 * exp(-77 * u)) + 0.211 * sin(p * 3.066)) * exp(-q * 7.29);
        });
      }
    }
  }
  noise(0.079, 0.015, (t) => 0.13 + 0.064 * sin(t * PI));
  for (let i = 0; i < 192; i++) {
    const at = i / 12;
    add(at, 0.042, sin(at * PI) * 0.549, (u, q) => (0.05 * sin(u * 13674) + 0.119 * (r() - 0.5)) * exp(-q * 6));
  }
}
