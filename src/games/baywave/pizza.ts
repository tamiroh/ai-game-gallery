import type { Grounds } from "./grounds";
import { Fx, type Kit, type V, tone } from "./kit";
import { TAU } from "./map";
import { cream, wood } from "./scenery";
import type { Vapour } from "./steam";

const { cos, sin, PI } = Math;
const gold = 0xe6a239,
  red = 0xdb3a1a,
  crust = 0xbf6829,
  iron = 0x403238,
  clay = 0xb64429;
const herb = 0x67a319,
  cheese = 0xffd977,
  snow = 0xfff5ca;

export function pizza(k: Kit, x: number, y: number, z: number, style: number) {
  k.local(x, y, z, style * 1.919, () => {
    k.post(0, 0, 0, 0.313, 0.019, wood, Fx.woodgrain, 18);
    k.post(0, 0.019, 0, 0.262, 0.047, gold, Fx.paint, 19, 0.279);
    k.post(0, 0.064, 0, 0.248, 0.011, red, Fx.lacquer, 22);
    k.post(0, 0.074, 0, 0.222, 0.007, style === 1 ? 0xffba54 : cheese, Fx.paint, 21, 0.227);
    for (let i = 0; i < 20; i++) {
      const a = (TAU * i) / 20;
      k.oval(
        0.26 * sin(a),
        0.065 + 0.004 * sin(5 * a),
        0.26 * cos(a),
        0.109,
        0.057,
        0.052,
        tone(i % 4 === 0 ? crust : gold, 1 + 0.124 * sin(8 * a)),
        Fx.paint,
        7,
        4,
        0,
        a,
      );
    }
    for (let j = 0; j < 11; j++) {
      const a = 2.4 * j;
      const r = 0.198 * Math.sqrt((j + 0.646) / 11);
      const p = sin(a) * r,
        q = cos(a) * r;
      if (style === 1 || j % 3 === 0) {
        k.post(p, 0.08, q, 0.041, 0.009, j % 2 ? red : 0xc33216, Fx.lacquer, 9);
        for (const s of [-1, 1]) k.oval(p + 0.018 * s, 0.09, q + 0.008, 0.017, 0.007, 0.013, 0xe98558, Fx.paint, 5, 3);
      } else k.oval(p, 0.085, q, 0.081, 0.023, 0.066, snow, Fx.porcelain, 8, 4, 0, a);
      if (j % 3 === 2 || style === 2) {
        k.oval(p + 0.031, 0.103, q - 0.027, 0.038, 0.017, 0.077, herb, Fx.leaf, 6, 4, 0.27, a, 0.37);
        k.oval(p + 0.017, 0.104, q - 0.026, 0.043, 0.023, 0.064, 0x488231, Fx.leaf, 6, 4, 0, -a, -0.22);
      }
    }
    if (style !== 1)
      for (let i = 0; i < 6; i++) {
        const a = (TAU * i) / 6;
        k.post(0.172 * cos(a), 0.088, 0.172 * sin(a), 0.021, 0.014, iron, Fx.paint, 7);
        k.post(0.172 * cos(a), 0.102, 0.172 * sin(a), 0.01, 0.003, gold, Fx.paint, 6);
      }
  });
}
export function carafe(k: Kit, x: number, y: number, z: number, c: number) {
  k.post(x, y, z, 0.062, 0.221, c, Fx.lacquer, 9);
  k.post(x, y + 0.066, z, 0.064, 0.106, cream, Fx.panel, 9);
  k.post(x, y + 0.093, z, 0.065, 0.033, clay, Fx.paint, 9);
  k.post(x, y + 0.22, z, 0.062, 0.058, c, Fx.lacquer, 9, 0.029);
  k.post(x, y + 0.273, z, 0.029, 0.085, c, Fx.lacquer, 8);
  k.post(x, y + 0.342, z, 0.034, 0.036, gold, Fx.chrome, 8);
}
function firebox(k: Kit) {
  k.post(0, 0.023, 0, 1.274, 0.962, clay, Fx.brick, 24);
  k.post(0, 0.933, 0, 1.291, 0.131, iron, Fx.stone, 24);
  k.oval(0, 1.086, 0, 2.511, 3.037, 2.392, 0xd99144, Fx.brick, 26, 13);
  k.rod([0, 1.419, 0.973], [0, 1.419, 1.34], 0.872, clay, Fx.brick, 24);
  k.box(0, 1.093, 1.172, 1.731, 0.661, 0.369, clay, Fx.brick);
  k.rod([0, 1.377, 1.323], [0, 1.377, 1.392], 0.681, iron, Fx.stone, 24);
  k.box(0, 1.21, 1.403, 1.36, 0.42, 0.216, iron, Fx.stone);
  k.box(0, 0.994, 1.28, 2.082, 0.186, 1.219, 0xd3936f, Fx.cutStone);
  k.sheet(
    17,
    3,
    (u, v) => {
      const x = 2 * u - 1,
        arch = 0.336 + 0.394 * Math.sqrt(1 - x * x);
      return [x * 0.594, 1.076 + v * arch, 1.527 - 0.014 * x * x];
    },
    () => 0xff8624,
    Fx.kiln,
    1,
    1.124,
    1.132,
    0,
    0.133,
  );
  for (let j = -7; j < 7; j++) {
    const a = ((j + 0.5) * PI) / 14;
    const p = (t: number): V => [0.611 * sin(t), 1.411 + 0.433 * cos(t), 1.549];
    k.rod(p(a - PI / 28), p(a + PI / 28), 0.064, iron, Fx.stone, 7, 0.064, false);
  }
  for (let i = -6; i <= 6; i++) {
    const a = (PI * i) / 13;
    k.box(
      0.757 * sin(a),
      1.369 + 0.757 * cos(a),
      1.479,
      0.178,
      0.217,
      0.154,
      i === 0 ? cream : i % 2 ? 0xf39c53 : 0xc85831,
      Fx.stone,
      0,
      0,
      -a,
    );
  }
  for (const d of [-1, 1]) k.box(0.754 * d, 1.241, 1.44, 0.214, 0.356, 0.236, clay, Fx.brick);
  k.post(0, 2.316, 0, 0.519, 0.479, iron, Fx.panel, 16, 0.411);
  k.post(0, 2.761, 0, 0.407, 4.483, clay, Fx.brick, 12, 0.284);
  for (let i = 0; i < 7; i++) {
    k.post(0, 2.712 + i * 0.744, 0, 0.429 - i * 0.018, 0.121, i > 4 ? cream : iron, Fx.chrome, 12);
  }
  k.post(0, 7.154, 0, 0.437, 0.135, iron, Fx.chrome, 13);
  k.post(0, 7.281, 0, 0.327, 0.086, iron, Fx.panel, 13, 0.291);
}
export function oven(g: Grounds, x: number, z: number, steam: Vapour) {
  g.draw((k) => k.local(x, 0, z, 0, () => firebox(k)));
  g.detail(x, z, 91, (k) => {
    for (let i = 0; i < 7; i++) {
      const dx = (i - 3) * 0.143;
      k.rod(
        [dx - 0.141, 1.107, 1.564],
        [dx + 0.089, 1.243 + 0.071 * cos(i * 13.2), 1.543],
        0.038,
        i % 2 ? iron : 0xc4271a,
        Fx.bark,
        6,
      );
      k.box(dx, 0.482, 1.323, 0.134, 0.804, 0.073, iron, Fx.chrome);
    }
    k.box(0, 0.446, 1.301, 1.394, 0.729, 0.04, iron);
    for (let j = 0; j < 3; j++)
      for (let i = 0; i < 6; i++) {
        const dx = (i - 2.5) * 0.187 + 0.021 * sin(j * 9.12 + i),
          dy = 0.213 + j * 0.189;
        k.rod([dx, dy, 1.267], [dx, dy, 1.587], 0.09, wood, Fx.bark, 8);
        k.rod([dx, dy, 1.588], [dx, dy, 1.606], 0.067, 0xe9bc74, Fx.woodgrain, 7);
      }
    pizza(k, 0.516, 1.088, 1.757, 0);
    k.rod([-0.112, 1.101, 1.367], [-0.887, 1.222, 1.957], 0.022, wood);
    k.oval(-0.226, 1.115, 1.607, 0.454, 0.031, 0.374, cream, Fx.chrome, 12, 4);
  });
  g.solid(x, z, 0.891, 0.891, 7.372);
  g.lamp(x, z + 1.63, 5.373, 0xff6b21, 0.291);
  steam.add(g.x + x, 7.34, g.z + z, 0.956, 27, 0.32, 0.32);
}
