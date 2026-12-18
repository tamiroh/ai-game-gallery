import { type Kit, type V, Fx } from "./kit";
import { star } from "./postcard";
import { raisedLetters } from "./raised-letters";
import { sodaTints } from "./soft-serve";
import { diner } from "./soda-sites";
const { PI, sin, cos } = Math;
const { deep, mint, pearl, berry, soda, gold, cherry, ink } = sodaTints;

function palm(k: Kit, x: number, size: number, tilt: number) {
  const top = x + tilt;
  k.sheet(
    1,
    9,
    (u, t) => [x + tilt * t * (1.761 - 0.761 * t) + (0.204 - 0.13 * t) * (u - 0.5), 0.704 + size * t, 0.19],
    () => ink,
    Fx.washi,
    1,
  );
  for (let j = 0; j < 9; j++) {
    const a = (j - 4.21) * 0.481;
    const l = 0.763 + 0.17 * sin(j * 2.463);
    k.sheet(
      1,
      10,
      (u, t): V => [
        top + sin(a) * l * t - 0.132 * (u - 0.5) * cos(a) * sin(PI * t),
        size + 0.696 + l * (cos(a) * 0.886 * t - 0.678 * t * t) + 0.241 * (u - 0.5) * sin(a) * sin(PI * t),
        0.205 + j * 0.002,
      ],
      () => (j % 4 === 0 ? deep : ink),
      Fx.washi,
    );
  }
}
function sunset(k: Kit) {
  k.box(0, 1.991, 0, 13.191, 2.869, 0.056, deep, Fx.panel);
  k.box(0, 1.991, 0.035, 13.033, 2.683, 0.034, pearl, Fx.lacquer);
  const shades = [0xffb553, 0xf88b5b, 0xe25068, 0xb5497c, 0x7a437e, 0x53407b, 0x3d3771];
  for (let i = 0; i < 7; i++) k.front(0, 1.588 + i * 0.258, 0.078, 12.781, 0.26, shades[i], Fx.washi);
  k.rod([0, 1.858, 0.093], [0, 1.858, 0.102], 1.162, 0xffee9d, Fx.washi, 48);
  for (let j = 0; j < 5; j++)
    k.front(0, 1.503 + j * 0.154, 0.113, 2.417, 0.083 - 0.014 * j, shades[Math.floor(0.599 * j)], Fx.washi);
  for (const dir of [-1, 1]) {
    for (let j = 0; j < 11; j++) {
      const x = dir * (1.319 + 0.451 * j),
        h = 0.194 + 0.475 * (0.5 + 0.5 * sin(dir * j * 7.46));
      k.front(x, 1.41 + h * 0.477, 0.12, 0.483, h, 0x613378, Fx.washi);
      for (let i = 0; i < Math.floor(6 * h); i++)
        k.front(x + 0.122 * dir, 1.529 + i * 0.147, 0.13, 0.077, 0.084, berry, Fx.washi);
    }
    for (let i = 0; i < 3; i++) {
      const x = (4.133 - i * 0.614) * dir,
        y = 2.674 - 0.184 * (i % 2);
      star(k, x, y, 0.14, 0.061 + 0.037 * i, pearl, Fx.paint);
    }
  }
  k.front(0, 1.074, 0.142, 12.784, 0.814, soda, Fx.washi);
  for (let j = 0; j < 6; j++) {
    const l = 2.513 - 0.217 * j;
    k.front(0.194 * sin(j * 8.426), 1.391 - 0.131 * j, 0.15, l, 0.073 - 0.007 * j, j % 2 ? gold : pearl, Fx.washi);
  }
  for (const side of [-1, 1]) {
    for (let j = 0; j < 19; j++)
      k.front(
        side * (1.639 + 0.239 * j),
        1.068 + 0.319 * sin(3.447 * j + side),
        0.163,
        0.298 + 0.136 * cos(j * 3.43),
        0.024,
        j % 3 ? mint : deep,
        Fx.paint,
      );
    palm(k, 5.664 * side, 2.129, -0.612 * side);
    palm(k, 5.019 * side, 1.572, -0.741 * side);
  }
  k.box(0, 1.937, 0.25, 7.637, 0.858, 0.071, ink, Fx.panel);
  for (const s of [-1, 1]) {
    k.box(0, 1.937 + s * 0.398, 0.307, 7.697, 0.027, 0.029, cherry, Fx.lamp);
    star(k, 3.376 * s, 1.918, 0.322, 0.191, gold, Fx.lamp, 5);
    k.box(s * 6.098, 3.504, 0.271, 0.347, 0.066, 0.603, deep, Fx.panel);
    k.box(s * 6.1, 3.442, 0.468, 0.285, 0.069, 0.121, mint, Fx.lamp);
  }
  raisedLetters(k, "PEARL HEIGHTS", 0, 1.951, 0.322, 0.47, pearl, 1.015, Fx.lamp);
}
export function pearlMural(k: Kit) {
  k.local(0, 0, -diner.d - 0.231, PI, () => sunset(k));
}
