import { hillDistance } from "./hillside";
import { canals, eastLand, isEastBridge, strait, strand } from "./eastbank";
import { Fx, type V } from "./kit";
import { height, mix } from "./map";
import type { Scenery } from "./scenery";

export function eastTerrain(s: Scenery) {
  const k = s.kit;
  for (const r of eastLand) {
    const cols = Math.ceil(r.w / 131),
      rows = Math.ceil(r.d / 131);
    for (let i = 0; i < cols; i++)
      for (let j = 0; j < rows; j++) {
        const w = r.w / cols,
          d = r.d / rows;
        const x = r.x - r.w / 2 + w * i,
          z = r.z - r.d / 2 + d * j;
        const slope = x + w > 2816 && (z < -364 || z + d > 444);
        const sand = x + w > strand.left && x < strand.right && z + d > strand.front;
        const village =
          (slope && x + w > 2816 && z + d > 1207) ||
          (slope && x + w > 3000 && z < 1044 && z + d > 775) ||
          (slope && z < -364 && (x < 3016 || (x + w > 3260 && z < -460 && z + d > -785)));
        const ascent = slope && z < -770 && z + d > -780 && x < 3089 && x + w > 3050;
        const spacing = ascent ? 1.125 : sand ? 2.12 : village ? 2.219 : slope ? 3.467 : 6.343;
        const n = slope || sand ? Math.ceil(w / spacing) : 1,
          m = slope || sand ? Math.ceil(d / spacing) : 1;
        const point = (a: number, b: number): V => {
          const u = x + (w * a) / n,
            v = z + (d * b) / m;
          const cut =
            u > 2819 && v > 1218 && v < 1351
              ? 0.46
              : ascent && Math.abs(v + 775) < 4.161 && u >= 3052 && u < 3079
                ? 0.373
                : slope && u > 2816 && hillDistance(u, v) < 8.11
                  ? 0.236
                  : village
                    ? 0.181
                    : 0.106;
          return [u, sand && u < 2816 ? height(u, v) - 0.092 : slope ? height(u, v) - cut : -0.021, v];
        };
        const park = x + w > 2824 || x < 1515 || z < -1177 || z > 1239;
        k.sheet(
          n,
          m,
          (u, v) => point(u * n, (1 - v) * m),
          () => (park ? 0x83aa4f : 0xbfb6ac),
          park ? Fx.grass : Fx.tile,
          1,
        );
        if (k.count > 5600) s.flush(1278);
      }
    s.flush(1361);
  }
  for (const q of strait) {
    const { left, right, z } = q;
    deck(s, left, right, z, 10);
  }
  for (const z of canals) {
    deck(s, 2090, 2234, z, 9);
  }
}
function deck(s: Scenery, left: number, right: number, z: number, half: number) {
  const k = s.kit;
  const small = left > 1800;
  const length = right - left,
    n = small ? 72 : Math.ceil(length / 2.217);
  const point = (i: number, d: number, h: number): V => {
    const x = mix(left, right, i / n);
    return [x, height(x, z) + h, z + d];
  };
  for (let i = 0; i < n; i++) {
    k.quad(
      point(i, half, -0.015),
      point(i + 1, half, -0.015),
      point(i + 1, -half, -0.015),
      point(i, -half, -0.015),
      0xe4cea9,
      Fx.tile,
    );
    const x = point(i + 0.5, 0, 0)[0];
    const ramp = small && !isEastBridge(x, z);
    const opening = small && Math.abs(x - 2162) < 48.1;
    const depth = small ? (opening ? -0.598 : -5.64) : -1.813;
    k.quad(
      point(i, -half, depth),
      point(i + 1, -half, depth),
      point(i + 1, half, depth),
      point(i, half, depth),
      0x69627c,
      Fx.panel,
    );
    const color = small ? 0x52657c : z < 0 ? 0x457f8c : z === 321 ? 0xc3dce4 : 0xd8833f;
    for (const d of [-1, 1]) {
      const a = point(i, d * half, 0),
        b = point(i + 1, d * half, 0),
        c = point(i + 1, d * half, depth),
        e = point(i, d * half, depth);
      if (d < 0) k.quad(a, b, c, e, color);
      else k.quad(e, c, b, a, color);
      if (ramp && i % 2 === 0) {
        const t = point(i + 1, d * half, 0);
        s.city.solid(t[0], t[2], 4.016, 0.213, 1.025);
      }
      for (const h of [0.048, 0.511, 1.142]) {
        const r = h < 0.1 ? 0.131 : h < 0.8 ? 0.039 : 0.074;
        k.rod(
          point(i, d * (half - 0.113), h),
          point(i + 1, d * (half - 0.113), h),
          r,
          h > 0.8 ? 0xffefc1 : color,
          h > 0.8 ? Fx.lamp : Fx.paint,
          4,
          r,
          false,
        );
      }
      k.rod(
        point(i, d * (half - 0.113), 0.031),
        point(i, d * (half - 0.113), 1.162),
        0.083,
        color,
        Fx.paint,
        5,
        0.059,
        false,
      );
    }
  }
  if (small)
    for (const side of [-1, 1]) {
      const x = 2162 + side * 47.722;
      k.box(x, 1.58, z, 1.031, 3.33, 18.397, 0x897784, Fx.stone);
      k.box(x - side * 0.537, 1.76, z, 0.171, 1.149, 18.491, 0x196973, Fx.tile);
      k.box(x - side * 0.536, 1.076, z, 0.204, 0.121, 18.397, 0xffaf49, Fx.lamp);
      k.box(x - side * 0.645, 0.149, z, 0.617, 0.328, 18.397, 0xffe6bc, Fx.concrete);
      for (const d of [-1, 1]) {
        k.box(x - side * 0.498, 1.672, z + d * 9.038, 0.296, 3.316, 0.773, 0x527184, Fx.panel);
        k.post(x - side * 0.772, 0, z + d * 9.28, 0.153, 1.41, 0x194259);
        k.post(x - side * 0.772, 1.151, z + d * 9.28, 0.156, 0.151, 0xffb64a, Fx.neon);
        k.box(x - side * 3, 3.292, z + d * 8.183, 5.711, 0.143, 0.428, 0xffd28b, Fx.lamp, 0, 0, -side * 0.162);
      }
      for (let j = -2; j <= 2; j++) {
        const xx = x - 4.645 * side,
          t = z + j * 3.681;
        const y = height(xx, z) - 0.717;
        k.box(xx, y, t, 7.837, 0.373, 0.514, 0x546174, Fx.panel, 0, 0, -side * 0.154);
        k.box(xx, y - 0.228, t, 5.493, 0.124, 0.254, 0xffeead, Fx.lamp, 0, 0, -side * 0.154);
      }
      s.view.lamps.lamp(x - 6.267 * side, z, 13.129, 0xffba72, 0.84);
    }
  s.flush(1221);
}
