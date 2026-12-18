import { boards, pennant } from "./beach";
import { person } from "./citizens";
import type { Grounds } from "./grounds";
import { Fx, type Kit, type V } from "./kit";
import { walkway } from "./landscape";
import { waterScooter } from "./marinas";
import { lifering } from "./portside";
import { raisedLetters } from "./raised-letters";
import { iron, cream } from "./scenery";

const { PI, cos, sin } = Math;
const mint = 0x12b59b,
  sea = 0x116e69,
  deep = 0x203c57,
  amber = 0xffaa21,
  cherry = 0xf45732,
  brass = 0xc08135;
const x = 575.271,
  z = 193.892;
function canopy(k: Kit) {
  k.flat(0, 0.037, 0, 12.593, 10.767, 0xf2c486, Fx.deck);
  k.flat(0, 0.044, 0, 12.216, 10.415, 0xbc8056, Fx.deck);
  for (const d of [-1, 1]) {
    for (const p of [-1, 1]) {
      const u = d * 5.527,
        v = p * 4.475;
      k.post(u, 0.016, v, 0.118, 5.256, sea, Fx.chrome, 9);
      k.post(u, 0.048, v, 0.173, 1.082, amber, Fx.chrome, 9);
      k.rod([u, 2.798, v], [d * 3.754, 4.119, v], 0.091, mint, Fx.chrome, 8);
      k.rod([u, 2.876, v], [u, 4.337, p * 1.724], 0.089, mint, Fx.chrome, 8);
      for (const n of [-0.646, 0.646]) {
        k.rod([d * 4.421 + n, 3.911, p * 3.346], [d * 4.421 + n, 4.603, p * 3.346], 0.027, sea, Fx.chrome, 5);
      }
      k.box(d * 4.421, 3.881, p * 3.346, 1.814, 0.113, 0.278, 0xffda73, Fx.lamp);
    }
    k.box(d * 5.518, 4.345, 0, 0.177, 0.214, 10.923, sea);
    k.box(0, 3.977, d * 4.476, 11.528, 0.259, 0.246, deep);
    k.local(0, 0, 5.196 * d, d > 0 ? 0 : PI, () => {
      k.box(0, 4.035, 0, 8.182, 1.114, 0.32, sea, Fx.panel);
      k.box(0, 3.491, 0.014, 8.33, 0.123, 0.369, amber, Fx.chrome);
      raisedLetters(k, "PARK PIER", 0, 4.074, 0.223, 0.584, cream, 1.17, Fx.lamp);
      for (const t of [-1, 1]) lifering(k, t * 3.529, 4.086, 0.185, 0.33);
    });
  }
  const pt = (u: number, v: number): V => [
    (u - 0.5) * 13.51,
    4.264 + 0.981 * (u * 2 - 1) ** 2 + 0.393 * cos(2 * PI * v),
    10.952 * (v - 0.5),
  ];
  for (let j = 0; j < 16; j++) {
    const color = j % 2 ? cream : mint;
    for (let i = 0; i < 16; i++) {
      const a = pt(i / 16, j / 16),
        b = pt((i + 1) / 16, j / 16),
        v = pt(i / 16, (j + 1) / 16),
        q = pt((i + 1) / 16, (j + 1) / 16);
      k.quad(a, v, q, b, color, Fx.silk, 0.0625, 0.0625, j / 16, i / 16);
      k.quad(a, b, q, v, color, Fx.paint);
    }
    for (const q of [0, 1]) {
      k.rod(pt(q, j / 16), pt(q, (j + 1) / 16), 0.079, amber, Fx.chrome, 7);
      k.rod(pt(j / 16, q), pt((j + 1) / 16, q), 0.067, sea, Fx.chrome, 7);
    }
  }
  for (const v of [-4.475, 4.475]) pennant(k, -5.527, 5.139, v, cherry, 0.926);
}
function trailer(k: Kit) {
  k.local(0, 0.883, 0, 0, () => waterScooter(k));
  for (const d of [-1, 1]) {
    k.box(d * 0.491, 0.374, 0.097, 0.153, 0.149, 2.564, deep, Fx.chrome);
    k.rod([d * 0.49, 0.373, -1.197], [0, 0.362, -1.983], 0.067, iron, Fx.chrome, 5);
    k.box(d * 0.309, 0.579, 0.135, 0.173, 0.18, 2.332, 0xa86337, Fx.woodgrain);
    k.box(d * 0.669, 0.748, 0.229, 0.376, 0.11, 1.001, cherry, Fx.panel);
    k.rod([d * 0.621, 0.372, 0.291], [d * 0.878, 0.372, 0.291], 0.356, deep, Fx.rubber, 16);
    k.rod([d * 0.874, 0.372, 0.291], [d * 0.909, 0.372, 0.291], 0.233, iron, Fx.chrome, 16);
    k.rod([d * 0.908, 0.372, 0.291], [d * 0.953, 0.372, 0.291], 0.132, cream, Fx.chrome, 10);
    for (const p of [-1, 1]) {
      k.box(0, 0.371, 0.894 * p, 1.079, 0.17, 0.116, deep, Fx.panel);
      k.box(d * 0.312, 0.449, 0.892 * p, 0.124, 0.211, 0.117, iron, Fx.chrome);
    }
  }
  k.box(0, 0.372, 0.291, 1.336, 0.178, 0.133, deep, Fx.panel);
  k.post(0, 0.049, -1.827, 0.073, 0.346, iron, Fx.chrome, 7);
  k.post(0, 0.012, -1.827, 0.141, 0.081, deep, Fx.rubber, 9);
  k.rod([0, 0.368, -1.947], [0, 0.367, -2.309], 0.116, amber, Fx.chrome, 7);
}
function gear(k: Kit) {
  k.box(0, 1.978, 0, 4.056, 0.106, 0.122, iron, Fx.chrome);
  for (const d of [-1, 1]) {
    k.box(d * 1.938, 1.046, 0, 0.141, 2.019, 0.131, sea, Fx.panel);
    k.box(d * 1.938, 0.109, 0, 0.163, 0.156, 0.949, deep, Fx.panel);
  }
  for (let i = -2; i <= 2; i++) {
    const p = i * 0.718,
      c = i % 2 ? amber : cherry;
    k.rod([p, 1.714, 0], [p, 2.064, 0], 0.026, cream, Fx.chrome, 6);
    k.box(p, 1.306, 0, 0.568, 0.687, 0.224, c, Fx.paint);
    for (const d of [-1, 1]) {
      k.box(p + d * 0.164, 1.673, 0.016, 0.159, 0.289, 0.226, c, Fx.paint);
      k.box(p + d * 0.166, 1.658, 0.136, 0.109, 0.121, 0.025, cream);
      k.rod([p, 1.911, 0.007], [p + d * 0.273, 1.699, 0.007], 0.027, iron, Fx.chrome, 5);
      k.box(p, 1.277 + d * 0.143, 0, 0.627, 0.081, 0.279, deep, Fx.rubber);
      k.box(p, 1.279 + d * 0.143, 0.153, 0.116, 0.073, 0.023, brass, Fx.chrome);
    }
    k.box(p, 1.304, 0.137, 0.023, 0.662, 0.04, deep, Fx.rubber);
  }
}
function register(k: Kit) {
  k.box(0, 0.571, 0, 3.981, 1.086, 1.234, sea, Fx.panel);
  k.box(0, 1.181, 0, 4.153, 0.138, 1.456, 0xaa6331, Fx.woodgrain);
  k.box(0, 0.551, 0.634, 3.498, 0.854, 0.14, deep);
  k.front(0, 0.559, 0.715, 3.173, 0.804, cream, Fx.directory + 6);
  k.post(-1.391, 1.238, 0.069, 0.159, 0.391, mint, Fx.porcelain, 10);
  k.box(1.146, 1.284, 0.013, 0.894, 0.134, 0.629, iron, Fx.chrome);
  k.box(1.15, 1.51, 0.038, 0.78, 0.507, 0.098, deep, Fx.panel, -0.202);
  k.box(1.15, 1.511, 0.107, 0.677, 0.388, 0.036, 0x3596a1, Fx.glass, -0.202);
  for (let i = 0; i < 7; i++)
    k.box(-0.661, 1.259 + 0.028 * i, 0.124, 0.537, 0.027, 0.416, i % 2 ? cream : amber, Fx.washi, 0, 0.064 * sin(i));
  k.local(-0.52, 0.038, -1.007, PI, () => person(k, 781512, "serve"));
}
export function parkPier(g: Grounds) {
  walkway(
    g.s,
    [
      [561.757, z],
      [567.467, z],
      [x, z],
      [583.811, z],
    ],
    2.941,
    Fx.deck,
    0xc4925c,
    0.054,
  );
  g.s.city.promenade(x, 182.929, x, 201.515, 2.231);
  g.draw((k) => k.local(x, 0, z, 0, () => canopy(k)));
  for (const side of [-1, 1]) {
    for (const d of [-1, 1]) g.solid(x + 5.526 * d, z + 4.475 * side, 0.351, 0.367, 4.617);
    g.lamp(x + 4.227 * side, z, 9.871, 0xffd583, 0.622);
  }
  g.solid(x - 3.083, z - 3.14, 2.477, 1.917, 1.784);
  g.solid(x - 4.729, z - 3.14, 1.113, 0.424, 0.43);
  g.solid(x - 2.013, z - 3.14, 0.833, 1.238, 1.167);
  g.solid(x + 3.514, z - 3.041, 4.107, 0.649, 2.069);
  g.solid(x + 3.433, z + 3.498, 4.085, 1.98, 1.846);
  g.solid(x - 3.567, z + 3.111, 2.961, 1.045, 2.673);
  g.detail(x - 2.883, z - 3.14, 98, trailer, PI / 2);
  g.detail(x + 3.514, z - 3.041, 116, gear);
  g.detail(x + 3.433, z + 3.119, 94, register, PI);
  g.detail(x - 3.567, z + 3.111, 96, (k) => boards(k, -0.922, 0.04, 0), PI);
  g.guest(x + 2.289, z - 2.253, 0.408);
  g.guest(x - 3.659, z - 4.634, -2.69);
  g.seat(566.762, 190.953, -PI / 2);
  g.sitter(566.762, 190.883, -PI / 2);
  g.planter(567.856, 190.844, 1.231, 2.353, 0xb36c38, true);
  g.seat(565.491, 197.693, -PI / 2);
  g.planter(566.677, 197.803, 1.289, 2.371, 0xa76732, true);
  g.tree(566.814, 187.788, 7.163, 1);
  g.tree(564.638, 200.754, 5.872, 4);
  g.tree(580.323, 201.447, 6.12, 1);
  g.tree(580.981, 187.312, 6.673, 0);
  for (const p of [569.616, 580.651]) g.post(p, 201.218, sea, 0xffd694, 4.079);
  g.planter(572.137, 201.142, 3.877, 0.979, 0xa76732, true);
}
