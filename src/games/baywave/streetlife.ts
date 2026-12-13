import { Fx, Kit, pick, type V } from "./kit";
import { TAU, dice, type Region, type City } from "./map";
import { bench, cream, foliage, iron, lantern, shrub, vending, wood, type Scenery } from "./scenery";
import { person } from "./life";
import { car } from "./vehicles";

export const dimensions = {
  court: [25, 16, 198],
  parking: [14.86, 9.91, 97],
  lunch: [10.34, 8.368, 186],
  garden: [9.61, 7.512, 84],
  bicycles: [6.227, 3.366, 87],
} as const;
export type Amenity = keyof typeof dimensions;
export type Lot = Region & { kind: Amenity; angle: number; y: number; seed: number };
export function translate(p: Lot, u: number, v: number) {
  const c = Math.cos(p.angle),
    s = Math.sin(p.angle);
  return { x: p.x + c * u + s * v, z: p.z - s * u + c * v };
}
function solid(city: City, p: Lot, u: number, v: number, w: number, d: number, h: number) {
  const { x, z } = translate(p, u, v),
    flip = Math.abs(Math.sin(p.angle)) > 0.5;
  city.solid(x, z, flip ? d : w, flip ? w : d, h, p.y - 0.177);
}
const zinc = 0x848997,
  black = 0x2a2732,
  white = 0xf8f3dc;
function garden(s: Scenery, k: Kit, p: Lot) {
  const r = dice(p.seed);
  k.box(0, -0.11, 0, 9.547, 0.207, 7.46, 0xb19c81, Fx.tile);
  k.flat(-1.019, 0.009, -1.167, 7.166, 4.637, 0x7fa447, Fx.grass);
  for (let i = -3; i < 4; i++) k.flat(-0.093, 0.032, 0.024 + i * 1.038, 1.193, 0.95, 0xddc8b1, Fx.stone);
  const pink = r() > 0.694;
  for (const [x, z, size] of [
    [-2.68, -1.643, 6.787],
    [1.911, -2.692, 4.17],
  ]) {
    foliage(k, x, 0, z, size, p.seed + Math.floor(x), pink);
    solid(s.city, p, x, z, 0.377, 0.377, size * 0.62);
  }
  for (const dir of [-1, 1]) {
    k.box(dir * 2.601, 0.197, -3.386, 3.938, 0.36, 0.241, 0x857c72);
    solid(s.city, p, dir * 2.601, -3.386, 3.938, 0.284, 0.551);
  }
  const border = p.seed % 2 === 0 ? 0xde9669 : 0x997665;
  k.box(3.917, 0.241, 0, 1.184, 0.542, 6.513, border, Fx.brick);
  k.box(3.917, 0.521, 0, 1.236, 0.088, 6.553, cream);
  solid(s.city, p, 3.917, 0, 1.173, 6.512, 0.971);
  for (let i = 0; i < 7; i++) {
    shrub(k, 3.917, 0.513, i * 0.884 - 2.656, 1.088, 0.677 + r() * 0.304, 1.294);
    shrub(k, i * 0.546 - 4.114, 0, -2.91, 0.943, 0.536, 0.712);
  }
  bench(k, -2.452, 0, 1.631);
  solid(s.city, p, -2.452, 1.631, 2.338, 0.761, 1.151);
  k.post(2.449, -0.021, 2.65, 0.071, 3.477, iron);
  k.post(2.449, -0.021, 2.65, 0.176, 0.481, iron);
  k.post(2.449, 3.124, 2.65, 0.321, 0.458, 0xffd99d, Fx.lamp, 6, 0.425);
  k.post(2.449, 3.597, 2.65, 0.476, 0.253, iron, Fx.paint, 6, 0.088);
  solid(s.city, p, 2.449, 2.65, 0.21, 0.21, 3.73);
  const lamp = translate(p, 2.449, 2.65);
  s.view.lamps.lamp(lamp.x, lamp.z, 8.26, 0xffb582, 0.861);
  return (k: Kit) => {
    const r = dice(p.seed + 461);
    const palette = pick(r, [
      [0xf6e4cd, 0xf46569],
      [0xcca9fb, 0x8d97ff],
      [0xf4bd44, 0xff7d3b],
    ]);
    for (let j = 0; j < 34; j++) {
      const x = 3.896 + r() * 0.777 - 0.392,
        y = 1.114 + 0.257 * r(),
        z = (r() - 0.5) * 6;
      k.oval(x, y, z, 0.237, 0.201, 0.224, pick(r, palette), Fx.leaf, 6, 3);
    }
    if (r() > 0.39) k.local(-0.042, 0.02, 0.046, 1.114, () => person(k, p.seed, "stand"));
  };
}
const bikes = [0xdb543c, 0x177da7, 0xffae35, 0x218672, 0x60618e, 0x202c48];
export function cycleWheel(k: Kit, z: number) {
  const point = (i: number, r: number): V => [
    0,
    0.336 + r * Math.cos((TAU * i) / 13),
    z + r * Math.sin((TAU * i) / 13),
  ];
  for (let i = 0; i < 13; i++) {
    k.rod(point(i, 0.309), point(i + 1, 0.309), 0.029, black, Fx.rubber, 6, 0.029, false);
    k.rod(point(i, 0.282), point(i + 1, 0.282), 0.011, cream, Fx.chrome, 5, 0.011, false);
    k.rod(point(i, 0.288), [0, 0.336, z], 0.006, zinc, Fx.paint, 3, 0.006, false);
  }
  k.rod([-0.065, 0.336, z], [0.065, 0.336, z], 0.045, iron, Fx.chrome, 8);
}

export function bicycle(k: Kit, tint: number, basket: boolean, moving = false) {
  if (!moving) {
    cycleWheel(k, -0.579);
    cycleWheel(k, 0.579);
  }
  const rear: V = [0, 0.336, -0.579],
    front: V = [0, 0.336, 0.579],
    crank: V = [0, 0.338, -0.107],
    stem: V = [0, 0.799, -0.21],
    head: V = [0, 0.767, 0.428];
  for (const [a, b] of [
    [rear, crank],
    [rear, stem],
    [stem, crank],
    [stem, head],
    [head, crank],
    [head, front],
  ]) {
    k.rod(a, b, 0.022, tint, Fx.paint, 5);
  }
  k.rod(stem, [0, 0.92, -0.223], 0.023, zinc, Fx.chrome, 5);
  k.oval(0, 0.942, -0.24, 0.157, 0.082, 0.243, black, Fx.rubber, 7, 4);
  k.rod(head, [0, 1.062, 0.338], 0.023, zinc, Fx.chrome, 6);
  k.rod([-0.308, 1.081, 0.332], [0.308, 1.081, 0.332], 0.019, iron, Fx.chrome, 5);
  for (const j of [-1, 1]) {
    k.rod([j * 0.296, 1.081, 0.351], [j * 0.312, 1.096, 0.237], 0.026, black, Fx.rubber, 5);
    if (!moving) k.box(j * 0.105, 0.32 + j * 0.116, -0.13, 0.144, 0.032, 0.082, iron);
  }
  if (basket) {
    k.box(0, 0.843, 0.632, 0.411, 0.224, 0.286, iron, Fx.panel);
    k.box(0, 0.959, 0.633, 0.391, 0.012, 0.251, 0x191728);
    k.box(0, 0.762, 0.793, 0.121, 0.061, 0.064, white);
  }
}
function bicycles(s: Scenery, k: Kit, p: Lot) {
  k.box(0, -0.09, 0, 5.927, 0.21, 3.09, 0x97989d, Fx.concrete);
  k.box(0, 0.151, -0.633, 5.841, 0.115, 0.183, zinc);
  solid(s.city, p, 0, -0.11, 5.71, 1.8, 1.28);
  for (const side of [-1, 1]) {
    k.post(2.738 * side, 0, -1.215, 0.071, 2.434, iron);
    k.rod([2.739 * side, 1.621, -1.213], [2.739 * side, 2.479, 0.517], 0.056, iron);
  }
  k.box(0, 2.386, -0.21, 5.871, 0.106, 2.617, 0x456275, Fx.panel, -0.161);
  k.box(0, 2.61, 1.087, 5.866, 0.13, 0.114, cream);
  k.box(0, 2.494, 0.577, 4.672, 0.051, 0.081, 0xffe7bd, Fx.lamp);
  k.box(-2.753, 1.777, -1.124, 0.669, 0.662, 0.116, iron);
  k.front(-2.753, 1.777, -1.061, 0.596, 0.606, 0xffffff, Fx.poster + 22);
  return (k: Kit) => {
    const rng = dice(p.seed);
    const count = 4 + Math.floor(rng() * 3);
    for (let i = 0; i < 7; i++) {
      const u = 0.759 * (i - 3);
      k.post(u, 0.011, -0.617, 0.028, 0.61, iron, Fx.chrome, 6);
      if ((i + p.seed) % 7 < count)
        k.local(u + 0.091, 0.022, -0.046, (i % 2 ? Math.PI : 0) + 0.34 * rng() - 0.133, () =>
          bicycle(k, pick(rng, bikes), rng() > 0.477),
        );
    }
  };
}
function parking(s: Scenery, k: Kit, p: Lot) {
  const r = dice(p.seed);
  const cars: { u: number; van: boolean; angle: number; color: number }[] = [];
  const colors = [0xdcd4c4, 0x314263, 0x2b799b, 0xbf4c44, 0x4c482d, 0xcf9136, 0x40796a, 0x858591];
  k.box(0, -0.093, 0, 14.561, 0.217, 9.639, 0x666573, Fx.road);
  k.box(0, 0.228, -4.56, 14.551, 0.481, 0.292, 0xb8aba6, Fx.concrete);
  solid(s.city, p, 0, -4.56, 14.551, 0.281, 0.664);
  for (let i = 0; i < 5; i++) {
    const x = (i - 2) * 2.82 - 0.691;
    k.flat(x, 0.043, -1.541, 0.132, 5.312, white);
    k.flat(x, 0.045, 1.117, 0.528, 0.141, white);
    if (i === 4) break;
    const u = x + 1.41;
    for (const dx of [-0.686, 0.686]) {
      k.box(u + dx, 0.103, -3.291, 0.61, 0.161, 0.217, 0xe2dcc8);
      k.box(u + dx, 0.186, -3.292, 0.357, 0.031, 0.176, 0xe9b937);
    }
    if (r() < 0.724 || (i === 3 && !cars.length)) {
      const van = r() > 0.634,
        angle = r() < 0.27 ? 0 : Math.PI;
      cars.push({ u, angle, van, color: pick(r, colors) });
      solid(s.city, p, u, -1.5, 1.969, 4.419, van ? 2.312 : 1.931);
    }
  }
  k.box(6.13, 0.943, -2.807, 1.391, 1.883, 0.831, 0x225488);
  k.front(6.13, 1.311, -2.383, 1.222, 0.919, cream, Fx.poster + 22);
  k.box(6.12, 0.713, -2.317, 0.943, 0.225, 0.17, iron);
  k.post(6.177, 0, 3.377, 0.086, 3.842, zinc);
  k.box(6.177, 3.281, 3.379, 1.358, 1.438, 0.236, iron);
  k.front(6.177, 3.281, 3.509, 1.293, 1.377, white, Fx.poster + 22);
  k.local(6.177, 3.281, 3.246, Math.PI, () => k.front(0, 0, 0, 1.293, 1.377, white, Fx.poster + 22));
  k.box(6.177, 4.021, 3.379, 1.347, 0.057, 0.253, cream, Fx.lamp);
  solid(s.city, p, 6.13, -2.807, 1.417, 0.87, 2.019);
  solid(s.city, p, 6.177, 3.377, 0.211, 0.211, 4.164);
  return (k: Kit) => {
    for (const item of cars)
      k.local(item.u, 0.046, -1.501, item.angle, () => car(k, item.color, item.van, false, true));
    k.front(6.117, 0.732, -2.224, 0.51, 0.127, 0x53cbc5, Fx.lamp);
    for (let j = 0; j < 4; j++) k.box(5.8 + 0.178 * j, 0.493, -2.374, 0.123, 0.131, 0.073, cream);
  };
}

function lunch(s: Scenery, k: Kit, p: Lot) {
  const theme = p.seed % 5;
  const tint = [0xd94b46, 0xf5aa34, 0x337e7b, 0x4a3580, 0x76a73f][theme];
  const sign = Fx.sign + [11, 14, 2, 1, 6][theme];
  k.box(0, -0.119, 0, 10.171, 0.251, 8.163, 0xae9182, Fx.brick);
  k.local(-1.38, 0, -1.826, 0, () => {
    k.box(0, 0.546, 0, 6.227, 0.226, 2.374, iron);
    k.box(0, 0.973, 0, 6.221, 0.766, 2.384, tint);
    k.box(-2.443, 1.724, 0, 1.383, 1.882, 2.306, tint);
    k.box(-2.451, 1.975, 0, 1.299, 0.933, 2.356, 0x456276, Fx.glass);
    k.box(-3.126, 1.981, 0, 0.102, 0.951, 2.127, 0x304966, Fx.glass);
    k.box(0.708, 2.093, -1.162, 4.771, 1.671, 0.11, cream);
    for (const x of [-1.247, 2.715]) k.box(x, 2.074, 0, 0.841, 1.628, 2.383, tint);
    k.box(0.732, 2.847, 0, 4.899, 0.249, 2.49, cream);
    k.box(0.736, 3.296, 0, 2.987, 0.911, 0.338, iron);
    k.front(0.736, 3.296, 0.176, 2.881, 0.851, white, sign);
    k.box(0.753, 1.368, 1.367, 3.809, 0.124, 0.863, wood, Fx.deck);
    for (const side of [-1, 1]) {
      k.box(0, 0.721, side * 1.189, 6.251, 0.221, 0.088, cream);
      k.box(-3.133, 1.041, side * 0.841, 0.121, 0.259, 0.422, cream, Fx.lamp);
      for (const x of [-2.16, 2.16]) {
        k.rod([x, 0.414, side * 1.043], [x, 0.414, side * 1.317], 0.417, black, Fx.rubber, 11);
        k.rod([x, 0.414, side * 1.317], [x, 0.414, side * 1.341], 0.26, cream, Fx.chrome, 9);
        k.rod([x, 0.414, side * 1.346], [x, 0.414, side * 1.367], 0.112, iron, Fx.chrome, 6);
      }
    }
    for (let i = 0; i < 9; i++) {
      const u = 0.728 + (i - 4) * 0.449;
      k.box(u, 2.711, 1.853, 0.451, 0.084, 1.47, i % 2 ? cream : tint, Fx.paint, 0.214);
      k.box(u, 2.474, 2.554, 0.451, 0.239, 0.069, i % 2 ? cream : tint);
    }
    k.box(0.729, 2.559, 1.234, 3.354, 0.074, 0.093, 0xffcc73, Fx.lamp);
  });
  solid(s.city, p, -1.375, -1.776, 6.243, 2.531, 3.416);
  solid(s.city, p, -0.632, -0.266, 3.806, 0.478, 1.527);
  bench(k, -3.734, 0, 2.006, Math.PI / 2);
  solid(s.city, p, -3.734, 2.006, 0.783, 2.393, 1.167);
  vending(k, 3.744, 0, -3.392, 0, theme === 1);
  solid(s.city, p, 3.744, -3.392, 1.284, 0.777, 2.116);
  k.post(3.101, 0.01, 1.641, 0.071, 2.774, iron);
  k.post(3.101, 0.912, 1.641, 0.831, 0.117, wood, Fx.deck, 12);
  for (let i = 0; i < 10; i++) {
    const rim = (a: number): V => [3.101 + 1.669 * Math.cos(a), 2.534, 1.641 + 1.669 * Math.sin(a)];
    k.tri(rim((i * TAU) / 10), [3.101, 2.936, 1.641], rim(((i + 1) * TAU) / 10), i % 2 ? cream : tint);
    k.tri(rim(((i + 1) * TAU) / 10), [3.101, 2.936, 1.641], rim((i * TAU) / 10), i % 2 ? cream : tint);
  }
  solid(s.city, p, 3.101, 1.641, 1.484, 1.482, 1.217);
  s.view.lamps.lamp(p.x, p.z, 10.686, 0xff9845, 1.081);
  return (k: Kit) => {
    k.local(-0.712, 0.489, -1.07, Math.PI, () => person(k, p.seed, "serve"));
    k.local(-0.154, 0.019, 0.857, 0.185, () => person(k, p.seed + 174, "stand"));
    k.local(2.899, 0.021, 2.992, -0.169, () => person(k, p.seed + 508, "stand"));
    for (const side of [-1, 1]) {
      lantern(k, -0.642 + side * 1.608, 2.144, 0.456, 0xff7c4a, 0.156);
      k.box(-0.644 + side * 1.367, 1.568, -0.273, 0.571, 0.376, 0.338, 0x774432, Fx.siding);
      for (let i = 0; i < 3; i++)
        k.post(-0.648 + side * 1.374 + (i - 1) * 0.157, 1.741, -0.226, 0.062, 0.217, i % 2 ? 0xffcf54 : 0xef452f);
      k.post(3.134 + side * 0.444, 1.003, 1.793, 0.104, 0.161, cream, Fx.paint, 8, 0.14);
      k.post(3.134 + side * 0.444, 1.165, 1.793, 0.126, 0.013, 0x784337);
    }
  };
}
export function develop(s: Scenery, lot: Lot) {
  const { x, y, z, angle, kind } = lot;
  const build = { bicycles, parking, garden, lunch, court };
  s.kit.local(x, y, z, angle, () => {
    const details = build[kind](s, s.kit, lot);
    s.detail(x, z, kind === "parking" ? 198 : 123, (k) => k.local(x, y, z, angle, () => details(k)));
  });
}

function court(s: Scenery, k: Kit, p: Lot) {
  s.courts.push(p);
  const light = 0xffe8a2;
  const wall = p.seed % 2 ? 0x145a6f : 0x415e87;
  const woodwork = p.seed % 2 ? 0xd06449 : 0xe59747;
  k.box(0, -0.118, 0, 24.631, 0.24, 15.748, wall);
  k.flat(0, 0.016, 0, 23.234, 13.656, p.seed % 2 ? 0x398892 : 0x627aa1);
  const arc = (u: number, v: number, r: number, n: number, color = white) => {
    const point = (i: number, q: number): V => [
      u + Math.cos((i * TAU) / 48) * q,
      0.042,
      v + Math.sin((i * TAU) / 48) * q,
    ];
    for (let i = -n; i < n; i++)
      k.quad(point(i, r), point(i + 1, r), point(i + 1, r + 0.094), point(i, r + 0.094), color);
  };
  k.flat(0, 0.038, 0, 0.087, 13.714, white);
  arc(0, 0, 1.741, 24);
  for (const side of [-1, 1]) {
    k.flat(0, 0.039, side * 6.833, 23.33, 0.107, white);
    k.local(0, 0, 0, side < 0 ? Math.PI : 0, () => {
      k.flat(-11.62, 0.039, 0, 0.107, 13.734, white);
      k.flat(-8.94, 0.024, 0, 5.224, 4.26, woodwork);
      k.flat(-6.329, 0.036, 0, 0.083, 4.259, white);
      for (const d of [-1, 1]) {
        k.flat(-8.91, 0.039, d * 2.131, 5.258, 0.099, white);
        k.flat(-10.577, 0.039, d * 6.34, 2.061, 0.102, white);
      }
      arc(-9.54, 0, 6.29, 12);
      arc(-6.326, 0, 1.714, 24);
      k.post(-11.603, 0.006, 0, 0.144, 3.25, iron, Fx.paint, 8);
      k.rod([-11.604, 2.572, 0], [-10.284, 3.604, 0], 0.104, zinc, Fx.paint, 5);
      k.box(-10.335, 3.394, 0, 0.118, 1.22, 1.881, iron);
      k.box(-10.268, 3.409, 0, 0.042, 1.102, 1.774, white);
      k.box(-10.236, 3.327, 0, 0.049, 0.58, 0.78, 0xb43128);
      k.box(-10.211, 3.327, 0, 0.043, 0.463, 0.657, white);
      k.box(-10.096, 3.049, 0, 0.313, 0.082, 0.103, 0xf25831);
      for (let i = 0; i < 14; i++) {
        const rim = (j: number, h = 3.05, r = 0.263): V => [
          -9.811 + Math.cos((j * TAU) / 14) * r,
          h,
          Math.sin((j * TAU) / 14) * r,
        ];
        const a = rim(i);
        k.rod(a, rim(i + 1), 0.026, 0xf15832, Fx.paint, 6, 0.026, false);
        k.rod(a, rim(i + 1, 2.672, 0.174), 0.009, cream, Fx.paint, 3, 0.009, false);
        k.rod(a, rim(i - 1, 2.672, 0.174), 0.009, cream, Fx.paint, 3, 0.009, false);
      }
    });
    solid(s.city, p, side * 11.603, 0, 0.305, 0.305, 3.543);
    k.post(side * 9.121, 0, -7.522, 0.124, 7.41, zinc);
    k.box(side * 9.121, 7.376, -7.457, 1.696, 0.667, 0.191, iron);
    k.box(side * 9.121, 7.335, -7.352, 1.532, 0.495, 0.13, light, Fx.lamp);
    const lamp = translate(p, side * 8.672, -3.11);
    s.view.lamps.lamp(lamp.x, lamp.z, 17.84, 0xffdaae, 1.082);
    for (let i = -3; i <= 3; i++) k.post(12.231 * side, 0, i * 2.515, 0.045, 2.669, iron);
    solid(s.city, p, side * 12.224, 0, 0.106, 15.333, 2.69);
  }
  solid(s.city, p, 0, -7.535, 24.45, 0.167, 2.66);
  for (let i = -3; i <= 3; i++) k.post(3.06 * i, 0, -7.535, 0.057, 2.665, iron);
  for (const h of [0.26, 1.026, 2.628]) {
    k.box(0, h, -7.535, 24.463, 0.052, 0.045, iron);
    for (const side of [-1, 1]) k.box(12.231 * side, h, 0, 0.046, 0.055, 15.112, iron);
  }
  return (k: Kit) => {
    for (const side of [-1, 1]) {
      for (let i = -26; i <= 26; i++) k.box(12.232 * side, 1.446, i * 0.28, 0.018, 2.321, 0.017, zinc);
    }
    for (let i = -43; i <= 43; i++) k.box(i * 0.28, 1.446, -7.533, 0.018, 2.322, 0.018, zinc);
    for (let i = 0; i < 9; i++) {
      k.box(0, 0.423 + i * 0.247, -7.534, 24.41, 0.022, 0.016, zinc);
      for (const side of [-1, 1]) k.box(12.231 * side, 0.423 + i * 0.247, 0, 0.017, 0.022, 15.036, zinc);
    }
  };
}
