import type { Point } from "./map";
import type { Control } from "./simulation";

const anchors = [
  [2944, 206],
  [2944, 50],
  [2944, -106],
  [2955, -173],
  [2996, -205],
  [3050, -185],
  [3103, -115],
  [3152, -99],
  [3232, -186],
  [3294, -209],
  [3342, -157],
  [3330, -86],
  [3258, -24],
  [3207, -35],
  [3117, -74],
  [3049, -56],
  [3025, 6],
  [3052, 69],
  [3123, 83],
  [3206, 49],
  [3266, 68],
  [3307, 149],
  [3323, 238],
  [3267, 296],
  [3191, 320],
  [3132, 268],
  [3121, 188],
  [3084, 137],
  [3041, 153],
  [3025, 203],
  [3033, 266],
  [2994, 304],
  [2943, 270],
];
export const circuitClub = { x: 2872.012, z: 50 };
const bound = (n: number, a = 0, b = 1) => Math.max(a, Math.min(b, n));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const angle = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));
function spline(t: number) {
  const i = Math.floor(t),
    u = t - i,
    v = 1 - u;
  const a = anchors[i % anchors.length],
    b = anchors[(i + 1) % anchors.length],
    c = anchors[(i + 2) % anchors.length],
    d = anchors[(i + 3) % anchors.length];
  const at = (j: number) =>
    (a[j] * v ** 3 + b[j] * (4 - 6 * u * u + 3 * u ** 3) + c[j] * (4 - 6 * v * v + 3 * v ** 3) + d[j] * u ** 3) / 6;
  const first = (j: number) =>
    (a[j] * (-v * v) + b[j] * (3 * u * u - 4 * u) + c[j] * (4 * v - 3 * v * v) + d[j] * u * u) * 0.5;
  const second = (j: number) => a[j] * v + b[j] * (3 * u - 2) + c[j] * (3 * v - 2) + d[j] * u;
  const dx = first(0),
    dz = first(1),
    speed = Math.hypot(dx, dz);
  const curve = (dx * second(1) - dz * second(0)) / speed ** 3;
  return { x: at(0), z: at(1), yaw: Math.atan2(dx, -dz), curve };
}
function trace() {
  let sample = spline(0),
    total = 0;
  const distances = [0];
  const steps = anchors.length * 72;
  for (let i = 1; i <= steps; i++) {
    const q = spline(i / 72);
    total += Math.hypot(q.x - sample.x, q.z - sample.z);
    distances.push(total);
    sample = q;
  }
  const count = Math.round(total / 4) * 4;
  const nodes = [];
  for (let i = 0, j = 1; i < count; i++) {
    const d = (total * i) / count;
    while (distances[j] < d) j++;
    nodes.push(spline((j - 1 + (d - distances[j - 1]) / (distances[j] - distances[j - 1])) / 72));
  }
  return { nodes, length: total, step: total / count };
}
export const track = trace();
export const lapLength = track.length;
export function trackPose(distance: number, offset = 0) {
  const { nodes, step } = track;
  const d = (((distance % lapLength) + lapLength) % lapLength) / step;
  const i = Math.floor(d),
    u = d - i;
  const a = nodes[i % nodes.length],
    b = nodes[(i + 1) % nodes.length];
  const yaw = a.yaw + angle(b.yaw - a.yaw) * u;
  return {
    x: mix(a.x, b.x, u) + Math.cos(yaw) * offset,
    z: mix(a.z, b.z, u) + Math.sin(yaw) * offset,
    yaw,
    curve: mix(a.curve, b.curve, u),
  };
}
export function insideCourse(p: Point) {
  if (p.x < 2929 || p.x > 3364 || p.z < -225 || p.z > 343) return false;
  let inside = false;
  const { nodes } = track;
  for (let i = 0, j = nodes.length - 1; i < nodes.length; j = i++) {
    const a = nodes[i],
      b = nodes[j];
    if (a.z > p.z !== b.z > p.z && p.x < ((b.x - a.x) * (p.z - a.z)) / (b.z - a.z) + a.x) inside = !inside;
    if ((p.x - a.x) ** 2 + (p.z - a.z) ** 2 < 13.4 ** 2) return true;
  }
  return inside;
}
export function optimalSpeed(curve: number) {
  return Math.sqrt(25.281 / Math.max(0.004, Math.abs(curve)));
}
export function courseHint(distance: number) {
  let speed = 62,
    turn = 0,
    braking = 0;
  for (let i = 0; i <= 112; i += 4) {
    const { curve } = trackPose(distance + i);
    const v = Math.sqrt(optimalSpeed(curve) ** 2 + 35 * i);
    if (v < speed) {
      speed = v;
      turn = Math.sign(curve);
      braking = i;
    }
  }
  return { speed, turn, braking };
}

export const bends = [
  { at: 266, name: "Sunrise" },
  { at: 434, name: "The Esses" },
  { at: 620, name: "Lighthouse" },
  { at: 848, name: "Shipyard" },
  { at: 1046, name: "Lagoon" },
  { at: 1170, name: "Hammock" },
  { at: 1355, name: "Tide" },
  { at: 1552, name: "Cape" },
  { at: 1701, name: "Palm" },
  { at: 1913, name: "Keyhole" },
  { at: 2101, name: "Sunset" },
];
export const lapViews = ["Chase", "Cockpit", "Wide"];
export const finishColors = ["#ffce48", "#cadaf6", "#ff9056", "#92ecdf"];
export const trophies = ["Gold", "Silver", "Bronze", "Finish"];
export const targets = [59, 66, 78];
export const medal = (time: number) => targets.filter((t) => time > t).length;
export function stopwatch(t: number) {
  const ticks = Math.round(Math.abs(t) * 1000);
  return (
    Math.floor(ticks / 60000) +
    ":" +
    String(Math.floor(ticks / 1000) % 60).padStart(2, "0") +
    "." +
    String(ticks % 1000).padStart(3, "0")
  );
}
const intervals = track.nodes.length / 4,
  sample = lapLength / intervals;
export function validReplay(data: unknown): data is number[] {
  if (!Array.isArray(data) || data.length !== (intervals + 1) * 3 || data[0] !== 0) return false;
  for (let i = 0; i < data.length; i += 3) {
    if (
      ![data[i], data[i + 1], data[i + 2]].every(Number.isSafeInteger) ||
      Math.abs(data[i + 1]) > 1200 ||
      Math.abs(data[i + 2]) > 1070
    )
      return false;
    if (i > 0 && (data[i] - data[i - 3] < 35 || data[i] > 86400000)) return false;
  }
  return true;
}
type Phase = "grid" | "countdown" | "lap" | "finish";
function approach(a: number, b: number, rate: number, dt: number) {
  return mix(a, b, 1 - Math.exp(-dt * rate));
}
export class TimeTrial {
  phase: Phase = "grid";
  best?: number[];
  previous = 0;
  improved = false;
  private ghost?: number[];
  private recording: number[] = [];
  wheel = 0;
  speed = 0;
  offset = 0;
  sideways = 0;
  steer = 0;
  drift = 0;
  body = 0;
  lean = 0;
  pitch = 0;
  distance = 0;
  elapsed = 0;
  sector = 0;
  splitTime = 0;
  splitDelta = 0;
  countdown = 0;
  clock = 0;
  aftermath = 0;
  energy = 1;
  boost = false;
  braking = false;
  skidding = 0;
  impact = 0;
  lastContact = 0;
  private cooling = false;
  private held = false;
  get bestTime() {
    return (this.best?.[this.best.length - 3] ?? 0) / 1000;
  }
  get pose() {
    const q = trackPose(this.distance, this.offset);
    return { ...q, yaw: q.yaw + this.body };
  }
  get replay() {
    const trace = this.ghost;
    const t = this.elapsed * 1000;
    if (!trace || this.phase !== "lap" || t >= trace[trace.length - 3]) return;
    let l = 0,
      h = intervals;
    while (l + 1 < h) {
      const mid = (l + h) >> 1;
      if (trace[mid * 3] > t) h = mid;
      else l = mid;
    }
    const u = (t - trace[l * 3]) / (trace[h * 3] - trace[l * 3]);
    const distance = (l + u) * sample;
    const offset = mix(trace[l * 3 + 1], trace[h * 3 + 1], u) * 0.01;
    const body = mix(trace[l * 3 + 2], trace[h * 3 + 2], u) * 0.001;
    const q = trackPose(distance, offset);
    return { ...q, yaw: q.yaw + body, distance, offset };
  }
  private deltaAt(distance: number, time: number) {
    if (!this.ghost) return 0;
    const s = bound(distance / sample, 0, intervals),
      i = Math.min(intervals - 1, Math.floor(s)) * 3;
    return time - mix(this.ghost[i], this.ghost[i + 3], s - i / 3) * 0.001;
  }
  get delta() {
    return this.deltaAt(this.distance, this.elapsed);
  }
  get offTrack() {
    return Math.abs(this.offset) > 8.21;
  }
  get turn() {
    return bends.find((q) => q.at > this.distance);
  }
  get hint() {
    return courseHint(this.distance);
  }
  start() {
    const { best } = this;
    Object.assign(this, new TimeTrial());
    this.best = this.ghost = best;
    this.previous = this.bestTime;
    this.recording.push(0, 0, 0);
  }
  tick(input: Control, dt: number) {
    const retry = input.tapped || (input.brake && !this.held);
    this.held = input.brake;
    this.clock += dt;
    if (this.phase === "finish") {
      this.aftermath += dt;
      if (this.aftermath > 0.612 && retry) {
        this.start();
        this.held = true;
        return;
      }
      this.speed = approach(this.speed, 0, 1.136, dt);
      this.wheel += this.speed * dt;
      this.distance += this.speed * dt;
      this.body = approach(this.body, 0, 4, dt);
      this.lean = approach(this.lean, 0, 5, dt);
      this.pitch = approach(this.pitch, 0, 6, dt);
      this.skidding = 0;
      return;
    }
    if (this.phase === "grid") {
      if (input.throttle < 0.1) return;
      this.phase = "countdown";
      this.countdown = 3;
    }
    if (this.phase === "countdown") {
      this.countdown -= dt;
      if (this.countdown > 0) return;
      dt = -this.countdown;
      this.phase = "lap";
    }
    const n = Math.ceil(dt * 96);
    for (let i = 0; i < n; i++) if (this.step(input, dt / n)) break;
  }
  private step(input: Control, dt: number) {
    const before = this.distance;
    const { curve } = trackPose(before);
    const braking = (this.braking = input.throttle < -0.1 || input.brake);
    const gas = braking ? 0 : bound(input.throttle);
    const velocity = this.speed;
    const steer = (this.steer = approach(this.steer, input.steer, 12, dt));
    const turnForce = (velocity * velocity * curve) / (1 - curve * this.offset);
    const grip = (this.offTrack ? 8.318 : 14.149) + (braking ? 3.861 : 0);
    const side = bound(turnForce, -grip, grip) - turnForce;
    const steering = steer * bound(velocity * 0.114) * 15.324;
    const central = bound(-this.offset * 1.679, -5.973, 5.973);
    const force = bound(steering + central + side, -38, 38) - this.sideways * 1.718;
    this.sideways = bound(this.sideways + dt * force, -velocity * 0.446, velocity * 0.446);
    this.offset += this.sideways * dt;
    this.impact = Math.max(0, this.impact - dt * 2.36);
    const edge = Math.abs(this.offset);
    if (edge > 11.473) {
      this.offset = Math.sign(this.offset) * 11.467;
      const impact = Math.abs(this.sideways);
      if (this.clock - this.lastContact > 0.26) {
        this.lastContact = this.clock;
        this.speed = Math.max(0, velocity - impact * 1.249);
        this.impact = bound(0.132 + impact * 0.091);
      }
      this.sideways *= -0.168;
    }
    this.skidding =
      bound(Math.abs(side) * 0.083 + Math.abs(this.sideways) * 0.043 + (braking ? 0.27 : 0)) * bound(velocity * 0.068);
    const yaw = Math.atan2(this.sideways, Math.max(velocity, 5));
    this.drift = approach(this.drift, yaw, 12, dt);
    this.body = approach(this.body, yaw * 0.57 + steer * 0.108 + bound(turnForce, -39, 39) * 0.0036, 10, dt);
    this.lean = approach(this.lean, bound(turnForce + force, -24, 24) * 0.0031, 8, dt);
    if (!input.fast || this.energy > 0.325) this.cooling = false;
    this.boost = !this.cooling && input.fast && gas > 0.5 && this.energy > 0.007 && !this.offTrack;
    if (this.boost) {
      this.energy = bound(this.energy - 0.158 * dt);
      if (this.energy <= 0.007) this.cooling = true;
    } else if (!this.offTrack) {
      const recovery = braking ? 0.153 : 0.014 + bound(Math.abs(turnForce) * 0.049) * 0.035;
      this.energy = bound(this.energy + recovery * bound(velocity * 0.061) * dt);
    }
    const motor = gas * (12.927 - 0.126 * velocity) + (this.boost ? 8.675 : 0);
    const air = 0.718 + 0.002139 * velocity * velocity;
    const drag = (this.offTrack ? 21.993 : edge > 7.271 ? 1.637 : 0) * bound(velocity * 0.047);
    const brakes = braking ? 20.76 : gas < 0.16 ? 2.93 : 0;
    const accel = motor - air - drag - brakes - 2.8 * this.skidding;
    this.pitch = approach(this.pitch, bound(accel, -21, 16) * 0.002477 * bound(velocity * 0.25), 10, dt);
    this.speed = bound(this.speed + accel * dt, 0, 67.37);
    const path = (velocity + this.speed) * 0.5 * dt;
    this.wheel += path;
    this.distance += (path * Math.cos(yaw)) / (1 - this.offset * curve);
    const split = (lapLength * (this.sector + 1)) / 3;
    const timeAt = (s: number) => this.elapsed + (dt * (s - before)) / (this.distance - before);
    while (this.recording.length <= intervals * 3) {
      const d = (this.recording.length / 3) * sample;
      if (this.distance < d) break;
      this.recording.push(Math.round(timeAt(d) * 1000), Math.round(this.offset * 100), Math.round(this.body * 1000));
    }
    if (this.distance >= split) {
      this.sector++;
      this.splitTime = timeAt(split);
      this.splitDelta = this.deltaAt(split, this.splitTime);
    }
    if (this.distance >= lapLength) {
      this.phase = "finish";
      this.braking = this.boost = false;
      this.elapsed = Math.round(timeAt(lapLength) * 1000) / 1000;
      this.improved = !this.previous || this.previous > this.elapsed;
      if (this.improved) this.best = this.recording;
      return true;
    }
    this.elapsed += dt;
    return false;
  }
}
