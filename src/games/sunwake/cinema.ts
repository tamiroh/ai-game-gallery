import * as T from "three";
import { channel, speed } from "./coast";
import { gates } from "./course";

const frames = [{ time: 0, x: 0, y: 31 }, ...gates, { time: 99, x: 7, y: 53 }];
const smooth = T.MathUtils.smootherstep;
const lerp = T.MathUtils.lerp;
function position(t: number) {
  const end = frames.findIndex((g) => g.time >= t);
  if (end <= 0) return frames[0];
  const a = frames[end - 1],
    b = frames[end];
  const p = frames[Math.max(0, end - 2)],
    q = frames[Math.min(frames.length - 1, end + 1)];
  const u = (t - a.time) / (b.time - a.time);
  function sample(k: "x" | "y") {
    const m = ((b[k] - p[k]) / (b.time - p.time)) * (b.time - a.time);
    const n = ((q[k] - a[k]) / (q.time - a.time)) * (b.time - a.time);
    return lerp(a[k], b[k], u * u * (3 - 2 * u)) + u * (1 - u) * ((1 - u) * m - u * n);
  }
  return { x: sample("x"), y: sample("y") };
}

export function choreography(t: number) {
  const { x, y } = position(t);
  const ahead = position(t + 0.06),
    behind = position(t - 0.06);
  const vx = (ahead.x - behind.x) / 0.12,
    vy = (ahead.y - behind.y) / 0.12;
  const s = t * speed;
  const heading = Math.atan((channel(s + 20) - channel(s - 20)) / 40 + vx / speed);
  return { x, y, vx, vy, heading };
}

export function dolly(camera: T.PerspectiveCamera, craft: T.Group, t: number, heading: number) {
  const section = Math.floor(t / 8);
  const u = (t % 8) / 8;
  const wide = Math.min(1, camera.aspect);
  const shots = [
    [0.94, 0.15, 13, 23, 0.39, 0.22],
    [-0.91, -0.44, 11, 17, 0.18, 0.37],
    [0.14, -0.15, 25, 19, 0.63, 0.21],
    [0.16, 0.85, 17, 12, 0.26, -0.04],
    [-0.46, 0.31, 18, 24, 0.17, 0.21],
    [1.24, 0.52, 12, 17, 0.25, 0.37],
    [-0.06, 0.09, 26, 20, 0.32, 0.17],
    [-1.06, -0.2, 13, 16, 0.06, 0.28],
    [0.18, -0.18, 24, 21, 0.06, 0.12],
    [0.92, 0.27, 16, 24, 0.27, 0.16],
    [-0.14, -0.5, 23, 14, 0.42, 0.24],
    [-0.38, 0.29, 24, 16, 0.12, 0.26],
    [0.29, 0.94, 16, 12, 0.26, 0.19],
  ];
  const [a, b, r, d, h, j] = shots[section];
  const turn = lerp(a, b, u) * wide;
  const theta = turn - heading * 0.7;
  const range = lerp(r, d, u) * Math.max(1, 0.95 / wide);
  const up = range * lerp(h, j, u);
  camera.position.copy(craft.position).add(new T.Vector3(range * Math.sin(theta), up, range * Math.cos(theta)));
  camera.lookAt(craft.position.x + heading * 1.4, craft.position.y + range * 0.062, craft.position.z - 2);
  camera.rotateZ(-turn * 0.115);
  camera.fov = 52;
}

export function launch(camera: T.PerspectiveCamera, craft: T.Group, t: number) {
  const weight = 1 - smooth(t, 0, 1.18);
  if (weight <= 0) return;
  const offset = new T.Vector3(0.014, 0.28, 0.985).multiplyScalar(13 / Math.min(1, camera.aspect));
  camera.position.lerp(offset.add(craft.position), weight);
  camera.rotation.x = lerp(camera.rotation.x, -0.22, weight);
  camera.rotation.y *= 1 - weight;
  craft.rotation.y = lerp(craft.rotation.y, -0.92, weight);
  craft.rotation.z -= 0.43 * weight;
  camera.fov -= weight * 5;
}
