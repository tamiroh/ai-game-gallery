import { facade, frontage, type Parcel } from "./facades";
import { Fx, Kit, tone, pick } from "./kit";
import { dice, TAU, height, inside } from "./map";
import { hillDistance } from "./hillside";
import { villages } from "./sunrise";
import { path, steps, onPath, handrail } from "./hillside-lanes";
import { powerPole, shrub, type Scenery, iron, cream, wood } from "./scenery";
import { pot } from "./architecture";
import { bicycle } from "./streetlife";
import { Grove } from "./cedars";
import { person } from "./citizens";
const { sin, cos, PI } = Math;
const tile = 0xb4ada3,
  lawn = 0x87a74d,
  red = 0xb73831;
const clothes = [0x53acaf, 0xffe3ba, 0xdd6837, 0x5b7396, 0xdf91a4];
function washline(k: Kit, x: number, y: number, z: number, seed: number) {
  const r = dice(seed * 321);
  const w = 3.32;
  for (const side of [-1, 1]) {
    k.post(x + w * 0.5 * side, y, z, 0.024, 1.853, iron, Fx.chrome, 6);
    k.rod([x + w * 0.5 * side, y + 1.783, z], [x + w * 0.5 * side, y + 1.783, z + 0.34], 0.022, iron, Fx.chrome, 5);
  }
  k.box(x, y + 1.79, z + 0.193, w + 0.131, 0.053, 0.056, cream, Fx.panel);
  for (let i = 0; i < 5; i++) {
    const u = x + 0.612 * (i - 2),
      shade = pick(r, clothes),
      len = 0.568 + r() * 0.537;
    k.sheet(
      6,
      5,
      (a, b) => [
        u + (a - 0.5) * 0.512,
        y + 1.782 - b * len,
        z + 0.23 + b * b * 0.23 + 0.037 * sin(11.47 * a + 8.331 * i + b),
      ],
      (_, v) => tone(shade, 0.926 + 0.069 * v),
      Fx.flag,
      2,
    );
    for (const d of [-1, 1]) k.box(u + 0.163 * d, y + 1.791, z + 0.217, 0.033, 0.091, 0.082, d < 0 ? red : iron);
  }
}
function yard(k: Kit, plot: Parcel) {
  const { x, y, z, seed, width: w, depth: d, angle } = plot;
  const r = dice(seed + 864),
    f = d * 0.5;
  k.local(x, y, z, angle, () => {
    const x0 = -w * 0.149;
    k.box(x0, 0.372, f + 3.153, w * 0.681, 0.719, 0.228, tile, Fx.rubble);
    k.box(x0, 0.789, f + 3.153, w * 0.681 + 0.144, 0.121, 0.287, cream, Fx.stone);
    for (const a of [-1, 1]) {
      const u = x0 + a * w * 0.337;
      k.box(u, 0.527, f + 3.159, 0.363, 1.084, 0.386, tile, Fx.stone);
      k.box(u, 1.094, f + 3.159, 0.431, 0.074, 0.418, cream);
    }
    shrub(k, x0, 0.327, f + 2.671, w * 0.596, 0.813, 0.761);
    k.box(w * 0.279, 0.182, f + 0.166, 1.886, 0.358, 1.352, 0x959094, Fx.stone);
    k.box(w * 0.279, 0.093, f + 0.862, 2.013, 0.177, 0.644, 0xb5b0a2, Fx.stone);
    k.post(w * 0.16, 0.813, f + 3.156, 0.041, 0.228, iron, Fx.paint, 8);
    k.box(w * 0.16, 1.16, f + 3.185, 0.413, 0.272, 0.261, seed % 2 ? red : 0x3a7782);
    k.box(w * 0.16, 1.227, f + 3.322, 0.226, 0.034, 0.021, iron);
    k.box(w * 0.16, 1.096, f + 3.322, 0.156, 0.061, 0.021, cream);
    if (r() < 0.521) {
      const c = pick(r, clothes);
      k.local(-w * 0.284, 0.051, f + 1.42, -0.08, () => bicycle(k, c, r() < 0.5));
    }
    if (r() < 0.511) washline(k, 0, 0.16, -f - 2.61, seed);
    pot(k, w * 0.449, 0, f + 0.846, 1.217, seed, true);
    k.box(w * 0.381, 2.246, f + 0.327, 0.282, 0.312, 0.229, cream, Fx.lamp);
    k.post(-w * 0.343, 0.02, f + 0.762, 0.09, 1.411, wood, Fx.bark, 7);
    if (seed % 6 === 0) k.local(w * 0.288, 0.067, f + 1.956, PI + 0.171, () => person(k, seed, "stand"));
  });
}
function around(x: number, z: number, w: number, d: number) {
  const list = [];
  for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) list.push(height(x + i * w * 0.5, z + j * d * 0.5));
  return { low: Math.min(...list), high: Math.max(...list) };
}
function row(s: Scenery, trees: Grove, id: number) {
  const [cx, cz, wx, wz] = villages[id],
    r = dice(463117 + id * 30783);
  const horizontal = wx > wz,
    reach = (horizontal ? wx : wz) - 1.85,
    deep = horizontal ? wz : wx;
  const count = Math.max(1, Math.round((reach - 6.2) / 14.291)),
    length = (reach - 6.2) / count;
  const across = (u: number, v: number) => (horizontal ? { x: cx + u, z: cz + v } : { x: cx + v, z: cz + u });
  const wires = [];
  const k = s.kit;
  for (const d of [-1, 1]) {
    for (let i = 0; i < count; i++) {
      const f = (6.371 + (i + 0.5) * length) * d;
      for (const sign of [-1, 1]) {
        const at = across(f, sign * 5.31);
        if (length < 10 || deep < 15 || hillDistance(at.x, at.z) < 8.6) continue;
        const shop = (id === 6 || id === 8 || (id < 2 && i === 0)) && r() < 0.426;
        const gap = shop ? 5.426 : 7.453;
        const width = length * 0.716 + r() * 0.071 * length;
        const depth = Math.min(deep - gap - 1.221, 8.133 + r() * 4.716);
        const { x, z } = across(f, sign * (gap + 0.5 * depth));
        const w = horizontal ? width : depth,
          a = horizontal ? depth : width;
        const { low, high } = around(x, z, w + 0.624, a + 0.681);
        if (high - low > 1.429 || hillDistance(x, z) < 9.15 + Math.max(a, w) * 0.5) continue;
        if (onPath(s, x, z, Math.max(w, a) * 0.456)) continue;
        if (s.city.nearby(x, z).some((q) => inside({ x, z }, q, Math.min(w, a) * 0.42))) continue;
        const angle = horizontal ? (sign < 0 ? 0 : PI) : -sign * PI * 0.5;
        const seed = 37345 + Math.floor(r() * 900000);
        const home: Parcel = {
          x,
          y: high + 0.093,
          z,
          w,
          d: a,
          width,
          depth,
          drop: high - low + 0.417,
          angle,
          seed,
          floors: shop ? 2 + Math.floor(r() * 2) : 2,
          zone: shop ? (id === 8 ? "coast" : "brick") : r() > 0.651 ? "villas" : "village",
        };
        facade(k, home);
        const y = home.y;
        s.city.solid(x, z, w + 0.276, a + 0.276, y - low + home.floors * 3.286 + 3.32, low - 0.312);
        s.city.footprints.push({ x, z, w, d: a });
        k.local(x, y, z, angle, () => {
          const front = depth * 0.5;
          k.box(0, -0.178, 0, width + 0.859, 0.275, depth + 0.262, tile, Fx.concrete);
          k.box(0, -0.176, front + 1.734, width + 0.818, 0.302, 3.73, shop ? tile : lawn, shop ? Fx.tile : Fx.grass);
          if (!shop) k.box(width * 0.281, -0.114, front + 2.111, 1.958, 0.249, 4.226, tile, Fx.tile);
        });
        if (!shop) {
          const sx = x + sin(angle) * (0.5 * depth + 3.276) - cos(angle) * width * 0.149;
          const sz = z + cos(angle) * (0.5 * depth + 3.276) + sin(angle) * width * 0.149;
          s.city.solid(sx, sz, horizontal ? width * 0.689 : 0.681, horizontal ? 0.681 : width * 0.689, 1.214);
        }
        if (shop || seed % 3 === 0)
          s.view.lamps.lamp(at.x, at.z, shop ? 11.233 : 7.121, 0xffc07c, shop ? 0.631 : 0.299);
        s.detail(x, z, 93, (k) => {
          frontage(k, home);
          if (!shop) yard(k, home);
        });
        const tree = across(f + 0.452 * length, sign * 6.571);
        if (!onPath(s, tree.x, tree.z, 1.354))
          trees.plant(tree.x, tree.z, 3.44 + r() * 2.641, r() > 0.4 ? 2 : 3, r() * TAU, 0.943);
      }
    }
    for (let i = 0; i <= 1; i++) {
      const pos = across(d * reach * (i ? 0.917 : 0.361), -4.07);
      if (!onPath(s, pos.x, pos.z, 0.436) && hillDistance(pos.x, pos.z) > 9.31) wires.push(pos);
    }
    s.flush(581);
  }
  wires.sort((a, b) => a.x - b.x || a.z - b.z);
  for (let i = 0; i < wires.length; i++) {
    const { x, z } = wires[i],
      p = wires[i + 1];
    const dx = p ? p.x - x : horizontal ? 1 : 0,
      dz = p ? p.z - z : horizontal ? 0 : 1;
    if (Math.hypot(dx, dz) < 0.45) continue;
    powerPole(k, x, z, dx, dz, !!p);
    s.city.solid(x, z, 0.347, 0.35, 9.311);
    k.box(x, height(x, z) + 5.491, z, 0.491, 0.197, 0.511, 0xffe3ab, Fx.lamp);
    s.view.lamps.lamp(x, z, 13.121, 0xffc87c, 0.592);
  }
  s.flush(273);
}
function pocketGardens(s: Scenery, trees: Grove) {
  const r = dice(267218);
  for (const [cx, cz, w, d] of villages.slice(0, 10)) {
    for (let i = 0; i < (w * d) / 17; i++) {
      const x = cx + (r() - 0.5) * 2 * (w + 6),
        z = cz + (r() - 0.5) * 2 * (d + 6);
      if (x < 2813 || onPath(s, x, z, 2.262) || hillDistance(x, z) < 9.14) continue;
      if (s.city.nearby(x, z).some((q) => inside({ x, z }, q, 1.051))) continue;
      const bush = r() < 0.563;
      const kind = bush ? (r() < 0.474 ? 9 : 10) : r() < 0.521 ? 2 : r() < 0.617 ? 5 : 0;
      const size = bush ? 0.651 + r() * 1.251 : 4.187 + r() * 3.365;
      trees.plant(x, z, size, kind, r() * TAU, 0.816 + 0.337 * r(), !bush);
    }
  }
  for (const [x, z, q] of [
    [2872, -1100, PI * 0.5],
    [2889, -582, 0.18],
  ]) {
    for (const d of [-1, 1]) {
      for (let i = 0; i < 10; i++) {
        const a = (i - 4.5) * 3.12;
        const px = x + a * sin(q) + d * 3.81 * cos(q),
          pz = z + a * cos(q) - d * 3.81 * sin(q);
        if (i % 3 === 1) {
          const y = height(px, pz);
          s.kit.post(px, y - 0.326, pz, 0.079, 1.64, wood, Fx.paint);
          s.kit.box(px, y + 1.378, pz, 0.313, 0.476, 0.313, 0xffc781, Fx.lamp);
          s.kit.post(px, y + 1.616, pz, 0.322, 0.124, iron, Fx.paint, 4, 0.151);
          s.view.lamps.lamp(px, pz, 7.62, 0xffaf61, 0.429);
        }
        trees.plant(px, pz, 1.071 + r() * 0.321, i % 2 ? 9 : 10, r() * TAU, 1.427, false);
        if (i % 4 === 2)
          trees.plant(px + cos(q) * d * 1.777, pz - sin(q) * d * 1.777, 6.43 + r() * 2.713, 4, r() * TAU, 0.763);
      }
    }
  }
  s.flush(246);
}
export function mountainTown(s: Scenery) {
  const trees = new Grove(s);
  const lane = (x: number, z: number, u: number, v: number) => path(s, x, z, u, v);
  for (const [i, [x, z, w, h]] of villages.entries()) {
    if (i >= 10) break;
    if (h > w) lane(x, z - h + 1, x, z + h - 1);
    else lane(x - w + 1, z, x + w - 1, z);
    if (i === 1) lane(x, -1100, x + w - 1, -1100);
    else if (i === 2) lane(x, z - h + 2, x, z + h - 2);
    else if (i === 5) lane(x - w + 1, z, x + w - 1, z);
    else if (i === 6 || i === 7) lane(x, z - h + 2, x, z + h - 2);
    else if (i === 8) lane(x - w + 1, z, x + w - 1, z);
    else if (i === 9) lane(x - w + 1, z, x + w - 1, z);
  }
  lane(2810, -1100, 2856, -1100);
  path(s, 2856, -1100, 2887, -1100, 6.62, "stone");
  lane(2887, -1100, 2902, -1100);
  steps(s.kit, 2858, -1100, 2886, -1100, 6.219, tile, 0.541);
  lane(2842, -1040, 2851, -1031);
  for (const d of [-1, 1]) handrail(s, 2856, -1100 + d * 3.231, 2888, -1100 + d * 3.231, 0.917, iron, wood);
  lane(2810, -1014, 2814, -1014);
  lane(2809, -716, 2878, -716);
  lane(2809, -599, 2886, -599);
  path(s, 2886, -599, 2892, -566, 5.621, "stone");
  steps(s.kit, 2886, -599, 2892, -566, 5.572, tile, 0.416);
  for (const d of [-1, 1])
    handrail(s, 2886.623 + 2.713 * d, -595.573, 2891.377 + 2.713 * d, -569.427, 0.894, iron, wood);
  lane(2809, -480, 2876, -480);
  lane(3011, -480, 3039, -463);
  lane(3292, -543, 3256, -543);
  path(s, 3283, -725, 3334, -725, 4.611, "stone");
  steps(s.kit, 3283, -725, 3334, -725, 4.351, tile);
  s.flush(689);
  for (let i = 0; i < 10; i++) row(s, trees, i);
  pocketGardens(s, trees);
  trees.finish();
}
