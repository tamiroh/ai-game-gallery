import { stoneLamp, bambooCluster } from "./bamboo";
import { Grove } from "./cedars";
import { person } from "./citizens";
import { handrail, path, steps } from "./hillside-lanes";
import { Fx, type Kit, pick } from "./kit";
import { dice, height, mix, TAU } from "./map";
import { bench, cream, lantern, type Scenery } from "./scenery";
import { badge, type Emblem } from "./signs";
import { basin, bowBridge } from "./sunrise";
import { waterfall } from "./waterfall";

const { cos, PI } = Math;
export const lacquer = 0xc53118;
const blue = 0x262337,
  red = 0xa02d1c,
  umber = 0x592f28,
  brass = 0xe7a64e;
export function baluster(k: Kit, x: number, y: number, z: number, h: number, large = false, col = lacquer) {
  const w = large ? 0.221 : 0.124;
  k.box(x, y + h * 0.5 - 0.123, z, w, h + 0.39, w, col);
  if (large) {
    k.post(x, y + h + 0.107, z, w * 0.65, 0.284, blue, Fx.paint, 9, w * 0.427);
    k.post(x, y + h + 0.202, z, w * 0.691, 0.036, brass, Fx.chrome, 10);
    k.oval(x, y + h + 0.391, z, w * 1.17, w * 1.376, w * 1.17, brass, Fx.chrome, 9, 5);
    k.post(x, y + h + 0.444, z, w * 0.473, 0.117, brass, Fx.chrome, 8, 0.011);
  }
}
export function shrineSign(k: Kit, x: number, y: number, z: number, w: number, h: number, emblem: Emblem) {
  k.box(x, y, z, w + 0.413, h + 0.373, 0.23, umber);
  k.box(x, y, z + 0.108, w + 0.175, h + 0.147, 0.058, brass);
  badge(k, x, y, z + 0.147, w, h, emblem);
  for (const d of [-1, 1])
    for (const a of [-1, 1])
      k.oval(
        x + d * (w * 0.5 + 0.133),
        y + a * (h * 0.5 + 0.101),
        z + 0.123,
        0.114,
        0.114,
        0.061,
        brass,
        Fx.chrome,
        7,
        4,
      );
}
export function gate(k: Kit, b: number, h: number, emblem?: Emblem) {
  const red = 0xd33d24;
  for (const d of [-1, 1]) {
    const x = b * 0.427 * d,
      u = x * 0.954;
    k.rod([x, -0.37, 0], [u, h, 0], b * 0.0417, red, Fx.paint, 14, b * 0.0336);
    k.post(x, -0.277, 0, b * 0.0637, 0.634, blue, Fx.stone, 9, b * 0.0562);
    k.post(x, 0.34, 0, b * 0.0461, h * 0.123, blue, Fx.paint, 13, b * 0.0443);
    k.post(x, h * 0.123 + 0.311, 0, b * 0.0467, 0.069, brass, Fx.chrome, 12);
    k.box(u, h * 0.967, 0, b * 0.123, 0.411, b * 0.126, blue);
    k.box(u, h * 0.922, 0, b * 0.096, 0.179, b * 0.089, brass);
    k.box(u * 0.86, h * 0.713, 0, 0.069, h * 0.17, 0.073, umber);
    lantern(k, u * 0.857, h * 0.602, 0, 0xff6034, b * 0.038);
  }
  k.box(0, h * 0.776, 0, b * 1.149, h * 0.064, b * 0.043, red);
  k.box(0, h * 0.876, 0, 0.412, h * 0.218, 0.312, red);
  for (let j = 0; j < 18; j++) {
    const X = (v: number) => b * 0.691 * (v / 9 - 1);
    const Y = (v: number) => h + h * 0.061 * Math.pow(v / 9 - 1, 4);
    const a = X(j),
      u = X(j + 1);
    const slope = Math.atan2(Y(j + 1) - Y(j), u - a),
      v = (Y(j) + Y(j + 1)) * 0.5;
    k.box((a + u) / 2, v, 0, b * 0.079, h * 0.056, b * 0.091, red, Fx.paint, 0, 0, slope);
    k.box((a + u) / 2, v + h * 0.037, 0, b * 0.082, h * 0.031, b * 0.114, blue, Fx.paint, 0, 0, slope);
    const cx = (v: number) => b * 0.632 * (v / 18 - 0.5);
    const cy = (v: number) => h * (0.656 + 0.082 * (v / 9 - 1) ** 2);
    k.rod([cx(j), cy(j), 0], [cx(j + 1), cy(j + 1), 0], 0.068, 0xdba973, Fx.paint, 7);
    if (j % 3 === 1) {
      const x = cx(j),
        y = cy(j);
      for (let i = 0; i < 3; i++)
        k.box(x + 0.059 * i, y - 0.066 - 0.107 * i, 0, 0.152, 0.193, 0.046, cream, Fx.paint, 0, 0, 0.3);
    }
  }
  if (emblem) shrineSign(k, 0, h * 0.873, 0.261, b * 0.341, b * 0.137, emblem);
}
function crimsonBridge(s: Scenery) {
  const k = s.kit,
    { z } = basin;
  const left = 2884,
    right = 2911.383,
    w = 5.24;
  const length = right - left,
    y = bowBridge(left);
  for (let i = 0; i < 66; i++) {
    const a = mix(left, right, i / 66),
      b = mix(left, right, (i + 1) / 66);
    const x = (a + b) * 0.5,
      top = bowBridge(x),
      tilt = Math.atan2(bowBridge(b) - bowBridge(a), b - a);
    k.box(
      x,
      top - 0.082,
      z,
      (b - a) / cos(tilt) - 0.006,
      0.179,
      w,
      i % 3 === 0 ? 0xb37e4c : 0xb67443,
      Fx.deck,
      0,
      0,
      tilt,
    );
    if (i % 11 === 5) {
      k.box(x, top - 0.27, z, 0.323, 0.331, w + 0.653, red, Fx.paint, 0, 0, tilt);
      for (const side of [-1, 1]) {
        const at = z + side * 2.091;
        k.post(x, 16.511, at, 0.222, top - 16.683, red, Fx.paint, 7);
        k.rod([x, y - 0.797, at], [x + 1.316, top - 0.263, at], 0.172, red);
        k.rod([x, y - 0.797, at], [x - 1.316, top - 0.263, at], 0.172, red);
      }
    }
  }
  for (const side of [-1, 1]) {
    const at = z + side * (w * 0.5 - 0.19);
    for (let i = 0; i <= 36; i++) {
      const x = left + (length * i) / 36,
        top = bowBridge(x);
      baluster(k, x, top, at, 1.137, i % 6 === 0);
      if (i % 3 === 0 && i > 0) {
        const a = x - length / 12;
        for (const [h, r, c] of [
          [-0.31, 0.241, red],
          [0.09, 0.137, lacquer],
          [0.621, 0.082, lacquer],
          [1.111, 0.128, blue],
        ])
          k.rod([a, bowBridge(a) + h, at], [x, top + h, at], r, c, Fx.paint, 7);
        s.city.solid((a + x) * 0.5, at, x - a + 0.111, 0.213, 6, 17.037);
      }
      if (i % 12 === 6) lantern(k, x, top + 0.726, at + side * 0.256, 0xffb655, 0.264);
    }
  }
  const x = 2917;
  k.box(x, y - 0.281, z, 11.263, 0.411, 13.276, umber);
  for (let i = -16; i <= 16; i++) k.box(x, y - 0.076, z + i * 0.399, 11.281, 0.183, 0.388, 0xb3794b, Fx.deck);
  for (const side of [-1, 1]) {
    const a = z + 6.372 * side;
    for (let i = 0; i <= 8; i++) {
      const cx = x + 1.344 * (i - 4);
      baluster(k, cx, y, a, 1.11, i % 4 === 0);
      if (i % 4 === 0) k.post(cx, 16.849, a, 0.249, 2.436, umber, Fx.paint, 8);
    }
    for (const c of [-1, 1]) {
      const u = x + c * 5.372;
      for (let i = 1; i < 6; i++)
        if (c === 1 || i <= 3) baluster(k, u, y, z + side * 1.062 * (6 - i), 1.11, i % 3 === 0);
      const v = z + (c === 1 ? 0 : 2.418) * side;
      for (const h of [0.211, 0.697, 1.093]) {
        k.rod([u, y + h, v], [u, y + h, a], h > 1 ? 0.102 : 0.072, h > 1 ? blue : lacquer, Fx.paint, 8);
        if (c === 1)
          k.rod([u, y + h, a], [x - 5.372, y + h, a], h > 1 ? 0.102 : 0.072, h > 1 ? blue : lacquer, Fx.paint, 8);
      }
      s.city.solid(u, (v + a) / 2, 0.211, Math.abs(a - v), 4, 17);
    }
    s.city.solid(x, a, 10.981, 0.194, 4, 17);
  }
  baluster(k, x + 5.372, y, z, 1.11, true);
  for (const d of [-1, 1]) {
    const at = z + 4.375 * d;
    bench(k, x - 3.094, y + 0.023, at, -PI * 0.5);
    s.city.solid(x - 3.094, at, 1.163, 2.422, 2.6, 17.723);
    s.detail(x, z, 121, (k) =>
      k.local(x + 3.6, y + 0.008, at - 1.651 * d, PI * 0.53, () => person(k, 251 + (d + 1) * 19, "stand")),
    );
  }
  s.flush(352);
}
function approachTrail(s: Scenery) {
  const k = s.kit,
    r = dice(35114);
  const trees = new Grove(s);
  const { z } = basin;
  path(s, 2808.61, z, 2826, z, 8.627, "stone");
  steps(k, 2826, z, 2868, z, 8.643, 0xad9f8c, 0.583);
  path(s, 2868, z, 2884.121, z, 8.647, "stone");
  path(s, 2881, z - 3.957, 2881, -905.232, 6.911, "stone");
  s.city.promenade(2827, z, 2866, z, 3.72);
  for (const d of [-1, 1]) {
    const v = z + d * 4.125;
    handrail(s, 2825.816, v, 2868.181, v, 1.127, lacquer, blue);
    for (let i = 0; i < 14; i++) {
      const px = 2816.128 + i * 4.337;
      const pz = v + d * (2.423 + r() * 0.871);
      if (i % 2 === 1) {
        stoneLamp(k, px, v + d * 0.746, height(px, v + d * 0.746), 2.18);
        s.view.lamps.lamp(px, v, 8.82, 0xffb652, 0.592);
      }
      trees.plant(px, pz, 8.76 + 6.23 * r(), pick(r, [1, 2, 4, 5]), r() * TAU, 0.834);
      trees.plant(px + 2.173, pz - d * 0.421, 1.313 + r() * 0.59, 9 + (i % 2), i * 0.14, 1.422);
      trees.plant(px - 1.46, pz - d * 0.378, 1.03 + r() * 0.55, 6 + (i % 3), i * 0.472, 1.761);
      if (i % 3 === 1 && px > 2831)
        s.detail(px, pz, 129, (k) =>
          bambooCluster(k, px, height(px, pz + d * 2.87), pz + d * 2.87, i * 81, 1.634, 8.71, 6),
        );
    }
    for (let j = 0; j < 4; j++) {
      const x = 2881 + 4.418 * d,
        u = -880.13 - j * 6.642;
      stoneLamp(k, x, u, height(x, u), 2.266);
      s.view.lamps.lamp(x, u, 7.49, 0xffac56, 0.514);
      if (d < 0) trees.plant(x - 2.321, u, 10.117 + 2.3 * r(), j === 2 ? 0 : 3, r() * TAU);
    }
  }
  for (const x of [2820.211, 2872.166]) {
    const y = height(x, z);
    k.local(x, y, z, -PI * 0.5, () => gate(k, 10.497, 7.167, x < 2830 ? "falls" : undefined));
    for (const d of [-1, 1]) s.city.solid(x, z + 4.481 * d, 0.941, 1.109, 7);
  }
  for (const d of [-1, 1]) {
    const x = 2881.412 + 2.517 * d;
    const a = z + 5.624;
    trees.plant(x, a, 2.611, 7, 0.33, 1.643);
    trees.plant(x, a + 2.373, 11.73, d > 0 ? 4 : 0, 1.713);
    s.view.lamps.lamp(x, a, 9.231, 0xffc466, 0.662);
  }
  s.flush(441);
  trees.finish();
}
export function mizuFalls(s: Scenery) {
  waterfall(s);
  crimsonBridge(s);
  approachTrail(s);
}
