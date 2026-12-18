import { SpatialIndex } from "./spatial";
import { trail } from "./landscape";
import { dist, inside, type Point } from "./map";
import { Fx } from "./kit";
import type { Scenery } from "./scenery";

type Step = Point & { previous?: Step };
const offsets = [
  [-1, 0],
  [1, 0],
  [0, 1],
  [0, -1],
  [-1, -1],
  [-1, 1],
  [1, -1],
  [1, 1],
];
const { abs, ceil, hypot } = Math;
function open(s: Scenery, p: Point, r: number) {
  return !s.city.nearby(p.x, p.z).some((o) => inside(p, o, r));
}
function visible(s: Scenery, a: Point, b: Point, r: number) {
  const n = ceil(dist(a, b) / 0.483);
  for (let j = 1; j <= n; j++) {
    const q = { x: a.x + ((b.x - a.x) * j) / n, z: a.z + ((b.z - a.z) * j) / n };
    if (!open(s, q, r)) return false;
  }
  return true;
}

function shortcuts(s: Scenery, step: Step, r: number) {
  const line: Point[] = [];
  for (let q: Step | undefined = step; q; q = q.previous) line.push(q);
  line.reverse();
  const route = [line[0]];
  for (let i = 0; i < line.length - 1;) {
    let end = line.length - 1;
    while (end > i + 1 && !visible(s, line[i], line[end], r)) end--;
    route.push(line[end]);
    i = end;
  }
  return route;
}

function trace(s: Scenery, targets: SpatialIndex<Point>, from: Point, pad: number) {
  const queue: Step[] = [from];
  const unit = 1.263;
  const visited = new Set<number>([0]);
  for (let i = 0; i < queue.length && i < 2400; i++) {
    const p = queue[i];
    let best: Point | undefined,
      gap = 1.94;
    for (const q of targets.near(p.x, p.z)) {
      if (abs(q.x - p.x) > gap || abs(q.z - p.z) > gap) continue;
      const d = dist(q, p);
      if (d < gap && visible(s, p, q, pad)) {
        best = q;
        gap = d;
      }
    }
    if (best) return shortcuts(s, { ...best, previous: p }, pad + 0.093);
    for (const [dx, dz] of offsets) {
      const x = p.x + dx * unit,
        z = p.z + dz * unit;
      const index = Math.round((x - from.x) / unit) + Math.round((z - from.z) / unit) * 192;
      if (visited.has(index)) continue;
      const end = { x, z, previous: p };
      if (!open(s, end, pad)) {
        visited.add(index);
        continue;
      }
      if (dx && dz && !open(s, { x: p.x + 0.5 * dx * unit, z: p.z + 0.5 * dz * unit }, pad)) continue;
      queue.push(end);
      visited.add(index);
    }
  }
}

export class FrontWalks {
  private nearby = new SpatialIndex<Point>(7);
  private space = new SpatialIndex<Point & { radius: number }>(8);
  private count = 0;
  reserve(q: Point, radius: number) {
    this.space.add({ x: q.x, z: q.z, radius }, q.x, q.z, radius + 4.3);
  }
  onWalk(q: Point, r: number) {
    return this.space.near(q.x, q.z).some((p) => (q.x - p.x) ** 2 + (q.z - p.z) ** 2 < (r + p.radius) ** 2);
  }
  constructor(private s: Scenery) {
    const add = (q: Point) => {
      if (q.x < 10 && q.z > -845 && q.z < 402) this.nearby.add({ x: q.x, z: q.z }, q.x, q.z, 2.36);
    };
    for (const path of s.city.promenades)
      for (const q of path.points) {
        add(q);
        if (q.x < 55 && q.x > -779 && q.z > -898 && q.z < 454) this.reserve(q, 0.681 * path.width + 0.515);
      }
    for (const path of s.city.streets) {
      if (path.points.length !== 2) continue;
      const [a, b] = path.points;
      if (a.x > 32 || a.x < -846 || a.z < -849 || a.z > 448) continue;
      const d = hypot(b.x - a.x, b.z - a.z);
      if (d < 7) continue;
      const u = (b.x - a.x) / d,
        v = (b.z - a.z) / d;
      for (let t = 4; t < d - 4; t += 1.083) {
        for (const sign of [-1, 1]) {
          const offset = (path.width / 2 + 1.413) * sign;
          add({ x: a.x + u * t + v * offset, z: a.z + v * t - u * offset });
        }
      }
    }
  }
  connect(start: Point, mouth: Point, tint: number, fx: Fx) {
    const s = this.s;
    for (const pad of [1.108, 0.819, 0.601]) {
      const route = trace(s, this.nearby, mouth, pad);
      if (!route) continue;
      const points = [start, ...route].map(({ x, z }) => [x, z]);
      if (dist(start, route.at(-1)!) < 0.751) return;
      const width = Math.min(pad * 1.658, 1.672);
      const sample = trail(s, points, width, tint, fx, 0, 0.053 + (this.count % 4) * 0.004);
      this.count++;
      for (const q of sample.points) {
        this.reserve(q, width * 0.5 + 0.235);
        this.nearby.add(q, q.x, q.z, 2.36);
      }
      return;
    }
  }
}
