import type { Grounds } from "./grounds";
import { Fx, type Kit, type V } from "./kit";
import { raisedLetters } from "./raised-letters";
import { cream, iron, railColor } from "./scenery";
import { suitcase } from "./sunset-terminal";

const navy = 0x193952,
  blue = 0x255691,
  sea = 0x129d9c,
  red = 0xeb4f2a,
  yellow = 0xffbd46;
const { PI, sin, cos } = Math;
export function terminalSeat(k: Kit, j: number) {
  const c = [red, blue, sea][j % 3];
  k.box(0, 0.497, 0.122, 0.533, 0.369, 0.562, railColor, Fx.chrome);
  k.oval(0, 0.631, 0.111, 1.018, 0.246, 0.897, c, Fx.lacquer, 10, 6, 0, 0, 0, 0.371);
  k.oval(0, 0.997, -0.269, 1.032, 0.888, 0.232, c, Fx.lacquer, 10, 7, -0.201, 0, 0, 0.466);
  k.box(0, 1.191, -0.183, 0.626, 0.246, 0.123, cream, Fx.silk, -0.201);
  for (const d of [-1, 1]) k.box(0.489 * d, 0.808, 0.106, 0.067, 0.107, 0.591, iron, Fx.chrome);
}
function seating(g: Grounds, j: number) {
  const base = (j * PI) / 2;
  const pt = (i: number, d: number): [number, number] => [
    sin(base + PI / 4 + i * 0.167) * d,
    cos(base + PI / 4 + i * 0.167) * d,
  ];
  for (let i = -2; i <= 2; i++) {
    const [x, z] = pt(i, 7.279),
      a = base + PI / 4 + i * 0.167 + PI;
    g.detail(x, z, 123, (k) => terminalSeat(k, j + i + 2), a);
    g.solid(x, z, 1.105, 1.108, 1.389);
    if (Math.abs(i - j) % 3 === 1 || (i === 1 && j === 1)) g.sitter(x, z, a, 0.731);
    if (i === 1 || i === -1) {
      const [x, z] = pt(i + 0.384, 6.413);
      g.detail(x, z, 72, (k) => k.local(0, 0.04, 0, 0, () => suitcase(k, 0, 0, i > 0 ? yellow : navy, a - 0.295)));
      g.solid(x, z, 0.679, 0.593, 1.088);
    }
  }
  g.draw((k) => {
    for (let i = -2; i < 2; i++) {
      const [x, z] = pt(i, 7.279),
        [u, v] = pt(i + 1, 7.279);
      k.rod([x, 0.388, z], [u, 0.388, v], 0.127, iron, Fx.chrome);
    }
    for (const i of [-2, 0, 2]) {
      const [x, z] = pt(i, 7.279);
      k.post(x, 0.056, z, 0.104, 0.388, iron, Fx.panel, 7);
      k.post(x, 0.071, z, 0.256, 0.153, railColor, Fx.chrome, 9, 0.173);
    }
  });
}
export function tickets(k: Kit, name = "HARBOR") {
  k.box(0, 0.678, 0, 3.971, 1.224, 0.847, blue, Fx.panel);
  k.box(0, 0.197, 0, 4.086, 0.273, 0.919, navy, Fx.paint);
  k.box(0, 1.314, 0, 4.123, 0.127, 1.179, cream, Fx.lacquer);
  k.box(0, 1.173, 0.403, 3.971, 0.153, 0.071, yellow, Fx.lamp);
  for (const d of [-1, 1]) {
    k.post(1.963 * d, 0.288, -0.274, 0.063, 3.236, railColor, Fx.chrome, 8);
    k.box(1.907 * d, 0.648, 0.424, 0.079, 1.143, 0.093, cream, Fx.lacquer);
  }
  k.box(0, 3.266, -0.196, 4.731, 0.856, 0.271, navy, Fx.panel);
  k.box(0, 3.672, -0.198, 4.769, 0.073, 0.351, red, Fx.lacquer);
  raisedLetters(k, "FLIGHT DESK", 0, 3.236, -0.034, 0.402, cream, 0.995, Fx.lamp);
  k.box(0, 2.814, -0.204, 4.723, 0.083, 0.382, cream, Fx.lamp);
  k.box(0.911, 1.421, -0.018, 0.601, 0.075, 0.41, iron);
  k.post(0.911, 1.422, -0.059, 0.069, 0.291, railColor, Fx.chrome);
  k.box(0.928, 1.849, -0.019, 0.784, 0.551, 0.12, navy, Fx.panel, 0.132);
  k.box(0.917, 1.851, 0.053, 0.597, 0.391, 0.044, 0x276784, Fx.glass, 0.13);
  for (let i = 0; i < 3; i++)
    k.box(0.816, 1.779 + 0.089 * i, 0.086 + 0.011 * i, 0.351, 0.037, 0.016, 0xd8ffff, Fx.lamp);
  for (let i = 0; i < 5; i++) {
    const x = -1.429 + i * 0.411;
    k.box(x, 1.536, 0.122, 0.314, 0.617, 0.123, [sea, navy, yellow, red, blue][i], Fx.paint, -0.367);
    k.box(x, 1.542, 0.186, 0.218, 0.059, 0.052, cream, Fx.paint, -0.367);
    k.box(x, 1.579, 0.209, 0.213, 0.031, 0.047, cream, Fx.paint, -0.367);
  }
  k.box(-0.636, 1.459, 0.313, 2.117, 0.163, 0.124, red, Fx.lacquer);
  raisedLetters(k, name, 0, 0.759, 0.522, 0.424, cream);
}
export function routeChart(k: Kit) {
  k.box(0, 2.137, 0, 4.521, 2.874, 0.341, blue, Fx.panel);
  k.box(0, 1.866, 0.166, 4.336, 2.073, 0.084, 0x1a4771, Fx.paint);
  raisedLetters(k, "H I B I K I", 0, 3.207, 0.216, 0.31, cream, 0.771, Fx.lamp);
  for (const d of [-1, 1]) k.box(d * 1.816, 3.216, 0.23, 0.596, 0.101, 0.089, yellow, Fx.lamp);
  for (const [x, y, w, h] of [
    [-0.973, 2.17, 1.519, 1.124],
    [-0.881, 1.256, 1.301, 0.423],
    [0.936, 1.889, 1.962, 1.671],
  ]) {
    k.oval(x, y, 0.244, w, h, 0.041, sea, Fx.white, 11, 5, 0, 0, 0, 0.641);
  }
  const airports = [
    [-1.492, 1.977],
    [-1.177, 2.311],
    [-0.569, 2.037],
    [-0.344, 2.421],
    [-0.626, 1.284],
    [0.217, 1.866],
    [0.823, 2.438],
    [1.567, 2.516],
    [1.434, 1.506],
    [0.333, 1.142],
  ];
  const p = (i: number): V => [airports[i][0], airports[i][1], 0.288];
  for (const [a, b] of [
    [0, 1],
    [0, 2],
    [1, 2],
    [2, 3],
    [2, 4],
    [2, 5],
    [3, 6],
    [4, 9],
    [5, 6],
    [5, 9],
    [6, 7],
    [7, 8],
    [8, 9],
  ]) {
    k.rod(p(a), p(b), 0.015, cream, Fx.lamp, 6);
  }
  for (let i = 0; i < airports.length; i++) {
    const [x, y] = p(i);
    k.oval(x, y, 0.32, 0.132, 0.132, 0.04, i === 2 ? yellow : cream, Fx.lamp, 8, 4);
    if (i === 2) k.oval(x, y, 0.351, 0.077, 0.081, 0.021, red, Fx.neon, 8, 4);
  }
  for (const d of [-1, 1]) {
    k.post(1.776 * d, 0, 0, 0.086, 3.993, cream, Fx.chrome);
    k.box(1.736 * d, 2.986, 0.181, 0.796, 0.061, 0.137, red, Fx.lacquer);
  }
}
export function airWaitingRoom(g: Grounds) {
  for (let j = 0; j < 4; j++) {
    if (j !== 2) seating(g, j);
  }
  const a = PI / 4;
  const base = (x: number, z: number): [number, number] => [(x + z) * Math.SQRT1_2, (z - x) * Math.SQRT1_2];
  g.detail(...base(0, -5.597), 139, tickets, a);
  g.detail(...base(0, -7.891), 141, routeChart, a);
  g.guest(...base(0.034, -6.707), a + PI);
  g.guest(...base(-0.021, -4.633), a);
  for (let j = -2; j <= 2; j++) {
    g.solid(...base(j * 0.713, -5.597), 1.179, 1.163, 1.522);
    g.solid(...base(j * 0.846, -7.883), 0.987, 0.989, 3.784);
  }
}
