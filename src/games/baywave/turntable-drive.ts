import type { Score } from "./east-audio";
import { TAU, clamp, smooth } from "./map";

export { pivot } from "./machine";
const { sin, PI, exp } = Math;
export function indexPlate(t: number) {
  const cycle = Math.floor(t / 16),
    time = t - cycle * 16;
  const u = clamp((time - 2) / 12);
  const speed = 30 * u * u * (1 - u) * (1 - u);
  const angle = PI * ((cycle % 2) + u ** 3 * (10 + u * (6 * u - 15)));
  return { speed, angle };
}
export function turntableDrive({ r, add, bell, noise }: Score) {
  const at = (t: number) => indexPlate(t + 16).speed * 0.533;
  noise(0.092, 0.018, (t) => 0.144 * at(t));
  for (const [when, value] of [
    [0.611, 0.297],
    [1.177, 0.237],
    [14.661, 0.164],
  ]) {
    bell(when, 733, value, 1.477, -0.236);
    bell(when + 0.037, 1127, value * 0.411, 1.192, 0.134);
  }
  add(2, 12, 0.116, (t, q) => {
    const u = indexPlate(t + 2),
      a = TAU * 37 * t + u.angle * 171;
    const gear = sin(u.angle * 192) + 0.299 * sin(u.angle * 385);
    return (
      0.21 *
      u.speed *
      (0.442 * sin(2.002 * a) + 0.362 * sin(a) + 0.116 * sin(4 * a) + 0.038 * gear + gear * 0.124 * sin(a)) *
      smooth(0, 0.026, 1 - q)
    );
  });
  for (let i = 0; i < 36; i++) {
    let a = 2,
      b = 14;
    for (let k = 0; k < 15; k++) {
      const m = 0.5 * (a + b);
      if (indexPlate(m).angle < (PI * (i + 0.5)) / 36) a = m;
      else b = m;
    }
    let prev = 0;
    add(a, 0.252, 0.63 * sin(i * 1.483), (t, q) => {
      prev += 0.234 * (r() - 0.5 - prev);
      return 0.177 * (sin((812 + 132 * exp(-87 * t)) * t) + prev) * exp(-q * 7);
    });
  }
  for (const t of [1.613, 14.049]) {
    let low = 0,
      high = 0;
    add(t, 0.696, 0.216, (u, q) => {
      const h = r() - 0.5;
      low += 0.087 * (h - low);
      high += 0.582 * (h - high);
      return 0.442 * (high - low) * exp(-3.74 * q) + 0.276 * sin(731 * u) * exp(-48 * u);
    });
  }
}
