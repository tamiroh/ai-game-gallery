import type { Airspace } from "./airspace";
import { takeoff } from "./sunrise";
import type { Control } from "./simulation";

const { sin, cos, PI, exp, max, min, hypot, abs, atan2 } = Math;
const clamp = (v: number, a = 0, b = 1) => max(a, min(b, v));
const ease = (a: number, b: number, t: number) => {
  const v = clamp((t - a) / (b - a));
  return v * v * (3 - 2 * v);
};
const follow = (n: number, goal: number, rate: number, t: number) => n + (goal - n) * (1 - exp(-rate * t));
export const windsock = { x: takeoff.x + 6.72, z: takeoff.z };
export const soarViews = ["Chase", "Pilot", "Panorama"];
export const gateRadius = 36;
export const liftRoute = [
  [2856, -775],
  [2514, -818],
  [2221, -956],
  [1893, -976],
  [1586, -854],
  [1517, -543],
  [1676, -291],
  [1932, -149],
  [2143, 121],
  [2186, 476],
  [2292, 778],
  [2061, 1024],
  [1681, 1146],
  [1232, 1124],
  [801, 1024],
  [361, 839],
  [150, 526],
  [226, 176],
  [15, -52],
  [-313, -191],
  [-621, -26],
  [-802, 338],
  [-759, 593],
].map(([x, z], i) => ({ x, z, scale: 1 + 0.156 * sin(3.34 * i) }));
export const routeLength = liftRoute.reduce((sum, p, i) => {
  const last = i ? liftRoute[i - 1] : windsock;
  return sum + hypot(p.x - last.x, p.z - last.z);
}, 0);
export class Glider {
  x = takeoff.x - 10.137;
  z = takeoff.z;
  y = takeoff.y + 1.176;
  yaw = -PI * 0.5;
  bank = 0;
  pitch = 0.147;
  climb = 0;
  speed = 6.737;
  clock = 0;
  travel = 0;
  lift = 0;
  lastGate = -9;
  thermal = 0;
  turn = 0;
  slide = 0;
  boundary = false;
  guided = false;
  assisted = false;
  next = 0;
  completed = 0;
  best = 0;
  personal = false;
  private side = 0;
  private fore = 0;
  private rate = 0;
  private shoulder = 0;
  private slip = 0;
  get target() {
    return liftRoute[this.next];
  }
  get path() {
    return [{ x: this.x, z: this.z }, ...liftRoute.slice(this.next)];
  }
  get angle() {
    const p = this.target;
    return p ? atan2(p.x - this.x, this.z - p.z) : this.yaw;
  }
  get distance() {
    const p = this.target;
    return p ? hypot(p.x - this.x, p.z - this.z) : 0;
  }
  private toward(goal: number) {
    const delta = goal - this.yaw;
    return atan2(sin(delta), cos(delta));
  }
  guide() {
    if (!this.target) return;
    this.assisted = true;
    this.guided = !this.guided;
  }
  tick(field: Airspace, control: Control, dt: number) {
    const count = max(1, Math.ceil(dt * 56));
    for (let i = 0; i < count; i++) this.advance(field, control, dt / count);
  }
  private advance(field: Airspace, { steer, throttle, fast, brake }: Control, dt: number) {
    const t = (this.clock += dt);
    const launch = ease(0.667, 2.432, t);
    if (abs(steer) > 0.137) this.guided = false;
    if (this.guided && this.target) {
      const windCorrection = asinLimited((this.side * cos(this.yaw) + this.fore * sin(this.yaw)) / max(5, this.speed));
      const delta = this.toward(this.angle - windCorrection);
      steer = clamp(2.37 * delta - 0.584 * this.turn, -1, 1);
      if (abs(delta) > 0.581 && this.distance < 93) brake = true;
    }
    const ex = this.x + sin(this.yaw) * this.speed * 2.8,
      ez = this.z - cos(this.yaw) * this.speed * 2.8;
    const edge = min(ex + 1081, 3544 - ex, ez + 1746, 2274 - ez);
    if (!this.boundary && edge < 61) this.boundary = true;
    if (this.boundary) {
      const returnTo = atan2(1187 - this.x, this.z - 172);
      const delta = this.toward(returnTo);
      steer = clamp(delta * 3.211, -1, 1);
      if (edge > 89 || (edge > 57 && abs(delta) < 0.057)) this.boundary = false;
      if (edge < 28) brake = true;
    }
    const desired = brake ? 8.133 : fast ? 31.22 : 17.262 + throttle * 6.428;
    this.speed = follow(
      this.speed,
      desired + (this.climb < 0 ? min(1.97, -this.climb * 0.348) : 0),
      brake ? 2.25 : 1.23,
      dt,
    );
    this.turn = follow(this.turn, steer * launch, 3.993, dt);
    const turbulence = 0.016 * sin(2.318 * t) + 0.009 * sin(4.827 * t) + 0.024 * sin(t * 0.933);
    const roll = this.turn * 0.849 + turbulence + 0.043 * sin(t * 3.46) * this.thermal;
    this.rate += ((roll - this.bank) * 25.62 - this.rate * 7.48) * dt;
    this.bank += this.rate * dt;
    const yawRate = (1.738 - 0.84 * ease(10, 33, this.speed)) * this.turn * 0.619 + this.bank * 0.263;
    this.yaw += yawRate * dt;
    const dx = sin(this.yaw),
      dz = -cos(this.yaw);
    this.side = launch * (0.85 * sin(t * 0.632) + 0.44 * sin(this.z * 0.013));
    this.fore = launch * (1.36 * sin(t * 0.35) + 0.661 * cos(this.x * 0.018));
    const u = this.speed * dx + this.side,
      v = this.speed * dz + this.fore;
    this.x = clamp(this.x + u * dt, -1081, 3544);
    this.z = clamp(this.z + v * dt, -1746, 2274);
    this.travel += hypot(u, v) * dt;
    let thermal = 0;
    for (const a of liftRoute) {
      if (abs(a.x - this.x) > 86 || abs(a.z - this.z) > 86) continue;
      const f = hypot(a.x - this.x, a.z - this.z) / (65.42 * a.scale);
      thermal = max(thermal, ease(1, 0.22, f));
    }
    const altitude = this.y;
    const floor = field.floor(this.x, this.z);
    const rise = max(
      floor,
      field.floor(this.x + u * 1.493, this.z + v * 1.493),
      field.floor(this.x + u * 2.611, this.z + v * 2.611) - 8,
    );
    const proximity = ease(57, 8, this.y - floor);
    const convection = ease(303, 211, altitude);
    this.thermal = follow(this.thermal, thermal, 2.796, dt);
    const updraft = this.thermal * (11.74 + 1.168 * sin(t * 3.41)) * convection;
    const sink = 1.562 + 0.00591 * (this.speed - 15.697) ** 2 + 0.571 * this.turn ** 2 + (brake ? 2.617 : 0);
    const lift =
      updraft + (2.196 + 1.1 * sin(0.636 * t)) * proximity + 0.612 * sin(1.644 * t) + 0.376 * cos(this.z * 0.036);
    this.lift = follow(this.lift, lift, 3.614, dt);
    const fly = clamp((rise + 4 - this.y) * 0.96, -13, 21);
    const skyflow = max(fly, this.lift - sink);
    const target = 2.384 * (1 - ease(0.1, 0.891, t)) + skyflow * ease(1.64, 4.674, t);
    this.climb = follow(this.climb, target, 2.311, dt);
    this.y = min(
      391,
      max(altitude + dt * this.climb, Math.min(takeoff.y + 1.176, floor), floor - 11 - (1 - ease(1.2, 6.6, t)) * 24),
    );
    this.slide = follow(this.slide, clamp(this.rate * 0.71, -0.8, 0.8), 2.272, dt);
    const pitch = atan2(this.climb, this.speed) * 0.346 + (17 - this.speed) * 0.0086 + sin(3.49 * t) * 0.014;
    this.slip += ((pitch - this.shoulder) * 12.429 - this.slip * 4.481) * dt;
    this.shoulder += this.slip * dt;
    this.pitch = this.shoulder;
    if (this.target && this.distance < gateRadius) {
      this.lastGate = t;
      this.next++;
      if (!this.target) {
        this.completed = t;
        this.guided = false;
        this.personal = !this.assisted && (this.best === 0 || t < this.best);
        if (this.personal) this.best = t;
      }
    }
  }
}
function asinLimited(ratio: number) {
  return Math.asin(clamp(ratio, -0.476, 0.476));
}
export function glideBest(n?: number) {
  return typeof n === "number" && Number.isFinite(n) && n > routeLength / 45 && n < 86400 ? n : 0;
}
