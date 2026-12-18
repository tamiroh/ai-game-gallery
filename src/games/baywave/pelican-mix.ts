import { pelican, pelicanRun, pelicanPose, trainTime, liftEnd, pelicanLength } from "./pelican-line";
import { smooth, type Point } from "./map";

import type { PlayField } from "./soundwalk";

export function pelicanMix(p: Point, altitude: number, t: number, seat: number, start: number, play: PlayField) {
  const { x, z } = pelican;
  if (Math.abs(p.x - x) > 83 || Math.abs(p.z - z) > 108 || altitude > 67) return;
  let loud = 0;
  let whoop: Point | undefined;
  for (let i = 0; i < 3; i++) {
    const { at, speed } = pelicanRun(trainTime(t, i));
    if (speed < 0.083) continue;
    const aboard = i === 0 && seat !== -1;
    const q = pelicanPose(at);
    const source = { x: q.point.x + x, z: q.point.z + z };
    const u = p.x - source.x,
      v = p.z - source.z,
      h = altitude - q.point.y - 0.751;
    const d = aboard ? 1 : Math.hypot(u, v, h);
    if (d > 54) continue;
    const approach = aboard ? 0 : (speed * (q.f.x * u + q.f.y * h + q.f.z * v)) / Math.max(1, d);
    const shift = 343 / (343 - approach);
    const spread = aboard ? 0 : 0.832 * smooth(1, 6.193, d);
    const focus = aboard ? (seat === 3 ? 0.547 : 1) : smooth(54, 3.102, d) / (1 + 0.061 * d);
    const strength = focus * smooth(0, 2.4, speed);
    const rush = smooth(0.417, 17, speed);
    const gain = (0.087 + 0.203 * rush + 0.046 * Math.abs(q.roll)) * strength;
    if (gain < 0.001) continue;
    const cutoff = 1037 + focus * (4552 + 3523 * rush);
    play(start - i, source, gain, cutoff, spread, 0, (0.29 + speed * 0.074) * shift);
    const lift = smooth(1.428, 5.154, at) * smooth(liftEnd + 4.561, liftEnd - 2.342, at);
    if (lift > 0.017)
      play(start - 3, source, 0.186 * strength * lift, cutoff, spread, 0, Math.max(0.417, speed / 4.887) * shift);
    const curve = 0.404 * smooth(0.578, 0.927, Math.abs(q.roll)) * smooth(9.39, 13.6, speed);
    const falling = smooth(0.148, 0.536, -q.f.y);
    const cheer = 0.105 * focus * (curve + falling) * smooth(7.14, 13.416, speed);
    if (cheer > loud) {
      loud = cheer;
      whoop = source;
    }
    const braking = smooth(pelicanLength - 31, pelicanLength - 19, at) * smooth(pelicanLength, pelicanLength - 3, at);
    if (braking > 0.011)
      play(start - 5, source, 0.177 * braking * strength, cutoff, spread, 0, (0.644 + speed * 0.044) * shift);
  }
  if (whoop && loud > 0.004) play(start - 4, whoop, loud, 4718, seat < 0 ? 0.61 : 0.071, 0);
}
