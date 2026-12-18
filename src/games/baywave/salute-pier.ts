import { Grounds } from "./grounds";
import { Fx, type Kit } from "./kit";
import { cream, type Scenery } from "./scenery";
import { fireboat, TAU } from "./map";
import { telescope } from "./plane-spotting";
import { raisedLetters } from "./raised-letters";
import { lifering } from "./portside";
import { lifesaver } from "./beacon-quay";

const { PI, sin, cos } = Math;
const red = 0xd6261a,
  ink = 0x17364b,
  white = 0xfffcde,
  gold = 0xffac33,
  steel = 0x6a8696,
  aqua = 0x5eeae6,
  bulb = 0xffd085;
function entrance(k: Kit) {
  k.box(0, 6.086, 0, 10.947, 1.474, 0.499, red, Fx.lacquer);
  for (const y of [5.332, 6.843]) {
    k.box(0, y, 0, 11.211, 0.142, 0.709, white, Fx.lacquer);
    k.box(0, y + (y > 6 ? 0.119 : -0.119), 0, 11.309, 0.101, 0.777, gold, Fx.chrome);
  }
  for (const d of [-1, 1]) {
    const x = d * 4.671;
    k.post(x, 0.011, 0, 0.737, 0.524, ink, Fx.chrome, 14, 0.657);
    k.post(x, 0.511, 0, 0.574, 6.642, red, Fx.lacquer, 13, 0.36);
    for (let j = 0; j < 3; j++) {
      k.post(x, 0.947 + j * 1.579, 0, 0.584 - j * 0.042, 0.474, white, Fx.paint, 13, 0.576 - j * 0.042);
      k.post(x, 1.382 + j * 1.579, 0, 0.592 - j * 0.042, 0.077, gold, Fx.chrome, 14);
    }
    k.post(x, 6.928, 0, 0.453, 0.447, ink, Fx.chrome, 11, 0.277);
    k.oval(x, 7.534, 0, 0.576, 0.694, 0.576, bulb, Fx.lamp, 10, 6);
    k.rod([x, 3.791, 0], [x - d * 1.674, 5.358, 0], 0.162, ink, Fx.chrome, 7);
    k.local(0, 6.079, d * 0.236, d === 1 ? 0 : PI, () => {
      k.box(0, 0, 0.055, 8.226, 1.229, 0.221, ink, Fx.panel);
      k.box(0, -0.664, 0.055, 7.777, 0.064, 0.236, bulb, Fx.lamp);
      raisedLetters(k, d > 0 ? "HIBIKI BAY" : "RESCUE PIER", 0, 0, 0.199, 0.644, cream, 1.069, Fx.lamp);
      for (const j of [-1, 1]) lifering(k, 4.699 * j, 0, 0.276, 0.473);
    });
    k.local(0, 7.561, 0.336 * d, d === 1 ? 0 : PI, () => {
      k.rod([0, 0, -0.324], [0, 0, 0.068], 0.864, gold, Fx.chrome, 24);
      k.rod([0, 0, 0.068], [0, 0, 0.126], 0.779, ink, Fx.lacquer, 24);
      k.ring(0, 0.475, 0.169, 0.119, 0.039, gold, Fx.lamp, 12);
      k.box(0, -0.099, 0.172, 0.111, 0.942, 0.097, gold, Fx.lamp);
      k.box(0, 0.244, 0.172, 0.783, 0.096, 0.099, gold, Fx.lamp);
      for (const n of [-1, 1]) {
        k.rod([0, -0.519, 0.179], [0.471 * n, -0.301, 0.179], 0.057, gold, Fx.lamp, 7);
        k.rod([0.439 * n, -0.317, 0.179], [0.599 * n, -0.097, 0.179], 0.126, gold, Fx.lamp, 7, 0.019);
      }
    });
  }
  for (let j = -6; j <= 6; j++) k.oval(0.519 * j, 5.157, 0, 0.187, 0.184, 0.182, bulb, Fx.lamp, 7, 5);
}
function light(k: Kit, c: number) {
  k.post(0, 0, 0, 0.411, 0.323, ink, Fx.panel, 9, 0.34);
  k.post(0, 0.29, 0, 0.32, 1.131, red, Fx.lacquer, 10, 0.21);
  k.post(0, 1.3, 0, 0.19, 2.667, white, Fx.lacquer, 9, 0.119);
  for (const y of [1.268, 1.449, 3.377, 3.499]) k.post(0, y, 0, y < 3 ? 0.241 : 0.179, 0.099, gold, Fx.chrome, 9);
  k.post(0, 3.644, 0, 0.181, 0.281, ink, Fx.chrome, 11, 0.441);
  k.post(0, 3.917, 0, 0.362, 0.682, c, Fx.lamp, 11, 0.289);
  for (let i = 0; i < 6; i++) {
    const a = (i * TAU) / 6;
    k.rod([0.373 * sin(a), 3.91, 0.373 * cos(a)], [0.298 * sin(a), 4.612, 0.298 * cos(a)], 0.032, steel, Fx.chrome, 5);
  }
  k.post(0, 4.573, 0, 0.438, 0.264, red, Fx.lacquer, 10, 0.086);
  k.oval(0, 4.869, 0, 0.176, 0.211, 0.176, gold, Fx.chrome, 7, 5);
}
function boatPanel(k: Kit) {
  k.box(0, 1.936, 0, 5.821, 1.641, 0.31, ink, Fx.panel);
  for (const d of [-1, 1]) {
    k.post(2.619 * d, 0, 0, 0.129, 2.861, red, Fx.lacquer, 9);
    k.oval(2.619 * d, 2.961, 0, 0.274, 0.324, 0.275, bulb, Fx.lamp, 9, 6);
    k.local(0, 1.936, d * 0.159, d === 1 ? 0 : PI, () => {
      k.front(0, 0, 0.012, 5.535, 1.39, cream);
      k.box(0, 0.177, 0.044, 4.985, 0.66, 0.061, red, Fx.lacquer);
      raisedLetters(k, "AKEBONO", 0, 0.186, 0.101, 0.373, white, 1.494, Fx.lamp);
      raisedLetters(k, "FIREBOAT   5", 0, -0.433, 0.042, 0.236, ink, 1.414);
    });
    k.box(0, 1.938 + d * 0.788, 0, 5.927, 0.102, 0.466, gold, Fx.chrome);
  }
}
export function salutePier(s: Scenery) {
  const g = new Grounds(s, fireboat.x, 1400);
  const lamp = (x: number, z: number, c: number) => {
    g.draw((k) => k.local(x, 0, z, 0, () => light(k, c)));
    g.solid(x, z, 0.77, 0.77, 4.916);
    g.lamp(x, z, 12.635, c, 0.847);
  };
  g.draw((k) => k.local(0, 0, 2.164, 0, () => entrance(k)));
  g.solid(0, 2.164, 11.212, 0.786, 2.388, 5.11);
  for (const d of [-1, 1]) {
    g.solid(d * 4.671, 2.164, 1.387, 1.397, 7.933);
    g.lamp(d * 3.618, 2.164, 11.247, bulb, 0.723);
    for (const z of [10.137, 20.661, 31.717]) lamp(5.041 * d, z, z < 20 ? bulb : aqua);
    const a = (-d * PI) / 2;
    for (const z of [6.061, 15.244, 25.967]) {
      g.seat(4.866 * d, z, a);
      if (z === 6.061 || (z === 25.967 && d > 0)) g.sitter(4.866 * d, z, a);
      g.detail(5.662 * d, z + 2.026, 111, (k) => lifesaver(k, 0, 1.093, 0, a));
      g.solid(5.607 * d, z + 2.026, 0.316, 0.939, 1.671);
    }
    for (const z of [35.133, 48.615]) {
      lamp(d * 34.741, z, bulb);
      lamp(d * 19.353, z, bulb);
    }
    g.seat(26.242 * d, 35.193);
    g.seat(12.738 * d, 35.193);
    g.sitter((d === 1 ? 26.242 : 12.738) * d, 35.193);
    g.seat(34.929 * d, 39.734, a);
    g.detail(32.118 * d, 48.677, 94, (k) => telescope(k, d), -0.174 * d);
    g.solid(32.118 * d, 48.677, 0.826, 0.816, 1.961);
    g.guest(23.846 * d, 47.642, PI + d * 0.255, 0.021, "camera");
    g.guest(31.914 * d, 37.634, PI + d * 0.357, 0.021, "admire");
    g.draw((k) => {
      for (let i = 0; i < 15; i++) {
        k.flat(d * 2.78, 0.074, 0.163 + 2.164 * i, 0.066, 2.174, cream);
        k.flat(d * 2.964, 0.075, 0.163 + 2.164 * i, 0.111, 1.611, red);
      }
      k.flat(d * 20.956, 0.078, 44.739, 27.424, 0.111, cream);
      k.flat(d * 20.956, 0.079, 39.047, 27.424, 0.111, cream);
    });
  }
  for (const x of fireboat.bridges) {
    for (const n of [-1, 1]) {
      const u = x + n * 3.163;
      lamp(u, 46.592, bulb);
      g.draw((k) => {
        k.flat(x + n * 2.552, 0.047, 47.407, 0.243, 5.288, gold);
        k.flat(x + n * 2.787, 0.046, 47.407, 0.093, 5.288, red);
      });
    }
    g.guest(x + (x > 0 ? -4.82 : 4.981), 46.577, x > 0 ? -2.766 : 2.639, 0.023, "stand");
  }
  g.draw((k) => k.local(-7.959, 0, 48.526, 0, () => boatPanel(k)));
  g.lamp(-7.959, 47.249, 9.613, bulb, 0.441);
  g.solid(-7.959, 48.526, 5.86, 0.426, 3.136);
  g.guest(-3.682, 48.134, -2.853, 0.019, "admire");
  g.guest(4.689, 47.141, 2.914, 0.019, "camera");
  g.finish(353);
}
