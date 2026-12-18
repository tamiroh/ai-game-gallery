import { Grounds } from "./grounds";
import { Fx, type Kit } from "./kit";
import { cream, iron } from "./scenery";
import { pot } from "./architecture";
import { badge } from "./signs";

const { PI, sin, cos } = Math;
const teal = 0x135658,
  gold = 0xc18139,
  marble = 0xf7daaf,
  cocoa = 0x6c3a36,
  glow = 0xffc96f;
const trim = [0x196b73, 0xab463b, 0x3c568a, 0x488564, 0xe97444, 0x613e62, 0xb6584f, 0x31485d];
const brands = [7, 12, 18, 22, 1, 6, 3, 15, 11, 21, 4, 13, 8, 5, 2, 0];

function bloom(k: Kit, x: number, y: number, z: number, r: number) {
  k.oval(x, y, z, 2.152 * r, 2.152 * r, 0.152, teal, Fx.panel, 14, 5);
  for (let j = 0; j < 6; j++) {
    const a = (j * PI) / 3;
    k.oval(
      x + 0.491 * r * cos(a),
      y + 0.491 * r * sin(a),
      z + 0.073,
      r * 0.891,
      r * 0.367,
      0.128,
      j % 2 ? cream : glow,
      Fx.lamp,
      7,
      5,
      0,
      0,
      a,
    );
  }
  k.oval(x, y, z + 0.138, r * 0.441, r * 0.441, 0.141, gold, Fx.chrome, 7, 5);
}
function balcony(k: Kit, w: number) {
  k.box(0, 5.031, 0.377, w, 0.136, 1.362, teal, Fx.panel);
  k.box(0, 5.169, 0.366, w, 0.114, 1.436, marble, Fx.marble);
  k.box(0, 6.017, 1.067, w, 0.079, 0.093, gold, Fx.chrome);
  k.box(0, 5.528, 1.055, w, 0.054, 0.063, teal, Fx.panel);
  const n = Math.ceil(w / 0.364);
  for (let i = 0; i <= n; i++) {
    const x = (i / n - 0.5) * (w - 0.131);
    k.post(x, 5.188, 1.059, 0.022, 0.841, teal, Fx.paint, 5);
    if (i % 2 === 0) k.oval(x, 5.642, 1.054, 0.129, 0.249, 0.09, gold, Fx.chrome, 6, 4);
  }
  for (const d of [-1, 1]) {
    const x = d * (w / 2 - 0.104);
    k.box(x, 6.017, 0.611, 0.095, 0.086, 1.011, gold, Fx.chrome);
    k.post(x, 5.146, 1.046, 0.067, 0.954, teal, Fx.panel, 6);
    k.oval(x, 6.116, 1.051, 0.193, 0.251, 0.192, cream, Fx.lamp, 8, 4);
  }
}
function secondFloor(k: Kit, w: number, n: number, id: number) {
  const pane = w / n;
  for (let i = 0; i < n; i++) {
    const x = (i + 0.5 - n / 2) * pane;
    k.box(x, 7.004, 0.179, pane - 0.277, 3.847, 0.272, teal, Fx.panel);
    k.front(x, 6.772, 0.331, pane - 0.426, 3.186, 0xd7bfad, Fx.window + (id % 7), 1, 1, i + id, 2);
    k.box(x, 7.621, 0.396, pane - 0.331, 0.079, 0.171, gold, Fx.chrome);
    k.box(x, 6.824, 0.407, 0.097, 3.164, 0.116, teal, Fx.panel);
    for (let j = 0; j < 12; j++) {
      const p = (i: number): [number, number, number] => [
        x + cos((i * PI) / 12) * (pane * 0.5 - 0.141),
        7.639 + 1.023 * sin((i * PI) / 12),
        0.423,
      ];
      k.rod(p(j), p(j + 1), 0.068, marble, Fx.cutStone, 6, 0.068, false);
      if (j % 3 === 0) k.rod([x, 7.627, 0.424], p(j), 0.033, gold, Fx.chrome, 6, 0.031, false);
    }
  }
  for (let j = 0; j <= n; j++) {
    const x = w * (j / n - 0.5);
    k.box(x, 7.09, 0.149, 0.317, 4.083, 0.397, marble, Fx.cutStone);
    k.box(x, 8.676, 0.207, 0.552, 0.223, 0.437, gold, Fx.chrome);
  }
  k.box(0, 8.965, 0.213, w + 0.431, 0.419, 0.641, teal, Fx.panel);
  k.box(0, 9.176, 0.271, w + 0.569, 0.131, 0.704, marble, Fx.marble);
  k.box(0, 9.367, 0.214, w + 0.467, 0.187, 0.552, cocoa, Fx.brick);
}
function face(g: Grounds, x: number, z: number, w: number, angle: number, id: number, outer: boolean) {
  const brand = brands[id],
    c = trim[id % 8];
  const n = w > 12 ? 4 : 3;
  g.shop(x, z, w - 0.156, brand, angle, c);
  g.draw((k) =>
    k.local(x, 0, z, angle, () => {
      secondFloor(k, w, n, id);
      k.box(0, 4.921, 0.368, w + 0.381, 0.171, 0.713, cream, Fx.cutStone);
      k.box(0, 3.456, 1.738, w + 0.119, 0.141, 0.124, gold, Fx.chrome);
      if (outer) {
        for (let j = 0; j < 2 * n + 3; j++) {
          const span = w / (2 * n + 3);
          k.box((j - n - 1) * span, 3.266, 1.726, span - 0.023, 0.257, 0.092, j % 2 === 0 ? cream : c, Fx.paint);
        }
      }
    }),
  );
  g.detail(
    x,
    z,
    124,
    (k) => {
      if (outer) balcony(k, w * 0.678);
      for (const d of [-1, 1]) {
        bloom(k, d * w * 0.379, 4.146, 0.463, 0.412);
        k.post(d * (0.5 * w - 0.22), 3.337, 1.532, 0.044, 1.393, iron, Fx.chrome, 6);
        k.rod([d * (w * 0.5 - 0.22), 4.702, 1.532], [d * (w * 0.5 - 0.22), 4.702, 0.327], 0.052, iron, Fx.chrome, 6);
        k.rod([d * (w * 0.5 - 0.22), 3.883, 1.529], [d * (w * 0.5 - 0.22), 4.656, 0.357], 0.047, gold, Fx.chrome, 5);
        pot(k, d * (0.5 * w - 0.903), 0.035, 0.819, 0.792, 264 + id * 7 + d, true);
      }
      const lo = w * 0.214;
      k.box(lo, 4.917, 1.326, 0.104, 0.111, 2.031, iron, Fx.panel);
      k.post(lo, 3.956, 2.173, 0.059, 0.966, iron, Fx.chrome, 7);
      k.local(lo, 4.134, 2.151, PI / 2, () => {
        k.box(0, 0, 0, 1.916, 0.871, 0.157, c, Fx.panel);
        for (const d of [-1, 1]) {
          k.box(0, d * 0.45, 0, 1.939, 0.053, 0.191, gold, Fx.chrome);
          k.local(0, 0, 0, d > 0 ? 0 : PI, () => badge(k, 0, 0, 0.094, 1.776, 0.719, brand));
        }
      });
    },
    angle,
  );
  for (const d of [-1, 1]) {
    const delta = d * (w * 0.5 - 0.791);
    g.solid(x + cos(angle) * delta, z - sin(angle) * delta, 0.581, 0.594, 1.293);
  }
}
export function opalShops(g: Grounds) {
  const edge = 7.161,
    length = 20.119,
    depth = 17.25;
  const w = length - edge,
    d = depth - edge;
  let i = 0;
  for (const u of [-1, 1])
    for (const v of [-1, 1]) {
      const x = u * (edge + w / 2),
        z = v * (edge + d / 2);
      g.structure(x, z, w, d, 10.514);
      g.draw((k) => {
        k.box(x, 4.926, z, w, 9.843, d, marble, Fx.cutStone);
        k.box(x, 9.614, z, w + 0.363, 0.272, d + 0.363, cream, Fx.marble);
        k.box(x, 9.866, z, w + 0.531, 0.166, d + 0.516, teal, Fx.paint);
        k.box(x, 10.125, z, w - 0.218, 0.412, d - 0.212, 0x487d75, Fx.roof);
        k.box(x, 10.334, z, w - 1.157, 0.198, d - 1.114, 0x365664, Fx.roof);
        for (const a of [-1, 1]) {
          const p = x + (w / 2 - 0.338) * a;
          k.box(p, 10.644, z, 0.196, 0.578, d - 0.621, teal, Fx.panel);
          k.box(x, 10.644, z + (d / 2 - 0.313) * a, w - 0.621, 0.578, 0.218, teal, Fx.panel);
          for (const b of [-1, 1]) {
            const q = z + b * (d / 2 - 0.334);
            k.post(p, 10.217, q, 0.444, 1.03, teal, Fx.panel, 8, 0.24);
            k.oval(p, 11.331, q, 0.416, 0.666, 0.41, gold, Fx.chrome, 8, 6);
          }
        }
      });
      face(g, x, v * edge, w, v === 1 ? PI : 0, i++, false);
      face(g, u * edge, z, d, (-u * PI) / 2, i++, false);
      face(g, x, v * depth, w, v > 0 ? 0 : PI, 8 + i - 2, true);
      face(g, u * length, z, d, (u * PI) / 2, 8 + i - 1, true);
      g.s.flush(534);
    }
}
