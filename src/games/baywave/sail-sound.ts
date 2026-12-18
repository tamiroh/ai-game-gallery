import type { Score } from "./east-audio";
import { TAU, smooth } from "./map";

const { sin, cos, exp, PI } = Math;
export function foilRush({ add, r, noise }: Score) {
  const phase = r() * TAU;
  noise(0.821, 0.272, (t) => 0.274 + 0.037 * sin(TAU * 0.875 * t + phase));
  noise(0.124, 0.041, (t) => 0.757 + 0.171 * sin(TAU * 0.625 * t + phase));
  for (let i = 0; i < 32; i++) {
    const at = r() * 8;
    const pan = (r() - 0.5) * 1.533;
    const f = 412 + r() * 731;
    const v = 0.134 + 0.17 * r();
    let low = 0,
      mid = 0;
    add(at, 0.246 + 0.271 * r(), pan, (t, q) => {
      const n = r() - 0.5;
      low += 0.115 * (n - low);
      mid += 0.581 * (n - mid);
      const a = t * TAU * f - 1.627 * sin(50 * t);
      return v * sin(3.142 * q ** 0.739) ** 2 * ((mid - low) * 2.132 + 0.141 * sin(a) * sin(87 * t));
    });
  }
  for (let i = 0; i < 43; i++) {
    const f = 879 + r() * 2234;
    add(
      r() * 8,
      0.034 + r() * 0.064,
      r() - 0.5,
      (t, q) => 0.091 * sin(t * TAU * f * (1 + t * 1.247)) * exp(-q * 5.387) * smooth(0, 0.084, q),
    );
  }
}
export function rigging({ add, r, noise, bell }: Score) {
  const breeze = (t: number) => 0.32 + 0.227 * sin((t * TAU) / 8 + 0.56) + 0.13 * cos((t * TAU * 3) / 16 + 0.89);
  noise(0.026, 0.173, (t) => breeze(t));
  noise(0.431, 0.224, (t) => breeze(t) * 0.187);
  for (let i = 0; i < 46; i++) {
    const start = r() * 16;
    const v = 0.177 + 0.441 * breeze(start);
    const a = r() * TAU;
    const tone = 29 + 36 * r();
    let cloth = 0,
      flap = 0;
    add(start, 0.133 + 0.361 * r(), (r() - 0.5) * 1.508, (t, q) => {
      const s = r() - 0.5;
      cloth += 0.228 * (s - cloth);
      flap += 0.055 * (s - flap);
      const tug = t * TAU * tone;
      return v * sin(PI * q ** 0.764) ** 2 * (0.18 * sin(1.914 * tug + a) + (cloth - flap) * (1 + cos(tug + a)));
    });
  }
  for (const at of [0.245, 1.773, 5.526, 11.173, 14.271]) {
    const pan = 0.657 * (r() - 0.5);
    const key = 907 + 276 * r();
    for (let i = 0; i < 3; i++) {
      const t = at + 0.124 * i + 0.051 * r();
      bell(t, key * (1 + 0.057 * r()), 0.086, 2.94 + i * 2.07, pan);
      bell(t, key * 0.492, 0.112, 17.1, -pan);
      let q = 0;
      add(t, 0.111, pan, (t) => {
        const a = r() - 0.5;
        q += 0.323 * (a - q);
        return q * 0.982 * exp(-84 * t);
      });
    }
  }
}
export function boardPolish({ r, add, noise }: Score) {
  const sweep = (t: number) => 0.586 + 0.311 * cos((TAU * t * 6) / 8) + 0.107 * cos((TAU * t * 13) / 8);
  noise(0.821, 0.338, (t) => 0.203 * sweep(t));
  for (const d of [-1, 1]) {
    let coarse = 0,
      fine = 0;
    const v = 0.12 * r();
    add(0, 16, 0.412 * d, (t) => {
      const p = (t * TAU) / 8;
      const a = p * 61 - 0.851 * sin(6 * p);
      const tone = 19 * a + 0.136 * sin(41 * p);
      const s = r() - 0.5;
      coarse += 0.083 * (s - coarse);
      fine += 0.466 * (s - fine);
      const buff = (fine - coarse) * (0.298 + 0.612 * sweep(t)) * (1 + 0.253 * sin(a + v));
      return buff + 0.021 * sin(3 * a + v) + 0.042 * sin(tone) + 0.024 * sin(54 * a) + 0.013 * sin(tone * 3);
    });
  }
}
