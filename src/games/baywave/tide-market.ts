import type { Scenery } from "./scenery";
import { Grounds } from "./grounds";
import { type Kit, Fx, type V } from "./kit";
import { netRig, tidePlaza } from "./square-sites";
import { floatCanopy } from "./float-canopy";
import { takoBoat } from "./tako-boat";

export function tideMarket(s: Scenery) {
  const g = new Grounds(s, tidePlaza.x, tidePlaza.z);
  g.draw(deck);
  const tako = takoBoat(g);
  const floats = floatCanopy(g);
  landings(g);
  g.finish(658);
  return (t: number, wet: number) => {
    tako(t);
    floats(t, wet);
  };
}
const { PI, cos, sin } = Math;
const oak = 0xbb7951,
  indigo = 0x224861,
  blue = 0x198098,
  sea = 0x39b7aa;
const shell = 0xffe8b5,
  lemon = 0xffbd4a,
  red = 0xdf5132;
function minnow(k: Kit, r: number, c: number) {
  const oval = (t: number): V => [r * (0.109 + 0.664 * sin(t)), 0.068, r * 0.314 * cos(t)];
  for (let j = 0; j < 18; j++) k.tri([0, 0.068, 0], oval((j * PI) / 9), oval(((j + 1) * PI) / 9), c, Fx.tile);
  for (const d of [-1, 1]) {
    k.tri([-0.273 * r, 0.067, 0], [-0.79 * r, 0.067, d * 0.369 * r], [-0.727 * r, 0.067, 0], c, Fx.tile);
    k.tri([-0.273 * r, 0.067, 0], [-0.727 * r, 0.067, 0], [-0.79 * r, 0.067, d * 0.369 * r], c, Fx.tile);
  }
  k.post(0.482 * r, 0.068, -0.033 * r, r * 0.088, 0.005, indigo, Fx.paint, 10);
}
function deck(k: Kit) {
  const { x, z, beam, span } = netRig;
  const w = beam * 2,
    d = span * 2;
  k.flat(x, 0.019, z, w + 1.226, d + 1.226, indigo, Fx.tile);
  k.flat(x, 0.027, z, w + 0.871, d + 0.871, oak, Fx.deck);
  k.flat(x, 0.034, z, w - 0.52, d - 0.578, indigo, Fx.deck);
  k.flat(x, 0.041, z, w - 0.824, d - 0.932, 0xd59b6c, Fx.deck);
  k.flat(x, 0.048, z, w - 1.686, d - 1.841, 0x225765, Fx.tideTile);
  for (const side of [-1, 1]) {
    for (let j = -6; j <= 6; j++) {
      const i = j + 6;
      k.local(x + side * (beam - 0.631), 0, z + j * 0.819, PI / 4, () =>
        k.flat(0, 0.056, 0, 0.244, 0.244, i % 2 ? blue : red, Fx.tile),
      );
    }
    for (let j = -5; j <= 5; j++) {
      k.local(x + j * 0.877, 0, z + side * (span - 0.697), PI / 4, () =>
        k.flat(0, 0.056, 0, 0.216, 0.216, j % 2 ? blue : red, Fx.tile),
      );
    }
    for (let i = 0; i < 5; i++) {
      const t = i * 0.509 + 0.122;
      k.local(x + side * 3.646 * sin(t), 0, z + side * 3.878 * cos(t), t + (side > 0 ? 0 : PI), () =>
        minnow(k, 0.831 - 0.056 * i, i % 2 ? shell : lemon),
      );
    }
  }
  k.flat(-11.471, 0.021, -0.706, 9.627, 17.744, indigo, Fx.tile);
  k.flat(-11.471, 0.027, -0.706, 9.307, 17.413, oak, Fx.deck);
  for (const side of [-1, 1]) {
    k.flat(-11.471 + 4.413 * side, 0.037, -0.706, 0.166, 16.96, shell, Fx.deck);
  }
  k.flat(-4.413, 0.019, 0, 5.597, 3.813, 0xe4c499, Fx.tile);
  k.flat(3.744, 0.019, 0.871, 4.46, 3.822, 0xe4c499, Fx.tile);
  for (let j = -5; j <= 5; j++) {
    const u = j * 2.065;
    k.local(-2.193, 0.001, u, 0.716, () => minnow(k, 0.666, j % 2 ? indigo : red));
    k.local(2.173, 0.001, u, -0.677, () => minnow(k, 0.583, j % 2 ? blue : indigo));
  }
}
function landings(g: Grounds) {
  const { x, z } = netRig;
  for (const f of [-1, 1]) {
    for (const d of [-1, 1]) {
      const u = x + 3.151 * d,
        v = z + 5.689 * f;
      g.seat(u, v, f > 0 ? PI : 0);
      if (d === f) g.sitter(u + 0.331, v, f > 0 ? PI : 0);
    }
    g.post(-17.79, -0.73 + 10.114 * f, indigo, 0xffcd96, 4.413);
    g.planter(-17.8, -0.73 + 6.482 * f, 1.596, 6.158, indigo, true);
    g.seat(-16.493, -0.723 + 5.872 * f, PI / 2);
    g.tree(-18.057, -0.61 + 2.147 * f, 6.793, f > 0 ? 4 : 0);
    g.post(18.144, f * 9.991, indigo, 0xffdf99, 4.718);
  }
  g.sitter(-16.491, -6.462, PI / 2);
  g.tree(4.791, 10.548, 6.53, 1);
  g.tree(18.517, 10.348, 6.652, 2);
  g.tree(-6.381, 10.961, 7.06, 5);
  g.tree(-5.998, -10.646, 6.967, 1);
  g.planter(11.82, 10.451, 7.997, 1.396, blue, true);
  g.planter(-10.706, -11.114, 5.634, 1.672, red, true);
  g.planter(-10.687, 9.722, 5.627, 1.583, red, true);
  g.planter(14.675, -8.379, 4.635, 1.638, sea, true);
  g.guest(x - 3.282, z - 2.281, -2.151, 0.052, "camera");
  g.guest(x + 2.774, z + 2.592, 0.707, 0.054, "admire");
  g.guest(-7.191, -2.641, 1.698, 0.03);
  g.guest(-6.839, -1.855, 1.274, 0.027);
  g.guest(-7.151, 2.311, 1.741, 0.03);
  g.guest(-4.096, 5.441, 0.851, 0.03, "camera");
}
