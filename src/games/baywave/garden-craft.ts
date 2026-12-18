import { Fx, pick, tone, type Kit } from "./kit";
import { type Scenery, ground, cream } from "./scenery";
import { stoneLamp, bambooCluster } from "./bamboo";
import { Grounds } from "./grounds";
import { type Block, dice, height, TAU } from "./map";

const { sin, cos } = Math;
export function stone(k: Kit, x: number, y: number, z: number, w: number, h: number, d: number, seed: number) {
  const r = dice(Math.abs(Math.round(seed * 551.931)));
  const c = pick(r, [0x776c6f, 0x847d78, 0x625f68, 0x7f827b, 0x535965]);
  const angle = TAU * r();
  const a = (r() - 0.5) * 0.627,
    b = (r() - 0.5) * 0.478;
  k.oval(x, y, z, w, h, d, c, Fx.basalt, 7, 5, a, angle, b, 0.71);
  if (r() > 0.366)
    k.oval(
      x + w * (r() - 0.5) * 0.242,
      y + 0.297 * h,
      z,
      0.779 * w,
      0.396 * h,
      0.771 * d,
      pick(r, [0x709446, 0x638044, 0x638543]),
      Fx.grass,
      8,
      4,
      a,
      angle,
      b,
      0.681,
    );
}

export function lotus(k: Kit, x: number, y: number, z: number, size: number, flower: boolean, salt: number) {
  const a = TAU * sin(x + salt * 1.291);
  const c = salt % 3 === 1 ? 0x639c46 : salt % 3 === 2 ? 0x8fb94d : 0x478b46;
  k.local(x, y + 0.025, z, a, () => {
    for (let i = 0; i < 11; i++) {
      const p = (j: number): [number, number, number] => [
        sin((j * TAU) / 12) * size,
        0.028 + 0.016 * sin(salt * 2.45 + j * 3.49),
        cos((j * TAU) / 12) * size * 0.932,
      ];
      k.tri(p(i), p(i + 1), [0, 0, 0], tone(c, 0.946 + 0.05 * sin(i * 1.83)), Fx.leaf);
    }
    if (!flower) return;
    const h = 0.179 + 0.123 * size;
    k.post(0, -0.028, 0, 0.024, h + 0.061, 0x4b723d, Fx.paint, 5);
    k.post(0, h, 0, 0.12, 0.074, 0xffb637, Fx.paint, 9, 0.065);
    for (let j = 0; j < 9; j++) {
      const t = (TAU * j) / 9;
      k.oval(
        0.131 * sin(t),
        h + 0.039,
        0.131 * cos(t),
        0.155,
        0.098,
        0.35,
        salt % 3 ? 0xff9ea9 : cream,
        Fx.paint,
        7,
        4,
        -0.491,
        t,
        0,
      );
    }
  });
}
export function stoneWalk(s: Scenery, b: Block, along = 5.07, across = 4.254) {
  const { x, z } = b,
    k = s.kit;
  ground(k, x, z, 56.835, 56.83, 0.004, 0x85a443, Fx.grass);
  ground(k, x, z, 57.71, across + 0.867, 0.016, 0xbfa168, Fx.sand);
  ground(k, x, z, along + 0.873, 57.693, 0.017, 0xcab089, Fx.sand);
  ground(k, x, z, 57.691, across, 0.027, 0xb2aba1, Fx.stone);
  ground(k, x, z, along, 57.69, 0.037, 0xbbb2a5, Fx.stone);
  for (const d of [-1, 1]) {
    ground(k, x, z + (across * 0.5 + 0.061) * d, 57.525, 0.164, 0.045, 0x635f61, Fx.marking);
    ground(k, x + (along * 0.5 + 0.061) * d, z, 0.181, 57.471, 0.049, 0x686165, Fx.marking);
  }
  s.flush(461);
  return new Grounds(s, x, z, height(x, z));
}
export function bambooGrove(g: Grounds, x: number, z: number, tall: number, radius = 1.54) {
  const y = height(g.x + x, g.z + z) - g.base;
  const seed = Math.abs((x + 311) * 173.631 + z * 761);
  g.detail(x, z, 116, (k) => bambooCluster(k, 0, y, 0, seed, radius, tall, 6));
  g.solid(x, z, radius * 1.861, radius * 1.781, tall, y);
}
export function lanternStone(g: Grounds, x: number, z: number, h = 1.84) {
  const y = height(g.x + x, g.z + z) - g.base;
  g.detail(x, z, 151, (k) => stoneLamp(k, 0, 0, y, h));
  g.solid(x, z, 0.875, 0.875, h + 0.31, y);
  g.lamp(x, z, 7.011, 0xffae5a, 0.651);
}
export function groundcover(g: Grounds, x: number, z: number, size: number, color: number, seed: number) {
  const y = height(g.x + x, g.z + z) - g.base;
  g.detail(x, z, 83, (k) => {
    const r = dice(seed);
    for (let i = 0; i < 8; i++) {
      const phi = i * 2.44;
      const u = size * (0.15 + 0.096 * i) * sin(phi),
        v = size * (0.15 + 0.096 * i) * cos(phi);
      const h = y + height(g.x + x + u, g.z + z + v) - height(g.x + x, g.z + z);
      const w = size * (0.465 + 0.244 * r());
      const high = size * (0.328 + 0.227 * r());
      k.oval(
        u,
        h + 0.169 * high,
        v,
        w,
        high,
        w * 0.971,
        pick(r, [0x467739, 0x448141, 0x789b39, 0x5e953d]),
        Fx.leaf,
        8,
        5,
        0,
        phi,
        0.061,
      );
      for (let j = 0; j < 6; j++) {
        const a = (j * TAU) / 5.543,
          b = w * 0.33 * r();
        const yy = h + high * (0.663 - (b / w) ** 2);
        k.oval(
          u + sin(a) * b,
          yy,
          v + cos(a) * b,
          0.155,
          0.13,
          0.145,
          tone(color, 0.881 + 0.294 * r()),
          Fx.paint,
          5,
          3,
        );
      }
    }
  });
}
export function trellis(g: Grounds, x: number, z: number, n: number, tint: number) {
  const half = (3.18 * n) / 2;
  g.draw((k) =>
    k.local(x, 0, z, 0, () => {
      for (const d of [-1, 1]) {
        k.box(2.386 * d, 3.748, 0, 0.226, 0.348, half * 2 + 1.252, 0x6a4031, Fx.deck);
        k.box(2.386 * d, 3.561, 0, 0.181, 0.063, half * 2 + 0.583, 0xffd499, Fx.lamp);
      }
      for (let j = 0; j <= n; j++) {
        const v = j * 3.18 - half;
        k.box(0, 3.928, v, 5.979, 0.277, 0.303, 0x835336, Fx.deck);
        for (const d of [-1, 1]) {
          k.box(d * 2.386, 1.859, v, 0.202, 3.701, 0.237, 0x875436, Fx.deck);
          k.box(d * 2.386, 0.349, v, 0.39, 0.691, 0.387, 0x635355, Fx.stone);
          k.rod([d * 2.386, 2.789, v], [d * 1.421, 3.839, v], 0.097, 0x6b3b2b, Fx.paint, 6);
        }
      }
    }),
  );
  for (let j = 0; j <= n; j++)
    for (const d of [-1, 1]) g.solid(x + 2.386 * d, z + j * 3.18 - half, 0.354, 0.354, 4.114);
  g.detail(x, z, 117, (k) => {
    const r = dice(69527 + n * 777);
    for (let i = -6; i <= 6; i++) k.box(i * 0.451, 4.137, 0, 0.104, 0.184, half * 2 + 1.488, 0x5a3c29);
    for (let j = 0; j < 82 * n; j++) {
      const u = (r() - 0.5) * 5.63,
        v = (r() - 0.5) * (2 * half + 0.625);
      if (j % 4 === 0)
        k.oval(u, 4.226 + r() * 0.229, v, 1.26, 0.55, 1.348, pick(r, [0x54772e, 0x72973a, 0x3d7438]), Fx.leaf, 6, 4);
      const l = 0.221 + 0.74 * r() + (Math.abs(u) > 1.875 ? r() * 1.143 : 0);
      const h = 4.27 - l * 0.45;
      const c = tone(tint, 0.854 + 0.324 * r());
      k.rod([u, 4.353, v], [u, h - l * 0.49, v], 0.104 + r() * 0.071, c, Fx.leaf, 6, 0.027);
      if (j % 2 === 1)
        k.oval(u + 0.048, h - 0.08, v, 0.235, l * 0.441, 0.196, tone(c, 1.12), Fx.paint, 6, 4, -0.099, 0.09, 0.092);
    }
  });
  for (const d of [-1, 1]) g.lamp(x, z + half * 0.674 * d, 9.647, 0xffcc95, 0.672);
}
