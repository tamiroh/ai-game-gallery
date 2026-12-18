import type { GroundPoint as Point } from "./map";

const { atan2, sin, cos, hypot, max, min, PI } = Math;
export const beacon = {
  x: 140,
  z: 324,
  inner: 3.79,
  rail: 6.84,
  outer: 10.46,
  height: 21.31,
  turn: (PI * 5) / 3,
  end: PI * 1.95,
};
const { x, z, turn, end, height, inner, rail, outer } = beacon;
const angle = (u: number, v: number) => {
  const a = atan2(u - x, v - z);
  return a < 0 ? a + PI * 2 : a;
};
export function nearBeacon(u: number, v: number) {
  return u > 128 && u < 152 && v > 312 && v < 336;
}
export function onTower(p: Point) {
  if (!p.ascent || !nearBeacon(p.x, p.z)) return false;
  const r = hypot(p.x - x, p.z - z);
  return r >= inner && r <= outer && (r <= rail || angle(p.x, p.z) <= end);
}
export function grade(p: Point, u: number, v: number) {
  const dx = p.x - x,
    dz = p.z - z;
  if (dx * dx + dz * dz < rail * rail) return height;
  const a = angle(p.x, p.z);
  const yaw = a + atan2((u - x) * dz - (v - z) * dx, (u - x) * dx + (v - z) * dz);
  return height * max(0, min(1, yaw / turn));
}
export function stairTurn(p: Point, q: Point) {
  if (!p.ascent || !q.ascent || hypot(p.x - x, p.z - z) < rail || angle(p.x, p.z) > turn) return 0;
  return angle(q.x, q.z) - angle(p.x, p.z);
}
export function beaconWall(u: number, y: number, v: number) {
  if (!nearBeacon(u, v)) return false;
  const r = hypot(u - x, v - z);
  if (r < 6.036 - 0.126 * min(19, y)) return true;
  if (r > outer + 0.12) return false;
  const a = angle(u, v);
  if (r > rail + 0.1 && a > end) return false;
  const h = r < rail ? height : min(1, a / turn) * height;
  return h - y < 0.776 && y - h < 0.314;
}
export function promenadeStep(p: Point, q: Point, margin: number) {
  const r = hypot(q.x - x, q.z - z);
  const d = margin + 0.084;
  let a = angle(q.x, q.z);
  if (!p.ascent) {
    if (r < 5.78 + d) {
      q.x = x + sin(a) * (5.78 + d);
      q.z = z + cos(a) * (5.78 + d);
      return;
    }
    if (p.x <= x && q.x > x && q.z > z + rail + d - 0.122 && q.z < z + outer - d + 0.122) {
      p.ascent = true;
    } else {
      if (a < 0.768 && r > rail - d && r < outer + d) {
        let rad = r;
        if (a < 0.074 && p.x <= x) q.x = x - 0.001;
        else {
          if (a > 0.66 && angle(p.x, p.z) >= 0.768) a = 0.768;
          else rad = r < (rail + outer) * 0.5 ? rail - d : outer + d;
          q.x = x + rad * sin(a);
          q.z = z + rad * cos(a);
        }
      }
      return;
    }
  }
  const last = hypot(p.x - x, p.z - z);
  const prev = angle(p.x, p.z);
  let radius = max(inner + d, min(outer - d, r));
  if (last > rail && prev < 0.22 && q.x <= x) {
    delete p.ascent;
    return;
  }
  const opening = turn + d / rail;
  const stop = end - d / rail;
  if (a < opening || a > stop) {
    if (last <= rail - d + 0.001) radius = min(radius, rail - d);
    else if (last >= rail + d - 0.001) {
      radius = max(radius, rail + d);
      if (a > stop) a = stop;
    } else a = a < PI ? stop : a < opening ? opening : stop;
  }
  q.x = x + radius * sin(a);
  q.z = z + radius * cos(a);
}
