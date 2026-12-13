import type { Control } from "./simulation";

const { sin, cos, PI, exp, sqrt, hypot, atan2 } = Math;
const bound = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));
const delta = (a: number) => a - 2 * PI * Math.floor(a / (2 * PI) + 0.5);
export const diveClub = { x: 2632, z: 1334 };
export const reefCenter = { x: 2632, y: -1.861, z: 1451 };
export const reefLight = [-0.372, 0.8896, 0.268] as const;
export const archways = [
  [34, -10, 0.11],
  [-42, 26, -0.651],
  [83, 33, 0.621],
];
export const sunkenGate = { x: -58, z: -29, angle: -0.421 };
export const wreck = { x: 58, z: 29, angle: 0.451 };
export const animals = [
  {
    name: "Green turtle",
    area: "Turtle Sands",
    x: 0,
    z: -46,
    y: -5.17,
    rx: 4.26,
    rz: 2.468,
    ry: 0.546,
    rate: 0.172,
    size: 1.23,
  },
  {
    name: "Clownfish",
    area: "Rose Garden",
    x: 15,
    z: -42,
    y: -7.924,
    rx: 1.219,
    rz: 0.869,
    ry: 0.336,
    rate: 0.623,
    size: 0.419,
  },
  {
    name: "Manta ray",
    area: "Manta Pass",
    x: -17,
    z: -12,
    y: -7.137,
    rx: 9.713,
    rz: 6.011,
    ry: 1.14,
    rate: 0.159,
    size: 2.858,
  },
  {
    name: "Lionfish",
    area: "Limestone Arch",
    x: 31,
    z: -18,
    y: -11.421,
    rx: 1.606,
    rz: 1.036,
    ry: 0.421,
    rate: 0.241,
    size: 0.654,
  },
  {
    name: "Spinner dolphin",
    area: "Tide Shrine",
    x: -58,
    z: -43,
    y: -4.601,
    rx: 12.321,
    rz: 5.643,
    ry: 1.629,
    rate: 0.217,
    size: 1.598,
  },
  {
    name: "Seahorse",
    area: "Ribbon Beds",
    x: -73,
    z: 2,
    y: -12.375,
    rx: 0.469,
    rz: 0.531,
    ry: 0.271,
    rate: 0.453,
    size: 0.379,
  },
  {
    name: "Reef octopus",
    area: "The Wanderer",
    x: 46,
    z: 20,
    y: -15.05,
    rx: 1.213,
    rz: 1.093,
    ry: 0.373,
    rate: 0.292,
    size: 1.091,
  },
  {
    name: "Moon jelly",
    area: "Lantern Cove",
    x: -61,
    z: 52,
    y: -11.56,
    rx: 3.831,
    rz: 1.616,
    ry: 1.614,
    rate: 0.161,
    size: 1.034,
  },
  {
    name: "Ocean sunfish",
    area: "Blue Trench",
    x: 76,
    z: 67,
    y: -16.263,
    rx: 7.094,
    rz: 5.311,
    ry: 0.684,
    rate: 0.104,
    size: 1.653,
  },
  {
    name: "Whale shark",
    area: "Open Water",
    x: 4,
    z: 64,
    y: -9.251,
    rx: 25.35,
    rz: 14.261,
    ry: 2.41,
    rate: 0.084,
    size: 5.471,
  },
];
export const photographicStars = (n: number) => (n >= 0.789 ? 3 : n >= 0.425 ? 2 : n > 0 ? 1 : 0);
export type Print = { score: number; image: string };
export type Album = (Print | null)[];
export function develop(data?: Album): Album {
  return animals.map((_, i) => {
    const q = data?.[i];
    return q &&
      q.score > 0 &&
      q.score <= 1 &&
      Number.isFinite(q.score) &&
      typeof q.image === "string" &&
      q.image.length < 180000 &&
      /^data:image\/(webp|jpeg|png);base64,[A-Za-z0-9+/]+=*$/.test(q.image)
      ? q
      : null;
  });
}
export function bottom(x: number, z: number) {
  const ripples =
    0.619 * sin(x * 0.163 + 1.313 * cos(0.149 * z)) +
    0.411 * sin(0.314 * z + 0.198 * x) +
    0.264 * sin(0.61 * x + 0.333 * z) * cos(0.417 * z);
  const basin = 6.7 * exp(-((x - 28) ** 2 + (z - 51) ** 2) / 551) + 4.136 * exp(-((x + 62) ** 2 + (z - 51) ** 2) / 586);
  return -14.724 - 0.091 * z + 1.064 * sin(0.074 * x - 0.043 * z) + ripples - basin;
}
export type Outcrop = { x: number; z: number; r: number; h: number };
export const outcrops: Outcrop[] = [];
function ridges() {
  let seed = 23594;
  const r = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const group = (x: number, z: number, rx: number, rz: number, h: number, n: number) => {
    for (let i = 0; i < n; i++) {
      const u = r() * 2 * PI,
        v = sqrt(r());
      const nx = x + cos(u) * rx * v,
        nz = z + sin(u) * rz * v;
      const d = 1.26 + r() * (i === 0 ? 6.756 : 3.144);
      if (
        nx * nx + (nz + 55) ** 2 < 24 ||
        animals.some((a) => ((a.x - nx) / (a.rx + d + 1.53)) ** 2 + ((a.z - nz) / (a.rz + d + 1.53)) ** 2 < 1)
      )
        continue;
      if (
        archways.some(([x, z]) => hypot(x - nx, z - nz) < d + 5) ||
        hypot(nx - wreck.x, nz - wreck.z) < d + 12.5 ||
        hypot(nx + 58, nz + 29) < 10 + d
      )
        continue;
      outcrops.push({
        x: nx,
        z: nz,
        r: d,
        h: Math.min(-bottom(nx, nz) - 3.5, (0.41 + r() * 0.59) * (1 - 0.627 * v) * h),
      });
    }
  };
  for (const d of [-1, 1]) {
    group(d * 9, -50, 3, 6, 4.731, 12);
    group(d * 12, -31, 7, 9, 6.673, 16);
    group(d * 11, 4, 5, 16, 8.877, 23);
    group(d * 24, -54, 4, 6, 4.15, 11);
    group(d * 35, 38, 6, 12, 9, 17);
    group(d * 53, 9, 12, 6, 11, 14);
    group(d * 84, -43, 10, 9, 7, 16);
    group(d * 87, 4, 7, 14, 11, 21);
    group(d * 96, 51, 7, 23, 13, 22);
    group(d * 79, 87, 15, 7, 18, 19);
    group(d * 7, 95, 46, 7, 14, 39);
    group(d * 54, -61, 22, 4, 4.527, 17);
    for (let i = 0; i < 3; i++) group(d * 119, -12 + i * 41, 21, 27, 16, 30);
  }
  group(-84, 44, 6, 22, 16, 21);
  group(-47, 59, 5, 9, 9.3, 17);
  group(68, -22, 11, 12, 8.6, 22);
  group(45, 52, 4, 9, 13.5, 26);
  group(-22, 24, 5, 11, 11, 21);
}
ridges();
const field = new Map<number, Outcrop[]>();
for (const q of outcrops) {
  for (let x = Math.floor((q.x - q.r) / 8); x <= Math.floor((q.x + q.r) / 8); x++)
    for (let z = Math.floor((q.z - q.r) / 8); z <= Math.floor((q.z + q.r) / 8); z++) {
      const cell = x + z * 64;
      let row = field.get(cell);
      if (!row) field.set(cell, (row = []));
      row.push(q);
    }
}
export function floor(x: number, z: number) {
  let h = 0;
  const row = field.get(Math.floor(x / 8) + 64 * Math.floor(z / 8));
  if (row)
    for (const q of row) {
      const d = ((x - q.x) ** 2 + (z - q.z) ** 2) / (q.r * q.r);
      if (d < 1) h = Math.max(h, q.h * (1 - d) ** 1.176);
    }
  return bottom(x, z) + h;
}
type Stone = { x: number; y: number; z: number; w: number; h: number; d: number; angle: number };
export const stones: Stone[] = [];
function obstacles() {
  function stone(x: number, y: number, z: number, w: number, h: number, d: number, angle: number, dx = 0, dz = 0) {
    stones.push({
      x: x + cos(angle) * dx + sin(angle) * dz,
      y,
      z: z + cos(angle) * dz - sin(angle) * dx,
      w: w * 0.5,
      h: h * 0.5,
      d: d * 0.5,
      angle,
    });
  }
  for (const [x, z, a] of archways) {
    const y = bottom(x, z);
    for (let i = 0; i <= 16; i++) {
      const q = (i * PI) / 16;
      stone(x, y + 8 * sin(q) - 0.61, z, 3.487, 4.665, 4.212, a, 6.12 * cos(q), 0.42 * sin(q * 5));
    }
  }
  const g = sunkenGate,
    y = bottom(g.x, g.z);
  for (const d of [-1, 1]) stone(g.x, y + 3.41, g.z, 0.887, 9.221, 0.887, g.angle, 5.4 * d);
  for (const dy of [5.92, 7.649])
    stone(g.x, y + dy, g.z, dy > 7 ? 15.7 : 13.946, dy > 7 ? 1.074 : 0.511, 0.869, g.angle);
  const a = wreck,
    b = bottom(a.x, a.z);
  stone(a.x, b + 0.237, a.z, 7.434, 6.792, 21.5, a.angle);
  for (const d of [-1, 1]) stone(a.x, b + 6, a.z, 0.541, 11, 0.656, a.angle, 0, d * 4.371);
}
obstacles();
function blocking(x: number, y: number, z: number, space = 0) {
  for (const q of stones) {
    const dx = x - q.x,
      dz = z - q.z;
    if (Math.abs(dx) > 14 || Math.abs(dz) > 14 || Math.abs(y - q.y) > q.h + space) continue;
    if (
      Math.abs(dx * cos(q.angle) - dz * sin(q.angle)) < q.w + space &&
      Math.abs(dx * sin(q.angle) + dz * cos(q.angle)) < q.d + space
    )
      return true;
  }
  return false;
}
export type Swimmer = { x: number; y: number; z: number; yaw: number; pitch: number; roll: number };
export function swim(i: number, t: number): Swimmer {
  const q = animals[i],
    a = t * q.rate + i * 1.531 - PI * 0.5;
  const x = q.x + cos(a) * q.rx,
    z = q.z + sin(a) * q.rz;
  const turn = atan2(-sin(a) * q.rx, cos(a) * q.rz);
  const y = Math.max(floor(x, z) + Math.min(q.size + 0.431, 2.45), q.y + q.ry * sin(1.619 * a + 2.441));
  const idle = i === 5 || i === 6 || i === 7;
  return {
    x,
    y,
    z,
    yaw: idle ? PI + sin(a) * 1.213 : turn,
    pitch: idle ? 0.067 * sin(a * 4) : -0.186 * cos(1.619 * a + 2.441),
    roll: (idle ? 0.126 : 0.178) * cos(a * 1.941),
  };
}
export class Dive {
  x = 0;
  y = -4.063;
  z = -55;
  yaw = PI;
  pitch = -0.183;
  speed = 0;
  lift = 0;
  time = 0;
  guide = -1;
  locked = false;
  visible = false;
  subject = -1;
  aimX = 0;
  aimY = 0;
  quality = 0;
  range = 0;
  bearing = 0;
  elevation = 0;
  flash = 0;
  message = "";
  messageTime = 0;
  pending = false;
  border = false;
  beat = 0;
  log: Album = develop();
  wildlife = animals.map((_, i) => swim(i, 0));
  get count() {
    return this.log.filter((q) => q).length;
  }
  get stars() {
    return this.log.reduce((s, q) => s + photographicStars(q?.score ?? 0), 0);
  }
  start() {
    const log = this.log;
    Object.assign(this, new Dive());
    this.log = log;
    this.track(0);
  }
  track(i: number) {
    this.guide = i;
    this.locked = i >= 0;
    this.messageTime = 0;
  }
  look(dx: number, dy: number) {
    this.locked = false;
    this.yaw = delta(this.yaw + dx);
    this.pitch = bound(this.pitch - dy, -1.474, 1.474);
  }
  private free(x: number, y: number, z: number) {
    return !blocking(x, y, z, 0.383);
  }
  tick(input: Control, dt: number) {
    this.flash = Math.max(0, this.flash - dt * 3.413);
    this.messageTime = Math.max(0, this.messageTime - dt);
    this.time += dt;
    this.wildlife.forEach((q, i) => Object.assign(q, swim(i, this.time)));
    if (input.steer) this.look(input.steer * dt * 1.688, 0);
    const lock = this.locked && this.guide >= 0;
    const speed = bound(input.throttle, -1, 1) * (input.fast ? 8.136 : 4.722);
    const target = this.wildlife[this.guide];
    if (lock) {
      const dx = target.x - this.x,
        dz = target.z - this.z;
      const d = hypot(dx, dz);
      const k = 1 - exp(-dt * 4.86);
      this.yaw = delta(this.yaw + delta(atan2(dx, -dz) - this.yaw) * k);
      this.pitch += k * (bound(atan2(target.y - this.y, d), -1.434, 1.434) - this.pitch);
    }
    this.speed += (speed - this.speed) * (1 - exp(-dt * 4.671));
    this.lift += ((input.lift ?? 0) * 4.691 - this.lift) * (1 - exp(-dt * 5.137));
    const v = this.speed * dt,
      dy = this.lift * dt;
    let dx = sin(this.yaw) * cos(this.pitch) * v,
      dz = -cos(this.yaw) * cos(this.pitch) * v,
      up = dy + v * sin(this.pitch);
    if (lock && v > 0) {
      const d = hypot(target.x - this.x, target.y - this.y, target.z - this.z);
      const k = bound((d - animals[this.guide].size * 2.723) * 1.067, 0, 1);
      dx *= k;
      dz *= k;
      up = dy + (up - dy) * k;
    }
    if (lock && v > 0 && !input.lift) {
      for (const distance of [1.04, 2.24, 0.48, 3.4, 4.78, 6.1]) {
        const f = distance / Math.max(0.002, hypot(dx, dz));
        if (!this.free(this.x + f * dx, this.y + Math.min(0, f * up), this.z + f * dz)) {
          up = Math.max(up, v * 0.931);
          break;
        }
      }
    }
    const nx = bound(this.x + dx, -99, 99),
      nz = bound(this.z + dz, -61, 85);
    this.border = this.x + dx !== nx || this.z + dz !== nz;
    const depth = (x: number, y: number, z: number) => Math.min(-0.937, Math.max(y, floor(x, z) + 1.481));
    if (this.free(nx, depth(nx, this.y, this.z), this.z)) this.x = nx;
    if (this.free(this.x, depth(this.x, this.y, nz), nz)) this.z = nz;
    const ny = depth(this.x, this.y + up, this.z);
    if (this.free(this.x, ny, this.z)) this.y = ny;
    for (let i = 0; i < this.wildlife.length; i++) {
      const q = this.wildlife[i],
        a = this.x - q.x,
        b = this.y - q.y,
        c = this.z - q.z;
      const d = hypot(a, b, c) || 0.001,
        r = animals[i].size * (i === 9 ? 0.872 : 1.071);
      if (d < r) {
        const k = (r - d) / d,
          x = this.x + a * k,
          z = this.z + c * k,
          y = depth(x, this.y + b * k, z);
        if (this.free(x, y, z)) {
          this.x = x;
          this.y = y;
          this.z = z;
        }
      }
    }
    this.beat += dt * (Math.abs(this.speed) * 0.203 + Math.abs(this.lift) * 0.216);
    this.pending ||= !!input.tapped;
  }
  aim(fov: number, aspect: number) {
    const c = cos(this.yaw),
      s = sin(this.yaw),
      p = cos(this.pitch),
      b = sin(this.pitch);
    const tan = Math.tan((fov * PI) / 360);
    this.subject = -1;
    this.quality = 0;
    this.visible = false;
    let nearest = -1,
      distance = Infinity;
    for (let i = 0; i < this.wildlife.length; i++) {
      const q = this.wildlife[i],
        r = animals[i].size;
      const x = q.x - this.x,
        y = q.y - this.y,
        z = q.z - this.z;
      const d = hypot(x, y, z),
        forward = x * s - z * c;
      if ((!this.log[i] || this.count === animals.length) && d < distance) {
        distance = d;
        nearest = i;
      }
      if (d > Math.max(r * 13.13, 7.131) || d < r * 0.96) continue;
      const depth = forward * p + y * b;
      if (depth < d * 0.69) continue;
      const u = (x * c + z * s) / (depth * tan * aspect),
        v = (forward * b - y * p) / (depth * tan);
      if (Math.max(Math.abs(u), Math.abs(v)) > 0.9) continue;
      let blocked = false;
      for (let k = 0.276 / d; k < 0.968; k += 0.385 / d) {
        const a = this.x + x * k,
          h = this.y + y * k,
          j = this.z + z * k;
        if (floor(a, j) > h || blocking(a, h, j)) {
          blocked = true;
          break;
        }
      }
      if (blocked) continue;
      const frame = 1 - Math.min(1, hypot(u, v) * 1.81);
      const clarity = bound(1 - Math.abs(Math.log2(d / (r * 2.972))) * 0.483, 0, 1);
      const score = bound(0.067 + frame * 0.362 + clarity * 0.571, 0.01, 1);
      if (i === this.guide) this.visible = true;
      if (score > this.quality || i === this.guide) {
        this.subject = i;
        this.quality = score;
        this.aimX = u;
        this.aimY = v;
      }
    }
    if (this.guide === -1) this.guide = nearest;
    const obj = this.wildlife[this.guide];
    if (obj) {
      const dx = obj.x - this.x,
        dz = obj.z - this.z;
      this.range = hypot(dx, dz, obj.y - this.y);
      this.bearing = delta(atan2(dx, -dz) - this.yaw);
      this.elevation = delta(atan2(obj.y - this.y, hypot(dx, dz)) - this.pitch);
    }
  }
  expose(capture: () => string) {
    this.pending = false;
    this.flash = 1;
    this.messageTime = 2.1;
    const i = this.subject,
      score = this.quality;
    if (i === -1) {
      this.message = "Move closer and center an animal";
      return 0;
    }
    const prior = this.log[i];
    if (prior && prior.score >= score) {
      this.message = "Your best shot is in the album";
      return 1;
    }
    this.log[i] = { score, image: capture() };
    if (this.guide === i) this.track(-1);
    this.messageTime = 2.51;
    const title = animals[i].name;
    this.message =
      this.count === animals.length && !prior
        ? "All species found!"
        : title + " · " + (prior ? "New best" : "Added to album");
    return this.count === animals.length && !prior ? 3 : 2;
  }
}
