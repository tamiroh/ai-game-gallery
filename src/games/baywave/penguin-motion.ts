import * as T from "three";
import { TAU, clamp, mix, rookery, smooth, wrap, type Point } from "./map";
import { type Pose } from "./penguin";

const { sin, cos, PI } = Math;
const start = 2.951,
  under = 3.74,
  finish = 12.23;
const stand = rookery.ledge + 0.532;
const loop = new T.CatmullRomCurve3(
  [
    [-1.674, -2.714],
    [0.81, -2.741],
    [5.3, -3.148],
    [10.719, -3.488],
    [12.767, -1.812],
    [12.731, 1.274],
    [10.487, 3.592],
    [4.881, 3.731],
    [0.617, 3.025],
    [-2.59, 2.714],
  ].map(([x, z]) => new T.Vector3(x, 0, z)),
);
const point = new T.Vector3(),
  direction = new T.Vector3();
const flight = (a: number, b: number, t: number, length: number) => mix(a, b, t / length) + 4.905 * t * (length - t);
const pace = (q: Pose, t: number, motion: number) => {
  const a = TAU * t * 1.597;
  q.stride = sin(a) * motion;
  q.kick = -cos(a) * motion;
  q.roll = 0.123 * q.stride;
  q.y += (0.028 * sin(a) ** 2 - 0.014) * motion;
  q.wing = 0.29 + motion * (0.318 + 0.156 * cos(2 * a));
};
function standing(x: number, z: number, yaw: number, base: number, size: number, t: number): Pose {
  const blink = Math.abs(((t + 0.592) % 4) - 1.853);
  return {
    x,
    y: base + 0.532 * size,
    z,
    yaw,
    pitch: 0,
    roll: 0,
    turn: 0,
    nod: 0,
    look: 0,
    wing: 0.291,
    swing: 0,
    blink: 0.043 + 0.957 * smooth(0.021, 0.103, blink),
    gape: 0,
    stride: 0,
    kick: 0,
    size,
  };
}
function paddling(q: Pose, t: number) {
  const beat = (t * TAU) / rookery.period;
  q.pitch = 1.237 + 0.076 * sin(15 * beat);
  q.nod = -1.221 + 0.173 * sin(7 * beat);
  q.roll = 0.141 * sin(16 * beat);
  q.turn = 0.286 * sin(9 * beat);
  q.wing = 1.28 + 0.387 * sin(32 * beat);
  q.swing = 0.211 + 0.578 * cos(32 * beat);
  q.kick = 0.783 * sin(46 * beat);
  q.y = 0.049 + 0.026 * cos(30 * beat);
}
export function dive(t: number): Pose {
  const q = standing(-6.813, -2.714, PI / 2, rookery.ledge, 1, t);
  if (t < start) {
    const walk = smooth(0.157, 2.638, t);
    q.x = mix(-6.813, -4.763, walk);
    pace(q, t, smooth(0, 0.637, t) * smooth(2.638, 2.211, t));
    q.nod = 0.441 * sin(walk * PI) + 0.372 * smooth(1.821, 2.639, t);
    q.pitch = 0.316 * smooth(2.381, start, t);
    q.y -= 0.097 * sin(PI * smooth(2.502, start, t));
    q.wing += 0.852 * smooth(2.649, start, t);
  } else if (t < under) {
    const elapsed = t - start,
      length = under - start,
      u = elapsed / length;
    q.x = mix(-4.763, -1.674, u);
    q.y = flight(stand, -0.356, elapsed, length);
    q.pitch = 0.316 + 1.971 * smooth(0, 0.863, u);
    q.nod = 0.372 - 0.693 * smooth(0, 0.624, u);
    q.wing = 1.142 + 0.528 * sin(PI * u * 1.394);
    q.kick = -0.568 * sin(PI * u);
  } else if (t < rookery.leave) {
    const u = (t - under) / (rookery.leave - under);
    loop.getPointAt(u, point);
    loop.getTangentAt(u, direction);
    q.x = point.x;
    q.z = point.z;
    const heading = Math.atan2(direction.x, direction.z);
    const facing = u < 0.5 ? PI / 2 : -PI / 2;
    q.yaw = facing + wrap(heading - facing) * smooth(0, 0.039, Math.min(u, 1 - u));
    paddling(q, t);
    const surface = smooth(under + 0.612, under + 1.471, t);
    const lift = smooth(rookery.leave - 0.415, rookery.leave, t);
    q.y = mix(-0.356 - 0.58 * sin(PI * smooth(under, under + 1.366, t)), q.y, surface);
    q.pitch = mix(2.287, q.pitch, smooth(under, under + 0.737, t));
    q.pitch -= 0.482 * sin(PI * surface);
    q.pitch = mix(q.pitch, 0.716, lift);
    q.y = mix(q.y, 0.064, lift);
    q.nod = mix(-0.321, q.nod, surface);
    q.wing = mix(1.142 + 0.528 * sin(PI * 1.394), q.wing, smooth(under, under + 0.542, t));
    q.roll *= surface * (1 - lift);
    q.turn *= surface * (1 - lift);
    q.nod = mix(q.nod, -0.564, lift);
    q.wing = mix(q.wing, 1.304, lift);
    q.swing *= surface * (1 - lift);
    q.kick *= surface * (1 - lift);
  } else if (t < finish) {
    const elapsed = t - rookery.leave,
      length = finish - rookery.leave,
      u = elapsed / length;
    q.x = mix(-2.59, -5.561, u);
    q.z = 2.714;
    q.y = flight(0.064, stand, elapsed, length);
    q.yaw = -PI * 0.5;
    q.pitch = 0.716 * (1 - smooth(0.147, 0.943, u));
    q.nod = -0.564 * (1 - u);
    q.wing = 1.304 - 0.849 * u + 0.316 * sin(u * PI * 4);
    q.kick = 0.377 * sin(u * PI);
  } else {
    const a = (t - finish) / (rookery.period - finish);
    const u = smooth(0, 1, a);
    q.x = mix(-5.561, -6.813, u) - 1.267 * sin(PI * u);
    q.z = 2.714 * cos(PI * u);
    q.yaw = Math.atan2(-1.252 - 1.267 * PI * cos(PI * u), -2.714 * PI * sin(PI * u));
    q.y -= 0.082 * sin(PI * clamp(a * 14));
    pace(q, t, smooth(0.008, 0.214, a) * smooth(1, 0.811, a));
    q.wing += 0.165 * smooth(0.227, 0, a);
  }
  return q;
}
export function swim(t: number) {
  const a = (TAU * t) / 8;
  const q = standing(5.1 + 4.861 * sin(a), 1.214 * cos(a), Math.atan2(4.861 * cos(a), -1.214 * sin(a)), 0, 0.929, t);
  paddling(q, t);
  q.turn *= 0.357;
  return q;
}
export const nursery = [
  [-11.097, 3.517, -0.263, 1.091],
  [-8.694, 3.812, 0.13, 1.027],
  [-12.177, -3.336, PI - 0.31, 1.074],
  [-10.138, -3.776, PI + 0.228, 1.057],
  [-12.197, 0.495, -1.233, 1.24],
  [-10.127, 3.847, -0.596, 0.637],
  [-9.544, 3.16, 0.921, 0.691],
  [-11.016, -4.039, 2.396, 0.587],
];
export const chicksFrom = 5;
export function resting(i: number, t: number, visitor: Point, phase: number) {
  const [x, z, yaw, size] = nursery[i],
    chick = i >= chicksFrom;
  const offset = phase + 3.61 * i;
  const q = standing(x, z, yaw, i === 4 ? 2.618 : rookery.ledge, size, t + offset);
  const a = (TAU * t) / rookery.period;
  const dx = visitor.x - x,
    dz = visitor.z - z;
  const interest = smooth(7.866, 2.144, Math.hypot(dx, dz));
  const swivel = clamp(wrap(Math.atan2(dx, dz) - yaw), -1.084, 1.084);
  const idle = sin(a * (chick ? 9 : 5) + offset) + 0.636 * cos(a * 3 + offset);
  let call = 0;
  for (const [j, [at, len]] of rookery.calls.entries()) {
    if (i !== [0, 2, 1, 4, 0][j]) continue;
    const u = (t - at) / len;
    call = smooth(-0.13, 0.16, u) * smooth(1.171, 0.81, u);
  }
  const bow = smooth(0.896, 1, sin(2 * a + offset));
  q.turn = mix(0.517 * idle, swivel, interest * 0.916) * (1 - 0.78 * call);
  q.nod = 0.148 * sin(a * 11 + offset) + 0.63 * bow - 0.796 * call - 0.202 * interest;
  q.look = 0.114 * sin(a * 8 + offset) + 0.211 * interest * cos(3 * a + offset);
  q.pitch = 0.184 * bow - 0.121 * call + 0.016 * sin(a * 7 + offset);
  q.gape = call * (0.453 + 0.192 * cos(114 * t));
  q.wing += 0.074 * cos(18 * a + offset) + (0.298 + 0.318 * sin(49 * a + offset)) * (chick ? interest : call);
  q.roll = 0.041 * idle;
  return q;
}
