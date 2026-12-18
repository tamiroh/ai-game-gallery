import { Fx, type Kit } from "./kit";
import { Grounds } from "./grounds";
import { walkway } from "./landscape";
import type { Parasols } from "./wagasa";
import { cream, lantern, type Scenery } from "./scenery";
import { festivalGuest } from "./dance";
import { raisedLetters } from "./raised-letters";

const { PI, sin, cos } = Math;
const night = 0x26283b,
  gold = 0xf0a332,
  red = 0xc9251e,
  cedar = 0x9a4531,
  sea = 0x135b5c;
const center = -143.66,
  z = 1371.024;
function rack(g: Grounds, p: Parasols, d: number) {
  const x = 8.526 * d;
  g.draw((k) =>
    k.local(x, 0, 0, 0, () => {
      k.box(0, 0.283, 0, 11.836, 0.576, 3.877, night, Fx.woodgrain);
      k.box(0, 0.547, 0, 11.884, 0.077, 3.926, red, Fx.lacquer);
      k.box(0, 0.641, 0, 11.682, 0.172, 3.692, cedar, Fx.deck);
      k.box(0, 3.649, 0, 11.547, 5.979, 0.197, sea, Fx.siding);
      k.box(0, 6.673, 0, 12.391, 0.197, 1.262, red, Fx.lacquer);
      k.box(0, 6.791, 0, 12.572, 0.093, 1.441, night, Fx.lacquer);
      for (const q of [-1, 1]) {
        for (let n = -13; n <= 13; n++) {
          const x = n * 0.419;
          k.box(x, 3.566, 0.13 * q, 0.097, 6.003, 0.092, cedar, Fx.woodgrain);
        }
        for (const h of [1.012, 3.377, 6.276]) k.box(0, h, 0.174 * q, 11.577, 0.143, 0.12, red, Fx.lacquer);
        k.box(0, 6.541, 0.213 * q, 11.616, 0.094, 0.206, 0xffda84, Fx.lamp);
        k.box(0, 0.744, 1.734 * q, 11.524, 0.077, 0.134, 0xffce64, Fx.lamp);
        k.post(5.619 * q, 0.038, 0, 0.193, 6.936, night, Fx.lacquer, 11);
        k.post(5.619 * q, 6.917, 0, 0.211, 0.176, gold, Fx.chrome, 10);
      }
    }),
  );
  g.solid(x, 0, 11.827, 3.86, 6.837);
  const palette = d > 0 ? [1, 0, 2, 3, 5, 4, 0] : [0, 5, 4, 1, 3, 0, 2];
  for (const f of [-1, 1]) {
    for (let i = 0; i < 7; i++) {
      const hi = i < 3;
      const u = hi ? (i - 1) * 3.56 : (i - 4.5) * 2.719;
      const r = hi ? 1.735 : 1.312;
      const v = f * (hi ? 1.061 : 1.593);
      const y = hi ? 4.849 : 2.326;
      const yaw = f < 0 ? PI : 0;
      p.place(center + x + u, y, z + v, r, palette[f === d ? i : 6 - i], 1.391 + 0.036 * sin(i), yaw);
      g.draw((k) => k.rod([x + u, y, v], [x + u, y - 0.156, 0], 0.064, night, Fx.woodgrain, 6));
    }
    g.lamp(x, 1.977 * f, 9.731, 0xffad6a, 0.461);
  }
}
function moon(k: Kit) {
  for (const f of [-1, 1]) {
    k.local(0, 0, f * 0.332, f < 0 ? PI : 0, () => {
      const radius = 3.188;
      k.ring(0, 2.371, 0, radius, 0.278, red, Fx.lacquer, 43);
      k.ring(0, 2.371, 0.252, radius, 0.054, gold, Fx.chrome, 43);
      k.ring(0, 2.371, 0.061, 2.926, 0.073, 0xffc467, Fx.lamp, 43);
      for (const d of [-1, 1]) {
        k.box(d * 2.489, 0.278, 0, 1.058, 0.544, 1.119, night, Fx.brick);
        k.box(d * 2.492, 0.577, 0, 1.084, 0.094, 1.142, gold, Fx.chrome);
        const a = (PI / 5) * d;
        k.rod([0, 6.717, 0], [sin(a) * radius, 2.371 + cos(a) * radius, 0], 0.092, cedar, Fx.woodgrain);
      }
      k.box(0, 6.103, 0.081, 5.941, 1.426, 0.214, night, Fx.lacquer);
      k.box(0, 6.127, 0.223, 5.789, 1.269, 0.136, sea, Fx.lacquer);
      for (const d of [-1, 1]) k.box(0, 6.12 + d * 0.573, 0.312, 5.77, 0.067, 0.081, gold, Fx.chrome);
      raisedLetters(k, "WAGASA", 0, 6.141, 0.337, 0.573, cream, 1.109, Fx.lamp);
      for (const d of [-1, 1]) lantern(k, 2.337 * d, 5.154, 0.693, 0xff411d, 0.334);
    });
  }
  k.box(0, 6.878, 0, 7.731, 0.211, 1.453, red, Fx.lacquer);
  k.box(0, 7.063, 0, 7.963, 0.174, 1.673, night, Fx.roof);
}
export function wagasaWalk(s: Scenery, p: Parasols) {
  const g = new Grounds(s, center, z);
  walkway(
    s,
    [
      [center, 1362.532],
      [center, z],
      [center, 1379.691],
      [center, 1387.598],
    ],
    3.523,
    Fx.cobble,
    0xd79d66,
    0.089,
  );
  g.draw((k) => {
    k.flat(0, 0.026, 0, 30.639, 15.774, 0xb37758, Fx.tile);
    for (const f of [-1, 1]) {
      k.flat(0, 0.036, f * 4.343, 30.491, 4.673, 0xa86644, Fx.deck);
      k.flat(0, 0.049, f * 6.676, 30.586, 0.181, gold);
    }
    moon(k);
  });
  g.lamp(0, 1.13, 9.361, 0xffb653, 0.672);
  for (const d of [-1, 1]) {
    rack(g, p, d);
    g.solid(d * 2.498, 0, 1.111, 1.862, 4.879);
    for (const z of [-6.733, 6.29]) {
      g.tree(d * 13.576, z, d < 0 ? 7.233 : 6.548, d * z < 0 ? 3 : 4);
      if (z < 0) g.tree(d * 4.336, z - 1.133, 5.216, d < 0 ? 4 : 3);
      else {
        g.solid(d * 3.167, z, 0.31, 0.31, 1.433);
        g.draw((k) => {
          k.post(d * 3.167, 0.042, z, 0.163, 1.171, red, Fx.lacquer, 8, 0.084);
          lantern(k, d * 3.167, 1.337, z, 0xff7328, 0.29);
        });
      }
      g.seat(d * 8.064, z, z > 0 ? PI : 0);
      if (d * z > 0) g.sitter(d * 7.997, z, z > 0 ? PI : 0);
      for (const x of [5.195, 10.851]) g.planter(d * x, z, 2.212, 1.112, sea, true);
    }
  }
  g.guest(-11.661, 4.562, 0.116, 0.032, "camera");
  g.guest(5.783, -4.12, PI + 0.188, 0.038, "admire");
  g.detail(5.722, 4.757, 93, (k) => k.local(0, 0.034, 0, 0, () => festivalGuest(k, 1)), 0.41);
  g.solid(5.722, 4.757, 0.599, 0.617, 1.876);
  g.finish(529);
}
