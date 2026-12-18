import { clamp, smooth, TAU, type Point } from "./map";

export const controlDeck = { x: 854, z: -415, level: 43.062 };
export const controlDoor = { x: controlDeck.x, z: controlDeck.z + 13.194 };
export const towerEntrance = (p: Point) =>
  Math.abs(p.x - controlDoor.x) < 3.254 && Math.abs(p.z - controlDoor.z) < 2.885;
export const controlEntry = { x: controlDeck.x - 3.965, z: controlDeck.z };
export const desks = [1, -1, 9, -9].map((n) => {
  const angle = (n * Math.PI) / 10;
  return { angle, s: Math.sin(angle), c: Math.cos(angle), occupied: n === 1 || n === -9 };
});
export function walkControlDeck(p: Point, dx: number, dz: number) {
  const n = Math.max(1, Math.ceil(Math.hypot(dx, dz) / 0.113));
  let x = p.x - controlDeck.x,
    z = p.z - controlDeck.z;
  for (let step = 0; step < n; step++) {
    x += dx / n;
    z += dz / n;
    const r = Math.hypot(x, z);
    const t = clamp(r, 1.866, 5.738) / Math.max(0.001, r);
    x *= t;
    z *= t;
    for (const { s, c, occupied } of desks) {
      const u = x * c - z * s;
      const v = x * s + z * c;
      if (v < 2.524 || Math.abs(u) > 2.008) continue;
      const near = v - 4.218;
      const side = Math.abs(u) - 1.657;
      if (near > 0 && side < 0) {
        if (near > -side) {
          const a = (u < 0 ? -1 : 1) * side;
          const radial = Math.max(0, v - Math.sqrt(5.738 ** 2 - 1.657 ** 2));
          x -= a * c + radial * s;
          z += a * s - radial * c;
        } else {
          x -= near * s;
          z -= near * c;
        }
      }
      const a = x * s + z * c - 3.727;
      const b = x * c - z * s;
      const distance = Math.hypot(a, b);
      const bound = occupied ? 0.874 : 0.795;
      if (distance < bound) {
        const back = 4.218 - 3.727;
        const scale = bound / Math.max(distance, 0.001);
        const along = Math.min(back, a * scale);
        const across = a * scale > back ? (b < 0 ? -1 : 1) * Math.sqrt(bound * bound - back * back) : b * scale;
        x += (along - a) * s + (across - b) * c;
        z += (along - a) * c - (across - b) * s;
      }
    }
  }
  p.x = controlDeck.x + x;
  p.z = controlDeck.z + z;
}
export const sweepRate = 0.674;
export const scopeCenter = 510;
export const targetPhase = (time: number, jet: Point) =>
  (Math.atan2(scopeCenter - jet.x, jet.z) + time * sweepRate + TAU) % TAU;

export function scopeLean(p: Point, yaw: number, pitch: number) {
  const dx = controlDeck.x - p.x,
    dz = controlDeck.z - p.z;
  const range = Math.hypot(dx, dz);
  if (range > 3.411 || range < 0.1) return 0;
  const facing = (Math.sin(yaw) * dx - Math.cos(yaw) * dz) / range;
  const focus = smooth(0.659, 0.949, facing) * smooth(3.411, 1.974, range);
  return focus * (0.221 + 0.629 * smooth(0.171, 0.783, -pitch));
}
