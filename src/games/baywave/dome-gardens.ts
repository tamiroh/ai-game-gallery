import { Grounds } from "./grounds";
import { Fx, type Kit, type V } from "./kit";
import { TAU, dice } from "./map";
import { type Scenery } from "./scenery";

const { sin, cos, PI } = Math;
const ink = 0x164469,
  pearl = 0xffecd1,
  honey = 0xffba4b,
  teal = 0x158995,
  light = 0x86fdf7;
function wing(t: number, u: number, side: number): V {
  const r = (1 - t) ** 0.841;
  return [
    5.24 * t * side,
    4.714 + 0.874 * cos(t * 5.716) - 0.511 * u * u * r + 0.567 * t * u,
    (1.852 * u + 0.617) * (0.12 + 0.88 * r) + 0.791 * sin(t * PI) - 2.62 * t ** 4,
  ];
}
function ray(k: Kit) {
  for (const side of [-1, 1]) {
    const foot = side * 3.574,
      base: V = [foot, 2.888, 0];
    k.post(foot, 0.026, 0, 0.344, 0.542, ink, Fx.porcelain, 10, 0.256);
    k.post(foot, 0.559, 0, 0.282, 0.094, honey, Fx.bronze, 10);
    k.post(foot, 0.65, 0, 0.152, 2.256, teal, Fx.panel, 9, 0.106);
    k.oval(...base, 0.34, 0.36, 0.34, honey, Fx.chrome, 9, 6);
    for (const u of [-1, 1]) k.rod(base, wing(0.674, 0.912 * u, side), 0.089, ink, Fx.paint, 6, 0.063);
    k.rod(base, wing(0.394, 0, side), 0.083, ink, Fx.paint, 6, 0.049);
    k.rod(base, wing(0.919, 0, side), 0.092, ink, Fx.paint, 6, 0.044);
    for (let i = 0; i < 20; i++) {
      const t = i / 20,
        b = (i + 1) / 20;
      for (let j = 0; j < 8; j++) {
        const u = j / 4 - 1,
          v = (j + 1) / 4 - 1;
        const a = wing(t, u, side),
          c = wing(b, u, side),
          d = wing(b, v, side),
          e = wing(t, v, side);
        const top = i < 5 ? ink : i < 12 ? 0x126a8b : teal;
        const bottom = i < 17 ? pearl : 0x97ded1;
        k.quad(a, c, d, e, side < 0 ? top : bottom, Fx.porcelain);
        k.quad(a, e, d, c, side > 0 ? top : bottom, Fx.porcelain);
      }
      for (const u of [-1, 1]) {
        k.rod(
          wing(t, u, side),
          wing(b, u, side),
          0.073,
          u > 0 ? light : honey,
          u > 0 ? Fx.lamp : Fx.chrome,
          6,
          0.073,
          false,
        );
      }
      if (i > 4 && i < 16 && i % 2) {
        const [x, y, z] = wing(t, 0.136, side);
        k.oval(x, y - 0.042, z, 0.197, 0.104, 0.8 - 0.496 * t, 0x35c4ba, Fx.lamp, 8, 4, 0, -side * 0.193, 0.27 * side);
      }
    }
    k.rod(wing(1, -1, side), wing(1, 1, side), 0.071, light, Fx.lamp, 7);
    k.oval(0.862 * side, 5.021, 2.173, 0.692, 0.58, 1.757, teal, Fx.porcelain, 12, 8, 0.357, side * 0.198);
    k.oval(1.013 * side, 4.948, 2.863, 0.461, 0.429, 0.484, 0x152537, Fx.lacquer, 12, 7);
    k.oval(1.029 * side, 4.951, 3.082, 0.144, 0.146, 0.153, pearl, Fx.lamp, 7, 5);
    k.rod([0.747 * side, 4.939, 2.492], [0.717 * side, 5.314, 1.807], 0.129, ink, Fx.paint, 7);
  }
  k.oval(0, 5.248, 0.352, 2.493, 0.934, 4.848, ink, Fx.porcelain, 18, 9);
  k.oval(0, 5.072, 0.463, 2.361, 0.857, 4.549, pearl, Fx.marble, 18, 9);
  const smile = (u: number): V => [0.628 * u, 4.931 + 0.132 * u * u, 2.636 - 0.273 * u * u];
  for (let i = -8; i < 8; i++) k.rod(smile(i / 8), smile((i + 1) / 8), 0.055, ink, Fx.paint, 6);
  const tail = (t: number): V => [1.393 * sin(t * 4.969) * t, 5.19 + 1.021 * sin(t * 3.431), -1.626 - 5.017 * t];
  for (let i = 0; i < 17; i++)
    k.rod(tail(i / 17), tail((i + 1) / 17), 0.202 - 0.01 * i, ink, Fx.chrome, 7, 0.192 - 0.01 * i, false);
}
function tile(k: Kit, edge: number) {
  k.post(0, 0.066, 0, 2.367, 0.012, honey, Fx.bronze, 36);
  k.post(0, 0.077, 0, 2.217, 0.01, ink, Fx.azulejo, 36);
  k.post(0, 0.087, 0, 1.928, 0.009, edge, Fx.marble, 36);
  const ray = (a: number, r: number): V => [r * sin(a), 0.104, r * cos(a)];
  for (let j = 0; j < 5; j++) {
    const a = (j * TAU) / 5 + 0.262;
    const tip = ray(a, 1.761);
    k.tri(ray(a, 0), ray(a - 0.629, 0.796), tip, pearl, Fx.porcelain);
    k.tri(ray(a, 0), tip, ray(a + 0.629, 0.796), honey, Fx.porcelain);
  }
}
function pearls(g: Grounds, x: number, z: number, tint: number, count: number, step: number) {
  for (let i = 0; i < count; i++) {
    const u = x + step * i;
    g.draw((k) => {
      k.post(u, 0.003, z, 0.431, 0.39, ink, Fx.marble, 10, 0.271);
      k.post(u, 0.378, z, 0.271, 0.364, teal, Fx.porcelain, 10, 0.217);
      k.post(u, 0.716, z, 0.274, 0.078, honey, Fx.chrome, 10);
      k.oval(u, 0.963, z, 0.489, 0.475, 0.489, tint, Fx.lamp, 9, 6);
    });
    g.solid(u, z, 0.739, 0.739, 1.117);
    if (i % 3 === 1) g.lamp(u, z, 6, tint, 0.454);
  }
}
function gate(g: Grounds, x: number, z: number, d: number) {
  const a = d > 0 ? 0 : PI;
  g.draw((k) => k.local(x, 0, z, a, () => ray(k)));
  g.solid(x, z, 10.473, 5.679, 2.927, 3.758);
  for (const s of [-1, 1]) g.solid(x + 3.574 * s, z, 0.629, 0.624, 3.786);
  g.lamp(x, z, 10.623, light, 0.431);
  const r = dice(198213 + Math.round(g.x + x + z));
  g.detail(
    x,
    z,
    96,
    (k) => {
      for (const s of [-1, 1]) {
        for (let i = 0; i < 6; i++) {
          const [x, y, z] = wing(0.253 + i * 0.031, 0.251 - i * 0.132, s);
          k.oval(x, y - 0.054, z, 0.068, 0.074, 0.623, ink, Fx.lacquer, 6, 4, 0.092, -1.178 * s, 0.39 * s);
        }
        for (let i = 0; i < 38; i++) {
          const u = 0.09 + r() * 0.713;
          const point = wing(u, r() * 1.75 - 0.889, s);
          const w = 0.054 + 0.149 * r();
          k.oval(...point, w, 0.198, w, pearl, Fx.porcelain, 6, 4);
        }
      }
    },
    a,
  );
}
export function domeGardens(s: Scenery) {
  for (const side of [-1, 1]) {
    const g = new Grounds(s, 122, 1054);
    const x = side * 59.119;
    for (const d of [-1, 1]) {
      gate(g, x, d * 44.463, d);
      g.draw((k) => k.local(x, d < 0 ? 0.022 : 0, d * 38.246, 0, () => tile(k, teal)));
      g.draw((k) => k.local(75 * side, 0, d * 15.5, 0.172 * d, () => tile(k, side > 0 ? teal : 0xb84548)));
      for (const shift of [-1, 1]) {
        const u = side * 75 + shift * 6.367;
        g.tree(u, 15.5 * d + shift * 4.223, 6.063, shift === d ? 1 : 4);
        for (const step of [-1, 1]) g.planter(u, 15.5 * d + step * 4.223, 5.143, 1.788, ink, shift === d);
      }
      g.planter(75 * side, 46.124 * d, 7.263, 1.809, teal, true);
      g.seat(75 * side, 44.439 * d, d > 0 ? PI : 0);
      g.post(75 * side + 5.493, d * 46.984, ink, light, 4.63);
      g.guest(side * 71.74, d * 43.551, d < 0 ? PI : 0);
      g.guest(side * 72.354, d * 43.943, d < 0 ? PI * 0.912 : side * 0.327);
      g.guest(side * 53.542, d * 48.507, side * 1.128);
      g.planter(side * 28.915, d * 49.384, 5.289, 1.462, ink, true);
      g.planter(side * 47.544, d * 49.117, 5.222, 1.484, ink, true);
      g.post(side * 12.096, d * 49.32, ink, honey, 5.437);
    }
    for (const z of [-31, 0, 31]) {
      g.planter(55.129 * side, z, 1.356, 8.283, ink, true);
      for (const d of [-1, 1]) {
        g.post(55.7 * side, z + 6.992 * d, ink, light, 4.334);
        g.guest(62.118 * side, z + 5.401 * d, side * (-PI / 2 + d * 0.219));
      }
    }
    for (let j = -3; j <= 3; j++) {
      const z = j * 14.91;
      g.draw((k) => {
        k.box(99.166 * side, 0.129, z, 9.627, 0.183, 9.728, ink, Fx.azulejo);
        k.box(99.166 * side, 0.547, z, 9.594, 0.088, 9.68, teal);
      });
    }
    pearls(g, side * 18.551, 60.274, light, 7, side * 3.586);
    pearls(g, side * 44, 60.274, honey, 7, side * 2.732);
    g.finish(346);
  }
}
