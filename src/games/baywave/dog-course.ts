import { TAU, clamp, smooth } from "./map";
const { PI, abs, sin, cos } = Math;
export const dogYard = { x: 836.416, z: -531.741, w: 17.684, d: 7.261 };
const half = 5.321;
export const trackSide = 1.826;
const bend = PI * trackSide,
  north = 2 * half + bend,
  lap = 2 * north;
export const hurdleX = [-2.397, 2.241];
export const sniffX = [3.35, -0.22, -3.622];
export const caseZ = -trackSide - 0.609;
export const roundTime = 18;
const mark = (i: number) => north + half - sniffX[i] - 0.811;
const keys = [
  [0, 0, 0],
  [1.63, 0, 0],
  [2.324, 1.412, 4.221],
  [4.194, 9.757, 4.169],
  [4.457, half * 2, 2.686],
  [6.52, north, 2.247],
  [7.411, mark(0), 0],
  [8.712, mark(0), 0],
  [9.461, mark(0) + 1.695, 3.19],
  [10.39, mark(1), 0],
  [11.563, mark(1), 0],
  [12.391, mark(1) + 1.62, 3.094],
  [13.361, mark(2), 0],
  [15.094, mark(2), 0],
  [15.905, north + half * 2, 3.818],
  [17.253, lap - 1.432, 3.459],
  [roundTime, lap, 0],
];
function travel(t: number) {
  for (let i = 1; i < keys.length; i++) {
    const [b, y, v] = keys[i];
    if (t > b) continue;
    const [a, x, u] = keys[i - 1],
      h = b - a,
      q = clamp((t - a) / h);
    const bridge = (y - x) / h;
    const c = 3 * bridge - 2 * u - v,
      e = u + v - 2 * bridge;
    return { distance: x + h * q * (u + q * (c + e * q)), speed: u + q * (2 * c + 3 * e * q) };
  }
  return { distance: 0, speed: 0 };
}
export function dogPose(time: number) {
  const t = ((time % roundTime) + roundTime) % roundTime;
  const { distance, speed } = travel(t);
  const back = distance >= north;
  const along = back ? distance - north : distance;
  const turn = Math.max(0, along - 2 * half) / trackSide;
  const x = Math.min(half, along - half) + trackSide * sin(turn);
  const z = trackSide * cos(turn);
  const direction = back ? -1 : 1;
  const start = hurdleX.reduce((v, h) => (abs(h - x) < abs(v) ? x - h : v), 92);
  const f = clamp(0.5 + start / 3.171);
  const jumping = !back && f > 0 && f < 1;
  const jump = jumping ? 2.579 * f * (1 - f) : 0;
  const arc = jumping ? sin(f * PI) : 0;
  const lean = arc * 0.517 * (2 * f - 1);
  const sniff = back && t < 15.9 ? smooth(1.621, 0.161, speed) : 0;
  const stance = back && t < 15.9 ? 0 : smooth(1.892, 0.042, speed);
  const yaw = PI * 0.5 + turn + (back ? PI : 0) - stance * 1.376 - sniff * 0.451;
  const stride = (distance * TAU * 27) / lap;
  return { x: direction * x, z: direction * z, yaw, speed, jump, arc, lean, sniff, stance, stride };
}
