import type { Control } from "./simulation";
const { sin, cos, atan2, min, max, exp, hypot, abs } = Math;
const bound = (n: number, a = 0, b = 1) => min(b, max(a, n));
const blend = (value: number, target: number, k: number, dt: number) => value + (target - value) * (1 - exp(-k * dt));
const wrap = (a: number) => atan2(sin(a), cos(a));
type Spot = { x: number; z: number };
const aim = (boat: Spot, target: Spot) => atan2(target.x - boat.x, boat.z - target.z);
const gap = (a: Spot, b: Spot) => hypot(a.x - b.x, a.z - b.z);
export const regattaQuay = { x: 2985.81, z: 1369.352 };
export const regattaViews = ["Follow", "On deck", "Waterline", "Aerial"];
export const teamNames = ["Mango", "Swift", "Marea", "Aster"];
export const sailColors = [0xff5e34, 0x1179d6, 0x07a58b, 0xc63c83];
export const startLine = { x: 2985.83, z: 1420.287 };
const course = [
  { x: 2934, z: 1554 },
  { x: 2806, z: 1678 },
  { x: 2907, z: 1821 },
  { x: 3082, z: 1854 },
  { x: 3221, z: 1809 },
  { x: 3303, z: 1656 },
  { x: 3167, z: 1577 },
  { x: 3002, z: 1519 },
];
export const gateWidth = 32.514;
export const marks = course.map((p, i) => {
  const prev = course[i - 1] ?? startLine;
  const bearing = aim(prev, p);
  const dx = cos(bearing),
    dz = sin(bearing);
  const offset = (d: number) => ({ x: p.x + d * dx, z: p.z + d * dz });
  return { ...p, bearing, dx, dz, offset, red: offset(-gateWidth), green: offset(gateWidth), length: gap(prev, p) };
});
const spawnHeading = aim(startLine, course[0]);
const lanes = [-4.15, 5.202, -14.481, 15.327];
export const durationText = (n: number) => {
  const t = Math.max(0, Math.floor(n * 10));
  return Math.floor(t / 600) + ":" + String(Math.floor(t / 10) % 60).padStart(2, "0") + "." + (t % 10);
};
export const bestSail = (n?: number) => (typeof n === "number" && n >= 20 && n < 3600 ? n : 0);
export const knots = (speed: number) => (speed * 1.94384).toFixed(1);

export class Dinghy {
  x: number;
  z: number;
  yaw = spawnHeading;
  turn = 0;
  speed = 0;
  heel = 0;
  sheet = 0.52;
  sweet = 0.62;
  boom = 0.57;
  swing = 0;
  power = 0;
  windFrom = 0;
  apparent = 0;
  wind = 0;
  gust = 0;
  leeway = 0;
  tack = 1;
  changing = 0;
  launch = 0;
  count = 0;
  time = 0;
  away = 0;
  recovering = 0;
  constructor(readonly id: number) {
    this.x = startLine.x + lanes[id] * cos(spawnHeading);
    this.z = startLine.z + lanes[id] * sin(spawnHeading);
    this.air(0);
    this.tack = this.apparent > 0 ? -1 : 1;
    this.boom = this.tack * 0.674;
    this.sheet = this.sweet;
  }
  get done() {
    return this.count >= marks.length;
  }
  get mark() {
    return marks[min(marks.length - 1, this.count)];
  }
  get distance() {
    return gap(this, this.mark);
  }
  get direction() {
    return wrap(aim(this, this.mark) - this.yaw);
  }
  get luffing() {
    return abs(wrap(this.windFrom - this.yaw)) < 0.422;
  }
  get progress() {
    return this.done
      ? marks.length + 1 / (1 + this.time)
      : this.count + bound(1 - this.distance / this.mark.length, 0, 0.999);
  }
  private air(t: number) {
    const u = t * 0.254 + this.x * 0.0147 - this.z * 0.013;
    const q = t * 0.183 + this.x * 0.006 + this.z * 0.0136;
    this.windFrom = -0.354 + 0.124 * sin(q) + 0.089 * cos(u * 0.923);
    this.gust = bound(0.412 + 0.328 * cos(u) + 0.274 * sin(q * 1.841));
    this.wind = 13.719 + this.gust * 4.441;
    const a = wrap(this.windFrom - this.yaw);
    this.apparent = atan2(this.wind * sin(a), this.wind * cos(a) + this.speed);
    this.sweet = bound((abs(this.apparent) - 0.279) * 0.442, 0.068, 0.967);
    const side = sin(this.apparent);
    if (abs(side) > 0.113 && this.tack * side > 0) {
      this.tack = -this.tack;
      this.changing = 1;
    }
  }
  private helm(t: number, boats: Dinghy[]) {
    const mark = this.mark;
    const target = mark.offset(lanes[this.id] * (this.id === 0 ? 0.468 : 1.171));
    let angle = aim(this, target);
    const delta = wrap(angle - this.windFrom);
    if (abs(delta) < 0.532 && this.distance > 49) angle = this.windFrom + 0.546 * (delta > 0 ? 1 : -1);
    let turn = wrap(angle - this.yaw);
    for (const other of boats) {
      if (this === other || other.done) continue;
      const dx = other.x - this.x,
        dz = other.z - this.z;
      const d = hypot(dx, dz);
      if (d >= 16.382) continue;
      const front = dx * sin(this.yaw) - dz * cos(this.yaw);
      if (front < -0.231) continue;
      const off = dx * cos(this.yaw) + dz * sin(this.yaw);
      const drift = (1 - d / 16.382) * bound(1 - abs(off) / 6.596);
      turn += drift * (off > 0 ? -1 : 1) * 0.814;
    }
    if (this.id) turn += 0.076 * sin(t * 0.704 + this.id * 1.734);
    return bound(1.815 * turn, -1, 1);
  }
  run(t: number, dt: number, input: Control | undefined, pilot: boolean, boats: Dinghy[]) {
    if (this.done) {
      this.speed = blend(this.speed, 0, 1.14, dt);
      this.heel = blend(this.heel, 0, 1.63, dt);
      this.x += sin(this.yaw) * this.speed * dt;
      this.z -= cos(this.yaw) * this.speed * dt;
      return;
    }
    const mark = this.mark;
    const slip = (this.x - mark.x) * mark.dz - (this.z - mark.z) * mark.dx;
    this.recovering = max(0, this.recovering - dt);
    const auto = pilot || this.recovering > 0;
    const steer = auto ? this.helm(t, boats) : (input?.steer ?? 0);
    this.turn = blend(this.turn, steer, 6.171, dt);
    this.yaw = wrap(this.yaw + this.turn * dt * (0.619 + 0.718 * bound(this.speed / 6.572)));
    this.air(t);
    if (input) {
      if (input.tapped) {
        this.sheet = this.sweet;
        this.launch = 0.723;
      }
      if (abs(input.throttle) > 0.16) this.sheet = bound(this.sheet - input.throttle * dt * 0.766);
    } else {
      const error = [0, 0.198, 0.249, 0.297][this.id];
      this.sheet = blend(this.sheet, bound(this.sweet + error * (0.303 + sin(0.693 * t + this.id * 1.936))), 1.228, dt);
    }
    this.launch = max(0, this.launch - dt);
    this.changing = max(0, this.changing - dt * 1.364);
    this.boom = blend(this.boom, this.tack * (0.084 + 1.211 * this.sheet), 4.59, dt);
    const incidence = abs(wrap(this.windFrom - this.yaw));
    const reach = bound((incidence - 0.231) / 0.51);
    const trim = exp(-13.871 * (this.sheet - this.sweet) ** 2);
    const power = reach * (0.772 + 0.233 * sin(incidence * 1.139 - 0.136)) * (0.53 + 0.47 * trim);
    this.power = blend(this.power, power, 3.317, dt);
    this.swing = blend(this.swing, this.tack * power, 2.42, dt);
    this.heel = blend(this.heel, -0.268 * this.swing + 0.119 * this.turn, 2.98, dt);
    const boatSpeed = 1.421 + this.wind * 0.738 * this.power;
    const efficiency = (1 - 0.197 * abs(this.turn) - 0.174 * this.changing) * (1 - 0.024 * this.id);
    const target = boatSpeed * efficiency;
    this.speed = blend(this.speed, target, target > this.speed ? 0.696 : 1.181, dt);
    const a = this.yaw + this.tack * 0.029;
    this.leeway = blend(this.leeway, 0.047 * (1 - power) * this.wind, 1.214, dt);
    this.x += (sin(a) * this.speed - sin(this.windFrom) * this.leeway) * dt;
    this.z -= (cos(a) * this.speed - cos(this.windFrom) * this.leeway) * dt;
    const x = bound(this.x, 2761, 3380),
      z = bound(this.z, 1411, 1972);
    if (x !== this.x || z !== this.z) {
      this.recovering = 3.831;
      this.x = x;
      this.z = z;
    }
    const along = (x - mark.x) * mark.dz - (z - mark.z) * mark.dx;
    const offset = (x - mark.x) * mark.dx + (z - mark.z) * mark.dz;
    if (
      abs(offset) < gateWidth - 1.066 &&
      ((slip <= 0 && along >= 0) || (slip >= 0 && along <= 0) || abs(along) < 1.217)
    ) {
      this.count++;
      this.time = t;
      this.away = 0;
    } else this.away = along > 0 ? this.away + dt : 0;
  }
}
export class Regatta {
  boats = [0, 1, 2, 3].map((i) => new Dinghy(i));
  get player() {
    return this.boats[0];
  }
  finishTime = 0;
  phase: "ready" | "countdown" | "sailing" | "finish" = "ready";
  elapsed = 0;
  clock = 0;
  pilot = true;
  best = 0;
  place = 1;
  improved = false;
  flash = 0;
  countdown = 0;
  contact = 0;
  manual = 0;
  get active() {
    return this.phase === "sailing";
  }
  get finished() {
    return this.phase === "finish";
  }
  get distance() {
    return this.player.distance;
  }
  reset(record = 0) {
    this.boats = [0, 1, 2, 3].map((i) => new Dinghy(i));
    this.phase = "ready";
    this.clock = this.elapsed = this.flash = this.countdown = this.contact = this.manual = 0;
    this.finishTime = 0;
    this.best = bestSail(record);
    this.improved = false;
    this.place = 1;
    this.pilot = true;
  }
  steer() {
    this.pilot = !this.pilot;
    this.manual = 0;
  }
  tick(input: Control, dt: number) {
    this.clock += dt;
    this.flash = max(0, this.flash - dt);
    this.contact = max(0, this.contact - dt);
    if (this.finished) {
      this.finishTime += dt;
      const t = this.elapsed + this.finishTime;
      if (this.finishTime < 15) for (const ship of this.boats) ship.run(t, dt, undefined, true, this.boats);
    }
    if (this.phase === "ready" || this.finished) {
      if (input.tapped || (this.phase === "ready" && (abs(input.steer) > 0.311 || input.throttle > 0.328))) {
        if (this.finished) this.reset(this.best);
        this.phase = "countdown";
        this.countdown = 3;
      }
      return;
    }
    if (this.phase === "countdown") {
      this.countdown = max(0, this.countdown - dt);
      if (this.countdown > 0) return;
      this.phase = "sailing";
      this.flash = 1.073;
    }
    const boat = this.player,
      passed = boat.count;
    if (abs(input.steer) > 0.164) this.manual = 1.283;
    else this.manual = max(0, this.manual - dt);
    if (boat.recovering > 0) this.manual = 0;
    const steps = Math.ceil(dt * 83.333);
    for (let i = 0; i < steps; i++) {
      const step = dt / steps;
      this.elapsed += step;
      for (const q of this.boats)
        q.run(
          this.elapsed,
          step,
          q.id === 0 ? { ...input, tapped: i === 0 && input.tapped } : undefined,
          q.id !== 0 || (this.pilot && this.manual === 0),
          this.boats,
        );
      for (let a = 0; a < 3; a++)
        for (let b = a + 1; b < 4; b++) {
          const first = this.boats[a],
            second = this.boats[b];
          if (first.done || second.done) continue;
          const d = gap(first, second);
          if (d >= 3.734 || d < 0.0001) continue;
          const f = 0.5 * (3.734 / d - 1);
          const x = (second.x - first.x) * f,
            z = (second.z - first.z) * f;
          first.x -= x;
          first.z -= z;
          second.x += x;
          second.z += z;
          if (first.id === 0 && this.contact <= 0) this.contact = 0.791;
          const attenuation = exp(-step * 1.7);
          first.speed *= attenuation;
          second.speed *= attenuation;
        }
    }
    this.place = 1;
    for (const q of this.boats) if (q.id && q.progress > boat.progress) this.place++;
    if (boat.count > passed) this.flash = 1.268;
    if (boat.done) {
      this.phase = "finish";
      this.improved = !this.best || boat.time < this.best;
      if (this.improved) this.best = boat.time;
    }
  }
}
