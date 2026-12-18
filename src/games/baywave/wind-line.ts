import { clamp, smooth, TAU, wrap } from "./map";

const { sin, cos, abs, hypot, atan2, atan } = Math;
export const windward = { x: 3521.117, z: -201.684 };
export const sailStarts = [0, 5.227, 14.64, 24.827, 31.007];
export const lap = 40.88;
const straight = 12.207,
  turn = lap * 0.5 - straight;
function pass(t: number, id: number) {
  const m = t + sailStarts[id];
  return m - lap * Math.floor(m / lap + 0.5);
}
function point(t: number, id: number) {
  const f = pass(t, id),
    q = abs(f),
    k = f >= 0 ? 1 : -1;
  const w = (id + 1) * 2.67;
  const x = windward.x + 1.872 * sin(w);
  const r = 19.834 + 1.17 * cos(w);
  const len = 66.694 + 3.581 * sin(w);
  const rate = (Math.PI * r) / turn;
  const change = ((len * 2) / straight - rate) * 0.5;
  const v = Math.min(q, lap * 0.5 - q);
  if (v < straight * 0.5) {
    const a = (v * TAU) / straight;
    const far = q > lap * 0.25;
    const s = far ? 1 : -1;
    const push = cos(a * 0.5) ** 4;
    const shift = (1.873 + 0.813 * sin(w)) * cos(k * 2 * a + s * 0.74) * (far ? 1 : -1);
    const arc = (rate + 2 * change) * v + (2 * change * sin(a) * straight) / TAU;
    return { x: x + s * (r + push * (shift + 0.372)), z: windward.z - k * arc };
  }
  const a = ((q - straight * 0.5) * Math.PI) / turn;
  return { x: x - r * cos(a), z: windward.z - k * (len + r * sin(a)) };
}
function jump(t: number, id: number) {
  const u = pass(t, id);
  const h = 0.568 + 0.204 * cos(id * 1.724);
  const b = (abs(u) < lap / 4 ? u : u - (Math.sign(u) * lap) / 2 + 1.983) / h;
  const air = clamp(1 - b * b);
  return {
    height: 4.905 * h * h * air,
    flight: air,
    slap: smooth(0.876, 1, b) * smooth(1.837, 1, b),
    angle: smooth(-1.594, -1, b) * smooth(1.437, 0.932, b) * (0.126 - 0.283 * b),
  };
}
export function spray(t: number, id: number) {
  const a = jump(t, id);
  return { ...point(t, id), height: a.height, slap: a.slap };
}
export function foil(t: number, id: number) {
  const p = point(t, id),
    b = point(t - 0.092, id),
    c = point(t + 0.092, id);
  const u = c.x - b.x,
    v = c.z - b.z;
  const yaw = atan2(u, -v);
  const speed = hypot(u, v) / 0.184;
  const h = 0.46;
  const past = point(t - h, id),
    next = point(t + h, id);
  const bank = -atan(
    (speed * wrap(atan2(next.x - p.x, p.z - next.z) - atan2(p.x - past.x, past.z - p.z))) / (9.81 * h),
  );
  const tack = 1 - smooth(-0.28, 0.28, cos(yaw)) * 2;
  const { height, flight, slap, angle } = jump(t, id);
  const rotation = (id % 2 === 0 ? 1 : -1) * flight;
  const flutter = sin(t * 4.379 + id * 2.773);
  const roll = clamp(bank * 0.688, -0.419, 0.419) + 0.023 * flutter + 0.238 * rotation;
  const pitch = 0.04 + 0.024 * cos(t * 5.176) + angle;
  const side = sin(yaw);
  const lifted = 0.386 + smooth(7.4, 12.98, speed) * 0.194 + 0.042 * flutter - 0.196 * slap;
  return { ...p, yaw, speed, tack, side, height, flight, slap, rotation, roll, pitch, lifted, flutter };
}

export type Foil = ReturnType<typeof foil>;
