import { type Grounds } from "./grounds";
import { Fx, type Kit, type V } from "./kit";
import { TAU } from "./map";
import { cream } from "./scenery";
import { raisedLetters } from "./raised-letters";
import type { Vapour } from "./steam";

const { PI, cos, sin } = Math;
const jade = 0x0b6657,
  ivory = 0xffedc5,
  gold = 0xdb8b33,
  tea = 0xc87c44;
function latte(k: Kit) {
  k.post(0, 3.63, 0, 2.414, 0.093, tea, Fx.lacquer, 46);
  for (const d of [-1, 1]) {
    for (let j = 0; j < 11; j++) {
      const z = 1.678 - j * 0.231,
        layer = j / 10;
      const r = 0.733 + 0.617 * sin(PI * (layer + 0.081)) - 0.152 * layer;
      const point = (i: number, side: number): V => {
        const t = i / 16;
        return [
          d * (r * t + 0.03 * sin(PI * t)),
          3.732 + j * 0.0007,
          z - 0.175 * sin(PI * 0.7 * t) - 0.357 * t * t + side * (0.111 - 0.029 * t) * Math.sqrt(sin(PI * t)),
        ];
      };
      for (let i = 0; i < 16; i++)
        k.quad(point(i, d), point(i + 1, d), point(i + 1, -d), point(i, -d), ivory, Fx.porcelain);
    }
  }
  for (let i = 0; i < 44; i++) {
    const heart = (t: number): V => [
      0.51 * sin(t) ** 3,
      3.756,
      -1.178 - 0.035 * (13 * cos(t) - 5 * cos(2 * t) - 2 * cos(3 * t) - cos(4 * t)),
    ];
    k.tri([0, 3.756, -1.164], heart(((i + 1) * TAU) / 44), heart((i * TAU) / 44), ivory, Fx.porcelain);
  }
  k.quad(
    [-0.016, 3.763, 1.883],
    [0.016, 3.763, 1.883],
    [0.059, 3.763, -1.147],
    [-0.059, 3.763, -1.147],
    ivory,
    Fx.porcelain,
  );
  for (let j = 0; j < 42; j++) {
    const a = (j * TAU) / 42,
      r = 2.119 + 0.091 * sin(j * 13.1),
      s = 0.039 + 0.031 * cos(j * 9.43);
    k.oval(r * sin(a), 3.73, r * cos(a), s, 0.021, s, ivory, Fx.porcelain, 6, 3);
  }
}
function vessel(k: Kit) {
  k.post(0, 0.04, 0, 3.591, 0.246, jade, Fx.cutStone, 36, 3.475);
  k.post(0, 0.277, 0, 3.421, 0.13, gold, Fx.chrome, 40, 3.433);
  k.post(0, 0.409, 0, 2.789, 0.295, ivory, Fx.porcelain, 40, 3.783);
  k.post(0, 0.693, 0, 3.791, 0.092, jade, Fx.lacquer, 40);
  k.post(0, 0.772, 0, 3.679, 0.083, cream, Fx.porcelain, 40, 3.423);
  k.post(0, 0.828, 0, 1.276, 0.311, jade, Fx.lacquer, 39, 1.401);
  k.post(0, 1.104, 0, 1.383, 0.453, ivory, Fx.porcelain, 39, 1.955);
  k.post(0, 1.556, 0, 1.951, 0.544, ivory, Fx.porcelain, 39, 2.266);
  k.post(0, 2.097, 0, 2.263, 0.916, jade, Fx.porcelain, 39, 2.442);
  k.post(0, 3.009, 0, 2.443, 0.554, ivory, Fx.porcelain, 39, 2.504);
  for (const [y, r] of [
    [1.081, 1.417],
    [2.082, 2.288],
    [2.974, 2.464],
    [3.461, 2.532],
  ])
    k.post(0, y, 0, r, 0.064, gold, Fx.chrome, 39);
  k.post(0, 3.552, 0, 2.504, 0.124, cream, Fx.porcelain, 44, 2.55);
  const rim = (j: number, r: number, y: number): V => [r * sin((j * TAU) / 44), y, r * cos((j * TAU) / 44)];
  for (let i = 0; i < 44; i++) {
    const edge = (r0: number, y0: number, r1: number, y1: number, c: number, fx: Fx) => {
      k.quad(rim(i, r0, y0), rim(i + 1, r0, y0), rim(i + 1, r1, y1), rim(i, r1, y1), c, fx);
    };
    edge(2.55, 3.676, 2.587, 3.771, ivory, Fx.porcelain);
    edge(2.587, 3.771, 2.553, 3.821, gold, Fx.chrome);
    edge(2.553, 3.821, 2.419, 3.814, gold, Fx.chrome);
    edge(2.419, 3.814, 2.361, 3.653, ivory, Fx.porcelain);
  }
  const handle = (j: number): V => {
    const a = -1.37 + j * 0.132;
    return [2.108 + 1.552 * cos(a) + 0.176 * sin(a), 2.425 + 0.879 * sin(a), 0];
  };
  for (let i = 0; i < 22; i++) k.rod(handle(i), handle(i + 1), 0.213, ivory, Fx.porcelain, 10);
  for (const u of [handle(0), handle(22)]) k.oval(...u, 0.754, 0.556, 0.579, ivory, Fx.porcelain, 10, 7);
  for (const j of [0, 2]) {
    k.local(0, 2.553, 0, PI * 0.5 * j, () => {
      const name = "HIBIKI";
      for (let i = 0; i < name.length; i++)
        k.local(0, 0, 0, (i - 2.5) * 0.188, () => raisedLetters(k, name[i], 0, 0, 2.486, 0.509, cream, 0.94, Fx.lamp));
    });
  }
  for (const d of [-1, 1])
    for (let j = -2; j < 2; j++) {
      const u = PI * 0.25 * j;
      k.local(0, 1.697, 0, u + (d < 0 ? PI : 0), () => {
        for (const n of [-1, 1])
          k.oval(n * 0.092, 0, 2.034, 0.16, 0.373, 0.156, jade, Fx.lacquer, 7, 5, 0.52, 0, -0.414);
      });
    }
}
export function coffeeArt(g: Grounds, mist: Vapour, x: number, z: number) {
  const a = PI + 0.362;
  g.draw((k) => k.local(x, 0, z, a, () => vessel(k)));
  g.detail(x, z, 115, latte, a);
  for (let j = -3; j <= 3; j++) {
    const width = Math.sqrt(3.72 ** 2 - (1.016 * j) ** 2) * 2;
    g.solid(x, z + j * 1.016, width, 1.024, Math.abs(j) > 2 ? 0.873 : 3.835);
  }
  g.lamp(x, z, 10.242, 0xffb444, 0.933);
  for (let i = 0; i < 3; i++) mist.add(g.x + x + (i - 1) * 1.191, 3.815, g.z + z, 1.618, 14, 0.692, 1.363);
}
