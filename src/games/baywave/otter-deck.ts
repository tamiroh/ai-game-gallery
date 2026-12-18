import { Grounds } from "./grounds";
import { Fx, type Kit } from "./kit";
import { otterPoint } from "./otter-point";
import { otterArch, tideColors } from "./otter-arch";
import { telescope } from "./plane-spotting";
import { lifering } from "./portside";
import type { Scenery } from "./scenery";
import { wildflowers } from "./landscape";

const { PI, cos, sin } = Math;
const { sea, ink, ivory, topaz, fire } = tideColors;

function print(k: Kit, x: number, z: number, c: number) {
  k.post(x, 0.087, z, 0.099, 0.005, c, Fx.paint, 11);
  for (let j = -2; j <= 2; j++) {
    const a = j * 0.554;
    k.post(x + 0.166 * sin(a), 0.088, z + 0.169 * cos(a), 0.043, 0.005, c, Fx.paint, 8);
  }
}
function scopes(g: Grounds) {
  for (const j of [-1, 0, 1]) {
    const x = 3.714 * j,
      z = -1.04;
    g.detail(x, z, 126, (k) => {
      k.post(0, 0.067, -0.192, 0.91, 0.008, ivory, Fx.porcelain, 32);
      k.post(0, 0.075, -0.192, 0.845, 0.007, j === 0 ? fire : sea, Fx.rubber, 32);
      k.local(0, 0.011, 0, 0.143 * j, () => telescope(k, 1, j === 0 ? 0.742 : 0.586));
      for (const d of [-1, 1]) {
        print(k, 0.18 * d, -0.8, ivory);
        k.post(0.571 * d, 0.084, -0.244, 0.103, 0.008, topaz, Fx.lamp, 9);
      }
    });
    g.solid(x, z, 0.624, 0.571, 1.791);
    g.lamp(x, z + 0.994, 9.76, 0x7bf8ff, 0.74);
  }
  for (const d of [-1, 1]) {
    g.detail(d * 6.614, -0.349, 98, (k) => lifering(k, 0, 0.711, 0, 0.351));
    g.post(d * 8.125, -1.678, sea, 0xffdc86, 3.551);
    g.seat(d * 7.527, -3.484, 0);
    if (d < 0) g.sitter(d * 7.225, -3.484);
    g.planter(d * 7.462, -12.49, 2.441, 2.558, sea, true);
    g.post(d * 5.451, -19.631, sea, 0xffcb74, 3.711);
    for (let j = 0; j < 3; j++)
      wildflowers(g.s, g.x + d * (4.311 + 1.554 * j), g.z - 15.828 - 0.562 * j, 1.171, 80751 + j + 713 * d, 1.814);
  }
  g.guest(4.818, -1.943, 2.682, 0.079, "camera");
  g.guest(-5.176, -1.141, 3.453, 0.071, "admire");
}

export function otterDeck(s: Scenery) {
  const g = new Grounds(s, otterPoint.x, otterPoint.z);
  g.draw((k) => {
    k.flat(0, 0.066, -6.982, 18.247, 13.784, 0xbd754a, Fx.deck);
    k.flat(21.424, 0.053, -1.288, 25.72, 2.241, 0xad8a73, Fx.deck);
    for (const d of [-1, 1]) {
      k.flat(d * 8.812, 0.074, -6.962, 0.268, 13.657, topaz, Fx.marking);
      k.flat(0, 0.073, -7.014 + d * 6.455, 17.721, 0.173, ivory, Fx.marking);
      k.flat(d * 8.602, 0.076, -6.964, 0.059, 13.652, sea, Fx.marking);
    }
    k.flat(0, 0.079, -3.071, 13.022, 0.231, sea, Fx.rubber);
    for (let j = -6; j <= 6; j++) {
      const x = j * 1.019;
      k.flat(x, 0.081, -3.073, 0.223, 0.195, ivory);
      for (const d of [-1, 1]) k.post(x, 0.074, -6.321 + d * 1.341, 0.092, 0.006, 0xffe59b, Fx.lamp, 8);
    }
    for (const d of [-1, 1])
      for (let j = 0; j < 10; j++) {
        const x = d * (1.042 + 0.229 * sin(0.947 * j) + 0.138 * cos(j * PI));
        print(k, x, -13.511 + j * 0.991, j % 2 ? ivory : ink);
      }
  });
  otterArch(g);
  scopes(g);
  g.finish(566);
}
