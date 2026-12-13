import * as T from "three";
import { TerracePlants } from "./bougainvillea";
import { vineyard } from "./vineyard";
import { farmyard } from "./farmyard";
import { Grounds } from "./grounds";
import { pasture } from "./grazing";
import { path, steps, handrail } from "./hillside-lanes";
import { Fx, Kit, tone } from "./kit";
import { dice, TAU } from "./map";
import { badge } from "./signs";
import { iron, type Scenery } from "./scenery";

const { PI, sin, cos } = Math;
const oak = 0xaf6636,
  honey = 0xe39245,
  mint = 0x08604b,
  bark = 0x63311d;

function lanes(s: Scenery) {
  for (const [x, z, u, v, w] of [
    [3022, 738, 3022, 764, 5.637],
    [3022, 764, 3194, 764, 7.457],
    [3070, 703, 3070, 828, 6.639],
    [3122, 685, 3122, 808, 5.934],
    [3180, 640, 3180, 779, 6.11],
    [3122, 691, 3235, 691, 6.377],
    [3256, 691, 3314, 691, 6.377],
    [3280, 691, 3280, 746, 5.56],
    [3042, 764, 3042, 798, 4.525],
    [3042, 796, 3070, 796, 4.873],
    [3070, 797, 3101, 797, 4.911],
    [3100.82, 764, 3100.82, 797, 4.615],
    [3098, 740, 3098, 764, 4.974],
    [3070, 742, 3098, 742, 4.382],
  ]) {
    path(s, x, z, u, v, w, w > 5 ? "stone" : "trail");
    if (s.kit.count > 4421) s.flush(431);
  }
  for (const [x, z, u, v, w] of [
    [3022, 738, 3022, 760, 5.476],
    [3103, 764, 3120, 764, 6.654],
    [3134, 764, 3152, 764, 7.267],
    [3163, 764, 3177, 764, 7.256],
    [3134, 691, 3153, 691, 6.159],
    [3163, 691, 3177, 691, 6.179],
    [3180, 643, 3180, 678, 5.873],
    [3070, 801, 3070, 826, 6.538],
    [3122, 783, 3122, 806, 5.771],
    [3299, 691, 3313, 691, 6.057],
  ]) {
    steps(s.kit, x, z, u, v, w, 0xe9c696, 0.527);
    for (const d of [-1, 1]) {
      const a = x === u ? d * (w * 0.5 - 0.08) : 0,
        b = z === v ? d * (w * 0.5 - 0.08) : 0;
      handrail(s, x + a, z + b, u + a, v + b, 1.033, mint, honey);
    }
  }
  s.flush(394);
}
function feedingRail(g: Grounds) {
  const width = 21.38,
    d = 23.311;
  g.solid(0, d * 0.5, width, d, 1.438);
  g.draw((k) => {
    for (let j = 0; j <= 9; j++) {
      const x = (j - 5) * width * 0.1 + 0.71;
      k.post(x, 0.014, 0, 0.074, 0.396, oak, Fx.deck, 8);
      k.post(x, 0.373, 0, 0.091, 0.044, mint, Fx.paint, 8);
    }
    for (const y of [0.096, 0.251]) k.box(0, y, 0.03, width, 0.118, 0.089, honey, Fx.deck);
    k.box(0, 0.374, 0, width, 0.062, 0.151, oak, Fx.deck);
    for (const u of [-1, 1]) {
      const x = (width / 2) * u;
      for (let i = 0; i <= 12; i++) k.post(x, 0, (i * d) / 12, 0.09, 1.231, honey, Fx.deck, 6);
      for (const y of [0.546, 1.02]) k.box(x + 0.05 * u, y, d / 2, 0.095, 0.134, d, oak, Fx.deck);
      k.box(u * 4.817, 0.223, 0.51, 9.653, 0.073, 0.319, oak, Fx.deck);
      for (const a of [-1, 1])
        k.box(u * 4.806, 0.251, 0.51 + 0.158 * a, 9.639, 0.128, 0.043, honey, Fx.deck, a * 0.294);
    }
    for (let i = -5; i <= 5; i++) k.post((i * width) / 10, -0.034, d, 0.097, 1.239, honey, Fx.deck, 7);
    for (const y of [0.546, 1.02]) k.box(0, y, d, width, 0.169, 0.091, oak, Fx.deck);
    for (let i = -10; i <= 10; i++) k.box(i * 0.916, 0.124, 0.51, 0.059, 0.261, 0.19, bark, Fx.deck);
  });
  g.draw((k) =>
    k.local(0, 0, -0.413, PI, () => {
      for (const d of [-1, 1]) {
        const x = d * 4.419;
        k.box(x, 2.139, 0, 0.272, 4.351, 0.293, oak, Fx.deck);
        k.box(x, 0.365, 0, 0.393, 0.73, 0.391, 0x846454, Fx.stone);
        k.box(x, 3.375, 0.019, 0.396, 0.286, 0.367, honey, Fx.deck);
        k.box(d * 3.692, 3.718, 0, 0.172, 1.979, 0.163, oak, Fx.deck, 0, 0, 0.818 * d);
        k.oval(x, 3.027, 0.29, 0.341, 0.431, 0.312, 0xffcc69, Fx.lamp, 9, 5);
        k.post(x, 3.192, 0.29, 0.287, 0.119, mint, Fx.paint, 9, 0.048);
        k.post(x, 2.761, 0.29, 0.148, 0.127, mint, Fx.paint, 8, 0.226);
        k.post(x, 3.26, 0.29, 0.041, 0.711, iron, Fx.paint, 7);
      }
      k.box(0, 4.283, 0, 9.871, 0.216, 0.405, bark, Fx.deck);
      k.box(0, 4.467, 0, 9.971, 0.292, 0.488, mint, Fx.paint);
      k.box(0, 4.119, 0.132, 5.616, 1.66, 0.23, honey, Fx.deck);
      badge(k, 0, 4.12, 0.255, 5.479, 1.51, "clover");
      for (let i = -3; i <= 3; i++) {
        const a = i * 0.897;
        k.post(a, 3.15, 0.085, 0.011, 0.324, bark, Fx.paint, 4);
        k.oval(a, 3.071, 0.085, 0.141, 0.221, 0.136, i % 2 ? 0xffdc82 : 0xffb94b, Fx.lamp, 7, 5);
      }
    }),
  );
  for (const d of [-1, 1]) {
    g.solid(d * 4.419, -0.413, 0.403, 0.394, 4.527);
    g.lamp(d * 4.419, -0.913, 7.829, 0xffce80, 0.648);
    g.planter(7.778 * d, -0.786, 5.147, 0.96, 0xca683e, true);
    g.guest(6.764 * d, -1.872, -0.725 * d);
    g.tree(10.611 * d, -2.317, 6.231, 2);
    g.lamp(5 * d, 9.128, 11.125, 0xffdc99, 0.324);
  }
}
function clover(g: Grounds) {
  const r = dice(791223);
  const batch: T.Matrix4[] = [];
  for (let i = 0; i < 327; i++) {
    const x = (r() - 0.5) * 20.51,
      z = 1.457 + r() * 21.34;
    const f = 0.724 + r() * 0.615;
    const m = new T.Matrix4().makeRotationY(TAU * r()).scale(new T.Vector3(f, f, f));
    m.setPosition(x + g.x, g.base + 0.021, z + g.z);
    batch.push(m);
  }
  const k = new Kit();
  for (let j = 0; j < 12; j++) {
    const x = r() - 0.5,
      z = r() - 0.5;
    const c = j % 3 === 0 ? 0x4d9d22 : j % 3 === 1 ? 0x7aaa23 : 0x90b832;
    const d = 0.088 + 0.078 * r();
    k.tri([x - 0.019, 0, z], [x + 0.016, 0, z + 0.016], [x + 0.032, d, z - 0.067], c);
    k.tri([x, 0, z - 0.021], [x - 0.082, d * 0.728, z], [x, 0, z + 0.015], tone(c, 1.116));
  }
  k.post(0.07, 0, 0.11, 0.009, 0.141, 0x669331, Fx.paint, 4);
  for (let j = 0; j < 5; j++) {
    const a = (j * TAU) / 5;
    k.oval(0.07 + 0.042 * cos(a), 0.146, 0.11 + 0.042 * sin(a), 0.077, 0.026, 0.049, ivory, Fx.paint, 5, 3, 0, -a);
  }
  k.oval(0.07, 0.152, 0.11, 0.061, 0.046, 0.061, 0xffb710, Fx.paint, 6, 4);
  g.s.instances(k, batch, 36, undefined, 0, false);
}
const ivory = 0xfffbed;
export function pastureLand(s: Scenery) {
  lanes(s);
  const g = new Grounds(s, pasture.x, pasture.z, pasture.y);
  feedingRail(g);
  clover(g);
  g.finish(461);
  const plants = new TerracePlants(s);
  farmyard(s, plants);
  vineyard(s, plants);
  plants.finish();
}
