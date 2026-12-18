import { pot } from "./architecture";
import { person } from "./citizens";
import { Grounds } from "./grounds";
import { Fx, Kit, type V } from "./kit";
import { freewheel, TAU } from "./map";
import { raisedLetters } from "./raised-letters";
import { cream, iron, wood, type Scenery } from "./scenery";
import { bicycle, cycleWheel } from "./streetlife";

const { PI, cos, sin } = Math;
const colors = [0xe53f28, 0xffab24, 0x2bcead, 0x2c97cb, 0xf8e2b9, 0xd26fa1];
const red = 0xeb5431,
  blue = 0x127e96,
  navy = 0x203447,
  lemon = 0xffb532,
  aluminum = 0xa8bbbf;
function rim(k: Kit, u: number, y: number, v: number, r: number, c: number, fx = Fx.chrome) {
  const at = (i: number): V => [u + r * sin((i * TAU) / 20), y + r * cos((i * TAU) / 20), v];
  for (let i = 0; i < 20; i++) {
    k.rod(at(i), at(i + 1), 0.047, c, fx, 6, 0.047, false);
    if (i % 2 === 1) k.rod(at(i), [u, y, v], 0.008, aluminum, Fx.chrome, 4, 0.008, false);
  }
  k.rod([u, y, v - 0.056], [u, y, v + 0.055], 0.051, c, fx);
}
function emblem(k: Kit) {
  for (const x of [-1.011, 1.011]) rim(k, x, 0.075, 0, 0.506, cream, Fx.neon);
  const rear: V = [-1.011, 0.075, 0.039],
    crank: V = [-0.175, 0.123, 0.039],
    frame: V = [-0.357, 0.845, 0.039];
  const head: V = [0.645, 0.909, 0.039],
    front: V = [1.011, 0.075, 0.039];
  for (const [a, b] of [
    [rear, frame],
    [frame, crank],
    [rear, crank],
    [frame, head],
    [head, front],
    [crank, head],
  ])
    k.rod(a, b, 0.056, lemon, Fx.neon, 7);
  k.rod(frame, [-0.454, 1.077, 0.039], 0.034, cream, Fx.neon);
  k.rod([-0.649, 1.086, 0.039], [-0.267, 1.086, 0.039], 0.069, red, Fx.neon);
  k.rod(head, [0.561, 1.248, 0.039], 0.033, cream, Fx.neon);
  k.rod([0.518, 1.253, 0.039], [0.914, 1.249, 0.039], 0.066, red, Fx.neon);
}
function shelter(k: Kit) {
  k.flat(0, 0.034, 2.417, 16.355, 4.893, 0xa69c89, Fx.concrete);
  k.box(0, 1.863, 0.168, 16.242, 3.743, 0.343, navy, Fx.siding);
  k.box(0, 2.129, 0.378, 15.913, 1.891, 0.161, 0x456b7d, Fx.panel);
  k.box(0, 3.749, 2.629, 16.84, 0.191, 5.038, blue, Fx.panel, 0.153);
  k.box(0, 3.401, 5.06, 16.847, 0.416, 0.268, navy, Fx.panel);
  k.box(0, 3.627, 5.06, 16.891, 0.075, 0.281, lemon, Fx.chrome);
  for (const d of [-1, 1]) {
    k.box(d * 8.103, 1.418, 1.174, 0.137, 2.843, 2.43, blue, Fx.siding);
    k.box(d * 8.131, 3.655, 2.502, 0.189, 0.191, 5.104, red, Fx.chrome, 0.155);
    k.post(d * 8.043, 0, 4.798, 0.089, 3.567, navy);
    k.post(d * 8.043, 0, 4.798, 0.143, 0.681, red, Fx.chrome);
    k.rod([8.043 * d, 2.109, 4.798], [8.043 * d, 3.532, 3.411], 0.063, navy);
    k.box(d * 4.055, 3.428, 3.714, 6.77, 0.073, 0.186, 0xffe4b5, Fx.lamp);
    k.box(d * 5.822, 3.451, 5.219, 3.074, 0.477, 0.098, blue);
    raisedLetters(k, d < 0 ? "RENTALS" : "REPAIRS", d * 5.822, 3.451, 5.316, 0.263, cream, 1.094, Fx.lamp);
  }
  k.box(0, 3.766, 5.289, 7.471, 1.344, 0.209, red, Fx.lacquer);
  k.box(0, 3.754, 5.419, 7.298, 1.124, 0.131, navy, Fx.lacquer);
  raisedLetters(k, "FREEWHEEL", 0, 3.774, 5.563, 0.618, cream, 0.987, Fx.lamp);
  k.local(0, 4.873, 5.114, 0, () => emblem(k));
}
function workshop(k: Kit) {
  for (let i = -2; i <= 6; i++) {
    k.local(i * 1.081, 2.467, 0.513, PI * 0.5, () => cycleWheel(k, 0));
  }
  k.box(2.539, 0.671, 0.876, 10.558, 1.273, 0.892, blue, Fx.panel);
  k.box(2.539, 1.326, 0.869, 10.553, 0.134, 1.044, wood, Fx.woodgrain);
  for (let j = -2; j < 8; j++) {
    for (let n = 0; n < 4; n++) {
      const y = 0.227 + n * 0.293;
      k.box(j, y, 1.379, 0.925, 0.251, 0.116, j < 3 ? navy : red);
      k.box(j, y + 0.066, 1.456, 0.67, 0.05, 0.067, aluminum, Fx.chrome);
    }
    const c = colors[(j + 4) % colors.length];
    if (j % 2 === 0)
      for (const d of [-1, 1]) {
        k.post(j + d * 0.211, 1.397, 0.978, 0.104, 0.435, c, Fx.lacquer, 10);
        k.post(j + d * 0.211, 1.834, 0.978, 0.081, 0.088, cream, Fx.chrome, 8);
      }
    else {
      k.oval(j, 1.578, 0.964, 0.47, 0.354, 0.525, c, Fx.lacquer, 10, 6);
      for (let m = -1; m <= 1; m++)
        k.oval(j + 0.092 * m, 1.71 - 0.033 * Math.abs(m), 1.031, 0.055, 0.079, 0.232, navy, Fx.rubber, 7, 4);
      k.oval(j, 1.474, 1.156, 0.448, 0.069, 0.375, navy, Fx.chrome, 10, 4);
    }
  }
  for (let i = -9; i <= 9; i++) {
    const x = 2.59 + i * 0.542;
    const y = 2.447 - 0.097 * cos(i * 1.382);
    k.rod([x, 2.584, 0.576], [x, y - 0.298, 0.576], 0.035, aluminum, Fx.chrome);
    for (const d of [-1, 1])
      k.rod([x, y - 0.276, 0.576], [x + d * 0.093, y - 0.367, 0.576], 0.022, aluminum, Fx.chrome);
    k.rod([x, 2.511, 0.576], [x, 2.693, 0.576], 0.044, i % 2 ? red : lemon, Fx.lacquer);
  }
  for (let row = 0; row < 2; row++)
    for (let j = -1; j <= 1; j++) {
      const u = -5.318 + j * 1.841;
      k.local(u, 0.718 + 1.246 * row, 0.824, PI * 0.5, () => bicycle(k, colors[1 + j + row * 3], false));
      for (const d of [-1, 1]) k.box(u + d * 0.552, 0.691 + 1.246 * row, 0.655, 0.236, 0.068, 0.782, red);
    }
}
function rack(k: Kit, count: number) {
  k.box(0, 0.128, -0.36, count * 0.839, 0.193, 0.244, aluminum, Fx.chrome);
  for (let i = 0; i < count; i++) {
    const a = (i - (count - 1) * 0.5) * 0.848;
    if (i !== 1) k.local(a, 0.048, 0, 0.108 * sin(i), () => bicycle(k, colors[i % colors.length], i % 2 === 1));
    for (const d of [-1, 1]) k.post(a + d * 0.129, 0.123, -0.467, 0.034, 0.517, blue, Fx.chrome, 6);
    k.box(a, 0.627, -0.467, 0.299, 0.041, 0.06, blue, Fx.chrome);
  }
}
function airPump(k: Kit) {
  k.post(0, 0, 0, 0.267, 1.343, red, Fx.lacquer, 14);
  k.post(0, 1.314, 0, 0.251, 0.145, navy, Fx.lacquer, 14, 0.167);
  k.rod([0, 1.387, 0.162], [0, 1.387, 0.282], 0.247, navy, Fx.chrome, 14);
  k.rod([0, 1.387, 0.277], [0, 1.387, 0.297], 0.207, cream, Fx.paint, 16);
  k.rod([0, 1.387, 0.31], [0.158, 1.463, 0.31], 0.018, red, Fx.lacquer, 5);
  const p = (t: number): V => [0.121 + 0.601 * sin(PI * t * 0.515), 1.226 - 0.915 * sin(3.19 * t) - 0.514 * t, 0.077];
  for (let j = 0; j < 16; j++) k.rod(p(j / 16), p((j + 1) / 16), 0.027, navy, Fx.rubber, 6, 0.027, false);
  k.post(0.718, 0.683, 0.077, 0.04, 0.212, aluminum, Fx.chrome);
  raisedLetters(k, "AIR", 0, 0.822, 0.283, 0.118, cream, 1.051, Fx.lamp);
}
export function cycles(s: Scenery) {
  const { x, z } = freewheel;
  const g = new Grounds(s, x, z);
  const angle = -PI / 2;
  g.draw((k) => k.local(0, 0, 0, angle, () => shelter(k)));
  g.solid(-0.779, 0, 1.576, 16.228, 3.617);
  const shop = g.detail(
    0,
    0,
    97,
    (k) => {
      workshop(k);
      k.local(-5.278, 0, 3.416, 0, () => rack(k, 6));
      k.local(6.162, 0.04, 3.314, -0.189, () => airPump(k));
      k.local(4.339, 0.04, 3.399, PI * 0.5, () => bicycle(k, blue, true));
      k.local(-0.417, 0.033, 2.507, PI, () => person(k, 258916, "serve"));
      k.local(0, 0.559, 3.115, PI * 0.5, () => bicycle(k, red, false, true));
      k.box(0, 0.1, 3.156, 1.456, 0.128, 0.711, iron);
      k.post(0, 0.091, 3.114, 0.061, 0.783, blue, Fx.chrome);
      k.rod([-0.241, 0.891, 3.114], [0.231, 0.891, 3.114], 0.084, iron, Fx.chrome, 8);
      k.local(0, 0.559, 3.115, PI * 0.5, () => cycleWheel(k, 0.579));
    },
    angle,
  );
  for (const d of [-1, 1]) {
    g.solid(-4.798, d * 8.043, 0.289, 0.291, 3.525);
    g.solid(-1.319, d * 8.116, 2.241, 0.171, 3.109);
    g.lamp(-3.498, d * 4.279, 11.6, 0xffde95, 0.774);
    g.detail(-1.784, d * 6.933, 65, (k) => pot(k, 0, 0.024, 0, 0.816, 2618 + d, true));
  }
  g.solid(-3.005, -0.005, 1.331, 1.854, 1.797);
  g.solid(-3.481, -5.278, 1.889, 5.081, 1.173);
  g.solid(-3.372, 4.343, 0.763, 1.916, 1.124);
  g.solid(-3.324, 6.492, 0.666, 1.244, 1.671);
  g.guest(-4.679, 4.127, -1.704);
  g.guest(-4.881, 0.384, -1.177);
  g.finish(319);
  const wheel = new Kit();
  wheel.local(0, -0.336, 0, 0, () => cycleWheel(wheel, 0));
  wheel.box(0.006, 0.217, 0, 0.057, 0.093, 0.05, lemon, Fx.lamp);
  const rear = s.view.mesh(wheel);
  rear.position.set(x - 3.115, 0.895, z - 0.579);
  return (t: number) => {
    rear.visible = shop.mesh?.visible ?? false;
    if (rear.visible) rear.rotation.x = t * PI - 0.915 * sin(1.57 * t);
  };
}
