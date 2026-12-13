import { clamp } from "./map";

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
