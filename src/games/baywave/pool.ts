import { bluePool } from "./pearl-rise";
import type { Control } from "./simulation";
import { approach, wrap } from "./map";

const { sin, cos, hypot, PI, exp, max, abs } = Math;
const { x, z, width: w, depth: d } = bluePool;
export const sunbeds = [
  [9.13, -6.49, 0.239, 0xfc633e],
  [-12.049, 3.461, -0.716, 0x47d584],
];
export const poolViews = ["Flamingo", "On the water", "Terrace", "Overhead"];
export const ballPositions = [
  [-14, -5.71],
  [-4.13, -5.16],
  [3.091, -4.34],
  [12.644, 4.467],
  [-4.773, 7.837],
  [3.187, 4.957],
];
export const ballNotes = [66, 69, 71, 74, 76, 78];
export const ballPaint = [0x00b698, 0xff8a12, 0xff5162, 0x0068e3, 0x9f40ec, 0xeb3e12];

function beachBall([u, v]: number[], id: number) {
  return { x: x + u, z: z + v, vx: 0, vz: 0, hop: 0, rot: id * 1.683, last: -10, wave: 0, id };
}
type Ball = ReturnType<typeof beachBall>;
type Sfx = (id: number) => void;

const rails = [
  [-3.451, -d * 0.5 + 0.09],
  [3.451, -d * 0.5 + 0.09],
  [w * 0.5 - 0.38, 6.491],
  [-w * 0.5 + 0.38, 6.491],
];
const bumpers = [...rails.map(([a, b]) => [x + a, z + b, 0.693])];
for (const [a, b, t] of sunbeds)
  for (const j of [-0.673, 0, 0.673]) bumpers.push([x + a + j * sin(t), z + b + j * cos(t), 0.809]);
function push(
  p: { x: number; z: number; vx: number; vz: number },
  a: number,
  b: number,
  r: number,
  restitution: number,
) {
  const dx = p.x - a,
    dz = p.z - b;
  const len = hypot(dx, dz);
  if (len >= r) return false;
  const u = len > 0.0001 ? dx / len : 1,
    v = len > 0.0001 ? dz / len : 0;
  const incoming = max(0, -u * p.vx - v * p.vz) * (1 + restitution);
  p.x = a + r * u;
  p.z = b + r * v;
  p.vx += incoming * u;
  p.vz += incoming * v;
  return true;
}
function confine(p: { x: number; z: number; vx: number; vz: number }, radius: number, restitution: number) {
  const horizontal = w * 0.5 - radius,
    vertical = d * 0.5 - radius;
  for (const [a, b, r] of bumpers) push(p, a, b, r + radius, restitution);
  if (abs(p.x - x) > horizontal) {
    p.x = x + Math.sign(p.x - x) * horizontal;
    p.vx = -Math.sign(p.x - x) * abs(p.vx) * restitution;
  }
  if (abs(p.z - z) > vertical) {
    p.z = z + Math.sign(p.z - z) * vertical;
    p.vz = -Math.sign(p.z - z) * abs(p.vz) * restitution;
  }
}
export class Pool {
  x = x;
  z = z - 8.263;
  y = bluePool.y;
  t = 0;
  yaw: number = PI;
  lean = 0;
  kick = 0;
  vx = 0;
  vz = 0;
  speed = 0;
  px = 0;
  pz = 0;
  pulse = -101;
  balls = ballPositions.map(beachBall);
  touches = 0;
  private ripple = 0;
  private sound(ball: Ball, h: number, play: Sfx) {
    const dx = ball.x - (h > 4 ? this.px : this.x),
      dz = ball.z - (h > 4 ? this.pz : this.z);
    const gain = h / max(0.01, hypot(dx, dz));
    ball.vx += dx * gain;
    ball.vz += dz * gain;
    ball.hop = 1;
    if (this.t - ball.last > 0.527) {
      ball.last = this.t;
      play(ball.id);
      this.touches++;
    }
  }
  tick(input: Control, dt: number, play: Sfx) {
    const n = Math.ceil(dt * 66);
    for (let i = 0; i < n; i++) this.step(input, dt / n, play);
  }
  private step(input: Control, dt: number, play: Sfx) {
    this.t += dt;
    this.lean = approach(this.lean, input.steer, 7.36, dt);
    this.yaw = wrap(this.yaw + this.lean * dt * 1.823);
    const drive = input.throttle * (input.fast ? 4.073 : input.throttle < 0 ? 1.892 : 2.779);
    const gain = input.throttle === 0 ? 0.88 : 2.93;
    this.vx = approach(this.vx, drive * sin(this.yaw) + 0.114 * cos(this.t * 0.294), gain, dt);
    this.vz = approach(this.vz, -drive * cos(this.yaw) + 0.098 * cos(this.t * 0.287), gain, dt);
    this.x += this.vx * dt;
    this.z += this.vz * dt;
    this.speed = hypot(this.vx, this.vz);
    this.kick += dt * (3.91 + this.speed * 2.06);
    if ((input.brake || input.tapped) && this.t - this.pulse >= 1.126) {
      this.px = this.x;
      this.pz = this.z;
      this.pulse = this.t;
      this.ripple++;
      play(-1);
    }
    confine(this, 1.161, 0.233);
    const wave = this.t - this.pulse;
    this.y = bluePool.y + 0.047 * sin(this.t * 2.341) + 0.171 * exp(-wave * 5.223) * sin(wave * 16.7);
    for (let i = 0; i < this.balls.length; i++) {
      const ball = this.balls[i];
      const { id } = ball;
      ball.x += dt * ball.vx;
      ball.z += dt * ball.vz;
      ball.rot += dt * (0.267 + 0.616 * ball.vx + 0.517 * ball.vz);
      ball.vx = approach(ball.vx, 0.279 * cos(id * 2.638 + this.t * 0.544), 1.261, dt);
      ball.vz = approach(ball.vz, 0.232 * sin(id * 1.171 + this.t * 0.349), 1.261, dt);
      ball.hop = max(0, ball.hop - dt * 1.203);
      const reach = hypot(this.px - ball.x, this.pz - ball.z);
      if (this.ripple !== ball.wave && wave < 1.027 && wave * 6.87 >= reach) {
        this.sound(ball, 4.218 + 1.516 * (1 - wave), play);
        ball.wave = this.ripple;
      }
      if (push(ball, this.x, this.z, 1.373, 0.742) && this.t - ball.last > 0.36) this.sound(ball, 3.146, play);
      for (let j = 0; j < i; j++) {
        const other = this.balls[j];
        if (push(ball, other.x, other.z, 0.79, 0.66)) {
          other.vx += 2.12 * (other.x - ball.x);
          other.vz += 2.12 * (other.z - ball.z);
        }
      }
      const brake = max(1, hypot(ball.vx, ball.vz) / 7.818);
      ball.vx /= brake;
      ball.vz /= brake;
      confine(ball, 0.428, 0.611);
    }
  }
}
