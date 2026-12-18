import { Fx, Kit, pick, tone } from "./kit";
import { dice, type Point } from "./map";
import { bench, cream, iron, railColor, wood, type Scenery } from "./scenery";
import { badge, storefrontColor } from "./signs";
import { drainPipe, notice, pot, shopFrame, windows } from "./architecture";
import { gable, rooftop } from "./roofs";
import { tower, type Tower } from "./skyscrapers";
import { person } from "./citizens";
import { courtPassage } from "./court-passages";
import { drying } from "./cloth";
import { patioLights, rear } from "./alley-wall";
import { cottageRear } from "./residence";
import { backStreet } from "./street-level";
import type { Parcel } from "./facades";
import { bicycle } from "./streetlife";

type Style = "masonry" | "houses" | "cafe" | "row" | "garden" | "wharf" | "theatre" | "modern";
const shades = {
  masonry: [0x984735, 0xad5a42, 0x875042, 0x7d4144, 0xbd7f59, 0x965b49],
  houses: [0xe3c17f, 0xeac79e, 0xe3d6c7, 0xaabdb6, 0xdce7cc, 0xe39972, 0xd9ae7d],
  cafe: [0xab686a, 0x4c8588, 0xd49865, 0xb16543, 0xf1ac80, 0xf1c99c],
  row: [0x779199, 0xf3cd92, 0xc5d4c5, 0x9d6252, 0xb1674f, 0xd19768],
  garden: [0xe0d5c1, 0xc4b5ab, 0xd7b584, 0xb0c8b6, 0x9fa5a1, 0xebcd64],
  wharf: [0x7299a9, 0xdef6e3, 0x477a8b, 0x345574, 0xd19969, 0xbb734a],
  theatre: [0x5d597c, 0xc5938c, 0xb4496c, 0x536c86, 0x5a5f7f, 0xa78db5],
  modern: [0xa8bbbc, 0x8293aa, 0xe7e2d4, 0x6d6f81, 0x7f7892, 0x60868e],
};
const finishes = {
  masonry: Fx.brick,
  houses: Fx.siding,
  cafe: Fx.concrete,
  row: Fx.brick,
  garden: Fx.concrete,
  wharf: Fx.panel,
  theatre: Fx.panel,
  modern: Fx.concrete,
};
export interface Front extends Point {
  w: number;
  d: number;
  angle: number;
  style: Style;
  seed: number;
  floors: number;
  shop: number;
  high: boolean;
  entranceSide?: number;
}
type Design = Front &
  Tower & {
    court: Parcel;
    home: boolean;
    service: boolean;
    roof: number;
    gabled: boolean;
    awning: boolean;
    balconies: boolean;
    studio: boolean;
    bays: number;
  };
const base = 4.538;
const dark = 0x313248;
function design(p: Front): Design {
  const r = dice(p.seed);
  const { style, high } = p;
  const glowing = style === "theatre";
  const studio = style === "modern" || glowing || high || (style === "wharf" && r() < 0.75);
  const balconies = !high && (style === "garden" || style === "row" || style === "wharf") && r() < 0.674;
  const wall = pick(r, shades[style]);
  const accent = pick(
    r,
    glowing ? [0x6dfaff, 0xff6687, 0xfd48ae, 0xff932f] : [0xe7af72, 0x74dbe5, 0xa0dec3, 0xb1adf9, 0xf5c6a2],
  );
  const trim = studio
    ? pick(r, [0x293b52, 0x686581, 0xdad4c7, 0x505364, 0x838890, 0xbca486])
    : style === "masonry"
      ? 0xf0c89b
      : tone(wall, 0.689);
  const glass = Fx.window + (studio ? 16 : 0) + Math.floor(r() * 16);
  const gabled = !high && (style === "houses" || (style === "cafe" && r() < 0.387) || (p.floors < 5 && r() < 0.227));
  const roof = pick(r, [0x494864, 0x3a6164, 0x454659, 0x9d493e, 0x6a4542, 0x3e5364]);
  const awning = (!studio && r() > 0.23) || r() > 0.846;
  const form = pick(r, [0, 0, 1, 2, 3, 4, 5]);
  const zone =
    style === "wharf"
      ? "coast"
      : glowing
        ? "neon"
        : style === "masonry"
          ? "brick"
          : style === "modern"
            ? "midtown"
            : style === "houses"
              ? "villas"
              : style === "garden"
                ? "campus"
                : "village";
  const home = p.w < 10.61 || (!high && (style === "houses" || (p.shop < 0 && style !== "masonry")));
  const service =
    !home &&
    (p.shop < 0 ||
      (style === "masonry" && p.seed % 4 === 1) ||
      (style === "wharf" && p.seed % 5 < 2) ||
      (style === "modern" && p.seed % 5 === 1));
  return {
    ...p,
    wall,
    home,
    service,
    court: { ...p, zone, width: p.w, depth: p.d, y: 0, drop: 0 },
    trim,
    accent,
    glass,
    form,
    roof,
    gabled,
    awning,
    balconies,
    studio,
    bays: Math.max(1, Math.round(p.w / 4.542)),
  };
}
function home(k: Kit, a: Design, detail: boolean) {
  const { w, wall, roof, trim, glass, bays, style, seed } = a;
  const side = w * 0.237;
  if (!detail) {
    k.front(-side, 1.911, 0.096, w * 0.426, 1.923, wall, glass, Math.max(1, bays * 0.5), 1);
    k.box(side, 1.464, 0.038, 1.868, 2.931, 0.284, trim);
    k.front(side, 1.329, 0.19, 1.504, 2.587, wood, Fx.siding);
    k.box(side, 3.033, 0.725, 2.666, 0.162, 1.776, roof);
    k.box(side, 0.097, 0.558, 2.352, 0.187, 0.877, 0x968885, Fx.stone);
    return;
  }
  k.box(side - 0.567, 1.368, 0.277, 0.052, 0.561, 0.165, cream, Fx.chrome);
  k.box(side - 0.111, 1.321, 0.214, 0.437, 2.06, 0.063, dark);
  k.front(side - 0.111, 1.321, 0.271, 0.348, 1.99, 0x83a994, Fx.glass);
  k.box(side + 1.094, 1.834, 0.147, 0.391, 0.285, 0.137, 0x273a47);
  k.box(side + 1.094, 1.837, 0.221, 0.076, 0.071, 0.039, 0xb7fce8, Fx.lamp);
  k.box(side, 2.95, 0.68, 1.711, 0.079, 0.21, 0xffc374, Fx.lamp);
  k.box(side, 0.069, 1.112, 2.699, 0.137, 0.401, 0x9e9a95, Fx.concrete);
  k.box(-side, 0.893, 0.197, w * 0.446, 0.127, 0.557, trim);
  for (const d of [-1, 1]) {
    k.box(-side + w * 0.212 * d, 1.911, 0.102, 0.11, 2.11, 0.201, roof);
  }
  if (style === "masonry") {
    for (let i = -6; i <= 6; i++)
      k.box(
        side + Math.sin(i * 0.193) * 1.18,
        2.251 + Math.cos(i * 0.193) * 1.074,
        0.118,
        0.203,
        0.269,
        0.233,
        cream,
        Fx.paint,
        0,
        0,
        -i * 0.193,
      );
  } else if (seed % 4 === 0) k.local(-side, 0.026, 1.176, Math.PI * 0.438, () => bicycle(k, 0xc53f30, true, false));
  pot(k, -w * 0.415, 0.017, 0.773, 1.149, seed, true);
  notice(k, side + 1.18, 2.141, 0.072, 0.441, 0.218, 5);
}
function storefront(k: Kit, a: Design, detail: boolean) {
  const { w, shop, awning, seed, trim } = a;
  const color = storefrontColor(shop);
  const storefront = w - 0.821,
    n = Math.max(1, Math.round(w / 7.36));
  const signWidth = Math.min(w * 0.794, 4.97 + 1.483 * (seed % 3));
  if (!detail) {
    k.front(0, 1.722, 0.122, storefront, 3.367, 0xffffff, Fx.shop + (seed % 8), n, 1, 0, shop + 1);
    k.box(0, 3.844, 0.258, w, 1.316, 0.672, trim);
    k.box(0, 3.891, 0.697, signWidth + 0.28, 1.692, 0.34, color);
    badge(k, 0, 3.889, 0.881, signWidth, 1.601, shop);
    k.box(0, 0.193, 0.107, storefront, 0.183, 0.143, 0x7a7073, Fx.stone);
    if (awning) {
      k.box(0, 3.012, 1.133, w, 0.152, 1.914, color, Fx.paint, 0.237);
      k.box(0, 2.673, 2.067, w, 0.313, 0.076, color);
    } else {
      k.box(0, 3.395, 0.836, w + 0.123, 0.113, 1.426, trim);
      k.box(0, 3.324, 1.503, w - 0.184, 0.043, 0.055, 0xffd288, Fx.lamp);
    }
    return;
  }
  k.local(0, 0, 0.129, 0, () => shopFrame(k, storefront, n, shop, seed, awning));
  for (const s of [-1, 1]) {
    k.box((w * 0.5 - 0.16) * s, 1.799, 0.213, 0.271, 3.612, 0.432, trim, Fx.panel);
    k.box((w * 0.5 - 0.16) * s, 0.481, 0.293, 0.336, 0.875, 0.57, iron, Fx.stone);
    k.box((w * 0.5 - 0.157) * s, 2.41, 0.471, 0.131, 0.897, 0.101, 0xffcf88, Fx.lamp);
  }
  if (awning) {
    const strips = Math.max(6, Math.floor(w / 0.756));
    for (let i = 0; i < strips; i++) {
      const x = ((i + 0.5) / strips - 0.5) * w;
      k.box(x, 3.101, 1.144, (w * 0.387) / strips, 0.026, 1.937, cream, Fx.paint, 0.237);
      k.front(x, 2.677, 2.113, (w * 0.387) / strips, 0.31, cream);
    }
  }
  if (seed % 4 === 1) {
    const x = w * 0.5 - 0.473;
    k.box(x, 5.41, 0.861, 0.143, 0.118, 1.838, iron);
    k.box(x, 4.739, 1.162, 0.183, 1.141, 1.836, color);
    for (const d of [-1, 1])
      k.local(x + d * 0.107, 4.738, 1.162, d * Math.PI * 0.5, () => badge(k, 0, 0, 0, 1.791, 1.053, shop));
  }
  const food = [1, 2, 6, 7, 11, 14].includes(shop);
  if (food && w > 9 && seed % 6 !== 2) {
    const x = w * 0.328;
    k.box(x, 0.658, 1.191, 1.007, 1.238, 0.087, wood, Fx.paint, 0.212);
    k.box(x, 0.633, 1.553, 1.001, 1.213, 0.07, wood, Fx.paint, -0.21);
    notice(k, x, 0.733, 1.414, 0.827, 0.859, 7);
  }
}
function balcony(k: Kit, w: number, level: number, trim: number, seed: number) {
  const r = dice(seed + 271 * level);
  const y = base + 0.133 + level * 3.242;
  const width = w * (level % 2 ? 0.856 : 0.763);
  k.box(0, y, 0.647, width, 0.218, 1.373, trim, Fx.concrete);
  k.box(0, y + 0.121, 1.284, width, 0.121, 0.274, cream);
  k.box(0, y + 1.134, 1.264, width, 0.093, 0.096, dark);
  const n = Math.ceil(width / 1.257);
  for (let j = 0; j <= n; j++) {
    const x = (j / n - 0.5) * width;
    k.box(x, y + 0.623, 1.261, 0.059, 1.071, 0.057, iron);
    if (j < n) k.front(x + (width / n) * 0.5, y + 0.621, 1.243, width / n - 0.044, 0.756, 0x49747e, Fx.glass);
  }
  for (const side of [-1, 1]) {
    k.box(side * width * 0.5, y + 1.137, 0.678, 0.094, 0.092, 1.241, iron);
    k.box(side * width * 0.5, y + 0.63, 0.678, 0.073, 0.831, 1.181, trim);
  }
  if (level < 4 && r() > 0.368) {
    k.box(width * 0.241, y + 0.224, 0.564, width * 0.197, 0.286, 0.479, wood);
    k.oval(width * 0.241, y + 0.553, 0.561, width * 0.227, 0.631, 0.566, 0x629943, Fx.leaf, 8, 4);
    if (seed % 3 === 0) {
      const length = Math.min(3.18, width * 0.43);
      const u = -width * 0.147;
      k.box(u, y + 2.54, 0.821, length, 0.062, 0.047, railColor);
      for (const d of [-1, 1])
        k.rod(
          [u + d * (length * 0.5 - 0.058), y + 2.707, 0.021],
          [u + d * (length * 0.5 - 0.058), y + 2.54, 0.82],
          0.024,
          iron,
          Fx.paint,
          5,
        );
      for (let j = -1; j <= 1; j++) {
        const x = u + j * 0.922;
        k.rod([x - 0.296, y + 2.249, 0.809], [x, y + 2.543, 0.819], 0.019, cream, Fx.paint, 4);
        k.rod([x + 0.292, y + 2.249, 0.812], [x, y + 2.548, 0.822], 0.019, cream, Fx.paint, 4);
        const c = pick(r, [0xf5b8bf, 0x5baff5, 0xffdd9b, cream, 0xf8f5e3]);
        drying(k, x, y + 2.273, 0.824, 0.593, 0.894 + 0.157 * r(), c, true);
      }
    }
  }
}

function render(k: Kit, a: Design, detail: boolean) {
  const { x, z, w, d, angle, wall, glass, high, roof, floors, trim, bays, shop, balconies, gabled, seed, style } = a;
  const h = base + floors * 3.242;
  const material = finishes[style];
  k.local(x, 0, z, angle, () => {
    if (!detail) {
      for (let i = 0; i < 4; i++)
        k.local(0, 0, 0, i * Math.PI * 0.5, () => {
          const span = i % 2 ? d : w,
            face = i % 2 ? w * 0.5 : d * 0.5;
          k.front(0, base * 0.5 - 0.023, face, span, base + 0.093, wall, material);
          if (i % 2 === 1) {
            k.front(0, 1.987, face + 0.033, span * 0.86, 2.154, wall, glass, Math.max(1, Math.round(span / 4.84)), 1);
          }
          if (high) return;
          k.front(
            0,
            (h + base) * 0.5,
            face,
            span,
            h - base,
            wall,
            glass,
            i % 2 ? Math.max(2, Math.round(span / 4.542)) : bays,
            floors,
          );
          k.front(0, base - 0.082, face + 0.064, span, 0.29, trim);
        });
      k.box(0, base - 0.028, 0, w + 0.365, 0.232, d + 0.411, trim);
      if (!high) {
        if (gabled) {
          const top = h + 1.314 + d * 0.147;
          for (const side of [-1, 1])
            k.local(0, 0, 0, side === 1 ? 0 : Math.PI, () => {
              k.tri([w / 2, h, d / 2], [w / 2, h, -d / 2], [w / 2, top, 0], wall, material);
              const l = w * 0.5 + 0.363,
                r = d * 0.5 + 0.479;
              k.quad([-l, h, r], [l, h, r], [l, top, 0], [-l, top, 0], roof, Fx.roof);
              k.box(0, h, r - 0.085, l * 2, 0.176, 0.256, roof);
            });
        } else {
          k.box(0, h + 0.018, 0, w + 0.484, 0.312, d + 0.487, trim);
          k.flat(0, h + 0.181, 0, w - 0.394, d - 0.46, 0x77717a, Fx.concrete);
          k.box(-w * 0.273, h + 0.977, d * 0.218, w * 0.236, 1.842, d * 0.196, trim, Fx.panel);
        }
      }
    }
    if (high) tower(k, a, detail);
    k.local(0, 0, -d * 0.5, Math.PI, () => {
      if (a.home) cottageRear(k, a.court, wall, roof, glass, detail, base + 0.179);
      else if (a.service) backStreet(k, a.court, wall, roof, glass, detail);
      else rear(k, w, seed + 9, shop, detail ? "detail" : "base", a.court.zone);
      if (!detail || high) return;
      drainPipe(k, w * 0.456, h);
      windows(k, w, bays, glass, base, Math.min(floors, 3), 3.242, wall, seed + 673);
    });
    k.local(0, 0, d * 0.5, 0, () => {
      if (shop < 0) home(k, a, detail);
      else storefront(k, a, detail);
      if (!detail) return;
      if (!high) {
        windows(k, w, bays, glass, base, floors, 3.242, wall, seed);
        if (balconies) for (let j = 0; j < floors; j++) balcony(k, w, j, trim, seed);
        for (const s of [-1, 1])
          k.box(s * (w * 0.5 - 0.133), (h + base) * 0.5, 0.144, 0.242, h - base, 0.34, trim, material);
        drainPipe(k, w * 0.5 - 0.35, h);
        if (style === "masonry" && w > 11.1 && seed % 2) {
          const side = w * 0.281;
          for (let i = 0; i < floors; i++) {
            const level = base + i * 3.242;
            k.box(side, level + 0.111, 0.688, 3.491, 0.122, 1.414, iron);
            k.box(side, level + 1.187, 1.353, 3.476, 0.061, 0.062, dark);
            for (let j = -6; j <= 6; j++) k.box(side + 0.274 * j, level + 0.64, 1.337, 0.034, 1.075, 0.048, iron);
            if (i === floors - 1) break;
            const f = i % 2 ? 1 : -1;
            for (const z of [0.227, 1.184]) {
              k.rod([side - 1.638 * f, level, z], [side + 1.638 * f, level + 3.311, z], 0.062, iron, Fx.paint, 5);
            }
            for (let j = 0; j < 12; j++)
              k.box(
                side + ((j + 0.5) / 12 - 0.5) * 3.291 * f,
                level + 0.233 + j * 0.269,
                0.731,
                0.319,
                0.073,
                1.064,
                railColor,
              );
          }
        }
      }
    });
    if (!detail) return;
    courtPassage(k, a);
    if (!high) {
      if (gabled) gable(k, w, d + 0.968, h, 1.314 + d * 0.147, seed, roof, glass, wall);
      else rooftop(k, w, d, h + 0.184, floors, seed);
    }
    if (shop >= 0 && w > 10) {
      if (seed % 6 === 2) {
        k.local(w * 0.316, 0.042, d * 0.5 + 1.212, -0.347, () => person(k, seed + 315, "stand"));
        k.local(w * 0.367, 0.054, d * 0.5 + 2.241, 2.784, () => person(k, seed + 133, "stand"));
      } else if (seed % 6 === 3) bench(k, w * 0.287, 0.021, d * 0.5 + 0.882, 0.017);
    }
  });
}
export function townhouse(s: Scenery, p: Front) {
  const a = design(p);
  const { x, z, w, d, angle, floors, shop, high, gabled } = a;
  const y = base + floors * (high ? 3.526 : 3.242);
  const r = high ? 1.213 : 0.339;
  const horiz = Math.abs(Math.sin(angle)) > 0.5;
  const width = horiz ? d : w,
    depth = horiz ? w : d;
  s.city.solid(x, z, width + r, depth + r, y + (high ? 6.539 : gabled ? 3.21 : 1.655));
  s.city.footprints.push({ x, z, w: width, d: depth });
  if (shop >= 0) {
    const pos = (u: number, v: number) => ({
      x: x + u * Math.cos(angle) + v * Math.sin(angle),
      z: z + v * Math.cos(angle) - u * Math.sin(angle),
    });
    const lamp = pos(0, d * 0.5 + 1.471);
    s.view.lamps.lamp(lamp.x, lamp.z, Math.min(14, w * 0.725), storefrontColor(shop), 0.373);
    if (w > 10 && p.seed % 6 === 3) {
      const q = pos(w * 0.287, d * 0.5 + 0.882);
      s.city.solid(q.x, q.z, horiz ? 0.619 : 2.319, horiz ? 2.319 : 0.619, 1.149);
    }
  }
  if (a.home)
    s.view.lamps.lamp(
      x - Math.sin(angle) * (d * 0.5 + 1.432),
      z - Math.cos(angle) * (d * 0.5 + 1.432),
      7.826,
      0xffbf7a,
      0.387,
    );
  else patioLights(s.view.lamps, a.court, Math.max(0, shop), a.service);
  if (p.entranceSide) {
    const v = p.entranceSide * (w * 0.5 + 1.134);
    const glow = p.style === "theatre" ? a.accent : 0xffcd84;
    for (const u of [-0.367, 0.367])
      s.view.lamps.lamp(
        x + Math.cos(angle) * v + Math.sin(angle) * d * u,
        z - Math.sin(angle) * v + Math.cos(angle) * d * u,
        6.184,
        glow,
        p.style === "theatre" ? 0.57 : 0.357,
      );
  }
  render(s.kit, a, false);
  s.detail(x, z, high ? 141 : 96, (k) => render(k, a, true));
}
