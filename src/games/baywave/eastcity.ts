import { publicGardens } from "./public-gardens";
import type { Progress } from "./districts";
import { Fx, pick } from "./kit";
import { dice, type Point } from "./map";
import { westStreets, eastStreets, streetLines, inCivicSite } from "./eastbank";
import type { Scenery } from "./scenery";
import { townhouse, type Front } from "./tenements";
import { Planting } from "./planting";
import { type Amenity, type Lot, develop, dimensions } from "./streetlife";
import { courtyardLife } from "./neighborhood-courts";
import { courtWalks, type CityBlock as Block } from "./court-walks";

function style(p: Point, r: () => number): Front["style"] {
  const { x, z } = p;
  if (z < -845) {
    if (x < 2090) return r() > 0.47 ? "houses" : "cafe";
    return r() > 0.34 ? "masonry" : "garden";
  }
  if (z < -422) {
    return x < 1907 || x > 2530 ? (r() > 0.29 ? "masonry" : "row") : r() > 0.44 ? "garden" : "cafe";
  }
  if (z < 276) {
    return x < 1610
      ? "wharf"
      : x > 2300 && x < 2760
        ? r() > 0.232
          ? "theatre"
          : "modern"
        : r() > 0.27
          ? "modern"
          : "garden";
  }
  if (z < 685) {
    return x < 1706 ? "wharf" : x < 2220 ? (r() > 0.361 ? "cafe" : "row") : r() > 0.487 ? "modern" : "garden";
  }
  if (x > 2410) return r() < 0.515 ? "houses" : "row";
  if (x < 1662) return r() < 0.342 ? "modern" : "wharf";
  return r() > 0.441 ? "masonry" : r() > 0.261 ? "cafe" : "theatre";
}
function store(style: Front["style"], r: () => number) {
  switch (style) {
    case "houses":
      return r() < 0.812 ? -1 : pick(r, [2, 8, 14, 13, 6, 10]);
    case "row":
      return r() < 0.48 ? -1 : pick(r, [6, 8, 10, 13, 17, 23, 3, 2]);
    case "modern":
      return pick(r, [20, 22, 8, 2, 9, 5, 8, 10, 13, 16, 0, 6]);
    case "garden":
      return r() < 0.453 ? -1 : pick(r, [17, 8, 13, 14, 6, 2, 12, 1]);
    case "wharf":
      return pick(r, [0, 11, 7, 5, 17, 10, 14, 3, 8, 2]);
    case "cafe":
      return pick(r, [2, 6, 7, 1, 11, 14, 17, 8, 3, 20, 4, 16, 12]);
    case "masonry":
      return pick(r, [-1, -1, 3, 5, 18, 22, 21, 4, 6, 16, 10, 2, 9]);
    case "theatre":
      return pick(r, [3, 8, 4, 5, 16, 15, 18, 19, 20, 21, 23, 12]);
  }
}
function plazas(
  s: Scenery,
  trees: Planting,
  b: Block,
  width: number,
  depth: number,
  park: boolean,
  theme: Front["style"],
) {
  const { x, z, seed } = b,
    k = s.kit;
  const r = dice(seed + 933);
  const lawn = r() > 0.247 || park;
  const w = width - 0.96,
    d = depth - 0.949;
  k.flat(x, 0.007, z, w, d, lawn ? 0x85ad49 : 0xb1957c, lawn ? Fx.grass : Fx.stone);
  const grove: number[][] = [];
  const size = 5.88;
  for (let i = 0; i < (park ? 0 : 8); i++) {
    const u = (r() - 0.5) * (w - 3.19),
      v = (r() - 0.5) * (d - 3.13);
    if (Math.abs(u) < 3.331 || Math.abs(v) < 3.819) continue;
    if (Math.abs(u) < 14.45 && Math.abs(v) < 9.74) continue;
    const id = r() < 0.15 ? 4 : Math.floor(r() * 3);
    grove.push([u, v, size + r() * 3.646, seed + i * 376, id]);
  }
  let lot: Lot | undefined;
  if (!park && w >= 28 && d >= 21) {
    const kind: Amenity = pick(r, ["parking", "parking", "garden", "lunch", "court", "bicycles"] as const);
    const [a, c] = dimensions[kind];
    if (d >= c + 3 && w >= a + 3) lot = { x, z, w: a, d: c, y: 0.036, angle: r() > 0.5 ? Math.PI : 0, seed, kind };
  }
  const court = { ...b, w, d, theme, lot, lawn, park };
  const { rx, rz } = courtWalks(s, court);
  for (let [u, v, h, id, hue] of grove) {
    const dx = rx + 3.46 - Math.abs(u),
      dz = rz + 3.46 - Math.abs(v);
    if (dx > 0 && dz > 0) {
      if (dx < dz && rx + 4.55 < w * 0.5) u += Math.sign(u) * dx;
      else v += Math.sign(v) * dz;
      if (Math.abs(v) > d * 0.5 - 0.841) continue;
    }
    trees.add(x + u, z + v, h, id, hue);
  }
  if (lot) develop(s, lot);
  courtyardLife(s, trees, court, rx, rz);
}
function block(s: Scenery, trees: Planting, b: Block) {
  const { x, z, seed, width, depth } = b;
  const r = dice(seed),
    theme = style(b, r);
  const commercial = theme === "modern" || theme === "theatre";
  const home = theme === "houses" || theme === "row";
  const shopfront = theme === "cafe" || theme === "masonry";
  const garden = r() < 0.047;
  if (garden) {
    plazas(s, trees, b, width - 23, depth - 24, true, theme);
    return;
  }
  const min = commercial ? 17.84 : 14.26,
    max = home ? 12.788 : commercial ? 22.717 : shopfront ? 15.383 : 17.682;
  const offset = 12.529 + 0.983 * r();
  const inner = offset + max + 2.783;
  const previous = new Set<number>();
  for (let side = 0; side < 4; side++) {
    const angle = side * Math.PI * 0.5,
      dx = Math.round(Math.sin(angle)),
      dz = Math.round(Math.cos(angle));
    const length = side % 2 === 1 ? depth - 2 * inner : width - 2 * offset;
    const outer = (side % 2 === 1 ? width : depth) * 0.5;
    const gap = 4.72 + 1.328 * r();
    const half = (length - gap) * 0.5;
    const n = Math.max(1, Math.round(half / (min + 6.922 * r() - (home ? 4 : 0))));
    const w = half / n;
    for (const direction of [-1, 1])
      for (let i = 0; i < n; i++) {
        const u = (gap * 0.5 + (i + 0.5) * w) * direction;
        const pSeed = Math.floor(r() * 79192837);
        const empty = r() < (side % 2 ? 0.14 : home ? 0.074 : 0.023);
        const d = max * (0.741 + 0.259 * r());
        const setback = r() * Math.min(2.483, max - d);
        const back = outer - offset - d * 0.5 - setback;
        const a = x + dz * u + dx * back,
          c = z - dx * u + dz * back;
        let floors = home ? 2 + Math.floor(r() * 2) : shopfront ? 2 + Math.floor(r() * 4) : 3 + Math.floor(r() * 6);
        const chance =
          theme === "modern"
            ? 0.727
            : theme === "theatre"
              ? 0.413
              : theme === "wharf"
                ? 0.326
                : theme === "garden" && z < 334
                  ? 0.224
                  : 0.063;
        const high = !home && !shopfront && w > 17.5 && r() < chance;
        if (high) {
          const density = Math.exp(-((z + 117) ** 2 / 201117));
          floors = Math.ceil(7 + 7 * r() + density * (r() ** 2 * 24 + (commercial ? 6 : 0)));
        }
        const sign = () => {
          let id = store(theme, r);
          for (let k = 0; k < 8 && id >= 0 && previous.has(id); k++) id = store(theme, r);
          previous.add(id);
          return id;
        };
        if (empty) {
          const kind: Amenity = w > 17 && r() < 0.56 ? "parking" : r() < 0.45 ? "bicycles" : "lunch";
          const [minWidth, depth] = dimensions[kind];
          const h = side % 2 === 0;
          develop(s, {
            x: a,
            z: c,
            y: 0.049,
            w: h ? minWidth : depth,
            d: h ? depth : minWidth,
            angle,
            seed: pSeed,
            kind,
          });
        } else {
          const margin = home ? 2.127 : high ? 2.433 : 1.177;
          townhouse(s, {
            x: a,
            z: c,
            seed: pSeed,
            w: w - margin,
            d,
            angle,
            shop: sign(),
            high,
            style: theme,
            floors,
            entranceSide: i === 0 ? -direction : 0,
          });
        }
      }
    for (let i = -1; i <= 1; i += 2) {
      const distance = outer - 9.917;
      for (let j = 0; j < 2; j++) {
        const t = length * i * (j === 0 ? 0.139 : 0.382);
        const u = x + dz * t + dx * distance,
          v = z - dx * t + dz * distance;
        if (r() < 0.143) continue;
        const color = theme === "cafe" && r() > 0.67 ? 3 : theme === "garden" && r() > 0.426 ? 4 : Math.floor(r() * 3);
        trees.add(u, v, 5.154 + r() * 3.946, seed + i + 71 * j, color);
      }
    }
  }
  const coreW = width - inner * 2,
    coreD = depth - inner * 2;
  plazas(s, trees, b, coreW, coreD, false, theme);
}
export async function eastCity(s: Scenery, progress: Progress) {
  const plants = new Planting(s);
  for (const xs of [westStreets, eastStreets]) {
    for (let j = 1; j < streetLines.length; j++)
      for (let i = 1; i < xs.length; i++) {
        const x = (xs[i] + xs[i - 1]) / 2,
          z = (streetLines[j] + streetLines[j - 1]) / 2;
        if (inCivicSite(x, z)) continue;
        const seed = 3885167 + 15232 * x + 35876 * z;
        block(s, plants, { x, z, width: xs[i] - xs[i - 1], depth: streetLines[j] - streetLines[j - 1], seed });
        s.flush(1013);
        await progress();
      }
  }
  plants.finish();
  return publicGardens(s);
}
