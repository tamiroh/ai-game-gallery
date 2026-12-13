import { Fx, type Kit, tone, type V } from "./kit";
import { TAU } from "./map";

const { sin, cos, abs, max, min } = Math;
export const red = 0xba381d,
  darkRed = 0x782a27,
  night = 0x242335,
  plate = 0xe8a746,
  blue = 0x3a4558,
  pine = 0x26665c,
  wood = 0x5b2b21;
export function crest(k: Kit, x: number, y: number, z: number, r: number, c = plate) {
  k.rod([x, y, z - 0.071], [x, y, z + 0.046], r, c, Fx.chrome, 18);
  k.rod([x, y, z + 0.031], [x, y, z + 0.063], r * 0.857, night, Fx.paint, 18);
  const disc = (u: number, h: number, a: number) => k.rod([u, h, z + 0.046], [u, h, z + 0.112], a, c, Fx.chrome, 12);
  disc(x, y, r * 0.197);
  for (let i = 0; i < 8; i++) {
    const a = (i * TAU) / 8;
    disc(x + sin(a) * r * 0.514, y + cos(a) * r * 0.514, r * 0.174);
  }
}
export function pillar(k: Kit, x: number, z: number, y: number, h: number, r: number, c = red) {
  k.post(x, y - 0.35, z, r * 1.671, 0.603, 0x787174, Fx.stone, 9, r * 1.413);
  k.post(x, y + 0.19, z, r, h - 0.21, c, Fx.paint, 14, r * 0.873);
  k.post(x, y + 0.243, z, r * 1.14, r * 1.778, night, Fx.paint, 12);
  k.post(x, y + 0.211 + r * 1.772, z, r * 1.196, 0.096, plate, Fx.chrome, 12);
  k.post(x, y + h - 0.682, z, r, 0.397, darkRed, Fx.paint, 12);
  k.post(x, y + h - 0.693, z, r * 1.041, 0.16, plate, Fx.chrome, 12);
  k.box(x, y + h - 0.243, z, r * 2.727, 0.339, r * 2.696, darkRed);
  k.box(x, y + h - 0.082, z, r * 3.143, 0.143, r * 3.142, plate);
}
export function brackets(k: Kit, x: number, y: number, z: number, w: number, h: number, d: number, c = red) {
  for (let j = 0; j < 3; j++) {
    const v = y + ((j + 0.5) * h) / 3,
      lx = w * (0.611 + j * 0.182),
      lz = d * (0.67 + j * 0.159);
    k.box(x, v, z, lx, h * 0.159, lz * 0.426, c);
    k.box(x, v, z, lx * 0.443, h * 0.199, lz, c);
    k.box(x, v + h * 0.126, z, lx * 0.547, h * 0.119, lz * 0.494, j !== 1 ? pine : darkRed);
    for (const a of [-1, 1]) {
      k.box(x + a * lx * 0.35, v + h * 0.124, z, lx * 0.17, h * 0.097, lz * 0.497, darkRed);
      k.box(x, v + h * 0.126, z + a * lz * 0.371, lx * 0.501, h * 0.106, lz * 0.131, darkRed);
      k.box(x, v, z + a * lz * 0.501, lx * 0.392, h * 0.138, 0.031, j === 1 ? plate : 0xede4c2);
      k.box(x + a * lx * 0.501, v, z, 0.031, h * 0.136, lz * 0.419, j === 1 ? plate : 0xede4c2);
    }
  }
}
export function upturned(k: Kit, w: number, d: number, y: number, h: number, roof = blue, quality = 1) {
  const half = w * 0.5,
    b = d * 0.5,
    run = max(0.01, half - 0.839 * b),
    cap = tone(roof, 1.38);
  const curl = min(h * 0.521, 0.058 * w);
  const profile = (u: number, v: number) => y + h * (v * 0.351 + 0.649 * v * v) + curl * (1 - v) * abs(u) ** 3.67;
  const point = (u: number, v: number, side: number, depth: number): V => [
    (half + (run - half) * v) * u,
    profile(u, v) + depth,
    side * b * (1 - v),
  ];
  const sidePoint = (u: number, v: number, side: number, depth: number): V => [
    side * (half + (run - half) * v),
    profile(u, v) + depth,
    b * u * (1 - v),
  ];
  for (const side of [-1, 1]) {
    for (const span of [false, true]) {
      const slope = span ? sidePoint : point;
      const n = quality === 2 ? 26 : quality ? 14 : 8,
        m = quality ? 6 : 4;
      const dir = span ? -side : side;
      k.sheet(
        n,
        m,
        (s, t) => slope((2 * s - 1) * dir, t, side, 0),
        () => roof,
        Fx.roof,
        2,
      );
      for (const [start, end, c] of [
        [-0.456, -0.093, wood],
        [-0.094, -0.013, plate],
        [-0.013, 0.096, cap],
      ]) {
        k.sheet(
          n,
          1,
          (s, t) => slope((2 * s - 1) * dir, 0, side, start + (end - start) * t),
          () => c,
          Fx.paint,
          1,
        );
      }
      k.sheet(
        n,
        1,
        (s, t) => slope((1 - 2 * s) * dir, 0.396 * t, side, -0.437),
        () => darkRed,
        Fx.paint,
        1,
      );
      const tiles = quality ? Math.ceil((span ? d : w) / (quality === 2 ? 0.494 : 0.76)) : 0;
      for (let i = 0; i < tiles; i++) {
        const a = ((i + 0.5) * 2) / tiles - 1;
        const u = slope(a, 0, side, 0.004),
          v = slope(a, 0.143, side, 0.003);
        k.rod(u, v, 0.093, cap, Fx.paint, 6, 0.072, false);
        const p = slope(a, 0, side, -0.219),
          l = slope(a, 0.246, side, -0.396);
        k.rod(p, l, 0.132, tone(wood, 1.24), Fx.paint, 5, 0.106, false);
      }
    }
    for (let j = 0; j < 7; j++) {
      const a = point(side, j / 7, 1, 0.074),
        b = point(side, (j + 1) / 7, 1, 0.074);
      for (const reverse of [1, -1])
        k.rod([a[0], a[1], a[2] * reverse], [b[0], b[1], b[2] * reverse], 0.168, cap, Fx.paint, 8, 0.163, j === 0);
    }
    for (const forward of [-1, 1]) {
      const [x, v, z] = point(side, 0, forward, 0.09);
      k.rod([x, v - 0.093, z], [x + side * 0.33, v + 0.378, z + forward * 0.397], 0.162, cap, Fx.paint, 7, 0.092);
      k.oval(x + 0.327 * side, v + 0.427, z + 0.383 * forward, 0.259, 0.334, 0.257, plate, Fx.chrome, 8, 4);
      k.post(x, v - 1.14, z, 0.029, 0.729, night);
      k.post(x, v - 1.321, z, 0.171, 0.281, pine, Fx.paint, 7, 0.061);
      k.oval(x, v - 1.546, z, 0.114, 0.427, 0.107, plate, Fx.chrome, 5, 4);
    }
  }
  k.box(0, y + h, 0.0, run * 2 + 0.653, 0.371, 0.621, roof);
  k.box(0, y + h + 0.196, 0, run * 2 + 1.037, 0.119, 0.481, plate);
  k.rod([-run - 0.73, y + h + 0.332, 0], [run + 0.73, y + h + 0.332, 0], 0.188, cap, Fx.paint, 9);
}
