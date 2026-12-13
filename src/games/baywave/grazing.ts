import type { Control } from "./simulation";

export const pasture = { x: 3086, y: 43.173, z: 771 };
export const farmViews = ["Feeding rail", "Meet the flock", "Lamb cam", "Vine terraces", "Over the hill"];

const { sin, cos, PI, min, max, atan2, hypot } = Math;
const clamp = (n: number) => min(1, max(0, n));
const smooth = (t: number) => clamp(t) * clamp(t) * (3 - 2 * clamp(t));
const sheepLayout = [
  [0, 1, 0.924, 3.513],
  [-1.846, 1, 0.839, 5.221],
  [1.927, 1, 1.031, 6.997],
  [-4.71, 1, 1.116, 8.979],
  [4.624, 1, 0.818, 8.189],
  [-7.539, 1, 0.939, 9.319],
  [7.452, 1, 1.059, 10.047],
  [-8.213, 2, 0.889, 17.837],
  [-5.737, 2, 0.796, 20.693],
  [-2.963, 2, 1.097, 17.316],
  [0.417, 2, 0.889, 16.13],
  [3.171, 2, 0.82, 18.529],
  [5.816, 2, 0.743, 19.883],
  [8.436, 2, 0.993, 16.472],
];
export const flockSize = sheepLayout.length;

export function sheepPose(i: number, t: number, age: number, call: number) {
  const [line, band, size, far] = sheepLayout[i];
  const seed = 9.371 * i;
  const first = band === 1;
  const offset = sin(0.136 * t + seed);
  const x = line + 0.227 * offset;
  const z = far + (i === 0 ? 0.563 : 0.947) * sin(t * 0.106 + seed);
  const near = first ? 0.519 + size * 0.843 : far - 2.11;
  const delay = first ? 0.28 + i * 0.184 : 2.367 + (i % 5) * 0.384;
  const a = age - delay;
  const dt = 0.793 + (far - near) / 3.41;
  const depart = 7.618 + i * 0.119;
  const arrival = smooth(a / dt);
  const departure = smooth((age - depart) / (dt + 0.64));
  const turn = smooth((age - depart + 0.934) / 1.072) * (1 - smooth((age - depart - dt - 0.51) / 1.137));
  const coming = arrival - departure;
  const settled = smooth((a - dt + 0.19) / 0.41) * (1 - smooth((age - depart + 1.236) / 0.62));
  const bearing = 0.181 * sin(t * 0.213 + i);
  const look = -Math.sign(line) * 0.111;
  const yaw = PI + bearing * (1 - coming) + look * coming + turn * PI;
  const velocity = (n: number, d: number) => (6 * clamp(n) * (1 - clamp(n)) * (z - near)) / d;
  const speed = velocity(a / dt, dt) + velocity((age - depart) / (dt + 0.64), dt + 0.64);
  const motion = smooth(speed * 1.086);
  const cycle = (0.24 * t + (((z - near) * (arrival + departure)) / size) * 1.184) * PI * 2 + seed;
  const responding = smooth((call - 0.069 * i) / 0.268) * (1 - smooth((call - 1.248 - 0.084 * i) / 0.863));
  const rest =
    smooth(sin(0.744 * t + i * 1.817) * 2 + 0.317) * (1 - smooth(a / 0.274) * (1 - smooth(age - depart - dt - 0.577)));
  const chewing = (first ? settled : 0) * (1 - responding);
  const low = rest * (1 - responding) * (i === 0 ? 0.413 : 1);
  const attentive = responding * (1 - motion);
  return {
    x: x + (line - x) * coming,
    z: z + (near - z) * coming,
    yaw,
    size,
    cycle,
    motion,
    chewing,
    low,
    attentive,
    turn,
    jaw: chewing * (0.5 + 0.5 * sin(t * 17.141 + seed)) + low * (0.5 + 0.5 * sin(13.724 * t + seed)),
    glance: (0.351 * sin(0.79 * t + seed) + 0.073 * cos(1.928 * t)) * (1 - coming) * (1 - motion) - bearing * attentive,
    blink: clamp((0.024 - Math.abs(sin(t * (0.891 + 0.093 * cos(seed)) + seed + 0.65))) * 63),
  };
}

export function pastureSeat(t: number, seat = 0, age = 19, call = 19) {
  const a = sin(0.169 * t);
  function look(x: number, y: number, z: number, u: number, v: number, w: number, fov: number) {
    return {
      x: pasture.x + x,
      y: pasture.y + y,
      z: pasture.z + z,
      yaw: atan2(u - x, z - w),
      pitch: atan2(v - y, hypot(w - z, u - x)),
      fov,
    };
  }
  if (seat === 1) return look(-9.854 + 0.38 * a, 1.092, 0.118, -2.674, 0.487, 2.589, 58.4);
  if (seat === 2) {
    const p = sheepPose(0, t, age, call);
    const heading = p.yaw + 0.343 + 0.094 * a;
    const x = p.x + 0.64 * sin(p.yaw),
      z = p.z + 0.64 * cos(p.yaw);
    const down = 0.232 * p.chewing + 0.572 * p.low;
    return look(
      x + 1.231 * sin(heading),
      0.933 - 0.38 * down,
      z + 1.231 * cos(heading),
      x,
      0.741 - down + 0.087 * p.attentive,
      z,
      48.6,
    );
  }
  if (seat === 3) return look(-7.31 + a * 3.722, 10.911, 12.373, 27.133, 8.114, -31.274, 64.374);
  if (seat === 4) {
    const h = 0.037 * t - 0.453;
    return look(70.196 * sin(h), 54.611 + 3.264 * a, 70.196 * cos(h), 6, 8, -9.217, 66.53);
  }
  const center = sheepPose(0, t, age, call);
  const near = smooth((3.41 - center.z) / 1.95);
  return look(0.251 * a, 1.21, -1.376, 0.03, 0.733 - 0.136 * center.chewing, 1.973 - 1.313 * near, 57.71);
}

export class Flock {
  age = 19;
  call = 19;
  clock = 0;
  private held = false;
  get ready() {
    return this.age >= 14.419;
  }
  seat(id: number) {
    return pastureSeat(this.clock, id, this.age, this.call);
  }
  step(t: number, dt: number, input: Control, visiting: boolean) {
    this.clock = t;
    this.age += dt;
    this.call += dt;
    const press = visiting && (input.tapped || (input.brake && !this.held));
    this.held = visiting && input.brake;
    if (!press || this.call < 0.79) return;
    this.call = 0;
    if (!this.ready) return "whistle";
    this.age = 0;
    return "feed";
  }
}
