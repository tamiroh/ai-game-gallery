import type { PerspectiveCamera } from "three";
import { clamp, mix, smooth, type Point, TAU } from "./map";

const { PI, sin, cos, abs, atan2, atan, hypot, min, max } = Math;
export const petFountain = { x: 2903.334, z: 383.811 };
export const discPark = { x: 2893.472, z: 416.36 };
export const fetchViews = ["Along the touchline", "Run with Mugi", "The flying disc", "From the stands"];
export const cast = 2.336,
  grab = 4.46,
  drop = 13.017;
export const trainer = { x: -13.512, z: 0.136 };
export const calls = [0.371, 0.711, 14.733];
const start = -12.102,
  bend = 15.32,
  radius = 3.535,
  side = 0.374,
  fast = 7.18,
  slow = 5.046,
  off = 0.827,
  accel = 0.625,
  brake = 0.982;
const turn = off + accel * 0.5 + (bend - start) / fast;
const round = (2 * PI * radius) / (fast + slow);
const stop = turn + round + (bend - start) / slow + brake * 0.5;
export function byFetch(p: Point) {
  return abs(p.x - discPark.x) < 19.757 && p.z > discPark.z + 9.048 && p.z < discPark.z + 20.606;
}
export function runAt(clock: number) {
  const t = clock % 16;
  const up = clamp((t - off) / accel),
    u = clamp((t - off) / (turn - off)),
    v = clamp((t - turn) / round),
    w = clamp((t - turn - round) / (stop - turn - round));
  const down = clamp((stop - t) / brake);
  const spin = ((fast * v + (slow - fast) * 0.5 * v * v) * round) / radius;
  const outward = fast * (accel * 0.5 * up * up + max(0, min(turn, t) - off - accel));
  const returning = slow * (brake * 0.5 * down * down + max(0, stop - max(t, turn + round) - brake));
  const approach = t < turn,
    returningDisc = t >= turn + round;
  const x = approach ? start + outward : returningDisc ? start + returning : bend + radius * sin(spin);
  const z = side + radius * (approach ? smooth(0, 1, u) : returningDisc ? smooth(0, 1, w) - 1 : cos(spin));
  const yaw = approach
    ? PI / 2 - atan((6 * radius * u * (1 - u)) / (bend - start))
    : returningDisc
      ? -PI / 2 + atan((6 * radius * w * (1 - w)) / (bend - start)) + PI * smooth(13.824, 15.684, t)
      : PI / 2 + spin;
  const meters = outward + spin * radius + (bend - start - returning);
  const speed = approach ? up * fast : returningDisc ? down * slow : mix(fast, slow, v);
  const phase = TAU * (meters / 2.293 + 0.119);
  const running = smooth(0.14, 4.353, speed);
  const air = clamp(0.5 + (t - grab) / 0.876);
  const height = 3.686 * air * (1 - air);
  const jump = sin(PI * smooth(0, 1, air));
  const carrying = smooth(grab - 0.05, grab + 0.08, t) * smooth(drop + 0.043, drop, t);
  const give = smooth(stop - 0.711, stop, t) * smooth(drop + 0.619, drop, t);
  const wait = 1 - smooth(0, 2.924, speed);
  const bark = calls.reduce((m, q) => max(m, sin(PI * clamp((t - q + 0.037) / 0.233))), 0);
  const bob =
    running * (0.056 * sin(phase) - 0.014) * (1 - jump) +
    0.012 * wait * sin(4 * PI * t) -
    0.059 * sin(PI * clamp((t - grab - 0.438) / 0.254));
  const pitch = -0.546 * sin(air * TAU) * sin(air * PI) + 0.044 * running * sin(phase - 0.513);
  const headPitch =
    -0.113 -
    0.359 * give -
    0.131 * wait -
    0.266 * smooth(2.233, 3.13, t) * smooth(grab, 4.023, t) -
    0.231 * bark +
    0.047 * running * sin(phase + 0.78) * (1 - jump);
  const headYaw = wait * (0.29 * sin(PI * t) - 0.23) * (1 - give) * (t < turn ? 1 : smooth(14.984, 15.772, t));
  const y = 0.042 + height + bob;
  const headY = y + 0.829 - 0.053 * sin(pitch) + 0.012 * bark;
  const forward = 0.419 + 0.068 * running;
  const face = { x: x + forward * sin(yaw), y: headY, z: z + forward * cos(yaw) };
  const length = 0.391 * cos(headPitch) - 0.103 * sin(headPitch);
  const mouth = {
    x: face.x + length * sin(yaw + headYaw),
    y: headY - 0.103 * cos(headPitch) - 0.391 * sin(headPitch),
    z: face.z + length * cos(yaw + headYaw),
  };
  return {
    t,
    x,
    z,
    yaw,
    y,
    pitch,
    bob,
    running,
    height,
    jump,
    phase,
    headPitch,
    headYaw,
    face,
    mouth,
    give,
    bark,
    carrying,
  };
}

const release = { x: trainer.x + 0.712, y: 1.301, z: side + 0.066 };
const caught = runAt(grab).mouth,
  handBack = runAt(drop).mouth;
export function flight(q: ReturnType<typeof runAt>) {
  const { t } = q;
  if (t >= grab && t < drop) return q.mouth;
  const a = clamp((t - cast) / (grab - cast));
  if (t >= cast && t < grab) {
    const s = a + 0.127 * a * (1 - a);
    return {
      x: mix(release.x, caught.x, s),
      y: mix(release.y, caught.y, a) + 5.513 * a * (1 - a),
      z: mix(release.z, caught.z, s) + 0.437 * sin(PI * s),
    };
  }
  const b = smooth(drop, 13.797, t);
  const coil = smooth(1.143, 2.036, t) * smooth(cast, 2.009, t);
  const fling = smooth(2.076, cast, t);
  const x = trainer.x + 0.489 - 0.651 * coil,
    y = 1.136 + 0.038 * sin(t * PI) - 0.237 * coil,
    z = side + 0.248 + 0.134 * coil;
  const to = (rest: number, reach: number, back: number) => (t < cast ? mix(rest, reach, fling) : mix(back, rest, b));
  return { x: to(x, release.x, handBack.x), y: to(y, release.y, handBack.y), z: to(z, release.z, handBack.z) };
}

export function fetchView(camera: PerspectiveCamera, t: number, id: number, orbit: number, bias: number, zoom: number) {
  const q = runAt(t);
  const disc = flight(q);
  const tall = clamp((1.52 - camera.aspect) * 1.02);
  let x = q.x * 0.669,
    z = 8.61,
    y = 1.183;
  let targetX = q.x,
    targetY = 0.805 + q.height * 0.757,
    targetZ = q.z;
  let fov = max(26, (360 * atan(0.225 / camera.aspect)) / PI);
  if (id === 1) {
    x = q.x + 1.557 * sin(q.yaw);
    z = q.z + 2.324;
    y = 0.821 + q.height * 0.85;
    targetX = q.x + 0.214 * sin(q.yaw);
    targetY = 0.692 + q.height * 0.971;
    fov = max(36, (360 * atan(0.386 / camera.aspect)) / PI);
  } else if (id === 2) {
    x = disc.x - 1.269;
    z = disc.z + 1.793;
    y = disc.y + 0.601;
    targetX = disc.x;
    targetY = disc.y - 0.073;
    targetZ = disc.z;
    fov = max(34, (360 * atan(0.354 / camera.aspect)) / PI);
  } else if (id === 3) {
    x = 0;
    z = 8.831;
    y = 14.827 + 21.518 * tall;
    targetX = 2.249;
    targetZ = 0;
    targetY = 0.46;
    fov = max(57, (360 * atan(1.519 / camera.aspect / (1 + 1.028 * tall))) / PI);
  }
  const yaw = atan2(targetX - x, z - targetZ) + orbit;
  const pitch = atan2(targetY - y, hypot(targetX - x, z - targetZ)) + bias;
  camera.position.set(x + discPark.x, y, z + discPark.z);
  camera.rotation.set(pitch, -yaw, 0, "YXZ");
  camera.fov = (360 * atan(Math.tan((fov * PI) / 360) / zoom)) / PI;
  return yaw;
}
