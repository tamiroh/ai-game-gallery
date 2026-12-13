import type { Score } from "./east-audio";
import { TAU, clamp } from "./map";

export type CourtSample = "hit" | "bounce" | "slide" | "clap" | "crowd";
export const duration = { hit: 0.312, bounce: 0.208, slide: 0.146, clap: 0.109, crowd: 1.626 };
export function courtSound(kind: CourtSample, r: () => number) {
  const { sin, exp } = Math;
  let low = 0,
    mid = 0,
    base = 0,
    air = 0;
  const p = r() * TAU;
  const bounce = kind === "bounce";
  return (t: number) => {
    const white = 2 * r() - 1;
    mid += 0.51 * (white - mid);
    low += 0.151 * (mid - low);
    base += 0.048 * (low - base);
    const d = t * TAU;
    if (kind === "clap") {
      const palms = 0.678 * (mid - low) + 0.47 * low + 0.481 * (white - mid) * sin(715 * d);
      return palms * exp(-49 * t) * (0.54 + 0.43 * sin(317 * d));
    }
    if (kind === "crowd") {
      const pitch = 461 + 22 * sin(4.717 * t) + 16 * sin(7.54 * t + p);
      air += 0.021 * (low - air);
      const hum =
        0.031 * sin(pitch * d + p) +
        0.046 * sin(0.77 * pitch * d + 0.024) +
        0.013 * sin(1.32 * pitch * d + 0.172) +
        0.017 * sin(1.681 * pitch * d + p);
      const room = (low - base) * 0.739 + (base - air) * 0.784 + (mid - low) * 0.11;
      return (hum + room) * clamp(t * 5) * clamp((duration.crowd - t) * 1.163);
    }
    if (kind === "slide") {
      const rub = sin(d * (1373 - 1941 * t + 17 * sin(t * 186)) + p);
      const env = sin(Math.PI * clamp(t / duration.slide));
      return (rub * 0.213 + sin(d * 2862 - 0.67 * rub) * 0.063 + 0.423 * (mid - base) + 0.071 * white) * env ** 1.212;
    }
    const rubber = sin(d * (bounce ? 167 : 191) + 2.961 * (1 - exp(-t * 211)));
    const string = sin(539 * d + 1.31 * exp(-t * 76)) + sin(814 * d - 0.442 * exp(-t * 61)) * 0.33;
    const felt = (mid - 0.596 * low) * 0.712 + 0.347 * (white - mid);
    return (
      rubber * exp(-t * (bounce ? 58 : 37)) * 0.616 +
      (bounce ? 0.13 : 0.411) * string * exp(-t * 39) +
      felt * (0.238 * exp(-t * 24) + 0.869 * exp(-t * 133)) +
      sin(d * 286 + 0.407 * p) * 0.224 * exp(-t * 31)
    );
  };
}
export function tennis({ r, add, noise }: Score) {
  const play = (kind: CourtSample, at: number, pan: number, v: number, pitch = 1) => {
    const sound = courtSound(kind, r);
    add(at, duration[kind] / pitch, pan, (t) => v * Math.tanh(sound(t * pitch) * 2.529) * 0.514);
  };
  noise(0.173, 0.042, (t) => 0.153 + 0.035 * Math.sin((t * TAU) / 4.14));
  noise(0.11, 0.02, (t) => 0.077 + 0.013 * Math.sin((t * TAU) / 1.02));
  for (let i = 0; i < 6; i++) {
    const at = 0.071 + i * 1.073,
      dir = i % 2 ? 1 : -1;
    const pan = dir * (0.37 + r() * 0.29);
    const level = 0.655 + r() * 0.159;
    play("hit", at, pan, level, i === 0 ? 0.884 : 1 + r() * 0.137);
    play("hit", at + 0.067, -pan * 0.74, level * 0.266, 1);
    play("bounce", at + 0.799, -pan * 0.76, 0.344, 0.974 + r() * 0.13);
    if (i !== 5) play("slide", at + 0.746 + r() * 0.171, -pan * 0.87, 0.198, 0.77 + r() * 0.321);
  }
  for (const s of [-1, 1]) play("crowd", 6.342, s * 0.811, 0.351);
  for (let i = 0; i < 76; i++) play("clap", 6.387 + r() * 1.496, r() * 2 - 1, 0.151 + r() * 0.178, 0.714 + r() * 0.657);
}
