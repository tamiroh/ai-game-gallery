import type { Grounds } from "./grounds";
import { Fx, type Kit, type V } from "./kit";
import { fireboat } from "./map";
import { raisedLetters } from "./raised-letters";
import { cream, iron } from "./scenery";

const { PI, ceil, hypot } = Math;
const red = 0xd41f18,
  copper = 0x863628,
  yellow = 0xffb729,
  ivory = 0xfff9e6,
  black = 0x242739,
  plum = 0x672032,
  sea = 0x24686c,
  steel = 0x839398;
const outline = [
  [-23.154, 6.453],
  [-22.405, 7.112],
  [17.116, 7.112],
  [20.153, 6.151],
  [23.245, 4.195],
  [25.275, 2.172],
  [26.194, 0],
  [25.275, -2.172],
  [23.245, -4.195],
  [20.153, -6.151],
  [17.116, -7.112],
  [16, -7.112],
  [10, -7.112],
  [-11, -7.112],
  [-17, -7.112],
  [-22.405, -7.112],
  [-23.154, -6.453],
];
function plate(k: Kit) {
  for (let i = 0; i < outline.length; i++) {
    const [x, z] = outline[i],
      [u, v] = outline[(i + 1) % outline.length];
    const at = (t: number, y: number, scale = 1): V => {
      const a = y > -0.61 ? 1 : y > -1.486 ? 0.993 : y >= -1.942 ? 0.968 : 0.9;
      return [(x + (u - x) * t) * a * scale, y, (z + (v - z) * t) * a * scale];
    };
    k.tri([0, 0.032, 0], at(0, 0.032), at(1, 0.032), sea, Fx.panel);
    const strip = (y: number, h: number, c: number, fx = Fx.lacquer, r = 1, s = 1) =>
      k.quad(at(0, y, r), at(0, h, s), at(1, h, s), at(1, y, r), c, fx);
    strip(0.034, -0.149, ivory);
    strip(-0.149, -0.671, red);
    strip(-0.671, -0.769, ivory);
    strip(-0.769, -1.431, red);
    strip(-1.431, -1.662, iron, Fx.rubber);
    strip(-1.662, -1.942, copper);
    strip(-1.942, -3.286, plum);
    if (z < 0 && v === z && (x === 16 || x === -11)) continue;
    const cap = at(0, 0.056);
    k.rod(cap, at(1, 0.056), 0.136, red, Fx.lacquer, 7);
    k.rod(at(0, 1.084), at(1, 1.084), 0.077, cream, Fx.lacquer, 8);
    for (const b of [0.466, 0.768]) k.rod(at(0, b), at(1, b), 0.029, steel, Fx.chrome, 5);
    const n = ceil(hypot(x - u, z - v) / 2.93);
    for (let j = 0; j <= n; j++) {
      k.rod(at(j / n, 0.054), at(j / n, 1.089), 0.066, red, Fx.lacquer, 8);
      k.rod(at(j / n, 0.133), at(j / n, 0.296), 0.096, steel, Fx.chrome, 7);
    }
  }
}
function fender(k: Kit, x: number, z: number, side: number) {
  k.local(x, -0.671, z, side > 0 ? 0 : PI, () => {
    for (const d of [-1, 1]) {
      k.rod([0.149 * d, 0.988, -0.39], [0.386 * d, 0.507, 0.033], 0.059, 0xad8147, Fx.wicker, 6);
      k.ring(0, 0, d * 0.118, 0.656, 0.198, black, Fx.rubber, 18);
      k.ring(0, 0, d * 0.261, 0.644, 0.081, iron, Fx.rubber, 18);
    }
    k.rod([0.163, 0.996, -0.37], [-0.163, 0.996, -0.37], 0.069, yellow, Fx.lacquer, 8);
  });
}
function details(k: Kit) {
  for (const n of [-1, 1]) {
    for (const x of [-21.557, -8.913, 8.061, 16.946]) fender(k, x, 7.437 * n, n);
    k.local(0.462, -0.987, 7.065 * n, n > 0 ? 0 : PI, () => {
      raisedLetters(k, "AKEBONO   5", 0, -0.069, 0.059, 0.521, ivory, 1.299, Fx.lamp);
      for (const d of [-1, 1]) {
        k.box(5.699 * d, -0.054, 0, 2.937, 0.059, 0.085, yellow, Fx.chrome);
        for (const h of [-0.154, 0.154]) k.box(5.646 * d, -0.049 + h, 0, 2.396, 0.033, 0.079, cream, Fx.lacquer);
      }
    });
    for (const q of [-18.581, -4.457, 4.418, 18.713]) {
      const z = (q > 18 ? 5.924 : 6.481) * n;
      k.box(q, 0.151, z, 1.743, 0.179, 0.571, red, Fx.lacquer);
      for (const d of [-1, 1]) {
        k.post(q + 0.446 * d, 0.182, z, 0.185, 0.467, iron, Fx.chrome, 9);
        k.post(q + 0.446 * d, 0.622, z, 0.239, 0.121, black, Fx.lacquer, 9);
        k.post(q + 0.446 * d, 0.713, z, 0.149, 0.062, yellow, Fx.lacquer, 10);
      }
    }
  }
  k.local(-23.087, -0.994, 0, -PI / 2, () => {
    k.box(0, -0.011, -0.123, 5.938, 0.784, 0.174, red, Fx.lacquer);
    raisedLetters(k, "HIBIKI", 0, 0, 0.017, 0.559, ivory, 1.216, Fx.lamp);
  });
}
function gangway(k: Kit, x: number) {
  k.local(x, 0, -9, 0, () => {
    k.box(0, -0.119, 0, 5.997, 0.323, 4.041, steel, Fx.panel);
    for (let j = -5; j <= 5; j++) {
      k.flat(0, 0.054, j * 0.363, 5.689, 0.093, 0x516876, Fx.chrome);
    }
    for (const d of [-1, 1]) {
      k.flat(2.557 * d, 0.052, 0, 0.224, 3.976, yellow);
      for (const n of [-1, 0, 1]) k.post(2.997 * d, 0, 1.963 * n, 0.083, 1.168, red, Fx.lacquer, 8);
      for (const h of [0.391, 0.783, 1.162])
        k.rod([2.997 * d, h, -2.041], [2.997 * d, h, 2.041], h > 1 ? 0.066 : 0.034, cream, Fx.chrome, 6);
    }
    for (const n of [-1, 1]) {
      k.box(0, 0.062, n * 1.916, 5.797, 0.068, 0.231, yellow, Fx.chrome);
      for (let i = -7; i <= 7; i++) k.box(0.37 * i, 0.071, n * 1.917, 0.197, 0.061, 0.244, iron, Fx.panel, 0, 0.18);
    }
  });
}
export function fireboatHull(g: Grounds) {
  g.draw((k) => {
    plate(k);
    for (const x of fireboat.bridges) gangway(k, x);
    for (const d of [-1, 1]) {
      for (const h of [-1, 1]) k.flat(-1.314, 0.041, d * 4.162 + h * 1.484, 37.215, 0.124, yellow);
      for (let j = -4; j <= 4; j++) {
        const u = j * 4.033;
        k.flat(u, 0.042, d * 4.153, 0.863, 0.061, cream);
      }
      k.flat(0, 0.047, 6.795 * d, 34.819, 0.198, iron, Fx.drain);
    }
  });
  g.detail(0, 0, 237, details);
  for (const x of fireboat.bridges) g.lamp(x, -9, 9.726, 0xffce76, 0.717);
}
