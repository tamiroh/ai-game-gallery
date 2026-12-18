import { Fx, type Kit, tone, type V } from "./kit";
import { crane } from "./paper-flight";
import type { Gallery } from "./kinetic-score";
import { TAU } from "./map";

const { PI, sin, cos } = Math;
const mint = 0x3bf8e4,
  cream = 0xfff3d3,
  gold = 0xf19929,
  red = 0xe34931,
  sky = 0x2dc0db,
  pink = 0xe14d91,
  ink = 0x112549;
export const palettes = {
  DAWN: [0x942e28, 0xdd5321, 0xffd359, 0xff7931, 0xec9750],
  BREEZE: [0x234875, 0x227e88, 0x88ffe4, 0x10c5cf, 0x47e0bb],
  TIDE: [0x213269, 0x057cb0, 0x69eeff, 0xff834e, 0x2396d9],
  ORBIT: [0x2c1a55, 0x6d4198, 0xffcd90, 0xefa2ff, 0x836eff],
  CRANES: [0x194b59, 0xb8352e, 0xffda75, 0xff6458, 0x65dca3],
};

function sun(k: Kit, id: number) {
  const day = id % 2 === 0;
  k.oval(0, 0, 0, 0.969, 0.969, 0.583, day ? gold : red, Fx.lacquer, 15, 9);
  k.oval(0, 0, 0, 0.774, 0.774, 0.682, day ? 0xffe375 : 0xff9733, Fx.lamp, 12, 8);
  k.ring(0, 0, 0, 0.538, 0.046, red, Fx.lacquer, 18);
  const n = day ? 9 : 12;
  const ray = (j: number, r: number, h: number): V => [r * sin((j * TAU) / n), r * cos((j * TAU) / n), h];
  for (let j = 0; j < n; j++) {
    const a = ray(j - 0.381, 0.553, 0),
      b = ray(j + 0.381, 0.553, 0),
      tip = ray(j + 0.366, j % 2 ? 1.096 : 0.951, 0);
    for (const sign of [-1, 1]) {
      const p = ray(j, 0.681, 0.128 * sign);
      const left = sign > 0 ? a : b,
        right = sign > 0 ? b : a;
      k.tri(left, right, p, gold, Fx.chrome);
      k.tri(right, tip, p, 0xffc850, Fx.facet);
      k.tri(p, tip, left, day ? red : gold, Fx.lacquer);
    }
    k.oval(...tip, 0.121, 0.121, 0.121, 0xffcc75, Fx.lamp, 6, 4);
  }
}

function wheel(k: Kit, id: number) {
  const shades = [pink, 0xffc247, 0x24c295, sky, 0xb97acc];
  const n = id % 2 ? 5 : 6;
  for (let i = 0; i < n; i++) {
    const at = (i * TAU) / n,
      c = shades[(i + id) % 5];
    const blade = (u: number, v: number): V => {
      const r = 0.099 + v * (0.947 - 0.141 * u) - 0.137 * sin(PI * u) * sin(PI * v);
      const a = at + 1.119 * u - 0.411 * v;
      return [r * sin(a), r * cos(a), 0.366 * sin(u * PI) * v - 0.196 * v + 0.099 * sin(PI * v)];
    };
    k.sheet(9, 4, blade, (u, v) => (u < 0.134 ? cream : tone(c, 0.811 + 0.29 * v)), Fx.lacquer);
    for (let j = 0; j < 9; j++) k.rod(blade(j / 9, 1), blade((j + 1) / 9, 1), 0.014, cream, Fx.lamp, 4, 0.014, false);
  }
  k.oval(0, 0, 0, 0.368, 0.368, 0.359, gold, Fx.chrome, 11, 7);
  k.oval(0, 0, 0, 0.214, 0.214, 0.475, 0xffe386, Fx.lamp, 10, 5);
}

function comet(k: Kit, id: number) {
  const c = [0x33b8da, 0xffbb47, 0xa27aea, 0xcf4896, 0x4877e3][id % 5];
  const planet = (u: number, v: number): V => {
    const a = (v - 0.5) * 3.14,
      b = u * TAU;
    const t = 0.641 * cos(a);
    return [t * cos(b), 0.613 * sin(a), -t * sin(b)];
  };
  k.sheet(
    20,
    16,
    planet,
    (_, v) => (Math.abs(v - 0.391) < 0.056 ? cream : tone(c, 0.813 + 0.15 * sin(v * 25))),
    Fx.facet,
    1,
  );
  for (let j = 0; j < 2; j++) {
    const r = j ? 0.987 : 0.853;
    const orbit = (i: number): V => {
      const a = (i * TAU) / 25;
      return [r * cos(a) * 0.935, r * (0.351 * cos(a) + 0.269 * sin(a)), r * sin(a) * 0.944];
    };
    for (let i = 0; i < 25; i++)
      k.rod(
        orbit(i),
        orbit(i + 1),
        j ? 0.027 : 0.074,
        j ? 0xffed9a : gold,
        j ? Fx.lamp : Fx.chrome,
        6,
        undefined,
        false,
      );
    if (j) k.oval(...orbit(id * 3), 0.267, 0.267, 0.267, cream, Fx.lamp, 9, 6);
  }
  k.oval(-0.791, 0.634, 0, 0.28, 0.271, 0.281, c, Fx.lacquer, 10, 6);
  k.rod([-0.412, 0.403, 0], [-0.741, 0.56, 0], 0.02, gold, Fx.chrome, 5);
}

function fish(k: Kit, id: number) {
  const c = [red, 0xf7a51e, 0x1f98cd, 0xda335e][id % 4],
    base = id % 3 ? cream : c;
  k.oval(0.093, 0, 0, 1.627, 0.932, 0.737, base, Fx.lacquer, 17, 9, 0, 0, -0.061);
  k.oval(0.366, 0.054, 0, 0.921, 0.836, 0.673, c, Fx.facet, 12, 7, 0, 0, 0.151);
  k.oval(-0.248, 0.159, 0, 0.369, 0.649, 0.598, c, Fx.lacquer, 11, 7, 0, 0, 0.612);
  k.oval(0.049, -0.128, 0, 1.336, 0.661, 0.68, cream, Fx.lacquer, 14, 8, 0, 0, -0.06);
  k.oval(0.339, 0.366, 0.027, 0.264, 0.212, 0.263, ink, Fx.lacquer, 8, 5);
  k.oval(-0.265, 0.44, 0, 0.745, 0.224, 0.137, c, Fx.lacquer, 10, 5, 0, 0, -0.366);
  k.oval(0.878, -0.086, 0, 0.131, 0.139, 0.253, 0xff9a56, Fx.lamp, 10, 5);
  for (const d of [-1, 1]) {
    const edge = (u: number, v: number): V => [
      -0.513 - v * (0.616 - 0.121 * sin(PI * u)),
      d * (u - 0.091) * (0.156 + 0.471 * v),
      0.172 * v * sin(u * PI + 0.633),
    ];
    k.sheet(7, 4, edge, (u, v) => (v > 0.782 ? 0xffce6b : tone(c, 0.752 + 0.35 * u)), Fx.satin);
    k.rod(edge(0.047, 0), edge(0.883, 1), 0.018, 0xffbc73, Fx.lamp, 5, 0.013);
    k.oval(0.595, 0.079, d * 0.243, 0.214, 0.22, 0.13, gold, Fx.chrome, 10, 6, 0, 0.43 * d);
    k.oval(0.613, 0.08, d * 0.274, 0.173, 0.174, 0.108, ink, Fx.lacquer, 9, 6);
    k.oval(0.635, 0.117, d * 0.327, 0.063, 0.061, 0.034, cream, Fx.lamp, 7, 4);
    k.oval(0.094, -0.113, d * 0.369, 0.544, 0.202, 0.183, c, Fx.satin, 9, 6, 0, d * 0.541, 0.493);
    for (let j = 0; j < 4; j++)
      k.oval(
        -0.44 + 0.171 * j,
        0.139 + 0.069 * (j % 2),
        d * (0.284 + 0.025 * j),
        0.113,
        0.11,
        0.08,
        gold,
        Fx.chrome,
        7,
        4,
      );
  }
}

export function suspended(k: Kit, g: Gallery, id: number) {
  switch (g.name) {
    case "DAWN":
      sun(k, id);
      break;
    case "BREEZE":
      wheel(k, id);
      break;
    case "TIDE":
      fish(k, id);
      break;
    case "ORBIT":
      comet(k, id);
      break;
    case "CRANES":
      k.local(0, -0.198, 0, -1.571, () =>
        crane(k, 0.783, [red, cream, 0xffaa37, mint][id % 4], 0.639 + sin(id) * 0.356),
      );
      break;
  }
}
