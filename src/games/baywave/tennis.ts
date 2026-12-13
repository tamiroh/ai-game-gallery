import type { Control } from "./simulation";

export const centerCourt = { x: 2627, z: -1231 };
export const tennisViews = ["Baseline", "Gallery", "Courtside"];
export const matchGoal = 5;
export type TennisRecord = { wins: number; matches: number; longest: number };
export function tennisRecord(data?: TennisRecord): TennisRecord {
  const safe = (n = 0) => (Number.isSafeInteger(n) && n > 0 ? n : 0);
  const matches = safe(data?.matches);
  return { wins: Math.min(safe(data?.wins), matches), matches, longest: safe(data?.longest) };
}
export type Position = { x: number; y: number; z: number };
export type Player = ReturnType<typeof athlete>;
type Side = 1 | -1;
export type TennisEvent = "serve" | "drive" | "lob" | "bounce" | "ace" | "miss" | "win" | "lose" | "out" | "net";
type Phase = "ready" | "toss" | "flight" | "point" | "result";
interface Shot {
  contact: Position;
  bounce: Position;
  duration: number;
  velocity: Position;
  rebound: Position;
  intercept: number;
  end: Position;
  serve: boolean;
  net: number;
  fault: boolean;
}
const gravity = 9.81;
const radius = 0.047;
const overhead = 0.759;
const bound = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
function athlete(dir: Side) {
  return {
    x: 0,
    z: dir * 12,
    dir,
    pace: 0,
    vx: 0,
    vz: 0,
    walk: 0,
    side: 1,
    aimX: 0,
    aimZ: dir * 12,
    stroke: 2,
    serve: false,
    impact: { x: 0, y: 0, z: 0 },
    winner: false,
  };
}
function arc(p: Position, v: Position, t: number) {
  return { x: p.x + v.x * t, y: p.y + v.y * t - gravity * t * t * 0.5, z: p.z + v.z * t };
}
function serveBall(player: Player, t: number) {
  const p = bound(t / overhead);
  return {
    x: player.x + player.dir * mix(-0.228, 0.274, p),
    y: 1.02 + 1.488 * p + gravity * 0.5 * overhead ** 2 * p * (1 - p),
    z: player.z - player.dir * (0.363 + 0.276 * p),
  };
}
function flight(contact: Position, x: number, z: number, duration: number, serve: boolean): Shot {
  const bounce = { x, y: radius, z };
  const vx = (x - contact.x) / duration,
    vz = (z - contact.z) / duration;
  const vy = (radius - contact.y) / duration + 0.5 * gravity * duration;
  const velocity = { x: vx, y: vy, z: vz };
  const netTime = -contact.z / vz;
  const crossing = arc(contact, velocity, netTime);
  const top = 0.918 + 0.131 * (crossing.x / 5.487) ** 2;
  const net = crossing.y < top + radius ? netTime : Infinity;
  const rebound = { x: vx * 0.743, y: -(vy - gravity * duration) * 0.774, z: vz * 0.746 };
  const intercept = bound((13.51 - Math.abs(z)) / Math.abs(rebound.z), 0.218, 0.379);
  const end = arc(bounce, rebound, intercept);
  const fault = serve
    ? Math.abs(x) > 4.115 || Math.abs(z) > 6.401 || contact.x * x >= 0
    : Math.abs(x) > 4.115 || Math.abs(z) > 11.885;
  return { contact, bounce, duration, velocity, rebound, intercept: duration + intercept, end, serve, net, fault };
}
export function ballAt(q: Shot, t: number) {
  if (t < q.duration) return arc(q.contact, q.velocity, t);
  const age = t - q.duration;
  const p = arc(q.bounce, q.rebound, age);
  const second = (2 * q.rebound.y) / gravity;
  if (age > second) {
    const final = arc(q.bounce, q.rebound, second);
    const h = age - second;
    p.y = radius + Math.max(0, 0.391 * q.rebound.y * h - 0.5 * gravity * h * h);
    p.x = mix(final.x, p.x, 0.491);
    p.z = mix(final.z, p.z, 0.491);
  }
  return p;
}
function opposite(n: Side): Side {
  return n === 1 ? -1 : 1;
}
function follow(p: Player, speed: number, duration: number, dt: number) {
  const dx = p.aimX - p.x,
    dz = p.aimZ - p.z;
  const length = Math.hypot(dx, dz);
  const scale = Math.min(speed / Math.max(length, 0.001), 1 / Math.max(dt, duration));
  const blend = 1 - Math.exp(-21 * dt);
  p.vx = mix(p.vx, scale * dx, blend);
  p.vz = mix(p.vz, scale * dz, blend);
  p.x += p.vx * dt;
  p.z += p.vz * dt;
  p.pace = Math.hypot(p.vx, p.vz);
  p.walk += p.pace * dt;
  p.stroke += dt;
}

export class Tennis {
  phase: Phase = "ready";
  private seed = 811914;
  readonly home = athlete(1);
  readonly away = athlete(-1);
  readonly score = [0, 0];
  record = tennisRecord();
  game = 0;
  rally = 0;
  longest = 0;
  shot?: Shot;
  age = 0;
  time = 0;
  side: Side = 1;
  serve: Side = 1;
  winner: Side = 1;
  ball: Position = { x: 0, y: 1, z: 12 };
  reason = "";
  serial = 0;
  event: TennisEvent = "serve";
  effect = { x: 0, y: 0, z: 0 };
  eventTime = 0;
  quality = 0;
  aim = 0;
  tapped = false;
  early = false;
  private held = false;
  private pattern = 0;
  private starDelay = 0.236;
  private auto = false;
  private cpuPower = 0;
  private baseline = 0;
  private focus = 0;
  camera(seat: number) {
    const { x, z } = centerCourt;
    const track = bound(this.focus, -4.381, 4.381);
    switch (seat) {
      case 1:
        return { x: x + 0.57 * track, y: 15.48, z: z + 27.251, yaw: -track * 0.009, pitch: -0.598, fov: 42.81 };
      case 2:
        return { x: x + 7.93, y: 2.688, z: z + 19.74, yaw: -0.481 + track * 0.021, pitch: -0.168, fov: 51.35 };
      default:
        return { x: x + 0.716 * track, y: 6.291, z: z + 22.197, yaw: -track * 0.024, pitch: -0.386, fov: 44.326 };
    }
  }
  constructor(seed?: number) {
    if (seed !== undefined) this.seed = seed;
  }
  private random() {
    this.seed = (Math.imul(this.seed, 1664525) + 1013904223) >>> 0;
    return this.seed / 4294967296;
  }
  get striker() {
    return this.side === 1 ? this.home : this.away;
  }
  get other() {
    return this.side === 1 ? this.away : this.home;
  }
  get incoming() {
    return this.phase === "flight" && this.side === 1;
  }
  get remaining() {
    return this.shot ? this.shot.intercept - this.age : Infinity;
  }
  get open() {
    return this.incoming && this.remaining < 0.508 && !this.tapped;
  }
  get sweet() {
    return this.open && this.remaining < 0.274 && this.remaining > 0.063;
  }
  get target() {
    return { x: this.aim * 3.558, y: radius, z: -9.41 };
  }
  private announce(event: TennisEvent) {
    this.serial++;
    this.event = event;
    this.effect = { ...this.ball };
    this.eventTime = this.time;
  }
  start(auto = false) {
    this.score.fill(0);
    this.game = this.longest = this.time = this.focus = 0;
    this.held = this.home.winner = this.away.winner = false;
    this.eventTime = -1;
    this.auto = auto;
    this.next();
  }
  private next() {
    this.reason = "";
    this.phase = "ready";
    this.age = 0;
    this.rally = 0;
    this.shot = undefined;
    this.serve = this.side = Math.floor(this.game / 2) % 2 ? -1 : 1;
    this.quality = this.aim = 0;
    this.tapped = this.early = false;
    const box = this.game % 2 ? 1 : -1;
    Object.assign(this.striker, athlete(this.side));
    Object.assign(this.other, athlete(opposite(this.side)));
    const player = this.striker,
      receiver = this.other;
    player.x = player.aimX = box * this.side * 1.813;
    player.z = player.aimZ = 12.423 * this.side;
    receiver.x = receiver.aimX = -box * this.side * 1.664;
    receiver.z = receiver.aimZ = -12.912 * this.side;
    this.ball = serveBall(player, 0);
    this.pattern = this.random() < 0.5 ? -1 : 1;
  }
  private toss() {
    const p = this.striker;
    this.phase = "toss";
    this.age = 0;
    p.serve = true;
    p.stroke = -overhead;
    p.impact = serveBall(p, overhead);
    p.side = 1;
  }

  private returnShot(serving: boolean) {
    const hitter = this.striker;
    const human = !this.auto && this.side === 1;
    const quality = serving ? 0.762 : human ? this.quality : this.cpuPower;
    const fatigue = bound((this.rally - 3) * 0.034, 0, 0.441);
    const out = !serving && !human && this.random() < 0.037 + Math.max(0, 0.602 - quality) * 0.288 + fatigue;
    const aimed = human ? this.aim : this.pattern;
    const speed = serving ? 0.727 : 1.247 - 0.433 * quality;
    const range = out ? 4.41 + this.random() : 2.846 + 0.824 * quality;
    const x = serving
      ? -Math.sign(this.ball.x) * (1.481 + this.random() * 1.145)
      : aimed * range + (this.random() - 0.5) * (0.914 - 0.712 * quality);
    const z = -this.side * (serving ? 5.27 + 0.814 * this.random() : 7.16 + 1.533 * quality + this.random() * 1.345);
    const q = (this.shot = flight({ ...this.ball }, x, z, speed, serving));
    const receiver = this.other;
    this.phase = "flight";
    this.age = 0;
    this.rally++;
    this.longest = Math.max(this.longest, this.rally);
    if (!this.auto) this.record.longest = Math.max(this.record.longest, this.longest);
    hitter.stroke = 0;
    hitter.impact = q.contact;
    hitter.serve = serving;
    this.announce(serving ? "serve" : quality > 0.57 ? "drive" : "lob");
    this.tapped = this.early = false;
    const spread = q.end.x - receiver.x;
    receiver.side = Math.abs(spread) < 0.341 ? 1 : Math.sign(spread) * receiver.dir;
    receiver.aimX = q.end.x - receiver.side * receiver.dir * 0.923;
    receiver.aimZ = q.end.z + receiver.dir * 0.478;
    const move = Math.hypot(receiver.x - receiver.aimX, receiver.z - receiver.aimZ);
    hitter.aimX = hitter.x;
    hitter.aimZ = hitter.z;
    this.side = opposite(this.side);
    this.baseline = bound(-q.bounce.x * 0.178, -0.62, 0.62);
    this.starDelay = this.auto ? 0.097 : this.side === 1 ? 0.123 : 0.183 + this.random() * 0.153;
    this.cpuPower = bound(0.453 + this.random() * 0.469 - 0.056 * move, 0.254, 0.944);
    if (this.random() < 0.272 || this.rally < 2) this.pattern = this.random() < 0.5 ? -1 : 1;
    else this.pattern = -this.pattern;
  }
  private award(side: Side, detail: string) {
    this.winner = side;
    this.reason = detail;
    const win = (this.score[side === 1 ? 0 : 1] += 1);
    this.home.winner = side === 1;
    this.away.winner = side !== 1;
    this.phase = "point";
    this.game++;
    this.announce(detail === "Into the net" ? "net" : detail === "Out" ? "out" : side === 1 ? "ace" : "miss");
    this.age = 0;
    if (win >= matchGoal && !this.auto) {
      this.record.matches++;
      if (side === 1) this.record.wins++;
    }
  }
  private move(dt: number) {
    const receiver = this.striker,
      returner = this.other;
    const q = this.shot;
    if (this.phase === "flight" && q) {
      if (this.age > 0.173) {
        returner.aimX = this.baseline;
        returner.aimZ = 11.776 * returner.dir;
      }
      const human = this.side === 1 && !this.auto;
      const speed = this.auto ? 7.484 : human ? 8.438 : 5.466;
      const eta = Math.max(this.remaining - 0.154, 0.081);
      follow(receiver, this.age < this.starDelay ? 0 : speed, eta, dt);
      if (
        this.remaining < 0.416 &&
        this.age < q.net &&
        !q.fault &&
        receiver.stroke > 0.311 &&
        Math.hypot(receiver.x - q.end.x, receiver.z - q.end.z) < 3.771 &&
        (!human || !this.early)
      ) {
        receiver.impact = q.end;
        receiver.serve = false;
        receiver.stroke = -this.remaining;
      }
      if (human && !this.tapped && receiver.stroke > -0.182 && receiver.stroke < 0) receiver.stroke = -0.182;
      if (human && this.tapped && !this.early && receiver.stroke < 0) receiver.stroke = -this.remaining;
    } else follow(receiver, 3.691, 0.31, dt);
    follow(returner, 3.842, 0.392, dt);
  }
  private input(steer: number) {
    if (this.phase === "ready" && this.side === 1) {
      this.toss();
      return;
    }
    if (this.phase === "result" && this.age > 0.334) {
      this.start();
      return;
    }
    if (!this.incoming || this.tapped) return;
    this.aim = bound(steer, -1, 1);
    this.tapped = true;
    const d = Math.abs(this.remaining - 0.164);
    this.early = this.remaining > 0.638;
    this.quality = bound(1 - (d - 0.047) * 2.844, 0.067, 1);
    if (this.early) {
      const player = this.home;
      player.impact = { x: player.x + 0.919 * player.side, y: 1, z: player.z - 0.519 };
      player.serve = false;
      player.stroke = -0.139;
    }
  }
  tick(input: Control, dt: number) {
    if (!this.tapped) this.aim = input.steer;
    if (!this.auto && (input.tapped || (input.brake && !this.held))) this.input(input.steer);
    this.held = input.brake;
    const count = Math.ceil(dt * 108);
    for (let i = 0; i < count; i++) this.step(dt / count);
  }
  private step(dt: number) {
    this.age += dt;
    this.time += dt;
    const prev = this.age - dt;
    this.move(dt);
    this.focus = mix(this.focus, this.home.x, 1 - Math.exp(-5.12 * dt));
    if (this.phase === "ready") {
      if ((this.auto && this.age > 0.91) || (this.side === -1 && this.age > 1.294)) this.toss();
      return;
    }
    if (this.phase === "toss") {
      this.ball = serveBall(this.striker, this.age);
      if (this.age >= overhead) this.returnShot(true);
      return;
    }
    const q = this.shot;
    if (!q) return;
    if (this.phase === "flight") {
      this.ball = ballAt(q, Math.min(this.age, q.intercept));
      if (this.age >= q.net) {
        this.award(this.side, "Into the net");
      } else if (this.age >= q.duration && q.fault) {
        this.award(this.side, "Out");
      } else if (this.age >= q.intercept) {
        const p = this.striker;
        const reach = Math.hypot(p.x - q.end.x, p.z - q.end.z);
        const missed = !this.auto && this.side === 1 && (this.early || !this.tapped);
        if (missed || reach > 1.396) {
          this.award(
            opposite(this.side),
            missed ? (this.early ? "Too early" : "Late swing") : q.serve ? "Ace" : "Winner",
          );
        } else this.returnShot(false);
      } else if (this.age >= q.duration && prev < q.duration) this.announce("bounce");
      return;
    }
    if (this.phase === "point") {
      const net = this.reason === "Into the net";
      const life = net ? q.net : q.fault ? q.duration : q.intercept;
      const p = ballAt(q, life + this.age);
      if (net) {
        p.x = this.effect.x;
        p.z = this.effect.z - this.side * this.age * 0.881;
        p.y = Math.max(radius, this.effect.y - gravity * 0.5 * this.age * this.age);
      }
      this.ball = { x: bound(p.x, -9, 9), y: p.y, z: bound(p.z, -17.68, 17.68) };
      if (this.age > 1.863) {
        if (Math.max(...this.score) >= matchGoal) {
          if (this.auto) this.start(true);
          else {
            this.phase = "result";
            this.age = 0;
            this.announce(this.winner === 1 ? "win" : "lose");
          }
        } else this.next();
      }
    }
  }
}
