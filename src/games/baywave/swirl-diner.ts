import { pearlMural } from "./pearl-mural";
import { type Grounds } from "./grounds";
import { Fx, type Kit, type V } from "./kit";
import { sodaTints, maraschino, twist, waffle } from "./soft-serve";
import { raisedLetters } from "./raised-letters";
import { diner } from "./soda-sites";
import { star } from "./postcard";

const { PI, sin, cos } = Math;
const { pearl, mint, berry, soda, deep, melon, gold, cherry, steel, cranberry } = sodaTints;
const { w, d, r } = diner;
const x = w - r,
  z = d - r,
  yaw = -PI / 2;
function arc(i: number, t: number, y: number, extra = 0): V {
  const angle = PI * 0.5 * (i + t);
  return [(i < 2 ? x : -x) + (r + extra) * sin(angle), y, (i === 0 || i === 3 ? z : -z) + (r + extra) * cos(angle)];
}
function slab(k: Kit, y: number, h: number, edge: number, c: number, fx: number, caps = false, corners = false) {
  for (let j = 0; j < 4; j++) {
    const point = (t: number, l: number) => arc(j, t, y + h * l, edge);
    k.sheet(9, 1, point, () => c, fx, corners ? 2 : 1);
    const a = point(1, 0),
      b = arc((j + 1) % 4, 0, y, edge),
      u = point(1, 1),
      v = arc((j + 1) % 4, 0, y + h, edge);
    if (!corners) k.quad(a, b, v, u, c, fx);
    if (caps) {
      k.tri([0, y + h, 0], u, v, c, fx);
      k.tri([0, y, 0], b, a, c, fx);
      for (let m = 0; m < 9; m++) {
        k.tri([0, y + h, 0], point(m / 9, 1), point((m + 1) / 9, 1), c, fx);
        k.tri([0, y, 0], point((m + 1) / 9, 0), point(m / 9, 0), c, fx);
      }
    }
  }
}
function windows(k: Kit) {
  for (const [y, h, e, c, fx] of [
    [0.009, 0.886, 0, melon, Fx.lacquer],
    [0.022, 0.139, 0.041, deep, Fx.panel],
    [0.562, 0.136, 0.013, pearl, Fx.paint],
    [0.848, 0.116, 0.124, steel, Fx.chrome],
    [0.961, 0.091, 0.116, soda, Fx.lacquer],
  ])
    slab(k, y, h, e, c, fx, false, true);
  for (let i = 0; i < 4; i++) {
    for (let j = 0; j <= 3; j++) {
      const [u, , v] = arc(i, j / 3, 0);
      k.post(u, 0.034, v, 0.066, 3.761, steel, Fx.chrome, 8);
      if (j === 0 || j === 3) k.post(u, 0.041, v, 0.118, 3.793, deep, Fx.lacquer, 8);
    }
    k.sheet(
      10,
      1,
      (u, v) => arc(i, u, 1.017 + 0.051 * v, 0.111),
      () => mint,
      Fx.lamp,
    );
  }
}
const door = 2.084;
function boothWindow(k: Kit, a: number, b: number, n: number) {
  const size = b - a,
    middle = (a + b) / 2;
  k.box(middle, 0.456, 0, size, 0.902, 0.267, melon, Fx.lacquer);
  k.box(middle, 0.118, 0, size, 0.166, 0.283, deep);
  k.box(middle, 0.599, 0, size, 0.12, 0.306, pearl);
  k.box(middle, 0.937, 0, size, 0.166, 0.419, steel, Fx.chrome);
  k.box(middle, 1.048, 0, size, 0.087, 0.436, mint, Fx.lamp);
  for (let j = 0; j <= n; j++) {
    const u = a + (size * j) / n;
    k.box(u, 2.357, 0, 0.078, 2.724, 0.117, steel, Fx.chrome);
  }
  for (const d of [-1, 1]) {
    k.box(middle, 3.29, 0.076 * d, size, 0.422, 0.061, deep, Fx.panel);
    for (let i = 0; i < Math.round(size / 0.256); i++) {
      const p = 0.206 + a + i * 0.251;
      if (p > b - 0.184) break;
      k.box(p, 3.285, d * 0.124, 0.142, 0.21, 0.036, i % 2 ? melon : pearl, Fx.lamp, 0, 0, -0.39);
    }
  }
  const edge = a > 0 ? a : b;
  k.post(edge, 0, 0, 0.149, 3.821, cherry, Fx.lacquer, 10);
  k.post(edge, 0.033, 0, 0.192, 0.286, steel, Fx.chrome, 10);
  k.post(edge, 2.943, 0, 0.16, 0.112, gold, Fx.lamp, 10);
}
function structure(k: Kit) {
  slab(k, 0.012, 0.03, -0.036, pearl, Fx.tile, true);
  slab(k, 3.551, 0.281, 0.468, deep, Fx.paint, true);
  slab(k, 3.774, 0.104, 0.534, pearl, Fx.lamp);
  slab(k, 3.87, 0.553, 0.557, cherry, Fx.lacquer);
  slab(k, 3.943, 0.071, 0.583, steel, Fx.chrome);
  slab(k, 4.383, 0.109, 0.578, gold, Fx.lamp);
  slab(k, 4.491, 0.19, 0.479, mint, Fx.lacquer, true);
  slab(k, 4.658, 0.118, 0.268, soda, Fx.panel, true);
  windows(k);
  k.box(0, 1.789, -d, 2 * x, 3.558, 0.413, melon, Fx.siding);
  k.box(0, 0.291, -d, 2 * x, 0.569, 0.505, deep, Fx.panel);
  for (const side of [-1, 1]) {
    k.local(0, 0, d, 0, () => boothWindow(k, side > 0 ? door : -x, side > 0 ? x : -door, 3));
    k.local(side * w, 0, 0, (side * PI) / 2, () => {
      boothWindow(k, door, z, 1);
      boothWindow(k, -z, -door, 1);
    });
  }
  k.box(1.55, 4.32, d + 0.437, 10.684, 1.417, 0.411, steel, Fx.chrome);
  k.box(1.55, 4.32, d + 0.663, 10.537, 1.27, 0.166, deep, Fx.lacquer);
  k.box(1.55, 4.827, d + 0.419, 10.622, 0.204, 0.496, cranberry, Fx.panel);
  k.box(0, 3.432, 6.269, 4.232, 0.162, 1.311, cherry, Fx.lacquer);
  for (const sign of [-1, 1]) {
    k.box(2.036 * sign, 3.328, 6.196, 0.078, 0.061, 1.198, mint, Fx.lamp);
    k.box(w * sign, 3.421, 0, 1.308, 0.246, 4.437, cherry, Fx.lacquer);
  }
}
function checker(k: Kit) {
  const edge = 0.641;
  for (let i = -13; i <= 13; i++) {
    for (let j = -9; j <= 9; j++) {
      const u = i * edge,
        v = j * edge;
      if (Math.hypot(Math.max(0, Math.abs(u) - x + 0.344), Math.max(0, Math.abs(v) - z + 0.344)) > r - 0.018) continue;
      if ((i + j) % 2 === 0) k.flat(u, 0.048, v, edge, edge, 0x254054, Fx.porcelain);
    }
  }
  for (const side of [-1, 1]) {
    k.box(side * 5.821, 3.512, 0, 2.022, 0.061, 0.308, pearl, Fx.lamp);
    k.box(side * 3.023, 3.516, -2.874, 2.242, 0.054, 0.419, pearl, Fx.lamp);
  }
}
function neon(k: Kit) {
  raisedLetters(k, "SWIRL", -0.843, 4.367, d + 0.811, 0.87, pearl, 1.047, Fx.lamp);
  raisedLetters(k, "DINER", 4.078, 4.308, d + 0.812, 0.64, mint, 1.121, Fx.lamp);
  star(k, 1.911, 4.342, d + 0.794, 0.366, gold, Fx.lamp, 5);
  for (const f of [-1, 1]) {
    k.local((w + 0.572) * f, 0, 0, PI * 0.5 * f, () => {
      k.box(0, 4.156, 0, 4.688, 0.907, 0.227, steel, Fx.chrome);
      k.box(0, 4.156, 0.112, 4.559, 0.796, 0.114, deep, Fx.lacquer);
      raisedLetters(k, "SWIRL", 0, 4.155, 0.211, 0.496, pearl, 1.157, Fx.lamp);
      for (const a of [-1, 1]) star(k, a * 1.929, 4.163, 0.19, 0.239, gold);
    });
    star(k, 1.55 + f * 4.912, 4.326, d + 0.781, 0.251, gold);
  }
}
function rooftop(k: Kit) {
  const r = 5.671;
  k.local(-5.471, 4.7, 3.062, 0.057, () => {
    k.post(0, 0, 0, 1.327, 0.269, deep, Fx.lacquer, 24, 1.284);
    k.post(0, 0.223, 0, 1.302, 0.148, pearl, Fx.lamp, 24);
    k.post(0, 0.371, 0, 1.207, 0.22, soda, Fx.lacquer, 24, 0.631);
    k.post(0, 0.581, 0, 0.611, 0.377, steel, Fx.chrome, 22, 0.44);
    k.local(0, 0.361, 0, 0, () => {
      waffle(k, r, true);
      twist(k, r, berry);
      maraschino(k, 0.354, 4.907, 0.156, 0.403);
    });
  });
}
export function dinerShell(g: Grounds) {
  const a = diner.x - g.x,
    b = diner.z - g.z;
  g.draw((k) => k.local(a, 0, b, yaw, () => structure(k)));
  g.detail(a, b, 157, checker, yaw);
  g.detail(a, b, 168, pearlMural, yaw);
  g.detail(a, b, 217, neon, yaw);
  g.detail(a, b, 368, rooftop, yaw);
  g.solid(a + d, b, 0.442, 2 * x, 3.76);
  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 5; j++) {
      const [u, , v] = arc(i, j / 5, 0),
        [p, , q] = arc(i, (j + 1) / 5, 0);
      g.solid(
        a - 0.5 * (v + q),
        b + 0.5 * (u + p),
        Math.max(0.364, Math.abs(q - v) - 0.006),
        Math.max(0.364, Math.abs(p - u) - 0.006),
        2.978,
      );
    }
  }
  for (const f of [-1, 1]) {
    g.solid(a - d, b + (x + door) * 0.5 * f, 0.378, x - door + 0.003, 3.442);
    g.lamp(a - 6.304, b + 4.051 * f, 10.294, f < 0 ? 0xff9474 : 0x58fbe1, 0.718);
    g.lamp(a + 0.502, b + 4.619 * f, 6.914, 0xffdea7, 0.424);
    g.lamp(a + 6.944, b + 3.114 * f, 8.581, 0xffcc89, 0.633);
    for (const side of [-1, 1]) {
      g.solid(a + side * (z + door) * 0.5, b + w * f, z - door + 0.003, 0.381, 3.422);
    }
  }
}
