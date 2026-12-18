import type { PerspectiveCamera } from "three";
import type { Point } from "./map";

const { PI, sin, cos, abs, atan2, atan, hypot, min, max } = Math;
export const otterPoint = { x: 3453.516, z: 442 };
export const shellTaps = [0.643, 1.213, 1.643, 2.178, 4.293, 4.722, 5.186, 6.061, 6.539];
export const otterViews = ["Shell stone", "Mother and pup", "A nap in the kelp", "The whole cove"];
export const rafts = [
  { x: 0.14, z: 4.962, yaw: 0.547, scale: 1.148 },
  { x: -3.608, z: 6.971, yaw: -1.04, scale: 1.189 },
  { x: 4.249, z: 6.816, yaw: 1.083, scale: 1.036 },
  { x: 1.157, z: 9.633, yaw: -1.106, scale: 0.972 },
  { x: -0.121, z: 9.837, yaw: -1.249, scale: 0.798 },
];
export function byOtters(p: Point) {
  return p.z > 435.844 && p.z < 442 && abs(p.x - otterPoint.x) < 6.011;
}
export function otterShoal(x: number, z: number) {
  if (x < 3436 || x > 3471 || z > 458 || z < 442) return false;
  return ((x - otterPoint.x) / 16.91) ** 2 + ((z - 442) / 15.763) ** 2 < 1;
}
export function floatingAt(id: number, t: number) {
  const { x, z, yaw, scale } = rafts[id];
  const p = id === 4 ? 3 : id;
  const a = 1.047 * p;
  return {
    x: x + otterPoint.x + 0.388 * sin(t * 0.497 + a) + 0.145 * cos(t * 1.371 + a),
    z: z + otterPoint.z + 0.329 * cos(t * 0.381 - a) + 0.113 * sin(t * 1.337 + a),
    yaw: yaw + 0.217 * sin(t * 0.686 + a) + 0.314 * sin(t * 0.329 - a) + 0.041 * cos(t * 1.447 + a),
    scale,
  };
}
export function tapMotion(t: number) {
  let bounce = 0,
    tap = 0;
  const p = t % 8;
  for (const at of shellTaps) {
    const delta = p - at;
    if (abs(delta + 0.134) < 0.134) bounce += cos(((delta + 0.134) * PI) / 0.268) ** 2;
    if (delta > 0 && delta < 0.155) tap += sin((delta * PI) / 0.155) ** 2;
  }
  return { bounce, tap, taste: max(0, sin(min(1, max(0, p - 6.859)) * PI)) ** 2 };
}
export function otterView(
  camera: PerspectiveCamera,
  t: number,
  id: number,
  orbit: number,
  bias: number,
  zoom: number,
  level: number,
) {
  const all = id === 3;
  const spot = all ? { x: otterPoint.x, z: 448.742 } : floatingAt(id, t);
  const tall = min(1, max(0, (1.359 - camera.aspect) * 1.294));
  const x = otterPoint.x + (all ? 0 : rafts[id].x * 0.81),
    y = 1.638 + (all ? 3.101 * tall * tall : 0),
    z = 442.158;
  const yaw = atan2(spot.x - x, z - spot.z) + orbit;
  const pitch = atan((level + 0.158 - y) / hypot(spot.x - x, spot.z - z)) + bias - 0.034 * tall;
  camera.position.set(x, y, z);
  camera.rotation.set(pitch, -yaw, 0, "YXZ");
  const wide = max(57, (360 * atan(0.649 / camera.aspect)) / PI);
  const fov = all ? wide : (id === 0 ? 17.31 : 14.363) * (1 + 1.118 * tall);
  camera.fov = (360 * atan(Math.tan((fov * PI) / 360) / zoom)) / PI;
  return yaw;
}
