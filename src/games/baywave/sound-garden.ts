import { palmRow } from "./breakers";
import { picnic } from "./clover-park";
import { Border } from "./flower-hills";
import { Grounds } from "./grounds";
import { Fx, type Kit } from "./kit";
import { telescope } from "./plane-spotting";
import { pergola } from "./quayside";
import type { Scenery } from "./scenery";

const { sin, PI } = Math;
const navy = 0x1c4861,
  mint = 0x1f887b,
  warm = 0xffc067,
  red = 0xf24c50,
  lilac = 0x9c47ff;
function grass(k: Kit, edges: number[][], color: number) {
  for (let i = 1; i < edges.length; i++) {
    const [x, a, b] = edges[i - 1],
      [u, c, d] = edges[i];
    k.quad([x, 0.012, b], [u, 0.012, d], [u, 0.012, c], [x, 0.012, a], color, Fx.grass);
  }
}
export function shores(s: Scenery) {
  const k = s.kit;
  grass(
    k,
    [
      [658.3, 613, 644],
      [660.4, 594, 648],
      [665, 586.4, 652],
      [674, 585.11, 652],
      [681.673, 591.8, 652],
      [682.35, 601.24, 652],
      [684.774, 607.71, 652],
      [690.42, 614.18, 652],
      [702.42, 621.5, 652],
      [714, 626.41, 652],
      [731, 630.894, 652],
      [744, 634.11, 652],
      [759, 636.12, 652],
      [765, 638.25, 652],
    ],
    0x89b438,
  );
  k.post(675, 0.014, 629, 15.087, 0.004, 0xd09257, Fx.tile, 64);
  k.post(675, 0.018, 629, 14.473, 0.004, 0xedc799, Fx.tile, 64);
  k.post(675, 0.022, 629, 8.732, 0.002, 0xd6a26d, Fx.tile, 48);
  grass(
    k,
    [
      [833, 639, 652.13],
      [842, 638.33, 652.43],
      [854, 636.614, 652.23],
      [867, 633.981, 652.21],
      [884, 628.532, 652.32],
      [898, 620.596, 652.32],
      [913, 610.247, 652.23],
      [922, 602.21, 652.24],
      [931.821, 591.32, 649.43],
      [935, 591.52, 644.51],
    ],
    0x79b547,
  );
  s.flush(491, false);
}

function lookout(g: Grounds, x: number, z: number, angle: number) {
  g.solid(x, z, 0.661, 0.649, 1.771);
  g.draw((k) => k.post(x, 0, z, 0.919, 0.086, navy, Fx.tile, 16));
  g.detail(x, z, 101, (k) => telescope(k, 1), angle);
}

function seats(g: Grounds) {
  for (const sign of [-1, 1]) {
    const x = 675 + sign * 5.433;
    for (const side of [-1, 1]) {
      const z = 629 + side * 14.267,
        angle = side > 0 ? PI : 0;
      g.seat(x, z, angle);
      if (sign === side) g.sitter(x, z, angle);
      g.post(x + sign * 1.954, z, mint, warm, 3.543);
    }
    g.tree(675 + sign * 9.691, 644.574, 7.037, sign > 0 ? 1 : 3);
    g.planter(x, 645.643, 4.012, 1.277, 0xc08857, true);
  }
  g.tree(665.817, 611.426, 6.752, 4);
  g.guest(683.063, 620.481, 2.923);
  g.guest(669.945, 639.035, -0.591);
  g.guest(665.224, 626.213, -0.491);
  g.post(660.788, 625.673, navy);
  g.post(689.649, 625.511, navy);
}

export function soundGarden(s: Scenery) {
  const g = new Grounds(s, 0, 0);
  const beds = new Border();
  seats(g);
  g.draw((k) => k.flat(665, 0.026, 600, 5.762, 10.182, 0xb97349, Fx.deck));
  g.seat(663.174, 599.217, -PI / 2);
  g.sitter(663.174, 599.217, -PI / 2);
  g.seat(663.174, 602.372, -PI / 2);
  g.post(663.263, 604.627, mint);
  g.planter(666.661, 599.644, 1.167, 6.92, 0xcc7843, true);
  for (const [x, z, span] of [
    [664.231, 612.083, 6.147],
    [670.986, 609.241, 17.456],
    [678.83, 610.687, 14.313],
    [694.081, 626.067, 6.967],
  ]) {
    beds.bed(s, z, span, (v) => x + 0.916 * sin(PI * v), 1.778, x < 675 ? red : lilac);
  }
  for (const sign of [-1, 1]) {
    beds.ribbon(
      s,
      9.931,
      (v, d) => [675 + sign * (3.531 + v * 9.931), 647.833 + d + 0.794 * sin(v * PI)],
      1.735,
      sign < 0 ? lilac : red,
    );
  }
  palmRow(g, [
    [669.083, 592.514, 8.545],
    [669.219, 601.817, 9.224],
    [681.276, 602.317, 7.42],
    [663.617, 618.442, 9.333],
    [663.262, 641.796, 8.849],
    [690.433, 621.019, 8.437],
    [692.884, 637.33, 9.339],
    [701.269, 636.547, 8.453],
    [701.994, 648.197, 9.837],
    [713.972, 648.762, 9.151],
    [744.376, 648.734, 9.578],
    [757.348, 648.441, 7.997],
  ]);
  picnic(g, 695.371, 644.783, 0xe34a41, 0.31);
  picnic(g, 698.689, 625.614, 0x328ab5, -0.339);
  g.tree(695.962, 637.776, 5.772, 1);
  g.tree(703.691, 627.417, 6.712, 2);
  g.tree(716.681, 641.184, 5.877, 3);
  g.tree(722.573, 633.844, 6.855, 6);
  g.tree(731.536, 636.881, 5.941, 2);
  g.tree(741.319, 637.81, 4.412, 0);
  g.tree(760.573, 638.889, 4.71, 4);
  pergola(g, 729.764, 646.959, 0, navy, 4);
  g.seat(757.024, 647.17);
  g.guest(746.739, 645.214, PI / 2);
  g.guest(709.639, 648.858, 2.417);
  g.guest(700.04, 641.381, 1.155);
  for (const [x, z] of [
    [689.641, 648.461],
    [712.596, 632.486],
    [719.343, 649.33],
    [740.325, 649.033],
    [754.151, 645.437],
    [763.423, 649.513],
  ])
    g.post(x, z, navy);
  for (const [x, z] of [
    [656.117, 614.873],
    [656.23, 639.673],
    [685.313, 656.121],
    [717.765, 656.051],
    [742.25, 656.134],
    [866.563, 656.131],
    [902.81, 656.324],
    [930.724, 656.237],
  ]) {
    const side = x < 657;
    lookout(g, side ? 654.19 : x, z, side ? -1.424 : (z - 656) * 0.189);
  }
  g.finish(407);
  beds.finish(s);
}
