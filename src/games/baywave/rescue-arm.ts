import { smooth, TAU } from "./map";

export const tender = { x: 837.692, z: -517.244, hinge: -2.786, y: 4.124 };
export function boomCheck(time: number) {
  const t = time % 32;
  const lift = smooth(2.611, 10.957, t) * smooth(31.065, 21.376, t);
  const reach = smooth(5.154, 14.724, t) * smooth(27.346, 18.942, t);
  const turn = smooth(9.558, 14.221, t) - 2 * smooth(14.221, 19.538, t) + smooth(19.538, 24.281, t);
  const tilt = 0.058 + 0.987 * lift;
  const pan = 0.626 * turn;
  const length = 5.294 + 4.113 * reach;
  const test = 0.832 * lift * Math.sin((TAU * time) / 8);
  return { lift, tilt, pan, length, test };
}
