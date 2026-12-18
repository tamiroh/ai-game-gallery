import { reservedEnd } from "./square-sites";
import { artists, birdBath, pondRiders } from "./courtyard-arts";
import {
  bistro,
  canopy,
  flowerBench,
  harvest,
  laundry,
  libraryBench,
  noticeBoard,
  terrace,
  tuneUp,
  type Furniture,
} from "./court-furniture";
import { Fx, pick } from "./kit";
import { courtGrove, steppingStones } from "./court-planting";
import type { Planting } from "./planting";
import { dice, type City, type Region } from "./map";
import type { Courtyard } from "./court-walks";
import type { Scenery } from "./scenery";

const furniture = {
  artists,
  birdBath,
  pondRiders,
  bistro,
  canopy,
  flowerBench,
  harvest,
  laundry,
  libraryBench,
  noticeBoard,
  terrace,
  tuneUp,
};
type Corner = keyof typeof furniture;
type CornerPosition = Region & { side: number; dx: number; dz: number; seed: number; kind: Corner; approach: number };

const mixes: Record<Courtyard["theme"], Corner[]> = {
  masonry: ["artists", "bistro", "libraryBench", "noticeBoard", "flowerBench", "tuneUp", "canopy", "birdBath"],
  garden: ["birdBath", "harvest", "canopy", "flowerBench", "libraryBench", "bistro", "artists"],
  houses: ["pondRiders", "laundry", "harvest", "flowerBench", "birdBath", "libraryBench"],
  row: ["laundry", "pondRiders", "libraryBench", "bistro", "harvest", "flowerBench", "canopy"],
  cafe: ["artists", "bistro", "canopy", "libraryBench", "flowerBench", "noticeBoard"],
  modern: ["pondRiders", "canopy", "noticeBoard", "bistro", "libraryBench", "flowerBench", "birdBath"],
  theatre: ["artists", "noticeBoard", "bistro", "flowerBench", "canopy", "libraryBench"],
  wharf: ["tuneUp", "flowerBench", "libraryBench", "noticeBoard", "bistro", "pondRiders", "birdBath"],
};

function verge(q: Courtyard, along: number, across: number, offset: number) {
  const wheel = q.lot?.kind === "parking";
  const radius = wheel ? 2.856 : q.lot?.kind === "garden" ? 5.123 : 4.113;
  const gap = wheel ? 2.295 : 2.237;
  const span = Math.max(0, offset - 0.792 - (across - radius));
  const reach = (radius + gap) ** 2 - span * span;
  return reach > 0 ? along - radius + Math.sqrt(reach) : gap;
}

function spot(city: City, q: Courtyard, kind: Corner, dx: number, dz: number, seed: number, rx: number, rz: number) {
  const item = furniture[kind],
    r = dice(seed + 80137);
  let best: CornerPosition | undefined;
  let high = -100;
  for (const turn of [false, true]) {
    const w = turn ? item.d : item.w,
      d = turn ? item.w : item.d;
    const side = turn ? -dx : dz > 0 ? 2 : 0;
    const xMin = w * 0.5 + 3.52,
      zMin = d * 0.5 + 3.52;
    const xSpan = q.w * 0.5 - 0.91 - w * 0.5 - xMin,
      zSpan = q.d * 0.5 - 0.863 - d * 0.5 - zMin;
    if (xSpan < 0 || zSpan < 0) continue;
    for (let i = 0; i < 5; i++)
      for (let j = 0; j < 6; j++) {
        const u = xMin + (xSpan * i) / 4,
          v = zMin + (zSpan * j) / 5;
        if (u - w * 0.5 < rx + 3.13 && v - d * 0.5 < rz + 3.14) continue;
        const col = { x: q.x + dx * u, z: q.z + dz * v, w, d };
        if (city.occupied(col, 1.643)) continue;
        const lateral = turn ? v : u;
        const approach = (turn ? u - w * 0.5 : v - d * 0.5) - 0.25 - verge(q, turn ? rx : rz, turn ? rz : rx, lateral);
        const run = approach + (turn ? w : d);
        const path = turn
          ? { x: col.x - dx * run * 0.5, z: col.z, w: approach, d: 1.637 }
          : { x: col.x, z: col.z - dz * run * 0.5, w: 1.637, d: approach };
        if (approach < 0.436 || city.occupied(path, 0.348)) continue;
        const view = kind === "terrace" ? Math.max(0, lateral - (turn ? rz : rx) + 1.721) * 0.259 : 0;
        const target =
          r() - 0.158 * Math.abs(i - 2) - 0.101 * Math.abs(j - 2.74) - view - 0.078 * Math.abs(approach - 3.918);
        if (target < high) continue;
        high = target;
        best = { ...col, side, dx, dz, seed, kind, approach };
      }
  }
  return best;
}

export function cornerPlan(city: City, q: Courtyard, rx: number, rz: number) {
  const keys: CornerPosition[] = [];
  const lot = q.lot;
  if (!lot) return keys;
  const random = dice(q.seed + 655987),
    mix = mixes[q.theme];
  const reserved = reservedEnd(q);
  const feature: Partial<Record<typeof lot.kind, Corner>> = {
    bicycles: "tuneUp",
    court: "terrace",
    lunch: "bistro",
    garden: "canopy",
  };
  const kinds = mix.slice();
  const home = q.theme === "row" || q.theme === "houses";
  const chosen = feature[lot.kind] ?? (home ? "laundry" : undefined);
  const start = Math.floor(random() * 4);
  for (let i = 0; i < 4; i++) {
    const index = (i + start) % 4,
      dx = index < 2 ? 1 : -1,
      dz = index === 0 || index === 3 ? -1 : 1;
    if (dz === reserved) continue;
    if (keys.length > 1 && q.lawn && random() < 0.321) continue;
    const seed = 1 + Math.floor(random() * 41171769);
    const options: Corner[] = [];
    if (chosen && !keys.some((a) => a.kind === chosen)) options.push(chosen);
    const first = Math.floor(random() * kinds.length);
    options.push(...kinds.slice(first), ...kinds.slice(0, first), "flowerBench");
    for (const kind of new Set(options)) {
      if (kind === "terrace" && keys.some((q) => q.kind === "terrace")) continue;
      const p = spot(city, q, kind, dx, dz, seed, rx, rz);
      if (!p) continue;
      keys.push(p);
      if (kinds.includes(kind)) kinds.splice(kinds.indexOf(kind), 1);
      break;
    }
  }
  return keys;
}

function install(s: Scenery, p: CornerPosition) {
  const { x, z, seed, side, w, d } = p;
  const item: Furniture = furniture[p.kind];
  const theta = side * Math.PI * 0.5,
    flip = Math.abs(side) === 1;
  const c = Math.round(Math.cos(theta)),
    n = Math.round(Math.sin(theta));
  const tint = pick(dice(seed + 8766), [0xa93f34, 0x126764, 0xe79425, 0x244d77, 0x734674, 0x639437]);
  const y = item.floor ? 0.038 : 0.017;
  steppingStones(s.kit, p, c, n);
  if (item.floor) {
    s.kit.flat(x, 0.017, z, w + 0.346, d + 0.343, 0xab8768, Fx.stone);
    s.kit.flat(
      x,
      y,
      z,
      w,
      d,
      item.floor === Fx.deck
        ? 0xbf814e
        : item.floor === Fx.cobble
          ? 0xc9a17e
          : item.floor === Fx.rubber
            ? 0xd47c39
            : 0xd3ba91,
      item.floor,
    );
  }
  for (const [u, v, a, b, h] of item.blocks)
    s.city.solid(x + u * c + v * n, z + v * c - u * n, flip ? b : a, flip ? a : b, h);
  if (item.lamp) {
    const [u, v] = item.lamp;
    s.view.lamps.lamp(x + u * c + v * n, z + v * c - u * n, 8.162, 0xffc580, 0.432);
  }
  s.detail(x, z, w + d > 10 ? 141 : 112, (k) => k.local(x, y, z, theta, () => item.draw(k, seed, tint)));
}

export function courtyardLife(s: Scenery, trees: Planting, q: Courtyard, rx: number, rz: number) {
  if (!q.lot) return;
  const props = cornerPlan(s.city, q, rx, rz);
  for (const p of props) install(s, p);
  const reserve = reservedEnd(q);
  courtGrove(s, trees, q, rx, rz, props, reserve);
}
