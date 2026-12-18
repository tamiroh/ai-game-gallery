import * as T from "three";
import { person } from "./citizens";
import type { Grounds } from "./grounds";
import { Fx, type Kit } from "./kit";
import { TAU } from "./map";
import { cream, iron } from "./scenery";

const { PI, sin, cos } = Math;
const red = 0xce2117,
  white = 0xfff5df,
  black = 0x232733,
  steel = 0x779196,
  brass = 0xe2a13a,
  orange = 0xed741e;
export function hoseReel(k: Kit) {
  k.box(0, 0.158, 0, 1.667, 0.224, 1.331, red, Fx.lacquer);
  k.box(0, 0.281, 0, 1.719, 0.056, 1.379, iron, Fx.panel);
  k.rod([-0.919, 0.949, 0], [0.919, 0.949, 0], 0.093, steel, Fx.chrome, 11);
  k.rod([-0.561, 0.949, 0], [0.561, 0.949, 0], 0.428, orange, Fx.lacquer, 20);
  for (let i = -4; i <= 4; i++)
    k.local(0.115 * i, 0.949, 0, PI * 0.5, () => {
      k.ring(0, 0, 0, 0.442, 0.058, i === 4 ? white : orange, Fx.rubber, 18);
    });
  for (const d of [-1, 1]) {
    k.local(0.611 * d, 0.949, 0, (d * PI) / 2, () => {
      k.rod([0, 0, -0.054], [0, 0, 0.048], 0.551, red, Fx.lacquer, 22);
      k.ring(0, 0, 0.042, 0.549, 0.045, white, Fx.lacquer, 20);
      k.rod([0, 0, 0.068], [0, 0, 0.248], 0.179, black, Fx.chrome, 11);
      for (let i = 0; i < 9; i++) {
        const a = (TAU * i) / 9;
        k.rod([0, 0, 0.054], [0.51 * cos(a), 0.51 * sin(a), 0.054], 0.026, brass, Fx.chrome, 5);
      }
    });
    for (const sign of [-1, 1]) {
      k.rod([0.762 * d, 0.256, 0.554 * sign], [0.762 * d, 0.949, 0], 0.081, red, Fx.lacquer, 7);
      k.post(0.644 * d, 0.259, 0.536 * sign, 0.063, 0.091, brass, Fx.chrome, 6);
    }
  }
  k.rod([0.461, 0.973, 0.441], [0.433, 0.431, 0.673], 0.074, white, Fx.rubber, 9);
  k.rod([0.432, 0.434, 0.669], [0.409, 0.181, 0.783], 0.087, brass, Fx.chrome, 10, 0.061);
}
function consoleBox(k: Kit) {
  k.box(0, 0.716, 0, 1.356, 1.331, 0.652, red, Fx.lacquer);
  k.box(0, 0.231, 0, 1.486, 0.273, 0.778, iron, Fx.chrome);
  k.box(0, 1.336, 0, 1.421, 0.217, 0.711, cream, Fx.lacquer);
  k.front(0, 1.036, 0.333, 1.104, 0.339, black);
  for (let j = -1; j <= 1; j++) {
    const x = j * 0.347;
    k.rod([x, 1.044, 0.343], [x, 1.044, 0.371], 0.144, steel, Fx.chrome, 11);
    k.rod([x, 1.044, 0.369], [x, 1.044, 0.396], 0.116, cream, Fx.paint, 11);
    const a = j * 0.871 + 0.446;
    k.rod([x, 1.044, 0.401], [x + 0.097 * sin(a), 1.044 + 0.097 * cos(a), 0.407], 0.011, red, Fx.lacquer, 6);
  }
  for (let j = -2; j <= 2; j++) k.post(0.222 * j, 1.426, 0, 0.071, 0.087, j > 0 ? 0x27f713 : red, Fx.lamp, 8);
  for (const n of [-1, 1]) {
    const x = n * 0.379;
    k.rod([x, 0.594, 0.281], [x, 0.594, 0.524], 0.058, brass, Fx.chrome, 8);
    k.ring(x, 0.594, 0.516, 0.185, 0.027, white, Fx.lacquer, 13);
    for (let j = 0; j < 3; j++) {
      const a = (j * TAU) / 3;
      k.rod([x, 0.594, 0.521], [x + 0.184 * sin(a), 0.594 + 0.184 * cos(a), 0.525], 0.021, steel, Fx.chrome, 6);
    }
  }
}
function line(k: Kit, d: number) {
  const end = d * 26.813;
  k.post(end, 0.019, -12.424, 0.636, 0.251, black, Fx.rubber, 11);
  k.post(end, 0.237, -12.424, 0.347, 0.827, iron, Fx.chrome, 11);
  k.post(end, 0.917, -12.424, 0.441, 0.236, brass, Fx.chrome, 12);
  k.box(25.673 * d, 0.204, -11, 1.424, 0.387, 0.467, iron, Fx.chrome);
  for (const u of [-1, 1]) k.post(25.673 * d + 0.547 * u, 0.196, -11, 0.106, 0.546, steel, Fx.chrome, 9);
  for (let i = 0; i < 2; i++) {
    const z = d > 0 ? -5.924 : -6.481;
    const start = d > 0 ? 18.713 : -18.581;
    const shift = i * 0.164;
    const points = [
      [start + 0.446 * d, 0.471, z + shift],
      [start + 1.193 * d, 0.352, z - 0.096 + shift],
      [start + 2.771 * d, 0.348, z - 1.068 + shift],
      [22.311 * d, -0.181 + shift, -8.177],
      [23.517 * d, -0.298 + shift, -9.113],
      [25.529 * d, 0.336, -10.867 - shift],
      [end - 0.34 * d, 0.341 + shift, -12.04],
      [end, 0.444 + shift, -12.846],
    ];
    const rope = new T.CatmullRomCurve3(points.map((row) => new T.Vector3(...row)));
    k.tube(rope, () => 0.072, 0xcd9f69, Fx.wicker, 22, 6);
    for (let j = -1; j < 2; j++) k.post(end, 0.324 + shift + j * 0.046, -12.424, 0.398, 0.079, 0xd0a463, Fx.wicker, 13);
  }
}
export function deckCrew(g: Grounds) {
  for (const d of [-1, 1]) {
    g.detail(0, 0, 202, (k) => line(k, d));
    g.solid(d * 26.813, -12.424, 1.256, 1.253, 1.143);
    const z = d * 1.093;
    g.detail(-10.215, z, 132, hoseReel, d === 1 ? 0 : PI);
    g.solid(-10.215, z, 1.852, 1.448, 1.567);
    const x = d < 0 ? 9.873 : 9.031;
    g.detail(x, z, 134, consoleBox, d === 1 ? PI : 0);
    g.solid(x, z, 1.471, 0.74, 1.465);
  }
  for (const [x, z, a, id] of [
    [-16.794, -0.938, 1.321, 29731],
    [9.967, -0.216, -0.141, 32728],
    [15.654, 1.18, -1.729, 37601],
  ]) {
    g.detail(x, z, 86, (k) => k.local(0, 0.032, 0, a, () => person(k, id, "stand", false, "crew")));
    g.solid(x, z, 0.579, 0.581, 1.922);
  }
  for (const [x, z] of [
    [-22.61, 5.847],
    [21.657, 3.391],
  ])
    for (const n of [-1, 1]) {
      const c = n > 0 ? 0x38e782 : 0xff3021;
      g.draw((k) => {
        k.post(x, 0.026, z * n, 0.209, 0.546, iron, Fx.chrome, 9);
        k.post(x, 0.514, z * n, 0.109, 1.597, white, Fx.lacquer, 9);
        k.post(x, 2.027, z * n, 0.223, 0.411, c, Fx.neon, 10);
        k.post(x, 2.425, z * n, 0.273, 0.179, red, Fx.chrome, 10, 0.137);
      });
      g.lamp(x, z * n, 7.267, c, 0.363);
      g.solid(x, z * n, 0.464, 0.468, 2.6);
    }
}
