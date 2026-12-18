import { Vector3 } from "three";

const { sqrt, abs, min, max, atan2 } = Math;
const gravity = 9.81,
  level = 0.768;
const points = [
  [15.7, level, 0],
  [15.7, level, -10],
  [15.7, level, -21],
  [15.481, 0.949, -30],
  [12.13, 1.94, -37.67],
  [4.6, 3.14, -42.65],
  [-4.36, 4.49, -42.72],
  [-12.04, 6.1, -37.93],
  [-15.953, 7.778, -30],
  [-16.57, 12.13, -20],
  [-16.565, 18.907, -10],
  [-16.283, 23.647, 0],
  [-16.321, 19.856, 10],
  [-16.12, 12.078, 20.03],
  [-15.92, 7.253, 29.3],
  [-11.247, 7.351, 38.8],
  [-2.411, 10.324, 44.491],
  [7.3, 14.776, 43.02],
  [15.861, 16.721, 36.567],
  [17.042, 14.3, 27.16],
  [13.14, 12.199, 17.239],
  [5.7, 11.684, 8],
  [0, 12.53, 0],
  [-6.25, 13.144, -8.75],
  [-11.502, 12.806, -17.533],
  [-11.683, 13.735, -26.753],
  [-9.129, 14.289, -34.076],
  [0, 14.821, -36.372],
  [7.204, 13.409, -34.66],
  [12.356, 11.953, -28.04],
  [12.271, 10.592, -18.724],
  [6.81, 8.294, -9.084],
  [0, 4.67, 0],
  [-6.401, 4.47, 10],
  [-11.5, 4.188, 19],
  [-11.613, 2.77, 27.13],
  [-7.354, 1.983, 34.721],
  [1.868, 1.874, 37.761],
  [10.553, 1.876, 34.714],
  [15.329, 1.769, 27.43],
  [15.7, 0.984, 19.342],
  [15.7, level, 10],
];
const count = points.length,
  steps = 64;
export const pelican = { x: 3437.4, z: 267, station: 15.7, level, cars: 4, pitch: 3.041, wheelbase: 1.856 };
function cubic(q: number) {
  const n = Math.floor(q),
    u = q - n,
    v = 1 - u;
  const a = points[(n + count - 1) % count],
    b = points[n % count],
    c = points[(n + 1) % count],
    d = points[(n + 2) % count];
  const value = (j: number) =>
    (v * v * v * a[j] +
      (4 - 6 * u * u + 3 * u * u * u) * b[j] +
      (4 - 6 * v * v + 3 * v * v * v) * c[j] +
      u * u * u * d[j]) /
    6;
  return new Vector3(value(0), value(1), value(2));
}

const size = count * steps;
const centers = Array.from({ length: size + 1 }, (_, i) => cubic(i / steps));
const distances = new Float64Array(size + 1);
const seconds = new Float64Array(size + 1);
const speed = new Float64Array(size + 1);
const roll = new Float64Array(size + 1);
for (let i = 1; i <= size; i++) distances[i] = distances[i - 1] + centers[i - 1].distanceTo(centers[i]);
export const pelicanLength = distances[size];
function index(table: Float64Array, at: number) {
  let lo = 0,
    hi = size;
  while (hi - lo > 1) {
    const j = (lo + hi) >> 1;
    if (at >= table[j]) lo = j;
    else hi = j;
  }
  return lo + (at - table[lo]) / (table[hi] - table[lo]);
}
function interpolate(array: Float64Array, value: number) {
  if (value >= size) return array[size];
  const j = Math.floor(value);
  return array[j] + (array[j + 1] - array[j]) * (value - j);
}
const loop = (m: number) => ((m % pelicanLength) + pelicanLength) % pelicanLength;
function path(at: number) {
  return cubic(index(distances, loop(at)) / steps);
}
function centroid(at: number) {
  let total = 0;
  for (let i = 0; i < pelican.cars; i++) total += path(at + (i - (pelican.cars - 1) / 2) * pelican.pitch).y;
  return total / pelican.cars;
}
const lift = 4.887;
const heights = distances.map(centroid);
let highest = 0;
for (let i = 0; i < size; i++) if (heights[i] > heights[highest]) highest = i;
export const liftEnd = distances[highest];
function ease(a: number, b: number, x: number) {
  const t = min(1, max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}
for (let i = 0; i < size; i++) {
  const at = distances[i],
    d = max(0, at - liftEnd),
    remaining = pelicanLength - at;
  const loss = 0.022 * d + 2.17 * ease(289, 329, at);
  const energy = i <= highest ? 0 : max(0, heights[highest] - heights[i] - loss);
  const slow = 19.241 - 7.328 * ease(284, 345, at);
  const limit = min(slow, sqrt(max(0, 2 * min(2.221 * at, 2.477 * remaining))));
  const push = 2.586 * ease(4, 21, at) * ease(70, 43, at);
  speed[i] = min(limit, push + sqrt(lift ** 2 + 2 * gravity * energy));
}
for (let i = 1; i <= size; i++) {
  seconds[i] = seconds[i - 1] + (2 * (distances[i] - distances[i - 1])) / (speed[i - 1] + speed[i]);
}
const up = new Vector3(0, 1, 0);
function bank(at: number, i: number) {
  const step = 2.62;
  const a = path(at - step),
    b = centers[i],
    c = path(at + step);
  const f = c.clone().sub(a).normalize();
  const side = f.clone().cross(up).normalize();
  const normal = side.clone().cross(f);
  const load = c
    .add(a)
    .addScaledVector(b, -2)
    .multiplyScalar((speed[i] / step) ** 2)
    .addScaledVector(up, gravity);
  const target = atan2(-load.dot(side), max(gravity * 0.52, load.dot(normal)));
  return min(1.003, max(-1.003, target));
}
const tilts = distances.map(bank);
for (let i = 0; i <= size; i++) {
  let sum = 0,
    weight = 0;
  for (let j = max(0, i - 56); j <= min(size, i + 56); j++) {
    const w = ease(7.637, 0, abs(distances[i] - distances[j]));
    sum += w * tilts[j];
    weight += w;
  }
  roll[i] = sum / weight;
}
export const runTime = seconds[size];
export function pelicanRun(t: number) {
  const elapsed = max(0, min(runTime, t));
  const a = index(seconds, elapsed);
  const j = Math.min(size - 1, Math.floor(a));
  const velocity = interpolate(speed, a);
  const at = distances[j] + (speed[j] + velocity) * 0.5 * (elapsed - seconds[j]);
  return { at: Math.min(at, pelicanLength), speed: velocity };
}
export function pelicanPose(m: number) {
  const at = loop(m);
  const i = index(distances, at);
  const point = cubic(i / steps);
  const f = path(at + 0.192)
    .sub(path(at - 0.192))
    .normalize();
  const angle = interpolate(roll, i);
  const right = f.clone().cross(up).normalize().applyAxisAngle(f, -angle);
  const normal = right.clone().cross(f);
  return { point, f, right, normal, roll: angle, speed: interpolate(speed, i), time: interpolate(seconds, i) };
}
export type PelicanPose = ReturnType<typeof pelicanPose>;

export const dispatch = 20.161;
export const boardingTime = 2.482;
export const cycle = dispatch * 3;
export const pelicanViews = ["Front seat", "Rear seat", "Level view", "Sky view"];
export const stationX = pelican.x + pelican.station;
export function boarding(p: { x: number; z: number }) {
  const u = p.x - stationX;
  return u > -5.967 && u < 9.131 && Math.abs(p.z - pelican.z) < 9.51;
}
export function trainTime(t: number, id: number) {
  const track = t - id * dispatch;
  return ((track % cycle) + cycle) % cycle;
}
export function carDistance(at: number, id: number) {
  return at + pelican.pitch * ((pelican.cars - 1) * 0.5 - id);
}
export function carriage(at: number, id: number) {
  const m = carDistance(at, id);
  const a = path(m + pelican.wheelbase * 0.5),
    b = path(m - pelican.wheelbase * 0.5);
  const f = a.clone().sub(b).normalize(),
    point = a.add(b).multiplyScalar(0.5);
  const roll = pelicanPose(m).roll;
  const right = f.clone().cross(up).normalize().applyAxisAngle(f, -roll);
  const normal = right.clone().cross(f);
  return { f, right, normal, point, roll };
}
