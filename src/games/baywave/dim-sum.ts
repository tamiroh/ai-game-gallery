import { Fx, type Kit, tone, type V } from "./kit";
import { TAU } from "./map";
const { sin, cos, PI } = Math;

const white = 0xffedcb,
  peach = 0xffbd85,
  wheat = 0xdea052,
  black = 0x301d29,
  blush = 0xff8266;
const tea = 0x70ab32,
  ink = 0x275057,
  gold = 0xffb540,
  red = 0xc33234;

export function bun(k: Kit, r: number, mascot = false, pink = false) {
  const c = pink ? 0xffac9e : white;
  const folds = mascot ? 13 : 8;
  const n = mascot ? 91 : 24;
  const profile = (a: number, t: number): V => {
    const pleat = cos(a * folds + 3.921 * t);
    const top = Math.pow(t, 3.7);
    const ridge = 1 - 0.086 * top * pleat;
    const d = r * (0.073 + 0.934 * Math.pow(sin(0.677 + 2.442 * t), 0.787)) * ridge;
    const angle = a + 0.27 * t * t;
    return [d * sin(angle), r * (0.011 + 1.228 * t + 0.223 * top - 0.048 * top * pleat), d * cos(angle)];
  };
  k.sheet(
    n,
    mascot ? 28 : 8,
    (u, v) => profile(u * TAU, v),
    (_, v) => tone(c, 0.87 + 0.177 * v),
    Fx.satin,
    1,
  );
  k.oval(0, r * 0.039, 0, 1.612 * r, 0.242 * r, 1.611 * r, c, Fx.paint, mascot ? 24 : 8, 5);
  k.oval(0, r * 1.417, 0, 0.272 * r, 0.091 * r, 0.268 * r, peach, Fx.paint, 11, 5);
  if (!mascot) return;
  for (let i = 0; i < folds; i++)
    for (let j = 0; j < 13; j++) {
      const seam = (j: number) => {
        const t = 0.562 + 0.032 * j;
        const p = profile((i * TAU - 3.921 * t) / folds, t);
        p[0] *= 1.006;
        p[2] *= 1.006;
        return p;
      };
      k.rod(seam(j), seam(j + 1), 0.011 * r, peach, Fx.paint, 5, r * 0.012, false);
    }
  for (const d of [-1, 1]) {
    k.local(0.369 * d * r, r * 0.511, 0.941 * r, d * 0.414, () => {
      k.oval(0, 0, 0, 0.168 * r, 0.232 * r, 0.073 * r, black, Fx.lacquer, 12, 8);
      k.oval(-0.023 * r, 0.049 * r, 0.038 * r, 0.053 * r, 0.061 * r, 0.019 * r, white, Fx.lamp, 8, 5);
      k.oval(
        0.187 * d * r,
        -0.116 * r,
        -0.019 * r,
        0.193 * r,
        0.102 * r,
        0.038 * r,
        blush,
        Fx.paint,
        11,
        7,
        0,
        d * 0.147,
      );
    });
    const p = (i: number): V => [
      (0.173 * d * r * i) / 6,
      (0.436 - 0.078 * sin((PI * i) / 6)) * r,
      (1.013 - 0.017 * (i / 6) ** 2) * r,
    ];
    for (let j = 0; j < 6; j++) k.rod(p(j), p(j + 1), 0.018 * r, black, Fx.paint, 6);
    k.rod([0, 1.396 * r, 0], [0.098 * d * r, 1.628 * r, 0], 0.021 * r, tea, Fx.paint, 7);
    k.oval(
      0.199 * d * r,
      1.682 * r,
      0.033 * r,
      0.419 * r,
      0.139 * r,
      0.212 * r,
      d < 0 ? 0x348558 : tea,
      Fx.lacquer,
      13,
      7,
      -0.336,
      0,
      d * 0.49,
    );
  }
}

function shrimp(k: Kit, r: number) {
  k.oval(0, 0.479 * r, 0, 1.712 * r, 1.089 * r, 1.573 * r, peach, Fx.paint, 9, 5);
  for (let j = 0; j < 7; j++) {
    const a = (j * TAU) / 7;
    k.local(r * 0.629 * sin(a), 0.756 * r, r * 0.629 * cos(a), a, () => {
      k.oval(0, 0, 0, 0.722 * r, 1.155 * r, 0.518 * r, 0xffbe42, Fx.paint, 7, 4, 0.23);
    });
    k.oval(
      0.464 * r * cos(a),
      1.086 * r,
      0.464 * r * sin(a),
      0.367 * r,
      0.347 * r,
      0.341 * r,
      j % 2 ? 0xe2512d : tea,
      Fx.paint,
      6,
      4,
    );
  }
}
export function steamer(k: Kit, r: number, h: number, light = false) {
  const n = r > 1 ? 56 : 17;
  const bronze = 0x974525;
  k.post(0, 0, 0, r, h, 0xe7a257, Fx.woodgrain, n, 0.992 * r);
  k.post(0, h * 0.941, 0, 0.911 * r, h * 0.07, bronze, Fx.deck, n);
  for (const f of [0.062, 0.786]) {
    k.post(0, f * h, 0, r * 1.008, 0.101 * h, light ? gold : 0xc6783e, light ? Fx.lamp : Fx.paint, n);
  }
  if (r > 1) {
    for (let i = 0; i < 20; i++) {
      k.local(0, h * 0.478, r * 0.002, (i * TAU) / 20, () => {
        k.box(0, 0, r * 0.994, 0.087, h * 0.682, 0.041, bronze, Fx.woodgrain);
        for (const d of [-1, 1]) k.oval(0, h * 0.21 * d, r * 1.012, 0.063, 0.06, 0.051, 0xefc476, Fx.chrome, 7, 4);
      });
    }
  }
}
export function basket(k: Kit, size: number, menu: number) {
  steamer(k, size, size * 0.458);
  k.post(0, size * 0.453, 0, size * 0.831, size * 0.041, 0x729843, Fx.leaf, 12);
  const count = menu % 2 ? 4 : 3;
  for (let i = 0; i < count; i++) {
    const a = (i * TAU) / count;
    k.local(0.448 * size * sin(a), 0.493 * size, 0.448 * size * cos(a), a, () => {
      if (menu === 1) shrimp(k, 0.317 * size);
      else bun(k, 0.342 * size, false, menu === 2 || (menu === 3 && i === 1));
    });
  }
}

export function porcelain(k: Kit, r: number, full = true) {
  const h = r * 1.462;
  k.post(0, 0, 0, 0.692 * r, h * 0.172, ink, Fx.porcelain, 14);
  k.post(0, h * 0.12, 0, 0.678 * r, h * 0.88, white, Fx.porcelain, 18, r);
  for (const f of [0.23, 0.749, 0.928])
    k.post(0, f * h, 0, (0.669 + f * 0.374) * r, h * 0.066, f === 0.928 ? wheat : ink, Fx.lacquer, 16);
  for (let i = 0; i < 7; i++) {
    k.local(0, h * 0.482, 0, (i * TAU) / 7, () =>
      k.oval(0, 0, 0.839 * r, 0.213 * r, 0.374 * r, 0.093 * r, red, Fx.satin, 7, 5, 0.264, 0, 0.533),
    );
  }
  k.post(0, h * 0.994, 0, 0.908 * r, 0.009 * r, full ? 0xc27c2e : white, Fx.lacquer, 18);
}
export function teaTray(k: Kit, menu: number) {
  k.post(0, 0, 0, 0.323, 0.031, ink, Fx.lacquer, 18);
  k.post(0, 0.026, 0, 0.337, 0.019, white, Fx.porcelain, 18);
  k.post(0, 0.041, 0, 0.315, 0.011, gold, Fx.chrome, 18);
  k.local(0, 0.047, 0, 0, () => basket(k, 0.284, menu));
}
