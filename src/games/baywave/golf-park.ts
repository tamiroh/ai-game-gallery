import { clubhouse } from "./clubhouse";
import { Grounds } from "./grounds";
import { Fx, tone } from "./kit";
import { links, greens } from "./links";
import { mechanicalToys } from "./miniature";
import { hole, puttingKit } from "./putting-green";
import { path, steps, handrail } from "./hillside-lanes";
import { TerracePlants } from "./bougainvillea";
import { height, dice } from "./map";
import type { Simulation } from "./simulation";
import { shrub, type Scenery } from "./scenery";

const { PI } = Math;
const dark = 0x163d3f,
  green = 0x0c7049,
  gold = 0xffbe32;
function trail(s: Scenery) {
  for (const [x, z, u, v, w] of [
    [2867, 751, 2867, 974, 6.671],
    [2846, 974, 3000, 974, 8.331],
    [2821, 858, 2991, 858, 5.881],
    [2867, 799, 2991, 799, 5.461],
    [2867, 915, 2991, 915, 5.476],
    [2892.1, 799, 2892.1, 1044, 4.427],
    [2925, 799, 2925, 1041, 4.66],
    [2959, 799, 2959, 1041, 4.813],
    [2991, 801, 2991, 964, 3.86],
    [2946.75, 760, 2946.75, 799, 6.116],
    [2867, 974, 2867, 1104, 5.47],
    [2892, 1041, 2985, 1041, 5.766],
    [2892, 992, 2985, 992, 6.349],
  ]) {
    path(s, x, z, u, v, w, "stone");
    s.flush(462);
  }
  for (const [x, z, u, v, w] of [
    [2962, 974, 2999, 974, 8.421],
    [2862, 974, 2889, 974, 8.371],
    [2852, 858, 2889, 858, 5.871],
  ]) {
    steps(s.kit, x, z, u, v, w, 0xd2b485, 0.416);
    for (const d of [-1, 1]) {
      const p = d * w * 0.485;
      handrail(s, x, z + p, u, v + p, 1.082, green, gold, false);
    }
    s.flush(258);
  }
}
function flights(s: Scenery, p: TerracePlants) {
  const k = s.kit;
  for (const d of [-1, 1]) {
    const z = 974 + 6.144 * d;
    for (let i = 0; i < 36; i++) {
      const x = 2962.5 + i,
        y = height(x, 974),
        h = Math.max(1, y - links.y + 0.224);
      k.box(x, y - h * 0.5, z, 1.019, h, 4.081, 0xe5c087, Fx.cutStone);
      k.box(x, y + 0.053, z, 1.015, 0.248, 4.18, 0xffebc4, Fx.concrete, 0, 0, 0.516);
      if (i > 0 && i < 35) s.city.solid(x, z, 1.03, 3.884, h + 1.119, y - h);
      if (i % 4 === 1) {
        const u = z + d * 2.111;
        k.box(x, y - h * 0.5, u, 0.36, h, 0.36, 0xffe2ab, Fx.limewash);
        k.post(x, y + 0.097, z - d * 1.644, 0.176, 0.78, green, Fx.panel, 8, 0.126);
        k.oval(x, y + 0.928, z - d * 1.644, 0.348, 0.358, 0.346, 0xffdd8c, Fx.lamp, 8, 5);
        if (i % 8 === 1) s.view.lamps.lamp(x, z - d * 1.644, 9.781, 0xffcc71, 0.388);
      }
    }
    for (let j = 0; j < 4; j++) {
      const x = 2970.27 + j * 5.677;
      p.vine(x, height(x, 974) - 5.729, z + 2.079 * d, d > 0 ? 0 : PI, j, 0.974);
    }
    s.detail(2980, z, 103, (k) => {
      const r = dice(d + 51643);
      k.local(2980, 0, z, 0, () => {
        for (let i = 0; i < 36; i++) {
          const x = i - 17.5,
            y = height(2980 + x, 974) + 0.229;
          k.box(x, y - 0.083, 0, 1.15, 0.239, 3.293, 0x826536, Fx.stone, 0, 0, 0.523);
          k.local(x, y - 0.065, 0, PI * 0.5, () => shrub(k, 0, 0, 0, 3.761, 0.647, 1.631));
          for (let n = 0; n < 17; n++) {
            const u = x + r() - 0.5,
              v = r() * 3.351 - 1.676,
              h = y + (u - x) * 0.548 + 0.278 + 0.459 * r();
            const color = [0xf24a27, 0xffb91f, 0xf85789, 0xffdd56, 0x9965d8, 0xfff2d9][Math.floor(i / 3) % 6];
            const size = 0.128 + 0.133 * r();
            k.oval(u, h, v, size, 0.13, size, tone(color, 0.75 + r() * 0.49), Fx.bloom, 6, 4);
            k.oval(u, h + 0.069, v, 0.081, 0.043, 0.083, gold, Fx.paint, 5, 3);
          }
        }
      });
    });
    s.flush(407);
  }
}
function garden(s: Scenery) {
  const r = dice(3766),
    p = new TerracePlants(s);
  const g = new Grounds(s, 0, 0, links.y);
  flights(s, p);
  for (const { x, z, color } of greens) {
    for (const d of [-1, 1]) {
      for (const i of [-1, 1]) {
        const dx = x + 11.291 * d,
          dz = z + i * 19.882;
        if (dz > 961 && dx > 2963) continue;
        if (r() < 0.61) p.pine(dx, dz, 7.312 + r() * 3.672, Math.floor(1000 * r()));
        else p.tree(dx, dz, 8.113 + r() * 3, Math.floor(1000 * r()));
      }
      const px = x + 11.621 * d;
      g.planter(px, z, 1.777, 9.442, dark, true);
      for (const i of [-1, 1]) g.post(px, z + i * 6.861, dark, 0xffe9ad, 5.722);
      g.seat(px - 1.471 * d, z + 10.993, (-d * PI) / 2);
      const t = z + 20.083;
      if (t > 961 && x > 2963) continue;
      g.planter(x + d * 6.323, t, 5.317, 1.751, tone(color, 0.893), true);
    }
    g.draw((k) => k.flat(x, 0.019, z, 21.563, 35.779, 0x73ac3d, Fx.grass));
    s.flush(292);
  }
  for (const z of [778, 812, 846, 869, 887, 903, 931, 957, 984, 1012, 1036, 1067, 1089]) {
    for (const d of [-1, 1]) {
      const x = 2867 + d * 4.773;
      if (z < 970 || z > 986) p.pine(x, z, 7.166 + 4.68 * r(), Math.floor(999 * r()));
    }
  }
  for (let n = 0; n < 10; n++) p.tree(2894 + n * 9.688, 790, 9.412 + 4.59 * r(), n);
  g.finish();
  p.finish();
}
export function pearlLinks(s: Scenery) {
  trail(s);
  garden(s);
  clubhouse(s);
  greens.forEach((g, i) => hole(s, g, i));
  const toys = mechanicalToys(s, greens[2], greens[4]);
  const active = puttingKit(s);
  return (sim: Simulation, t: number, photo: boolean) => {
    toys(t);
    active(sim, t, photo);
  };
}
