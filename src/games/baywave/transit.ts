const north = -1188,
  south = 1282,
  side = 52,
  spine = south - north,
  bend = side * Math.PI;
const rStart = 2214,
  lStart = 2110;
const shore = 972,
  crossing = 2478,
  curve = 61.77;
const span = crossing - shore,
  s = curve * Math.PI,
  terminal = crossing + curve * 2;
const delta = terminal - span - s;
export const tramLength = 2 * (spine + bend);
export const expressLength = 2665 - delta;
export const expressColumns = [1093, 1152, 1372, 1431];
const mod = (a: number, b: number) => a - b * Math.floor(a / b);
const ramp = (a: number, b: number, t: number) => {
  const u = Math.min(1, Math.max(0, (t - a) / (b - a)));
  return u * u * (3 - 2 * u);
};

export function riverTrack(t: number) {
  let d = mod(t, tramLength);
  const y = 14.79;
  if (d < spine) return { x: rStart, y, z: north + d, angle: Math.PI };
  d -= spine;
  if (d < bend) {
    const a = d / side;
    return { x: rStart - side * (1 - Math.cos(a)), y, z: south + side * Math.sin(a), angle: Math.PI + a };
  }
  d -= bend;
  if (d < spine) return { x: lStart, y, z: south - d, angle: 0 };
  const a = (d - spine) / side;
  return { x: lStart + side * (1 - Math.cos(a)), y, z: north - side * Math.sin(a), angle: a };
}
export function expressTrack(d: number) {
  const y = 27.363 - 6.13 * ramp(285, 0, d) - 6.431 * ramp(1300, expressLength - 70, d);
  if (d < span) return { x: d + shore, y, z: -179, angle: Math.PI * 0.5 };
  if (d > span + s) return { x: d + delta, y, z: -179 + curve * 2, angle: Math.PI * 0.5 };
  const a = (d - span) / curve;
  if (a < Math.PI / 2)
    return { x: crossing + curve * Math.sin(a), y, z: -179 + curve * (1 - Math.cos(a)), angle: Math.PI * 0.5 + a };
  const b = Math.PI - a;
  return { x: terminal - curve * Math.sin(b), y, z: -179 + curve * (1 + Math.cos(b)), angle: Math.PI * 0.5 + b };
}
export type Track = typeof riverTrack;
export type TrainPosition = ReturnType<Track>;
export const transitLines = [
  {
    name: "River Tram",
    short: "R",
    color: 0xd0393a,
    ink: "#ff835e",
    track: riverTrack,
    length: tramLength,
    loop: true,
    speed: 26.3,
    dwell: 3.583,
  },
  {
    name: "Bay Express",
    short: "X",
    color: 0x13689a,
    ink: "#41caff",
    track: expressTrack,
    length: expressLength,
    loop: false,
    speed: 38.74,
    dwell: 4.213,
  },
];
function quay(name: string, z: number, east: boolean) {
  const d = east ? z - north : spine + bend + south - z;
  const { x } = riverTrack(d);
  const sign = east ? 1 : -1;
  return { x: x + 8.436 * sign, z, line: 0, name, d, side: sign };
}
function express(name: string, x: number, z: number, sign: number) {
  return { x, z, line: 1, name, d: x - (x >= terminal ? delta : shore), side: sign };
}
const stops = [
  quay("College Marina", -972, true),
  quay("Orchid Street", -551, true),
  quay("Canal Street", -141, true),
  quay("Opera Quay", 539, true),
  quay("Tide Market", 1063, true),
  quay("Golden Coast", 1185, false),
  quay("Jade Quay", 466, false),
  quay("Riverside", 6, false),
  quay("Bricktown", -527, false),
  quay("Castle Walk", -1037, false),
  express("Skyport Shore", 1013, -189.877, -1),
  express("Sailfront", 1504, -168.411, 1),
  express("Crown North", 1741, -171.17, 1),
  express("Canal Street", 2217, -168.419, 1),
  express("East Terminal", 2632, -29.6, 1),
];
const sequence = (line: number) => stops.map((q, i) => (q.line === line ? i : -1)).filter((i) => i >= 0);
export const platforms = stops.map((q, i) => {
  const rail = transitLines[q.line],
    list = sequence(q.line);
  const index = list.indexOf(i),
    next = list[(index + 1) % list.length];
  const code = rail.short + String(index + 1).padStart(2, "0");
  const end = rail.loop ? "Next stop is " + stops[next].name + "." : "Set a stop on the map to choose your direction.";
  const transfer = q.name === "Canal Street" ? " Transfer here for the " + transitLines[1 - q.line].name + "." : "";
  return {
    ...q,
    code,
    title: q.name,
    name: code + " · " + q.name,
    action: "Board " + rail.name,
    detail: rail.name + ". " + end + transfer,
  };
});
const hubs = platforms.map((q) => platforms.findIndex((p) => p.line !== q.line && p.title === q.title));
const footbridge = transitLines.map((_, line) => platforms.findIndex((p, i) => p.line === line && hubs[i] >= 0));
export const eastTerminal = platforms.find((q) => q.title === "East Terminal")!;
function segments(line: number) {
  const route = transitLines[line],
    list = sequence(line);
  if (!route.loop) list.push(...list.slice(1, -1).reverse());
  let total = 0;
  const legs = list.map((from, j) => {
    const to = list[(j + 1) % list.length],
      start = total;
    const a = platforms[from].d,
      b = platforms[to].d;
    const gap = route.loop ? mod(b - a, route.length) : b - a;
    const length = route.length;
    const steps = Math.ceil(Math.abs(gap) / 3.34);
    const stride = Math.abs(gap) / steps,
      sign = Math.sign(gap);
    const times = new Float64Array(steps + 1),
      speeds = new Float64Array(steps + 1);
    const accel = route.loop ? 3.17 : 4.116;
    const limit = (v: number) => Math.sqrt(v * v + 2 * stride * accel);
    for (let i = 1; i < steps; i++) {
      const d = mod(a + i * stride * sign, length);
      const bend = route.loop ? (d > spine && d < length * 0.5) || d > length * 0.5 + spine : d > span && d < span + s;
      speeds[i] = Math.min(limit(speeds[i - 1]), bend ? (route.loop ? 11.523 : 12.49) : route.speed);
    }
    for (let i = steps - 1; i >= 0; i--) speeds[i] = Math.min(speeds[i], limit(speeds[i + 1]));
    for (let i = 1; i <= steps; i++) {
      times[i] = times[i - 1] + (2 * stride) / (speeds[i - 1] + speeds[i]);
    }
    const run = times[steps];
    total += run + route.dwell;
    return { from, to, start, a, length, run, sign, times, speeds, stride };
  });
  return { legs, total };
}

export class Service {
  route;
  private schedule;
  private offset: number;
  stopped = -1;
  next = 0;
  speed = 0;
  direction = 1;
  distance = 0;
  elapsed = 0;
  private now = 0;
  center: TrainPosition;
  constructor(
    public line: number,
    phase = 0,
  ) {
    this.route = transitLines[line];
    this.schedule = segments(line);
    this.offset = this.schedule.total * phase;
    this.center = this.route.track(0);
    this.tick(0);
  }
  board(stop: number, t: number, destination: number) {
    const list = this.schedule.legs;
    const aim = platforms[this.alight(destination)];
    const sign = aim?.line === this.line ? Math.sign(aim.d - platforms[stop].d) : 1;
    const leg = list.find((q) => q.from === stop && q.sign === sign) ?? list.find((q) => q.from === stop)!;
    this.offset = leg.start + this.route.dwell - 2.32 - t;
    this.tick(t);
  }
  alight(target: number) {
    const q = platforms[target];
    if (!q) return -1;
    if (q.line === this.line) return target;
    const hub = footbridge[this.line];
    return hub >= 0 && platforms[hubs[hub]].line === q.line ? hub : -1;
  }
  directions(target: number) {
    const station = this.alight(target);
    if (station < 0) return;
    const path = [this.center];
    const trace = (index: number, a: number, b: number) => {
      const rail = transitLines[index],
        gap = rail.loop ? mod(b - a, rail.length) : b - a;
      const count = Math.ceil(Math.abs(gap) / 12);
      for (let i = 1; i <= count; i++) path.push(rail.track(a + (gap * i) / count));
    };
    const { legs } = this.schedule;
    let from = this.distance;
    if (this.stopped !== station) {
      const i = legs.findLastIndex((leg) => leg.start <= this.now);
      for (let j = 0; j < legs.length; j++) {
        const { to } = legs[(i + j) % legs.length];
        trace(this.line, from, platforms[to].d);
        if (to === station) break;
        from = platforms[to].d;
      }
    }
    const change = station !== target;
    if (change) {
      const other = platforms[hubs[station]];
      path.push(transitLines[other.line].track(other.d));
      trace(other.line, other.d, platforms[target].d);
    }
    return { path, seconds: this.until(station), change, stop: platforms[station] };
  }
  until(station: number) {
    if (this.stopped === station) return 0;
    const { total, legs } = this.schedule;
    let best = total;
    for (const leg of legs) {
      if (leg.from === station) best = Math.min(best, mod(leg.start - this.now, total));
    }
    return best;
  }
  get cab() {
    return this.route.track(this.distance + this.direction * (this.line === 0 ? 12.514 : 23.611));
  }
  tick(t: number) {
    const u = mod(t + this.offset, this.schedule.total);
    this.now = u;
    const leg = this.schedule.legs.findLast((q) => u >= q.start)!;
    const time = u - leg.start - this.route.dwell;
    this.elapsed = time;
    this.stopped = time < 0 ? leg.from : -1;
    this.next = leg.to;
    this.direction = leg.sign;
    const { times, speeds, stride } = leg;
    let lo = 0,
      hi = times.length - 1;
    while (hi > lo + 1) {
      const mid = (hi + lo) >> 1;
      if (times[mid] <= time) lo = mid;
      else hi = mid;
    }
    const dt = Math.max(0, time - times[lo]);
    this.speed = speeds[lo] + ((speeds[hi] - speeds[lo]) * dt) / (times[hi] - times[lo]);
    const progress = stride * lo + 0.5 * dt * (speeds[lo] + this.speed);
    this.distance = mod(leg.a + leg.sign * progress, leg.length);
    this.center = this.route.track(this.distance);
  }
}
export class Transit {
  lines = transitLines.map((_, i) => new Service(i, 0.173 + i * 0.392));
  current = this.lines[0];
  board(stop: number, t: number, target: number) {
    this.current = this.lines[platforms[stop].line];
    this.current.board(stop, t, target);
  }
  tick(t: number) {
    for (const train of this.lines) train.tick(t);
  }
}
