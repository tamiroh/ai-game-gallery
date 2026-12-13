import { prints } from "./postcards";

export const rosa = { x: 3280, y: 67.657, z: 674 };
export const pictureWidth = 4.254;
export const atelierViews = ["The loggia", ...prints, "Chime Walk", "Rose garden"];
export const chimes = [60, 64, 67, 69, 71, 72, 76, 79];
export const chimeZ = (index: number) => 699.3 + index * 4.283;
const { sin, cos, PI, atan, max } = Math;
export const frames = [
  { x: -8.28, z: -5.77, yaw: 0 },
  { x: -2.76, z: -5.77, yaw: 0 },
  { x: 2.76, z: -5.77, yaw: 0 },
  { x: 8.28, z: -5.77, yaw: 0 },
  { x: 11.518, z: -2.691, yaw: -PI / 2 },
  { x: 11.518, z: 2.749, yaw: -PI / 2 },
  { x: -11.518, z: 2.749, yaw: PI / 2 },
  { x: -11.518, z: -2.691, yaw: PI / 2 },
];
export function galleryView(t: number, seat = 0, aspect = 1.763) {
  const plate = frames[seat - 1];
  if (plate) {
    const d = 3.314 + max(0, 1.573 - aspect) * 3.551;
    const yaw = plate.yaw;
    const x = rosa.x + plate.x + d * sin(yaw),
      z = rosa.z + plate.z + d * cos(yaw);
    const fov = (360 / PI) * atan(max(1.811, 2.802 / aspect) / d);
    return { x, y: rosa.y + 2.626, z, yaw: -yaw, pitch: 0, fov };
  }
  const a = sin(t * 0.23);
  if (seat === 9)
    return {
      x: rosa.x + 1.269 + 0.343 * a,
      y: rosa.y + 2.667,
      z: 695.894,
      yaw: PI + 0.132 + 0.023 * a,
      pitch: 0.143,
      fov: 66,
    };
  if (seat === 10)
    return { x: rosa.x - 0.63 * a, y: 75.98, z: 735.218, yaw: PI + 0.071 * a, pitch: 0.014, fov: 63.449 };
  return { x: rosa.x + 0.489 * a, y: rosa.y + 2.32, z: rosa.z + 6.732, yaw: -0.056 * a, pitch: 0.022, fov: 75 };
}
