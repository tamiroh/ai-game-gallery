import type { Scenery } from "./scenery";
import { Fx, type Kit, type V } from "./kit";
import { Grounds } from "./grounds";
import { market } from "./square-sites";
import { petalVault } from "./petal-vault";
import { TerracePlants } from "./bougainvillea";
import { bumblebees } from "./bumblebees";
import { flowerStalls } from "./flower-stalls";
import { glassOrchid } from "./orchid-glass";
import { TAU, type Point } from "./map";

const { PI, cos, sin } = Math;
const rose = 0x9a485b,
  jade = 0x217267,
  green = 0x1a5055,
  tile = 0xf5d6a3,
  gold = 0xe99e48;
function mosaic(k: Kit) {
  for (const [i, [r, c]] of [
    [3.543, green],
    [3.422, tile],
    [3.313, rose],
    [3.147, tile],
    [2.961, green],
  ].entries()) {
    k.post(0, 0.026, 0, r, 0.022 + 0.005 * i, c, Fx.tile, 56);
  }
  for (let j = 0; j < 12; j++) {
    const a = (TAU * j) / 12;
    const p = (u: number, r: number): V => [r * sin(a + u), 0.074, r * cos(a + u)];
    const c = j % 2 ? rose : jade;
    k.quad(p(0, 0.134), p(-0.204, 1.639), p(0, 2.816), p(0.204, 1.639), c, Fx.tile);
    k.quad(p(0.204, 1.639), p(0, 2.816), p(-0.204, 1.639), p(0, 0.134), c, Fx.tile);
    k.tri(p(0.204, 1.639), p(0, 2.816), p(0.236, 2.532), tile, Fx.tile);
    k.tri(p(0.236, 2.532), p(0, 2.816), p(0.204, 1.639), tile, Fx.tile);
    k.local(0, 0, 0, a, () => {
      k.flat(0, 0.078, 1.494, 0.067, 1.429, gold, Fx.marble);
      k.post(0, 0.062, 2.237, 0.121, 0.02, tile, Fx.marble, 10);
    });
  }
  k.post(0, 0.071, 0, 0.731, 0.013, gold, Fx.tile, 24);
  k.post(0, 0.076, 0, 0.598, 0.016, rose, Fx.tile, 24);
  k.post(0, 0.089, 0, 0.254, 0.012, tile, Fx.tile, 20);
}
function flagstone(k: Kit) {
  k.flat(0, 0.021, 0, 28.031, 20.733, 0xb79175, Fx.cobble);
  k.flat(0, 0.026, 0, 27.36, 20.02, 0xdac0a0, Fx.tile);
  for (let axis = 0; axis < 2; axis++) {
    const l = axis ? 31.373 : 23.643;
    k.local(0, 0, 0, PI * 0.5 * axis, () => {
      k.flat(0, 0.031 + axis * 0.004, 0, 5.163, l, tile, Fx.tile);
      for (const d of [-1, 1]) {
        k.flat(2.454 * d, 0.039, 0, 0.132, l, green, Fx.marble);
        k.flat(1.764 * d, 0.041, 0, 0.117, l, jade, Fx.marble);
        for (let j = -1; j <= 1; j += 2) {
          for (let i = 0; i < (axis ? 14 : 10); i++) {
            k.local(2.105 * d, 0.044, j * (2.991 + i * 0.948), PI * 0.25, () => {
              k.flat(0, 0, 0, 0.368, 0.368, i % 2 ? jade : rose, Fx.tile);
              k.flat(0, 0.004, 0, 0.163, 0.163, tile, Fx.tile);
            });
          }
        }
      }
    });
  }
  mosaic(k);
}
function borders(g: Grounds) {
  const plants = new TerracePlants(g.s);
  for (const d of [-1, 1]) {
    for (const f of [-1, 1]) {
      const x = 13.681 * d,
        z = 10.078 * f;
      plants.vine(g.x + x, 0.117, g.z + z + f * 0.084, f < 0 ? PI : 0, f === d ? 2 : 0, 0.822);
      g.planter(d * 17.104, f * 5.711, 1.491, 5.397, d === 1 ? jade : rose, true);
      g.seat(d * 15.742, f * 5.665, -d * PI * 0.5);
    }
    g.post(d * 17.147, -2.54, green, 0xffdbb1, 4.177);
    g.post(d * 17.147, 2.67, green, 0xffdbb1, 4.177);
    g.tree(d * 16.943, 10.776, 6.067, d > 0 ? 4 : 3);
  }
  g.tree(-17.164, -10.467, 6.464, 1);
  plants.finish();
  g.sitter(-15.783, -5.827, PI * 0.5);
  g.sitter(15.792, 5.721, -PI * 0.5);
  g.guest(6.683, 4.632, -1.386, 0.035);
  g.guest(-6.794, 6.496, 1.739, 0.032);
  g.guest(-6.393, 5.555, 1.857, 0.035);
  g.guest(10.916, -2.642, 0.516, 0.031, "camera");
  g.guest(-10.88, -2.553, -0.432, 0.028, "admire");
  g.guest(-4.179, 2.278, -0.916, 0.037, "camera");
  g.guest(4.037, -3.87, 2.324, 0.035, "admire");
}
export function petalPassage(s: Scenery) {
  const g = new Grounds(s, market.x, market.z);
  petalVault(g);
  g.draw(flagstone);
  const west = glassOrchid(g, -1),
    east = glassOrchid(g, 1);
  flowerStalls(g);
  borders(g);
  const bees = bumblebees(g);
  g.finish(697);
  return (t: number, p: Point) => {
    west(t, p);
    east(t, p);
    bees(t);
  };
}
