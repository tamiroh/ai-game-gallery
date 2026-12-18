import { Grounds } from "./grounds";
import { Fx, type Kit } from "./kit";
import { slipway, weld } from "./slipway";
import { tugboat, slingPositions, keelHeight } from "./tugboat";
import { raisedLetters } from "./raised-letters";
import { cream, type Scenery, iron } from "./scenery";
import { shipLift } from "./map";

const { PI, sin, cos } = Math;
const honey = 0xffaf1f,
  ochre = 0xcc660c,
  navy = 0x164561,
  red = 0xe6491e,
  black = 0x1b2941,
  steel = 0x8ca0ac,
  lamp = 0xffd187;
const half = 8.714;
function frame(g: Grounds) {
  g.draw((k) => {
    for (const d of [-1, 1]) {
      const x = d * half;
      k.box(x, 15.129, -0.722, 1.496, 1.586, 24.962, honey, Fx.panel);
      for (const y of [14.288, 15.974]) k.box(x, y, -0.722, 1.852, 0.213, 25.154, ochre, Fx.lacquer);
      for (const z of [-10.42, 9.585]) {
        k.box(x, 8.596, z, 1.539, 12.713, 1.709, honey);
        k.box(x, 3.266, z, 1.946, 1.176, 2.095, navy, Fx.panel);
        k.box(x, 2.366, z, 2.231, 0.716, 5.573, ochre);
        k.box(x, 2.493, z, 2.287, 0.459, 5.608, honey);
        k.box(x, 8.428, z, 1.586, 0.331, 1.788, cream);
        k.box(x, 2.674, z, 2.328, 0.143, 5.676, navy);
        for (const n of [-1, 1]) {
          const v = z + 1.381 * n;
          k.rod([x - 1.036, 1.146, v], [x + 1.036, 1.146, v], 1.106, black, Fx.rubber, 15);
          k.rod([x - 1.07, 1.147, v], [x + 1.07, 1.147, v], 0.667, honey, Fx.paint, 14);
          k.rod([x - 1.116, 1.146, v], [x + 1.116, 1.146, v], 0.322, steel, Fx.chrome, 11);
          k.box(x, 6.137, z + 0.829 * n, 0.518, 4.316, 0.179, cream, Fx.panel);
        }
        const f = z > 0 ? -1 : 1;
        k.rod([x, 10.385, z], [x, 14.872, z + f * 4.587], 0.384, ochre, Fx.paint, 5);
        k.rod([x, 10.541, z], [x, 14.471, z + f * 3.849], 0.352, honey, Fx.paint, 6);
        k.post(x, 16.043, z, 0.244, 0.161, black);
        k.post(x, 16.17, z, 0.184, 0.414, red, Fx.neon, 10, 0.161);
        k.box(d * 7.742, 11.91, z, 0.461, 0.702, 1.697, navy);
        k.box(d * 7.541, 11.788, z, 0.238, 0.476, 1.471, lamp, Fx.lamp);
        g.solid(x, z, 2.345, 5.626, 3.938);
        g.solid(x, z, 1.667, 1.763, 11.68, 3.823);
        g.lamp(6.411 * d, z, 12.426, lamp, 0.632);
      }
      k.rod([x, 10.742, -10.427], [3.88 * d, 15.233, -12.441], 0.409, honey, Fx.paint, 5);
      k.box(x, 14.995, -12.197, 2.016, 2.172, 2.188, navy, Fx.panel);
      k.box(x, 15.195, -0.191, 1.762, 2.026, 12.246, navy, Fx.panel);
      for (const z of slingPositions) hoist(k, z, d);
    }
    k.box(0, 15.036, -12.184, 17.577, 1.716, 1.763, honey, Fx.panel);
    k.box(0, 14.164, -12.212, 17.752, 0.361, 1.946, ochre);
    k.box(0, 15.948, -12.181, 17.637, 0.257, 1.921, cream);
  });
  for (const d of [-1, 1]) {
    g.detail(
      d * 9.623,
      -0.171,
      254,
      (k) => raisedLetters(k, "TRAVEL LIFT", 0, 15.173, 0, 0.901, cream, 1.127, Fx.lamp),
      (d * PI) / 2,
    );
    for (const z of [-10.42, 9.585]) {
      g.detail(d * half, z, 129, (k) => wheelDetails(k, d));
    }
  }
  g.detail(
    0,
    -13.124,
    259,
    (k) => {
      k.box(0, 15.092, 0.039, 11.827, 1.882, 0.232, navy, Fx.panel);
      raisedLetters(k, "HIBIKI 125", 0, 15.091, 0.191, 0.954, cream, 1.109, Fx.lamp);
    },
    PI,
  );
}
function hoist(k: Kit, z: number, d: number) {
  const x = 5.388 * d,
    y = keelHeight + 7.109;
  k.box(6.779 * d, 14.992, z, 3.344, 0.611, 1.663, honey, Fx.lacquer);
  k.box(6.874 * d, 15.351, z, 3.388, 0.162, 1.786, cream);
  k.rod([7.833 * d, 12.862, z], [5.821 * d, 14.938, z], 0.171, ochre, Fx.paint, 6);
  for (const h of [14.384, y + 0.624]) {
    k.rod([x - 0.593, h, z], [x + 0.593, h, z], 0.562, black, Fx.panel, 13);
    for (const n of [-1, 1]) {
      k.rod([x + 0.56 * n, h, z], [x + 0.681 * n, h, z], 0.584, red, Fx.lacquer, 12);
      k.rod([x + 0.677 * n, h, z], [x + 0.743 * n, h, z], 0.276, steel, Fx.chrome, 10);
    }
  }
  for (const n of [-1, 1]) {
    k.box(x, y + 0.216, z + 0.652 * n, 0.727, 0.818, 0.167, red, Fx.lacquer);
    for (let i = -1; i <= 1; i++)
      k.rod([x + i * 0.289, y + 0.624, z + 0.54 * n], [x + i * 0.289, 14.368, z + 0.54 * n], 0.051, iron, Fx.wire, 6);
  }
}
function wheelDetails(k: Kit, d: number) {
  for (const n of [-1, 1]) {
    const x = 1.161 * d;
    k.box(x, 2.441, 2.232 * n, 0.089, 0.283, 0.729, n < 0 ? lamp : red, Fx.lamp);
    for (let i = 0; i < 9; i++) {
      const t = (2 * PI * i) / 9;
      const y = 1.142 + 0.449 * cos(t),
        z = 1.381 * n + 0.449 * sin(t);
      k.rod([1.021 * d, y, z], [1.126 * d, y, z], 0.064, iron, Fx.chrome, 6);
    }
  }
  for (let i = -4; i <= 4; i++) k.box(d * 0.802, 5.359 + i * 0.297, 0, 0.088, 0.189, 1.516, black, Fx.paint, 0.095);
}
export function travelLift(s: Scenery) {
  const g = new Grounds(s, shipLift.x, shipLift.z);
  frame(g);
  g.draw(tugboat);
  slipway(g);
  g.finish(534);
  return weld(g);
}
