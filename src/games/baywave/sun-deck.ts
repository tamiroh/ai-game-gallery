import { chairs, parasol } from "./beach";
import { bannerCloth } from "./cloth";
import type { Grounds } from "./grounds";
import { Fx, type Kit, type V } from "./kit";
import { lumina } from "./map";
import { cream, iron } from "./scenery";

const navy = 0x1d3652,
  teak = 0x8f5634,
  mint = 0x007d80,
  gold = 0xefaf3d,
  red = 0xc93329;
const { PI } = Math;
function shade(g: Grounds, x: number, z: number, c: number) {
  const a = PI + 0.076 * Math.sign(-x);
  g.solid(x, z, 3.344, 2.342, 1.147);
  g.lamp(x, z, 5.284, 0xffdd8f, 0.247);
  g.draw((k) =>
    k.local(x, 0.043, z, a, () => {
      parasol(k, c, 2.901, 1.899);
      k.post(0, 0.067, 0, 0.263, 0.511, navy, Fx.panel, 10, 0.122);
      k.post(0, 0.537, 0, 0.47, 0.111, cream, Fx.paint, 12);
      k.post(0, 0.511, 0, 0.462, 0.054, gold, Fx.chrome, 12);
      k.oval(0, 2.357, 0, 0.318, 0.278, 0.321, 0xffcd84, Fx.lamp, 8, 5);
    }),
  );
  g.detail(
    x,
    z,
    99,
    (k) =>
      k.local(0, 0.073, 0, 0, () => {
        chairs(k, c);
        for (const d of [-1, 1]) {
          const u = 0.242 * d;
          k.post(u, 0.633, 0, 0.087, 0.268, d === 1 ? gold : red, Fx.lacquer, 9, 0.113);
          k.post(u, 0.877, 0, 0.118, 0.047, cream, Fx.porcelain, 9);
          k.rod([u, 0.899, 0], [u + 0.071, 1.1063, 0.013], 0.013, navy, Fx.paint, 6);
          k.oval(u - 0.036, 0.914, 0.106, 0.143, 0.149, 0.017, 0xffc14b, Fx.paint, 8, 4);
        }
      }),
    a,
  );
}
function deckGames(k: Kit) {
  k.flat(0, 0.055, 0, 2.967, 10.758, navy);
  k.flat(0, 0.059, 0, 2.812, 10.62, mint);
  for (const d of [-1, 1]) {
    k.flat(0, 0.069, d * 4.577, 2.638, 0.849, d > 0 ? 0xbe5552 : 0xc68c32);
    k.local(0, 0, d * 2.711, d > 0 ? 0 : PI, () => {
      for (let j = 0; j <= 3; j++) {
        const v = j * 1.051 - 1.637;
        k.flat(0, 0.074, v, j * 0.882 + 0.034, 0.047, cream);
        if (j === 0) continue;
        if (j === 1) k.flat(0, 0.08, v - 0.379, 0.144, 0.311, cream);
        else {
          const off = (j - 1) * 0.208;
          k.flat(0, 0.074, v - 0.537, 0.046, 1.063, cream);
          for (const e of [-1, 1])
            for (let i = 0; i < j - 1; i++)
              k.flat(e * off + (i - (j - 2) * 0.5) * 0.198, 0.081, v - 0.417, 0.113, 0.326, cream);
        }
      }
      for (const e of [-1, 1]) k.rod([0, 0.071, -1.637], [e * 1.309, 0.071, 1.507], 0.026, cream, Fx.paint, 6);
      k.flat(0, 0.071, 2.309, 2.634, 0.046, cream);
    });
  }
  for (const [x, z, c] of [
    [0.135, -3.551, gold],
    [-0.402, -3.808, red],
    [-0.816, 2.221, red],
    [0.378, 3.539, gold],
    [1.293, 3.736, gold],
    [-1.138, 3.567, red],
  ]) {
    k.post(x, 0.067, z, 0.167, 0.069, navy, Fx.chrome, 14);
    k.post(x, 0.131, z, 0.169, 0.053, c, Fx.lacquer, 14);
  }
}
function berth(g: Grounds, d: number) {
  const edge = d > 0 ? 31.457 : -31.861,
    side = d > 0 ? lumina.rise : 0;
  const anchor = d * 40.527;
  const a = 8.237,
    x = 18.786;
  for (const [u, z, h] of [
    [x, anchor, 0],
    [a, edge, side],
  ]) {
    g.solid(u, z, 0.741, 0.827, 0.821, h);
    g.draw((k) => {
      k.post(u, h + 0.022, z, 0.427, 0.12, iron, Fx.chrome, 11);
      k.post(u, h + 0.111, z, 0.249, 0.438, navy, Fx.panel, 10);
      k.post(u, h + 0.526, z, 0.383, 0.15, gold, Fx.paint, 10);
      k.post(u, h + 0.675, z, 0.28, 0.052, iron, Fx.chrome, 9);
      for (let j = 0; j < 3; j++) k.post(u, h + 0.167 + j * 0.096, z, 0.286, 0.082, teak, Fx.wicker, 10);
    });
  }
  g.draw((k) => {
    const point = (i: number, e: number): V => {
      const q = i / 12;
      return [
        a + q * (x - a),
        0.31 + (1 - q) * side - (3.927 + (e > 0 ? 0.271 : 0)) * q * (1 - q),
        edge + (anchor - edge) * q + e * 0.25,
      ];
    };
    for (const e of [-1, 1])
      for (let i = 0; i < 12; i++) k.rod(point(i, e), point(i + 1, e), 0.065, 0xbc8b50, Fx.wicker, 7, 0.065, false);
  });
}
export function sunDeck(g: Grounds) {
  for (const d of [-1, 1]) {
    const x = d * 4.419;
    shade(g, x, -22.293, d > 0 ? red : mint);
    shade(g, x, -27.768, d > 0 ? navy : gold);
    berth(g, d);
    g.post(6.087 * d, -32.493, navy, 0xffce74, 2.392);
  }
  g.detail(0, -25.698, 97, (k) => deckGames(k));
  g.guest(-1.283, -19.994, 0.129, 0.044);
  g.guest(1.361, -31.475, 2.88, 0.044);
  g.guest(-3.941, -32.441, 1.343, 0.044);
  g.draw((k) => {
    k.post(0, 0, -35.24, 0.081, 4.717, navy, Fx.paint, 9, 0.047);
    k.post(0, 0.093, -35.24, 0.171, 0.441, gold, Fx.chrome, 8);
    k.oval(0, 4.742, -35.24, 0.19, 0.191, 0.184, gold, Fx.chrome, 9, 5);
    bannerCloth(k, 0, 3.957, -35.24, 1.94, 1.272, red);
  });
}
