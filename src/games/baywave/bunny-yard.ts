import { Grounds } from "./grounds";
import { Fx, type Kit, type V } from "./kit";
import { TAU, dice, bunnyLane } from "./map";
import { type Scenery, cream } from "./scenery";
import { person } from "./citizens";
import { slide } from "./rocket-yard";

const { sin, cos, PI } = Math;
const red = 0xef4347,
  sun = 0xffc745,
  blue = 0x3376b7,
  green = 0x16937f,
  ink = 0x303142;
const colors = [red, sun, green, 0x7ec8fe, blue, 0xff847e];
function castle(k: Kit) {
  const sand = 0xe9b368,
    dark = 0x9c6737;
  k.post(0, 0, 0, 1.552, 0.184, sand, Fx.sand, 27, 1.4);
  k.post(0, 0.069, 0, 0.543, 1.133, sand, Fx.sand, 20, 0.463);
  k.post(0, 1.133, 0, 0.519, 0.103, sand, Fx.sand, 18);
  for (const d of [-1, 1]) {
    k.box(d * 0.894, 0.226, 0, 0.324, 0.463, 1.831, sand, Fx.sand);
    k.box(0, 0.241, d * 0.871, 1.827, 0.443, 0.316, sand, Fx.sand);
    for (const q of [-1, 1]) {
      const x = d * 0.906,
        z = q * 0.863;
      k.post(x, 0.105, z, 0.324, 0.631, sand, Fx.sand, 12, 0.228);
      k.post(x, 0.683, z, 0.248, 0.118, sand, Fx.sand, 12);
      k.post(x, 0.768, z, 0.294, 0.39, sand, Fx.sand, 13, 0.033);
      k.oval(x, 0.527, z + q * 0.261, 0.099, 0.171, 0.031, dark, Fx.sand, 7, 4);
    }
    k.oval(0, 0.206, d * 1.039, 0.428, 0.419, 0.127, dark, Fx.sand, 9, 6);
    k.oval(d * 0.041, 0.857, d * 0.476, 0.199, 0.287, 0.048, dark, Fx.sand, 8, 5);
  }
  for (let j = 0; j < 11; j++) {
    const a = (j * TAU) / 11;
    k.box(0.451 * cos(a), 1.282, 0.451 * sin(a), 0.141, 0.156, 0.151, sand, Fx.sand, 0, -a);
  }
  k.post(0, 1.1, 0, 0.023, 0.961, ink, Fx.paint, 7);
  k.oval(0, 2.089, 0, 0.084, 0.084, 0.084, sun, Fx.lamp, 8, 5);
  k.tri([0, 2.047, 0], [0, 1.676, 0], [0.562, 1.828, 0], red, Fx.flag);
  k.tri([0, 2.047, 0], [0.562, 1.828, 0], [0, 1.676, 0], red, Fx.flag);
}
function toys(k: Kit) {
  for (const d of [-1, 1]) {
    k.local(1.868 * d, 0, d * 0.467, 0.427 * d, () => {
      k.post(0, 0, 0, 0.169, 0.369, d > 0 ? green : red, Fx.lacquer, 14, 0.239);
      k.post(0, 0.364, 0, 0.244, 0.041, sun, Fx.lacquer, 14);
      k.post(0, 0.377, 0, 0.211, 0.031, ink, Fx.paint, 14);
      k.ring(0, 0.23, 0, 0.279, 0.028, sun, Fx.lacquer, 18);
      k.rod([0, 0.407, 0], [0.147, 0.811, 0], 0.029, red, Fx.lacquer, 8);
      k.ring(0.163, 0.854, 0, 0.068, 0.018, sun, Fx.lacquer, 12);
    });
  }
  const r = dice(42608);
  for (let i = 0; i < 32; i++) {
    const a = TAU * r(),
      d = 1.63 + r() * 1.12;
    k.oval(
      d * cos(a),
      0.011,
      d * sin(a),
      0.076 + r() * 0.12,
      0.079,
      0.094 + r() * 0.151,
      0xdeae6e,
      Fx.sand,
      7,
      4,
      0,
      r() * TAU,
    );
  }
}
function sandbox(s: Scenery) {
  const g = new Grounds(s, -429.574, 345.158, 28);
  g.draw((k) => {
    k.post(0, 0.012, 0, 4.491, 0.053, 0xc88865, Fx.rubber, 32);
    k.post(0, 0.064, 0, 3.303, 0.088, 0xf2c789, Fx.sand, 32);
    for (let j = 0; j < 24; j++) {
      const a = (j * TAU) / 24;
      k.box(3.354 * sin(a), 0.166, 3.354 * cos(a), 0.859, 0.277, 0.412, colors[j % 6], Fx.woodgrain, 0, a);
    }
  });
  for (let j = 0; j < 12; j++) {
    const a = (j * TAU) / 12;
    g.solid(3.26 * sin(a), 3.26 * cos(a), 1.517, 1.507, 0.421);
  }
  g.solid(0, 0, 4.496, 4.497, 0.504);
  g.detail(0, 0, 124, (k) =>
    k.local(0, 0.14, 0, 0, () => {
      castle(k);
      toys(k);
    }),
  );
  g.detail(0, 0, 63, (k) => {
    k.local(1.669, -0.072, -1.561, PI * 0.735, () => k.scale(0.673, () => person(k, 1679, "picnic")));
    k.local(-0.799, -0.081, 2.341, -0.188, () => k.scale(0.651, () => person(k, 7865, "picnic")));
  });
}
function treeHouse(s: Scenery) {
  const g = new Grounds(s, -419.221, 342.526, 28);
  g.draw((k) => {
    k.flat(0.852, 0.054, 2.446, 6.474, 10.267, 0xd27661, Fx.rubber);
    k.post(0.09, 0.057, 0, 2.146, 0.011, green, Fx.rubber, 18);
    k.box(0, 2.084, 0, 2.393, 0.253, 2.032, green, Fx.woodgrain);
    slide(k);
    for (const d of [-1, 1]) {
      for (const q of [-1, 1]) {
        k.post(d * 0.918, 0, q * 0.846, 0.113, 3.956, q < 0 ? red : blue, Fx.lacquer, 9);
        g.solid(d * 0.918, q * 0.846, 0.242, 0.242, 3.959);
      }
      k.box(d * 0.938, 2.994, 0, 0.124, 0.143, 1.762, sun, Fx.lacquer);
      for (let j = -3; j <= 3; j++) k.post(d * 0.931, 2.146, j * 0.236, 0.036, 0.828, green, Fx.lacquer, 7);
      k.rod([d * 0.686, 0.078, -2.703], [d * 0.686, 2.238, -1.014], 0.108, red, Fx.lacquer, 8);
      k.rod([d * 0.633, 0.969, -2.667], [d * 0.633, 3.219, -0.965], 0.061, sun, Fx.lacquer, 8);
      for (let j = 0; j < 4; j++)
        k.post(d * 0.628, 0.086 + j * 0.647, -2.633 + j * 0.501, 0.057, 0.988, blue, Fx.paint, 7);
    }
    for (let j = 0; j < 7; j++)
      k.box(0, 0.273 + 0.303 * j, -2.552 + j * 0.244, 1.361, 0.129, 0.303, colors[(j + 3) % 6], Fx.lacquer);
    for (let j = 0; j < 12; j++) {
      const cap: V = [0, 4.896, 0],
        edge = (n: number): V => [1.966 * sin((n * PI) / 6), 3.84, 1.966 * cos((n * PI) / 6)];
      k.tri(edge(j), edge(j + 1), cap, j % 2 ? sun : red, Fx.lacquer);
      k.tri(edge(j + 1), edge(j), cap, j % 2 ? sun : red, Fx.lacquer);
      k.rod(edge(j), edge(j + 1), 0.074, cream, Fx.lacquer, 6);
    }
    k.oval(0, 4.941, 0, 0.424, 0.481, 0.431, cream, Fx.lamp, 10, 6);
  });
  g.solid(0, 0, 2.198, 2.042, 3.363, 1.973);
  g.solid(0, -1.774, 1.523, 2.07, 2.182);
  for (const [x, z] of [
    [0.147, 1.658],
    [0.839, 3.041],
    [1.693, 4.173],
    [2.32, 5.36],
    [2.574, 6.396],
  ])
    g.solid(x, z, 1.638, 1.451, 1.228);
  g.lamp(0, 0, 9.27, 0xffc578, 0.409);
}
function footsteps(k: Kit) {
  for (let i = 0; i < 10; i++) {
    const z = i * 1.014 - 4.781;
    for (const d of i % 3 === 0 ? [0] : [-1, 1]) {
      const x = d * 0.467;
      k.post(x, 0.073, z, 0.446, 0.019, 0xffebd0, Fx.marking, 22);
      k.post(x, 0.088, z, 0.397, 0.016, colors[(i + 3 + d) % 6], Fx.marking, 21);
      k.post(x, 0.097, z, 0.168, 0.016, 0xffedd3, Fx.marking, 14);
      for (const a of [-1, 1]) {
        k.oval(x + a * 0.071, 0.121, z - 0.142, 0.078, 0.023, 0.228, cream, Fx.marking, 7, 4, 0, -a * 0.316);
        k.post(x + a * 0.064, 0.109, z + 0.012, 0.021, 0.015, ink, Fx.marking, 6);
      }
    }
  }
}
export function bunnyYard(s: Scenery) {
  const g = new Grounds(s, 0, 0);
  sandbox(s);
  treeHouse(s);
  g.detail(bunnyLane.x, bunnyLane.z, 84, (k) => k.local(0, 28, 0, 0, () => footsteps(k)));
  g.finish(514);
}
