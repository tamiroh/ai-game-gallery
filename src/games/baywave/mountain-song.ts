import { partials } from "./bell";
import type { Score } from "./east-audio";
import { TAU } from "./map";

const { sin, exp, PI } = Math;
export function falls({ r, noise, add }: Score) {
  const eddy = (t: number) =>
    0.942 +
    0.073 * sin(TAU * t * 0.375) +
    0.073 * sin(TAU * t * 0.625 + 0.724) +
    0.064 * sin(TAU * t * 1.375 + 1.45) +
    0.033 * sin(TAU * t * 2.5 + 0.21);
  noise(0.038, 0.008, (t) => eddy(t) * 1.94);
  noise(0.136, 0.047, (t) => eddy(t + 0.631) * 0.771);
  noise(0.384, 0.087, (t) => eddy(t - 0.344) * 0.334);
  noise(0.812, 0.396, (t) => eddy(t * 0.667) * 0.089);
  for (let i = 0; i < 541; i++) {
    const pan = r() * 1.946 - 0.973;
    const f = 280 + r() ** 2 * 2399,
      v = (0.031 + r() * 0.079) * (i % 23 ? 0.551 : 1.1);
    const life = 0.019 + r() * 0.134,
      start = r() * 8;
    let splash = 0;
    add(start, life, pan, (t, u) => {
      const a = TAU * f * t * (1 + 0.673 * u - 0.218 * u * u);
      splash += 0.434 * (r() - 0.5 - splash);
      return v * exp(-5.023 * u) * (sin(a) + 0.41 * sin(2.033 * a) + splash * 3.6) * eddy(start);
    });
  }
  for (const [at, key, incline, pan] of [
    [0.85, 2492, 419, 0.493],
    [1.09, 2084, -513, 0.592],
    [4.931, 2665, 615, -0.717],
    [5.18, 2569, -418, -0.611],
    [5.821, 2323, 338, -0.47],
  ]) {
    add(at, 0.191, pan, (t, u) => {
      const a = TAU * t * (key + incline * u + 19 * sin(TAU * u * 2));
      return sin(u * Math.PI) ** 2 * 0.071 * (sin(a) + 0.201 * sin(2 * a));
    });
  }
}
export function temple({ r, noise, add, bell }: Score) {
  noise(0.059, 0.012, (t) => 0.173 + 0.09 * sin(t * TAU * 0.1875));
  noise(0.213, 0.044, (t) => 0.061 + 0.016 * sin(t * TAU * 0.625));
  for (const [i, [key, level, decay]] of partials.entries()) {
    for (let j = 0; j < 3; j++) {
      const start = 0.366 + j * 0.346 + (i % 3) * 0.00162;
      const pan = j === 1 ? 0.69 : j === 2 ? -0.364 : i % 2 ? 0.217 : -0.393;
      const amplitude = level * [0.756, 0.121, 0.046][j];
      add(
        start,
        14.117,
        pan,
        (t) => amplitude * (1 - exp(-(i < 6 ? 96 : 221) * t)) * sin(TAU * key * t) * exp(-decay * t),
      );
    }
  }
  let impact = 0;
  add(0.33, 0.341, -0.174, (t) => {
    impact += 0.174 * (r() - 0.5 - impact);
    return exp(-34 * t) * (sin(862 * t) * 0.52 + 0.766 * impact);
  });
  for (const [t, f] of [
    [7, 1733],
    [7.43, 2068],
    [9.34, 2316],
    [12.1, 2067],
    [12.39, 1734],
  ]) {
    bell(t, f, 0.033, 2.413, 0.563);
  }
  for (let i = 0; i < 8; i++) {
    const key = 1561 + r() * 1733,
      v = r() * 0.033 + 0.016;
    add(
      7.67 + i * 0.179 + (i > 3 ? 4.38 : 0),
      0.174,
      i > 3 ? -0.69 : 0.34,
      (t, u) => v * sin(u * Math.PI) ** 2 * sin(TAU * t * key * (1 + 0.067 * sin(4 * u))),
    );
  }
}
export function glide({ r, noise, add, bell }: Score) {
  const swell = (t: number) =>
    0.661 + 0.238 * sin(t * TAU * 0.25) + 0.143 * sin(t * TAU * 0.625) + 0.066 * sin(t * TAU * 0.875);
  noise(0.041, 0.013, (t) => 1.291 * swell(t));
  noise(0.144, 0.042, (t) => 0.467 * swell(t + 0.381));
  noise(0.33, 0.11, (t) => 0.164 * swell(t - 0.513));
  for (let i = 0; i < 29; i++) {
    const pan = r() * 1.687 - 0.831;
    const at = r() ** 1.64 * 1.786 + (i % 2 === 0 ? 4.117 : 0);
    const f = 60 + r() * 224;
    let a = 0,
      b = 0;
    add(at, 0.137 + r() * 0.237, pan, (t, q) => {
      a += 0.614 * (r() - 0.5 - a);
      b += 0.093 * (a - b);
      const snap = exp(-9.2 * q) * sin(q * 18);
      return 0.364 * snap * (a - b + 1.18 * sin(f * TAU * t * (1.371 - q * 0.61)));
    });
  }
  for (const [t, key] of [
    [2.071, 891],
    [2.416, 943],
    [2.72, 1008],
    [6.221, 1177],
    [6.461, 1251],
    [6.672, 1331],
    [6.879, 1437],
  ]) {
    add(t, 0.074, -0.361, (s, q) => 0.048 * sin(TAU * s * key) * sin(PI * q) ** 0.494);
  }
  for (const d of [-1, 1]) {
    bell(3.717 + d * 0.7, 1451, 0.063, 3.78, d * 0.641);
    add(
      1.78 + d * 0.449,
      2.086,
      d * 0.7,
      (t, q) => sin(TAU * (1730 + 49 * sin(t * 2.633)) * t) * sin(q * PI) ** 3 * 0.037,
    );
  }
}
