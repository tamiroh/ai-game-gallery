import { footStation, inclineHeight, inclineZ, stationRun } from "./sunrise";

const { sin, cos, PI, min, max } = Math;
export const inclineTime = 19.126;
export const inclineViews = ["Falls window", "City lookout", "Mountain car", "Driver's cab"];
const clamp = (v: number) => max(0, min(1, v));
export function passing(x: number) {
  const t = clamp((Math.abs(x - footStation.x - stationRun * 0.5) - 6.52) / 23.146);
  return 1.946 * (0.5 + 0.5 * cos(PI * t));
}
export function inclinePosition(t: number, leg: number) {
  const a = clamp((t - 0.629) / (inclineTime - 1.626)),
    edge = 0.18;
  const progress =
    (a < edge ? (a * a) / (2 * edge) : a > 1 - edge ? 1 - edge - (1 - a) ** 2 / (2 * edge) : a - edge * 0.5) /
    (1 - edge);
  const speed = clamp(min(a, 1 - a) / edge);
  const u = leg ? 1 - progress : progress;
  const x = footStation.x + u * stationRun;
  const dir = leg ? -1 : 1;
  const z = inclineZ + dir * passing(x);
  const y = inclineHeight(x);
  const yaw = Math.atan2(dir * (passing(x - 3.03) - passing(x + 3.03)), 6.06);
  return { x, y, z, yaw, u, speed };
}
export function inclineSeat(t: number, leg = 0, seat = 0) {
  const { x, y, z, yaw, u, speed } = inclinePosition(t, leg);
  const vibration = (sin(t * 14.771) * 0.012 + sin(t * 28.37) * 0.004) * speed;
  if (seat === 2) {
    const a = -9.64 - 1.34 * sin(t * 0.278);
    return { x: x + a, y: y + 6.79, z: z + 13.014, yaw: 0.636, pitch: -0.317, fov: 49.733 };
  }
  if (seat === 1 || seat === 3) {
    const d = seat === 1 ? -1 : 1;
    return {
      x: x + d * 3.281 * cos(yaw) + 0.132 * sin(yaw),
      y: y + 2.442 + 1.603 * d + vibration,
      z: z - d * 3.281 * sin(yaw) + 0.132 * cos(yaw),
      yaw: PI * 0.5 * d - yaw,
      pitch: d * (d > 0 ? 0.424 : 0.351),
      fov: 78,
    };
  }
  const pan = clamp((u - 0.164) / 0.811);
  const lateral = 1.327 + 0.252 * pan;
  return {
    x: x + lateral * sin(yaw),
    y: y + 2.57 + vibration,
    z: z + lateral * cos(yaw),
    yaw: PI - 0.668 + 1.916 * pan * pan * (3 - 2 * pan),
    pitch: 0.281 - 0.751 * u - 0.413 * clamp(1 - u / 0.112),
    fov: 73.14,
  };
}
