import type { Score } from "./east-audio";
import { clamp, TAU, smooth } from "./map";

const { sin, cos, exp } = Math;
const duration = 8;

export function wheelRumble({ add, noise, r }: Score) {
  for (const d of [-1, 1]) {
    let rumble = 0,
      tone = 0,
      hiss = 0;
    const offset = r() * 17;
    add(0, duration, 0.58 * d, (t) => {
      const n = r() - 0.5;
      rumble += 0.046 * (n - rumble);
      tone += 0.019 * (n - tone);
      hiss += 0.484 * (n - hiss);
      const wheel = TAU * t * 9.75 + offset + 0.062 * sin(18.38 * t);
      const seam = sin(wheel * 1.147) * 0.059 + sin(wheel * 3) * 0.04;
      return (
        (1 + seam + 0.178 * cos(wheel)) *
        (1.51 * (rumble - tone) +
          0.142 * hiss +
          0.043 * sin(wheel * 6 + 0.431 * cos(77.1 * t)) +
          0.018 * sin(wheel * 17))
      );
    });
    for (let i = 0; i < 9; i++) {
      const hit = (i * duration) / 9 + 0.016 * (d + 1) + r() * 0.012;
      for (const delay of [0, 0.192, 0.312, 0.509]) {
        const v = (delay < 0.2 ? 0.181 : 0.079) * (0.85 + 0.34 * r());
        let low = 0,
          whack = 0;
        add(hit + delay, 0.382, 0.728 * d, (t) => {
          const a = TAU * (84 + 7 * d) * t + 2.1 * (1 - exp(-t * 64));
          const s = r() - 0.5;
          low += 0.213 * (s - low);
          whack += 0.71 * (s - whack);
          return v * ((sin(a) + 0.42 * sin(a * 1.773) + 1.91 * low) * exp(-t * 21.3) + (whack - low) * exp(-68 * t));
        });
      }
    }
  }
  noise(0.018, 0.138, (t) => 0.269 + 0.054 * sin(t * 11.866) + 0.117 * sin(t * 5.1));
}
export function ratchet({ add, r, noise }: Score) {
  noise(0.317, 0.027, (t) => 0.091 + 0.034 * cos(t * 13.4));
  for (let j = 0; j < 92; j++) {
    const at = (j * duration) / 92;
    const strength = (0.812 + r() * 0.246) * (j % 5 ? 1 : 1.391);
    const pan = 0.316 * (j % 2 ? 1 : -1);
    const pitch = 398 + r() * 17;
    let air = 0;
    add(at, 0.239, pan, (t) => {
      const a = TAU * pitch * t;
      const s = r() - 0.5;
      air += 0.134 * (s - air);
      const strike = 0.48 * sin(a) + 0.347 * sin(a * 2.379) + 0.125 * sin(a * 5.083);
      return (
        strength *
        (0.331 * strike * exp(-23.711 * t) + 0.63 * (s - air) * exp(-t * 148) + 0.091 * sin(a * 0.327) * exp(-t * 21))
      );
    });
    add(at + 0.028, 0.161, -pan, (t) => strength * (0.173 * sin(1268 * t) + 0.063 * sin(4752 * t)) * exp(-47 * t));
  }
  add(
    0,
    duration,
    0.06,
    (t) => 0.046 * sin(TAU * 92 * t + sin(TAU * 11.5 * t)) + 0.023 * sin(TAU * 301 * t + 0.68 * cos(TAU * 23 * t)),
  );
}

export function coasting({ add, r, noise }: Score) {
  noise(0.057, 0.482, (t) => 0.176 + 0.087 * sin(Math.PI * t) + 0.089 * sin(t * 14));
  for (let j = 0; j < 10; j++) {
    const pan = (r() - 0.5) * 1.526;
    const duration = 1.179 + 0.286 * r();
    const f = 211 + 123 * r();
    let phase = 0;
    const w = 0.846 + 0.258 * r();
    add((j % 5) * 1.591 + 0.191 * r(), duration, pan, (t, q) => {
      const bow = sin(Math.PI * q ** 0.724);
      const pitch = f * (0.789 + w * 0.652 * bow + 0.034 * sin(32 * t));
      phase += (TAU * pitch) / 24000;
      return (
        (0.171 + 0.047 * sin(t * 18)) *
        (sin(phase) + 0.329 * sin(phase * 2) + 0.144 * sin(phase * 3) + 0.061 * sin(phase * 5)) *
        bow ** 2 *
        smooth(0, 0.15, q)
      );
    });
  }
  for (let i = 0; i < 17; i++) {
    const at = r() * duration;
    let y = 0;
    add(at, 0.791 + r() * 0.74, (r() - 0.5) * 1.4, (t, q) => {
      y += 0.214 * (r() - 0.5 - y);
      return (0.204 * y + 0.036 * sin(TAU * (561 + 0.463 * sin(t * 41)) * t)) * sin(q * Math.PI) ** 2;
    });
  }
}
export function brakeFins({ add, noise }: Score) {
  noise(0.073, 0.394, (t) => 0.531 + 0.109 * sin(TAU * 1.25 * t));
  noise(0.946, 0.293, (t) => 0.156 + 0.197 * clamp(0.66 + sin(t * 42.4)));
  add(0, duration, -0.173, (t) => {
    const a = TAU * 307 * t + 1.46 * sin(6.37 * t) + 0.187 * sin(55 * t);
    return (0.068 * sin(2 * a) + 0.046 * sin(4.736 * a) + 0.061 * sin(0.746 * a)) * (0.741 + 0.29 * cos(75 * t));
  });
}
