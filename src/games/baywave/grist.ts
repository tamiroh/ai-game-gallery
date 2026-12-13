export const flourMill = { x: 3164, z: 569, y: 49.867 };

const { PI, sin, cos } = Math;
export const rotorSpeed = (j: number) => (PI / 8) * [1, 1.28, 0.973, 0.814, 1.389][j];
export const millViews = ["Mill floor", "Gears", "Stone mill", "Balcony", "The sails", "Windmill Ridge"];
export function millSeat(t: number, seat = 0) {
  const a = sin(t * 0.197),
    m = flourMill;
  const view = (x: number, y: number, z: number, yaw: number, pitch: number, fov: number) => ({
    x: m.x + x,
    y: m.y + y,
    z: m.z + z,
    yaw,
    pitch,
    fov,
  });
  if (seat === 1)
    return view(-1.46 + 0.526 * a, 14.186 + 0.09 * a, -3.417 + 0.161 * a, 2.819 + 0.116 * a, 0.441 - 0.042 * a, 61.117);
  if (seat === 2) return view(3.194 + 0.098 * a, 2.876, 2.94, -0.267 - 0.033 * a, -0.361 + 0.077 * a, 62.1);
  if (seat === 3) return view(-6.179, 12.531, 1.462, -1.492 + 0.228 * sin(t * 0.15), -0.101, 56.103);
  if (seat === 4) return view(9.472 + 1.305 * a, 11.811 + 0.4 * a, 34.378 + 0.514 * a, -0.313 - 0.056 * a, 0.164, 70.7);
  if (seat === 5) {
    const r = 112.531;
    const angle = t * 0.027 - 0.567;
    return view(r * sin(angle), 63.831 + 6.614 * a, r * cos(angle), -angle, -0.449, 62.117);
  }
  return view(0.393 + 0.541 * a, 1.985 + 0.132 * a, 4.815, 0.144 - 0.092 * a, 0.154 + 0.041 * a, 67.173);
}
