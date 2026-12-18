import type { Grounds } from "./grounds";
import { Fx, type Kit, type V } from "./kit";

const { sin, cos, PI } = Math;
const pearl = 0xffeac7,
  plum = 0x743442,
  ruby = 0xdc5949,
  blue = 0x156786,
  ink = 0x283b62,
  lit = 0xffd475,
  gold = 0xf4a129;

function crown(k: Kit, y: number, r: number, h: number, c: number) {
  k.post(0, y - 0.12, 0, r * 1.119, 0.186, plum, Fx.lacquer, 12);
  for (let i = 0; i < 6; i++) {
    const a = i / 6,
      b = (i + 1) / 6;
    const width = (t: number) => r * (0.037 + 1.061 * (1 - t) ** 1.283);
    k.post(0, y + a * h, 0, width(a), h / 6 + 0.023, c, Fx.roof, 12, width(b) * 0.917);
    k.post(0, y + a * h, 0, width(a) + 0.014, 0.051, i % 2 ? ink : gold, Fx.chrome, 12, width(a));
  }
  k.oval(0, y + h, 0, 0.213, 0.294, 0.212, lit, Fx.lamp, 10, 6);
  k.post(0, y + h + 0.084, 0, 0.032, 0.568, gold, Fx.chrome, 6);
  const pennant = (u: number, v: number): V => [
    r * u * 0.947,
    y + h + 0.63 - 0.36 * v * (1 - 0.917 * u),
    0.094 * sin(u * PI * 2),
  ];
  k.sheet(9, 2, pennant, (u) => (u < 0.17 ? pearl : ruby), Fx.silk);
}

function tower(k: Kit, h: number, c: number) {
  k.post(0, 1.253, 0, 0.523, 0.522, plum, Fx.marble, 10, 0.408);
  k.post(0, 1.681, 0, 0.376, h - 1.719, pearl, Fx.brick, 12);
  for (let j = 0; j < 6; j++) {
    k.local(0, h - 0.617, 0, (j * PI) / 3, () => {
      k.box(0, -0.081, 0.361, 0.174, 0.483, 0.085, plum, Fx.lacquer);
      k.oval(0, 0.151, 0.361, 0.176, 0.191, 0.088, plum, Fx.lacquer, 8, 5);
      k.box(0, -0.078, 0.408, 0.093, 0.423, 0.038, lit, Fx.lamp);
      k.oval(0, 0.119, 0.408, 0.102, 0.181, 0.049, lit, Fx.lamp, 8, 4);
    });
  }
  for (const y of [1.976, h - 1.063, h - 0.231]) k.post(0, y, 0, 0.406, 0.097, c, Fx.lacquer, 12);
  crown(k, h, 0.491, h * 0.295, c);
}

export function castleFountain(g: Grounds) {
  g.draw((k) => {
    k.post(0, 1.048, 0, 2.109, 0.522, plum, Fx.brick, 24, 1.964);
    k.post(0, 1.517, 0, 1.997, 0.247, pearl, Fx.marble, 24);
    k.post(0, 1.74, 0, 1.811, 1.159, 0xe9ab82, Fx.brick, 24);
    k.post(0, 2.794, 0, 1.849, 0.286, ruby, Fx.brick, 24);
    k.box(0, 4.301, 0, 2.419, 3.471, 2.417, pearl, Fx.brick);
    k.box(0, 5.846, 0, 2.737, 0.191, 2.734, plum, Fx.lacquer);
    k.box(0, 5.991, 0, 2.714, 0.133, 2.715, gold, Fx.chrome);
    for (let j = 0; j < 4; j++)
      k.local(0, 0, 0, (j * PI) / 2, () => {
        k.box(0, 2.124, 1.8, 0.741, 0.892, 0.086, plum, Fx.woodgrain);
        k.oval(0, 2.483, 1.789, 0.753, 0.742, 0.136, plum, Fx.woodgrain, 13, 7);
        for (const side of [-1, 1]) {
          k.box(0.09 * side, 2.294, 1.867, 0.041, 1.022, 0.049, gold, Fx.chrome);
          k.box(0.507 * side, 2.238, 1.731, 0.137, 1.172, 0.211, pearl, Fx.marble);
          k.box(0.591 * side, 4.168, 1.199, 0.32, 1.417, 0.116, plum, Fx.lacquer);
          k.box(0.591 * side, 4.124, 1.27, 0.224, 1.139, 0.076, lit, Fx.lamp);
          k.oval(0.591 * side, 4.741, 1.248, 0.232, 0.406, 0.101, lit, Fx.lamp, 9, 5);
          k.box(0.591 * side, 4.268, 1.335, 0.269, 0.059, 0.087, blue, Fx.lacquer);
        }
        k.box(0, 4.372, 1.232, 0.257, 1.685, 0.167, blue, Fx.lacquer);
        k.box(0, 4.338, 1.337, 0.134, 1.487, 0.076, lit, Fx.lamp);
        for (let i = -3; i <= 3; i++) k.box(i * 0.373, 5.498, 1.279, 0.214, 0.573, 0.194, ruby, Fx.brick);
        k.local(1.223, 0, 1.223, 0, () => tower(k, j % 2 === 0 ? 5.141 : 4.829, j % 2 ? blue : ruby));
      });
    k.post(0, 6.058, 0, 1.204, 0.474, blue, Fx.lacquer, 12, 0.831);
    k.post(0, 6.519, 0, 0.859, 0.551, pearl, Fx.marble, 12);
    crown(k, 7.024, 1.143, 2.124, blue);
    for (let i = 0; i < 12; i++) {
      const a = (i * PI) / 6;
      k.oval(0.867 * sin(a), 6.735, 0.867 * cos(a), 0.143, 0.211, 0.142, gold, Fx.chrome, 7, 5);
    }
  });
}
