import { squares } from "./square-sites";

const { abs, PI, cos, hypot, atan2 } = Math;
export const coral = {
  x: squares.coral.x,
  z: squares.coral.z - 23.917,
  arch: -22.746,
  straight: 10.723,
  radius: 12.232,
  shoulder: 3.773,
};
const { straight, radius, shoulder } = coral;
export const quarter = straight + (radius * PI) / 2;
function ease(t: number) {
  return t <= 0 ? 0 : t >= 1 ? 1 : 0.5 - 0.5 * cos(PI * t);
}
export function crest(run: number, lateral: number) {
  const crown = ease((shoulder - abs(lateral)) / 2.887);
  const roller = 0.399 * ease(1 - abs(run - 11.341) / 7.315);
  const bank = ease((run - 14.313) / (quarter - 14.313)) * (0.212 + 0.466 * ease((lateral + 2.34) / 4.52));
  return 0.023 + 0.022 * ease((4.03 - run) / 1.86) + crown * (roller + bank);
}
export const nearLoop = (x: number, z: number) => abs(x - coral.x) < 28 && abs(z - coral.z) < 17;
export function rumble(x: number, z: number) {
  if (!nearLoop(x, z)) return 0;
  const lateral = abs(hypot(Math.max(0, abs(x - coral.x) - straight), z - coral.z) - radius);
  return ease((lateral - 2.361) / 0.279) * ease((3.128 - lateral) / 0.213);
}
export function loopHeight(x: number, z: number) {
  const u = abs(x - coral.x),
    v = abs(z - coral.z);
  const dx = Math.max(0, u - straight);
  const lateral = hypot(dx, v) - radius;
  if (abs(lateral) >= shoulder) return 0;
  return crest(dx === 0 ? u : straight + radius * atan2(dx, v), lateral);
}
