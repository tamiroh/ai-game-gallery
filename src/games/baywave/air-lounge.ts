import { airWaitingRoom } from "./air-waiting";
import type { Grounds } from "./grounds";
import { glazing } from "./glasshouse";
import { Fx, Kit, type V } from "./kit";
import { TAU } from "./map";
import { raisedLetters } from "./raised-letters";
import { cream, railColor } from "./scenery";

const { sin, cos, PI, abs } = Math;
const blue = 0x285995,
  green = 0x10a7ac,
  tomato = 0xec4d2a,
  yellow = 0xffba36,
  indigo = 0x133553,
  light = 0xffdb9b;
const point = (a: number, h: number, d: number): V => [d * sin(a), h, d * cos(a)];
function annulus(k: Kit, r: number, y: number, s: number, h: number, c: number, fx = Fx.lacquer) {
  for (let j = 0; j < 48; j++) {
    const a = (TAU * j) / 48,
      b = a + PI / 24;
    k.quad(point(a, y, r), point(a, h, s), point(b, h, s), point(b, y, r), c, fx);
  }
}
export function medallion(k: Kit, h: number) {
  k.rod([0, 0, -0.079], [0, 0, 0.118], h * 0.986, indigo, Fx.panel, 24);
  k.rod([0, 0, 0.102], [0, 0, 0.185], h * 0.903, cream, Fx.paint, 24);
  k.rod([0, 0, 0.16], [0, 0, 0.218], h * 0.748, tomato, Fx.lacquer, 24);
  k.box(0, 0, 0.266, h * 0.751, h * 0.182, 0.094, cream, Fx.lamp);
  for (const d of [-1, 1]) {
    k.box(d * 0.308 * h, 0, 0.276, h * 0.187, h * 0.941, 0.09, cream, Fx.lamp);
    for (let j = 0; j < 3; j++) {
      const w = h * (1.868 - 0.36 * j);
      k.box(d * (h * 0.926 + w * 0.497), h * (0.337 - 0.351 * j), 0, w, 0.217 * h, 0.174, j ? cream : yellow, Fx.lamp);
    }
  }
}
function top(k: Kit, glass: Kit) {
  annulus(k, 12.124, 4.899, 8.654, 4.219, cream, Fx.white);
  annulus(k, 8.654, 4.219, 4.49, 4.461, cream, Fx.white);
  annulus(k, 4.49, 4.461, 3.814, 4.454, blue);
  annulus(k, 3.814, 4.454, 3.814, 5.866, indigo);
  annulus(k, 3.814, 5.866, 6.611, 5.231, green);
  annulus(k, 6.611, 5.231, 9.653, 5.179, cream);
  annulus(k, 9.653, 5.179, 12.124, 5.333, tomato);
  annulus(k, 12.124, 5.333, 12.124, 4.899, tomato);
  annulus(k, 12.14, 5.218, 12.14, 5.048, light, Fx.lamp);
  annulus(k, 4.397, 4.419, 4.148, 4.413, light, Fx.lamp);
  annulus(k, 4.464, 5.784, 4.464, 6.113, cream);
  annulus(k, 4.467, 6.113, 4.467, 5.781, blue);
  annulus(k, 4.447, 6.047, 3.789, 6.047, cream);
  for (let j = 0; j < 24; j++) {
    const a = (j * TAU) / 24,
      b = a + PI / 12;
    const p = (a: number, i: number) => point(a, 5.878 + 2.481 * sin((i * PI) / 14), 3.827 * cos((i * PI) / 14));
    for (let i = 0; i < 7; i++) {
      glass.quad(p(a, i), p(b, i), p(b, i + 1), p(a, i + 1), 0xffffff, Fx.glass);
      k.rod(p(a, i), p(a, i + 1), 0.044, j % 6 === 0 ? tomato : cream, Fx.lacquer, 6, 0.041, false);
      if (i === 3) k.rod(p(a, i), p(b, i), 0.083, green, Fx.lacquer, 7);
    }
    k.rod(point(a, 4.829, 12.051), point(a, 4.181, 8.588), 0.064, railColor, Fx.chrome, 6);
    k.rod(point(a, 4.181, 8.588), point(a, 4.449, 4.482), 0.082, railColor, Fx.chrome, 6);
    k.oval(...point(a, 4.577, 11.293), 0.408, 0.187, 0.431, j % 3 === 0 ? 0x7ffff9 : light, Fx.lamp, 8, 5);
    k.post(3.91 * sin(a), 5.746, 3.91 * cos(a), 0.061, 0.364, blue, Fx.paint, 6);
  }
  k.post(0, 8.186, 0, 0.617, 0.281, indigo, Fx.chrome, 16, 0.337);
  k.post(0, 8.451, 0, 0.091, 2.689, cream, Fx.paint, 8, 0.044);
  k.oval(0, 11.177, 0, 0.268, 0.373, 0.283, 0xff5538, Fx.lamp, 8, 6);
  k.rod([0, 6.13, 0], [0, 8.455, 0], 0.053, indigo, Fx.chrome, 6);
  for (let j = 0; j < 4; j++) {
    const a = (j * PI) / 2;
    k.local(0, 0, 0, a, () => {
      k.local(0, 6.824, 6.664, 0, () => medallion(k, 1.461));
      for (const d of [-1, 1]) {
        k.post(d * 0.431, 5.181, 6.611, 0.086, 0.871, indigo, Fx.chrome);
        for (const sign of [-1, 1]) {
          k.rod([d * 0.408, 6.161, 6.601], [d * 0.404, 5.173, 6.675 + sign * 1.267], 0.063, railColor, Fx.chrome, 6);
        }
      }
      k.box(0, 4.091, 10.131, 7.593, 1.188, 0.466, indigo, Fx.panel);
      k.box(0, 3.481, 10.136, 7.712, 0.078, 0.477, yellow, Fx.lamp);
      for (const d of [-1, 1])
        k.local(0, 4.073, 10.423 - (d < 0 ? 0.578 : 0), d < 0 ? PI : 0, () => {
          const label = d > 0 ? "HARBOR AIR" : j === 3 ? "FLIGHTS" : "EXIT";
          raisedLetters(k, label, 0, 0, 0.035, 0.533, cream, 1.012, Fx.lamp);
        });
    });
  }
}
function wall(g: Grounds, k: Kit, glass: Kit, a: number) {
  const p = (i: number, y: number, r = 8.493) => point(a + 0.366 + (i * (PI / 2 - 0.732)) / 8, y, r);
  for (let i = 0; i < 8; i++) {
    glass.quad(p(i, 0.604), p(i + 1, 0.604), p(i + 1, 4.289), p(i, 4.289), 0xffffff, Fx.glass);
    for (const [h, r, c] of [
      [0.33, 0.331, blue],
      [0.694, 0.091, cream],
      [1.072, 0.062, tomato],
      [3.21, 0.062, cream],
      [3.914, 0.328, blue],
    ]) {
      k.rod(p(i, h), p(i + 1, h), r, c, Fx.lacquer, 9, r, false);
    }
    const [x, , z] = p(i, 0),
      [x1, , z1] = p(i + 1, 0);
    g.solid(0.5 * (x + x1), 0.5 * (z + z1), abs(x - x1) + 0.437, abs(z - z1) + 0.441, 4.318);
  }
  for (let i = 0; i <= 8; i++) {
    const [x, , z] = p(i, 0);
    k.post(x, 0.081, z, i % 2 ? 0.052 : 0.116, 4.157, i % 2 ? railColor : cream, Fx.chrome, 8);
    if (i === 0 || i === 8) {
      const sign = i === 8 ? 1 : -1;
      k.post(x, 0.052, z, 0.291, 4.317, tomato, Fx.lacquer, 9, 0.531);
      k.post(x, 0.069, z, 0.409, 0.711, indigo, Fx.panel, 9, 0.373);
      k.post(x, 0.711, z, 0.391, 0.161, yellow, Fx.chrome, 9);
      k.rod([x, 1.864, z], point(a + PI / 4 + 0.469 * sign, 4.661, 11.573), 0.141, tomato, Fx.lacquer, 8, 0.316);
      k.rod([x, 2.564, z], point(a + PI / 4 + 0.394 * sign, 4.183, 6.231), 0.154, blue, Fx.lacquer, 8, 0.213);
      k.oval(...p(i, 3.364, 9.053), 0.496, 0.502, 0.529, light, Fx.lamp, 9, 5);
    }
  }
}
function floor(k: Kit) {
  k.post(0, 0.013, 0, 11.934, 0.031, 0xc1aa8d, Fx.tile, 48);
  k.post(0, 0.044, 0, 9.883, 0.018, 0x41627b, Fx.stone, 48);
  k.post(0, 0.061, 0, 8.487, 0.016, 0xe4d4b2, Fx.marble, 48);
  k.post(0, 0.077, 0, 3.334, 0.014, green, Fx.tile, 48);
  k.post(0, 0.089, 0, 3.039, 0.011, cream, Fx.paint, 48);
  k.post(0, 0.098, 0, 2.883, 0.007, blue, Fx.stone, 48);
  for (let i = 0; i < 4; i++)
    k.local(0, 0, 0, (i * PI) / 2, () => {
      k.flat(0, 0.082, 6.369, 5.239, 6.039, 0x95b8b6, Fx.tile);
      k.flat(0, 0.071, 10.486, 5.214, 2.473, cream, Fx.concrete);
      k.flat(0, 0.077, 11.594, 4.363, 0.171, tomato);
      for (const d of [-1, 1]) k.flat(2.342 * d, 0.086, 7.51, 0.093, 8.773, yellow);
    });
  k.flat(0, 0.113, 0, 2.388, 0.519, cream);
  for (const d of [-1, 1]) k.flat(1.058 * d, 0.114, 0, 0.482, 3.114, cream);
}
export function airLounge(g: Grounds) {
  const panes = new Kit();
  g.draw((k) => {
    floor(k);
    top(k, panes);
    for (let i = 0; i < 4; i++) wall(g, k, panes, (i * PI) / 2);
  });
  glazing(g, panes);
  for (const d of [-1, 1])
    for (const v of [-1, 1]) {
      g.lamp(d * 5.183, v * 5.193, 9.621, 0xffbb81, 0.341);
    }
  g.solid(0, 0, 16.867, 16.843, 2.713, 4.087);
  g.lamp(0, 0, 10.621, 0x96f8ff, 0.237);
  airWaitingRoom(g);
  g.finish(563);
}
