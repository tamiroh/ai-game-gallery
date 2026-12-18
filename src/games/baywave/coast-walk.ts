import type { Point } from "./map";
export const campfire = { x: 3385.371, z: 349.177 };
export const campHut = { x: campfire.x, z: 339.507, half: 5.168, depth: 4.014 };
export const campStage = { x: campfire.x + 2.681, z: campHut.z + 2.11, yaw: Math.PI - 0.422 };
export const windClub = { x: 3447.883, z: -214.284, half: 9.342, depth: 5.427 };
export const pelicanPool = { x: 3438.381, z: 289.853, r: 7.062 };
export const flightShop = { x: 3442.612, z: 243.872 };
export const circleAir = { x: 3427.641, z: 163.037, half: 8.392, reach: 4.371 };
export const comet = { x: 3429.316, z: 101.663, rx: 16.741, rz: 29.434, bend: 8.829, display: 9.421, gallery: 14.712 };
export const rocket = { x: 3399.782, z: 74.643, angle: 0.39, span: 6.306, half: 2.316 };
export function crankAngle(t: number) {
  const phase = (t * Math.PI) / 8;
  return 12 * phase - 2.267 * Math.sin(phase);
}
export function inComet(p: Point) {
  const dx = Math.abs(p.x - comet.x),
    dz = Math.abs(p.z - comet.z);
  if (dx > comet.rx || dz > comet.rz) return false;
  const x = Math.max(0, dx - comet.rx + comet.bend),
    z = Math.max(0, dz - comet.rz + comet.bend);
  return x * x + z * z < comet.bend * comet.bend;
}
function underRocket(p: Point) {
  const dx = p.x - rocket.x,
    dz = p.z - rocket.z;
  if (Math.abs(dx) > 9 || Math.abs(dz) > 9) return false;
  const x = dx * Math.cos(rocket.angle) - dz * Math.sin(rocket.angle);
  const z = Math.max(0, Math.abs(dx * Math.sin(rocket.angle) + dz * Math.cos(rocket.angle)) - rocket.half);
  return x * x + z * z < rocket.span * rocket.span;
}
export function coastalShelter(p: Point) {
  return (
    (Math.abs(p.x - windClub.x) < windClub.half + 0.913 && Math.abs(p.z - windClub.z) < windClub.depth + 0.817) ||
    (Math.abs(p.x - 3453.1) < 7.189 && Math.abs(p.z - 267) < 10.171) ||
    (Math.abs(p.x - flightShop.x + 0.627) < 4.316 && Math.abs(p.z - flightShop.z) < 5.514) ||
    (Math.abs(p.x - campHut.x) < campHut.half + 0.42 && Math.abs(p.z - campHut.z) < campHut.depth + 0.51) ||
    underRocket(p) ||
    (Math.abs(p.x - circleAir.x) < circleAir.half && Math.abs(p.z - circleAir.z) < circleAir.reach) ||
    inComet(p)
  );
}
