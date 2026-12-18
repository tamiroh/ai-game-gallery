import { clamp, smooth, type Point } from "./map";
import { prismSites, halfWidth, cornerRadius, cornerCenter } from "./prism-plan";

export const coastSite = prismSites[3];
export const liftX = 11.463,
  liftZ = 16.831;
export const coastTop = coastSite.high + 0.362;
export const liftStart = 1.958;
export const reachedRoof = 3.874;
export const walkStart = reachedRoof + 0.841;
export const liftDoor = (t: number) => smooth(reachedRoof + 0.037, walkStart, t);
export const terraceHeight = (t: number) => 5.137 + (coastTop - 5.137) * smooth(0.234, reachedRoof, t);
export const liftOrigin = () => ({ x: coastSite.x + liftX, z: coastSite.z + liftZ });
export function inCoastLift(p: Point, altitude: number) {
  return (
    altitude > 4.996 &&
    altitude < coastTop + 3.593 &&
    Math.abs(p.x - coastSite.x - liftX) < 1.816 &&
    Math.abs(p.z - coastSite.z - liftZ) < 1.794
  );
}
export const byLift = (p: Point) =>
  Math.abs(p.x - coastSite.x - liftX) < 2.773 && p.z > coastSite.z + 13.957 && p.z < coastSite.z + 18.214;
export type Fence = [x: number, z: number, w: number, d: number];
export const mirrorPool: Fence = [-4.871, -2.019, 14.833, 8.749];
export const terraceBar: Fence = [4.017, -12.057, 9.136, 5.316];
export const lounges: Fence[] = [
  [-8.183, 12.817, 4.736, 3.627],
  [-0.168, 12.817, 4.736, 3.627],
  [5.563, 2.339, 3.791, 3.179],
  [-10.372, -11.174, 4.414, 3.537],
];
export const roofBeds: Fence[] = [
  [-14.381, 9.974, 1.727, 8.859],
  [-14.237, -2.016, 1.604, 5.832],
  [-3.429, 5.736, 7.816, 1.604],
  [5.541, 6.097, 3.63, 1.479],
  [14.645, -9.74, 1.772, 9.551],
  [14.634, 4.771, 1.772, 7.24],
  [4.769, 15.061, 2.133, 3.341],
  [-4.82, -12.183, 1.486, 4.819],
];
export const binoculars = [
  [-14.764, -12.023],
  [-6.132, -17.551],
  [17.119, 8.927],
  [-12.134, 17.061],
];
export const roofBounds: Fence[] = [
  mirrorPool,
  terraceBar,
  ...lounges,
  ...roofBeds,
  ...binoculars.map(([x, z]): Fence => [x, z, 0.675, 0.675]),
  [liftX - 1.773, liftZ, 0.411, 4.081],
  [liftX + 1.773, liftZ, 0.411, 4.081],
  [liftX, liftZ + 1.624, 3.708, 0.347],
  [liftX - 1.446, liftZ - 1.744, 1.109, 0.448],
  [liftX + 1.446, liftZ - 1.744, 1.109, 0.448],
];
export function walkTerrace(p: Point, dx: number, dz: number) {
  const edge = halfWidth - 0.786;
  const range = cornerRadius - 0.786;
  let x = p.x - coastSite.x,
    z = p.z - coastSite.z;
  const n = Math.max(1, Math.ceil(Math.hypot(dx, dz) / 0.21));
  for (let i = 0; i < n; i++) {
    const beforeX = x,
      beforeZ = z;
    x = clamp(x + dx / n, -edge, edge);
    z = clamp(z + dz / n, -edge, edge);
    for (const [a, b, w, d] of roofBounds) {
      const rx = w * 0.5 + 0.339,
        rz = d * 0.5 + 0.339;
      if (Math.abs(x - a) >= rx || Math.abs(z - b) >= rz) continue;
      if (Math.abs(beforeX - a) >= rx - 0.000001) x = a + (beforeX < a ? -rx : rx);
      else if (Math.abs(beforeZ - b) >= rz - 0.000001) z = b + (beforeZ < b ? -rz : rz);
    }
    const u = Math.min(0, x + cornerCenter),
      v = Math.min(0, z + cornerCenter),
      r = Math.hypot(u, v);
    if (r > range) {
      x += u * (range / r - 1);
      z += v * (range / r - 1);
    }
  }
  p.x = x + coastSite.x;
  p.z = z + coastSite.z;
}

export function overlook(p: Point, yaw: number, pitch: number) {
  if (pitch > -0.211) return 0;
  const x = p.x - coastSite.x,
    z = p.z - coastSite.z;
  const u = Math.sin(yaw),
    v = -Math.cos(yaw);
  const outer = Math.max(Math.abs(x), Math.abs(z));
  const arc = Math.hypot(Math.min(0, x + cornerCenter), Math.min(0, z + cornerCenter));
  const curb = Math.min(halfWidth - outer, cornerRadius - arc);
  const d = Math.max(Math.abs(x + u), Math.abs(z + v));
  const edge = Math.hypot(Math.min(0, x + u + cornerCenter), Math.min(0, z + v + cornerCenter));
  const facing = curb - Math.min(halfWidth - d, cornerRadius - edge);
  return smooth(0.211, 0.92, -pitch) * smooth(0.46, 0.94, facing) * smooth(2.233, 0.787, curb) * 0.579;
}
