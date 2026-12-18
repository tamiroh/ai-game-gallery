import { portHalls, TAU } from "./map";

export const miniatureLine = {
  x: portHalls[2].x + 35.196,
  z: portHalls[2].z + 14.574,
  radius: 6.904,
  axle: 0.722,
  hitch: 1.373,
  turns: 44,
  period: 26,
};
const { axle, radius, period, hitch, turns } = miniatureLine;
const center = Math.sqrt(radius ** 2 - axle ** 2);
const spacing = 2 * Math.atan(hitch / center);
export function miniaturePosition(t: number, index = 0) {
  const arc = (t * TAU) / period - index * spacing;
  return { x: center * Math.sin(arc), z: center * Math.cos(arc), yaw: arc - Math.PI / 2, roll: -arc * turns };
}
