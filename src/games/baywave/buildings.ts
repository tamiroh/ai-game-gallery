import { warehouses } from "./warehouses";
import { homeGardens } from "./home-gardens";
import { residential, residence, doorways } from "./residence";
import { crossStreet, storeRow, outlet } from "./cross-street";
import { highStreet, commercial, innerWall } from "./back-lanes";
import { highRise, podium } from "./high-rises";
import { rear } from "./alley-wall";
import { drainPipe, shopFrame, windows } from "./architecture";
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
  const r = dice(lot.seed * 1301 + 617),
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
  const { x, z, w, d, base, style } = lot;
  const levels = podium(lot, b);
  const { paint, roof, trim, facade, shop, sign } = design(lot);
  const h = levels * storeys + 0.69;
  const house = style === "house",
    office = style === "office";
  const angle = (lot.face * Math.PI) / 2;
  const slope = height(x - w / 2, z) - height(x + w / 2, z);
  const basement = slope * 0.62 + 0.18;
  k.local(x, base, z, 0, () => {
    if (!residential(b)) k.box(0, -basement / 2 + 0.06, 0, w + 0.08, basement, d + 0.08, 0x928995, Fx.stone);
    for (let side = -1; side <= 2; side++) {
      const width = side % 2 === 0 ? w : d;
      const depth = side % 2 === 0 ? d : w;
      const u = Math.max(2, Math.round(width / (office ? 4.51 : house ? 6.42 : 5.49)));
      const street =
        (side === 0 && z > b.z) ||
        (side === 2 && z < b.z) ||
        (side === 1 && x + w / 2 >= b.x + 25) ||
        (side === -1 && x - w / 2 <= b.x - 25);
      const storefront = !house && (side === lot.face || (street && style !== "flat"));
      k.local(0, 0, 0, (side * Math.PI) / 2, () => {
        k.front(0, (h + shopHeight) * 0.5, depth / 2, width, h - shopHeight, paint, facade, u, levels - 1);
        if (lot.venue !== undefined) return;
        if (residential(b)) return k.local(0, 0, depth * 0.5, 0, () => residence(k, b, lot, side, paint, roof, facade));
        k.front(0, shopHeight / 2, depth / 2, width, shopHeight, tone(paint, 0.857), Fx.stone, u, 1);
        if (storefront) {
          const n = Math.max(1, Math.floor(width / 7.5));
          k.front(0, 1.79, depth / 2 + 0.023, width - 0.75, 3.17, 0xffffff, shop, n, 1, 0, sign + 1);
          k.box(0, 3.85, depth / 2 + 0.21, width - 0.042, 0.775, 0.504, trim);
          if (side === lot.face) {
            const sw = Math.min(width - 0.48, 6.54);
            k.front(0, 3.99, depth / 2 + 0.495, sw, 1.27, 0xffffff, Fx.sign + sign);
            k.box(0, 3.89, depth / 2 + 0.267, sw + 0.19, 1.61, 0.397, iron);
          }
        } else if (!house && street) {
          k.front(0, 2.02, depth / 2 + 0.019, width - 0.34, 3.84, tone(paint, 0.92), facade, u, 1);
        }
      });
    }
    if (house) {
      const x1 = w * 0.5 + 0.67,
        z1 = d * 0.5 + 0.67;
      const top = 1.4 + 0.085 * w;
      gable(k, w, d + 1.34, h, top, lot.seed, roof, facade, paint);
      k.flat(0, h + 0.05, 0, w + 1, d + 1, roof);
      k.quad([-x1, h, z1], [x1, h, z1], [x1, h + top, 0], [-x1, h + top, 0], roof, Fx.roof);
      k.quad([x1, h, -z1], [-x1, h, -z1], [-x1, h + top, 0], [x1, h + top, 0], roof, Fx.roof);
      k.tri([w / 2, h, z1], [w / 2, h, -z1], [w / 2, h + top, 0], paint);
      k.tri([-w / 2, h, -z1], [-w / 2, h, z1], [-w / 2, h + top, 0], paint);
      k.box(0, h + top - 0.031, 0, w + 1.48, 0.227, 0.28, roof);
      for (const side of [-1, 1]) k.box(0, h - 0.051, z1 * side, w + 1.3, 0.21, 0.17, roof);
    } else if (office) {
      highRise(k, lot, b, facade);
    } else {
      rooftop(k, w, d, h + 0.322, levels, lot.seed);
      k.box(0, h + 0.07, 0, w + 0.41, 0.472, d + 0.41, paint);
      k.flat(0, h + 0.322, 0, w - 0.645, d - 0.639, tone(roof, 1.15), Fx.stone);
      k.box(w * 0.24, h + 1.36, -d * 0.17, w * 0.253, 2.15, d * 0.211, paint);
      const r = dice(399 + lot.seed);
      if (r() < 0.34) {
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
    }
    if (!house) {
      const r = dice(lot.seed * 17 + 401);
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
  const { x, z, w, d, base, style, seed } = lot;
  const levels = podium(lot, b);
  const { paint, facade, sign, roof } = design(lot);
  const h = levels * storeys + 0.69;
  const office = style === "office",
    house = style === "house";
  if (office) k.local(x, base, z, 0, () => highRise(k, lot, b, facade, true));
  for (let side = -1; side <= 2; side++) {
    const width = side % 2 === 0 ? w : d;
    const depth = side % 2 === 0 ? d : w;
    const bays = Math.max(2, Math.round(width / (office ? 4.51 : house ? 6.42 : 5.49)));
    const street =
      (side === 0 && z > b.z) ||
      (side === 2 && z < b.z) ||
      (side === 1 && x + w / 2 >= b.x + 25) ||
      (side === -1 && x - w / 2 <= b.x - 25);
    const shop = !house && (side === lot.face || (street && style !== "flat"));
    const a = side * Math.PI * 0.5;
    k.local(x + Math.sin(a) * depth * 0.5, base, z + Math.cos(a) * depth * 0.5, a, () => {
      if (street || side === lot.face)
        windows(k, width, bays, facade, shopHeight, levels - 1, storeys, paint, seed + side);
      if (lot.venue === undefined && residential(b)) return residence(k, b, lot, side, paint, roof, facade, true);
      if (street || side === lot.face) drainPipe(k, width * 0.5 - 0.252, h);
      if (lot.venue !== undefined || house) return;
      if (shop) {
        k.local(0, 0, 0.023, 0, () =>
          shopFrame(k, width - 0.75, Math.max(1, Math.floor(width / 7.5)), sign, seed + side, side === lot.face),
        );
        if (side !== lot.face) k.front(0, 3.864, 0.481, Math.min(5.81, width * 0.68), 1.139, 0xffffff, Fx.sign + sign);
      } else if (!street && !(innerWall(b, lot, side) && (commercial(b) || (storeRow(b) && outlet(b, lot)))))
        rear(k, width, seed + side, sign);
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
    const port = b.kind === "port";
    if (port) {
      s.flush(1188);
      warehouses(s, b);
    } else
      for (const lot of b.lots) {
        shell(k, lot, b);
        if (lot.venue === undefined)
          s.sight.add(
            lot.x,
            lot.z,
            lot.w - 0.065,
            lot.d - 0.065,
            lot.base + podium(lot, b) * storeys + 0.625,
            lot.base + 0.043,
          );
      }
    if (commercial(b)) highStreet(s, b);
    if (storeRow(b)) crossStreet(s, b);
    const homes = residential(b);
    if (homes) doorways(s, b);
    if (k.count > 14000) s.flush(1188);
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
      if (!homes && !port) for (const lot of b.lots) if (lot.venue === undefined) trim(k, lot);

      for (const line of poles) powerPole(k, ...line);
    });
    if (!port)
      s.detail(x, z, 119, (k) => {
        for (const lot of b.lots) fittings(k, lot, b);
      });
    if (!homes && !port) {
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
  s.flush(1188);
  homeGardens(s);
  venues.forEach((_, id) => venue(s, id));
}
