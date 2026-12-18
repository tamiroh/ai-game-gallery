import { TAU } from "./map";
import type { Score } from "./east-audio";
import { hz } from "./studio";
const { PI, exp, sin, cos } = Math;
export function stationAir({ add, noise, bell, r }: Score) {
  noise(0.125, 0.029, (t) => 0.216 + 0.109 * cos(PI * t * 0.75) + 0.071 * sin(PI * t * 0.375));
  for (let i = 0; i < 16; i++) {
    let b = 0;
    add(i, 0.092, i % 2 ? 0.143 : -0.143, (t, q) => {
      b += 0.346 * (r() - 0.5 - b);
      return 0.375 * (2 * b + 0.357 * sin((i % 2 ? 4267 : 3771) * t)) * exp(-q * 7);
    });
  }
  const notes = [74, 81, 83, 78, 76, 73, 69, 71];
  notes.forEach((key, i) => {
    const f = hz(key),
      pan = sin(i * 1.468) * 0.563,
      t = 1.117 + 1.922 * i + 0.132 * sin(3.117 * i);
    bell(t, f, 0.136, 2.741, pan);
    bell(t + 0.097, 2 * f, 0.059, 1.318, -pan);
    add(t - 0.483, 4.179, -pan * 0.511, (u, q) => {
      const a = f * 0.2527 * TAU * u;
      return 0.079 * (sin(a) + 0.486 * sin(a * 1.984 + 0.297 * sin(17 * u))) * sin(PI * q) ** 2;
    });
  });
}
