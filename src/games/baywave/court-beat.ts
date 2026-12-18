import { TAU, clamp } from "./map";
import { hz } from "./studio";
import type { Score } from "./east-audio";
import { courtSound, duration } from "./athletics";

const { sin, exp } = Math;
const voicings = [
  [38, 53, 60, 65, 69],
  [36, 55, 62, 64, 71],
  [34, 53, 60, 62, 69],
  [33, 55, 60, 64, 67],
  [38, 53, 57, 64, 67],
  [41, 53, 57, 60, 64],
  [34, 53, 60, 62, 69],
  [33, 55, 61, 64, 70],
];
export function courtBeat({ add, r }: Score) {
  const knock = courtSound("bounce", r);
  const clap = courtSound("clap", r);
  const kick = (t: number, v: number) => {
    add(t, 0.41, -0.023, (u, q) => {
      const a = TAU * 52 * u + 7.4 * (1 - exp(-68 * u));
      return v * exp(-4.11 * q) * (sin(a) + 0.28 * sin(a * 2.041) * exp(-12 * q) + 0.26 * (r() - 0.5) * exp(-u * 233));
    });
  };
  const bass = (t: number, n: number, v: number, length: number) => {
    const f = TAU * hz(n);
    add(t, length, 0.016, (u, q) => {
      const a = u * f + 0.177 * sin(33 * u) * exp(-37 * u);
      return v * clamp(u * 127) * exp(-2.8 * q) * (sin(a) + 0.515 * sin(2 * a) + 0.318 * sin(3 * a) * exp(-6 * q));
    });
  };
  for (const [bar, [root, ...chord]] of voicings.entries()) {
    const t = bar * 2,
      fill = bar % 4 === 3;
    for (let i = 0; i < 8; i++) {
      const at = t + i * 0.25 + (i % 2 ? 0.028 : 0);
      const volume = 0.27 + 0.121 * r() + (i % 2 ? 0.31 : 0);
      let last = 0;
      add(at, i === 7 && !fill ? 0.212 : 0.111, 0.34, (u, q) => {
        const n = r() - 0.5,
          h = n - last;
        last = n;
        return volume * exp(-5.113 * q) * (0.226 * h + 0.102 * sin(29167 * u) * sin(11728 * u));
      });
      if (i === 2 || i === 6) {
        add(
          at + 0.018,
          0.217,
          -0.143,
          (u, q) => (0.525 * sin(u * 1434 + 0.257 * sin(u * 2571)) + 0.677 * (r() - 0.5)) * exp(-5.831 * q),
        );
        add(at + 0.047, duration.clap, 0.334, (u) => clap(u) * 0.543);
      }
    }
    for (const u of bar % 2 ? [0, 0.779, 1, 1.38] : [0, 0.378, 1.034, 1.277]) {
      kick(t + u, u === 0 ? 0.62 : 0.429);
    }
    bass(t + 0.052, root, 0.583, 0.578);
    bass(t + 0.764, root + 12, 0.273, 0.236);
    bass(t + 1.024, root + (bar % 2 ? 7 : 0), 0.491, 0.494);
    bass(t + 1.681, root + (fill ? 12 : 7), 0.307, 0.242);
    if (bar % 2 === 1) {
      add(t + 1.507, duration.bounce, -0.577, (u) => 0.117 * knock(u));
      add(t + 1.79, duration.bounce, 0.577, (u) => 0.097 * knock(u * 1.141));
    }
    for (const [j, n] of chord.entries()) {
      const f = TAU * hz(n);
      for (const [a, v] of [
        [0.014, 0.176],
        [0.747, 0.099],
        [1.266, 0.142],
      ]) {
        const at = t + 0.018 * j + a;
        add(at, a < 0.1 ? 0.859 : 0.45, j * 0.34 - 0.49, (u, q) => {
          const p = f * u + 0.29 * sin(1.001 * f * u) * exp(-7 * q);
          return (
            v *
            exp(-2.647 * q) *
            clamp(u * 246) *
            (sin(p) + 0.261 * sin(2.008 * p) + 0.261 * sin(4.007 * p) * exp(-8 * q) + 0.166 * sin(0.997 * p))
          );
        });
      }
    }
    for (const [u, n] of bar % 2 === 0
      ? [
          [0.214, 76],
          [0.521, 74],
          [1.04, 72],
          [1.333, 69],
        ]
      : [
          [0.266, 67],
          [0.637, 69],
          [1.031, 65],
        ]) {
      const f = TAU * hz(bar === 7 ? (u < 0.5 ? 73 : u < 1 ? 70 : 69) : n + (bar > 3 ? 5 : 0));
      for (const [a, p, v] of [
        [0, 0.13, 0.132],
        [0.374, -0.399, 0.041],
      ]) {
        add(t + u + a, 0.374, p, (s, q) => {
          const phase = f * s + 0.257 * sin(32 * s) - 0.842 * (1 - exp(-42 * s));
          return (
            v *
            clamp(s * 101) *
            exp(-3.932 * q) *
            (sin(phase) + 0.382 * sin(2 * phase + 0.145) + 0.154 * sin(phase * 3))
          );
        });
      }
    }
  }
}
