import { parasol, chairs } from "./beach";
import { boardRail } from "./surfboards";
import { Fx, type V } from "./kit";
import { type Grounds } from "./grounds";
import { inside, dice } from "./map";
import { raisedLetters } from "./raised-letters";
import { bordersRoute, wildflowers, type Track } from "./landscape";
import { deckColors, windmark } from "./wind-house";

const { teal, coral, ink, white, lagoon, lemon, honey } = deckColors;
const { PI } = Math;
function racks(g: Grounds) {
  const x = 3458.094,
    z = -227.832;
  g.draw((k) => {
    k.flat(x + 1.311, 0.032, z, 6.107, 11.312, 0xc4783f, Fx.deck);
    k.flat(x, 0.04, z, 2.241, 7.519, lagoon, Fx.rubber);
    for (const d of [-1, 1]) {
      k.flat(x + 1.311, 0.039, z + d * 5.364, 6.061, 0.156, teal, Fx.porcelain);
      k.flat(x + 1.311, 0.046, z + d * 5.548, 6.061, 0.059, lemon, Fx.lamp);
      k.post(x, 0.031, z + d * 3.499, 0.084, 3.817, teal, Fx.lacquer);
      k.oval(x, 3.864, z + d * 3.499, 0.259, 0.256, 0.256, lemon, Fx.lamp);
    }
    k.box(x, 3.407, z, 0.236, 0.683, 7.454, ink, Fx.panel);
    k.box(x, 3.768, z, 0.388, 0.087, 7.593, coral, Fx.lacquer);
  });
  g.detail(x, z, 163, (k) => {
    k.local(0, 0.039, 0, PI * 0.5, () => boardRail(k, 6, 2));
    for (const d of [-1, 1])
      k.local(0, 3.37, 0, d * 0.5 * PI, () => {
        raisedLetters(k, "BOARD HIRE", 0, 0.044, 0.149, 0.419, white, 1.211, Fx.lamp);
        for (const side of [-1, 1]) windmark(k, side * 2.772, 0, 0.154, 0.482);
      });
  });
  g.solid(x, z, 0.766, 6.32, 3.798);
  for (const d of [-1, 1]) {
    g.solid(x, z + d * 3.493, 0.223, 0.23, 3.741);
    g.lamp(x, z + d * 2.46, 9.448, 0xffce78, 0.541);
  }
  g.guest(x + 1.859, z - 0.438, 1.463, 0.04);
  g.guest(x + 2.021, z + 0.579, 1.839, 0.04);
}
function loungers(g: Grounds, x: number, z: number, c: number) {
  g.draw((k) =>
    k.local(x, 0.031, z, PI * 0.5, () => {
      k.flat(0, 0, 0, 4.548, 3.597, honey, Fx.deck);
      for (const d of [-1, 1]) k.flat(2.143 * d, 0.005, 0, 0.081, 3.577, c, Fx.paint);
      parasol(k, c, 2.89, 2.016);
      k.post(0, 0.013, 0, 0.279, 0.541, ink, Fx.lacquer, 10, 0.102);
      k.post(0, 0.517, 0, 0.449, 0.098, white, Fx.porcelain, 16);
      k.post(0, 0.551, 0, 0.462, 0.029, lemon, Fx.lamp, 16);
      k.oval(0, 2.36, 0, 0.304, 0.288, 0.308, lemon, Fx.lamp, 9, 6);
    }),
  );
  g.solid(x, z, 2.303, 3.27, 1.144);
  g.solid(x, z, 3.614, 3.677, 0.886, 2.287);
  g.detail(
    x,
    z,
    121,
    (k) => {
      k.local(0, 0.03, 0, 0, () => chairs(k, c));
      for (const d of [-1, 1]) {
        const u = d * 0.209;
        k.post(u, 0.645, 0, 0.088, 0.211, d < 0 ? teal : coral, Fx.lacquer, 12, 0.11);
        k.post(u, 0.841, 0, 0.11, 0.029, white, Fx.paint, 12);
        k.rod([u, 0.852, 0], [u - 0.028, 0.977, 0], 0.012, ink, Fx.paint, 6);
      }
    },
    PI * 0.5,
  );
  g.lamp(x, z, 7.077, 0xffc688, 0.456);
}
function entrance(g: Grounds) {
  const x = 3399.623,
    z = -206.923;
  g.draw((k) =>
    k.local(x, 0, z, -0.521, () => {
      for (const d of [-1, 1]) {
        k.post(d * 1.779, 0.016, 0, 0.087, 3.021, teal, Fx.lacquer);
        k.oval(d * 1.779, 3.132, 0, 0.254, 0.259, 0.252, lemon, Fx.lamp, 8, 5);
        k.box(0, 2.018 + d * 0.747, 0, 4.16, 0.094, 0.223, coral, Fx.lacquer);
      }
      k.box(0, 2.022, 0, 4.141, 1.397, 0.182, ink, Fx.panel);
    }),
  );
  g.detail(
    x,
    z,
    146,
    (k) => {
      for (const d of [-1, 1])
        k.local(0, 2.07, 0, d > 0 ? 0 : PI, () => {
          raisedLetters(k, "WINDWARD", 0, 0.209, 0.12, 0.403, white, 1.131, Fx.lamp);
          raisedLetters(k, "FOIL CLUB", 0, -0.338, 0.12, 0.242, lemon, 1.08, Fx.lamp);
          for (let i = 0; i < 3; i++) {
            const p = (u: number, v: number): V => [(1.043 + i * 0.197 + u) * d, -0.335 + v, 0.123];
            for (const sign of [-1, 1]) k.rod(p(-0.054, 0.133 * sign), p(0.05, 0), 0.035, coral, Fx.lamp, 6);
          }
        });
    },
    -0.521,
  );
  g.solid(x, z, 3.678, 2.135, 2.814);
  g.lamp(x, z, 9.744, 0xffbc71, 0.633);
}
function grove(g: Grounds, paths: Track[]) {
  const { s } = g,
    r = dice(895723);
  const near = (x: number, z: number, gap: number) =>
    x > 3460.217 ||
    z > 35.411 ||
    paths.some((track) => bordersRoute(track, x, z, gap)) ||
    s.city.nearby(x, z).some((o) => o.bottom < 2.7 && inside({ x, z }, o, gap));
  for (const track of paths) {
    const { sample } = track;
    const n = Math.floor(sample.distance / 21.38);
    for (let i = 0; i < n; i++) {
      const t = (i + 0.522) / n;
      for (const d of [1, -1]) {
        const offset = (track.width * 0.5 + 2.472) * d * (i % 2 === 0 ? 1 : -1);
        const { x, z } = sample(t, offset);
        if (near(x, z, 1.113)) continue;
        if ((x < 3421 && Math.abs(z + 226) < 43) || (x > 3430 && z > -237 && z < -181)) break;
        g.post(x, z, teal, 0xffcd83, 3.328 + 0.736 * r());
        break;
      }
    }
    const count = Math.floor(sample.distance / 13.137);
    for (let i = 0; i < count; i++) {
      const t = (i + 0.187 + 0.63 * r()) / count;
      const radius = 0.721 + r() * 0.83;
      const { x, z } = sample(t, (track.width * 0.5 + radius + 0.861 + r() * 1.171) * (r() < 0.5 ? 1 : -1));
      if (near(x, z, radius * 0.923)) continue;
      if (x > 3433 && z > -234 && z < -184) continue;
      wildflowers(s, x, z, radius, Math.floor(r() * 15893), 0.927);
    }
    s.flush(287);
  }
}
export function windGarden(g: Grounds, paths: Track[]) {
  racks(g);
  entrance(g);
  for (const [x, z, c] of [
    [3459.737, -180.927, coral],
    [3459.697, -174.995, teal],
    [3434.697, -228.124, lemon],
    [3434.77, -234.063, teal],
  ])
    loungers(g, x, z, c);
  for (const [i, [x, z, a]] of [
    [3411.27, -196, PI + 0.204],
    [3420.128, -203.662, -0.272],
    [3430.8, -193.26, PI - 0.12],
    [3444.534, -194.56, PI * 0.5],
    [3457.71, -197.952, PI * 0.5],
    [3459.442, -233.954, PI * 0.5],
    [3449.73, -78.131, PI * 0.5],
    [3439.139, -335.929, 0],
    [3451.328, -336.136, 0],
    [3423.621, 21.618, PI * 0.5],
    [3429.414, -176.41, PI * 0.5],
    [3407.171, -8.23, PI],
    [3452.7, -23.752, 0],
  ].entries()) {
    g.seat(x, z, a);
    if (i % 3) g.sitter(x, z, a);
  }
  for (const [x, z] of [
    [3399.473, -198.118],
    [3409.174, -205.532],
    [3418.516, -192.79],
    [3432.922, -194.378],
    [3431.716, -207.441],
    [3444.494, -192.577],
    [3458.014, -199.425],
    [3441.117, -222.677],
    [3459.591, -235.451],
    [3441.741, -335.761],
    [3454.43, -23.813],
  ])
    g.post(x, z, teal, 0xffc778, 3.976);
  g.guest(3459.923, -185.478, -0.646, 0.021, "camera");
  g.guest(3458.631, -185.256, -0.699, 0.021, "admire");
  g.guest(3434.113, -215.977, -1.836, 0.016, "stand");
  for (const [x, z, r] of [
    [3435.26, -203.93, 1.323],
    [3422.72, -192.176, 1.881],
    [3412.644, -206.008, 1.362],
    [3398.311, -207.894, 1.214],
    [3435.006, -207.793, 0.881],
    [3459.057, -194.183, 1.833],
    [3444.785, -187.392, 1.289],
    [3441.114, -229.88, 1.426],
    [3447.024, -336.25, 1.763],
    [3453.394, -161.838, 1.811],
    [3454.643, -126.521, 1.197],
    [3459.873, -220.366, 1.059],
  ])
    wildflowers(g.s, x, z, r, Math.floor(58512 + x * 103.96 - z * 447), 1.614);
  g.s.flush(538);
  grove(g, paths);
}
