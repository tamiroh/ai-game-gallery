import { Fx, tone, type Kit, type V } from "./kit";
import { TAU, mix } from "./map";
import { badge } from "./signs";

const teak = 0x9c4d2e,
  oak = 0x74422c,
  hull = 0x1d3748,
  rope = 0x604334;
const red = 0xc73c2c,
  white = 0xfff1cb,
  ochre = 0xe59636,
  gold = 0xffbe57,
  iron = 0x263240;
const canvas = 0xffedb3;
function beam(t: number) {
  return 7.62 * (0.611 + 0.389 * Math.sin(Math.PI * t)) * (1 - t ** 4.3) ** 0.641;
}
function deck(t: number) {
  return 5.575 + 2.313 * (1 - t) ** 5 + 1.61 * t ** 6;
}
function frame(t: number, v: number, side: number): V {
  return [
    side * beam(t) * (0.712 + 0.299 * Math.sin(v * 2.112)),
    deck(t) * v - 0.072,
    (t - 0.5) * 54.861 + 3.411 * v * t ** 4,
  ];
}
function planks(k: Kit) {
  const n = 40;
  const bands = [
    [0, 0xce4925],
    [0.217, 0xef9736],
    [0.261, hull],
    [0.535, ochre],
    [0.578, 0x234659],
    [0.754, white],
    [0.812, hull],
    [0.967, ochre],
    [1, oak],
  ];
  for (let i = 0; i < n; i++) {
    const u = i / n,
      v = (i + 1) / n;
    const point = (t: number, side: number, h: number): V => {
      const p = frame(t, 1, side);
      p[1] += h;
      return p;
    };
    k.quad(point(u, -1, 0), point(v, -1, 0), point(v, 1, 0), point(u, 1, 0), 0xc77746, Fx.deck);
    for (const side of [-1, 1]) {
      for (let j = 0; j < bands.length - 1; j++) {
        const [bottom, c] = bands[j],
          top = bands[j + 1][0];
        const a = frame(u, bottom, side),
          b = frame(v, bottom, side),
          f = frame(u, top, side),
          h = frame(v, top, side);
        const fx = j % 2 ? Fx.chrome : Fx.siding;
        if (side === -1) k.quad(a, b, h, f, c, fx);
        else k.quad(b, a, f, h, c, fx);
      }
      const a = point(u, side, 0);
      k.rod(a, point(u, side, 1.084), 0.089, oak, Fx.paint, 6);
      for (const j of [0, 0.471, 1.031]) {
        k.rod(point(u, side, j), point(v, side, j), j === 0 ? 0.174 : 0.081, j === 0 ? teak : gold, Fx.paint, 6);
      }
      if (i % 2 === 0 && i > 0 && i < 36) {
        const [x, y, z] = frame(u, 0.688, side);
        k.local(x, y, z, Math.atan2(side, ((beam(u) - beam(v)) * n) / 55), () => {
          k.rod([0, 0, -0.26], [0, 0, 0.134], 0.412, ochre, Fx.chrome, 11);
          k.rod([0, 0, 0.136], [0, 0, 0.161], 0.323, iron, Fx.glass, 11);
          k.rod(
            [0, 0, 0.162],
            [0, 0, 0.167],
            0.236,
            i % 4 === 0 ? 0xf9bf71 : 0x5497b3,
            i % 4 === 0 ? Fx.lamp : Fx.glass,
            10,
          );
        });
      }
    }
  }
  for (let j = 0; j < bands.length - 1; j++) {
    const [v, c] = bands[j],
      w = bands[j + 1][0];
    k.quad(frame(0, v, 1), frame(0, v, -1), frame(0, w, -1), frame(0, w, 1), c, Fx.siding);
  }
}
function quarterdeck(k: Kit) {
  k.box(0, 7.192, -21.957, 9.37, 3.717, 10.98, teak, Fx.siding);
  k.box(0, 9.136, -21.956, 10.048, 0.377, 11.551, oak, Fx.deck);
  k.box(0, 8.997, -21.956, 10.163, 0.126, 11.628, gold);
  k.box(0, 10.41, -21.611, 7.721, 2.247, 6.61, 0xbb6036, Fx.siding);
  k.box(0, 11.579, -21.61, 8.353, 0.256, 7.116, hull);
  for (const side of [-1, 1]) {
    k.local(side * 4.733, 7.735, -22.078, (side * Math.PI) / 2, () => {
      for (let j = -3; j <= 3; j++) {
        const x = j * 1.427;
        k.front(x, 0, 0.014, 1.204, 1.62, 0xffbc6e, Fx.lamp);
        k.box(x, 0, 0.049, 0.078, 1.627, 0.061, oak);
        k.box(x, 0, 0.049, 1.246, 0.077, 0.065, oak);
        k.box(x, 0.884, 0.067, 1.451, 0.146, 0.173, ochre);
      }
      k.box(0, -0.836, 0.116, 10.173, 0.123, 0.219, gold);
    });
    k.local(side * 3.877, 10.496, -21.614, (side * Math.PI) / 2, () => {
      k.front(0, 0, 0.028, 6.38, 1.549, 0x6988a7, Fx.glass);
      for (let j = -3; j <= 3; j++) k.box(j * 1.024, 0, 0.056, 0.114, 1.789, 0.159, white);
    });
    k.local(0, 10.43, -21.613 + 3.359 * side, side === 1 ? 0 : Math.PI, () => {
      k.front(0, 0, 0.045, 7.531, 1.58, 0x557b8c, Fx.glass);
      for (let j = -3; j <= 3; j++) k.box(j * 1.047, 0, 0.083, 0.134, 1.769, 0.112, white);
    });
    k.local(side * 4.674, 9.42, -18.178, (side * Math.PI) / 2, () => {
      k.ring(0, 0.513, 0, 0.392, 0.112, red, Fx.paint, 16);
      for (let j = 0; j < 4; j++) {
        const a = (j * Math.PI) / 2;
        k.box(Math.cos(a) * 0.394, 0.525 + Math.sin(a) * 0.394, 0, 0.223, 0.229, 0.233, white, Fx.paint, 0, 0, a);
      }
    });
  }
  k.local(0, 7.628, -27.571, Math.PI, () => {
    k.box(0, 0, 0, 6.067, 2.17, 0.312, hull);
    badge(k, 0, 0, 0.198, 5.87, 2.023, "seabird");
  });
  k.box(0, 7.087, -17.132, 2.133, 2.983, 2.647, hull, Fx.panel);
  k.ring(0, 10.237, -17.716, 0.771, 0.073, gold, Fx.chrome, 17);
  for (let j = 0; j < 10; j++) {
    const a = (j * TAU) / 10;
    k.rod([0, 10.237, -17.716], [Math.cos(a), 10.237 + Math.sin(a), -17.716], 0.041, teak);
  }
  for (let j = 0; j < 6; j++) {
    const z = -12.394 + 4.228 * j;
    k.box(0, 5.694, z, 4.661, 0.744, 2.791, oak, Fx.deck);
    k.box(0, 6.119, z, 4.886, 0.133, 2.897, teak, Fx.deck);
    for (let i = -3; i <= 3; i++) k.box(i * 0.6, 6.224, z, 0.148, 0.099, 2.917, hull);
  }
  for (const side of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      const z = -9.761 + 7.63 * i;
      k.oval(side * 6.462, 7.263, z, 1.888, 0.976, 5.991, white, Fx.paint, 14, 6);
      k.oval(side * 6.462, 7.517, z, 1.682, 0.616, 5.63, red, Fx.paint, 14, 5);
      for (const d of [-1, 1]) {
        k.post(side * 5.546, 5.857, z + d * 1.923, 0.089, 2.852, iron);
        k.rod([side * 5.546, 8.685, z + d * 1.923], [side * 6.517, 7.691, z + d * 1.923], 0.071, gold);
      }
    }
  }
}

function mast(k: Kit, z: number, h: number, w: number, brace: number) {
  k.local(0, 0, z, 0, () => {
    const foot = z < -10 ? 12.331 : 9.17;
    const span = (h - foot - 3.207) / 3;
    k.post(0, 5, 0, 0.417, h - 5, oak, Fx.siding, 11, 0.127);
    for (let j = 0; j < 3; j++) {
      const y = foot + (j + 1) * span;
      const width = w * (1 - 0.182 * j);
      const length = span - 0.741;
      const yard = 0.411;
      k.post(0, y - 0.51, 0, 0.527 - 0.092 * j, 0.52, gold, Fx.chrome, 11);
      k.local(0, y, yard, brace + 0.067 * j, () => {
        k.rod([-width - 0.391, 0, 0], [width + 0.391, 0, 0], 0.159, oak, Fx.paint, 8);
        const p = (u: number, v: number): V => {
          const f = 4 * u * (1 - u);
          return [
            (2 * u - 1) * width * (1 - 0.122 * v),
            (f * v ** 3 * 0.103 - v) * length - 0.085,
            0.101 + span * (0.184 + 0.079 * f) * Math.sin(v * 2.631) + 0.419 * v,
          ];
        };
        k.sheet(16, 9, p, (u, v) => tone(canvas, 0.974 + 0.04 * Math.cos(50.265 * u) - v * 0.014), Fx.paint);
        k.sheet(
          16,
          2,
          (u, v) => p(u, 0.914 + 0.042 * v),
          () => (j === 2 ? red : ochre),
        );
        for (const side of [-1, 1]) {
          const edge = width * side;
          k.rod([edge, 0, 0], [0, 2.217, -yard], 0.053, rope);
          k.rod([edge, 0, 0], [edge, -0.71 * span, -1.747], 0.033, rope);
          k.rod([edge, -0.71 * span, -1.747], [0, 6 - y, -3.236], 0.032, rope);
          k.rod([edge, 0, 0], [edge + 0.216 * side, 0, 0], 0.178, gold, Fx.chrome);
          k.rod(p((side + 1) * 0.5, 1), [edge, -span, -0.1], 0.038, rope);
        }
        if (j === 1 && Math.abs(z) < 1) {
          const patch = (a: number, r: number): V => {
            const [x, u, v] = p(0.5 + 0.164 * r * Math.cos(a), 0.507 - 0.291 * r * Math.sin(a));
            return [x, u, v + 0.067];
          };
          for (let i = 0; i < 32; i++) {
            const a = (i * TAU) / 32,
              b = ((i + 1) * TAU) / 32;
            k.tri(patch(a, 0), patch(a, 0.59), patch(b, 0.59), red);
            k.tri(patch(a, 0.671), patch((a + b) / 2, i % 2 === 1 ? 1.118 : 0.866), patch(b, 0.671), gold);
          }
        }
      });
      if (j === 0) {
        k.post(0, y + 0.144, 0, 0.772, 1.169, teak, Fx.deck, 14, 1.757);
        k.post(0, y + 1.265, 0, 1.791, 0.223, ochre, Fx.chrome, 14);
      }
    }
    const yy = foot + span;
    for (const side of [-1, 1]) {
      const base = beam((z + 27) / 55) * side;
      const y = z < -10 ? 9.23 : 6.56;
      const a: V = [base, y, -0.379];
      const b: V = [0.353 * side, yy, 0];
      for (let j = 0; j < 5; j++) {
        const u = j / 4;
        k.rod([a[0], y, a[2] - 3.96 * u], [b[0], b[1], -0.831 * u], 0.046, rope, Fx.paint, 4, 0.037, false);
      }
      for (let j = 0; j <= 23; j++) {
        const t = j / 24;
        const x = mix(a[0], b[0], t),
          height = mix(y, b[1], t),
          u = mix(a[2], 0, t);
        k.rod([x, height, u], [x, height, u - mix(3.96, 0.831, t)], 0.038, rope, Fx.paint, 4, 0.038, false);
      }
      k.rod([base, y, -3.641], [0, h - 2.51, 0], 0.042, rope);
    }
    k.post(0, h - 0.681, 0, 0.232, 0.654, gold, Fx.chrome);
    k.oval(0, h, 0, 0.678, 0.762, 0.678, 0xffc84e, Fx.chrome);
    k.sheet(
      12,
      3,
      (u, v) => [u * 5.78, h - 0.31 - v * (1 - 0.774 * u) * 2.41, 0.224 * Math.sin(9 * u)],
      (u) => (u < 0.274 ? gold : red),
      Fx.flag,
    );
  });
}
function stays(k: Kit, y1: number, z1: number, y2: number, z2: number, drape = 0) {
  const p = (u: number): V => [0, mix(y1, y2, u) - drape * 4 * u * (1 - u), mix(z1, z2, u)];
  for (let j = 0; j < 16; j++) {
    const u = j / 16;
    const a = p(u),
      b = p(u + 0.0625);
    k.rod(a, b, 0.043, rope, Fx.paint, 5, 0.043, false);
    if (!drape) continue;
    const c = [red, white, 0x48b4bf, ochre, 0xf27e34][j % 5];
    const v = p(u + 0.03125);
    v[1] -= 1.344;
    v[0] = 0.32 * Math.sin(j);
    k.tri(a, b, v, c);
    k.tri(b, a, v, c);
  }
}
export function clipper(k: Kit) {
  planks(k);
  quarterdeck(k);
  mast(k, -16.008, 34.612, 8.171, -0.314);
  mast(k, -0.73, 44.813, 11.961, -0.171);
  mast(k, 16.913, 39.416, 9.736, -0.129);
  k.rod([0, 6.44, 24], [0, 12.661, 41.131], 0.416, teak, Fx.siding, 9, 0.197);
  k.rod([0, 4.119, 29.529], [0, 12.613, 41.137], 0.073, rope);
  for (let i = 0; i < 3; i++) {
    const z = 32.983 + i * 4.037;
    const y = 9.666 + 1.483 * i;
    const top = 23 + i * 6.771;
    const c = i === 1 ? 0xffca73 : white;
    k.rod([0, y, z], [0, top, 17.056], 0.054, rope);
    const bottom = z - 7.641;
    k.sheet(
      9,
      8,
      (u, v) => {
        const a = u * (1 - v);
        return [
          0.51 * a + 1.67 * Math.sin(a * Math.PI) * Math.sin(Math.PI * (v + 0.252)),
          mix(y + 0.541, top - 0.735, v),
          mix(z - 0.781, 17, v) - a * (z - bottom),
        ];
      },
      () => c,
    );
  }
  stays(k, 43.949, -0.73, 38.631, 16.913, 4.828);
  stays(k, 33.887, -16.008, 43.949, -0.73, 4.851);
  stays(k, 33.887, -16.008, 9.345, -27.415, 2.341);
  stays(k, 43.949, -0.73, 18.352, 16.913);
  stays(k, 33.887, -16.008, 17.81, -0.73);
}
