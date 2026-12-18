import { Fx, type Kit, tone } from "./kit";
import { Menu } from "./summer-menu";

const white = 0xfff9dc,
  dark = 0x281e41,
  gold = 0xffb629,
  coral = 0xf33a34,
  mint = 0x5de5d8,
  leaf = 0x66a826,
  berry = 0xf26d9f;
const { sin, cos } = Math;

export function bream(k: Kit, x: number, y: number, z: number, size: number, pastry: boolean) {
  const s = size;
  const skin = pastry ? 0xe09a38 : 0xf64220;
  const ink = pastry ? 0x994515 : 0xffd993;
  const finish = pastry ? Fx.paint : Fx.ricePaper;
  k.oval(x + s * 0.168, y, z, s * 1.22, s * 0.896, s * 0.52, skin, finish, 11, 7, 0, 0, 0.122);
  k.oval(x - 0.023 * s, y + 0.39 * s, z, s * 0.681, s * 0.248, s * 0.104, ink, finish, 8, 4, 0, 0, 0.291);
  for (const d of [-1, 1]) {
    k.oval(x - 0.563 * s, y + d * 0.138 * s, z, s * 0.616, s * 0.313, s * 0.139, skin, finish, 8, 4, 0, 0, -d * 0.592);
    k.oval(
      x - 0.101 * s,
      y - 0.167 * s,
      z + s * 0.209 * d,
      s * 0.419,
      s * 0.227,
      s * 0.116,
      ink,
      finish,
      8,
      4,
      0,
      0,
      0.537,
    );
    const pupil = pastry ? ink : dark;
    k.oval(x + 0.484 * s, y + 0.13 * s, z + 0.214 * s * d, s * 0.2, s * 0.219, s * 0.087, white, Fx.paint, 7, 4);
    k.oval(x + 0.503 * s, y + 0.136 * s, z + 0.245 * s * d, s * 0.111, s * 0.133, s * 0.059, pupil, Fx.paint, 7, 4);
    if (s > 0.4) {
      k.oval(x + 0.486 * s, y + 0.164 * s, z + 0.272 * s * d, s * 0.048, s * 0.043, s * 0.025, white, Fx.neon, 6, 3);
      k.oval(
        x + 0.619 * s,
        y - 0.041 * s,
        z + 0.158 * s * d,
        s * 0.158,
        s * 0.057,
        s * 0.054,
        ink,
        finish,
        7,
        4,
        0,
        0,
        0.167,
      );
      for (let i = 0; i < 4; i++) {
        k.oval(
          x + (0.201 - i * 0.135) * s,
          y + s * (0.144 + 0.047 * (i % 2)),
          z + s * d * (0.251 - 0.015 * i),
          s * 0.071,
          s * 0.124,
          s * 0.027,
          ink,
          finish,
          6,
          4,
          0,
          0,
          -0.472,
        );
      }
    }
  }
}
export function soda(k: Kit, x: number, y: number, z: number, s: number, tint: number) {
  const large = s > 0.6;
  const n = large ? 14 : 8;
  const hue = tone(tint, 0.719);
  k.post(x, y, z, 0.132 * s, 0.031 * s, hue, Fx.lacquer, n);
  k.post(x, y + 0.031 * s, z, 0.142 * s, 0.504 * s, tint, Fx.lacquer, n, 0.123 * s);
  k.post(x, y + 0.522 * s, z, 0.125 * s, 0.078 * s, hue, Fx.lacquer, n, 0.09 * s);
  k.oval(x, y + 0.662 * s, z, 0.257 * s, 0.198 * s, 0.247 * s, tint, Fx.lacquer, n, 5);
  k.post(x, y + 0.702 * s, z, 0.099 * s, 0.17 * s, tint, Fx.lacquer, n, 0.071 * s);
  k.post(x, y + 0.854 * s, z, 0.104 * s, 0.105 * s, 0x215daa, Fx.paint, n);
  k.post(x, y + 0.947 * s, z, 0.113 * s, 0.048 * s, white, Fx.paint, n);
  k.post(x, y + 0.123 * s, z, 0.146 * s, 0.261 * s, white, Fx.paint, n, 0.141 * s);
  k.post(x, y + 0.274 * s, z, 0.149 * s, 0.058 * s, hue, Fx.paint, n);
  k.oval(x, y + 0.24 * s, z + 0.139 * s, 0.165 * s, 0.172 * s, 0.034 * s, coral, Fx.lacquer, 8, 4);
  k.oval(x, y + 0.657 * s, z + 0.1 * s, 0.094 * s, 0.099 * s, 0.053 * s, 0xbbffe8, Fx.lamp, 7, 4);
  k.box(x - 0.071 * s, y + 0.444 * s, z + 0.11 * s, 0.023 * s, 0.121 * s, 0.01 * s, 0xb4ffff, Fx.lamp);
}
export function cloud(k: Kit, x: number, y: number, z: number, s: number, c: number) {
  k.post(x, y, z, s * 0.035, s * 0.801, white, Fx.woodgrain, 7);
  k.oval(x, y + 0.965 * s, z, 0.727 * s, 1.068 * s, 0.699 * s, c, Fx.paint, 10, 7, 0, 0, 0.137);
  for (let i = 0; i < 6; i++) {
    const a = i * 2.431;
    k.oval(
      x + sin(a) * 0.172 * s,
      y + (0.74 + i * 0.096) * s,
      z + cos(a) * 0.172 * s,
      0.54 * s,
      0.529 * s,
      0.413 * s,
      tone(c, 0.965 + i * 0.019),
      Fx.paint,
      8,
      5,
    );
  }
}
export function snow(k: Kit, x: number, y: number, z: number, s: number, c: number) {
  k.post(x, y, z, 0.242 * s, 0.412 * s, white, Fx.paint, 12, 0.396 * s);
  k.post(x, y + 0.062 * s, z, 0.275 * s, 0.106 * s, 0x2167b4, Fx.paint, 12, 0.324 * s);
  k.post(x, y + 0.361 * s, z, 0.409 * s, 0.063 * s, coral, Fx.paint, 12);
  k.oval(x, y + 0.572 * s, z, 0.913 * s, 0.729 * s, 0.912 * s, white, Fx.paint, 10, 6);
  k.oval(x, y + 0.747 * s, z, 0.846 * s, 0.489 * s, 0.824 * s, c, Fx.paint, 10, 6);
  for (const d of [-1, 0, 1])
    k.oval(
      x + d * 0.21 * s,
      y + (0.651 - 0.062 * d) * s,
      z + (0.393 - d * d * 0.072) * s,
      0.115 * s,
      0.336 * s,
      0.097 * s,
      c,
      Fx.paint,
      6,
      4,
    );
  k.rod(
    [x + 0.131 * s, y + 0.457 * s, z],
    [x + 0.548 * s, y + 1.221 * s, z - 0.213 * s],
    0.041 * s,
    berry,
    Fx.paint,
    7,
  );
}
export function stallIcon(k: Kit, t: Menu) {
  const red = 0xeb3029;
  k.post(0, 3.178, 0, 0.081, 0.667, dark, Fx.lacquer);
  k.post(0, 3.493, 0, 0.637, 0.153, gold, Fx.chrome, 14, 0.666);
  k.post(0, 3.623, 0, 0.598, 0.079, dark, Fx.lacquer, 14);
  if (t === Menu.Fish || t === Menu.Taiyaki) {
    bream(k, 0, 4.275, 0, 1.389, t === Menu.Taiyaki);
  } else if (t === Menu.Candy) {
    for (const d of [1, -1, 0])
      cloud(k, d * 0.535, 3.689, -0.124 * d * d, d ? 0.793 : 1.167, [mint, berry, 0xffc635][1 + d]);
  } else if (t === Menu.Ramune) {
    soda(k, 0, 3.692, 0, 1.636, mint);
    for (const d of [-1, 1])
      for (let j = 0; j < 3; j++) {
        k.oval(
          (0.598 + 0.122 * sin(j * 2.31)) * d,
          3.753 + j * 0.418 + d * 0.112,
          0,
          0.173,
          0.169,
          0.172,
          mint,
          Fx.ricePaper,
        );
      }
  } else if (t === Menu.Ice) snow(k, 0, 3.686, 0, 1.477, mint);
  else if (t === Menu.Tako) {
    k.oval(0, 4.398, 0, 1.452, 1.325, 1.215, red, Fx.ricePaper, 14, 9);
    for (let i = 0; i < 8; i++) {
      const a = i * 0.7854;
      k.oval(
        0.554 * sin(a),
        3.826 + 0.049 * sin(3 * a),
        0.391 * cos(a),
        0.387,
        0.376,
        0.769,
        red,
        Fx.ricePaper,
        8,
        6,
        0.229 * sin(a * 2),
        a,
      );
    }
    k.rod([0, 4.187, 0.5], [0, 4.187, 0.84], 0.213, 0xff8937, Fx.ricePaper, 12, 0.261);
    k.rod([0, 4.187, 0.84], [0, 4.187, 0.85], 0.159, dark, Fx.paint, 12);
    for (const side of [-1, 1]) {
      k.oval(side * 0.284, 4.507, 0.542, 0.277, 0.343, 0.168, white);
      k.oval(side * 0.281, 4.486, 0.627, 0.121, 0.201, 0.096, dark);
      k.oval(side * 0.264, 4.53, 0.673, 0.057, 0.052, 0.039, white, Fx.neon, 6, 4);
    }
    k.oval(0, 4.828, 0, 1.192, 0.211, 1.028, white, Fx.paint, 13, 6);
    for (const d of [-1, 1])
      k.oval(-0.54, 4.963 + d * 0.127, 0.151, 0.515, 0.188, 0.197, white, Fx.paint, 9, 6, 0, 0, -0.521 * d);
  } else if (t === Menu.Corn) {
    k.oval(0, 4.412, 0, 0.823, 1.723, 0.786, gold, Fx.ricePaper, 12, 9);
    for (let i = -2; i <= 3; i++) {
      const r = 0.362 - 0.016 * i * i;
      for (let j = 0; j < 10; j++) {
        const a = j * 0.6283;
        k.oval(
          r * sin(a),
          4.359 + i * 0.213,
          cos(a) * r,
          0.193,
          0.169,
          0.211,
          (i * 5 + j) % 3 ? 0xffe254 : 0xffaf25,
          Fx.ricePaper,
          7,
          4,
        );
      }
    }
    for (const d of [-1, 1]) k.oval(d * 0.423, 3.984, 0, 0.469, 1.218, 0.442, leaf, Fx.paint, 9, 6, 0, 0, -0.68 * d);
  } else {
    k.post(0, 3.697, 0, 0.373, 0.418, red, Fx.ricePaper, 16, 0.951);
    k.post(0, 4.07, 0, 0.964, 0.083, white, Fx.paint, 16);
    k.oval(0, 4.171, 0, 1.851, 0.589, 1.838, 0xdc7627, Fx.paint, 14, 7);
    for (const d of [-1, 1])
      k.rod([d * 0.131, 4.38, 0.182], [0.733 + d * 0.13, 5.374, -0.083], 0.043, white, Fx.woodgrain);
    for (let j = -2; j <= 2; j++) {
      const x = 0.011 + 0.054 * j;
      k.rod([x, 4.341, 0.251], [x + 0.097, 4.703, 0.179], 0.027, gold, Fx.ricePaper, 6);
      k.rod([x + 0.097, 4.703, 0.179], [x + 0.345, 4.891, 0.038], 0.027, gold, Fx.ricePaper, 6);
    }
    for (let j = 0; j < 19; j++)
      k.box(
        0.764 * sin(j * 2.137),
        4.299 + 0.08 * cos(j * 1.143),
        0.564 * cos(j * 2.137),
        0.17,
        0.099,
        0.061,
        j % 4 ? leaf : coral,
        Fx.paint,
        0,
        j,
        0.395,
      );
  }
}
