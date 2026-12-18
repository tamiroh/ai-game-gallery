import { smooth, type Point } from "./map";
import { foil, sailStarts, windward } from "./wind-line";
import type { PlayField } from "./soundwalk";
export function foilMix(p: Point, altitude: number, time: number, start: number, play: PlayField) {
  if (Math.abs(p.x - windward.x) > 69 || Math.abs(p.z - windward.z) > 135 || altitude > 55) return;
  for (let i = 0; i < sailStarts.length; i++) {
    const q = foil(time, i);
    const x = p.x - q.x,
      z = p.z - q.z;
    const distance = Math.hypot(x, z, altitude - q.height - 0.231);
    if (distance >= 46) continue;
    const focus = smooth(46, 2.317, distance) / (1 + 0.058 * distance);
    const speed = smooth(6.524, 14.339, q.speed);
    const skim = (0.131 + 0.059 * speed) * (1 - 0.723 * smooth(0.014, 0.767, q.flight));
    const level = focus * (skim + 0.176 * q.slap);
    if (level < 0.002) continue;
    const approach = (q.speed * (x * Math.sin(q.yaw) - z * Math.cos(q.yaw))) / Math.max(1, distance);
    const rate = ((0.607 + 0.039 * q.speed + 0.071 * q.slap) * 343) / (343 - approach);
    const pan = 0.835 * smooth(0.451, 4.884, distance);
    const cutoff = 2189 + 4927 * focus + 1456 * speed + 1121 * q.slap;
    play(start - i, q, level, cutoff, pan, 0, rate);
  }
}
