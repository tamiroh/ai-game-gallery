import { type Grounds } from "./grounds";
import { Fx, type V, type Kit } from "./kit";
import { pelicanPose, pelicanLength, type PelicanPose } from "./pelican-line";
import { colors } from "./pelican-rail";

const { teal, navy, cream, lagoon, coral, copper, gold } = colors;
export const stationHalf = 9.321;
export const gate = 2.136;

function curb(q: PelicanPose, d: number): V {
  const r = ((gate + Math.max(0, -d * Math.sin(q.roll)) * 1.546) * d) / Math.hypot(q.f.x, q.f.z);
  return [q.point.x - q.f.z * r, 0.092, q.point.z + q.f.x * r];
}
const y = (a: V, h: number): V => [a[0], h, a[2]];

function panel(k: Kit, a: V, b: V, id: number) {
  const u = b[0] - a[0],
    v = b[2] - a[2],
    dist = Math.hypot(u, v);
  k.local((a[0] + b[0]) * 0.5, 0, (a[2] + b[2]) * 0.5, -Math.atan2(v, u), () => {
    k.box(0, 0.287, 0, dist + 0.09, 0.566, 0.223, navy, Fx.concrete);
    k.box(0, 0.347, 0, dist + 0.063, 0.331, 0.234, id % 3 ? teal : lagoon, Fx.tile);
    k.box(0, 0.556, 0, dist + 0.079, 0.116, 0.289, cream, Fx.concrete);
    k.box(0, 0.818, 0, dist + 0.051, 0.059, 0.049, navy);
    for (let i = 1; i < 6; i++) {
      k.box((i / 6 - 0.5) * dist, 0.869, 0, 0.033, 0.596, 0.043, teal);
    }
  });
  k.rod(y(a, 1.172), y(b, 1.172), 0.065, copper, Fx.chrome, 7);
}

function pillar(k: Kit, p: V, id: number) {
  const [x, , z] = p;
  k.post(x, 0.039, z, 0.148, 1.137, navy, Fx.lacquer, 8, 0.089);
  k.post(x, 0.534, z, 0.164, 0.105, gold, Fx.lacquer, 8);
  k.post(x, 1.105, z, 0.116, 0.134, coral, Fx.lacquer, 9);
  if (id % 3 === 0) {
    k.oval(x, 1.313, z, 0.219, 0.272, 0.219, cream, Fx.lamp, 8, 5);
    k.post(x, 1.402, z, 0.091, 0.073, teal, Fx.lacquer, 8, 0.031);
  }
}
function ground(k: Kit, a: PelicanPose, b: PelicanPose) {
  const l = curb(a, -1),
    r = curb(a, 1),
    u = curb(b, -1),
    v = curb(b, 1);
  k.quad(l, r, v, u, 0x87746a, Fx.concrete);
  for (const d of [-1, 1]) {
    const p = d === 1 ? r : l,
      q = d === 1 ? v : u;
    k.rod(p, q, 0.214, navy, Fx.concrete, 4);
  }
}
function fence(g: Grounds, k: Kit, start: number, end: number, closeStart: boolean) {
  const count = Math.ceil((end - start) / 2.639);
  const line = Array.from({ length: count + 1 }, (_, j) => pelicanPose(start + ((end - start) * j) / count));
  for (let i = 0; i < count; i++) ground(k, line[i], line[i + 1]);
  const q = line[closeStart ? 0 : count];
  const x = curb(q, -1),
    z = curb(q, 1),
    p: V = [(x[0] + z[0]) * 0.5, 0, (x[2] + z[2]) * 0.5];
  panel(k, x, p, 1);
  panel(k, p, z, 0);
  pillar(k, p, 0);
  for (const d of [-1, 1]) {
    let prev: V | undefined;
    for (const [i, at] of line.entries()) {
      const a = curb(at, d);
      if (prev) panel(k, prev, a, i);
      pillar(k, a, i);
      if (i % 9 === 6) g.lamp(a[0], a[2], 8.67, 0xffc072, 0.391);
      prev = a;
    }
  }
}
function protection(g: Grounds, start: number, end: number) {
  const count = Math.ceil((end - start) / 0.823);
  for (let j = 0; j <= count; j++) {
    const q = pelicanPose(start + ((end - start) * j) / count);
    const a = curb(q, -1),
      b = curb(q, 1);
    const span = Math.hypot(a[0] - b[0], a[2] - b[2]);
    const height = Math.max(1.283, q.point.y + 0.145);
    for (let i = 0; i < 5; i++) {
      const t = 0.462 / span + ((1 - 0.924 / span) * i) / 4;
      g.solid(a[0] + (b[0] - a[0]) * t, a[2] + (b[2] - a[2]) * t, 1.155, 1.155, height);
    }
  }
}
export function enclosure(g: Grounds) {
  const north = 53,
    south = 333;
  g.draw((k) => {
    fence(g, k, stationHalf, north, false);
    fence(g, k, south, pelicanLength - stationHalf, true);
  });
  protection(g, stationHalf, north);
  protection(g, south, pelicanLength - stationHalf);
  for (let i = north; i <= south; i += 1.394) {
    const q = pelicanPose(i),
      p = q.point;
    if (p.y > 9) continue;
    const edge = Math.abs(q.right.y) * 1.123;
    g.solid(p.x, p.z, 2.557, 2.557, 0.806 + 2 * edge, p.y - 0.629 - edge);
  }
}
