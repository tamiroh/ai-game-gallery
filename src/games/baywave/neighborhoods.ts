import { doorsteps } from "./doorsteps";
import { crane, siteDetails } from "./construction";
import { drying } from "./cloth";
import { entranceLevel, entranceLights } from "./apartment-halls";
import { helipads } from "./airspace";
import { facade, frontage, type Parcel } from "./facades";
import { Fx, Kit, pick } from "./kit";
import { dice, grid, height, places, TAU, type City, type Region } from "./map";
import { rooftop } from "./roofs";
import { cream, iron, shrub, type Scenery } from "./scenery";
import { develop, dimensions, type Amenity, type Lot } from "./streetlife";

type Zone = "heights" | "suburb" | "campus" | "harbor" | "beach" | "downtown";
interface Block extends Region {
  zone: Zone;
  random: () => number;
}
interface Structure extends Parcel {
  style: "flats" | "house" | "tower" | "building" | "site";
}
const silver = 0x949395,
  cement = 0xbeb8b3,
  navy = 0x294362;
const plots = (): Block[] => {
  const result: Block[] = [];
  const row = (zone: Zone, seed: number, xs: number[], zs: number[]) => {
    const random = dice(seed);
    for (let j = 1; j < zs.length; j++)
      for (let i = 1; i < xs.length; i++) {
        const a = xs[i - 1],
          b = xs[i],
          c = zs[j - 1],
          d = zs[j];
        result.push({ x: (a + b) / 2, z: (c + d) / 2, w: b - a, d: d - c, zone, random });
      }
  };
  row("campus", 220983, [374, 507, 651], [-804, -686, -584, -482]);
  row("campus", 1791032929, [374, 507, 651], [-482, -336]);
  row("downtown", 3799867768, [374, 507, 651], [-336, -188, -40, 34]);
  row("harbor", 685105815, [651, 746], [-686, -584, -482, -336, -188, -40, 34]);
  row("downtown", 1823997615, [78, 226, 374], [-804, -686, -584, -482, -404, -352]);
  row("heights", 3961090611, [-374, -226, -152, -78, -4], [-804, -686, -584, -482, -404, -352]);
  row("heights", 818041071, [-686, -583, -490, -390], [-804, -686, -584, -461, -336]);
  row("suburb", 1076632098, [-686, -583, -490, -390], [-336, -188, -40, 108, 256, 330]);
  row("beach", 3233432826, [-686, -583, -490, -374, -300, -226], [346, 443, 544, 626]);
  row("beach", 820996343, [651, 746, 842, 952], [34, 119, 245, 321]);
  row("downtown", 2614923083, [704, 842, 952], [321, 443, 556]);
  row("beach", 1552173130, [-43, 72, 122, 201, 292], [1124, 1280]);
  row("harbor", 1280790810, [292, 397, 544, 653], [1034, 1124]);
  return result;
};

class Land {
  private stride = grid.width / 2;
  private cells = new Uint8Array((this.stride * grid.depth) / 2);
  private x(v: number) {
    return Math.round((v - grid.west) * 0.5);
  }
  private z(v: number) {
    return Math.round((v - grid.north) * 0.5);
  }
  mark(b: Region, gap: number) {
    const x = this.x(b.x - b.w * 0.5 - gap),
      right = this.x(b.x + b.w * 0.5 + gap);
    const end = this.z(b.z + b.d * 0.5 + gap);
    for (let i = this.z(b.z - b.d * 0.5 - gap); i <= end; i++) {
      this.cells.fill(1, i * this.stride + x, i * this.stride + right + 1);
    }
  }
  clear(b: Region) {
    const x = this.x(b.x - b.w * 0.5),
      right = this.x(b.x + b.w * 0.5);
    const end = this.z(b.z + b.d * 0.5);
    for (let i = this.z(b.z - b.d * 0.5); i <= end; i++) {
      for (let j = i * this.stride + x; j <= i * this.stride + right; j++) if (this.cells[j]) return false;
    }
    return true;
  }
  constructor(city: City, reserved: Region[], roads: Region[], lots: Lot[]) {
    for (const block of reserved) this.mark(block, 2.6);
    for (const road of roads) this.mark(road, 2.2);
    for (const o of city.obstacles) this.mark(o, 2.86);
    for (const q of places) this.mark({ ...q, w: 17, d: 17 }, 1);
    for (const q of lots) this.mark(q, 2.1);
    for (const p of helipads) this.mark({ x: p.px, z: p.pz, w: 26, d: 26 }, 3.426);
  }
}
function levels({ x, z, w, d }: Region) {
  const a = height(x - w * 0.5, z - d * 0.5),
    b = height(x - w * 0.5, z + d * 0.5);
  const c = height(x + w * 0.5, z - d * 0.5),
    e = height(x + w * 0.5, z + d * 0.5);
  const y = Math.max(a, b, c, e);
  return { y, drop: y - Math.min(a, b, c, e) };
}
function streetscape(k: Kit, q: Structure) {
  const { x, y, z, angle, width: w, depth: d, floors } = q;
  const r = dice(q.seed),
    h = floors * 3.17 + 4.099;
  const balcony = q.style === "flats",
    office = q.style === "tower";
  const light = pick(r, [0xededde, 0xdaccca, 0xabbccc, 0xe5cfac, 0xf5dfd3]);
  const wall = pick(r, [0x75494a, 0x556274, 0xb57660, 0x7e7564, 0x907670, 0x45717c]);
  const glass = Fx.window + (office ? 16 : 0) + Math.floor(r() * 16);
  const frame = office ? pick(r, [navy, 0x2a596c, 0x253751, 0x48607a]) : light;
  const trim = office ? 0xa5bcca : wall;
  const band = pick(r, [0x62dcfe, 0xff6262, 0xffc572]);
  const bay = Math.round(w / 4.133);
  const face = d / 2;
  k.local(x, y, z, angle, () => {
    k.box(0, -q.drop * 0.5, 0, w + 0.291, q.drop + 0.174, d + 0.273, 0x908c8a, Fx.stone);
    k.box(0, 1.963, 0, w, 3.934, d, office ? navy : wall, Fx.concrete);
    entranceLevel(k, q, office, false);
    k.box(0, 3.932, 0, w + 0.674, 0.514, d + 0.457, trim);
    for (let i = 0; i < 4; i++) {
      const l = i % 2 ? d : w,
        b = (i % 2 ? w : d) * 0.5;
      k.local(0, 0, 0, (i * Math.PI) / 2, () => {
        k.front(0, (4.037 + h) * 0.5, b, l, h - 3.995, frame, glass, Math.max(2, Math.round(l / 3.571)), floors);
        for (let side of [-1, 1])
          k.box(side * (l * 0.5 - 0.293), (h + 3.951) * 0.5, b, 0.616, h - 3.936, 0.382, trim, Fx.panel);
        if (i !== 0 && i !== 2) {
          k.box(0, h * 0.5, b, l * 0.213, h, 0.817, wall, Fx.concrete);
          k.front(0, (h + 4.133) * 0.5, b + 0.421, l * 0.103, h - 5.05, 0x194565, Fx.glass);
        }
        if (i === 2 || i === 0) {
          if (balcony) {
            for (let j = 0; j < floors; j++) {
              const a = 4.05 + j * 3.17;
              k.box(0, a, face + 0.643, w + 0.368, 0.296, 1.759, light);
              k.box(0, a + 0.646, face + 1.429, w - 0.273, 1.014, 0.163, wall, Fx.concrete);
              k.box(0, a + 1.159, face + 1.429, w - 0.188, 0.084, 0.179, light);
            }
            for (let j = 0; j <= bay; j += 2)
              k.box((j / bay - 0.5) * (w - 0.21), (h + 4.1) / 2, face + 0.663, 0.181, h - 3.843, 1.435, light);
          } else {
            const cols = Math.ceil(w / 2.164);
            for (let j = 1; j < cols; j++)
              k.box((j / cols - 0.5) * w, (h + 4.138) * 0.5, face + 0.233, 0.164, h - 4.064, 0.676, trim);
            k.box(w * 0.213, (h + 4.247) * 0.5, face + 0.626, 0.262, h - 4.178, 0.119, band, Fx.lamp);
          }
        }
      });
    }
    k.box(0, h + 0.142, 0, w + 0.866, 0.534, d + (balcony ? 3.1 : 0.91), light);
    if (office) {
      const upper = 6.375 + 0.319 * h;
      const a = w * 0.742,
        b = d * 0.713;
      for (let i = 0; i < 4; i++)
        k.local(0, h + 0.421, 0, (i * Math.PI) / 2, () => {
          const l = i % 2 ? b : a,
            f = (i % 2 ? a : b) * 0.5;
          k.front(0, upper * 0.5, f, l, upper, frame, glass, Math.round(l / 3.2), Math.round(upper / 3.24));
          k.box(0, upper - 0.78, f, l, 0.393, 0.344, band, Fx.lamp);
          k.box(0, 0.355, f, l, 0.762, 0.531, iron);
        });
      k.box(0, h + upper + 0.41, 0, a + 0.219, 0.517, b + 0.274, trim);
      k.box(a * 0.192, h + upper + 1.718, -b * 0.116, a * 0.283, 2.867, b * 0.31, frame);
      rooftop(k, a, b, h + upper + 0.672, floors, q.seed);
    } else {
      k.box(w * 0.182, h + 1.545, -d * 0.174, w * 0.293, 2.364, d * 0.296, trim, Fx.concrete);
      rooftop(k, w, d, h + 0.422, floors, q.seed);
    }
  });
}

const hazard = 0xf99b32;
function construction(k: Kit, q: Structure) {
  const { x, y, z, width: w, depth: d, angle, floors } = q;
  const h = floors * 3.61;
  k.local(x, y, z, angle, () => {
    k.box(0, -q.drop * 0.5, 0, w + 0.337, q.drop + 0.159, d + 0.266, 0xb39d82, Fx.sand);
    const l = w * 0.741,
      b = d * 0.677;
    k.box(l * 0.214, h * 0.5, -b * 0.207, l * 0.257, h + 8.712, b * 0.326, 0x918f8a, Fx.concrete);
    for (let i = 0; i <= floors; i++) {
      const v = i * 3.61;
      k.box(0, v, 0, l, 0.347, b, cement, Fx.concrete);
      for (const edge of [-1, 1]) {
        for (let j = 0; j < 5; j++) {
          const u = (j - 2) * (l - 0.73) * 0.25;
          k.box(u, v + 1.74, edge * (b / 2 - 0.428), 0.561, 3.582, 0.561, cement, Fx.concrete);
        }
        k.box(0, v + 1.058, edge * (b / 2), l, 0.102, 0.102, hazard);
        k.box(0, v + 0.591, edge * (b / 2), l, 0.091, 0.102, hazard);
        for (const y of [0.581, 1.071]) k.box(edge * l * 0.491, v + y, 0, 0.091, 0.089, b, hazard);
        for (const z of [-0.286, 0, 0.286]) k.box(edge * l * 0.491, v + 0.631, b * z, 0.081, 1.082, 0.078, iron);
      }
      if (i < floors)
        k.box(
          -0.042 * l,
          v + 3.31,
          0.159 * b,
          1.734,
          0.087,
          0.145,
          i % 3 === 1 ? 0xffdc86 : silver,
          i % 3 === 1 ? Fx.lamp : Fx.paint,
        );
      if (i > floors - 3) {
        for (const sign of [-1, 1]) {
          k.box(sign * l * 0.497, v + 1.77, 0, 0.215, 3.628, b, 0x3e778f, Fx.panel);
          k.box(sign * (l * 0.497 + 0.12), v + 3.46, 0, 0.093, 0.124, b + 0.055, iron, Fx.chrome);
          for (let j = -1; j <= 1; j++) {
            const x = sign * (l * 0.497 + 0.119);
            k.rod(
              [x, v + 0.046, j * b * 0.326 - b * 0.154],
              [x, v + 3.467, j * b * 0.326 + b * 0.154],
              0.037,
              silver,
              Fx.chrome,
              5,
            );
            k.rod(
              [x, v + 0.046, j * b * 0.326 + b * 0.154],
              [x, v + 3.467, j * b * 0.326 - b * 0.154],
              0.037,
              silver,
              Fx.chrome,
              5,
            );
          }
        }
      }
    }
    for (let i = 0; i < 4; i++) {
      const len = i % 2 ? d : w,
        front = (i % 2 ? w : d) * 0.5 - (i === 0 ? 0.587 : 0.086);
      k.local(0, 0, 0, (i * TAU) / 4, () => {
        k.box(0, 1.19, front, len, 2.379, 0.134, 0x6a8392, Fx.panel);
        k.box(0, 2.389, front, len, 0.17, 0.199, cream);
        for (const e of [-1, 1]) k.box(e * (len * 0.5 - 0.073), 1.199, front, 0.154, 2.413, 0.179, iron);
        if (i === 0) k.box(0, 1.185, front + 0.04, 6.913, 2.364, 0.101, iron, Fx.panel);
      });
    }
    k.local(-0.245 * w, 0, -0.221 * d, 0, () => {
      const top = h + 12.4;
      for (let side = 0; side < 4; side++)
        k.local(0, 0, 0, (side * TAU) / 4, () => {
          k.box(0.857, top * 0.5, 0.857, 0.172, top, 0.171, hazard);
          for (let j = 0; j < top / 1.74 - 1; j++)
            k.box(0, (j + 0.5) * 1.74, 0.857, 0.103, 2.422, 0.103, hazard, Fx.paint, 0, 0, (j % 2 ? 1 : -1) * 0.776);
        });
      for (let j = 1; j < top / 3.61; j++) k.box(0, j * 3.61, 0, 1.977, 0.116, 1.978, iron, Fx.panel);
      k.post(0, top - 0.637, 0, 1.426, 0.487, hazard, Fx.panel, 12);
    });
  });
}

function decoration(k: Kit, q: Structure) {
  if (q.style === "house" || q.style === "building") {
    frontage(k, q);
    return;
  }
  const { x, y, z, width: w, depth: d, floors, angle } = q;
  const r = dice(q.seed + 1219);
  k.local(x, y, z, angle, () => {
    if (q.style === "site") {
      siteDetails(k, q);
      return;
    }
    entranceLevel(k, q, q.style === "tower", true);
    if (q.style === "tower") return;
    for (const sign of [-1, 1])
      k.local(0, 0, 0, sign === 1 ? 0 : Math.PI, () => {
        for (let j = 0; j < floors; j++) {
          const floor = 4.05 + j * 3.17;
          for (const side of [-1, 1]) {
            const mid = side * w * 0.215;
            if (r() < 0.516) {
              const v = d * 0.5 + 1.02;
              k.box(mid, floor + 2.356, v, 3.634, 0.046, 0.062, silver);
              for (const e of [-1, 1]) {
                k.box(mid + e * 1.693, floor + 2.418, v - 0.518, 0.081, 0.112, 1.298, silver);
              }
              for (let i = 0; i < 5; i++) {
                const c = pick(r, [0xe65939, 0x2a687e, 0xf8efe5, 0xffd43b, 0x708198, 0xf5c8d7, 0x4279b1]);
                const h = 0.673 + 0.578 * r();
                const x = mid + (i - 2) * 0.651,
                  shirt = (q.seed + j + i) % 3 === 0;
                drying(k, x, floor + 2.35, v, shirt ? 0.419 : 0.549, h, c, shirt);
                for (const sign of [-1, 1])
                  k.box(x + 0.138 * sign, floor + 2.346, v, 0.039, 0.113, 0.084, sign === -1 ? iron : cream);
              }
            } else if (r() > 0.5) {
              k.box(mid, floor + 1.087, d * 0.5 + 1.451, 1.987, 0.426, 0.341, 0xcd9b83, Fx.brick);
              for (const a of [-0.52, 0.52]) shrub(k, mid + a, floor + 1.312, d * 0.5 + 1.455, 1.226, 0.741, 0.523);
            }
          }
        }
      });
  });
}

function subdivide(s: Scenery, land: Land) {
  const plotsBuilt: Structure[] = [],
    yards: Lot[] = [];
  const sites: Region[] = [];
  for (const block of plots()) {
    const { x, z, w, d, zone, random: r } = block;
    const small = zone === "suburb" || zone === "heights";
    const tall = zone === "downtown";
    const office = tall || zone === "harbor";
    if (w > 128 && d > 102) {
      const line = block.x < 0 ? { x, z, w: 3.71, d } : { x, z, w, d: 4.131 };
      land.mark(line, 0.472);
    }
    const search = (width: number, depth: number, maxRise: number, pad: number) => {
      const choices = [];
      for (let i = 0; i < 2; i++) {
        const dx = i ? depth : width,
          dz = i ? width : depth;
        const nx = w * 0.5 - dx * 0.5 - 10.73,
          nz = d * 0.5 - dz * 0.5 - 10.73;
        if (nx < 0 || nz < 0) continue;
        const a = r(),
          b = r();
        for (let u = -nx + a * 3.731; u <= nx; u += 4.843) {
          for (let v = -nz + b * 3.938; v <= nz; v += 4.843) {
            const box = { x: x + u, z: z + v, w: dx, d: dz };
            if (!land.clear(box)) continue;
            const { y, drop } = levels(box);
            if (drop > maxRise) continue;
            const score = Math.abs(u) / w + Math.abs(v) / d + r() * 0.363 - 0.04 * drop;
            const angle = i ? (u > 0 ? 0.5 : -0.5) * Math.PI : v > 0 ? 0 : Math.PI;
            choices.push({ ...box, y, drop, score, angle });
          }
        }
      }
      if (!choices.length) return;
      const best = choices.reduce((a, b) => (b.score > a.score ? b : a));
      land.mark(best, pad);
      return best;
    };
    const buildings = Math.floor((w * d) / (small ? 2606 : 3907)) + (r() > 0.56 ? 1 : 0);
    const site =
      !small && zone !== "beach" && r() < 0.373 && !sites.some((v) => (x - v.x) ** 2 + (z - v.z) ** 2 < 229 ** 2);
    for (let i = 0; i < buildings; i++) {
      const full = !small && (i === 0 || (i === 1 && r() > 0.373));
      let style: Structure["style"] = small
        ? "house"
        : full && site && !i
          ? "site"
          : full && office && r() < 0.563
            ? "tower"
            : r() > 0.23
              ? "flats"
              : "building";
      let width = full ? 22.19 + 6.1 * r() : small ? 12.29 + 2.93 * r() : 17.184 + 3.031 * r();
      let depth = full ? 16.829 + 3.35 * r() : small ? 9.672 + 1.73 * r() : 12.112 + 2.98 * r();
      let plot = search(width, depth, style === "site" ? 0.36 : 3.57, 3.81);
      if (!plot && !small && full) {
        width = 18.641;
        depth = 12.284;
        plot = search(width, depth, 2.04, 3.67);
        style = "flats";
      }
      if (!plot) continue;
      const floors =
        style === "site"
          ? 6 + Math.floor(r() * 7)
          : style === "tower"
            ? 8 + Math.floor(14 * r())
            : style === "house"
              ? 2
              : zone === "campus"
                ? 4
                : 3 + Math.floor(5 * r());
      const seed = Math.floor(r() * 1e7);
      const { x, z, w, d, y, angle, drop } = plot;
      const parcel: Structure = {
        x,
        z,
        w,
        d,
        y: y - 0.029,
        drop: drop + 0.167,
        seed,
        floors,
        width,
        depth,
        angle,
        style,
        zone:
          style === "house"
            ? r() > 0.54
              ? "village"
              : "villas"
            : zone === "campus"
              ? "campus"
              : tall
                ? "midtown"
                : "brick",
      };
      plotsBuilt.push(parcel);
      if (style === "site") sites.push(parcel);
      const extent =
        style === "site"
          ? 2.48
          : style === "flats"
            ? floors * 3.17 + 6
            : style === "tower"
              ? floors * 4.211 + 16
              : floors * 3.282 + 1.8;
      const ext = style === "flats" || style === "tower" ? 1.188 : 0;
      s.city.solid(
        x,
        z,
        w + (w === depth ? ext : 0),
        d + (d === depth ? ext : 0),
        extent + parcel.drop,
        y - parcel.drop,
      );
      s.city.footprints.push({ x, z, w, d });
    }
    const yardTypes: Amenity[] = small
      ? ["garden", "bicycles"]
      : zone === "campus"
        ? ["court", "garden"]
        : r() < 0.431
          ? ["parking", "garden"]
          : ["garden", "bicycles"];
    for (const kind of yardTypes) {
      if (kind === "court" && s.courts.concat(yards).some((t) => (t.x - x) ** 2 + (t.z - z) ** 2 < 166 ** 2)) continue;
      if (r() < 0.194) continue;
      const [l, b] = dimensions[kind];
      const lot = search(l, b, 0.14, 2.65);
      if (lot) yards.push({ ...lot, y: lot.y + 0.021, kind, seed: Math.floor(r() * 1e7) });
    }
  }
  return { plotsBuilt, yards };
}

export function neighborhoods(s: Scenery, reserved: Region[], roads: Region[], lots: Lot[]) {
  const land = new Land(s.city, reserved, roads, lots);
  const { plotsBuilt, yards } = subdivide(s, land);
  const blocks = new Map<number, { homes: Structure[]; yards: Lot[] }>();
  const cell = (q: Region) => {
    const id = Math.floor(q.x / 121) + Math.floor(q.z / 121) * 100;
    if (!blocks.has(id)) blocks.set(id, { homes: [], yards: [] });
    return blocks.get(id)!;
  };
  for (const plot of plotsBuilt) cell(plot).homes.push(plot);
  for (const yard of yards) cell(yard).yards.push(yard);
  for (const sector of blocks.values()) {
    const { homes, yards } = sector;
    for (const house of homes) {
      if (house.style !== "site") doorsteps(s, house, false);
      if (house.style === "house" || house.style === "building") facade(s.kit, house, s.view.lamps);
      else if (house.style === "site") construction(s.kit, house);
      else {
        streetscape(s.kit, house);
        entranceLights(house, house.style === "tower", s.view.lamps);
      }
    }
    if (homes.length) {
      s.flush(667);
      const center = homes[0];
      s.detail(center.x, center.z, 168, (k) => {
        for (const plot of homes) decoration(k, plot);
      });
    }
    for (const yard of yards) develop(s, yard);
    s.flush(317);
  }
  const cranes = plotsBuilt.filter((q) => q.style === "site").map((q) => crane(s, q));
  return { homes: plotsBuilt.filter((q) => q.style === "house"), cranes };
}
