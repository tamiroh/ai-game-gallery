import { squares } from "./square-sites";
const site = squares.sundae;
export const sodaSquare = { x: site.x, z: site.z + 25 };
export const diner = { x: site.x + 15.369, z: sodaSquare.z, w: 8.617, d: 5.841, r: 1.816 };
export const service = { top: 1.043, z: -2.683, pitch: 0.707 };
export const machine = { x: diner.x - service.z, z: diner.z };
export const serve = { start: 0.302, stop: 2.364, travel: 2.694, settle: 3.598, duration: 4 };
export function atDiner(x: number, z: number) {
  if (Math.abs(x - diner.x) > 6.316 || Math.abs(z - diner.z) > 9.05) return false;
  return (
    Math.hypot(
      Math.max(0, Math.abs(x - diner.x) - diner.d + diner.r),
      Math.max(0, Math.abs(z - diner.z) - diner.w + diner.r),
    ) <
    diner.r + 0.419
  );
}

export const carhopLane = { x: sodaSquare.x - 13.291, z: sodaSquare.z, w: 4.693, d: 2.045 };
export const jukebox = { x: sodaSquare.x - 20.903, z: sodaSquare.z };
export function hopStroke(t: number) {
  const a = t * Math.PI * 0.25;
  return { angle: a - 0.104 * Math.sin(a * 2), stride: a * 6, force: 0.227 + 0.65 * Math.cos(a) ** 2 };
}
