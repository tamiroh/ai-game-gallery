import { TAU } from "./map";

export const kingfisher = { x: -16.416, z: 1184.527, period: 3.2, top: 0.851, bottom: 2.415 };
const stroke = 0.845,
  crank = 2.38,
  drop = 2.045,
  link = 2.418;
export const axle = 3.38,
  shoulder = 7.673;

export function flap(t: number) {
  const phase = (TAU * t) / kingfisher.period;
  const u = crank + stroke * Math.cos(phase),
    v = stroke * Math.sin(phase) - drop;
  const reach = Math.hypot(u, v);
  const angle = Math.atan2(v, u) + Math.acos((crank * crank + reach * reach - link * link) / (2 * crank * reach));
  const pitch = Math.atan2(crank * Math.sin(angle) - v, crank * Math.cos(angle) - u);
  return { phase, angle, pitch, u, v };
}
export const wingLink = { stroke, crank, drop, link };
