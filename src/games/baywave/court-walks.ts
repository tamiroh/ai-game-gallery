import { promenadeRadius } from "./garden-plan";
import { Fx, type Kit, type V } from "./kit";
import { type Point, type Street, dist } from "./map";
import type { Scenery } from "./scenery";
import type { Front } from "./tenements";
import type { Lot } from "./streetlife";

export interface CityBlock extends Point {
  width: number;
  depth: number;
  seed: number;
}
export interface Courtyard extends CityBlock {
  w: number;
  d: number;
  theme: Front["style"];
  lawn: boolean;
  park: boolean;
  lot?: Lot;
}
const palette = {
  cafe: [0xd2a379, 0xffdcaa, 0xa55334],
  garden: [0xeac496, 0xfce9be, 0x477790],
  houses: [0xc99b75, 0xfbe1b3, 0x6f5449],
  masonry: [0xb67859, 0xe7c59a, 0x5a4c53],
  modern: [0xd4ccb3, 0xf7ecd8, 0x447786],
  row: [0xe1ba93, 0xffe4b6, 0x965134],
  theatre: [0xb99286, 0xf1c49e, 0x4a3a5d],
  wharf: [0xc49f87, 0xffddaa, 0x257381],
};
const { PI, sin, cos } = Math;
const routeWidth = 2.57;

function approach(s: Scenery, q: Courtyard, side: number, start: number, w: number, fx: Fx) {
  const a = side * PI * 0.5,
    dx = Math.round(sin(a)),
    dz = Math.round(cos(a));
  const end = (dx ? q.width : q.depth) * 0.5 - 6.415;
  const [ground, rim, border] = palette[q.theme];
  const length = end - start;
  const m = start + length * 0.5;
  s.kit.local(q.x, 0, q.z, a, () => {
    const k = s.kit;
    const y = dx ? 0.018 : 0.023;
    k.flat(0, y, m, w + 0.506, length, ground, fx);
    for (const d of [-1, 1]) {
      k.flat((w * 0.5 + 0.086) * d, y + 0.007, m, 0.323, length, rim, Fx.tile);
      k.flat((w * 0.5 - 0.136) * d, y + 0.008, m, 0.133, length, border, Fx.tile);
    }
    const door = end - 7.33;
    k.flat(0, 0.034, door, w - 0.278, 0.516, rim, Fx.tile);
    for (let j = -2; j <= 2; j++) k.flat(j * w * 0.163, 0.04, door, 0.22, 0.22, border, Fx.tile);
  });
  if (start > 0)
    s.city.promenade(q.x + dx * start, q.z + dz * start, q.x + dx * end, q.z + dz * end, routeWidth, 1.761);
}

function circuit(s: Scenery, q: Courtyard, rx: number, rz: number, r: number, half: number, fx: Fx) {
  const [ground, rim, border] = palette[q.theme];
  const k = s.kit;
  const points: Point[] = [];
  let length = 0;
  type Edge = (offset: number) => V;
  const edges: Edge[] = [];
  const corners = Math.ceil((r * PI * 0.5) / 1.34);
  for (let i = 0; i < 4; i++) {
    const x = q.x + (i === 0 || i === 1 ? 1 : -1) * (rx - r);
    const z = q.z + (i === 1 || i === 2 ? 1 : -1) * (rz - r);
    for (let j = 0; j <= corners; j++) {
      const a = (i + j / corners) * PI * 0.5;
      edges.push((t) => [x + sin(a) * (r + t), 0.036, z - cos(a) * (r + t)]);
    }
  }
  for (let i = 0; i < edges.length; i++) {
    const a = edges[i],
      b = edges[(i + 1) % edges.length];
    const from = { x: a(0)[0], z: a(0)[2] },
      to = { x: b(0)[0], z: b(0)[2] };
    const span = dist(from, to);
    if (span < 0.001) continue;
    length += span;
    points.push(from);
    k.quad(a(-half), b(-half), b(half), a(half), ground, fx);
    k.quad(a(half), b(half), b(half + 0.24), a(half + 0.24), rim, Fx.tile);
    k.quad(a(-half - 0.203), b(-half - 0.203), b(-half), a(-half), border, Fx.tile);
  }
  points.push(points[0]);
  const count = Math.ceil(length / 0.847),
    path: Point[] = [];
  let j = 0,
    start = 0,
    d = dist(points[0], points[1]);
  for (let step = 0; step < count; step++) {
    const target = (length * step) / count;
    while (target > start + d) {
      start += d;
      j++;
      d = dist(points[j], points[j + 1]);
    }
    const a = points[j],
      b = points[j + 1],
      t = (target - start) / d;
    path.push({ x: a.x + (b.x - a.x) * t, z: a.z + (b.z - a.z) * t });
  }
  path.push(path[0]);
  s.city.promenades.push({ points: path, length, width: routeWidth, major: false });
}

export function aroundCourt({ points }: Street, phase: number, offset: number) {
  const n = points.length - 1,
    u = n * (phase - Math.floor(phase));
  const i = Math.floor(u),
    t = u - i;
  const a = points[(i + n - 1) % n],
    b = points[i],
    c = points[i + 1];
  const p = (1 - t) ** 2 * 0.5,
    q = t * t * 0.5;
  const x = b.x + p * (a.x - b.x) + q * (c.x - b.x);
  const z = b.z + p * (a.z - b.z) + q * (c.z - b.z);
  const angle = Math.atan2((b.x - a.x) * (1 - t) + (c.x - b.x) * t, (b.z - a.z) * (1 - t) + (c.z - b.z) * t);
  const uX = sin(angle),
    uZ = cos(angle);
  return { x: x + uZ * offset, z: z - uX * offset, sin: uX, cos: uZ, angle };
}

function crossing(k: Kit, x: number, z: number, [ground, rim, border]: number[]) {
  k.flat(x, 0.034, z, 5.346, 5.346, border, Fx.tile);
  k.flat(x, 0.041, z, 5.104, 5.104, rim, Fx.tile);
  k.flat(x, 0.047, z, 4.746, 4.746, ground, Fx.tile);
  k.local(x, 0.055, z, PI / 4, () => {
    k.flat(0, 0, 0, 2.828, 2.828, rim, Fx.tile);
    k.flat(0, 0.009, 0, 2.511, 2.511, border, Fx.tile);
    k.flat(0, 0.019, 0, 1.331, 1.331, rim, Fx.tile);
  });
}

export function courtWalks(s: Scenery, q: Courtyard) {
  const { lot, x, z, park, theme } = q;
  const wheel = lot?.kind === "parking";
  const rx = park ? promenadeRadius : lot ? lot.w * 0.5 + 3.662 : 0;
  const rz = park ? rx : lot ? lot.d * 0.5 + 3.662 : 0;
  const paving =
    theme === "masonry" || theme === "cafe"
      ? Fx.cobble
      : theme === "modern" || theme === "theatre"
        ? Fx.tile
        : Fx.stone;
  const r = park ? rx : wheel ? 2.856 : lot?.kind === "garden" ? 5.123 : 4.113;
  const w = park ? 4.361 : wheel ? 3.848 : 3.727;
  const first = s.city.promenades.length;
  for (let i = 0; i < 4; i++) approach(s, q, i, i % 2 ? rx : rz, w, paving);
  if (rx) circuit(s, q, rx, rz, r, w * 0.5, paving);
  else {
    crossing(s.kit, x, z, palette[theme]);
    const a = q.width * 0.5 - 6.415,
      b = q.depth * 0.5 - 6.415;
    s.city.promenade(x - a, z, x + a, z, routeWidth, 1.761);
    s.city.promenade(x, z - b, x, z + b, routeWidth, 1.761);
  }
  for (let i = first; i < s.city.promenades.length; i++) s.city.promenades[i].courtyard = true;
  s.city.courtyards.push(q);
  return { rx, rz };
}
