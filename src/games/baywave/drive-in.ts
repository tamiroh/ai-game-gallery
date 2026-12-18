import { type Grounds } from "./grounds";
import { type Kit, Fx, type V } from "./kit";
import { star } from "./postcard";
import { raisedLetters } from "./raised-letters";
import { sodaTints } from "./soft-serve";
import { carhopLane, sodaSquare } from "./soda-sites";

const { PI, sin, cos } = Math;
const { mint, gold, pearl, deep, ink, cherry, cranberry, steel, soda } = sodaTints;
const a = carhopLane.x - sodaSquare.x;
function court(k: Kit) {
  const stone = 0xe8d1ad;
  k.flat(-13.631, 0.016, 0, 19.763, 18.892, deep, Fx.tile);
  k.flat(-13.631, 0.026, 0, 19.567, 18.68, stone, Fx.tile);
  k.flat(-13.631, 0.032, 0, 19.372, 18.466, 0x51607a, Fx.track);
  k.flat(5.462, 0.019, 0, 7.931, 3.487, deep, Fx.tile);
  k.flat(5.451, 0.028, 0, 7.94, 3.268, 0xe7ceab, Fx.tile);
  for (const d of [-1, 1]) {
    k.flat(a, 0.038, d * 5.667, 7.781, 4.196, pearl, Fx.marking);
    k.flat(a, 0.043, d * 5.667, 7.537, 3.997, ink, Fx.track);
    k.flat(a + 0.111 * d, 0.047, d * 5.661, 6.719, 3.686, 0x3c435d, Fx.track);
    for (let i = 0; i < 10; i++) {
      const u = -6.077 - i * 0.249;
      k.flat(u, 0.043, 7.022 * d, 0.147, 2.139, i % 2 ? pearl : gold, Fx.marking);
    }
    k.flat(4.936, 0.021, d * 5.947, 2.023, 0.873, deep, Fx.tile);
    k.flat(4.936, 0.028, d * 5.947, 1.913, 0.716, stone, Fx.porcelain);
    for (let i = 0; i < 10; i++) {
      k.local(3.544, 0.027, d * (2.682 + 0.748 * i), PI / 4, () =>
        k.flat(0, 0, 0, 0.294, 0.294, i % 2 ? cranberry : soda, Fx.porcelain),
      );
    }
    for (let j = 0; j < 2; j++) k.flat(8.149 + j * 0.687, 0.041, d * 1.579, 0.308, 0.303, cherry, Fx.porcelain);
  }
  for (let j = 0; j < 5; j++) {
    k.local(2.891 + 1.441 * j, 0.036, 0, PI / 4, () =>
      k.flat(0, 0, 0, 0.697, 0.697, j % 2 === 0 ? soda : cherry, Fx.porcelain),
    );
  }
  k.post(a, 0.031, 0, 1.576, 0.008, pearl, Fx.paint, 32);
  k.post(a, 0.038, 0, 1.472, 0.008, cherry, Fx.paint, 32);
  for (let j = 0; j < 10; j++) {
    const p = (i: number): V => {
      const r = i % 2 ? 0.611 : 1.322;
      return [a + r * sin((i * PI) / 5), 0.052, r * cos((i * PI) / 5)];
    };
    k.tri([a, 0.052, 0], p(j), p(j + 1), j % 2 ? pearl : gold, Fx.marking);
  }
  k.post(-20.906, 0.031, 0, 2.358, 0.016, pearl, Fx.porcelain, 28);
  k.post(-20.906, 0.044, 0, 2.21, 0.012, soda, Fx.porcelain, 28);
}
function neonArrow(k: Kit) {
  k.post(0, 0.04, 0, 0.316, 0.147, deep, Fx.rubber, 16);
  k.post(0, 0.138, 0, 0.187, 4.116, cherry, Fx.lacquer, 13, 0.141);
  for (let j = 0; j < 4; j++) k.post(0, 0.287 + j * 0.416, 0, 0.208, 0.073, steel, Fx.chrome, 12);
  k.oval(0, 4.829, 0, 1.676, 1.676, 0.408, deep, Fx.lacquer, 26, 10);
  k.oval(0, 4.055, 0, 4.291, 1.286, 0.337, cherry, Fx.lacquer, 24, 11, 0, 0, 0, 0.318);
  for (const d of [-1, 1])
    k.local(0, 0, 0, d > 0 ? 0 : PI, () => {
      k.ring(0, 4.829, 0.118, 0.75, 0.044, mint, Fx.lamp, 26);
      star(k, 0, 5.032, 0.208, 0.491, gold, Fx.lamp, 5);
      raisedLetters(k, "DRIVE IN", 0, 4.091, 0.209, 0.472, pearl, 1.012, Fx.lamp);
      for (let i = -8; i <= 8; i++) {
        k.rod([i * 0.21, 3.602, 0.143], [i * 0.21, 3.602, 0.228], 0.041, gold, Fx.lamp, 7);
      }
    });
  for (const j of [-1, 1]) k.box(0.377 * j, 2.942, 0, 1.122, 0.182, 0.382, deep, Fx.lacquer, 0, 0, 0.697 * j);
  for (let i = 0; i < 5; i++) {
    for (const s of [-1, 1]) {
      const u = (0.088 + i * 0.16) * s,
        h = 2.696 + 0.133 * i;
      k.rod([u, h, -0.219], [u, h, 0.219], 0.076, gold, Fx.lamp, 8);
    }
  }
}

export function driveIn(g: Grounds) {
  g.draw(court);
  for (const d of [-1, 1]) {
    g.tree(5.041, 7.983 * d, 7.491, d < 0 ? 4 : 2);
    g.tree(22.651, 8.118 * d, 6.384, 3);
    g.tree(-22.196, 8.478 * d, 7.488, d < 0 ? 3 : 1);
    if (d < 0) g.tree(-19.263, -8.217, 6.439, 2);
    g.post(-17.985, 4.127 * d, deep, d < 0 ? 0xffcc89 : 0xaceeea, 4.618);
    g.post(4.82, 4.141 * d, soda, 0xffc571, 3.862);
    g.lamp(-11.287, 5.651 * d, 6.323, d < 0 ? 0xffbc86 : 0x61fade, 0.571);
    g.seat(-21.452, 5.169 * d, PI * 0.5);
    g.planter(-22.645, 5.158 * d, 1.236, 3.533, cherry, true);
    g.planter(4.946, d * 5.921, 1.626, 0.703, soda, true);
    g.planter(22.387, 4.353 * d, 1.208, 4.227, deep, true);
  }
  g.guest(-6.928, 5.479, 1.357, 0.034, "camera");
  g.guest(-7.931, 6.869, 1.594, 0.033);
  g.sitter(-21.451, -5.021, PI * 0.5);
  g.detail(-6.621, -5.719, 197, neonArrow, 1.062);
  g.solid(-6.621, -5.719, 0.572, 0.571, 4.647);
  g.lamp(-6.621, -5.719, 8.423, 0xff914e, 0.778);
}
