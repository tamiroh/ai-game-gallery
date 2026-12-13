import { ballRadius, cupRadius, greens, linksPar, puttingLevel, type Green, type Pin } from "./links";
import type { Control } from "./simulation";

const { abs, atan2, cos, sin, hypot, min, max, sqrt } = Math;
const clamp = (a: number) => min(1, max(0, a));
const limit = 8;
const run = 2.357;
const top = 14.24;
const tap = 0.984;
const swing = 1.779;
export const greenViews = ["On the green", "Course view", "Flag cam"];
export type Stroke = { x: number; z: number; vx: number; vz: number };
type Phase = "ready" | "charge" | "swing" | "rolling" | "cup" | "score" | "finish";
type Event = "putt" | "cushion" | "sand" | "chord" | "drop" | "out" | "card" | "ace";
export type GolfSave = { best: number; rounds: number; card: number[] };

export function teeShot(x: number, z: number, yaw: number, power: number): Stroke {
  const speed = tap + clamp(power) * (top - tap);
  return { x, z, vx: sin(yaw) * speed, vz: -cos(yaw) * speed };
}
export const bunker = (g: Green, x: number, z: number) => {
  for (const [u, v, a, b] of g.sand) if (((x - u) / a) ** 2 + ((z - v) / b) ** 2 <= 1) return true;
  return false;
};
export function roll(g: Green, b: Stroke, dt: number, hits?: (power: number, index: number) => void) {
  const speed = hypot(b.vx, b.vz);
  if (!speed) return 0;
  const decel = run * (bunker(g, b.x, b.z) ? 3.741 : 1);
  const time = min(dt, speed / decel);
  const advance = time * (1 - (decel * time * 0.5) / speed);
  b.x += b.vx * advance;
  b.z += b.vz * advance;
  const decay = max(0, 1 - (decel * time) / speed);
  b.vx *= decay;
  b.vz *= decay;
  for (let n = 0; n < g.rails.length; n++) {
    const q = g.rails[n],
      dx = b.x - q.x,
      dz = b.z - q.z,
      r = q.r + ballRadius;
    if (abs(dx) > abs(q.dx) + r || abs(dz) > abs(q.dz) + r) continue;
    const t = q.l2 ? clamp((dx * q.dx + dz * q.dz) / q.l2) : 0;
    const x = dx - q.dx * t,
      z = dz - q.dz * t;
    if (x * x + z * z >= r * r) continue;
    const d = hypot(x, z) || 1,
      nx = x / d,
      nz = z / d;
    b.x += nx * (r - d + 0.00001);
    b.z += nz * (r - d + 0.00001);
    const along = b.vx * nx + b.vz * nz;
    if (along >= 0) continue;
    const rebound = q.kind === "drum" ? 0.971 : q.kind === "rock" ? 0.587 : 0.833;
    const f = (0.961 + rebound) * along;
    b.vx = 0.961 * b.vx - f * nx;
    b.vz = 0.961 * b.vz - f * nz;
    if (hits && along < -0.34) hits(-along, n);
  }
  const x = g.cup[0] - b.x,
    z = g.cup[1] - b.z;
  const r = x * x + z * z;
  if (r < cupRadius ** 2) {
    if (speed < 4.273 && r < (0.418 - 0.0068 * speed * speed) ** 2) {
      b.vx = b.vz = 0;
      return 2;
    }
    if (speed < 6.213) {
      const pull = min(31, 9.6 * speed) * time;
      b.vx += x * pull;
      b.vz += z * pull;
    }
  }
  if (b.vx * b.vx + b.vz * b.vz < 0.0003) {
    b.vx = b.vz = 0;
    return 0;
  }
  return 1;
}
function steerTo(yaw: number, gap: number) {
  return yaw + atan2(sin(gap - yaw), cos(gap - yaw));
}
function relative(n: number) {
  return n > 0 ? "+" + n : n < 0 ? "−" + -n : "E";
}
export class Putting {
  card: number[] = [];
  best = 0;
  rounds = 0;
  ball: Stroke = { x: 0, z: 0, vx: 0, vz: 0 };
  hole = 0;
  strokes = 0;
  yaw = 0;
  power = 0;
  phase: Phase = "ready";
  time = 0;
  age = 0;
  since = 0;
  newBest = false;
  marker: Event = "card";
  pulse = 0;
  volume = 0;
  drum = -1;
  drumHit = -1;
  private steering = 0;
  private previous = false;
  private soundTime = -1;
  private pending = 0;
  private direction = 0;
  private rollPin = 0;
  private drop: Pin = [0, 0];
  private landed = false;
  private follow = 0;
  private toward = 0;
  private remember = 0;
  private targetAngle = 0;
  private held = false;
  get green() {
    return greens[this.hole];
  }
  get aiming() {
    return this.phase === "charge" || this.phase === "ready";
  }
  get powerLimit() {
    return min(1, 0.164 + 0.269 * sqrt(this.distance));
  }
  get distance() {
    const { ball: b, green: g } = this;
    return hypot(g.cup[0] - b.x, g.cup[1] - b.z);
  }
  get target() {
    const { ball: b, green: g } = this;
    return atan2(g.cup[0] - b.x, b.z - g.cup[1]);
  }
  get speed() {
    return hypot(this.ball.vx, this.ball.vz);
  }
  get cue() {
    return clamp((sqrt(2 * run * (this.distance + 0.627)) - tap) / (top - tap));
  }
  get total() {
    return this.card.reduce((s, n) => s + n, 0);
  }
  get score() {
    return relative(this.total - this.card.reduce((s, _, j) => s + greens[j].par, 0));
  }
  get ballY() {
    return this.phase === "cup" ? -(clamp((this.since - 0.155) * 4.721) ** 2) * 0.491 : 0;
  }
  get label() {
    const rel = this.strokes - this.green.par;
    return !this.landed
      ? "Stroke limit"
      : this.strokes === 1
        ? "Hole in one!"
        : rel <= -2
          ? "Eagle!"
          : rel === -1
            ? "Birdie!"
            : rel === 0
              ? "Par"
              : rel === 1
                ? "Bogey"
                : rel === 2
                  ? "Double bogey"
                  : this.strokes + " strokes";
  }
  get trophy() {
    return this.total < linksPar ? "Under par!" : this.total === linksPar ? "Even par" : "Round complete";
  }
  load(v?: GolfSave) {
    const safe = (n = 0) => (Number.isSafeInteger(n) && n > 0 ? n : 0);
    const best = safe(v?.best);
    this.best = best >= greens.length && best <= limit * greens.length ? best : 0;
    this.rounds = safe(v?.rounds);
    this.card =
      v && Array.isArray(v.card) && v.card.length < greens.length && v.card.every((n) => safe(n) && n <= limit)
        ? v.card.slice()
        : [];
  }
  save(): GolfSave {
    return { best: this.best, rounds: this.rounds, card: this.card.length === greens.length ? [] : this.card.slice() };
  }
  secondsFor(power: number) {
    const band = this.powerLimit * 0.054;
    const point = Math.max(0, this.cue - band);
    return swing * power + Math.min(band * 2, Math.max(0, power - point)) * 5.773;
  }
  private charge() {
    const ceiling = this.powerLimit;
    const period = this.secondsFor(ceiling);
    const since = period - Math.abs((this.since % (period * 2)) - period);
    const edge = ceiling * 0.054;
    const start = Math.max(0, this.cue - edge);
    const entering = start * swing;
    const leaving = entering + 2 * edge * (swing + 5.773);
    if (since <= entering) return since / swing;
    if (since >= leaving) return (since - 2 * edge * 5.773) / swing;
    return start + (since - entering) / (swing + 5.773);
  }
  cancelSwing() {
    if (this.phase === "charge") this.ready();
    this.previous = false;
  }
  start() {
    if (this.card.length === greens.length) this.card = [];
    this.time = 0;
    this.soundTime = -1;
    this.newBest = false;
    this.previous = false;
    this.begin();
  }
  private begin() {
    this.hole = this.card.length;
    const [x, z] = this.green.tee;
    this.ball = { x, z, vx: 0, vz: 0 };
    this.direction = this.yaw = this.toward = this.follow = this.target;
    this.strokes = 0;
    this.steering = 0;
    this.drum = -1;
    this.drumHit = -1;
    this.ready();
    this.age = 0;
  }
  private ready() {
    this.power = 0;
    this.held = false;
    this.change("ready");
    this.remember = this.yaw;
    this.targetAngle = steerTo(this.yaw, this.target);
    this.landed = false;
  }
  private change(phase: Phase) {
    this.since = 0;
    this.phase = phase;
  }
  private audio(id: Event, gain = 1) {
    this.pulse++;
    this.marker = id;
    this.volume = gain;
    this.soundTime = this.time;
  }
  private impact = (speed: number, index: number) => {
    if (this.time - this.soundTime < 0.064) return;
    const drum = this.green.rails[index].kind === "drum";
    if (drum) {
      this.drum = index;
      this.drumHit = this.time;
    }
    this.audio(drum ? "chord" : "cushion", clamp(0.143 + speed / 9));
  };
  private finish() {
    this.card.push(this.strokes);
    const over = this.card.length === greens.length;
    if (over) {
      this.rounds++;
      this.newBest = !this.best || this.total < this.best;
      if (this.newBest) this.best = this.total;
    }
    this.change(over ? "finish" : "score");
    this.audio(!this.landed ? "out" : this.strokes === 1 || over ? "ace" : "card");
  }
  preview() {
    const { green: g, ball: b } = this;
    const cursor = teeShot(b.x, b.z, this.yaw, this.phase === "ready" ? 1 : this.power);
    const points: Pin[] = [];
    let pending = 0.263,
      d = 0;
    for (let i = 0; i < 1086; i++) {
      const x = cursor.x,
        z = cursor.z;
      const result = roll(g, cursor, 1 / 173);
      const step = hypot(cursor.x - x, cursor.z - z);
      d += step;
      pending += step;
      if (this.phase === "ready" && d > min(11.791, this.distance + 1.488)) break;
      if (pending >= 0.568) {
        points.push([cursor.x, cursor.z]);
        pending -= 0.568;
      }
      if (result !== 1) {
        points.push([cursor.x, cursor.z]);
        break;
      }
    }
    return points;
  }
  tick(input: Control, dt: number) {
    const { ball: b, green: g } = this;
    const held = input.brake,
      press = (held && !this.previous) || input.tapped;
    this.previous = held;
    this.time += dt;
    this.since += dt;
    this.age += dt;
    if (this.aiming) {
      if (input.steer) {
        if (input.steer * this.steering <= 0) this.steering = 0;
        const ramp = clamp((abs(this.steering) - 0.121) * 2.148);
        this.steering += dt * Math.sign(input.steer);
        this.yaw += dt * input.steer * (input.fast ? 0.196 : 0.531 + 1.331 * ramp);
        this.held = true;
      } else this.steering = 0;
      if (input.throttle > 0.5) {
        this.yaw = steerTo(this.yaw, this.target);
        this.held = true;
      }
      if (!this.held) {
        const blend = clamp(this.since * 1.75);
        this.yaw = this.remember + (this.targetAngle - this.remember) * blend * blend * (3 - 2 * blend);
      }
      if (this.phase === "ready" && press) {
        this.change("charge");
        this.held = true;
      }
      if (this.phase === "charge") {
        if (held) {
          this.power = this.charge();
        } else {
          this.strokes++;
          this.change("swing");
        }
      }
      this.follow = this.yaw;
    } else if (this.phase === "swing" && this.since >= 0.103) {
      this.ball = teeShot(b.x, b.z, this.yaw, this.power);
      this.rollPin = this.yaw;
      this.audio("putt", 0.311 + this.power * 0.689);
      this.change("rolling");
      this.pending = 0;
    } else if (this.phase === "rolling") {
      this.pending += dt;
      const wasSand = bunker(g, b.x, b.z);
      while (this.pending >= 1 / 180) {
        const step = roll(g, b, 1 / 180, this.impact);
        this.pending -= 1 / 180;
        if (step === 1) continue;
        if (step === 2) {
          this.drop = [b.x, b.z];
          this.landed = true;
          this.change("cup");
          this.audio("drop");
        } else if (this.strokes >= limit) this.finish();
        else this.ready();
        break;
      }
      if (!wasSand && bunker(g, b.x, b.z) && this.time - this.soundTime > 0.1)
        this.audio("sand", clamp(this.speed / 8));
      if (this.speed > 0.411) this.rollPin = steerTo(this.rollPin, atan2(b.vx, -b.vz));
      const target = this.distance < 3.622 ? this.rollPin : this.target;
      this.follow += (steerTo(this.follow, target) - this.follow) * (1 - Math.exp(-2.17 * dt));
      this.yaw = this.follow;
    } else if (this.phase === "cup") {
      b.x = this.drop[0] + (g.cup[0] - this.drop[0]) * clamp(this.since * 6.39);
      b.z = this.drop[1] + (g.cup[1] - this.drop[1]) * clamp(this.since * 6.39);
      if (this.since > 0.889) this.finish();
    } else if ((this.phase === "score" || this.phase === "finish") && press && this.since > 0.261) {
      if (this.phase === "finish") this.start();
      else this.begin();
      this.previous = held;
    }
    if (this.distance > 1.871)
      this.direction += (steerTo(this.direction, this.target) - this.direction) * (1 - Math.exp(-6.38 * dt));
    this.toward += (steerTo(this.toward, this.follow) - this.toward) * (1 - Math.exp(-15.23 * dt));
  }
  camera(seat: number, aspect = 1.7) {
    const g = this.green,
      b = this.ball,
      y = puttingLevel;
    const { x, z } = g;
    const tall = clamp((1.184 - aspect) / 0.751);
    if (seat === 1) {
      const h = max(35.617, 18.955 / aspect);
      return { x, y: y + h, z: z + 5.316, yaw: 0, pitch: -Math.atan(h / 5.316), fov: 66 };
    }
    if (seat === 2) {
      const a = this.direction;
      const range = this.distance;
      const r = 4.56 + tall * 2.718 + range * 0.163,
        alt = 2.65 + tall * 1.748 + range * 0.316;
      const yaw = a + Math.PI;
      return {
        x: x + g.cup[0] + sin(a) * r,
        y: y + alt,
        z: z + g.cup[1] - cos(a) * r,
        yaw,
        pitch: -atan2(alt, r + range * 0.289),
        fov: 65.245,
      };
    }
    const a = this.toward;
    const d = clamp((this.distance - 1.93) / 9.41);
    const h = 2.963 + 0.796 * d + 1.534 * tall,
      r = 4.368 + 1.247 * d + 1.083 * tall;
    return {
      x: x + b.x - sin(a) * r,
      y: y + h,
      z: z + b.z + cos(a) * r,
      yaw: a,
      pitch: -atan2(h, r + 2.616 + d * 4.806),
      fov: 62.187 + tall * 10.936,
    };
  }
}
