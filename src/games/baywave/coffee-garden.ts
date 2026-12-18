import { groundCrew } from "./ground-crew";
import type { Grounds } from "./grounds";
import { Fx, type Kit, type V, tone } from "./kit";
import { lawn, walkway } from "./landscape";
import { dice } from "./map";
import { raisedLetters } from "./raised-letters";
import { cream, iron } from "./scenery";
import { sack } from "./coffee-hall";
import { strings } from "./quayside";

const { PI } = Math;
const fern = 0x348340,
  bark = 0x6c402a,
  jade = 0x165446,
  gold = 0xf6bc5a,
  lime = 0x87a54b,
  bean = 0xa52f18;
function leaf(k: Kit, size: number, c: number) {
  const p: V = [0, 0, 0],
    q: V = [0.55 * size, 0.073 * size, 0],
    end: V = [size, -0.135 * size, 0];
  for (const n of [-1, 1]) {
    const a: V = [0.364 * size, -0.039 * size, 0.213 * size * n],
      b: V = [0.732 * size, -0.096 * size, 0.148 * size * n];
    const top = (a: V, b: V, d: V) => {
      k.tri(a, b, d, c, Fx.leaf);
      k.tri(d, b, a, tone(c, 0.842), Fx.leaf);
    };
    if (n === 1) {
      top(p, a, q);
      top(q, a, b);
      top(q, b, end);
    } else {
      top(p, q, a);
      top(q, b, a);
      top(q, end, b);
    }
  }
}
function berryTree(k: Kit, seed: number) {
  const rng = dice(1359 + seed * 991);
  const h = 1.697 + 0.397 * rng();
  k.post(0, 0, 0, 0.056, h, bark, Fx.bark, 6, 0.019);
  for (let i = 0; i < 9; i++) {
    const a = 2.385 * i + seed * 0.57,
      y = h * (0.224 + i * 0.089);
    const length = 0.663 - 0.021 * i + 0.071 * rng();
    k.local(0, y, 0, a, () => {
      k.rod([0, 0, 0], [length, 0.201, 0], 0.027, bark, Fx.bark, 5, 0.012);
      for (const d of [-1, 1]) {
        const c = [0x23633b, 0x287744, 0x426e22, 0x54923c, 0x217854][(i + seed + d + 6) % 5];
        k.local(length * 0.74, 0.151, 0, d * 0.449, () => leaf(k, 0.484 + rng() * 0.194, c));
        k.local(length * 0.329, 0.082, 0, d * 1.133, () => leaf(k, 0.423 + rng() * 0.149, tone(c, 1.093)));
      }
      if (i === 8) return;
      const ripe = (i + seed) % 5;
      for (let j = 0; j < 5; j++) {
        const p = 0.168 + j * 0.087,
          y = 0.302 * p - 0.041;
        if (ripe === 0) {
          k.oval(p, y, 0.049, 0.116, 0.084, 0.119, cream, Fx.leaf, 5, 3);
          k.oval(p, y + 0.061, -0.041, 0.113, 0.112, 0.122, cream, Fx.leaf, 5, 3);
        } else {
          const tint = ripe === 1 ? 0x97ad39 : ripe === 2 ? 0xd9661a : j % 2 ? 0xaf1d24 : 0xe63322;
          k.oval(p, y, 0.049, 0.105, 0.131, 0.112, tint, Fx.lacquer, 6, 4);
          k.oval(p + 0.044, y - 0.027, -0.047, 0.097, 0.12, 0.091, tone(tint, 0.85), Fx.lacquer, 5, 3);
        }
      }
    });
  }
  for (let i = 0; i < 5; i++) k.local(0, h, 0, i * 1.256, () => leaf(k, 0.463, lime));
}
function beds(g: Grounds, x: number, z: number, id: number) {
  const n = 4,
    d = n * 2.31;
  g.draw((k) => {
    k.box(x, 0.286, z, 2.746, 0.517, d, 0xca8d65, Fx.brick);
    k.box(x, 0.548, z, 2.827, 0.108, d + 0.067, cream, Fx.cutStone);
    k.flat(x, 0.61, z, 2.474, d - 0.396, bark, Fx.grass);
  });
  g.solid(x, z, 2.81, d, 2.637);
  g.detail(x, z, 74, (k) => {
    for (let i = 0; i < n; i++) k.local(0, 0.606, (i - (n - 1) / 2) * 2.271, 0, () => berryTree(k, id * 11 + i));
  });
}
function rack(g: Grounds, x: number, z: number, id: number) {
  const r = dice(2971 + id * 103);
  g.solid(x, z, 2.418, 4.686, 1.074);
  const skin = [bean, 0xc9552c, 0xc1a953, 0x91a858, 0xae8756, 0x824a26][id];
  g.draw((k) =>
    k.local(x, 0, z, 0, () => {
      for (const d of [-1, 1]) {
        for (let j = -1; j <= 1; j++) k.box(1.041 * d, 0.493, 2.103 * j, 0.139, 0.917, 0.153, jade);
        k.box(d * 1.133, 0.957, 0, 0.114, 0.242, 4.681, 0xbc7343, Fx.woodgrain);
        k.box(0, 0.953, d * 2.249, 2.301, 0.235, 0.121, 0xbe7b36, Fx.woodgrain);
        k.box(0, 0.639, 2.109 * d, 2.017, 0.137, 0.086, jade);
      }
      k.box(0, 0.889, 0, 2.287, 0.094, 4.587, iron, Fx.panel);
      k.box(0, 0.956, 0, 2.206, 0.071, 4.468, skin, Fx.wicker);
    }),
  );
  g.detail(x, z, 58, (k) => {
    for (let i = -6; i <= 6; i++) {
      k.box(i * 0.158, 0.994, 0, 0.074, 0.026, 4.334, tone(skin, 1.178), Fx.wicker);
      for (let j = -11; j <= 11; j++) {
        if (r() > 0.63) continue;
        const c = tone(skin, 0.876 + r() * 0.337);
        k.oval(
          i * 0.158 + 0.113 * r() - 0.056,
          1.009,
          j * 0.181 + 0.116 * r() - 0.053,
          0.087,
          0.064,
          0.116,
          c,
          Fx.wicker,
          4,
          3,
          0,
          r() * 2,
        );
      }
    }
    if (id % 3 === 0) {
      k.box(0, 1.103, 0.713, 1.589, 0.091, 0.172, bark, Fx.woodgrain);
      for (let i = -7; i <= 7; i++) k.box(i * 0.096, 1.077, 0.72, 0.047, 0.135, 0.066, cream);
      k.rod([0, 1.119, 0.671], [-0.478, 1.243, -1.46], 0.035, gold, Fx.woodgrain, 6);
    }
  });
}
function sign(g: Grounds, x: number, z: number) {
  for (const n of [-1, 1]) {
    g.solid(x + 3.578 * n, z, 0.267, 0.268, 5.348);
    g.solid(x + 3.578 * n, z + 15.761, 0.265, 0.265, 5.213);
    g.draw((k) => {
      const u = x + 3.578 * n;
      k.post(u, 0.029, z, 0.131, 5.183, jade, Fx.lacquer);
      k.post(u, 0.029, z + 15.761, 0.131, 5.183, jade, Fx.lacquer);
      for (const h of [0.13, 3.861]) k.post(u, h, z, 0.194, 0.271, gold, Fx.chrome);
      strings(k, { x: u, z }, { x: u, z: z + 15.761 }, 5.118, 0.933, n === 1 ? gold : fern, true);
    });
  }
  g.draw((k) => {
    k.box(x, 4.487, z, 7.316, 1.306, 0.233, jade, Fx.panel);
    for (const n of [-1, 1]) {
      k.box(x, 4.488 + n * 0.638, z, 7.431, 0.103, 0.332, gold, Fx.chrome);
      k.local(x, 4.473, z + 0.149 * n, n === 1 ? 0 : PI, () =>
        raisedLetters(k, "COFFEE GARDEN", 0, 0, 0, 0.578, cream, 0.915, Fx.lamp),
      );
    }
  });
  g.lamp(x, z, 9.463, 0xffc563, 0.652);
}
export function coffeeGarden(g: Grounds) {
  const x = -40.073;
  const path = (u: number, v: number, i: number, j: number) => {
    walkway(
      g.s,
      [
        [g.x + u, g.z + v],
        [g.x + (u + i) / 2, g.z + (v + j) / 2],
        [g.x + i, g.z + j],
      ],
      3.19,
      Fx.cobble,
      0x976450,
      0.071,
    );
  };
  lawn(g.s, g.x - 48.212, g.z + 5.121, g.x - 32.062, g.z + 43.79, 0x7a9f3e);
  path(x, -49.33, x, 51.996);
  path(-48.273, -21.243, -29.317, -21.243);
  path(-48.273, 24.371, -29.317, 24.371);
  g.s.flush(361);
  sign(g, x, 5.619);
  for (const [i, n] of [-1, 1].entries()) {
    const u = x + 4.563 * n;
    beds(g, u, 13.882, i);
    beds(g, u, 33.143, 2 + i);
    g.tree(u, 41.167, 6.983, 1 + i);
    g.seat(u, 39.287, PI);
    const v = x + 4.137 * n;
    for (const [j, t] of [-33.55, -26.714, -12.236].entries()) rack(g, v, t, i + j * 2);
    g.post(v, -6.304, jade);
    g.post(v, -38.36, jade);
    g.planter(u, 46.214, 5.145, 1.441, 0xc57555, true);
    g.post(u, 44.013, jade);
  }
  g.guest(x - 2.537, 14.087, 1.614, 0.034, "camera");
  g.sitter(x + 4.361, 39.372, PI);
  for (const u of [-4.671, 4.671]) {
    for (const v of [12, 32]) g.lamp(x + u, v, 11.411, 0xffca72, 0.661);
  }
  for (const n of [-1, 1]) {
    const u = x + n * 4.697;
    for (const v of [20.731, 26.757, 36.882]) g.post(u + 2.134 * n, v, jade, 0xffcb71, 3.919);
  }
  groundCrew(g, x + 2.451, -13.721, -1.426);
  groundCrew(g, x - 2.479, -32.607, 1.448);
  for (const n of [-1, 1]) {
    g.solid(x + n * 4.196, -17.576, 3.385, 1.451, 1.771);
    g.detail(x + n * 4.196, -17.576, 108, (k) => {
      k.box(0, 0.134, 0, 3.39, 0.173, 1.463, bark, Fx.deck);
      for (let j = 0; j < 3; j++) sack(k, (j - 1) * 1.062, 0.213, 0, j + 3 + (n > 0 ? 2 : 0));
    });
  }
  g.s.flush(294);
}
