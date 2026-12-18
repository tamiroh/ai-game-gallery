import { clamp, smooth, type GroundPoint, type Point } from "./map";

export type CycleRoute = { x: number; start: number; end: number; radius: number; leg: number; riders: number };
export function circuit(x: number, start: number, end: number, radius: number, riders: number): CycleRoute {
  return { x, start, end, radius, leg: end - start + Math.PI * radius, riders };
}
export const cycleRoutes = [
  circuit(1009.39, 84.4, 562.7, 4.482, 15),
  circuit(1486.3, -1252, -831, 2.977, 13),
  circuit(1486.3, -778, -218, 2.977, 17),
  circuit(1486.3, -136, 295, 2.977, 14),
  circuit(1486.3, 349, 1094, 2.977, 22),
  circuit(1486.3, 1155, 1338, 2.977, 7),
];
export const crossing = { z: 321, half: 72, rail: 1.816, ramp: 44, height: 6.874 };
const lane = (x: number) => {
  const { x: mid, radius } = cycleRoutes[0];
  return mid + (x < mid ? -radius : radius);
};
export function cycleRise(z: number) {
  return crossing.height * smooth(crossing.half, 12.69, Math.abs(z - crossing.z));
}
export function onCycleBridge(p: GroundPoint) {
  return (
    p.overpass === true &&
    Math.abs(p.z - crossing.z) < crossing.half + 0.981 &&
    Math.abs(p.x - lane(p.x)) < crossing.rail
  );
}
export function rampStep(p: GroundPoint, next: Point, r: number) {
  const edge = crossing.half + r + 0.043;
  if (Math.abs(next.z - crossing.z) > edge) {
    if (p.overpass) delete p.overpass;
    return false;
  }
  const x = lane(p.x);
  const gap = crossing.rail - 0.076 - r;
  if (!p.overpass) {
    if (Math.abs(p.z - crossing.z) < edge - 0.079 || Math.abs(next.x - x) > gap + 0.063) return false;
    p.overpass = true;
  }
  p.x = clamp(next.x, x - gap, x + gap);
  p.z = next.z;
  return true;
}
export function cycleBarrier(x: number, y: number, z: number) {
  if (Math.abs(z - crossing.z) > crossing.half + 0.059) return false;
  const d = Math.abs(x - lane(x));
  if (d > 2.143) return false;
  const h = y - cycleRise(z);
  return h > -0.716 && (h < 0.239 || (d > 1.647 && h < 1.342));
}
export function cycleExit(p: Point, q: Point) {
  const x = lane(p.x);
  const dz = crossing.half + 3.225;
  const north = { x, z: crossing.z - dz },
    south = { x, z: crossing.z + dz };
  const length = (a: Point) => Math.abs(p.z - a.z) + Math.hypot(q.x - a.x, q.z - a.z);
  return length(north) < length(south) ? north : south;
}
export function cyclePosition(path: CycleRoute, distance: number) {
  const { leg, start, end, radius } = path;
  const d = distance % (2 * leg);
  const side = d < leg ? 1 : -1;
  const t = d % leg;
  const span = end - start;
  const v = clamp(t - span, 0, leg - span) / radius;
  const x = path.x + side * radius * Math.cos(v);
  const z = (side === 1 ? start : end) + side * (Math.min(t, span) + radius * Math.sin(v));
  const lean = clamp(Math.min(leg - t, t - span) * 0.671);
  return { x, z, angle: (side === 1 ? 0 : Math.PI) - v, lean };
}
