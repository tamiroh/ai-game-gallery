import { stream } from "./back-lanes";
import { TerracePlants } from "./bougainvillea";
import { Grounds } from "./grounds";
import { seat, lily } from "./hillside-furniture";
import { verge } from "./hillside-gardens";
import { Fx } from "./kit";
import { walkway, trail } from "./landscape";
import { fruitCart } from "./lemon-hill";
import { height } from "./map";
import type { Scenery } from "./scenery";

const { PI, sin } = Math;
const amber = 0xffab34,
  light = 0xffefbf,
  green = 0x1c574c;
const spine = -263.123;
function walk(s: Scenery) {
  verge(s, -292.689, 338.075, -233.477, 364.43, 0x8ba944);
  verge(s, -270.917, 364.43, -251.527, 371.66, 0x8ba944);
  for (const [z, start, stop, w] of [
    [386.726, -293.477, spine, 1.922],
    [408.78, -293.477, spine, 2.475],
    [401.028, spine, -236.632, 1.413],
    [431.844, -293.477, -233.42, 2.136],
  ])
    walkway(
      s,
      [
        [start, z],
        [stop, z],
      ],
      w,
      Fx.cobble,
      0xab7964,
      0.036,
    );
  walkway(
    s,
    [
      [-293.477, 349.472],
      [-232.735, 349.472],
    ],
    5.488,
    Fx.stone,
    0xc5946b,
    0.051,
  );
  walkway(
    s,
    [
      [-293.477, 360.64],
      [-272.084, 360.483],
      [spine, 361.411],
      [-253.431, 363.211],
      [-245.775, 362.854],
    ],
    3.953,
    Fx.tile,
    0xcdb6a3,
    0.052,
  );
  for (const x of [-282.711, -247.458]) {
    walkway(
      s,
      [
        [x, 337.023],
        [x, 360.842],
      ],
      3.294,
      Fx.cobble,
      0xb77c5e,
      0.068,
    );
  }
  walkway(
    s,
    [
      [spine, 337.028],
      [spine, 434.58],
    ],
    5.168,
    Fx.tile,
    0xc3926e,
    0.085,
  );
  trail(
    s,
    [
      [-245.767, 362.82],
      [-233.472, 362.82],
    ],
    9.813,
    0xecb590,
    Fx.tile,
    0xcd7a42,
    0.058,
  );
  s.flush(374);
}
function grove(s: Scenery) {
  const plants = new TerracePlants(s);
  const orchard = (x: number, z: number, size: number, kind: number) => {
    plants.tree(x, z, size, kind, true);
    s.city.canopies.push({ x, z, radius: size * 0.322, hue: 2 });
  };
  const row = [-289.474, -277.311, -271.525, -257.431, -252.545, -241.446, -236.437];
  for (const [i, x] of row.entries()) {
    orchard(x, 341.451 + 0.619 * sin(i * 3.136), 5.526 + 0.641 * sin(i * 1.364), i % 3 ? 1 : 0);
    if (i < 5) orchard(x + 0.431, 356.189 + 0.283 * sin(i * 7.378), 5.731 + 0.588 * sin(i * 3.791), i % 2);
  }
  for (const [i, [x, z]] of [
    [-268.836, 366.747],
    [-254.498, 369.228],
    [-235.823, 353.958],
    [-289.539, 363.655],
    [-268.661, 394.208],
    [-258.104, 396.593],
    [-267.289, 416.712],
    [-258.123, 423.465],
    [-268.811, 380.639],
    [-258.172, 375.751],
    [-257.615, 405.398],
    [-268.013, 428.822],
  ].entries())
    orchard(x, z, i < 4 ? 5.831 : 4.652 + 0.618 * sin(3.43 * i), i % 3 === 0 ? 0 : 1);
  for (const [id, [x, z]] of [
    [-271.78, 374.421],
    [-271.78, 382.243],
    [-270.662, 389.419],
    [-270.666, 400.302],
    [-269.308, 412.01],
    [-269.308, 424.192],
    [-254.678, 380.09],
    [-254.678, 398.633],
    [-255.705, 403.584],
    [-255.705, 419.541],
  ].entries())
    plants.vine(x, height(x, z) + 0.132, z, x < spine ? PI / 2 : -PI / 2, id, 0.82 + 0.22 * sin(id * 3.721));
  plants.finish();
}
function lights(g: Grounds) {
  const span = (xs: number[], z: number, globe: boolean) => {
    const h = 4.318;
    for (const [i, x] of xs.entries()) {
      const here = new Grounds(g.s, x, z, height(x, z) - 0.092);
      here.post(0, 0, green, (i + (globe ? 1 : 0)) % 2 ? amber : light, h + 0.092);
      if (!i) continue;
      const u = xs[i - 1];
      g.detail((x + u) / 2, z, 128, (k) =>
        stream(
          k,
          [(u - x) / 2, height(u, z) + h, 0],
          [(x - u) / 2, height(x, z) + h, 0],
          i % 2 ? amber : light,
          0.697,
          globe,
        ),
      );
    }
  };
  span([-289.174, -273.734, -254.31, -237.506], 345.575, true);
  span([-287.574, -270.191, -253.31, -238.071], 353.631, false);
  for (const z of [369.493, 383.757, 398.044, 413.835, 430.325]) span([-267.278, -259.007], z, true);
}
export function orangeWalk(s: Scenery) {
  walk(s);
  const g = new Grounds(s, 0, 0);
  grove(s);
  lights(g);
  seat(g, -286.464, 353.847, PI / 2, true);
  seat(g, -286.464, 356.709, PI / 2);
  seat(g, -273.817, 344.597, 0, true);
  seat(g, -255.321, 344.512, 0);
  seat(g, -252.127, 344.512, 0, true);
  seat(g, -253.087, 366.858, PI / 2, true);
  seat(g, -259.035, 411.178, -PI / 2);
  seat(g, -267.926, 421.512, PI / 2, true);
  lily(g, -273.041, 339.494, 7.052, 1.232, 2);
  lily(g, -255.115, 339.372, 6.234, 1.265, 1);
  lily(g, -268.652, 375.538, 2.796, 1.341, 3);
  lily(g, -258.185, 418.611, 2.575, 1.266, 1);
  const cart = (x: number, z: number, seed: number) => {
    const y = height(x, z) + (z < 371 ? 0.003 : -0.034);
    const cartGround = new Grounds(s, x, z, y);
    fruitCart(cartGround, 0, 0, PI / 2, seed, Math.atan(height(x - 0.5, z) - height(x + 0.5, z)));
  };
  cart(-290.391, 354.483, 32);
  cart(-257.297, 368.765, 33);
  cart(-257.911, 415.628, 34);
  for (const [i, [x, z, orientation]] of [
    [-285.832, 343.873, -1.53],
    [-253.419, 354.397, 2.739],
    [-269.574, 365.126, 2.497],
    [-257.391, 411.967, -1.311],
    [-244.521, 364.88, -1.682],
  ].entries())
    g.guest(x, z, orientation, height(x, z) + 0.048, i === 0 ? "camera" : i === 1 ? "admire" : "stand");
  g.finish(361);
}
