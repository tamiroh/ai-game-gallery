import type { Progress } from "./districts";
import { SpatialIndex, regions } from "./spatial";
import { busStops } from "./cityloop";
import { doorsteps } from "./doorsteps";
import { chooseEntrance } from "./front-gardens";
import { neighborhoods } from "./neighborhoods";
import { along, type Avenue, type BuildingZone } from "./avenues";
import { develop, dimensions, type Lot, type Amenity } from "./streetlife";
import { facade, frontage, type Parcel } from "./facades";
import { Fx, Kit, pick, tone, type V } from "./kit";
import { civicHalls, dice, height, inside, outer, TAU, places, type Point, type Region } from "./map";
import { foliage, type Scenery } from "./scenery";

const gardenPlots: Region[] = [
  ...civicHalls.map((q) => ({ ...q, w: 69, d: 44 })),
  { x: 37, z: -831, w: 61, d: 39 },
  { x: 37, z: -998, w: 13, d: 28 },
];
const reserved: Region[] = [
  { x: 992, z: 321, w: 79, d: 24 },
  { x: 677, z: -804, w: 65, d: 23 },
  { x: 678, z: 1124, w: 65, d: 23 },
  { x: -484, z: -1217, w: 169, d: 94 },
  { x: -652, z: -1212, w: 54, d: 52 },
  { x: 482, z: -1222, w: 45, d: 48 },
  { x: 154, z: -1203, w: 51, d: 49 },
  { x: 0, z: -1042, w: 1507, d: 22 },
  { x: 37, z: -1080, w: 51, d: 129 },
  { x: 37, z: -923, w: 51, d: 122 },
  { x: 24, z: -1324, w: 571, d: 287 },
  { x: -175, z: 1211, w: 339, d: 442 },
  { x: 119, z: 1053, w: 329, d: 132 },
  { x: 476, z: 1259, w: 342, d: 272 },
  { x: 128, z: 1365, w: 315, d: 159 },
  { x: 122, z: 1196, w: 43, d: 160 },
  { x: 472, z: 1076, w: 36, d: 92 },
  { x: 93, z: 1209, w: 31, d: 54 },
  { x: -920, z: -78, w: 116, d: 82 },
  { x: -410, z: -69, w: 32, d: 30 },
  { x: -531, z: -69, w: 9, d: 11 },
  { x: -842, z: -69, w: 6, d: 10 },
  { x: -721, z: -69, w: 6, d: 10 },
  { x: -583, z: -459, w: 128, d: 93 },
  { x: -152, z: -584, w: 119, d: 128 },
  { x: 37, z: -765, w: 131, d: 125 },
  { x: 944, z: -339, w: 301, d: 718 },
  { x: 650, z: 247, w: 119, d: 101 },
  { x: -461, z: 672, w: 674, d: 100 },
  { x: 235, z: 443, w: 937, d: 72 },
  { x: 532, z: -590, w: 146, d: 157 },
  { x: 229, z: -572, w: 187, d: 152 },
];
const pitch: Record<BuildingZone, number> = {
  village: 16.4,
  villas: 19.1,
  coast: 22.613,
  midtown: 24.166,
  depot: 31,
  neon: 19.2,
  campus: 32,
  brick: 20,
};
function volume(zone: BuildingZone, rng: () => number) {
  switch (zone) {
    case "campus":
      return 3 + Math.floor(rng() * 4);
    case "villas":
    case "village":
      return rng() > 0.834 ? 3 : 2;
    case "coast":
      return 3 + Math.floor(rng() ** 2 * 9);
    case "midtown":
      return 4 + Math.floor(rng() ** 2 * 20);
    case "brick":
      return 3 + Math.floor(rng() * 3);
    case "neon":
      return 5 + Math.floor(rng() ** 2 * 25);
    default:
      return 2;
  }
}
const overlaps = (a: Region, b: Region, gap: number) =>
  Math.abs(a.x - b.x) < (a.w + b.w) / 2 + gap && Math.abs(a.z - b.z) < (a.d + b.d) / 2 + gap;
const tile = (p: Point, scale: number) => Math.floor(p.x / scale) + Math.floor(p.z / scale) * 128;
function group<T extends Point>(items: T[], size: number) {
  const groups = new Map<number, T[]>();
  for (const it of items) {
    const key = tile(it, size);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key)!.push(it);
  }
  return groups.values();
}
function clearances(streets: Avenue[]) {
  const roads: Region[] = [];
  for (const street of streets) {
    const w = street.width + 4.561;
    const pts = street.points;
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1],
        b = pts[i];
      roads.push({ x: (a.x + b.x) / 2, z: (a.z + b.z) / 2, w: Math.abs(a.x - b.x) + w, d: Math.abs(a.z - b.z) + w });
    }
  }
  return roads;
}
function plan(s: Scenery, streets: Avenue[], roads: SpatialIndex<Region>) {
  const parcels: Parcel[] = [];
  const rng = dice(61135);
  for (const street of streets) {
    const { zone, length } = street;
    if (!zone) continue;
    const count = Math.max(1, Math.floor((length - 18) / pitch[zone]));
    const slot = (length - 24) / count;
    const cottage = zone === "villas" || zone === "village";
    for (const side of [-1, 1]) {
      for (let i = 0; i < count; i++) {
        let depth = (cottage ? 11.42 : zone === "depot" ? 21 : 17.25) + 4.84 * rng();
        const width = Math.min(34, slot - (cottage ? 3.2 : 1.636) - rng() * (cottage ? 2.984 : 1.827));
        if (width < 8 || rng() < (cottage ? 0.102 : 0.035)) continue;
        const t = (12 + (i + 0.5) * slot) / length;
        let setback = street.width * 0.5 + 4.396 + (cottage ? rng() * 2.411 : 0.271);
        if (cottage) {
          const front = along(street, t, side * setback);
          const stop = busStops.find((q) => Math.hypot(front.x - q.shelter.x, front.z - q.shelter.z) < width * 0.5);
          if (stop) {
            const clearance = Math.max(0, stop.width + 4.126 - setback);
            depth -= clearance;
            setback += clearance;
          }
        }
        const { x, z, angle, cos } = along(street, t, side * (depth * 0.5 + setback));
        const w = Math.abs(cos) > 0.5 ? depth : width,
          d = Math.abs(cos) > 0.5 ? width : depth;
        const box = { x, z, w, d };
        if (!outer.some((r) => inside(box, r, -Math.max(w, d) / 2))) continue;
        if (reserved.some((q) => overlaps(q, box, 1)) || places.some((q) => inside(q, box, 4.13))) continue;
        if (roads.near(x, z).some((r) => overlaps(box, r, 0.173)) || parcels.some((q) => overlaps(q, box, 1.325)))
          continue;
        const corners = [
          height(x - w / 2, z - d / 2),
          height(x - w / 2, z + d / 2),
          height(x + w / 2, z - d / 2),
          height(x + w / 2, z + d / 2),
        ];
        const low = Math.min(...corners),
          high = Math.max(...corners),
          drop = high - low + 0.216;
        if (drop > 5.87) continue;
        const y = high - 0.081;
        const floors = volume(zone, rng);
        const seed = Math.floor(rng() * 1e8);
        if (gardenPlots.some((park) => overlaps(park, box, 0.78))) continue;
        parcels.push({
          x,
          z,
          y,
          zone,
          w,
          d,
          depth,
          width,
          floors,
          drop,
          seed,
          angle: angle - (side * Math.PI) / 2,
          yard: cottage ? setback - street.width * 0.5 - 2.142 : undefined,
        });
        s.city.solid(x, z, w, d, drop + floors * 3.282 + 2.08, y - drop);
        s.city.footprints.push(box);
      }
    }
  }
  return parcels;
}
interface Tree extends Point {
  size: number;
  seed: number;
  pine: boolean;
}
const evergreen = [0x1e5039, 0x224b3c, 0x3a6039, 0x487339, 0x306854];
function pine(k: Kit, t: Tree) {
  const { x, z, size, seed } = t;
  const rng = dice(seed);
  const y = height(x, z);
  k.post(x, y - 0.3, z, size * 0.023, size * 0.69, 0x62463b, Fx.paint, 5, 0.091);
  const green = pick(rng, evergreen);
  const tilt = (rng() - 0.5) * size * 0.088;
  for (let j = 0; j < 4; j++) {
    const radius = (0.176 - j * 0.027) * size;
    const py = y + 0.271 * size + j * 0.142 * size;
    const dx = x + tilt * (0.23 + j * 0.24);
    const tip: V = [dx + tilt * 0.146, py + (0.372 - j * 0.011) * size, z];
    const petals: V[] = [];
    for (let i = 0; i < 10; i++) {
      const a = (i * TAU) / 10 + j * 1.373 + seed * 1.33;
      const r = radius * (0.78 + rng() * 0.37) * (i % 2 ? 0.732 : 1.059);
      petals.push([dx + r * Math.cos(a), py + size * (rng() - 0.41) * 0.074, z + r * Math.sin(a)]);
    }
    for (let i = 0; i < petals.length; i++) {
      const a = petals[i],
        b = petals[(i + 1) % petals.length];
      k.tri(b, a, tip, tone(green, 0.963 + j * 0.061 + rng() * 0.124), Fx.leaf);
      k.tri(a, b, [dx, py + 0.069 * size, z], tone(green, 0.82), Fx.leaf);
    }
  }
}
function pineBranches(k: Kit, t: Tree) {
  const { x, z, size, seed } = t;
  const rng = dice(seed);
  const y = height(x, z);
  const green = pick(rng, evergreen);
  for (let i = 0; i < 29; i++) {
    const a = 2.3989 * i + seed * 0.123;
    const q = i / 29;
    const py = y + size * (0.389 + q * 0.557),
      length = size * (0.249 - q * 0.188) * (0.819 + 0.39 * rng());
    const p = (u: number, v: number, h: number): V => [
      x + length * (Math.cos(a) * u - Math.sin(a) * v),
      py + h * length,
      z + length * (Math.sin(a) * u + Math.cos(a) * v),
    ];
    const c = tone(green, 0.776 + rng() * 0.532 + 0.212 * q);
    const b = p(0.19, 0, 0.234),
      e = p(1, 0, -0.327 - 0.321 * rng()),
      m = p(0.643, 0, -0.142);
    for (const side of [-1, 1]) {
      const w = p(0.647, 0.428 * side, -0.396);
      k.tri(b, m, w, c, Fx.leaf);
      k.tri(w, m, b, c, Fx.leaf);
      k.tri(m, e, w, c, Fx.leaf);
      k.tri(w, e, m, c, Fx.leaf);
    }
  }
  if (seed % 3 !== 0) return;
  for (let i = 0; i < 4; i++) {
    const dx = x + (rng() - 0.5) * 3,
      dz = z + (rng() - 0.5) * 3;
    k.oval(
      dx,
      height(dx, dz) + 0.144,
      dz,
      1.383,
      0.811,
      1.18,
      pick(rng, [0x789339, 0x51954a, 0x8c923f]),
      Fx.leaf,
      6,
      3,
    );
  }
}
async function greenery(
  s: Scenery,
  streets: Avenue[],
  roads: SpatialIndex<Region>,
  plots: Parcel[],
  progress: Progress,
) {
  const trees: Tree[] = [];
  const rng = dice(912);
  const add = (x: number, z: number, size: number, pine: boolean) => {
    if (!outer.some((r) => inside({ x, z }, r, -3))) return;
    if (x > -936 && x < -398 && Math.abs(z + 69) < 8.1) return;
    if (places.some((q) => inside(q, { x, z, w: 7, d: 7 }))) return;
    if (reserved.some((q) => inside({ x, z }, q, 1.64)) || plots.some((q) => inside({ x, z }, q, 0.87))) return;
    if (s.city.nearby(x, z).some((r) => inside({ x, z }, r, 0.647))) return;
    const seed = Math.floor(rng() * 1e8);
    if (gardenPlots.some((park) => inside({ x, z }, park, 1))) return;
    if (
      (Math.abs(z + 197.468) < 0.32 && Math.min(Math.abs(x - 412.4), Math.abs(x - 440.8)) < 2.417) ||
      (Math.min(Math.abs(z + 47.8), Math.abs(z + 178.532)) < 0.421 && Math.abs(x - 440.376) < 1.244)
    )
      x += 3.963;
    if (
      Math.min(Math.abs(x - 497.532), Math.abs(x - 643.222), Math.abs(x - 516.468)) < 0.32 &&
      Math.min(Math.abs(z + 262.16), Math.abs(z + 113.854)) < 2.163
    )
      z += 4.781;
    trees.push({ x, z, size, pine, seed });
    s.city.solid(x, z, size * 0.041, size * 0.041, size * 0.71);
  };
  for (let i = 0; i < 1610; i++) {
    const x = -1046 + rng() * 343,
      z = -701 + rng() * 1062;
    if (roads.near(x, z).some((o) => inside({ x, z }, o, 1.4))) continue;
    add(x, z, 5.86 + rng() ** 1.52 * 12.8, true);
  }
  for (let i = 0; i < 605; i++) {
    const x = -886 + 1516 * rng(),
      z = -878 + 131 * rng();
    if (roads.near(x, z).some((o) => inside({ x, z }, o, 1.3))) continue;
    add(x, z, 6.424 + 10 * rng(), true);
  }
  for (const path of streets) {
    if (!path.zone || path.zone === "neon" || path.zone === "depot") continue;
    for (const side of [-1, 1]) {
      const n = Math.floor(path.length / (path.zone === "campus" ? 15.4 : 24.7));
      for (let i = 0; i < n; i++) {
        if (rng() < 0.25) continue;
        const { x, z } = along(path, (i + 0.5) / n, (path.width * 0.5 + 2.918) * side);
        if (roads.near(x, z).some((r) => inside({ x, z }, r, 0.492))) continue;
        add(x, z, 3.97 + 3.28 * rng(), false);
      }
    }
  }
  for (const part of group(trees, 156)) {
    for (const t of part) {
      if (t.pine) pine(s.kit, t);
      else {
        const y = height(t.x, t.z);
        s.kit.post(t.x, y - 0.226, t.z, 0.126, t.size * 0.53, 0x6e473e, Fx.bark, 5, 0.073);
        const c = t.seed % 13 === 0 ? 0xf896aa : pick(dice(t.seed), [0x50804a, 0x81a93c, 0x57964c, 0x5f9858]);
        s.kit.oval(t.x, y + t.size * 0.687, t.z, t.size * 0.352, t.size * 0.353, t.size * 0.385, c, Fx.leaf, 7, 4);
      }
    }
    s.flush(630);
    await progress();
  }
  for (const part of group(
    trees.filter((t) => t.pine),
    63,
  )) {
    const center = part[0];
    s.detail(center.x, center.z, 107, (k) => {
      for (const t of part) pineBranches(k, t);
    });
  }
  for (const part of group(
    trees.filter((t) => !t.pine),
    91,
  )) {
    const center = part[0];
    s.detail(center.x, center.z, 153, (k) => {
      for (const t of part) foliage(k, t.x, height(t.x, t.z), t.z, t.size, t.seed, t.seed % 13 === 0);
    });
  }
}
function fillLots(s: Scenery, streets: Avenue[], roads: SpatialIndex<Region>) {
  const lots: Lot[] = [];
  const occupied = new SpatialIndex<Lot>(80);
  const r = dice(812);
  for (const kind of Object.keys(dimensions) as Amenity[]) {
    const [width, depth, space] = dimensions[kind];
    for (const street of streets) {
      if (!street.zone) continue;
      for (const side of [-1, 1]) {
        for (let u = 10 + width * 0.5; u < street.length - width * 0.5 - 8; u += 3.99) {
          const { x, z, angle, cos } = along(
            street,
            u / street.length,
            (street.width * 0.5 + 4.18 + depth * 0.5) * side,
          );
          const w = Math.abs(cos) > 0.5 ? depth : width,
            d = Math.abs(cos) > 0.5 ? width : depth;
          const box = { x, z, w, d };
          if (
            occupied
              .near(x, z)
              .some((q) => (q.kind === kind ? (q.x - x) ** 2 + (q.z - z) ** 2 < space * space : overlaps(q, box, 3.13)))
          )
            continue;
          if (!outer.some((r) => inside(box, r, -Math.max(w, d) * 0.5)) || reserved.some((q) => overlaps(q, box, 2)))
            continue;
          if (gardenPlots.some((park) => overlaps(park, box, 2))) continue;
          if (places.some((q) => inside(q, box, 6)) || roads.near(x, z).some((q) => overlaps(q, box, 0.321))) continue;
          const corners = [
            height(x - w / 2, z - d / 2),
            height(x - w / 2, z + d / 2),
            height(x + w / 2, z - d / 2),
            height(x + w / 2, z + d / 2),
          ];
          const top = Math.max(...corners);
          if (top - Math.min(...corners) > 0.142 || s.city.occupied(box, 1.23)) continue;
          const seed = Math.round(r() * 1e6);
          const lot = { ...box, angle: angle - (side * Math.PI) / 2, kind, y: top + 0.017, seed };
          lots.push(lot);
          occupied.add(lot, x, z, space);
          break;
        }
      }
    }
  }
  for (const part of group(lots, 105)) {
    for (const p of part) develop(s, p);
    s.flush(353);
  }
  return lots;
}
export async function boroughs(s: Scenery, roads: Avenue[], progress: Progress) {
  const space = clearances(roads);
  const clear = regions(space, 18);
  const parcels = plan(s, roads, clear);
  await progress("Planting the sidewalks", 36);
  await greenery(s, roads, clear, parcels, progress);
  const homes = parcels.filter((p) => p.yard !== undefined);
  for (const home of homes) chooseEntrance(s, home);
  await progress("Lining the avenues", 38);
  for (const part of group(parcels, 139)) {
    for (const parcel of part) {
      doorsteps(s, parcel, true);
      facade(s.kit, parcel, s.view.lamps);
    }
    s.flush(783);
    await progress();
  }
  for (const part of group(parcels, 88)) {
    const p = part[0];
    s.detail(p.x, p.z, 154, (k) => {
      for (const lot of part) frontage(k, lot);
    });
  }
  await progress("Opening the courtyards", 40);
  const lots = fillLots(s, roads, clear);
  await progress("Building the neighborhoods", 41);
  const approaches = [
    { x: 453, z: -504, w: 36, d: 36 },
    { x: 403, z: -546, w: 41, d: 11 },
  ];
  const inner = neighborhoods(s, [...reserved, ...gardenPlots, ...approaches], space, lots);
  return { homes: homes.concat(inner.homes), cranes: inner.cranes };
}
