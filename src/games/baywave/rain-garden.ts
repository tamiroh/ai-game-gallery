import { Grove } from "./cedars";
import { Grounds } from "./grounds";
import { Fx, type Kit } from "./kit";
import { bordersRoute, lawn, walkway, type Track } from "./landscape";
import { height, TAU } from "./map";
import type { Scenery } from "./scenery";
const { sin, cos, PI } = Math;
const x = -437.122,
  z = -522.342;
const rose = 0xd3495b,
  amber = 0xe5ae39,
  teal = 0x267e78,
  peach = 0xe97543,
  blue = 0x407bb3,
  plum = 0x7953a4;
const sky = 0x7bbed5,
  dark = 0x254364,
  brass = 0xf5ad43,
  cream = 0xfff2c5;
const palette = [rose, peach, amber, teal, blue, plum];
const root = (s: Scenery, x: number, z: number) => new Grounds(s, x, z, height(x, z));
export function rainGarden(s: Scenery) {
  lawn(s, -465.18, -529.836, -444.72, -496.253, 0x7da642);
  lawn(s, -430.302, -544.817, -421.864, -495.317, 0x84a545);
  lawn(s, -424.429, -537.682, -391.369, -524.941, 0x6ca645);
  lawn(s, -402.816, -562.592, -386.991, -477.711, 0x81ae54);
  lawn(s, -446.456, -542.774, -429.278, -500.636, 0x7d9f44);
  lawn(s, -465.123, -562.628, -454.172, -548.574, 0x83a548);
  lawn(s, -448.615, -546.244, -445.132, -526.884, 0x80a447);
  const paths: Track[] = [];
  const link = (points: number[][], w: number, tone: number, lift: number, material = Fx.cobble) =>
    paths.push(walkway(s, points, w, material, tone, lift));
  link(
    [
      [-460.412, -576.817],
      [-459.779, -562.382],
      [-458.472, -553.784],
      [-453.966, -550.005],
      [-444.232, -549.08],
      [x, -546.379],
      [x, -538.732],
      [x, z],
      [x, -506.28],
      [x, -499.64],
      [-441.993, -497.145],
      [-453.479, -496.891],
      [-458.962, -492.335],
      [-459.562, -482.395],
      [-459.93, -470.499],
    ],
    4.097,
    0xdaa168,
    0.084,
    Fx.tile,
  );
  link(
    [
      [-483.001, -522.378],
      [-471.07, -522.376],
      [-464.783, -522.376],
      [-458.671, -522.327],
      [-449.573, z],
      [x, z],
      [-426.54, -522.307],
      [-425.102, -526.118],
      [-421.512, -530.864],
      [-403.269, -530.908],
      [-381.915, -531.062],
    ],
    3.181,
    0xb5644b,
    0.061,
  );
  link(
    [
      [-482.798, -505.924],
      [-475.529, -505.889],
      [-465.537, -505.916],
      [-458.765, -506.922],
      [-449.474, -509.661],
      [x, -510.617],
      [-422.687, -510.66],
      [-405.098, -510.713],
      [-382.706, -510.883],
    ],
    3.172,
    0xbd7753,
    0.069,
  );
  link(
    [
      [-481.729, -555.783],
      [-472.92, -555.792],
      [-464.656, -555.763],
      [-458.742, -553.762],
    ],
    2.561,
    0xd28c58,
    0.068,
  );
  link(
    [
      [-462.215, -549.266],
      [-462.774, -539.62],
      [-461.998, -532.927],
      [-458.675, -522.356],
      [-457.966, -513.835],
      [-458.755, -506.926],
      [-459.154, -491.537],
    ],
    2.56,
    0xe5c196,
    0.077,
  );
  link(
    [
      [-401.696, -576.491],
      [-401.342, -561.366],
      [-398.297, -548.936],
      [-396.903, -530.921],
      [-396.642, -510.825],
      [-396.641, -497.51],
      [-399.811, -484.642],
      [-402.111, -470.162],
    ],
    3.193,
    0xd9945d,
    0.089,
  );
  link(
    [
      [x, -546.346],
      [-429.283, -548.692],
      [-422.811, -550.382],
      [-413.224, -550.496],
      [-400.441, -551.062],
      [-382.573, -552.118],
    ],
    2.377,
    0xc4915c,
    0.071,
  );
  link(
    [
      [x, -499.536],
      [-431.356, -495.622],
      [-421.607, -494.497],
      [-409.38, -494.104],
      [-398.09, -494.775],
      [-382.718, -494.722],
    ],
    2.664,
    0xdeaa76,
    0.052,
  );
  s.flush(525);
  court(s, paths);
}
function court(s: Scenery, paths: Track[]) {
  const g = new Grounds(s, 0, 0),
    grove = new Grove(s);
  const angle = PI / 2;
  for (const d of [-1, 1]) {
    const a = x + d * 4.313;
    for (const j of [-2, -1, 1, 2]) {
      const b = z + j * (Math.abs(j) === 1 ? 3.736 : 8.876);
      const place = root(s, a, b);
      place.seat(0, 0, -d * angle);
      if ((j + d + 2) % 3) place.sitter(0, 0, -d * angle);
    }
    for (let j = -8; j <= 8; j++) {
      if (j === 0 || j === 5) continue;
      const px = x + d * 2.592,
        pz = z + 2.311 * j;
      const base = root(s, px, pz);
      base.draw((k) => {
        const a = Math.atan((height(px, pz - 0.65) - height(px, pz + 0.65)) / 1.3);
        k.box(0, 0.059, 0, 0.762, 0.047, 0.762, cream, Fx.marble, a);
        k.box(0, 0.069, 0, 0.649, 0.055, 0.649, palette[(j + 9 + d) % 6], Fx.cobble, a);
        k.box(0, 0.081, 0, 0.228, 0.058, 0.228, cream, Fx.marble, a, 0.786);
      });
    }
    const px = x + d * (d < 0 ? 9.751 : 8.073),
      pz = z + (d < 0 ? 5.449 : -14.129);
    const spot = root(s, px, pz);
    spot.draw((k) => k.local(0, 0.197, 0, -d * angle, () => cart(k, d < 0)));
    spot.solid(0, 0, 1.627, 4.211, 2.918, -0.28);
    spot.detail(0, 0, 61, (k) => k.local(0, 0.197, 0, 0, () => sweets(k, d < 0)), -d * angle);
    spot.lamp(-d * 1.017, 0, 9.046, 0xffc688, 0.487);
    const xx = px + d * 1.271;
    root(s, xx, pz - 1.522).guest(0, 0, d * 2.031);
  }
  const shade = (a: number, b: number, size: number, n: number) => {
    if (paths.some((t) => bordersRoute(t, a, b, 0.787))) return;
    if (!g.tree(a, b, size, n)) return;
    for (let j = 0; j < 7; j++)
      grove.plant(
        a + cos(j * 2.35) * 0.917,
        b + sin(j * 2.35) * 0.916,
        0.972 + 0.327 * cos(j + a),
        j % 3 === 0 ? 9 : 10,
        a + b + j * 1.154,
        1.042,
        false,
      );
  };
  for (const d of [-1, 1])
    for (const j of [-17.833, -10.13, -4.012, 3.678, 8.924, 17.135]) {
      const px = x + d * 7.746,
        pz = z + j;
      if ((j === -17.833 && d > 0) || (j === 3.678 && d < 0)) continue;
      shade(px, pz, 6.955 + 0.841 * sin(px + pz), j > 0 ? 2 : 4);
    }
  for (let j = 0; j < 6; j++)
    for (const d of [-1, 1]) {
      const px = -396.624 + d * 5.109 + 1.191 * cos(j * 2.62 + d),
        pz = -557.751 + j * 13.865;
      shade(px, pz, 8.037 + sin(j), j % 3 === 0 ? 5 : 1);
    }
  for (const [a, b, n] of [
    [-455.13, -527.149, 0],
    [-450.082, -528.354, 2],
    [-453.067, -519.17, 4],
    [-455.272, -512.97, 2],
    [-451.84, -513.515, 4],
    [-454.543, -501.033, 3],
    [-446.617, -501.859, 3],
    [-462.752, -517.624, 5],
    [-462.621, -502.54, 5],
    [-424.021, -518.29, 2],
    [-424.619, -501.841, 4],
    [-428.721, -502.303, 2],
    [-423.91, -540.524, 3],
    [-417.246, -535.41, 4],
    [-411.482, -527.941, 4],
    [-407.91, -532.82, 1],
    [-394.742, -566.627, 1],
    [-391.815, -493.115, 2],
    [-391.761, -499.919, 5],
    [-391.611, -482.457, 2],
  ])
    shade(a, b, 6.742 + sin(a + b), n);
  for (const [a, b] of [
    [-453.147, -525.618],
    [-464.582, -533.247],
    [-454.247, -510.988],
    [-455.731, -504.139],
    [-425.262, -513.872],
    [-412.399, -514.812],
    [-399.926, -513.826],
    [-400.349, -527.461],
    [-421.479, -534.276],
    [-430.633, -544.447],
    [-442.249, -544.868],
    [-444.034, -499.189],
    [-432.21, -500.754],
    [-400.622, -490.541],
  ])
    root(s, a, b).post(0, 0, teal, 0xffd37d, 4.187);
  grove.finish();
  g.finish(424);
}
export function cart(k: Kit, pops: boolean, level = false) {
  const c = pops ? peach : teal,
    b = pops ? rose : sky;
  k.box(0, 0.648, 0, 3.691, 1.103, 1.342, c, Fx.panel);
  k.box(0, 0.173, 0, 3.832, 0.167, 1.449, b);
  k.box(0, 1.136, 0, 3.923, 0.162, 1.607, cream, Fx.lacquer);
  k.box(0, 1.071, 0.753, 3.616, 0.081, 0.063, brass, Fx.lamp);
  for (const d of [-1, 1]) {
    const y = level ? 0.155 : 0.157 + (pops ? -0.131 : 0.136) * d;
    k.rod([d * 1.317, y, 0.604], [d * 1.317, y, 0.763], 0.366, dark, Fx.rubber, 16);
    k.rod([d * 1.317, y, 0.764], [d * 1.317, y, 0.827], 0.267, cream, Fx.paint, 12);
    k.rod([d * 1.317, y, 0.828], [d * 1.317, y, 0.841], 0.132, b, Fx.panel, 12);
    k.post(d * 1.622, 1.221, 0.04, 0.061, 1.599, dark, Fx.paint, 8);
    k.rod([d * 1.622, 2.366, 0], [d * 1.119, 2.827, 0], 0.033, dark, Fx.chrome);
    k.box(0, 2.823, d * 0.428, 4.316, 0.087, 1.042, b, Fx.silk, d * 0.157);
    for (let i = -4; i <= 4; i++) {
      k.box(i * 0.473, 2.714, d * 0.886, 0.471, 0.243, 0.082, i % 2 ? b : c, Fx.silk);
      k.box(i * 0.479, 2.794, d * 0.48, 0.468, 0.061, 1.139, i % 2 ? b : cream, Fx.paint, d * 0.186);
    }
    k.box(0, 2.572, d * 0.722, 3.709, 0.044, 0.083, 0xffda9f, Fx.lamp);
  }
  for (let i = -4; i <= 4; i++) {
    const u = 0.242 * i;
    k.box(u, 0.692, 0.671, 0.163, 0.363 + 0.141 * cos(i * 1.637), 0.052, palette[(i + 5) % 6], Fx.lacquer);
    k.box(u, 0.522, 0.722, 0.049, 0.262, 0.028, cream, Fx.woodgrain);
  }
}
export function sweets(k: Kit, pops: boolean) {
  for (let i = -3; i <= 3; i++) {
    const x = i * 0.389;
    const c = palette[(i + 5) % 6];
    if (pops) {
      k.post(x, 1.202, 0.089, 0.042, 0.208, 0xbf6d37, Fx.woodgrain, 6);
      k.oval(x, 1.603, 0.089, 0.286, 0.553, 0.19, c, Fx.lacquer, 9, 6, 0, 0, 0, 0.437);
      k.box(x, 1.699, 0.08, 0.291, 0.133, 0.199, cream, Fx.lacquer);
    } else {
      k.post(x, 1.21, 0.043, 0.074, 0.327, 0xc98b41, Fx.wicker, 10, 0.153);
      k.oval(x, 1.612, 0.043, 0.341, 0.292, 0.337, cream, Fx.sand, 8, 6);
      k.oval(x - 0.014, 1.777, 0.039, 0.279, 0.246, 0.271, c, Fx.sand, 9, 6);
      for (let j = 0; j < 5; j++) {
        const a = (TAU * j) / 5;
        k.box(x + 0.117 * cos(a), 1.825, 0.039 + 0.105 * sin(a), 0.071, 0.027, 0.036, palette[j], Fx.paint, 0, a, a);
      }
    }
    k.post(x, 1.211, 0.091, 0.128, 0.069, brass, Fx.chrome, 8, 0.12);
  }
  k.box(0, 1.697, -0.256, 2.812, 0.966, 0.046, dark, Fx.panel);
  for (const d of [-1, 1]) k.box(d * 1.431, 1.682, 0.086, 0.083, 0.951, 0.758, brass);
  k.box(0, 2.167, 0.081, 2.971, 0.074, 0.766, cream, Fx.lacquer);
  k.box(0, 2.118, 0.263, 2.69, 0.033, 0.064, 0xffe9ab, Fx.lamp);
}
