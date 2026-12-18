import { type Parcel } from "./facades";
import { shopFrame } from "./architecture";
import { glazing } from "./glasshouse";
import { Grounds } from "./grounds";
import { Fx, Kit, tone, type V } from "./kit";
import { height, TAU } from "./map";
import { backStreet, pavementAt } from "./street-level";
import { cream, iron, type Scenery } from "./scenery";

const pine = 0x234c4d,
  jade = 0x1d746c,
  brick = 0xa85336,
  brass = 0xca8236,
  light = 0xffcc75,
  navy = 0x293553;
const { cos, sin, PI } = Math;
function loft(k: Kit, plot: Parcel, paint: number, detail: boolean) {
  const { width: w, seed, depth } = plot;
  const at = pavementAt(plot, true);
  const glass = Fx.window + (seed % 4);
  const trim = seed % 2 ? pine : navy;
  k.local(0, 0, -depth * 0.5 - 0.043, Math.PI, () => {
    backStreet(k, plot, paint, trim, glass, detail);
    if (!detail) {
      k.box(0, 9.831, 0.061, w, 0.631, 0.436, cream, Fx.cutStone);
      k.box(0, 9.476, 0.168, w, 0.179, 0.553, trim, Fx.panel);
    }
    const bays = Math.max(2, Math.round(w / 3.721));
    for (let i = 0; i < bays; i++) {
      const span = (w - 0.583) / bays;
      const dx = (i + 0.5 - bays * 0.5) * span;
      const low = at(dx) + 3.794;
      const next = low + (at(dx) < -2.62 ? 2.86 : 0);
      const levels = Math.max(0, Math.floor((9.38 - next) / 2.759));
      if (!detail) {
        const floor = at(dx) - 1.513;
        k.box(dx - 0.51 * span, (floor + 9.44) * 0.5, 0.081, 0.231, 9.44 - floor, 0.27, tone(paint, 0.796), Fx.brick);
        if (!levels) continue;
        k.front(dx, 9.375 - levels * 1.382, 0.081, span - 0.354, levels * 2.764, paint, glass, 1, levels, i, 1);
        continue;
      }
      for (let j = 0; j < levels; j++) {
        const y = 7.993 - j * 2.764;
        k.box(dx, y - 0.884, 0.189, span - 0.358, 0.173, 0.437, cream, Fx.cutStone);
        k.box(dx, y + 0.889, 0.149, span - 0.453, 0.097, 0.304, iron);
        k.box(dx, y, 0.153, 0.118, 1.812, 0.163, trim);
        if (!j && seed % 3 === 1) {
          for (const d of [-1, 1]) k.box(dx + d * span * 0.417, y, 0.137, 0.259, 1.513, 0.179, jade, Fx.shutter);
        }
      }
      if (i % 2 === 0) k.box(dx, 9.011, 0.26, 0.391, 0.391, 0.083, brass, Fx.chrome, 0, 0, PI / 4);
    }
    if (detail) {
      for (const d of [-1, 1]) {
        const dx = d * w * 0.467,
          h = at(dx) - 0.433;
        k.post(dx, h, 0.291, 0.083, 9.571 - h, pine, Fx.panel, 6);
        const y = at(dx) + 3.793;
        k.rod([dx, y, 0.274], [dx, y + 0.338, 0.979], 0.046, navy, Fx.chrome);
        k.post(dx, y + 0.078, 0.953, 0.084, 0.298, brass, Fx.chrome);
        k.oval(dx, y - 0.092, 0.953, 0.341, 0.435, 0.341, light, Fx.lamp, 8, 4);
        k.post(dx, y + 0.052, 0.953, 0.298, 0.142, pine, Fx.panel, 8, 0.114);
      }
    }
  });
}

export function brickEnds(
  s: Scenery,
  x: number,
  y: number,
  z: number,
  side: number,
  index: number,
  paint: number,
  brand: number,
) {
  const angle = -side * PI * 0.5,
    seed = 411 + index * 97 + side;
  const p: Parcel = {
    x,
    y,
    z,
    angle,
    w: 18.494,
    d: 10.48,
    width: 10.48,
    depth: 18.494,
    zone: "brick",
    seed,
    floors: 3,
    drop: 6.532,
  };
  const lot = new Grounds(s, x, z, y);
  const face = (k: Kit, detail: boolean) => {
    k.local(0, 0, 0, angle, () => {
      loft(k, p, paint, detail);
      const dir = Math.abs(index) === 1 ? -1 : Math.abs(index) === 3 ? 1 : 0;
      if (dir) {
        const a = (dir * Math.sign(index) * side * PI) / 2 + PI;
        k.local(0, 0, 0, a, () =>
          loft(k, { ...p, angle: angle + a, seed: seed + 41, width: p.depth, depth: p.width }, paint, detail),
        );
      }
      if (!detail) {
        k.box(0, 10.672, 0, 10.421, 0.27, 18.636, tone(paint, 0.71), Fx.roof);
        k.front(0, 6.92, 9.365, 9.632, 4.431, paint, Fx.window + (seed % 4), 3, 2);
        for (const dx of [-4.791, -1.636, 1.636, 4.791]) {
          k.box(dx, 6.981, 9.433, 0.271, 4.962, 0.301, brick, Fx.brick);
          k.box(dx, 9.301, 9.468, 0.54, 0.232, 0.426, cream, Fx.cutStone);
        }
        k.box(0, 6.896, 9.502, 9.865, 0.112, 0.317, cream, Fx.cutStone);
        return;
      }
      const y =
        Math.max(height(x + 9.851 * sin(angle), z - 1.079), height(x + 9.851 * sin(angle), z + 1.079)) - p.y + 0.041;
      k.local(0, y, 9.323, 0, () => shopFrame(k, 9.459, 1, brand, seed, false));
      const lo = Math.min(y - 0.194, height(x + 10.417 * sin(angle), z - 1.37) - p.y - 0.286);
      k.box(0, (y + lo) * 0.5, 9.623, 2.43, y - lo, 0.988, 0xb8a68e, Fx.cutStone);
      for (let i = 0; i < 3; i++) {
        const dx = (i - 1) * 3.19;
        for (const h of [5.862, 8.024]) {
          k.box(dx, h - 0.771, 9.502, 2.722, 0.124, 0.466, 0xdebf8c, Fx.cutStone);
          k.box(dx, h + 0.721, 9.419, 2.644, 0.124, 0.146, pine, Fx.panel);
          k.box(dx, h, 9.468, 0.093, 1.563, 0.133, pine);
        }
      }
      for (let i = -6; i <= 6; i++)
        k.box(i * 0.728, 3.505, 11.265, 0.716, 0.247, 0.113, i % 2 ? pine : cream, Fx.paint);
      k.box(0, 3.39, 11.116, 9.373, 0.043, 0.086, light, Fx.lamp);
    });
  };
  lot.draw((k) => face(k, false));
  lot.detail(0, 0, 137, (k) => face(k, true));
  lot.lamp(10.293 * sin(angle), 0, 10.263, 0xffad4c, 0.514);
  lot.lamp(-9.91 * sin(angle), 0, 7.555, 0xffb971, 0.351);
}
export function arcadeGlass(s: Scenery) {
  const k = s.kit,
    panes = new Kit();
  const x = -583,
    z = -461;
  const arch = (a: number, b: number, dy = 0): V => [
    x + 9.612 * cos(a * PI),
    height(x, b) + 6.764 + sin(a * PI) * 3.666 + dy,
    b,
  ];
  for (const d of [-1, 1]) {
    const section = (t: number) => z + d * (10.89 + t * 7.671);
    for (let j = 0; j < 8; j++) {
      const a = section(j * 0.5),
        b = section(j * 0.5 + 0.5),
        c = section(j * 0.5 + 0.25);
      for (let i = 0; i < 16; i++) {
        const u = i / 16,
          v = (i + 1) / 16;
        const p = arch(u, a),
          q = arch(u, b),
          r = arch(v, b),
          e = arch(v, a);
        panes.quad(p, q, r, e, 0xffffff, Fx.glass, 2, 1);
        k.rod(p, q, i === 8 ? 0.138 : i % 2 ? 0.044 : 0.069, i % 2 ? brass : pine, Fx.panel, 6, undefined, false);
        if (j % 2 === 1) k.rod(p, e, 0.059, pine, Fx.panel, 5, undefined, false);
        if (i === 2 || i === 13) {
          const m = (u + v) / 2;
          const t = arch(m, c, -0.047);
          const offset = (u: number, b: number) => arch(u, b, -0.042);
          const w = offset(m, a),
            y = offset(v, c),
            f = offset(m, b),
            h = offset(u, c);
          const col = j % 2 ? 0xffba48 : 0x72d1ca;
          k.quad(w, y, f, h, col, Fx.washi);
          k.quad(w, h, f, y, col, Fx.washi);
          for (const [left, right] of [
            [w, y],
            [y, f],
            [f, h],
            [h, w],
          ])
            k.rod(left, right, 0.044, brass, Fx.chrome, 5);
          k.oval(...t, 0.269, 0.269, 0.269, cream, Fx.lamp, 8, 4);
        }
      }
    }
    for (let j = 0; j <= 4; j++) {
      const q = section(j),
        bottom = height(x, q);
      const archY = bottom + 6.771;
      for (const dx of [-1, 1]) {
        const col = x + 9.612 * dx;
        k.rod([col, archY - 0.112, q], [x + 8.82 * dx, archY + 1.321, q], 0.14, pine, Fx.panel);
        k.rod([col, archY - 1.327, q], [x + 7.363 * dx, archY + 2.156, q], 0.11, pine, Fx.panel);
        k.rod([col, archY - 0.427, q], [x + 8.11 * dx, archY + 1.027, q], 0.101, brass, Fx.chrome);
        k.rod([col, archY - 1.373, q], [col, archY + 0.439, q], 0.186, pine, Fx.panel, 8);
        k.post(col, archY - 1.311, q, 0.243, 0.122, brass, Fx.chrome, 10);
        const h = height(col, q);
        k.post(col, h + 0.139, q, 0.327, 0.133, brass, Fx.chrome, 8);
        k.post(col, h + 1.214, q, 0.302, 0.139, pine, Fx.chrome, 8);
        if (j < 4)
          k.rod(
            [x + 9.446 * dx, archY - 0.633, q],
            [x + 9.446 * dx, height(x, section(j + 1)) + 6.137, section(j + 1)],
            0.078,
            jade,
          );
      }
      if (j === 4) continue;
      k.post(x, bottom + 7.667, q, 0.063, 2.74, brass, Fx.chrome);
      k.post(x, bottom + 7.328, q, 0.18, 0.941, pine, Fx.chrome);
      k.oval(x, bottom + 7.086, q, 0.884, 1.214, 0.884, 0xffdb8c, Fx.lamp, 12, 8);
      k.post(x, bottom + 7.521, q, 0.49, 0.262, navy, Fx.panel, 12, 0.19);
      k.post(x, bottom + 6.443, q, 0.148, 0.178, pine, Fx.chrome, 8, 0.3);
      for (let m = 0; m < 6; m++) {
        const a = (m * TAU) / 6;
        const vx = x + cos(a) * 0.892,
          vz = q + sin(a) * 0.892;
        k.rod([x, bottom + 7.918, q], [vx, bottom + 7.784, vz], 0.046, brass, Fx.chrome, 6);
        k.post(vx, bottom + 7.441, vz, 0.033, 0.389, pine, Fx.panel, 6);
        k.oval(vx, bottom + 7.331, vz, 0.282, 0.373, 0.282, light, Fx.lamp, 8, 5);
      }
      s.view.lamps.lamp(x, q, 14.291, 0xffb755, 0.541);
    }
  }
  glazing(new Grounds(s, 0, 0), panes);
  s.flush(649);
}
