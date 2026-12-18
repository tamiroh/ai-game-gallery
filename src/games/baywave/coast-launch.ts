import * as T from "three";
import { Fx, type Kit, type V } from "./kit";
import type { Grounds } from "./grounds";
import { cream, iron } from "./scenery";
import { raisedLetters } from "./raised-letters";
import { lifering } from "./portside";
import { TAU } from "./map";

const { PI, cos, sin } = Math;
const orange = 0xfa5614,
  deep = 0x192a3e,
  steel = 0x95a6b1,
  red = 0xe92a22,
  glass = 0x1a4262,
  yellow = 0xffc225;
function trailer(k: Kit) {
  for (const d of [-1, 1]) {
    k.box(0.964 * d, 0.656, -0.57, 0.159, 0.167, 7.262, steel, Fx.chrome);
    k.rod([0.964 * d, 0.673, 2.885], [0, 0.681, 4.721], 0.107, iron, Fx.chrome, 6);
    for (const z of [-3.726, -1.038, 1.646]) {
      k.box(0.936 * d, 0.817, z, 0.241, 0.216, 0.696, iron, Fx.rubber);
      k.rod([0.015, 0.688, z], [0.976 * d, 0.706, z], 0.099, iron, Fx.chrome, 6);
    }
    for (const z of [-1.324, -0.321]) {
      k.rod([d * 1.04, 0.441, z], [d * 1.438, 0.441, z], 0.431, deep, Fx.rubber, 16);
      k.rod([d * 1.431, 0.441, z], [d * 1.455, 0.441, z], 0.254, steel, Fx.chrome, 12);
      k.rod([d * 1.446, 0.441, z], [d * 1.492, 0.441, z], 0.129, iron, Fx.chrome, 8);
      for (let j = 0; j < 5; j++) {
        const a = (TAU * j) / 5;
        k.rod(
          [d * 1.45, 0.441 + 0.167 * sin(a), z + 0.167 * cos(a)],
          [d * 1.48, 0.441 + 0.167 * sin(a), z + 0.167 * cos(a)],
          0.033,
          cream,
          Fx.chrome,
          6,
        );
      }
    }
    k.box(1.275 * d, 0.938, -0.811, 0.476, 0.097, 1.984, steel, Fx.chrome);
    k.box(1.277 * d, 0.787, -1.851, 0.471, 0.353, 0.106, iron, Fx.rubber);
    k.box(d * 0.981, 0.516, -4.174, 0.413, 0.169, 0.211, red, Fx.red);
    k.box(d * 0.967, 0.236, -4.136, 0.41, 0.426, 0.424, iron, Fx.chrome);
  }
  k.box(0, 0.65, -4.148, 2.564, 0.193, 0.229, steel, Fx.chrome);
  k.box(0, 0.684, 4.913, 0.173, 0.139, 1.839, steel, Fx.chrome);
  k.post(0, 0.028, 5.397, 0.097, 0.763, iron, Fx.chrome, 8);
  k.post(0, 0.021, 5.397, 0.23, 0.114, deep, Fx.rubber, 9);
  k.rod([0, 0.661, 4.537], [0, 1.578, 4.217], 0.109, steel, Fx.chrome, 7);
  k.box(0, 1.579, 4.207, 0.446, 0.231, 0.369, deep, Fx.rubber);
}
function tubes(k: Kit) {
  k.box(0, 1.159, -0.911, 2.237, 0.581, 6.076, cream, Fx.lacquer);
  k.box(0, 1.441, -0.957, 1.948, 0.051, 5.812, steel, Fx.panel);
  for (const d of [-1, 1]) {
    const points: V[] = [
      [1.262 * d, 1.529, -4.117],
      [1.266 * d, 1.463, -2.771],
      [1.265 * d, 1.454, 0.513],
      [1.213 * d, 1.581, 2.236],
      [0.794 * d, 1.949, 3.791],
      [0, 2.133, 4.328],
    ];
    const path = new T.CatmullRomCurve3(points.map((p) => new T.Vector3(...p)));
    const keel: V = [0, 1.026, 2.107];
    k.tri([1.116 * d, 1.491, 1.994], keel, [0, 2.092, 4.383], cream, Fx.lacquer);
    k.tri([0, 2.092, 4.383], keel, [1.116 * d, 1.491, 1.994], cream, Fx.lacquer);
    k.tri([0, 1.446, 1.812], [1.181 * d, 1.565, 1.983], [0, 2.144, 4.377], steel, Fx.panel);
    k.tri([0, 2.144, 4.377], [1.181 * d, 1.565, 1.983], [0, 1.446, 1.812], steel, Fx.panel);
    k.tube(path, () => 0.429, orange, Fx.rubber, 47, 16);
    k.oval(1.262 * d, 1.523, -4.114, 0.848, 0.852, 0.727, orange, Fx.rubber, 14, 9);
    for (const [t, w] of [
      [0.074, 0.032],
      [0.189, 0.008],
      [0.564, 0.009],
      [0.632, 0.031],
    ]) {
      const patch = new T.CatmullRomCurve3(Array.from({ length: 8 }, (_, j) => path.getPointAt(t + w * (j / 3.5 - 1))));
      k.tube(patch, () => 0.448, w > 0.01 ? cream : deep, Fx.rubber, 7, 16);
    }
    k.local(1.653 * d, 1.475, -0.659, (d * PI) / 2, () => {
      k.box(0, 0, 0, 2.783, 0.449, 0.117, deep, Fx.lacquer);
      raisedLetters(k, "RESCUE", 0, 0.004, 0.069, 0.246, cream, 1.576, Fx.lamp);
    });
  }
  k.oval(0, 2.131, 4.321, 0.861, 0.853, 0.864, orange, Fx.rubber, 14, 9);
  k.box(0, 2.117, 4.663, 0.627, 0.269, 0.191, deep, Fx.rubber);
  k.ring(0, 2.112, 4.793, 0.107, 0.027, yellow, Fx.chrome, 10);
}

function outboard(k: Kit) {
  k.box(0, 0.941, 0, 0.182, 1.325, 0.367, deep, Fx.lacquer);
  k.box(0, 1.293, 0.421, 0.261, 0.273, 0.696, iron, Fx.chrome);
  k.box(0, 0.624, 0, 0.424, 0.094, 0.513, iron, Fx.chrome);
  k.rod([0, 0.481, -0.262], [0, 0.481, 0.17], 0.092, steel, Fx.chrome, 9);
  for (let i = 0; i < 3; i++) {
    const a = (TAU * i) / 3;
    k.oval(
      0.144 * cos(a),
      0.481 + 0.144 * sin(a),
      -0.207,
      0.33,
      0.149,
      0.064,
      steel,
      Fx.chrome,
      7,
      5,
      0.368,
      0,
      a + 0.326,
    );
  }
  k.oval(0, 1.817, 0, 0.778, 1.135, 0.945, deep, Fx.lacquer, 14, 8, 0, 0, 0, 0.568);
  k.box(0, 1.832, 0, 0.761, 0.311, 0.812, deep, Fx.lacquer);
  k.box(0, 1.749, 0, 0.773, 0.081, 0.842, orange, Fx.lacquer);
  k.box(0, 1.923, -0.459, 0.317, 0.087, 0.109, cream, Fx.chrome);
  k.local(0, 2.097, -0.459, PI, () => raisedLetters(k, "15", 0, 0, 0, 0.132, cream, 1.114));
}
function kit(k: Kit) {
  k.box(0, 1.836, 0.587, 1.249, 0.761, 0.932, cream, Fx.lacquer);
  k.box(0, 2.277, 0.661, 1.379, 0.173, 0.943, iron, Fx.panel);
  k.box(0, 2.657, 0.968, 1.312, 0.74, 0.077, glass, Fx.motorGlass, -0.323);
  k.box(0, 2.976, 0.852, 1.457, 0.071, 0.104, cream, Fx.chrome);
  k.ring(-0.371, 2.16, 0.057, 0.187, 0.029, deep, Fx.rubber, 12);
  k.rod([-0.371, 2.157, 0.014], [-0.371, 2.113, 0.433], 0.06, steel, Fx.chrome, 8);
  k.box(0.283, 2.126, 0.055, 0.489, 0.284, 0.163, deep, Fx.lacquer);
  k.box(0.283, 2.127, -0.031, 0.412, 0.201, 0.021, 0x40b7bc, Fx.lamp);
  k.box(0, 1.729, -0.71, 1.612, 0.586, 0.434, cream, Fx.panel);
  k.box(0, 2.113, -0.717, 1.619, 0.196, 0.496, deep, Fx.rubber);
  k.box(0, 2.33, -0.919, 1.637, 0.72, 0.103, deep, Fx.rubber);
  k.box(0, 1.642, -2.612, 1.712, 0.388, 1.353, red, Fx.lacquer);
  k.box(0, 1.887, -2.613, 1.733, 0.151, 1.392, cream, Fx.panel);
  for (const d of [-1, 1]) {
    k.rod([d * 0.666, 2.232, 1.096], [d * 0.666, 3.006, 0.819], 0.037, steel, Fx.chrome, 7);
    k.rod([d * 0.824, 1.299, -3.816], [d * 0.824, 3.363, -3.709], 0.052, steel, Fx.chrome, 7);
    k.rod([d * 0.824, 1.339, -2.397], [d * 0.824, 3.337, -3.711], 0.049, steel, Fx.chrome, 7);
    k.local(d * 0.431, 0, -4.503, 0, () => outboard(k));
    k.oval(d * 0.778, 3.456, -3.703, 0.221, 0.207, 0.212, d > 0 ? 0x44df73 : red, Fx.lamp, 9, 6);
    for (let i = 0; i < 4; i++) {
      const x = d * 1.279,
        z = -3.778 + i * 1.268;
      k.rod([x, 1.876, z], [x, 2.011, z + 0.24], 0.041, deep, Fx.rubber, 7);
      k.rod([x, 2.011, z + 0.24], [x, 2.011, z + 0.798], 0.041, deep, Fx.rubber, 7);
      k.rod([x, 2.011, z + 0.798], [x, 1.846, z + 1.013], 0.041, deep, Fx.rubber, 7);
    }
  }
  k.rod([-0.856, 3.314, -3.715], [0.856, 3.314, -3.715], 0.067, steel, Fx.chrome, 7);
  k.box(0, 3.463, -3.712, 0.917, 0.237, 0.311, red, Fx.neon);
  k.local(0, 2.711, -3.687, PI, () => lifering(k, 0, 0, 0, 0.417));
  k.post(-0.521, 3.32, -3.697, 0.039, 0.883, steel, Fx.chrome, 7, 0.016);
}
export function lifeboat(g: Grounds, x: number, z: number) {
  g.draw((k) =>
    k.local(x, 0, z, 0, () => {
      trailer(k);
      tubes(k);
    }),
  );
  g.detail(x, z, 129, kit);
  g.solid(x, z, 3.425, 9.967, 2.232);
  g.solid(x, z + 5.32, 0.431, 1.022, 0.9);
  g.solid(x, z - 0.181, 1.454, 2.488, 1.599, 1.388);
  g.solid(x, z - 3.711, 1.962, 0.39, 2.016, 1.611);
}
