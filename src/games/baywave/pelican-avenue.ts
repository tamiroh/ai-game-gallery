import { Grounds } from "./grounds";
import { walkway } from "./landscape";
import { Fx } from "./kit";
import { colors } from "./pelican-rail";
import type { Scenery } from "./scenery";

import { pelicanPool as pool } from "./coast-walk";
const { PI, cos, sin } = Math;
const { gold, teal, navy, cream, coral } = colors;
const honey = 0xcc8852,
  water = 0x2d9f9f,
  blush = 0xd35a43;
export function pelicanPaths(s: Scenery) {
  const g = new Grounds(s, 0, 0);
  const pave = (points: number[][], width: number, tint: number, level: number) =>
    walkway(s, points, width, Fx.cobble, tint, level);
  const north = 211.891,
    south = 316.816,
    west = 3415.541,
    east = 3460.431;
  for (const [u, v, w] of [
    [3416.4, north, 4.683],
    [3384.577, south, 5.132],
  ]) {
    pave(
      [
        [u, v],
        [3429.426, v],
        [3471, v],
      ],
      w,
      honey,
      0.065,
    );
  }
  pave(
    [
      [3466.548, 192],
      [3466.497, 198.488],
      [3465.351, 201.677],
      [3461.847, 205.981],
      [east, north],
      [east, 256.89],
      [east, 276.74],
      [east, south],
    ],
    4.691,
    water,
    0.057,
  );
  pave(
    [
      [west, 267],
      [west, 284],
      [west, south],
    ],
    4.187,
    water,
    0.052,
  );
  pave(
    [
      [3409.326, 267],
      [3420.7, 267],
      [3438, 267],
      [3449.446, 267],
    ],
    6.127,
    blush,
    0.061,
  );
  pave(
    [
      [3457.341, 267],
      [3464.67, 267],
      [3471, 267],
    ],
    6.124,
    blush,
    0.064,
  );
  pave(
    [
      [3430, north],
      [3430, 235],
      [3430, 267],
    ],
    4.838,
    water,
    0.049,
  );
  pave(
    [
      [3430, 243.872],
      [3433, 243.872],
      [3440.627, 243.872],
    ],
    4.286,
    honey,
    0.057,
  );
  const { x, z, r } = pool;
  const ring = Array.from({ length: 25 }, (_, i) => {
    const a = (i * PI) / 12;
    return [x + r * sin(a), z - r * cos(a)];
  });
  pave(ring, 3.261, honey, 0.058);
  pave(
    [
      [x, 267],
      [x, 274.781],
      [x, z - r],
    ],
    4.286,
    water,
    0.049,
  );
  g.draw((k) => {
    k.flat(east, 0.054, 267, 6.212, 20.339, 0xdbbc92, Fx.tile);
    k.flat(3449, 0.039, 267, 6.212, 20.339, 0xdbbc92, Fx.tile);
    for (const d of [-1, 1]) {
      k.flat(3415.427, 0.068, 267 + 2.814 * d, 10.447, 0.133, cream, Fx.marking);
      k.flat(3430 + 2.239 * d, 0.069, 239.43, 0.116, 48.416, cream, Fx.marking);
      k.flat(3460.431 + 2.127 * d, 0.068, 234.339, 0.087, 38.361, cream, Fx.marking);
      k.flat(3460.431 + 2.127 * d, 0.068, 295.601, 0.087, 36.79, cream, Fx.marking);
    }
    for (const [tx, tz] of [
      [3430, north],
      [3430, 267],
      [west, 267],
      [east, north],
      [east, south],
      [west, south],
      [3466.548, 192],
    ]) {
      k.post(tx, 0.068, tz, 1.641, 0.011, navy, Fx.porcelain, 22);
      k.post(tx, 0.079, tz, 1.542, 0.011, gold, Fx.porcelain, 22);
      k.post(tx, 0.09, tz, 1.451, 0.007, teal, Fx.porcelain, 22);
      for (let i = 0; i < 8; i++) {
        k.local(tx, 0.098, tz, (i * PI) / 4, () => {
          const l = i % 2 ? 0.894 : 1.272;
          k.tri([-0.332, 0, 0.208], [0, 0, l], [0, 0, 0], cream, Fx.porcelain);
          k.tri([0.332, 0, 0.208], [0, 0, 0], [0, 0, l], i % 2 ? navy : coral, Fx.porcelain);
        });
      }
    }
  });
  g.finish(521);
}
