import { Kit, Fx, type V } from "./kit";
import { TAU, dice } from "./map";

const { sin, cos, PI } = Math;
export const paperInks = {
  indigo: 0x282459,
  violet: 0x5a4290,
  blue: 0x24588e,
  teal: 0x148792,
  red: 0xc43653,
  honey: 0xf5ac36,
  sky: 0x54c3d4,
  gold: 0xffd065,
  pink: 0xfc8165,
  cream: 0xffefc4,
  midnight: 0x171c40,
};
const { indigo, violet, blue, teal, red, honey, sky, gold, pink, cream, midnight } = paperInks;
export function star(k: Kit, x: number, y: number, z: number, r: number, c = gold, fx = Fx.lamp, points = 4) {
  const p = (i: number): V => {
    const f = r * (i % 2 ? 0.383 : 1),
      a = (i * PI) / points;
    return [x - f * sin(a), y + f * cos(a), z];
  };
  for (let i = 0; i < points * 2; i++) k.tri([x, y, z + 0.077 * r], p(i), p(i + 1), c, fx);
}
export function letter(k: Kit, w: number, tint = cream) {
  k.box(0, 0, 0, w, 0.622 * w, 0.062 * w, tint, Fx.washi);
  for (const f of [-1, 1]) {
    k.rod([w * 0.486 * f, -w * 0.298, 0.034 * w], [0, 0.037 * w, 0.035 * w], 0.012 * w, honey, Fx.paint, 5);
    k.rod([w * 0.491 * f, w * 0.295, 0.039 * w], [0, -w * 0.071, 0.041 * w], 0.031 * w, blue, Fx.paint, 5);
    for (let i = 0; i < 5; i++)
      k.box(
        f * (0.073 + 0.091 * i) * w,
        w * 0.276,
        0.037 * w,
        w * 0.048,
        w * 0.033,
        0.008 * w,
        i % 2 ? blue : red,
        Fx.washi,
        0,
        0,
        0.282,
      );
  }
  k.rod([0, -w * 0.056, w * 0.032], [0, -w * 0.056, w * 0.08], w * 0.105, red, Fx.lacquer, 13);
  star(k, 0, -w * 0.056, w * 0.083, 0.071 * w, gold, Fx.chrome, 5);
}
export function cloud(k: Kit, x: number, y: number, z: number, r: number, c = cream) {
  for (const [a, b, w, h] of [
    [-0.646, 0.009, 0.753, 0.417],
    [0.693, -0.013, 0.702, 0.389],
    [0.266, 0.141, 0.673, 0.662],
    [-0.198, 0.174, 0.923, 0.794],
    [0, -0.064, 1.886, 0.371],
  ]) {
    k.oval(x + r * a, y + r * b, z, r * w, r * h, 0.196 * r, c, Fx.washi, 11, 6);
  }
}
function clock(k: Kit, x: number, y: number, r: number) {
  k.rod([x, y, 0.069], [x, y, 0.134], r, honey, Fx.chrome, 22);
  k.rod([x, y, 0.13], [x, y, 0.155], r * 0.877, cream, Fx.lamp, 22);
  for (const d of [-1, 1]) {
    k.rod([x, y, 0.16], [x + r * 0.43 * d, y + r * (d === 1 ? 0.547 : 0.098), 0.16], 0.023, midnight, Fx.paint, 6);
  }
  for (let i = 0; i < 12; i++) {
    const t = (TAU * i) / 12;
    k.rod(
      [x + 0.671 * r * sin(t), y + 0.671 * r * cos(t), 0.159],
      [x + 0.811 * r * sin(t), y + 0.811 * r * cos(t), 0.159],
      r * 0.031,
      red,
      Fx.paint,
      5,
    );
  }
}
function tower(k: Kit, x: number, w: number, h: number, c: number, seed: number, tall = false) {
  const trim = tall ? red : seed % 2 ? honey : teal;
  k.box(x, h * 0.5, 0, w, h, 0.141, c, Fx.washi);
  k.front(x - w * 0.341, h * 0.5, 0.074, w * 0.082, h, cream, Fx.washi);
  k.front(x + w * 0.341, h * 0.5, 0.074, w * 0.082, h, cream, Fx.washi);
  k.box(x, h - 0.066, 0, w * 1.068, 0.141, 0.188, cream, Fx.washi);
  k.local(x, 0, 0, PI, () => {
    k.front(0, h * 0.491, 0.073, w * 0.845, h * 0.814, midnight, Fx.washi);
    for (let j = 0; j < 3; j++) {
      const y = (0.181 + 0.225 * j) * h;
      for (const side of [-1, 1]) {
        k.front(side * w * 0.217, y, 0.079, w * 0.182, h * 0.114, (j + side + seed) % 3 ? gold : sky, Fx.lamp);
      }
    }
    star(k, 0, h * 0.812, 0.078, w * 0.186, cream, Fx.lamp, 5);
    k.front(0, 0.136, 0.079, w * 0.237, 0.269, red, Fx.washi);
  });
  const rows = Math.floor((h - (tall ? 0.612 : 0)) / 0.419);
  for (let j = 0; j < rows; j++) {
    const y = 0.233 + 0.418 * j;
    for (let i = -1; i <= 1; i++)
      k.front(x + i * w * 0.195, y, 0.079, 0.101, 0.212, (i + seed + j) % 4 ? gold : midnight, Fx.lamp);
  }
  k.rod([x, h, 0], [x, h + w * (tall ? 0.941 : 0.657), 0], w * 0.77, trim, Fx.washi, 4, 0.011);
  if (tall) {
    clock(k, x, h - 0.548, w * 0.289);
    k.post(x, h + 0.671 * w, 0, 0.026, w * 0.821, honey, Fx.chrome, 6);
    k.front(x + 0.181, h + 1.274 * w, 0, 0.364, 0.205, red, Fx.flag);
    k.oval(x, h + 1.482 * w, 0, 0.127, 0.134, 0.127, gold, Fx.lamp);
  }
}
export function skyline(k: Kit, d: number, row: number) {
  if (row === 0) {
    tower(k, d * 1.081, 0.596, 1.846, teal, d);
    tower(k, d * 1.691, 0.582, 1.896, blue, 2 + d);
    tower(k, d * 2.567, 1.109, d > 0 ? 2.76 : 2.921, d > 0 ? blue : violet, 6 + d, true);
    tower(k, d * 3.661, 0.997, d > 0 ? 1.744 : 2.081, red, 4);
    tower(k, d * 4.608, 0.813, 2.54, teal, 4 - d);
    tower(k, d * 5.265, 0.432, 1.326, blue, 4 - d);
    for (const [a, y, r, c] of [
      [1.551, 2.937, 0.634, cream],
      [4.212, 3.254, 0.749, sky],
    ]) {
      k.post(d * a, 0.061, -0.117, 0.018, y, honey, Fx.chrome, 6);
      cloud(k, a * d, y, -0.144, r, c);
    }
  } else if (row === 1) {
    const r = dice(433 + d);
    for (let j = 0; j < 7; j++) {
      const x = (0.874 + j * 0.703) * d,
        h = 0.344 + 1.114 * r(),
        c = [violet, pink, blue, red, teal, sky, indigo][j];
      k.box(x, 0.5 * h, 0.023, 0.686, h, 0.137, c, Fx.washi);
      k.box(x, h - 0.026, 0.022, 0.712, 0.071, 0.177, gold, Fx.lamp);
      k.tri([x - 0.381, h, 0.071], [x + 0.381, h, 0.071], [x, h + 0.343, 0.073], indigo, Fx.washi);
      k.tri([x - 0.381, h, 0.071], [x, h + 0.343, 0.073], [x + 0.381, h, 0.071], indigo, Fx.washi);
      k.post(x + 0.172, h - 0.14, 0.023, 0.048, 0.421, red, Fx.washi, 5);
      for (let i = -1; i <= 1; i++) k.front(x + 0.178 * i, h * 0.657, 0.094, 0.091, 0.136, gold, Fx.lamp);
      k.front(x, 0.103, 0.097, 0.123, 0.205, indigo, Fx.paint);
    }
  } else {
    for (let j = 0; j < 3; j++) {
      const c = [indigo, teal, sky][j];
      const top = (x: number) => 0.536 + 0.121 * sin(4.026 * x + j) - 0.136 * j;
      k.sheet(
        41,
        1,
        (u, v) => {
          const x = 0.333 + 5.201 * u;
          return [x * d, v * top(x), j * 0.114];
        },
        () => c,
        Fx.washi,
        2,
      );
      k.sheet(
        41,
        1,
        (u, v) => {
          const x = 0.333 + 5.201 * u;
          return [x * d, top(x) - 0.041 * v, j * 0.114 + 0.007];
        },
        () => (j === 0 ? gold : cream),
        Fx.lamp,
      );
    }
  }
}
export function folio(k: Kit, d: number) {
  k.box(3.018 * d, -0.443, 0, 6.02, 0.126, 7.507, red, Fx.washi);
  for (const f of [-1, 1]) {
    k.box(3.016 * d, -0.434, f * 3.756, 5.994, 0.04, 0.02, honey, Fx.chrome);
  }
  const curve = (u: number) => 0.116 * sin(PI * u) + 0.094 * sin(1.67 * PI * u);
  for (let j = 0; j < 6; j++) {
    const y = -0.39 + j * 0.065;
    for (const f of [-1, 1]) {
      k.sheet(
        20,
        1,
        (u, v) => [d * (0.026 + u * 5.889), y + 0.065 * v + u * 0.066, f * (3.621 + 0.032 * (j % 2))],
        () => (j % 2 ? 0xf9da95 : cream),
        Fx.washi,
      );
    }
    k.box(d * 5.857, y + 0.081, 0, 0.092, 0.072, 7.233, j % 2 ? cream : 0xf7d194, Fx.washi);
  }
  k.sheet(
    23,
    1,
    (u, v) => [d * (0.021 + u * 5.894), curve(u) * 0.211 + u * 0.066, 7.274 * (v - 0.5)],
    () => cream,
    Fx.washi,
  );
  for (const f of [-1, 1])
    k.sheet(
      23,
      1,
      (u, v) => [d * (0.021 + u * 5.895), curve(u) * 0.211 + u * 0.066 - 0.094 * v, 3.637 * f],
      () => cream,
      Fx.washi,
    );
  k.box(3.043 * d, 0.071, 0, 5.476, 0.023, 6.587, honey, Fx.chrome);
  k.box(3.04 * d, 0.084, 0, 5.31, 0.011, 6.44, indigo, Fx.washi);
  const rand = dice(387 + d);
  for (let i = 0; i < 71; i++)
    k.flat(
      d * (0.423 + rand() * 5.206),
      0.096,
      6.181 * (rand() - 0.5),
      0.049,
      0.047,
      rand() > 0.5 ? gold : sky,
      Fx.lamp,
    );
}
