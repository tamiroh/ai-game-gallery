import type { Grounds } from "./grounds";
import { Fx, type Kit, type V } from "./kit";
import { lumina, TAU } from "./map";
import { telescope } from "./plane-spotting";
import { raisedLetters } from "./raised-letters";
import { cream, iron } from "./scenery";

const { PI, cos, sin } = Math;
const deck = lumina.rise + 0.043;
const navy = 0x173448,
  gold = 0xffb84a,
  wood = 0x823e21,
  trim = 0xbb722e,
  sea = 0x0b6374,
  red = 0xd73a29,
  ink = 0x182c40;

function wheel(k: Kit) {
  k.post(0, 0, 0.213, 0.469, 0.112, navy, Fx.chrome, 14);
  k.post(0, 0.097, 0.221, 0.324, 1.292, wood, Fx.woodgrain, 14, 0.177);
  for (const y of [0.166, 0.257, 1.153]) k.post(0, y, 0.221, 0.363 - 0.122 * y, 0.077, gold, Fx.chrome, 14);
  k.rod([0, 1.382, -0.768], [0, 1.382, 0.516], 0.189, trim, Fx.chrome, 18);
  k.rod([0, 1.382, -0.507], [0, 1.382, 0.423], 0.272, ink, Fx.chrome, 18);
  k.rod([0, 1.382, -0.627], [0, 1.382, -0.412], 0.305, gold, Fx.chrome, 20);
  k.rod([0, 1.382, -0.884], [0, 1.382, -0.719], 0.211, gold, Fx.chrome, 14, 0.289);
  k.rod([0, 1.382, -0.911], [0, 1.382, -0.874], 0.159, navy, Fx.chrome, 16);
  k.local(0, 1.382, -0.952, PI, () => raisedLetters(k, "L", 0, 0, 0, 0.149, gold));
  const pt = (a: number, r: number, z = -0.676): V => [cos(a) * r, 1.382 + sin(a) * r, z];
  for (let j = 0; j < 12; j++) {
    const a = (j * PI) / 6;
    k.rod(pt(a, 0.157), pt(a, 0.854), 0.052, wood, Fx.woodgrain, 8, 0.039);
    k.rod(pt(a, 0.302), pt(a, 0.399), 0.083, trim, Fx.bronze, 9, 0.048);
    k.rod(pt(a, 0.628), pt(a, 0.721), 0.045, gold, Fx.chrome, 7, 0.089);
    k.rod(pt(a, 0.853), pt(a, 1.122), 0.061, wood, Fx.woodgrain, 9, 0.078);
    k.rod(pt(a, 0.924), pt(a, 0.967), 0.082, gold, Fx.chrome, 9);
    k.rod(pt(a, 1.112), pt(a, 1.217), 0.084, j === 3 ? red : wood, Fx.lacquer, 9, 0.061);
    k.rod(pt(a, 1.216), pt(a, 1.241), 0.067, gold, Fx.chrome, 8);
    k.rod(pt(a, 0.799, -0.781), pt(a, 0.799, -0.564), 0.043, gold, Fx.chrome, 8);
    for (let i = 0; i < 4; i++) {
      const b = a + (i * PI) / 24,
        c = b + PI / 24;
      k.rod(pt(b, 0.812), pt(c, 0.812), 0.096, wood, Fx.lacquer, 9, 0.096, false);
      for (const d of [-1, 1])
        k.rod(
          pt(b, 0.808, -0.676 + 0.091 * d),
          pt(c, 0.808, -0.676 + 0.091 * d),
          0.016,
          gold,
          Fx.chrome,
          5,
          0.016,
          false,
        );
    }
  }
}
function rose(k: Kit, r: number, y: number) {
  k.post(0, y, 0, r, 0.007, gold, Fx.chrome, 48);
  k.post(0, y + 0.008, 0, r * 0.951, 0.005, ink, Fx.paint, 48);
  for (let j = 0; j < 32; j++) {
    k.local(0, y, 0, (-j * TAU) / 32, () => {
      const mark = j % 4 === 0;
      k.flat(0, 0.015, -r * 0.877, (mark ? 0.028 : 0.016) * r, r * (mark ? 0.127 : 0.082), mark ? gold : cream);
      if (j % 4) return;
      const d = j % 8 === 0 ? r * 0.788 : r * 0.479;
      const col = j === 0 ? red : cream;
      const a: V = [0, 0.017, 0],
        b: V = [-0.094 * r, 0.017, -0.189 * r],
        c: V = [0, 0.017, -d],
        e: V = [0.094 * r, 0.017, -0.189 * r];
      k.tri(a, e, c, col);
      k.tri(a, c, b, trim);
    });
  }
}
function compass(k: Kit) {
  k.post(0, 0, 0, 0.347, 0.091, ink, Fx.bronze, 12);
  k.post(0, 0.089, 0, 0.309, 1.003, wood, Fx.woodgrain, 12, 0.206);
  k.post(0, 1.082, 0, 0.261, 0.188, gold, Fx.bronze, 14, 0.377);
  for (const y of [0.128, 0.877, 1.269]) k.post(0, y, 0, y > 1 ? 0.406 : 0.344 - 0.093 * y, 0.088, gold, Fx.chrome, 18);
  k.rod([-0.716, 1.186, 0], [0.716, 1.186, 0], 0.041, gold, Fx.chrome, 7);
  for (const v of [-1, 1]) k.oval(0.601 * v, 1.231, 0, 0.288, 0.284, 0.285, v === 1 ? red : sea, Fx.lacquer, 9, 6);
  rose(k, 0.371, 1.361);
  k.oval(0, 1.401, 0, 0.081, 0.073, 0.083, gold, Fx.chrome);
}
function shipBell(k: Kit) {
  k.post(0, 0, 0, 0.286, 0.142, navy, Fx.chrome, 11);
  k.post(0, 0.097, 0, 0.141, 2.423, wood, Fx.woodgrain, 10, 0.104);
  k.rod([0, 2.427, 0], [0, 2.427, 1.013], 0.092, wood, Fx.woodgrain, 8);
  k.rod([0, 1.901, 0], [0, 2.424, 0.411], 0.065, trim, Fx.chrome, 8);
  for (const y of [0.164, 0.319, 2.246, 2.482]) k.post(0, y, 0, 0.165, 0.083, gold, Fx.chrome, 9);
  k.post(0, 2.128, 0.838, 0.066, 0.357, navy, Fx.chrome, 9);
  k.post(0, 1.625, 0.838, 0.453, 0.183, gold, Fx.chrome, 21, 0.311);
  k.post(0, 1.79, 0.838, 0.311, 0.301, gold, Fx.bronze, 21, 0.236);
  k.post(0, 2.089, 0.838, 0.241, 0.12, gold, Fx.chrome, 21, 0.097);
  k.post(0, 1.604, 0.838, 0.463, 0.057, trim, Fx.chrome, 21);
  k.post(0, 1.596, 0.838, 0.394, 0.016, ink, Fx.paint, 21);
  k.post(0, 1.289, 0.838, 0.041, 0.349, iron, Fx.chrome, 8);
  k.oval(0, 1.347, 0.838, 0.177, 0.192, 0.178, gold, Fx.chrome, 10, 6);
  k.post(0, 0.731, 0.838, 0.041, 0.564, cream, Fx.wicker, 7);
  k.post(0, 0.653, 0.838, 0.091, 0.169, cream, Fx.wicker, 8, 0.053);
}
export function shipHelm(g: Grounds) {
  const z = 33.823;
  g.solid(0, z - 0.233, 1.773, 1.271, 2.694, deck);
  g.solid(0, 24.631, 0.593, 1.041, 2.589, deck);
  g.lamp(0, z, 8.479, 0xffbb64, 0.661);
  g.lamp(0, 24.25, 7.641, 0xffc467, 0.514);
  g.detail(0, z, 149, (k) => k.local(0, deck, 0, 0, () => wheel(k)));
  g.detail(0, 24.184, 131, (k) => k.local(0, deck, 0, 0, () => shipBell(k)));
  g.draw((k) => {
    k.local(0, deck, 28.007, 0, () => rose(k, 2.815, 0.037));
    for (const d of [-1, 1]) {
      const x = d * 2.347;
      g.solid(x, z - 0.652, 1.201, 0.792, 1.427, deck);
      k.local(x, deck, z - 0.652, 0, () => compass(k));
      const u = d * 6.603;
      g.solid(u, 33.044, 0.748, 0.744, 1.792, deck);
      g.detail(u, 33.044, 117, (k) => k.local(0, deck - 0.055, 0, 0, () => telescope(k, 1)), d * 0.847);
      const v = d * 3.236;
      k.post(v, deck, 38.897, 0.457, 0.139, ink, Fx.chrome, 11);
      k.post(v, deck + 0.121, 38.897, 0.267, 0.639, navy, Fx.panel, 10);
      k.post(v, deck + 0.387, 38.897, 0.316, 0.264, 0xa07752, Fx.wicker, 11);
      k.post(v, deck + 0.711, 38.897, 0.364, 0.152, trim, Fx.chrome, 11);
      g.solid(v, 38.897, 0.783, 0.792, 0.872, deck);
      k.post(v, deck + 0.859, 38.897, 0.263, 0.032, gold, Fx.chrome, 12);
    }
  });
  g.guest(-3.956, 36.419, -2.292, deck);
}
