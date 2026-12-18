import { sights } from "./sights";
import { pierAt, pierExit } from "./pier-access";
import { cycleExit } from "./cycleway";
import { riverPass } from "./eastbank";
import { Directions } from "./directions";
import {
  type City,
  type GroundPoint,
  grid,
  mappedPath,
  height,
  clamp,
  dist,
  type Point,
  shore,
  type Region,
  places,
  stops,
  rail,
  mix,
  spawn,
  venues,
} from "./map";
import { helipads, nearestPad } from "./airspace";
import { marinas, nearestMarina } from "./water";
import { spacing, side, size, index, point, waterways } from "./channel";
import { platforms } from "./cable";
import { stations } from "./railway";
import { platforms as transitStops } from "./transit";
import { busStops } from "./cityloop";
import { lift } from "./sky-deck";

export const boardWheel = { x: 175, z: 107 };
export const marinaIndex = 2 + stops.length;
export const cableIndex = marinaIndex + marinas.length;
export const padIndex = cableIndex + platforms.length;
export const busIndex = padIndex + helipads.length;
export const firstBus = places.length + busIndex;
export const transitIndex = busIndex + busStops.length;
export const firstTransit = places.length + transitIndex;
export const tours = [
  { name: "Bay Wheel", ...boardWheel, detail: "Board a gondola to see the port from above.", action: "Ride the wheel" },
  {
    name: "Sky Deck",
    ...lift,
    detail: "Take the lift, then walk around the observation deck.",
    action: "Take the lift",
  },
  ...stops.map((x, i) => ({
    x,
    z: rail,
    name: stations[i],
    detail: "Board the Sky Line and get off at any of its four stops.",
    action: "Board the train",
  })),
  ...marinas.map((m) => ({
    ...m,
    detail: "Take a water scooter across the bay and through the canal. Land at any marina.",
    action: "Take water scooter",
  })),
  ...platforms,
  ...helipads,
  ...busStops.map(({ x, z, name }, i) => ({
    x,
    z,
    name,
    detail: "Ride the open-top City Loop. Next stop is " + busStops[(i + 1) % busStops.length].name + ".",
    action: "Ride City Loop",
  })),
  ...transitStops,
];
export const shopIndex = places.length + tours.length;
export const sightIndex = shopIndex + venues.length;
export const destinations = [...places, ...tours, ...venues, ...sights];
export const mapPin = destinations.length;
export class Channels {
  private map?: Uint8Array;
  private worker?: Worker;
  constructor() {
    try {
      const worker = (this.worker = new Worker(new URL("./channel.worker.ts", import.meta.url), { type: "module" }));
      worker.onmessage = (event: MessageEvent<Uint8Array>) => {
        this.map = event.data;
        this.dispose();
      };
      worker.onerror = () => this.dispose();
    } catch {
      this.dispose();
    }
  }
  get cost() {
    if (!this.map) {
      this.dispose();
      this.map = waterways();
    }
    return this.map;
  }
  dispose() {
    this.worker?.terminate();
    this.worker = undefined;
  }
}
const offsets = [-1, 1, -side, side, side - 1, side + 1, -side + 1, -side - 1];
const shift = 8;
const pageSize = 1 << shift;
const mask = pageSize - 1;
class RoutePage {
  key = 0;
  step = new Int8Array(pageSize);
  price = new Float32Array(pageSize);
}
class RouteScratch {
  private pages: (RoutePage | undefined)[] = new Array(Math.ceil(size / pageSize));
  private pool: RoutePage[] = [];
  private count = 0;
  reset() {
    for (let i = 0; i < this.count; i++) this.pages[this.pool[i].key] = undefined;
    this.count = 0;
    if (this.pool.length > 1024) this.pool.length = 1024;
  }
  page(id: number) {
    const key = id >> shift;
    const existing = this.pages[key];
    if (existing) return existing;
    const slot = this.count++;
    const page = (this.pool[slot] ??= new RoutePage());
    page.key = key;
    page.step.fill(0);
    this.pages[key] = page;
    return page;
  }
}
class Queue {
  data: number[] = [];
  weights: number[] = [];
  push(id: number, wt: number) {
    let i = this.data.length;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.weights[p] <= wt) break;
      this.data[i] = this.data[p];
      this.weights[i] = this.weights[p];
      i = p;
    }
    this.data[i] = id;
    this.weights[i] = wt;
  }
  pop() {
    const id = this.data[0];
    const last = this.data.pop()!,
      rank = this.weights.pop()!;
    if (!this.data.length) return id;
    let i = 0;
    while (true) {
      let j = 2 * i + 1;
      if (j >= this.data.length) break;
      if (j + 1 < this.data.length && this.weights[j + 1] < this.weights[j]) j++;
      if (this.weights[j] >= rank) break;
      this.data[i] = this.data[j];
      this.weights[i] = this.weights[j];
      i = j;
    }
    this.data[i] = last;
    this.weights[i] = rank;
    return id;
  }
}
export class Guide {
  private cost = new Uint8Array(size);
  private land: Directions;
  private sea?: Directions;
  private scratch = new RouteScratch();
  private ranks = new Map<number, Point & { meters: number }>();
  constructor(
    city: City,
    private channels: Channels,
  ) {
    const mark = (o: Region, v: number, pad = 0) => {
      const x0 = Math.ceil((o.x - o.w / 2 - pad) / spacing),
        z0 = Math.ceil((o.z - o.d / 2 - pad) / spacing);
      const x1 = Math.floor((o.x + o.w / 2 + pad) / spacing),
        z1 = Math.floor((o.z + o.d / 2 + pad) / spacing);
      for (let j = z0; j <= z1; j++) {
        const row = (j - grid.north / spacing) * side - grid.west / spacing;
        this.cost.fill(v, row + x0, row + x1 + 1);
      }
    };
    for (const r of shore) mark(r, r.x < -698 ? 34 : 19);
    for (const [a, b] of city.ways)
      mark({ x: (a.x + b.x) / 2, z: (a.z + b.z) / 2, w: Math.abs(a.x - b.x) + 8, d: Math.abs(a.z - b.z) + 8 }, 10);
    for (const [a, b] of city.ways)
      mark({ x: (a.x + b.x) / 2, z: (a.z + b.z) / 2, w: Math.abs(a.x - b.x) + 1, d: Math.abs(a.z - b.z) + 1 }, 9);
    for (const street of city.streets) {
      const w = street.width;
      for (let i = 1; i < street.points.length; i++) {
        const p = street.points[i - 1],
          q = street.points[i];
        const n = Math.ceil(dist(p, q) / spacing);
        for (let j = 0; j <= n; j++) {
          const x = mix(p.x, q.x, j / n),
            z = mix(p.z, q.z, j / n);
          mark({ x, z, w: w * 0.77, d: w * 0.77 }, 10);
          mark({ x, z, w: 2.4, d: 2.4 }, 9);
        }
      }
    }
    for (let x = 2818; x < 3436; x += spacing) {
      for (const [start, end] of [
        [-1284, -368],
        [446, 1376],
      ]) {
        let last = height(x, start - spacing);
        for (let z = start; z < end; z += spacing) {
          const value = height(x, z);
          const id = index(x, z);
          if (this.cost[id] > 10) {
            const grade = Math.max(Math.abs(height(x - spacing, z) - value), Math.abs(value - last)) / spacing;
            this.cost[id] = Math.min(232, 26 + grade * grade * 111);
          }
          last = value;
        }
      }
    }
    for (const lane of city.promenades) {
      if (!mappedPath(lane)) continue;
      const w = Math.max(2.14, lane.width * 1.27);
      for (let j = 1; j < lane.points.length; j++) {
        const a = lane.points[j - 1],
          b = lane.points[j];
        const n = Math.ceil(dist(a, b) / spacing);
        for (let i = 0; i <= n; i++) mark({ x: mix(a.x, b.x, i / n), z: mix(a.z, b.z, i / n), w, d: w }, 11);
      }
    }
    for (const r of city.obstacles) if (r.bottom <= height(r.x, r.z) + 1.7) mark(r, 0, 1.2);
    const start = this.nearest(spawn, this.cost);
    const visited = new Uint8Array(Math.ceil(size / 8));
    let edge = [start],
      next: number[] = [];
    visited[start >> 3] = 1 << (start & 7);
    while (edge.length) {
      for (const cell of edge) {
        for (let j = 0; j < 4; j++) {
          const id = cell + offsets[j];
          const flag = 1 << (id & 7);
          if (this.cost[id] && !(visited[id >> 3] & flag)) {
            visited[id >> 3] |= flag;
            next.push(id);
          }
        }
      }
      edge.length = 0;
      [edge, next] = [next, edge];
    }
    for (let i = 0; i < size; i++) if (!(visited[i >> 3] & (1 << (i & 7)))) this.cost[i] = 0;
    this.land = new Directions(side, this.cost);
  }
  private nearest(p: Point, cost: Uint8Array) {
    for (let r = 0; r < 24; r++) {
      let best = -1,
        score = Infinity;
      for (let dx = -r; dx <= r; dx++)
        for (let dz = -r; dz <= r; dz++) {
          if (Math.abs(dx) !== r && Math.abs(dz) !== r) continue;
          const x = p.x + dx * spacing,
            z = p.z + dz * spacing;
          if (x <= grid.west || x >= grid.west + grid.width || z <= grid.north || z >= grid.north + grid.depth)
            continue;
          const n = index(x, z);
          if (!cost[n]) continue;
          const d = dist(point(n), p);
          if (d < score) {
            score = d;
            best = n;
          }
        }
      if (best >= 0) return best;
    }
    return -1;
  }
  taxi(id: number) {
    const goal = places[id] ?? sights[id - sightIndex];
    if (!goal) return;
    const cached = this.ranks.get(id);
    if (cached) return cached;
    const approach = goal.arrival ?? 0;
    const dx = -Math.sin(approach),
      dz = Math.cos(approach);
    const sample = (radius: number) => {
      const choices = [] as (Point & { score: number })[];
      for (let z = Math.round(goal.z / 2) * 2 - radius; z <= goal.z + radius; z += 2) {
        for (let x = Math.round(goal.x / 2) * 2 - radius; x <= goal.x + radius; x += 2) {
          const cost = this.cost[index(x, z)];
          if (cost !== 9 && cost !== 10 && !(radius > 118 && cost === 11)) continue;
          const u = x - goal.x,
            v = z - goal.z;
          const d = Math.hypot(u, v);
          if (d < 43 || d > radius) continue;
          const score = Math.abs(d - 72) + 12 * (1 - (u * dx + v * dz) / d) + (cost === 11 ? 21 : cost === 10 ? 4 : 0);
          choices.push({ x, z, score });
        }
      }
      return choices.sort((a, b) => a.score - b.score);
    };
    const seen: Point[] = [];
    let best: (Point & { meters: number }) | undefined;
    let minimum = Infinity;
    for (const radius of [118, 240, 464]) {
      for (const p of sample(radius)) {
        if (p.score >= minimum) break;
        if (seen.some((q) => dist(p, q) < 16) || places.some((q) => dist(p, q) < 20)) continue;
        if (
          Math.abs(height(p.x + 1, p.z) - height(p.x - 1, p.z)) > 0.663 ||
          Math.abs(height(p.x, p.z + 1) - height(p.x, p.z - 1)) > 0.663
        )
          continue;
        seen.push(p);
        const route = this.find(p, goal);
        if (route.length < 2) continue;
        let length = 0;
        for (let i = 1; i < route.length; i++) length += dist(route[i - 1], route[i]);
        const loss = p.score + 1.18 * (length - dist(p, goal));
        if (loss < minimum) {
          minimum = loss;
          best = { x: p.x, z: p.z, meters: Math.round(length) };
        }
        if (seen.length >= 9 && best && (best.meters < 166 || seen.length >= 36)) break;
      }
      if (best && (best.meters < 166 || seen.length >= 36)) break;
    }
    if (best) this.ranks.set(id, best);
    return best;
  }
  snap(p: Point) {
    if (!Number.isFinite(p.x) || !Number.isFinite(p.z)) return;
    const n = this.nearest(p, this.cost);
    if (n >= 0) return point(n);
  }
  find(from: GroundPoint, to: Point, afloat = false, flying = false): Point[] {
    if (flying) {
      const pad = helipads[nearestPad(to).id];
      const waypoint = { x: pad.px, z: pad.pz };
      return dist(to, pad) < 1 ? [from, waypoint] : [from, waypoint, ...this.path(pad, to, this.cost)];
    }
    if (!afloat) {
      if (from.overpass) return [{ ...from }, ...this.path(cycleExit(from, to), to, this.cost)];
      const pier = pierAt(from);
      if (pier) return [{ ...from }, ...pierExit(pier, from), ...this.path(marinas[pier.i], to, this.cost)];
      const crossing = from.under ? riverPass(from.x, from.z) : undefined;
      if (crossing !== undefined) {
        const exit = { x: from.x < 2162 ? 2120 : 2204, z: crossing + (to.z >= crossing ? 14 : -14) };
        return [from, ...this.path(exit, to, this.cost)];
      }
      return this.path(from, to, this.cost);
    }
    const landing = marinas[nearestMarina(to, false).id];
    return [...this.path(from, landing.berth, this.channels.cost), ...this.path(landing, to, this.cost)];
  }
  private path(from: Point, to: Point, cost: Uint8Array) {
    const start = this.nearest(from, cost),
      target = this.nearest(to, cost);
    if (start < 0 || target < 0) return [];
    const scratch = this.scratch;
    const first = scratch.page(start);
    first.price[start & mask] = 0;
    first.step[start & mask] = 1;
    const frontier = new Queue();
    frontier.push(start, 0);
    const col = target % side,
      row = Math.floor(target / side);
    const far = Math.abs(col - (start % side)) + Math.abs(row - Math.floor(start / side)) > 140;
    const estimate = far
      ? (cost === this.cost ? this.land : (this.sea ??= new Directions(side, cost))).estimate(target)
      : undefined;
    while (frontier.data.length) {
      const n = frontier.pop();
      if (n === target) {
        const points: Point[] = [to];
        let last = 0;
        for (let k = n; k !== start;) {
          const dir = offsets[Math.abs(scratch.page(k).step[k & mask]) - 1];
          if (dir !== last) points.push(point(k));
          last = dir;
          k -= dir;
        }
        points.push(point(start), { ...from });
        scratch.reset();
        return points.reverse();
      }
      const here = scratch.page(n);
      if (here.step[n & mask] < 0) continue;
      here.step[n & mask] *= -1;
      const base = here.price[n & mask];
      for (let j = 0; j < 8; j++) {
        const off = offsets[j],
          q = n + off;
        if (!cost[q]) continue;
        const page = scratch.page(q);
        const slot = q & mask;
        if (page.step[slot] < 0) continue;
        if (j > 3) {
          const delta = off > 0 ? side : -side;
          if (!cost[n + delta] || !cost[q - delta]) continue;
        }
        const price = base + cost[q] * (j > 3 ? 1.414 : 1);
        if (page.step[slot] && price >= page.price[slot]) continue;
        page.step[slot] = j + 1;
        page.price[slot] = price;
        const u = q % side,
          v = Math.floor(q / side);
        if (estimate) frontier.push(q, price + estimate(u, v));
        else {
          const x = Math.abs(col - u),
            z = Math.abs(row - v);
          frontier.push(q, price + 10.6 * Math.max(x, z) + 4.26 * Math.min(x, z));
        }
      }
    }
    scratch.reset();
    return [];
  }
}
export function lookAhead(path: Point[], distance: number) {
  for (let i = 1; i < path.length; i++) {
    const a = path[i - 1],
      b = path[i],
      d = dist(a, b);
    if (distance <= d && d > 0.001) return { x: mix(a.x, b.x, distance / d), z: mix(a.z, b.z, distance / d) };
    distance -= d;
  }
  return path[path.length - 1];
}
export class Route {
  afloat = false;
  flying = false;
  target = -1;
  path: GroundPoint[] = [];
  meters = 0;
  pin?: Point;
  private anchor = { x: 0, z: 0 };
  private origin = { x: 0, z: 0 };
  private time = -1;
  constructor(readonly guide: Guide) {}
  aim(p: Point, target: number, pin?: Point) {
    this.pin = target === mapPin ? pin : undefined;
    this.target = destinations[target] || this.pin ? target : -1;
    this.time = -10;
    this.step(p, 0, true);
  }
  step(p: GroundPoint, t: number, force = false) {
    if (this.target < 0) {
      this.path = [];
      this.meters = 0;
      return;
    }
    if (!!this.path[0]?.overpass !== !!p.overpass) force = true;
    if (!this.flying && !force && t - this.time > 0.227 && dist(p, this.origin) > (this.meters < 186 ? 0.36 : 2.12)) {
      const a = this.anchor,
        b = this.path[1];
      if (!b || t - this.time > (this.meters < 186 ? 1.283 : 8.321)) force = true;
      else {
        const x = b.x - a.x,
          z = b.z - a.z;
        const u = clamp(((p.x - a.x) * x + (p.z - a.z) * z) / Math.max(0.01, x * x + z * z));
        force = Math.hypot(p.x - a.x - x * u, p.z - a.z - z * u) > (this.meters < 186 ? 1.729 : 3.37);
      }
    }
    if (force) {
      this.origin = { ...p };
      this.anchor = { ...p };
      this.path = this.guide.find(p, this.pin ?? destinations[this.target], this.afloat, this.flying);
      this.time = t;
    }
    if (this.path.length) {
      while (!this.flying && this.path.length > 2) {
        const b = this.path[1],
          c = this.path[2];
        const forward = (p.x - b.x) * (c.x - b.x) + (p.z - b.z) * (c.z - b.z);
        const distance = dist(p, b);
        if (distance > 3.33 || (distance > 1.564 && forward <= 0)) break;
        this.anchor = b;
        this.path.splice(1, 1);
      }
      this.path[0] = { ...p };
    }
    this.meters = 0;
    for (let i = 1; i < this.path.length; i++) this.meters += dist(this.path[i - 1], this.path[i]);
  }
  bend(p: Point, yaw: number) {
    if (!this.path.length) return 0;
    const q = this.flying && this.path[1] ? this.path[1] : lookAhead(this.path, clamp(this.meters * 0.54, 6, 27));
    return Math.atan2(q.x - p.x, p.z - q.z) - yaw;
  }
}
