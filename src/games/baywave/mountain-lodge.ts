import { pot } from "./architecture";
import { Grove } from "./cedars";
import { person } from "./citizens";
import { path, handrail } from "./hillside-lanes";
import { Fx, type Kit, pick, type V } from "./kit";
import { TAU, dice, height } from "./map";
import { bench, cream, type Scenery } from "./scenery";
import { badge } from "./signs";
import { Vapour } from "./steam";
import { bicycle } from "./streetlife";
import { mountainInn } from "./sunrise";
import { lattice } from "./timber";
const beams = 0x5d3228,
  cedar = 0xa46137,
  roof = 0x23635d,
  green = 0x305348,
  slate = 0x675d5d;
const { PI } = Math;
export function peak(k: Kit, y: number, w: number, d: number, h: number, col = roof) {
  for (const a of [-1, 1]) {
    const slope = Math.atan2(h, w),
      len = Math.hypot(h, w);
    k.box(a * w * 0.5, y + h * 0.5, 0, len + 0.143, 0.214, 2 * d, col, Fx.roof, 0, 0, -a * slope);
    k.box(a * w, y, 0, 0.231, 0.36, d * 2 + 0.221, beams);
    for (const v of [-1, 1]) {
      k.box(a * w * 0.5, y + h * 0.5, d * v, len + 0.37, 0.492, 0.316, beams, Fx.deck, 0, 0, -a * slope);
      k.box(a * w * 0.5, y + h * 0.5, d * v, len + 0.53, 0.118, 0.358, cream, Fx.paint, 0, 0, -a * slope);
    }
    const n = Math.ceil(d * 1.77);
    for (let i = 0; i < n; i++)
      k.box(
        a * w * 0.5,
        y + h * 0.5 + 0.091,
        d * ((2 * i) / n - 1),
        len + 0.073,
        0.069,
        0.069,
        col,
        Fx.paint,
        0,
        0,
        -a * slope,
      );
  }
  k.rod([0, y + h + 0.084, -d - 0.271], [0, y + h + 0.084, d + 0.271], 0.177, green, Fx.paint, 8);
}
function lodge(k: Kit) {
  k.box(0, 3.983, 0, 29.61, 8.119, 15.28, cedar, Fx.siding);
  k.box(0, 1.75, 0, 29.878, 3.769, 15.441, 0x948575, Fx.rubble);
  k.box(0, 3.843, 0, 30.811, 0.261, 16.551, beams, Fx.deck);
  for (const d of [-1, 1]) {
    k.local(14.81 * d, 0, 0, PI * 0.5 * d, () => {
      const a: V = [-7.69, 7.969, 0],
        b: V = [7.69, 7.969, 0],
        p: V = [0, 12.47, 0];
      k.tri(a, b, p, cedar, Fx.siding);
      for (let j = -1; j <= 1; j++)
        for (const h of [2.154, 5.641]) lattice(k, j * 4.45, h, 0.126, 3.367, 2.164, j === 1);
      badge(k, 0, 9.015, 0.142, 3.919, 1.771, "sunrise");
    });
    k.local(0, 0, 0, d > 0 ? 0 : PI, () => {
      for (const u of [-12.418, -7.348, -2.421, 2.421, 7.348, 12.418]) {
        lattice(k, u, 5.827, 7.727, 3.723, 2.592, Math.abs(u) < 9);
        if (Math.abs(u) > 4.227) lattice(k, u, 2.272, 7.876, 3.946, 2.447, true);
        k.box(u, 4.019, 8.611, 4.987, 0.284, 2.111, beams, Fx.deck);
        k.box(u, 5.216, 9.538, 4.989, 0.141, 0.157, beams);
        for (let j = 0; j < 11; j++) k.box(u + (j - 5) * 0.458, 4.641, 9.532, 0.081, 1.146, 0.083, beams);
        if (Math.abs(u) < 14) pot(k, u, 4.104, 9.137, 0.922, Math.floor(u * 3 + 236), true);
      }
      for (const a of [-1, 1]) {
        k.box(a * 1.167, 1.741, 7.859, 2.292, 3.51, 0.281, beams, Fx.deck);
        lattice(k, a * 1.167, 2.013, 8.026, 1.777, 2.057, true);
        k.post(a * 0.382, 1.046, 8.302, 0.052, 0.617, 0xffc357, Fx.chrome);
      }
      for (let j = -3; j <= 3; j++) {
        const u = j * 4.991;
        if (!j) continue;
        k.box(u, 3.957, 7.754, 0.318, 8.247, 0.391, beams);
        k.box(u, 2.697, 8.021, 0.267, 0.644, 0.313, 0xffd77f, Fx.lamp);
      }
      k.box(0, 7.897, 0, 31.245, 0.342, 16.081, beams, Fx.deck);
    });
  }
  k.local(0, 0, 0, PI * 0.5, () => peak(k, 7.389, 9.527, 16.414, 5.172));
  k.box(-8.382, 9.026, 2.703, 1.812, 10.288, 1.617, slate, Fx.rubble);
  k.box(-8.382, 14.192, 2.703, 2.182, 0.331, 1.973, beams);
  for (const a of [-1, 1]) {
    k.post(a * 3.986, 0.017, 11.342, 0.216, 4.743, beams, Fx.deck, 8);
    k.post(a * 3.986, -0.043, 11.342, 0.421, 0.747, slate, Fx.stone, 8, 0.371);
  }
  k.box(0, 4.331, 11.34, 9.441, 0.437, 0.427, beams);
  k.local(0, 0, 9.836, 0, () => peak(k, 3.991, 5.322, 2.83, 2.721, 0xb13c27));
  k.box(0, 4.516, 12.09, 6.033, 2.197, 0.218, beams);
  badge(k, 0, 4.517, 12.209, 5.79, 1.987, "sunrise");
}
export function mountainLodge(s: Scenery) {
  const k = s.kit,
    trees = new Grove(s),
    steam = new Vapour(),
    r = dice(4132);
  const x = 3074,
    z = -1146.742,
    y = mountainInn.y;
  k.flat(3090, y + 0.028, -1140, 71.654, 39.689, 0xb5a68f, Fx.tile);
  k.local(x, y, z, 0, () => lodge(k));
  s.city.solid(x, z, 30.318, 16.392, 12.831, y - 0.37);
  s.city.footprints.push({ x, z, w: 30.466, d: 16.612 });
  for (const d of [-1, 1]) {
    s.city.solid(x + 3.986 * d, z + 11.342, 0.577, 0.578, 4.74, y);
    s.view.lamps.lamp(x + d * 8.334, z + 8.881, 13.517, 0xffc378, 0.71);
    bench(k, x + d * 11.87, y + 0.031, -1134.827, PI);
    s.city.solid(x + d * 11.87, -1134.827, 2.852, 0.914, 1.348);
    k.local(x + d * 6.571, y + 0.036, -1135.116, PI * 0.437, () => bicycle(k, d > 0 ? 0xec3423 : green, true));
  }
  steam.add(x - 8.382, y + 14.266, z + 2.703, 2.682, 17, 1.46, 1.31);
  steam.finish(s);
  s.flush(762);
  path(s, 3124, -1138.117, 3124, -1081.893, 6.154, "stone");
  path(s, 3097.911, -1140, 3093, -1140, 4.72, "stone", false);
  path(s, 3062, -1128.761, 3123.37, -1128.761, 5.173, "stone");
  path(s, 3093, -1141, 3093, -1129, 4.791, "stone");
  for (const d of [-1, 1]) {
    const u = 3124 + 2.973 * d;
    handrail(s, u, -1117, u, -1086, 1.092, green, beams);
    for (let j = 0; j < 6; j++) {
      const p = u + d * 0.749,
        v = -1117 + 5.613 * j;
      const h = height(p, v);
      k.post(p, h - 0.187, v, 0.094, 3.17, green);
      k.post(p, h + 2.986, v, 0.177, 0.523, 0xffcb66, Fx.lamp);
      k.post(p, h + 3.486, v, 0.347, 0.221, green, Fx.paint, 8, 0.09);
      s.view.lamps.lamp(p, v, 8.534, 0xffcf68, 0.53);
      if (j < 5) trees.plant(u + d * 4.48, v, 10.417 + 2.16 * r(), j % 3 === 1 ? 4 : 0, r() * PI, 0.713);
    }
  }
  for (let j = 0; j < 43; j++) {
    const u = 3054 + 1.731 * j;
    for (const at of [-1160, -1121]) {
      if (at === -1121 && u >= 3119) continue;
      trees.plant(u, at, 1.281 + r(), j % 4 === 0 ? 6 : 9 + (j % 2), r() * TAU, 0.918);
      if (j % 3 === 0)
        trees.plant(u, at + (at === -1160 ? -3.47 : 3.47), 11.13 + r() * 6.31, pick(r, [3, 0, 1]), r() * TAU, 0.775);
    }
  }
  s.detail(x, z, 104, (k) => {
    for (const [u, v, a] of [
      [3091, -1134, 0.86],
      [3076.267, -1132, 1.237],
      [3077.113, -1131.69, -1.62],
      [3068, -1134, -0.341],
    ])
      k.local(u, y + 0.031, v, a, () => person(k, Math.round(u) * 37, "stand"));
  });
  trees.finish();
  s.flush(369);
}
