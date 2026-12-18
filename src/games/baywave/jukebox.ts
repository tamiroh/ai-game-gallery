import { Group } from "three";
import { type Grounds } from "./grounds";
import { Kit, Fx, type V } from "./kit";
import { sodaTints } from "./soft-serve";
import { star } from "./postcard";
import { raisedLetters } from "./raised-letters";
import { smooth, TAU } from "./map";
import { jukebox } from "./soda-sites";

const { PI, sin, cos } = Math;
const { cherry, cranberry, pearl, deep, gold, mint, steel, soda, melon } = sodaTints;
const navy = 0x142038,
  brass = 0xffac46;
const drum = 2.796;
function arch(k: Kit, z: number, r: number, size: number, c: number, fx: Fx) {
  const p = (a: number): V => [r * cos(a), drum + r * sin(a), z];
  for (let i = 0; i < 32; i++) k.rod(p((i * PI) / 32), p(((i + 1) * PI) / 32), size, c, fx, 9, size, false);
  for (const d of [-1, 1]) k.post(d * r, 0.258, z, size, drum - 0.258, c, fx, 10);
}
function cabinet(k: Kit) {
  k.box(0, 0.173, 0, 3.878, 0.269, 1.579, deep, Fx.lacquer);
  k.box(0, 0.311, 0, 3.713, 0.147, 1.516, steel, Fx.chrome);
  k.box(0, 1.536, 0, 3.384, 2.662, 1.187, cranberry, Fx.lacquer);
  k.rod([0, drum, -0.597], [0, drum, 0.596], 1.707, cranberry, Fx.lacquer, 44);
  k.box(0, 1.549, 0.586, 2.267, 2.659, 0.142, deep, Fx.panel);
  k.rod([0, drum, 0.597], [0, drum, 0.668], 1.136, deep, Fx.lacquer, 34);
  k.box(0, 1.076, 0.638, 1.767, 1.336, 0.162, navy, Fx.mesh);
  for (const face of [-1, 1]) {
    k.local(0, 0, 0, face > 0 ? 0 : PI, () => {
      arch(k, 0.554, 1.735, 0.107, brass, Fx.chrome);
      arch(k, 0.573, 1.476, 0.165, pearl, Fx.lamp);
      arch(k, 0.558, 1.277, 0.064, melon, Fx.lamp);
      arch(k, 0.617, 1.115, 0.057, gold, Fx.chrome);
    });
  }
  for (let j = -7; j <= 7; j++) {
    const a = PI * 0.064 * j;
    const u = sin(a),
      v = cos(a);
    k.rod([1.172 * u, drum + 1.172 * v, 0.73], [1.801 * u, drum + 1.801 * v, 0.73], 0.051, gold, Fx.chrome);
    k.oval(u * 1.473, drum + v * 1.473, 0.776, 0.176, 0.173, 0.076, j % 2 ? soda : cherry, Fx.lacquer, 11, 6);
  }
  for (const d of [-1, 1]) {
    for (let j = 0; j < 4; j++) {
      const y = 0.473 + j * 0.708;
      k.box(1.472 * d, y, 0.611, 0.728, 0.131, 0.347, brass, Fx.chrome);
      k.rod([1.483 * d, y, 0.744], [1.483 * d, y, 0.823], 0.104, cherry, Fx.lacquer, 12);
    }
    k.post(0.978 * d, 0.548, 0.686, 0.071, 1.09, steel, Fx.chrome, 10);
    k.oval(1.707 * d, 1.603, 0, 0.235, 1.835, 0.711, soda, Fx.lacquer, 12, 8, 0, 0, 0, 0.47);
    k.rod([1.727 * d, 1.681, 0], [1.856 * d, 1.681, 0], 0.298, navy, Fx.mesh, 14);
    k.post(1.798 * d, 0.696, -0.481, 0.042, 2.111, mint, Fx.lamp, 8);
  }
}
function grille(k: Kit) {
  k.rod([0, drum, 0.686], [0, drum, 0.708], 0.985, navy, Fx.lacquer, 28);
  k.ring(0, drum, 0.735, 0.951, 0.036, mint, Fx.lamp, 30);
  for (const dir of [-1, 1]) {
    for (let i = -4; i <= 4; i++) {
      const x = i * 0.274;
      const a = Math.max(-0.529, -0.866 - x),
        b = Math.min(0.529, 0.866 - x);
      k.rod([x + a, 0.993 + dir * a, 0.751], [x + b, 0.993 + dir * b, 0.751], 0.017, brass, Fx.chrome, 6);
    }
  }
  k.rod([0, 1.061, 0.754], [0, 1.061, 0.803], 0.316, cherry, Fx.lacquer, 16);
  k.ring(0, 1.061, 0.809, 0.302, 0.031, pearl, Fx.lamp, 18);
  star(k, 0, 1.061, 0.841, 0.247, gold, Fx.lamp, 5);
  k.box(0, 1.728, 0.688, 2.239, 0.292, 0.193, steel, Fx.chrome);
  for (let j = -6; j <= 6; j++) {
    k.box(0.161 * j, 1.741, 0.803, 0.132, 0.201, 0.14, j % 4 ? pearl : melon, Fx.lacquer, 0.346);
    k.box(0.161 * j, 1.789, 0.885, 0.038, 0.047, 0.016, j % 3 ? navy : cherry, Fx.panel);
  }
  k.oval(0, 4.268, 0.734, 1.631, 0.614, 0.303, steel, Fx.chrome, 24, 10, 0, 0, 0, 0.422);
  k.oval(0, 4.268, 0.793, 1.513, 0.531, 0.231, cherry, Fx.lacquer, 21, 10, 0, 0, 0, 0.423);
  raisedLetters(k, "HI FI", 0, 4.264, 0.924, 0.272, pearl, 1.042, Fx.lamp);
}
function back(k: Kit) {
  k.local(0, 0, 0, PI, () => {
    k.box(0, 1.68, 0.611, 2.139, 2.496, 0.113, deep, Fx.panel);
    k.rod([0, drum, 0.59], [0, drum, 0.684], 1.083, soda, Fx.lacquer, 23);
    k.ring(0, drum, 0.702, 0.952, 0.038, mint, Fx.lamp, 28);
    star(k, 0, drum + 0.194, 0.724, 0.417, gold, Fx.lamp, 5);
    raisedLetters(k, "SWIRL", 0, drum - 0.381, 0.725, 0.292, pearl, 1.133, Fx.lamp);
    for (let j = 0; j < 12; j++) k.box(0, 0.667 + 0.077 * j, 0.68, 1.646, 0.034, 0.096, steel, Fx.chrome, 0.213);
  });
}
function single(k: Kit) {
  k.rod([0, 0, 0], [0, 0, 0.038], 0.862, 0x151528, Fx.lacquer, 48);
  for (let i = 0; i < 9; i++) k.ring(0, 0, 0.038, 0.304 + i * 0.061, 0.004, 0x425079, Fx.lacquer, 40);
  k.rod([0, 0, 0.034], [0, 0, 0.053], 0.271, melon, Fx.lacquer, 24);
  k.rod([0, 0, 0.056], [0, 0, 0.101], 0.061, brass, Fx.chrome, 13);
  for (const d of [-1, 1]) {
    star(k, d * 0.173, 0, 0.058, 0.059, pearl, Fx.paint, 5);
    for (let j = 0; j < 5; j++) {
      const a = j * 0.133 + (d < 0 ? PI : 0) + 0.491;
      k.rod(
        [0.319 * cos(a), 0.319 * sin(a), 0.043],
        [0.824 * cos(a), 0.824 * sin(a), 0.047],
        0.006,
        j === 2 ? 0x827997 : 0x4e5478,
        Fx.lacquer,
        5,
        0.024,
        false,
      );
    }
  }
  raisedLetters(k, "BOP", 0, 0.134, 0.071, 0.079, navy);
  k.front(0, -0.137, 0.071, 0.138, 0.046, pearl);
}
function needle(k: Kit) {
  k.rod([0, 0, 0], [0, 0, 0.122], 0.137, navy, Fx.lacquer, 13);
  k.rod([0, 0, 0.116], [0, 0, 0.143], 0.097, brass, Fx.chrome, 11);
  k.rod([0, 0, 0.091], [0.031, -0.517, 0.084], 0.041, steel, Fx.chrome);
  k.rod([0.031, -0.517, 0.084], [0, -0.792, 0.076], 0.042, steel, Fx.chrome);
  k.box(-0.016, -0.81, 0.069, 0.139, 0.193, 0.092, cherry, Fx.lacquer, 0, 0, -0.208);
  k.rod([0, -0.884, 0.042], [0, -0.884, -0.066], 0.023, brass, Fx.chrome, 7, 0.008);
}
export function jukeboxPlayer(g: Grounds) {
  const v = g.s.view,
    a = jukebox.x - g.x;
  g.draw((k) => k.local(a, 0, 0, PI / 2, () => cabinet(k)));
  g.detail(
    a,
    0,
    162,
    (k) => {
      grille(k);
      back(k);
    },
    PI / 2,
  );
  g.solid(a, 0, 1.664, 3.844, 4.494);
  g.lamp(a + 1.176, 0, 9.239, 0xffbf60, 0.734);
  g.lamp(a - 1.627, 0, 7.977, 0x87f9cb, 0.613);
  const root = new Group(),
    k = new Kit();
  root.name = "Swirl Hi-Fi";
  root.position.set(jukebox.x, drum, jukebox.z);
  root.rotation.y = PI / 2;
  v.scene.add(root);
  single(k);
  const record = v.mesh(k, root);
  record.name = "Cherry Bop";
  record.position.z = 0.737;
  needle(k);
  const arm = v.mesh(k, root);
  arm.name = "Stylus";
  arm.position.set(0.877, 0.479, 0.852);
  return (t: number) => {
    root.visible = v.camera.position.distanceToSquared(root.position) < 129 ** 2;
    if (!root.visible) return;
    const u = t % 32;
    record.rotation.z = -TAU * t * 0.75;
    arm.rotation.z = -0.236 - 0.369 * (u / 32 - smooth(31.449, 31.944, u));
    arm.rotation.x = -0.217 * (smooth(31.233, 31.445, u) - smooth(31.831, 32, u));
  };
}
