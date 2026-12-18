import { TAU, smooth } from "./map";
const { sin, cos, exp } = Math;
export const lionGate = { x: -96, z: 1374.013, level: 9.487, front: 1.574 };
export const claps = [
  [0.75, 0.66],
  [1.5, 0.954],
  [3, 0.761],
  [3.5, 0.917],
  [4, 0.553],
  [5.75, 0.81],
  [6.5, 0.721],
  [7.5, 1],
  [9, 0.555],
  [9.5, 0.77],
  [10, 0.88],
  [11.75, 0.952],
  [13, 0.69],
  [13.5, 0.734],
  [14, 0.828],
  [14.75, 1],
];
export function lionDance(time: number) {
  const t = time % 16;
  const a = (t * TAU) / 8;
  let open = 0.206 + 0.286 * (0.5 + 0.5 * sin(3 * a));
  let nod = 0,
    tilt = 0;
  for (const [at, strength] of claps) {
    const u = t - at;
    if (u < -0.48 || u > 0.68) continue;
    const lift = smooth(-0.47, -0.148, u);
    open = open * (1 - lift * smooth(0.317, 0, u)) + strength * lift * smooth(0, -0.128, u);
    nod += strength * (0.203 * exp(-221 * u * u) - 0.089 * exp(-41 * (u + 0.233) ** 2));
    if (u >= 0) tilt += sin(24 * u) * exp(-8.5 * u) * 0.092;
  }
  return {
    jaw: 0.466 * open,
    roll: 0.092 * cos(2 * a) + tilt,
    turn: 0.29 * sin(a) + 0.122 * sin(2.5 * a),
    bow: 0.102 + 0.042 * sin(4 * a) + nod,
  };
}
