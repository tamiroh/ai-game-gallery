import { coffeeArt } from "./coffee-art";
import { coffeeGarden } from "./coffee-garden";
import { cup } from "./coffee-hall";
import { develop, dimensions, type Amenity } from "./streetlife";
import { pergola, strings } from "./quayside";
import { person } from "./citizens";
import { walkway, lawn } from "./landscape";
import { parasol } from "./beach";
import { Grounds } from "./grounds";
import { Fx } from "./kit";
import { portHalls } from "./map";
import { iron, cream, type Scenery } from "./scenery";
import { Vapour } from "./steam";

const { PI } = Math;
const copper = 0xa35e34,
  jade = 0x16594b,
  peach = 0xe15b3e,
  brass = 0xf9b637;
function corner(g: Grounds, x: number, z: number, kind: Amenity, angle: number, seed: number) {
  const [w, d] = dimensions[kind];
  develop(g.s, { x: x + g.x, z: z + g.z, y: 0.026, w, d, angle, seed, kind });
}
function seating(g: Grounds, x: number, z: number, id: number, mist: Vapour) {
  const c = [jade, peach, brass, 0x168e96][id % 4];
  g.solid(x, z, 1.484, 2.953, 1.347);
  g.detail(x, z, 119, (k) => {
    parasol(k, c, 3.179, 1.902);
    k.post(0, 0.069, 0, 0.271, 0.12, iron, Fx.chrome, 8, 0.19);
    k.post(0, 0.176, 0, 0.092, 0.633, copper, Fx.chrome, 8);
    k.post(0, 0.773, 0, 0.721, 0.088, copper, Fx.woodgrain, 16);
    k.post(0, 0.854, 0, 0.729, 0.039, c, Fx.lacquer, 16);
    for (const n of [-1, 1]) {
      const v = 1.122 * n;
      k.box(0, 0.517, v, 0.727, 0.163, 0.614, c, Fx.lacquer);
      for (let i = -2; i <= 2; i++)
        k.box(0.137 * i, 0.863, v + 0.277 * n, 0.092, 0.736, 0.061, copper, Fx.woodgrain, 0.127 * n);
      k.box(0, 1.18, v + 0.319 * n, 0.741, 0.115, 0.095, c, Fx.lacquer);
      for (const d of [-1, 1])
        for (const b of [-1, 1]) k.box(0.282 * d, 0.252, v + b * 0.229, 0.074, 0.465, 0.071, iron);
      cup(k, 0.088 * n, n * 0.377, id + (n === 1 ? 1 : 0), 0.901);
      if (n > 0 ? id % 4 !== 1 : id % 3 === 0)
        k.local(0, -0.199, v, n > 0 ? 0 : PI, () => person(k, 9265 + id * 5 + n, "seated"));
    }
    k.post(-0.319, 0.906, 0, 0.151, 0.027, cream, Fx.porcelain, 10);
    k.oval(-0.319, 1.012, 0, 0.161, 0.171, 0.192, 0xcd8549, Fx.flour, 9, 5);
  });
  mist.add(g.x + x + 0.088, 1.127, g.z + z + 0.377, 0.123, 4, 0.091, 0.123);
}
function east(g: Grounds, mist: Vapour) {
  const x = 38.364;
  for (const d of [-1, 1]) {
    const z = d * 14.732;
    g.draw((k) => {
      k.flat(x, 0.052, z, 13.401, 19.32, copper, Fx.deck);
      for (const n of [-1, 1]) k.flat(x + n * 6.631, 0.057, z, 0.135, 19.354, brass);
    });
    for (const n of [-1, 1]) {
      for (const s of [-1, 1]) {
        const u = x + 5.59 * n,
          v = z + 8.53 * s;
        g.post(u, v, jade, 0xffc05d, 4.617);
        g.draw((k) =>
          strings(
            k,
            { x: u, z: v },
            { x: s === n ? x - 5.59 * n : u, z: s === n ? v : z - 8.53 * s },
            4.676,
            0.993,
            peach,
            n === 1,
          ),
        );
      }
      for (let i = -1; i <= 1; i++) seating(g, x + 3.894 * n, z + i * 5.473, 5 + i + (n + 1) * 2 + (d + 1) * 3, mist);
      g.tree(x + 4.391 * n, 27.481 * d, 6.748, n === 1 ? 2 : 3);
    }
    g.lamp(x, z, 12.293, 0xffcc7c, 0.841);
  }
  walkway(
    g.s,
    [
      [x + g.x, g.z - 45.014],
      [x + g.x, g.z],
      [x + g.x, g.z + 51.396],
    ],
    3.299,
    Fx.cobble,
    0xbd965b,
    0.081,
  );
  for (const n of [-1, 1]) {
    g.tree(33.35, -38.617 * n, 6.538, 2);
    g.tree(43.772, -38.776 * n, 6.737, 4);
    g.planter(33.424, 33.521 * n, 1.83, 5.381, jade, true);
    g.seat(35.054, 33.521 * n, PI / 2);
    if (n === 1) g.sitter(34.953, 33.061, PI / 2);
    g.post(42.736, 30.453 * n, jade);
    g.planter(43.487, 35.117 * n, 2.361, 3.446, copper, true);
  }
  g.s.flush(369);
}
export function roastCourt(s: Scenery) {
  const site = portHalls[1],
    g = new Grounds(s, site.x, site.z);
  const mist = new Vapour();
  coffeeGarden(g);
  const x = -15.613,
    z = -34.264;
  g.draw((k) => k.post(x, 0.022, z, 5.751, 0.022, 0xcd864f, Fx.cobble, 36));
  coffeeArt(g, mist, x, z);
  g.guest(x + 6.243, z - 1.716, 1.813, 0.038, "camera");
  for (const u of [-24.482, 24.358]) {
    g.tree(u, -34.348, 7.46, 4);
    g.post(u, -38.993, jade);
    g.post(u, -29.013, jade);
  }
  for (const n of [-1, 1]) {
    g.post(n * 6.384, -38.547, jade, 0xffd27a);
    g.post(n * 6.384, 46.35, jade, 0xffd27a);
    g.planter(n * 6.876, -33.514, 1.798, 5.053, jade, true);
  }
  corner(g, 15.446, -34.37, "lunch", PI, 1827);
  for (const u of [-15.3, 15.3]) {
    g.tree(u - 6.941, -47.786, 7.37, 2);
    g.tree(u + 6.941, -47.746, 7.637, 3);
    g.planter(u, -47.796, 9.641, 1.88, 0xc68353, true);
  }
  g.s.flush(424);
  east(g, mist);
  for (const n of [-1, 1]) {
    const u = 16.243 * n;
    lawn(s, g.x + u - 9.925, g.z + 29.253, g.x + u + 9.925, g.z + 47.327);
    g.tree(u - 7.319, 31.816, 7.622, 4);
    g.tree(u + 7.319, 31.851, 8.077, 3);
    g.tree(u + 8.974, 45.941, 7.233, 1);
    g.tree(u - 8.734, 45.766, 7.813, 1);
    for (const d of [-1, 1]) g.post(u + d * 8.476, n < 0 ? 40.673 : 37.544, jade);
  }
  g.s.flush(318);
  const cross = (a: number, b: number, z: number) => {
    walkway(
      s,
      [
        [g.x + a, g.z + z],
        [g.x + (a + b) * 0.5, g.z + z],
        [g.x + b, g.z + z],
      ],
      2.416,
      Fx.cobble,
      0xb0734d,
      0.067,
    );
  };
  cross(-29.315, 0, 37.547);
  cross(0, 29.315, 42.31);
  g.draw((k) => {
    k.flat(-15.712, 0.029, 46.584, 5.723, 4.859, 0xa39a87, Fx.cobble);
    for (let j = 0; j < 5; j++) k.flat(-15.71, 0.039, 44.829 + j * 0.91, 5.626, 0.096, cream);
    for (const d of [-1, 1]) k.flat(-15.712 + 4.406 * d, 0.027, 42.581, 2.313, 8.919, 0xafa594, Fx.cobble);
  });
  pergola(g, -15.344, 32.371, 0, jade);
  g.sitter(-19.931, 31.269, 0, 0.585);
  g.sitter(-15.733, 31.294, 0, 0.585);
  corner(g, -15.704, 42.674, "bicycles", 0, 477);
  corner(g, 15.64, 36.813, "lunch", 0, 2564);
  for (const d of [-1, 1]) {
    g.planter(15.569, 37.674 + 7.17 * d, 8.261, 1.561, jade, true);
    for (const i of [0, 1]) {
      g.post(25.122 * d, 7.713 + i * 14.145, jade);
      g.post(25.126 * d, -7.727 - i * 14.208, jade);
      g.planter(25.115 * d, 14.914 * (i ? 1 : -1), 1.623, 7.618, copper, true);
    }
  }
  g.finish(392);
  mist.finish(s);
}
