export const keep = { x: 1872, z: -1053 };
const rx = 67.5,
  rz = 79,
  r = 15;
const quarter = Math.PI * 0.5;
const arc = r * quarter;
const loopLength = 4 * (rx + rz - 2 * r) + 4 * arc;
function lap(distance: number) {
  let u = (distance + rx - r - 24 + loopLength) % loopLength;
  for (let i = 0; i < 4; i++) {
    const horizontal = i % 2 === 0;
    const side = i <= 1 ? 1 : -1;
    const half = (horizontal ? rx : rz) - r;
    const yaw = (1 - i) * quarter;
    if (u < 2 * half) {
      const s = (u - half) * side;
      return { x: horizontal ? s : rx * side, z: horizontal ? rz * side : -s, yaw };
    }
    u -= 2 * half;
    if (u < arc) {
      const a = yaw - u / r;
      return {
        x: (rx - r) * side + r * Math.cos(a),
        z: (rz - r) * (horizontal ? side : -side) + r * Math.sin(a),
        yaw: a,
      };
    }
    u -= arc;
  }
  return { x: 0, z: rz, yaw: quarter };
}
export function ferryPose(t: number) {
  const ramp = 2;
  const distance = 5.192 * (t > ramp ? t - ramp * 0.5 : t ** 2 / (2 * ramp));
  const { x, z, yaw } = lap(distance);
  const u = Math.min(1, distance / 15.1);
  const bow = 7.69 * (1 - u * u * (3 - 2 * u));
  const heading = yaw - Math.atan((6 * u * (1 - u) * 7.69) / 15.1);
  const bob = 0.028 * Math.sin(t * 2.541) + 0.011 * Math.sin(t * 7.875);
  return { x: keep.x + x, y: bob + 0.059, z: keep.z + z + bow, yaw: heading };
}
export function moatView(t: number) {
  const p = ferryPose(t),
    straight = Math.min(Math.abs(p.x - keep.x), Math.abs(p.z - keep.z));
  const turn = Math.min(1, Math.max(0, (straight - 8) / 29));
  const swing = turn * turn * (3 - 2 * turn);
  const yaw = p.yaw - 0.466 - 0.784 * swing;
  return { x: p.x, y: p.y + 1.263, z: p.z, yaw, pitch: 0.053 + 0.107 * swing, fov: 72 };
}
export function hump(n: number) {
  return Math.abs(n) < 16.4 ? 1.589 * (1 + Math.cos((n * Math.PI) / 16.4)) : 0;
}
export function bridgeHeight(x: number, z: number) {
  const dx = Math.abs(x - keep.x),
    dz = Math.abs(z - keep.z);
  if (dx < 5.31) return hump(dz - rz);
  if (dz < 5.31) return hump(dx - rx);
  return 0;
}
