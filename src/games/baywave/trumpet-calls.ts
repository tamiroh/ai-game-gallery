import type { Score } from "./east-audio";
import { TAU, clamp } from "./map";
import { hz } from "./studio";
import { trumpetCalls } from "./machine";

const { sin, exp, tanh } = Math;
export function trumpet({ r, noise, add, bell }: Score) {
  for (const [at, key, d] of trumpetCalls) {
    const f = hz(key),
      pan = 0.32 * sin((TAU * at) / 8);
    const length = d + 0.082;
    for (const [delay, gain] of [
      [0, 0.393],
      [0.077, 0.116],
      [0.161, 0.058],
      [0.254, 0.023],
    ]) {
      let breath = 0;
      add(at + delay, length, pan + sin(delay * 43) * 0.411, (t, q) => {
        const up = clamp(t * 27),
          fall = clamp((length - t) * 12.48),
          press = up * fall * (0.893 + 0.107 * sin(q * Math.PI)),
          wobble = sin(31 * t) * clamp(t * 6);
        const a = f * TAU * (t + 0.0061 * exp(-t * 34) - 0.0031 * exp(-43 * (length - t))) + 0.091 * wobble;
        breath += 0.18 * (r() - 0.5 - breath);
        const horn =
          sin(a) +
          0.283 * sin(2 * a - 0.21) +
          0.189 * sin(3 * a + 0.13) * press +
          0.099 * sin(5 * a + 0.977) * press * press;
        const reed = tanh(horn * (1.112 + 0.824 * press) + breath * 0.107);
        return (
          gain *
          press *
          (0.58 * reed + 0.169 * horn + 0.166 * sin(a * 0.5 + 0.272) + 0.143 * sin(a * 1.007)) *
          (0.958 + 0.041 * wobble)
        );
      });
    }
    let soft = 0,
      hard = 0;
    add(at, 0.284, pan, (t, q) => {
      const raw = r() - 0.5;
      soft += 0.086 * (raw - soft);
      hard += 0.596 * (raw - hard);
      return (0.438 * (hard - soft) + 0.116 * sin((624 + 144 * t) * TAU * t)) * clamp(t * 64) * exp(-q * 4.916);
    });
    bell(at + 0.356, hz(key + 12), 0.061, 0.69, -pan);
  }
  const bass = [36, 43, 45, 43, 41, 48, 38, 43, 45, 52, 40, 47, 41, 48, 43, 38];
  for (let i = 0; i < 32; i++) {
    const f = hz(bass[i % 16]),
      t = i * 0.5,
      p = i % 2 ? 0.472 : -0.472;
    let a = 0;
    add(t, 0.441, p * 0.479, (u, q) => {
      const angle = f * TAU * u + 2.56 * (1 - exp(-52 * u));
      a += 0.156 * (r() - 0.5 - a);
      return (0.343 * sin(angle) + 0.126 * sin(2 * angle) + 0.37 * a) * exp(-q * 5.173);
    });
    for (const [delay, click] of [
      [0, 0.151],
      [0.266, 0.111],
      [0.384, 0.071],
    ]) {
      add(
        t + delay,
        0.106,
        delay ? p : -p,
        (u) => click * (sin(1522 * u) + 0.621 * sin(8431 * u) + r() - 0.5) * exp(-u * 73),
      );
    }
    if (i % 4 === 1) bell(t + 0.128, hz(bass[i % 16] + 31), 0.074, 0.615, p);
  }
  noise(0.317, 0.081, (t) => 0.053 + 0.025 * sin(t * TAU * 2));
}
