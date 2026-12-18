import { TerracePlants } from "./bougainvillea";
import { person } from "./citizens";
import { groundcover, trellis } from "./garden-craft";
import { Grounds } from "./grounds";
import { Fx, type Kit, tone } from "./kit";
import { fruitCart } from "./lemon-hill";
import { raisedLetters } from "./raised-letters";
import { cream, iron, wood, type Scenery } from "./scenery";
import { stripes } from "./stucco";
import { walkway, type Track } from "./landscape";

const { PI, cos, sin } = Math;
const lemon = 0xffdf32,
  honey = 0xff9c17,
  red = 0xf35950,
  sky = 0x2cbee1,
  leaf = 0x13866f,
  ink = 0x1e4951;
function soda(k: Kit, x: number, y: number, z: number, c: number) {
  k.post(x, y, z, 0.076, 0.237, c, Fx.porcelain, 12, 0.094);
  k.post(x, y + 0.213, z, 0.101, 0.034, cream, Fx.lacquer, 12);
  k.post(x, y + 0.218, z, 0.089, 0.029, tone(c, 0.915), Fx.glass, 11);
  for (let j = 0; j < 3; j++)
    k.oval(
      x + 0.044 * sin(j * 2.117),
      y + 0.247,
      z + 0.039 * cos(j * 2.117),
      0.073,
      0.068,
      0.064,
      0xb0eaff,
      Fx.glass,
      7,
      4,
      0.4,
      j,
      0.316,
      0.614,
    );
  k.rod([x + 0.012, y + 0.174, z], [x - 0.067, y + 0.441, z + 0.031], 0.009, red, Fx.paint, 5);
  k.rod([x + 0.044, y + 0.258, z + 0.081], [x + 0.044, y + 0.259, z + 0.104], 0.069, lemon, Fx.paint, 12);
  k.rod([x + 0.044, y + 0.26, z + 0.106], [x + 0.044, y + 0.26, z + 0.113], 0.054, 0xffed9a, Fx.paint, 12);
}
function creamSoda(g: Grounds) {
  const x = 5.882,
    z = -4.218,
    a = -PI / 2;
  g.solid(x, z, 2.366, 5.71, 3.484);
  g.draw((k) =>
    k.local(x, 0, z, a, () => {
      k.box(0, 0.126, 0, 5.812, 0.261, 2.431, leaf, Fx.limewash);
      k.box(0, 1.524, -1.068, 5.769, 2.891, 0.193, ink, Fx.siding);
      k.box(0, 0.694, 0.855, 5.776, 0.963, 0.571, leaf, Fx.azulejo);
      k.box(0, 1.203, 0.861, 5.983, 0.121, 0.761, cream, Fx.lacquer);
      k.box(0, 0.384, 1.161, 5.576, 0.063, 0.071, honey, Fx.lamp);
      k.box(0, 2.978, -0.113, 6.351, 0.255, 2.483, cream, Fx.panel);
      k.box(0, 3.134, -0.147, 6.499, 0.154, 2.596, leaf, Fx.lacquer);
      for (const d of [-1, 1]) {
        k.post(d * 2.773, 0, 0.872, 0.113, 3.113, leaf, Fx.lacquer);
        k.box(d * 2.874, 0.974, 0, 0.191, 1.459, 2.384, leaf, Fx.azulejo);
        k.post(2.801 * d, 2.35, 0.872, 0.139, 0.121, honey, Fx.chrome);
        k.rod([2.771 * d, 1.96, 0.871], [2.77 * d, 2.602, 1.895], 0.033, iron, Fx.chrome);
      }
      stripes(k, 5.983, 3.018, 0.411, 0xffad24, 1.582);
      k.box(0, 3.416, 1.024, 5.636, 0.894, 0.249, ink, Fx.panel);
      raisedLetters(k, "CREAM SODA", 0, 3.416, 1.172, 0.36, 0xfff5ba, 1.041, Fx.lamp);
      for (const d of [-1, 1]) {
        k.rod([d * 2.32, 3.392, 1.132], [d * 2.32, 3.392, 1.218], 0.244, honey, Fx.lamp, 13);
        k.oval(d * 2.441, 3.645, 1.271, 0.289, 0.102, 0.166, 0x7fcc62, Fx.leaf, 7, 4, 0, 0, d * 0.45);
      }
      k.box(0, 2.774, 0.028, 4.161, 0.082, 0.137, cream, Fx.lamp);
    }),
  );
  g.detail(
    x,
    z,
    69,
    (k) => {
      k.local(0.213, 0.259, 0.057, PI, () => person(k, 538368, "serve"));
      for (let i = 0; i < 2; i++) {
        const y = 1.413 + 0.516 * i;
        k.box(0, y, -0.702, 5.267, 0.074, 0.39, wood, Fx.woodgrain);
        for (let j = 0; j < 14; j++) {
          const x = (j - 6.5) * 0.331;
          k.post(x, y + 0.055, -0.649, 0.084, 0.244, [sky, honey, leaf, red][(j + 2 * i) % 4], Fx.porcelain, 8);
          k.post(x, y + 0.299, -0.649, 0.087, 0.069, cream, Fx.paint, 8, 0.053);
          k.post(x, y + 0.354, -0.649, 0.056, 0.049, honey, Fx.chrome, 8);
        }
      }
      k.box(-2.056, 1.509, 0.871, 0.966, 0.486, 0.534, cream, Fx.panel);
      for (let j = -1; j <= 1; j++) {
        const x = -2.047 + j * 0.294;
        k.post(x, 1.763, 0.927, 0.133, 0.391, [red, lemon, sky][j + 1], Fx.porcelain, 12);
        k.post(x, 2.131, 0.927, 0.148, 0.047, leaf, Fx.chrome, 12);
        k.box(x, 1.596, 1.169, 0.114, 0.169, 0.169, iron);
      }
      k.box(1.164, 1.299, 0.868, 2.493, 0.07, 0.629, wood, Fx.woodgrain);
      for (let j = 0; j < 6; j++)
        soda(k, 0.161 + j * 0.391, 1.334, 1 - 0.178 * (j % 2), [sky, leaf, honey, red, sky, lemon][j]);
    },
    a,
  );
  g.guest(x - 2.069, z - 0.327, -1.68);
  g.lamp(x - 1.618, z, 7.248, 0xffc977, 0.741);
}
export function bistro(g: Grounds, x: number, z: number, seed: number) {
  g.solid(x, z, 1.474, 1.659, 1.212);
  g.draw((k) => {
    k.post(x, 0.031, z, 0.319, 0.086, ink, Fx.chrome, 10);
    k.post(x, 0.079, z, 0.069, 0.663, iron, Fx.chrome);
    k.post(x, 0.698, z, 0.552, 0.11, leaf, Fx.lacquer, 18);
    k.post(x, 0.788, z, 0.544, 0.039, cream, Fx.woodgrain, 18);
  });
  for (const d of [-1, 1]) {
    g.detail(
      x,
      z + 0.881 * d,
      88,
      (k) => {
        k.post(0, 0.462, 0, 0.25, 0.078, leaf, Fx.lacquer, 12);
        for (const m of [-1, 1]) {
          k.rod([0.167 * m, 0.02, 0.179], [0.152 * m, 0.871, 0.196], 0.026, ink, Fx.chrome, 5);
          k.rod([0.179 * m, 0.018, -0.147], [0.153 * m, 0.481, -0.118], 0.024, ink, Fx.chrome, 6);
        }
        k.box(0, 0.842, 0.193, 0.447, 0.166, 0.053, wood, Fx.woodgrain);
        if (d < 0 || seed % 2) k.local(0, -0.296, 0, 0, () => person(k, seed + 321 * d, "seated"));
      },
      d < 0 ? PI : 0,
    );
  }
  g.detail(x, z, 63, (k) => {
    soda(k, 0.185, 0.829, -0.204, seed % 2 === 1 ? red : honey);
    if (seed % 2) soda(k, -0.211, 0.829, 0.226, sky);
    k.post(0.173, 0.831, 0.158, 0.146, 0.027, leaf, Fx.lacquer, 9);
    k.post(0.173, 0.855, 0.158, 0.118, 0.063, 0xe79235, Fx.flour, 9, 0.083);
    k.oval(0.153, 0.934, 0.162, 0.092, 0.076, 0.091, red, Fx.lacquer, 7, 4);
  });
}
export function wisteriaCourt(s: Scenery, paths: Track[]) {
  const x = 888.83,
    z = 164.406;
  const g = new Grounds(s, x, z),
    plants = new TerracePlants(s);
  paths.push(
    walkway(
      s,
      [
        [x, z - 11.6],
        [x, z + 12.326],
      ],
      2.737,
      Fx.cobble,
      0xac694f,
      0.056,
    ),
  );
  paths.push(
    walkway(
      s,
      [
        [879.09, z],
        [899.011, z],
      ],
      1.726,
      Fx.tile,
      0xe09872,
      0.048,
    ),
  );
  trellis(g, 0, 0, 5, 0xb180ee);
  creamSoda(g);
  fruitCart(g, -5.891, -4.386, PI * 0.5, 2);
  g.guest(-7.164, -4.136, -1.244);
  for (const d of [-1, 1]) {
    bistro(g, d * 5.739, 4.518, d > 0 ? 19862 : 21633);
    for (const side of [-1, 1]) {
      const u = d * (d > 0 ? 5.771 : 5.487),
        v = side * (side < 0 && d > 0 ? 8.711 : 8.28);
      g.draw((k) => {
        k.box(u, 0.025, v, 4.558, 0.051, 2.537, 0x8eb644, Fx.grass);
        for (const m of [-1, 1]) {
          k.box(u, 0.128, v + m * 1.238, 4.58, 0.231, 0.132, 0xba765b, Fx.brick);
          k.box(u + m * 2.269, 0.132, v, 0.133, 0.227, 2.578, 0xba765b, Fx.brick);
        }
      });
      g.solid(u, v, 4.605, 2.537, 0.24);
      for (const m of [-1, 1]) {
        const a = u + m * 1.211;
        plants.tree(x + a, z + v, 3.43 + 0.347 * m * d, (3 + d * side * m) / 2, true);
        groundcover(g, a, v + 0.463, 0.657, m === 1 ? 0xffbd28 : 0xfff2ca, 46863 + d * 1287 + m * 21);
      }
    }
    g.draw((k) =>
      k.local(0, 0, d * 8.435, d > 0 ? 0 : PI, () => {
        k.box(0, 3.344, 0, 3.879, 0.767, 0.147, leaf, Fx.lacquer);
        for (const m of [-1, 1]) k.post(m * 1.353, 3.53, 0, 0.033, 0.632, iron, Fx.chrome);
        raisedLetters(k, "LILAC COURT", 0, 3.354, 0.123, 0.243, cream, 1.026, Fx.lamp);
      }),
    );
  }
  g.finish(369);
  plants.finish();
}
