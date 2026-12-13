import { drainPipe, rear, shopFrame, windows } from "./architecture";
import { gable, rooftop } from "./roofs";
import { venue } from "./venues";
import { Fx, Kit, pick, tone } from "./kit";
import { dice, height, venues, type Block, type Lot } from "./map";
import { iron, cream, powerPole, vending, foliage, shrub, type Scenery } from "./scenery";

const plaster = [0xebdcc5, 0xf4beb0, 0xcdb99a, 0xf1c28a, 0xf2e4ce, 0xc4dede, 0xe4d1b4, 0xb6b5ca, 0xcd8b6e];
const towers = [0xb9d5dc, 0xa3b8d7, 0x9d92b4, 0xbfbacc, 0x617b9f, 0x87bac7, 0xcad5e1, 0x7393ab];
const awning = [0xd5343d, 0x1e9391, 0xe79237, 0x453e6b, 0xf45665, 0x2569a5, 0x367858];
const shopHeight = 3.94;
const storeys = 3.25;
function design(lot: Lot) {
  const r = dice(lot.seed),
    office = lot.style === "office";
  return {
    paint: pick(r, office ? towers : plaster),
    roof: pick(r, [0x5c5b75, 0x87504c, 0x3e5961, 0x625460, 0x5d7393]),
    trim: pick(r, awning),
    sign: Math.floor(r() * 24),
    facade: Fx.window + Math.floor(r() * 16) + (office ? 16 : 0),
    shop: Fx.shop + Math.floor(r() * 8),
  };
}
function shell(k: Kit, lot: Lot, b: Block) {
  const { x, z, w, d, base, levels, style } = lot;
  const { paint, roof, trim, facade, shop, sign } = design(lot);
  const h = levels * storeys + 0.69;
  const house = style === "house",
    office = style === "office",
    depot = style === "depot";
  const angle = (lot.face * Math.PI) / 2;
  const slope = height(x - w / 2, z) - height(x + w / 2, z);
  const basement = slope * 0.62 + 0.18;
  k.local(x, base, z, 0, () => {
    k.box(0, -basement / 2 + 0.06, 0, w + 0.08, basement, d + 0.08, 0x928995, Fx.stone);
    for (let side = -1; side <= 2; side++) {
      const width = side % 2 === 0 ? w : d;
      const depth = side % 2 === 0 ? d : w;
      const u = Math.max(2, Math.round(width / (office ? 4.51 : house ? 6.42 : 5.49)));
      const street =
        (side === 0 && z > b.z) ||
        (side === 2 && z < b.z) ||
        (side === 1 && x + w / 2 >= b.x + 25) ||
        (side === -1 && x - w / 2 <= b.x - 25);
      const storefront = !house && !depot && (side === lot.face || (street && style !== "flat"));
      k.local(0, 0, 0, (side * Math.PI) / 2, () => {
        k.front(0, (h + shopHeight) * 0.5, depth / 2, width, h - shopHeight, paint, facade, u, levels - 1);
        if (lot.venue !== undefined) return;
        k.front(0, shopHeight / 2, depth / 2, width, shopHeight, tone(paint, 0.857), house ? facade : Fx.stone, u, 1);
        if (storefront) {
          const n = Math.max(1, Math.floor(width / 7.5));
          k.front(0, 1.79, depth / 2 + 0.023, width - 0.75, 3.17, 0xffffff, shop, n, 1, 0, sign + 1);
          k.box(0, 3.85, depth / 2 + 0.21, width - 0.042, 0.775, 0.504, trim);
          if (side === lot.face) {
            const sw = Math.min(width - 0.48, 6.54);
            k.front(0, 3.99, depth / 2 + 0.495, sw, 1.27, 0xffffff, Fx.sign + sign);
            k.box(0, 3.89, depth / 2 + 0.267, sw + 0.19, 1.61, 0.397, iron);
          }
        } else if (!house && !depot && street) {
          k.front(0, 2.02, depth / 2 + 0.019, width - 0.34, 3.84, tone(paint, 0.92), facade, u, 1);
        } else if (depot) {
          k.front(0, 1.76, depth / 2 + 0.05, width * 0.56, 3.41, 0x8e9ba4, Fx.deck);
          k.front(0, 4.43, depth / 2 + 0.059, 4.16, 1.63, 0xffffff, Fx.sign + 33);
        }
      });
    }
    if (house) {
      const x1 = w * 0.5 + 0.67,
        z1 = d * 0.5 + 0.67;
      const top = 1.4 + 0.085 * w;
      gable(k, w, d + 1.34, h, top, lot.seed);
      k.flat(0, h + 0.05, 0, w + 1, d + 1, roof);
      k.quad([-x1, h, z1], [x1, h, z1], [x1, h + top, 0], [-x1, h + top, 0], roof, Fx.roof);
      k.quad([x1, h, -z1], [-x1, h, -z1], [-x1, h + top, 0], [x1, h + top, 0], roof, Fx.roof);
      k.tri([w / 2, h, z1], [w / 2, h, -z1], [w / 2, h + top, 0], paint);
      k.tri([-w / 2, h, -z1], [-w / 2, h, z1], [-w / 2, h + top, 0], paint);
      k.box(0, h + top - 0.031, 0, w + 1.48, 0.227, 0.28, roof);
      for (const side of [-1, 1]) k.box(0, h - 0.051, z1 * side, w + 1.3, 0.21, 0.17, roof);
    } else {
      rooftop(k, w, d, h + 0.322, levels, lot.seed, depot);
      k.box(0, h + 0.07, 0, w + 0.41, 0.472, d + 0.41, paint);
      k.flat(0, h + 0.322, 0, w - 0.645, d - 0.639, tone(roof, 1.15), Fx.stone);
      k.box(w * 0.24, h + 1.36, -d * 0.17, w * 0.253, 2.15, d * 0.211, paint);
      const r = dice(399 + lot.seed);
      if (!depot && r() < 0.34) {
        const width = lot.face % 2 === 0 ? w : d;
        const depth = lot.face % 2 === 0 ? d : w;
        k.local(0, h, 0, angle, () => {
          const sw = width * 0.68,
            sh = sw * 0.47;
          k.box(0, sh * 0.5 + 1.2, depth * 0.324, sw + 0.24, sh + 0.25, 0.37, iron);
          k.front(0, sh * 0.5 + 1.2, depth * 0.324 + 0.205, sw, sh, 0xffffff, Fx.sign + sign);
          for (const side of [-1, 1]) k.box(sw * side * 0.367, 0.74, depth * 0.324, 0.18, 1.33, 0.194, iron);
        });
      }
      if (office) {
        for (const side of [-1, 1]) {
          k.box(w * 0.5 * side, h * 0.5 + 2.043, 0, 0.43, h - 4.086, d * 0.147, tone(paint, 1.18));
          k.box(0, h * 0.5 + 2.043, d * 0.5 * side, w * 0.12, h - 4.086, 0.43, tone(paint, 1.11));
          if (levels >= 12) k.box(w * 0.5 * side, h * 0.5, d * 0.5, 0.26, h, 0.29, 0x5addfd, Fx.lamp);
        }
        if (levels >= 14) {
          const extra = 4 + r() * 12;
          k.post(w * 0.24, h + 2.4, -d * 0.17, 0.211, extra, iron, Fx.paint, 6, 0.12);
          k.post(w * 0.24, h + 2.4 + extra, -d * 0.17, 0.286, 0.52, 0xff3334, Fx.neon);
          k.box(0, h - 0.42, 0, w + 0.31, 0.35, d + 0.31, 0xffd8a6, Fx.lamp);
        }
      }
      if (b.kind === "arcade") {
        const depth = lot.face % 2 === 0 ? d : w;
        const width = lot.face % 2 === 0 ? w : d;
        k.local(0, 0, 0, angle, () => {
          const x1 = width * 0.456;
          const c = pick(r, [0x55eaff, 0xff3468, 0xff9254, 0xbc79ff]);
          const m = Math.min(4, Math.floor((h - 4) / 4));
          k.box(x1, 6.61 + 1.66 * m, depth / 2 + 1.4, 0.48, m * 3.42, 2.2, iron);
          for (let l = 0; l < m; l++) {
            k.local(x1, 8.16 + l * 3.34, depth / 2 + 1.4, Math.PI / 2, () => {
              k.box(0, 0, 0, 2.68, 3.14, 0.52, c, Fx.lamp);
              for (let j = 0; j < 2; j++) {
                k.local(0, 0, 0, j * Math.PI, () =>
                  k.front(0, 0, 0.285, 2.54, 2.91, 0xffffff, Fx.sign + ((sign + l * 6) % 24)),
                );
              }
            });
          }
          const sw = width * 0.724;
          k.box(-1.38, 9.926, depth / 2 + 0.217, sw, 8.29, 0.415, c, Fx.lamp);
          k.front(-1.38, 9.926, depth / 2 + 0.433, sw - 0.41, 7.906, 0xffffff, Fx.sign + 15 + (sign % 9));
        });
      }
    }
  });
}
function fittings(k: Kit, lot: Lot, b: Block) {
  const { x, z, w, d, base, levels, style, seed } = lot;
  const { paint, facade, sign } = design(lot);
  const h = levels * storeys + 0.69;
  const office = style === "office",
    house = style === "house",
    depot = style === "depot";
  for (let side = -1; side <= 2; side++) {
    const width = side % 2 === 0 ? w : d;
    const depth = side % 2 === 0 ? d : w;
    const bays = Math.max(2, Math.round(width / (office ? 4.51 : house ? 6.42 : 5.49)));
    const street =
      (side === 0 && z > b.z) ||
      (side === 2 && z < b.z) ||
      (side === 1 && x + w / 2 >= b.x + 25) ||
      (side === -1 && x - w / 2 <= b.x - 25);
    const shop = !house && !depot && (side === lot.face || (street && style !== "flat"));
    const a = side * Math.PI * 0.5;
    k.local(x + Math.sin(a) * depth * 0.5, base, z + Math.cos(a) * depth * 0.5, a, () => {
      if (street || side === lot.face)
        windows(k, width, bays, facade, shopHeight, levels - 1, storeys, paint, seed + side);
      if (house && street) windows(k, width, bays, facade, 0, 1, shopHeight, paint, seed);
      if (street || side === lot.face) drainPipe(k, width * 0.5 - 0.252, h);
      if (lot.venue !== undefined || depot || house) return;
      if (shop) {
        k.local(0, 0, 0.023, 0, () =>
          shopFrame(k, width - 0.75, Math.max(1, Math.floor(width / 7.5)), sign, seed + side, side === lot.face),
        );
        if (side !== lot.face) k.front(0, 3.864, 0.481, Math.min(5.81, width * 0.68), 1.139, 0xffffff, Fx.sign + sign);
      } else if (!street) rear(k, width, seed + side, sign);
    });
  }
}
function trim(k: Kit, lot: Lot) {
  const { x, z, w, d, levels, base, style, face } = lot;
  const { paint, trim, sign } = design(lot);
  const width = face % 2 === 0 ? w : d,
    depth = face % 2 === 0 ? d : w;
  const r = dice(2823 + lot.seed);
  k.local(x, base, z, (face * Math.PI) / 2, () => {
    const f = depth / 2;
    if (style === "flat" || (style === "shop" && levels < 6)) {
      for (let i = 0; i < levels - 1; i++) {
        const y = shopHeight + storeys * i + 0.427;
        k.box(0, y, f + 0.448, width - 0.3, 0.187, 1.045, tone(paint, 0.92));
        k.box(0, y + 0.817, f + 0.944, width - 0.48, 0.086, 0.08, iron);
        k.box(0, y + 0.401, f + 0.934, width - 0.57, 0.688, 0.05, tone(paint, 0.714));
        for (let x = -width / 2 + 0.32; x < width / 2; x += 2.63)
          k.box(x, y + 0.479, f + 0.915, 0.059, 0.862, 0.06, iron);
        if (r() > 0.44) {
          const xx = width * 0.25;
          k.box(xx, y + 0.449, f + 0.334, 1.15, 0.706, 0.557, 0xe0d8d1);
          k.front(xx, y + 0.449, f + 0.62, 1.13, 0.69, 0xffffff, Fx.poster + 2);
        }
      }
    }
    if (style === "house") {
      k.box(-1, 1.46, f + 0.077, 1.82, 2.92, 0.285, 0x6d4639);
      k.front(-1, 1.71, f + 0.223, 1.06, 1.52, 0x708687, Fx.glass);
      k.box(-1, 3.09, f + 0.73, 3.706, 0.152, 1.62, 0x504457);
      for (const dx of [-2.72, 0.72]) k.box(dx, 1.53, f + 1.43, 0.137, 3.07, 0.134, 0x643f35);
      k.box(0.43, 2.31, f + 0.26, 0.31, 0.31, 0.28, 0xffda94, Fx.lamp);
      k.box(width * 0.365, 1.1, f + 0.59, 1.03, 0.535, 0.244, 0xdf433d);
      k.post(width * 0.365, 0, f + 0.59, 0.061, 1, iron);
      shrub(k, -width * 0.332, 0, f + 0.812, width * 0.239, 1.252, 1.39);
      return;
    }
    if (style === "depot") {
      for (let i = 0; i < 12; i++) k.box(0, i * 0.27 + 0.28, f + 0.066, width * 0.56, 0.034, 0.037, iron);
      k.box(0, 3.63, f + 0.76, width * 0.68, 0.16, 1.68, iron);
      return;
    }
    for (const side of [-1, 1]) {
      k.box((width / 2 - 0.295) * side, 1.818, f + 0.235, 0.462, 3.57, 0.456, tone(paint, 0.78));
    }
    const color = style === "shop" ? trim : iron;
    const striped = r() < 0.56;
    const n = Math.ceil(width / 0.682);
    const ww = (width - 0.36) / n;
    for (let j = 0; j < n; j++) {
      const dx = (j + 0.5 - n / 2) * ww;
      const cc = striped && j % 2 ? cream : color;
      k.box(dx, 3.199, f + 0.907, ww, 0.108, 1.926, cc, Fx.paint, 0.249);
      k.box(dx, 2.923, f + 1.81, ww, 0.254, 0.1, cc);
    }
    if (r() > 0.48) {
      k.local(-width * 0.406, 2.598, f + 1.18, Math.PI / 2, () => {
        k.box(0, 0, 0, 1.199, 1.18, 0.162, iron);
        for (let i = 0; i < 2; i++) {
          k.local(0, 0, 0, i * Math.PI, () => k.front(0, 0, 0.099, 1.132, 1.107, 0xffffff, Fx.sign + sign));
        }
      });
    }
    if (r() > 0.635) vending(k, width * 0.362, 0.015, f + 0.688, 0, r() > 0.48);
    else {
      k.post(width * 0.36, 0, f + 0.791, 0.212, 0.595, 0xb65439, Fx.paint, 8, 0.342);
      shrub(k, width * 0.36, 0.432, f + 0.791, 0.839, 0.903, 0.977);
    }
    k.box(-width * 0.242, 0.627, f + 0.99, 0.66, 1.16, 0.073, 0x9e603a, Fx.paint, -0.205);
    k.box(-width * 0.242, 0.627, f + 0.72, 0.66, 1.16, 0.073, 0x9e603a, Fx.paint, 0.205);
    k.local(-width * 0.242, 0.617, f + 1.042, 0, () => {
      k.box(0, 0, 0, 0.57, 0.963, 0.017, 0x243945, Fx.paint, 0.205);
      for (let q = 0; q < 5; q++)
        k.box(0, 0.32 - q * 0.128, 0.086 - q * 0.026, 0.324 + r() * 0.155, 0.027, 0.006, cream);
    });
  });
}
export function buildings(s: Scenery) {
  const { kit: k, city } = s;
  for (const b of city.blocks) {
    if (!b.lots.length) continue;
    const { x, z } = b;
    for (const lot of b.lots) {
      shell(k, lot, b);
    }
    const homes = b.kind === "hills" || b.kind === "homes";
    if (homes) {
      for (const dx of [-19, 15]) {
        const px = x + dx,
          pz = z + 3.7;
        foliage(k, px, height(px, pz), pz, 6.89, b.seed + dx, b.seed % 4 === 1);
        city.solid(px, pz, 0.427, 0.427, 3);
      }
    }
    if (k.count > 14000) s.flush();
    const poles: Array<[number, number, number, number, boolean]> = [];
    if (x < 0) {
      const continues = (i: number, j: number) =>
        city.blocks.some((q) => q.i === i && q.j === j && q.lots.length > 0 && q.x < 0);
      for (let i = 0; i < 2; i++) {
        poles.push([x + 28.84, z - 27 + i * 37, 0, 37, !i || continues(b.i, b.j + 1)]);
        if (b.j % 2 === 0 && b.j !== 4) poles.push([x - 28 + i * 37, z - 29.34, 37, 0, !i || continues(b.i + 1, b.j)]);
      }
    }
    for (const [px, pz] of poles) city.solid(px, pz, 0.41, 0.41, 8.8);
    s.detail(x, z, 147, (k) => {
      for (const lot of b.lots) if (lot.venue === undefined) trim(k, lot);

      for (const line of poles) powerPole(k, ...line);
    });
    s.detail(x, z, 119, (k) => {
      for (const lot of b.lots) fittings(k, lot, b);
    });
    if (!homes && b.kind !== "port") {
      for (const dx of [-14.3, 17.3]) {
        const px = x + dx,
          pz = z + (b.j === 3 ? -29.824 : 29.744);
        const h = height(px, pz);
        city.solid(px, pz, 1.35, 1.34, 0.34);
        k.box(px, h + 0.219, pz, 1.597, 0.444, 1.597, 0xb39779, Fx.stone);
        foliage(k, px, h, pz, 5.648, b.seed + Math.round(dx), b.i > 5 || b.j === 5);
      }
    }
  }
  s.flush();
  venues.forEach((_, id) => venue(s, id));
}
