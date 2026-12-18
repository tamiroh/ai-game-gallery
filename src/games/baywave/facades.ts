import { depotFace, depotLighting } from "./freight-depots";
import type { StreetLighting } from "./light";
import { patioLights, rear } from "./alley-wall";
import { drainPipe, shopFrame, windows } from "./architecture";
import { backStreet, serviceEntry, shopSteps, stepped } from "./street-level";
import { cottageFront, cottageRear, gableWindows, upperPorch } from "./residence";
import { gable, roofRise, rooftop } from "./roofs";
import { type BuildingZone } from "./avenues";
import { Fx, Kit, pick, tone } from "./kit";
import { dice, type Region } from "./map";
import { cream, iron, vending, wood } from "./scenery";

export interface Parcel extends Region {
  seed: number;
  zone: BuildingZone;
  y: number;
  angle: number;
  floors: number;
  width: number;
  depth: number;
  drop: number;
  entrance?: number;
  yard?: number;
}
const paint = {
  village: [0xddbd9e, 0xd7cbb9, 0xb9c5c4, 0xffdfad, 0xeddaca, 0xc2bdb7, 0x9c7871],
  villas: [0xe2c7a1, 0xf9e8c8, 0xe4d7c9, 0xe1ccbf, 0xb3aeaf],
  brick: [0xae5439, 0x934936, 0x843f30, 0xb16949, 0x995942],
  coast: [0xfadfc8, 0xf3e3d3, 0xa5d8cf, 0xe8cf94, 0xcee1e7, 0xf7d7d2],
  campus: [0xd6cdc4, 0xeeceae, 0xa56e59, 0xbfcfd8, 0x9a9087],
  midtown: [0x7f93a9, 0xbfb6bd, 0xe6cea7, 0xa7b3bc, 0x8197ac, 0x5e8297],
  neon: [0x676e8c, 0x9c8991, 0x597a96, 0x337290, 0x958597, 0xb1cae4],
  depot: [0x566d7d, 0xe4d6ba, 0x82a2b3, 0x879aa8, 0x8c9cad, 0xca6c4b],
};
function palette(plot: Parcel) {
  const { zone, seed } = plot;
  const rng = dice(seed);
  const house = zone === "village" || zone === "villas";
  const metallic = zone === "neon" || zone === "midtown" || zone === "campus";
  const color = pick(rng, paint[zone]);
  const accent = pick(rng, [0x217685, 0xb43128, 0x295087, 0xbe643c, 0x3c8587, 0x635095]);
  const roof = pick(rng, [0x563b4b, 0x475763, 0x2b4a69, 0x794c44, 0x315451]);
  const glass = Fx.window + (metallic ? 16 : 0) + Math.floor(rng() * 16);
  const sign = zone === "neon" ? pick(rng, [5, 9, 10, 15, 16, 18, 19, 21, 23, 29, 34, 39]) : Math.floor(rng() * 24);
  const wall = zone === "depot" ? Fx.panel : house ? Fx.siding : zone === "brick" ? Fx.brick : Fx.concrete;
  const night = zone === "neon";
  const balcony = zone === "coast" || (zone === "midtown" && rng() > 0.47);
  return { rng, night, sign, accent, roof, color, wall, glass, house, balcony, metallic };
}
const floorHeight = 3.282;
export function facade(k: Kit, p: Parcel, lights: StreetLighting) {
  const { x, y, z, zone, width: w, depth: d, floors: n, angle, drop } = p;
  const { rng, night, color, accent, roof, wall, glass, house, balcony, sign } = palette(p);
  const h = n * floorHeight + 0.697;
  const base = house ? 3.171 : 3.942;
  const frame = zone === "brick" ? 0xe6d1b2 : tone(color, 0.796);
  const commercial = !house && zone !== "campus" && zone !== "depot";
  const loft = zone === "depot";
  const slope = commercial && stepped(p);
  if (loft) depotLighting(lights, p);
  if (!house && !loft) patioLights(lights, p, sign, serviceEntry(p));
  k.local(x, y, z, angle, () => {
    if (drop > 0.143) k.box(0, -drop / 2, 0, w + 0.026, drop + 0.125, d + 0.026, 0x8b8686, Fx.stone);
    for (let side = 0; side < 4; side++) {
      const width = side % 2 ? d : w,
        front = (side % 2 ? w : d) * 0.5;
      const bays = Math.max(2, Math.round(width / (house ? 5.74 : 4.31)));
      k.local(0, 0, 0, (side * Math.PI) / 2, () => {
        const solid = loft || zone === "brick";
        if (solid) {
          k.front(0, h / 2, front, width, h, color, wall);
          k.front(0, (h + base) * 0.5, front + 0.062, width - 0.93, h - base - 0.753, color, glass, bays, n - 1);
          if (zone === "brick") {
            const start = side % 2 === 0 ? base : 0;
            for (let i = 1; i < bays; i++)
              k.box((i / bays - 0.5) * width, (h + start) * 0.5, front + 0.174, 0.367, h - start, 0.369, color, wall);
          }
        } else k.front(0, (h + base) * 0.5, front, width, h - base, color, glass, bays, n - 1);
        const low = house || commercial ? -drop : 0;
        k.front(0, (base + low) * 0.5, front + 0.048, width + 0.098, base - low, solid ? color : frame, wall);
        if (loft) {
          k.local(0, 0, front + 0.062, 0, () => depotFace(k, p, side, glass, false));
          return;
        }
        if (side === 0) {
          if (commercial) {
            const display = Fx.shop + Math.floor(rng() * 8);
            if (slope) k.local(0, 0, front, 0, () => shopSteps(k, p, accent, glass, sign, display, false));
            else
              k.front(
                0,
                base * 0.439,
                front + 0.127,
                width - 0.763,
                base * 0.863,
                0xffffff,
                display,
                Math.max(1, Math.floor(width / 8)),
                1,
                0,
                sign < 24 ? sign + 1 : 20,
              );
            k.box(0, base - 0.114, front + 0.414, width, 0.711, 1.042, accent);
            k.front(0, base, front + 0.949, Math.min(width * 0.9, 7.33), 1.264, 0xffffff, Fx.sign + sign);
          } else if (house) {
            k.local(0, 0, front + 0.064, 0, () => cottageFront(k, p, color, roof, glass, false));
          } else {
            k.front(-width * 0.19, 1.824, front + 0.114, width * 0.51, 2.321, color, glass, Math.max(1, bays - 1), 1);
            k.front(width * 0.274, 1.24, front + 0.146, 1.348, 2.51, wood, Fx.siding);
            k.box(width * 0.274, 2.715, front + 0.644, 2.771, 0.152, 1.74, roof);
          }
        } else if (house && side === 2) {
          k.local(0, 0, front + 0.064, 0, () => cottageRear(k, p, color, roof, glass, false));
        } else if (!house && side === 2 && serviceEntry(p)) {
          k.local(0, 0, front + 0.056, 0, () => backStreet(k, p, color, accent, glass, false));
        } else if (!house && side === 2) {
          k.local(0, 0, front + 0.056, 0, () => rear(k, w, p.seed + 9, sign, "base", zone));
        } else if (house)
          k.local(0, 0, front + 0.058, 0, () => gableWindows(k, p, side === 1 ? 1 : -1, color, roof, glass, false));
        else if (side !== 2) k.front(0, 2.082, front + 0.067, width * 0.891, 1.802, color, glass, bays, 1);
      });
    }
    if (house) {
      const ext = w * 0.5 + 0.51,
        b = d * 0.5 + 0.554;
      upperPorch(k, p, roof, false);
      const slope = roofRise(d, p.seed);
      gable(k, w, d + 1.108, h, slope, p.seed, roof, glass, color);
      k.quad([-ext, h, b], [ext, h, b], [ext, h + slope, 0], [-ext, h + slope, 0], roof, Fx.roof);
      k.quad([ext, h, -b], [-ext, h, -b], [-ext, h + slope, 0], [ext, h + slope, 0], roof, Fx.roof);
      k.tri([w / 2, h, b], [w / 2, h, -b], [w / 2, h + slope, 0], color, wall);
      k.tri([-w / 2, h, -b], [-w / 2, h, b], [-w / 2, h + slope, 0], color, wall);
      k.box(0, h + slope, 0, w + 1.11, 0.214, 0.215, roof);
      k.box(0, base + 0.144, 0.414, w + 0.556, 0.206, d + 0.436, cream);
    } else {
      rooftop(k, w, d, h + 0.505, n, p.seed, loft);
      k.box(0, h + 0.23, 0, w + 0.423, 0.517, d + 0.399, color);
      k.flat(0, h + 0.505, 0, w - 0.789, d - 0.786, tone(roof, 1.41), Fx.stone);
      k.box(w * 0.187, h + 1.708, -d * 0.142, w * 0.291, 2.454, d * 0.231, frame, wall);
      if (night || (zone === "midtown" && n > 10)) {
        const lights = pick(rng, [0xfa4164, 0x44dcff, 0xff8d2e, 0xf4cdc9]);
        for (const edge of [-1, 1]) {
          k.box(edge * (w * 0.5 + 0.099), h + 0.523, 0, 0.306, 0.264, d + 0.47, lights, Fx.lamp);
          k.box(0, h + 0.523, edge * (d * 0.5 + 0.099), w + 0.181, 0.264, 0.269, lights, Fx.lamp);
        }
        if (n > 14) {
          k.post(0, h + 0.344, 0, 0.117, 9.27, steel);
          k.post(0, h + 9.556, 0, 0.192, 0.424, 0xff3c24, Fx.neon);
        }
        if (night || rng() > 0.65) {
          const sw = Math.min(18.36, w * 0.804),
            sh = sw * 0.48;
          k.box(0, h + sh * 0.5 + 1.081, d * 0.365, sw + 0.316, sh + 0.284, 0.658, iron);
          k.front(0, h + sh * 0.5 + 1.081, d * 0.365 + 0.356, sw, sh, 0xffffff, Fx.sign + sign);
          for (const side of [-1, 1]) k.box(sw * 0.336 * side, h + 0.716, d * 0.365, 0.259, 1.33, 0.266, iron);
        }
      }
      if (balcony)
        for (let i = 1; i < n; i++)
          k.box(0, base + (i - 1) * floorHeight, d * 0.5 + 0.602, w + 0.366, 0.265, 1.478, cream);
      if (zone === "neon" && rng() > 0.225) {
        const side = rng() > 0.5 ? 1 : -1;
        const x = (w * 0.5 - 0.984) * side;
        k.box(x, h * 0.5 + 2.217, d * 0.5 + 0.793, 2.026, h - 4.11, 1.422, iron);
        const count = Math.min(n - 1, 7);
        for (let i = 0; i < count; i++) {
          k.front(x, 5.953 + 3.266 * i, d * 0.5 + 1.55, 1.973, 2.999, 0xffffff, Fx.sign + Math.floor(rng() * 24));
        }
      }
    }
  });
}
const steel = 0x6b6d87;

export function frontage(k: Kit, p: Parcel) {
  const { x, y, z, width: w, depth: d, floors: n, zone, angle } = p;
  const { rng, night, color, accent, roof, house, balcony, sign, glass } = palette(p);
  const h = n * floorHeight + 0.697,
    base = house ? 3.171 : 3.942;
  const f = d / 2;
  k.local(x, y, z, angle, () => {
    const bays = Math.max(2, Math.round(w / (house ? 5.74 : 4.31)));
    const solid = zone === "brick" || zone === "depot";
    const slope = !house && stepped(p);
    if (slope) k.local(0, 0, f, 0, () => shopSteps(k, p, accent, glass, sign, Fx.shop, true));
    k.local(0, 0, f + (solid ? 0.068 : 0.008), 0, () => {
      windows(
        k,
        solid ? w - 0.93 : w,
        bays,
        glass,
        base + (solid ? 0.3765 : 0),
        n - 1,
        (h - base - (solid ? 0.753 : 0)) / (n - 1),
        color,
        p.seed,
      );
      if (!slope && ((!house && zone !== "campus" && !solid) || zone === "brick")) {
        k.local(0, 0, 0.136, 0, () =>
          shopFrame(k, w - 0.763, Math.max(1, Math.floor(w / 8)), sign, p.seed, !balcony && zone !== "brick"),
        );
      }
    });
    if (zone === "depot") {
      for (let i = 0; i < 4; i++)
        k.local(0, 0, 0, i * Math.PI * 0.5, () => {
          k.local(0, 0, (i % 2 ? w : d) * 0.5 + 0.062, 0, () => depotFace(k, p, i, glass, true));
        });
      return;
    }

    k.local(0, 0, -f - 0.056, Math.PI, () => {
      if (house) k.local(0, 0, 0.008, 0, () => cottageRear(k, p, color, roof, glass, true));
      else if (serviceEntry(p)) backStreet(k, p, color, accent, glass, true);
      else rear(k, w, p.seed + 9, sign, "detail", zone);
      drainPipe(k, -w * 0.451, h);
    });
    for (const side of [-1, 1]) {
      k.post((w / 2 - 0.199) * side, 0, f + 0.141, 0.082, h, steel, Fx.paint, 6);
      if (!house) {
        k.box(side * w * 0.478, 2.044, f + 0.126, 0.452, 4.132, 0.462, color, Fx.concrete);
        k.box(side * w * 0.478, 0.346, f + 0.126, 0.598, 0.69, 0.561, iron);
      }
      if (house) {
        k.local(side * (w / 2 + 0.058), 0, 0, side * Math.PI * 0.5, () =>
          gableWindows(k, p, side, color, roof, glass, true),
        );
        k.box(0, h, d * 0.5 * side, w + 1.121, 0.287, 0.763, roof);
        k.rod([w * side * 0.479, base, f + 0.256], [w * side * 0.479, base * 1.3, f + 0.426], 0.051, iron);
      }
    }
    if (house) {
      upperPorch(k, p, roof, true);
      k.local(0, 0, f + 0.064, 0, () => cottageFront(k, p, color, roof, glass, true));
      if (rng() > 0.411) {
        k.post(-w * 0.324, h + 0.65, 0, 0.034, 4.29, steel);
        for (let j = 0; j < 4; j++) k.box(-w * 0.324, h + 4.67, 0.21 * j, 1.261 - 0.166 * j, 0.038, 0.044, steel);
      }
    } else {
      for (let i = 0; i < Math.min(6, n - 1); i++) {
        const u = -w * 0.313;
        const v = base + 0.783 + i * floorHeight;
        k.box(u, v, -f - 0.396, 1.144, 0.794, 0.619, 0xd1cebf);
        k.local(u, v, -f - 0.715, Math.PI, () => k.front(0, 0, 0, 1.12, 0.768, 0xffffff, Fx.poster + 2));
        k.box(u + 0.559, v - 1.421, -f - 0.369, 0.091, 3.248, 0.088, steel);
      }
      if (balcony) {
        for (let j = 1; j < n; j++) {
          const y = base + (j - 1) * floorHeight + 0.85;
          k.box(0, y, f + 1.243, w - 0.1, 0.814, 0.118, 0x4e7c87, Fx.glass);
          k.box(0, y + 0.444, f + 1.254, w, 0.076, 0.107, cream);
          for (let q = -2; q <= 2; q++) k.box(q * w * 0.245, y - 0.124, f + 1.302, 0.066, 1.176, 0.119, iron);
        }
      } else if (zone === "brick") {
        for (let j = 1; j < n; j++) {
          const v = base + (j - 1) * floorHeight;
          k.box(0, v, f + 0.862, w * 0.917, 0.125, 1.417, steel);
          k.box(0, v + 0.96, f + 1.512, w * 0.917, 0.087, 0.086, iron);
          for (let i = -4; i <= 4; i++) k.box(w * i * 0.115, v + 0.511, f + 1.51, 0.056, 1.05, 0.069, iron);
          if (j < n - 1) {
            for (let q = 0; q < 12; q++)
              k.box((q - 5.5) * 0.327 * (j % 2 ? 1 : -1), v + q * 0.276, f + 0.753, 0.375, 0.176, 0.775, iron);
          }
        }
      } else if (!slope && zone !== "campus") {
        const width = w - 1.178,
          count = Math.ceil(width / 0.631);
        for (let j = 0; j < count; j++) {
          const xx = ((j + 0.5) / count - 0.5) * width;
          const tint = j % 2 ? accent : cream;
          k.box(xx, 3.216, f + 0.846, width / count, 0.093, 1.732, tint, Fx.paint, 0.26);
          k.box(xx, 2.91, f + 1.676, width / count, 0.265, 0.096, tint);
        }
      }
      if (night || rng() > 0.36) {
        k.local(-w * 0.372, 2.69, f + 1.397, Math.PI / 2, () => {
          k.box(0, 0, 0, 1.55, 1.114, 0.151, accent);
          k.front(0, 0, 0.093, 1.43, 0.988, 0xffffff, Fx.sign + sign);
        });
      }
      if (!slope && p.drop < 0.41 && rng() > 0.49) vending(k, w * 0.287, 0.03, f + 0.62, 0, rng() > 0.5);
      k.box(0, 3.291, f + 0.746, w * 0.85, 0.064, 0.162, 0xffcf71, Fx.lamp);
      for (let i = 0; i < 3; i++) {
        const xx = w * (i - 1) * 0.214;
        k.box(xx, h + 1.022, d * 0.24, 1.63, 0.983, 1.234, steel);
        k.front(xx, h + 1.023, d * 0.24 + 0.623, 1.58, 0.973, 0xffffff, Fx.poster + 2);
      }
    }
  });
}
