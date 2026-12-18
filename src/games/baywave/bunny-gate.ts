import * as T from "three";
import { Grounds } from "./grounds";
import { Fx, Kit, tone } from "./kit";
import { bunnyLane, TAU, smooth } from "./map";
import type { Scenery } from "./scenery";
import { raisedLetters } from "./raised-letters";

const { sin, cos, PI } = Math;
const fur = 0xfff0d8,
  orange = 0xff731e,
  coral = 0xe4454d,
  pink = 0xff98a8,
  blue = 0x1a8d9d,
  dark = 0x31213b,
  sun = 0xffc63e;

function ears(k: Kit, d: number) {
  k.oval(0, 1.399, 0, 1.364, 3.969, 1.077, fur, Fx.inflatable, 17, 14, 0.059, 0, -0.065 * d, 0.831);
  k.oval(0.043 * d, 1.444, -0.312, 0.872, 3.126, 0.579, pink, Fx.inflatable, 16, 12, 0.057, 0, -0.073 * d, 0.793);
  for (let j = -1; j <= 1; j++) {
    k.oval(d * 0.082, 1.8 + j * 0.37, -0.248, 1.359, 0.044, 0.684, 0xffb9a3, Fx.paint, 12, 4, 0.06, 0, -0.069 * d);
  }
}
function head(k: Kit) {
  k.oval(0, 0, 0, 6.765, 5.263, 5.227, fur, Fx.inflatable, 34, 22, 0, 0, 0, 0.849);
  k.oval(0, -1.013, -2.261, 1.108, 0.913, 0.123, dark, Fx.paint, 16, 8, 0.377);
  k.oval(0, -1.247, -2.192, 0.719, 0.451, 0.301, coral, Fx.paint, 14, 7, 0.451);
  for (const d of [-1, 1]) {
    k.oval(d * 1.059, -0.851, -2.141, 2.866, 1.566, 0.778, fur, Fx.inflatable, 18, 10, 0.389, -d * 0.291, 0.103 * d);
    k.oval(d * 1.961, -0.722, -1.988, 1.118, 0.573, 0.538, pink, Fx.satin, 14, 8, 0.265, -d * 0.466, 0.028);
    for (let j = -1; j <= 1; j++) {
      k.oval(
        d * (1.984 + 0.203 * j),
        -0.722,
        -2.26 + 0.096 * j,
        0.066,
        0.181,
        0.064,
        coral,
        Fx.lamp,
        7,
        5,
        0.131,
        0,
        -d * 0.29,
      );
    }
    k.oval(d * 0.391, -0.834, -2.511, 1.043, 0.804, 0.493, fur, Fx.inflatable, 13, 9);
    k.rod([0, -0.691, -2.797], [d * 0.113, -1.051, -2.769], 0.049, dark, Fx.paint, 8);
    k.rod([d * 0.091, -1.041, -2.778], [d * 0.292, -1.112, -2.737], 0.044, dark, Fx.paint, 8);
    k.rod([d * 0.29, -1.11, -2.731], [d * 0.461, -1.016, -2.762], 0.041, dark, Fx.paint, 8, 0.024);
  }
  k.oval(0, -0.611, -2.689, 0.637, 0.397, 0.374, 0x92414a, Fx.lacquer, 14, 9);
  k.oval(-0.101, -0.524, -2.842, 0.168, 0.069, 0.051, fur, Fx.lamp, 9, 5);
  k.oval(0, -1.67, 1.854, 2.025, 1.784, 1.989, fur, Fx.inflatable, 16, 10);
  for (let i = 0; i < 9; i++) {
    k.oval(
      0.73 * sin((i * TAU) / 9),
      -1.739 + 0.528 * cos((i * TAU) / 9),
      2.144,
      0.706,
      0.72,
      0.881,
      tone(fur, 0.973 + 0.044 * sin(i)),
      Fx.inflatable,
      10,
      7,
    );
  }
}
function arch(g: Grounds) {
  g.draw((k) => {
    for (const d of [-1, 1]) {
      const x = d * 3.292;
      k.post(x, 0, 0, 1.271, 0.242, blue, Fx.lacquer, 16);
      k.post(x, 0.213, 0, 1.106, 0.141, sun, Fx.lamp, 16);
      k.post(x, 0.313, 0, 1.042, 3.714, blue, Fx.porcelain, 18);
      k.post(x, 0.477, 0, 1.058, 0.261, fur, Fx.limestone, 18);
      for (let j = 0; j < 8; j++) {
        const a = (j * PI) / 4;
        k.local(x, 0, 0, a, () => {
          k.oval(0, 1.602, 1.045, 0.277, 0.279, 0.093, fur, Fx.paint, 9, 6);
          k.oval(0, 1.971, 1.042, 0.17, 0.721, 0.073, fur, Fx.paint, 9, 7, 0, 0, 0.327);
          k.oval(0.213, 1.916, 1.019, 0.157, 0.741, 0.084, fur, Fx.paint, 9, 7, 0, 0, -0.323);
        });
      }
      k.oval(x, 3.129, 0, 2.334, 2.057, 2.346, 0x34ad9c, Fx.lacquer, 14, 9);
      k.post(x, 2.964, 0, 1.186, 0.174, 0xffba5c, Fx.lamp, 18);
      k.oval(d * 2.784, 4.664, -0.981, 1.912, 2.847, 2.182, fur, Fx.inflatable, 17, 11, 0.651, 0, -0.192 * d);
      k.oval(d * 2.749, 3.881, -1.749, 1.642, 1.139, 1.472, fur, Fx.inflatable, 16, 10, 0.443);
      for (const j of [-1, 0, 1])
        k.oval(d * 2.749 + 0.359 * j, 3.779, -2.241, 0.513, 0.624, 0.617, fur, Fx.inflatable, 10, 7, 0.131);
      g.solid(x, 0, 2.132, 2.117, 4.181);
    }
    k.oval(0, 3.897, 0, 7.676, 1.244, 3.378, 0x168683, Fx.lacquer, 19, 9, 0, 0, 0, 0.398);
    k.oval(0, 3.902, -1.528, 4.249, 1.086, 1.307, orange, Fx.lacquer, 22, 10, 0, 0, 0.047, 0.826);
    for (const j of [-1, 0, 1]) {
      k.oval(
        2.13,
        4.114 + j * 0.218,
        -1.896,
        0.864,
        0.469,
        0.394,
        j ? 0x61ae38 : 0x4a9336,
        Fx.lacquer,
        9,
        7,
        0,
        0,
        -0.29 + j * 0.517,
      );
    }
    for (const d of [-1, 1]) {
      k.post(d * 1.133, 3.276, 0, 0.339, 0.077, 0xffdc86, Fx.lamp, 14);
    }
    k.oval(0, 3.838, 1.499, 4.811, 0.913, 0.609, 0x252f4a, Fx.lacquer, 16, 8, 0, 0, 0, 0.458);
  });
  g.detail(0, 0, 132, (k) => {
    k.local(0, 3.879, -2.231, PI, () => raisedLetters(k, "HOP", 0, 0, 0, 0.55, fur, 1.169, Fx.lamp));
    raisedLetters(k, "BUNNY LANE", 0, 3.837, 1.832, 0.397, 0xffbd49, 1.015, Fx.lamp);
  });
  g.lamp(0, 0, 8.316, 0xffda95, 0.653);
  g.solid(0, 0, 8.791, 4.132, 5.635, 3.247);
  g.solid(0, 0, 5.833, 2.281, 3.139, 8.554);
}
export function bunnyGate(s: Scenery) {
  const g = new Grounds(s, bunnyLane.x, bunnyLane.z, 28);
  arch(g);
  const root = new T.Group();
  root.position.set(g.x, 34.551, g.z);
  s.view.scene.add(root);
  const k = new Kit();
  head(k);
  s.view.mesh(k, root);
  const pieces = [-1, 1].map((d) => {
    const ear = new T.Group(),
      eye = new T.Group();
    root.add(ear, eye);
    ear.position.set(d * 1.143, 2.062, 0.041);
    eye.position.set(1.16 * d, 0.127, -2.473);
    eye.rotation.y = -d * 0.224;
    ears(k, d);
    s.view.mesh(k, ear);
    k.oval(0, 0, 0, 0.714, 0.986, 0.407, dark, Fx.lacquer, 14, 10, 0, 0, 0, 0.816);
    k.oval(0.084, 0.143, -0.199, 0.218, 0.278, 0.079, 0xffedce, Fx.lamp, 9, 6);
    k.oval(-0.094, -0.167, -0.187, 0.079, 0.081, 0.054, 0xb0d7ed, Fx.lamp, 7, 5);
    s.view.mesh(k, eye);
    return { ear, eye, d };
  });
  g.finish(476);
  return (t: number) => {
    const dist = root.position.distanceToSquared(s.view.camera.position);
    root.visible = dist < 476 ** 2;
    if (!root.visible) return;
    const q = t % 14.7;
    const wave = sin(t * 2.917) * smooth(0.4, 1.2, q) * smooth(5.91, 4.396, q);
    for (const { ear, eye, d } of pieces) {
      ear.rotation.z = d * (-0.358 + 0.123 * wave + 0.065 * sin(1.729 * t + 0.531 * d)) + 0.153 * wave;
      ear.rotation.x = 0.062 + 0.131 * sin(1.838 * t + d) * wave;
      const blink = Math.max(0, 1 - Math.abs(((t + 1.17) % 4.57) - 0.188) / 0.133);
      const wink = d > 0 ? smooth(6.58, 6.733, q) * smooth(7.526, 7.319, q) : 0;
      eye.scale.y = 1 - 0.923 * Math.max(blink, wink);
    }
  };
}
