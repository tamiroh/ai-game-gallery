import { type Grounds } from "./grounds";
import { Fx } from "./kit";
import { lawn, walkway } from "./landscape";
import { festivalGuest } from "./dance";
import { yatai } from "./yatai";
import { koinobori } from "./koinobori";
import { table, strings } from "./quayside";
import { cream, lantern } from "./scenery";

const { PI } = Math;
const red = 0xc81b28,
  jade = 0x186865,
  pink = 0xf53871,
  gold = 0xffb734,
  blue = 0x237bc5,
  night = 0x292546,
  peach = 0xffad5e;
function guest(g: Grounds, x: number, z: number, yaw: number, id: number) {
  g.detail(x, z, 93, (k) => k.local(0, 0.047, 0, 0, () => festivalGuest(k, id)), yaw);
  g.solid(x, z, 0.583, 0.581, 1.951);
}
function paradePole(g: Grounds, x: number, z: number) {
  g.draw((k) => {
    k.post(x, 0, z, 0.143, 5.331, red, Fx.lacquer, 8, 0.083);
    k.post(x, 0.028, z, 0.269, 0.663, night, Fx.panel, 9, 0.207);
    for (const y of [0.624, 4.221, 5.393]) k.post(x, y, z, 0.221, 0.13, gold, Fx.chrome, 9);
    lantern(k, x, 4.869, z, 0xff7021, 0.471);
    k.post(x, 5.412, z, 0.269, 0.119, night, Fx.lacquer, 10, 0.137);
  });
  g.solid(x, z, 0.459, 0.467, 5.477);
  g.lamp(x, z, 10.486, 0xffae63, 0.769);
}
function northGate(g: Grounds) {
  for (const [i, x] of [-33.881, -9.624, 20.418, 43.776].entries()) {
    const z = -42.336 + 1.176 * (i % 2);
    koinobori(
      g,
      x,
      z,
      [12.25, 15.644, 13.162, 15.617][i],
      [
        [blue, red],
        [night, pink, gold],
        [red, blue, jade],
        [night, red, blue],
      ][i],
      -0.27 - i * 0.105,
    );
    g.draw((k) => k.post(x, 0.013, z, 2.489, 0.042, 0xc78d51, Fx.cobble, 24));
  }
  for (const u of [-45.533, -24.164, -6.447, 7.126, 24.487, 34.43]) {
    g.tree(u, -46.656, 7.913, u > 0 ? 1 : 4);
    if (Math.abs(u) > 9) {
      g.seat(u, -44.484);
      g.planter(u, -48.392, 5.637, 1.313, jade, true);
    }
    paradePole(g, u, -38.693);
  }
  guest(g, -17.861, -40.171, 1.926, 1);
  guest(g, -17.043, -40.067, 1.127, 2);
  g.guest(16.164, -38.551, -0.925, 0.022, "camera");
  for (const d of [-1, 1]) {
    const u = d * 14.771;
    g.planter(u, -29.951, 9.158, 1.816, red, true);
    for (const e of [-1, 1]) g.tree(u + e * 6.753, -30.516, 6.872, e === d ? 4 : 0);
    g.seat(u, -31.518, PI);
    if (d < 0) g.sitter(u + 0.443, -31.518, PI);
    paradePole(g, d * 6.11, -30.31);
  }
  g.s.flush(449);
}
function clockSquare(g: Grounds) {
  for (const z of [-26.415, -5.637]) {
    g.draw((k) => {
      k.flat(39.391, 0.026, z, 13.612, 6.213, 0x9a6747, Fx.cobble);
      k.flat(39.391, 0.034, z, 13.448, 5.919, 0xd49c70, Fx.cobble);
    });
    for (const d of [-1, 1]) {
      const u = 39.16 + 5.416 * d;
      paradePole(g, u, z);
    }
  }
  g.draw((k) => {
    k.flat(39.515, 0.022, -15.716, 14.317, 10.369, 0xbb8156, Fx.cobble);
    k.flat(39.51, 0.028, -15.686, 13.923, 9.947, 0x9e634a, Fx.cobble);
    k.flat(39.51, 0.031, -15.686, 13.573, 9.67, 0xc68258, Fx.tile);
    for (const d of [-1, 1]) k.flat(39.51, 0.038, -15.693 + d * 4.531, 13.837, 0.121, cream);
  });
  g.tree(34.257, -30.939, 7.739, 4);
  g.tree(43.886, -31.441, 7.148, 3);
  g.planter(39.126, -31.841, 6.661, 1.482, red, true);
  yatai(g.s, g.x + 39.532, g.z - 27.669, 0, 173);
  guest(g, 34.948, -7.073, -0.291, 3);
  guest(g, 35.918, -6.882, -0.647, 2);
  g.guest(42.247, -5.486, 0.319, 0.032, "camera");
  g.seat(39.121, -4.947, PI);
  g.sitter(38.769, -4.938, PI);
  g.s.flush(352);
}
function southCourt(g: Grounds) {
  for (const [i, u] of [-23.079, -15.518, -7.95, 8.106, 15.702, 23.289].entries()) {
    yatai(g.s, g.x + u, g.z + 30.219, 0, 133 + i, [0, 7, 1, 4, 5, 3][i]);
    table(g, u, 37.414, [red, gold, jade][i % 3], 0, false);
  }
  for (const d of [-1, 1]) {
    for (const i of [0, 1]) {
      const x = d * (4.716 + i * 21.016);
      for (const z of [32.783, 38.239]) paradePole(g, x, z);
    }
    const a = d * 4.716,
      b = d * 25.732;
    g.draw((k) => {
      k.flat(d * 15.218, 0.016, 34.161, 22.236, 11.312, 0xc37a54, Fx.deck);
      for (const z of [32.783, 38.239]) strings(k, { x: a, z }, { x: b, z }, 5.319, 0.936, z < 33 ? pink : red);
    });
    g.lamp(15.234 * d, 34.116, 12.332, peach, 0.566);
    for (const [i, u] of [8.723, 22.681, 37.169].entries()) {
      const x = u * d;
      if (d < 0 && i === 2) {
        for (const side of [-1, 1]) {
          const v = -40.618 + side * 4.866;
          g.tree(v, 46.743, 7.043, 3);
          g.seat(v, 44.561, PI);
          g.planter(v, 48.736, 4.133, 1.183, jade, true);
        }
        continue;
      }
      g.tree(x - 2.356, 46.836, 7.729, i % 2 ? 4 : 1);
      g.tree(x + 2.947, 46.561, 7.941, i % 2 ? 1 : 4);
      g.seat(x, 45.054, PI);
      if (i % 2 === Number(d === 1)) g.sitter(x + 0.199, 45.043, PI);
      g.planter(x, 48.621, 5.902, 1.131, jade, true);
    }
  }
  guest(g, 12.494, 37.745, 2.591, 0);
  guest(g, -10.88, 37.744, -2.14, 3);
  g.s.flush(339);
}
function lanternGrove(g: Grounds) {
  for (const d of [-1, 1]) {
    const z = 20.231 + 11.216 * d;
    g.draw((k) => k.flat(39.775, 0.035, z, 12.267, 8.377, 0xb8845c, Fx.cobble));
    for (const q of [-1, 1]) {
      const x = 39.841 + 4.783 * q;
      for (const e of [-1, 1]) paradePole(g, x, z + 3.687 * e);
      g.draw((k) => {
        strings(k, { x, z: z - 3.687 }, { x, z: z + 3.687 }, 5.187, 0.817, red);
        strings(k, { x, z: z + 3.687 * q }, { x: x - 9.566 * q, z: z + 3.687 * q }, 5.187, 0.943, peach, true);
        k.flat(x, 0.043, z, 0.284, 6.765, 0xffba75);
      });
    }
    g.planter(44.686, z, 1.427, 4.967, red, true);
    g.seat(43.139, z, -PI / 2);
    if (d < 0) g.sitter(43.122, z - 0.222, -PI / 2);
    g.tree(35.907, z - 2.19 * d, 6.491, d > 0 ? 4 : 3);
    table(g, 39.169, z, d === 1 ? jade : red, PI / 2);
  }
  lawn(g.s, g.x + 33.292, g.z + 16.611, g.x + 45.893, g.z + 25.433);
  for (const d of [-1, 1]) g.tree(39.611 + d * 4.224, 22.917, 6.816, 4);
  g.seat(39.312, 22.429, PI);
  g.planter(39.281, 24.39, 5.752, 1.473, jade, true);
  guest(g, 34.643, 20.743, -1.277, 0);
  g.guest(36.315, 20.955, 1.136, 0.032, "camera");
}
export function paradeSquare(g: Grounds) {
  const cross = (z: number, a: number, b: number, w: number) =>
    walkway(
      g.s,
      [
        [a + g.x, z + g.z],
        [(a + b) * 0.5 + g.x, z + g.z],
        [b + g.x, z + g.z],
      ],
      w,
      Fx.cobble,
      0xcb8a5f,
      0.081,
    );
  cross(34.944, -29.315, 29.315, 2.631);
  cross(18.101, 29.315, 46.313, 2.855);
  cross(-9.223, 29.315, 46.287, 2.661);
  cross(-41.145, -49.743, -37.218, 2.943);
  northGate(g);
  clockSquare(g);
  southCourt(g);
  lanternGrove(g);
}
