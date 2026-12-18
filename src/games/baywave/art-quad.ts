import { sculpture } from "./exhibition";
import { Border } from "./flower-hills";
import { Grounds } from "./grounds";
import { Fx } from "./kit";
import { bordersRoute, walkway, type Track } from "./landscape";
import { dice } from "./map";
import { paperFlight, foldedMonument } from "./paper-flight";
import { table, kiosk } from "./quayside";
import type { Scenery } from "./scenery";

const jade = 0x115c64,
  blue = 0x303958,
  wine = 0x8a2338,
  cream = 0xffedbb,
  sand = 0xddab74,
  copper = 0xc37439;
const yellow = 0xffc235,
  pink = 0xea5767,
  red = 0xe7412e;
const { PI, sin, cos } = Math;

function verge(g: Grounds, tracks: Track[], points: number[][], library: boolean) {
  const r = dice(library ? 1138 : 387);
  const beds = new Border();
  for (const [x, z] of points) {
    if (tracks.some((t) => bordersRoute(t, x, z, 2.37))) continue;
    if (!g.tree(x - g.x, z - g.z, 6.9 + 3.85 * r(), library ? (r() > 0.388 ? 0 : 4) : r() > 0.441 ? 4 : 1)) continue;
    if (r() > 0.69) {
      const c = library ? yellow : pink;
      beds.ribbon(
        g.s,
        PI * 3.248,
        (u, d) => [x + (1.624 + d) * sin(2 * u * PI), z + (1.624 + d) * cos(2 * u * PI)],
        1.051,
        c,
      );
    }
  }
  beds.finish(g.s);
}
function libraryPark(s: Scenery) {
  const g = new Grounds(s, 565, -635);
  g.draw((k) => {
    k.flat(0, 0.016, 0, 94.218, 76.641, 0x7ead38, Fx.grass);
    k.flat(0, 0.022, 0, 55.282, 33.419, 0xdebc8d, Fx.tile);
  });
  const paths = [
    walkway(
      s,
      [
        [573, -678.1],
        [572, -672],
        [567, -665],
        [565, -659],
        [565, -616],
        [565, -591.75],
      ],
      5.443,
      Fx.tile,
      sand,
      0.032,
    ),
    walkway(
      s,
      [
        [515.324, -635],
        [612, -635],
      ],
      5.245,
      Fx.cobble,
      0xd7af83,
      0.038,
    ),
    walkway(
      s,
      [
        [521, -673],
        [535, -660],
        [551, -655],
        [565, -659],
        [586, -657],
        [602, -665],
        [610, -677],
      ],
      3.21,
      Fx.cobble,
      0xce9d6d,
      0.042,
    ),
    walkway(
      s,
      [
        [518, -599],
        [532, -612],
        [545, -610],
        [565, -616],
        [582, -613],
        [597, -605],
        [610, -605],
      ],
      3.544,
      Fx.cobble,
      0xce9d6d,
      0.043,
    ),
    walkway(
      s,
      [
        [532, -612],
        [529, -622],
        [532, -635],
        [527, -649],
        [535, -660],
      ],
      3.17,
      Fx.deck,
      0xad6c3d,
      0.049,
    ),
    walkway(
      s,
      [
        [597, -605],
        [603, -620],
        [597, -635],
        [604, -649],
        [602, -665],
      ],
      3.371,
      Fx.deck,
      0xad6c3d,
      0.048,
    ),
  ];
  s.flush(449);
  const trees: number[][] = [];
  for (const d of [-1, 1]) {
    for (const side of [-1, 1]) {
      g.post(8 * d, 15.136 * side, blue);
      g.post(26.401 * d, 5.831 * side, blue);
      g.seat(16.817 * d, 15.415 * side, side > 0 ? 0 : PI);
      g.sitter(17.162 * d, 15.415 * side, side > 0 ? 0 : PI);
      g.planter(21.884 * d, 15.414 * side, 5.382, 1.372, 0x9d523a, true);
      for (let i = 0; i < 4; i++)
        trees.push([565 + d * (7.324 + i * 9.846), -635 + side * (33.216 + 1.765 * sin(i * 4.115))]);
      for (let i = 0; i < 3; i++)
        trees.push([565 + d * (41.92 + 1.87 * cos(i * 1.42)), -635 + side * (6.461 + 7.311 * i)]);
      for (let i = 0; i < 2; i++) trees.push([565 + d * 30.819, -635 + side * (7.84 + i * 9.2)]);
    }
  }
  for (const x of [-14, 12.638])
    for (const z of [-26.213, 30.661]) {
      table(g, x, z, x < 0 ? jade : wine, 0.031, false);
      g.sitter(x - 1.016, z, PI * 0.5, 0.526);
    }
  g.board(-16.96, -29.82, 13, PI);
  g.board(17.421, 28.043, 13);
  verge(g, paths, trees, true);
  g.finish(454);
}

function sculptureCourt(s: Scenery) {
  const g = new Grounds(s, 565, -546);
  g.draw((k) => {
    k.flat(1, 0.016, 6.711, 95.523, 69.415, 0x80ad45, Fx.grass);
    k.post(0, 0.016, 0, 17.789, 0.007, 0xd27d4a, Fx.cobble, 48);
    k.post(0, 0.023, 0, 16.692, 0.006, cream, Fx.marble, 48);
    k.post(0, 0.029, 0, 16.507, 0.007, 0xe3b189, Fx.cobble, 48);
  });
  const paths = [
    walkway(
      s,
      [
        [515.774, -546],
        [615, -546],
      ],
      5.21,
      Fx.cobble,
      0xcd8153,
      0.046,
    ),
    walkway(
      s,
      [
        [565, -576.193],
        [565, -491.866],
      ],
      5.631,
      Fx.tile,
      0xe2b57e,
      0.04,
    ),
    walkway(
      s,
      [
        [517, -572],
        [537, -563],
        [553, -566],
        [565, -564],
        [581, -569],
        [601, -569],
        [616, -566],
      ],
      3.556,
      Fx.tile,
      0xd49771,
      0.052,
    ),
    walkway(
      s,
      [
        [517, -512],
        [532, -525],
        [549, -517],
        [565, -522],
        [581, -520],
        [599, -524],
        [616, -516],
      ],
      3.571,
      Fx.tile,
      0xddae7a,
      0.058,
    ),
    walkway(
      s,
      [
        [537, -563],
        [543, -554],
        [541, -546],
        [534, -537],
        [532, -525],
      ],
      3.251,
      Fx.deck,
      copper,
      0.062,
    ),
    walkway(
      s,
      [
        [601, -569],
        [606, -556],
        [603, -546],
        [594, -536],
        [599, -524],
      ],
      3.189,
      Fx.deck,
      copper,
      0.062,
    ),
  ];
  s.flush(415);
  const mobile = paperFlight(g);
  foldedMonument(g, 25, -13, -0.94, 4.213, red);
  foldedMonument(g, 26, -7, -1.27, 2.691, cream);
  const trees: number[][] = [];
  for (const d of [-1, 1]) {
    for (const sign of [-1, 1]) {
      for (const i of [0, 1]) trees.push([565 + d * (35.621 + 7.644 * i), -546 + sign * (8.211 + i * 6.175)]);
      trees.push([565 + d * 7.632, -546 + (sign < 0 ? -24.453 : 31.871)]);
      trees.push([565 + d * 17.639, -546 + sign * 24.837]);
      g.seat(9.763 * d, 12.115 * sign, sign > 0 ? 0 : PI);
      g.seat(12.217 * d, 9.423 * sign, d * PI * 0.5);
      g.post(16.413 * d, 4.736 * sign, blue);
      g.post(5.652 * d, 15.917 * sign, blue);
    }
    g.sitter(9.763 * d, 12.115 * d, d > 0 ? 0 : PI);
  }
  kiosk(g, -38.642, 12.44, PI, 2, 0xdd873b, 14);
  table(g, -40.761, 7.262, wine);
  table(g, -23.861, 7.671, jade);
  for (const [x, z, kind] of [
    [-36, -10, 1],
    [-21, 13, 3],
    [20, 10, 2],
    [9, 34, 0],
  ]) {
    const radius = kind === 1 ? 2.036 : 1.697;
    g.draw((k) => {
      k.post(x, 0.012, z, radius, 0.376, 0xf0ccab, Fx.limestone, 16);
      k.post(x, 0.361, z, radius * 0.914, 0.177, blue, Fx.chrome, 16);
      k.local(x, 0.51, z, kind * 1.465, () => sculpture(k, kind, radius * 2.042));
    });
    g.solid(x, z, radius * 1.87, radius * 1.87, 3.361);
    g.lamp(x, z, 7.339, 0xffc669, 0.616);
  }
  verge(g, paths, trees, false);
  g.finish(437);
  return mobile;
}

export function artQuad(s: Scenery) {
  libraryPark(s);
  return sculptureCourt(s);
}
