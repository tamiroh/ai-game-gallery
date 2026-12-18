import { pot } from "./architecture";
import { type Grounds } from "./grounds";
import { Fx, type Kit } from "./kit";
import { type Block, type Lot } from "./map";
import { forklift } from "./port";
import { cream, iron, wood } from "./scenery";
import { bicycle } from "./streetlife";

const { sin, cos, PI } = Math;
const gold = 0xffbf3c,
  teal = 0x1b675c,
  pine = 0xb37b4b,
  black = 0x383445;
export function pallet(k: Kit, index: number) {
  const mark = [10, 19, 21, 12, 18, 16][index % 6];
  for (const x of [-0.765, 0, 0.765]) {
    k.box(x, 0.096, 0, 0.124, 0.208, 1.046, wood, Fx.deck);
  }
  for (let j = -3; j <= 3; j++) k.box(0, 0.206, j * 0.161, 1.809, 0.051, 0.132, pine, Fx.deck);
  for (let row = 0; row < 1 + (index % 2); row++)
    for (const s of [-1, 1]) {
      const x = s * 0.446,
        y = 0.593 + row * 0.742;
      k.box(x, y, 0, 0.864, 0.716, 0.931, pine, Fx.woodgrain);
      for (const d of [-1, 1]) {
        k.box(x + d * 0.379, y, 0, 0.094, 0.746, 0.978, wood, Fx.woodgrain);
        k.box(x, y + d * 0.298, 0.476, 0.826, 0.077, 0.048, wood, Fx.woodgrain);
        k.box(x + d * 0.217, y, -0.007, 0.033, 0.732, 0.959, teal);
      }
      k.front(x, y, 0.485, 0.389, 0.296, 0xffffff, Fx.decal, 1, 1, 0, mark);
    }
}
function unloading(g: Grounds, b: Block, l: Lot, i: number) {
  const a = l.face * PI * 0.5;
  const nx = sin(a),
    nz = cos(a),
    end = (l.face % 2 ? l.w : l.d) * 0.5;
  const room = (l.face % 2 ? l.d : l.w) * 0.5;
  const side = l.face % 2 !== 0;
  const working = (b.j + i + b.i) % 4 === 2;
  const x = l.x - g.x + nx * end,
    z = l.z - g.z + nz * end;
  if (working) {
    const center = room * 0.204;
    const px = x + nz * center + nx * 1.531,
      pz = z - nx * center + nz * 1.531;
    const w = side ? 1.963 : 5.043,
      d = side ? 5.043 : 1.963;
    if (!g.s.city.occupied({ x: g.x + px, z: g.z + pz, w, d }, 0.127)) {
      g.solid(px, pz, w, d, 2.67);
      g.detail(px, pz, 129, (k) => k.local(0.985, 0.027, 0, -PI * 0.5, () => forklift(k)), a);
      g.lamp(px, pz, 5.976, 0xffa83a, 0.558);
    }
  }
  const p = -room * 0.607;
  const xx = x + nz * p + nx * 0.932,
    zz = z - nx * p + nz * 0.932;
  const w = side ? 1.083 : 1.773,
    d = side ? 1.773 : 1.083;
  if (g.s.city.occupied({ x: xx + g.x, z: zz + g.z, w, d }, 0.12)) return;
  g.solid(xx, zz, w, d, 1.476);
  g.detail(xx, zz, 108, (k) => pallet(k, i + b.j + 3), a);
  if (working) {
    const qx = xx + 2.294 * nz,
      qz = zz - 2.294 * nx;
    if (!g.s.city.occupied({ x: qx + g.x, z: qz + g.z, w: 0.566, d: 0.566 }, 0.18)) g.guest(qx, qz, a + 1.437);
  }
}

function yard(g: Grounds, l: Lot, d: number, span: number, i: number, mark: number) {
  const angle = d === 1 ? PI : 0,
    n = -d;
  const x = l.x - g.x,
    z = l.z - g.z + n * l.d * 0.5;
  const splay = l.workshop ? 1.37 : 1.236;
  const gap = Math.abs(z) - span * 0.5;
  const depth = Math.min(1.493, splay + gap);
  if (l.workshop) {
    for (const dir of [-1, 1]) {
      const u = x + dir * 8.539;
      g.planter(u, z + n * 0.782, 3.026, 1.081, 0x95633e, true);
    }
    const q = x + n * 4.792;
    g.detail(
      q,
      z,
      102,
      (k) => {
        k.box(0, 4.674, 0.887, 0.143, 0.162, 1.979, iron);
        k.box(0, 3.637, 1.436, 0.207, 1.939, 1.497, black);
        for (const t of [-1, 1])
          k.local(t * 0.136, 3.63, 1.417, t * PI * 0.5, () => {
            k.front(0, 0, 0, 1.466, 1.717, 0xffffff, Fx.sign + mark);
            k.box(0, -0.937, 0, 1.624, 0.068, 0.223, gold, Fx.lamp);
          });
      },
      angle,
    );
    return;
  }
  const shift = (i % 2 ? 1 : -1) * l.w * 0.319;
  const u = x + shift,
    v = z + n * 0.814;
  if (i % 4 === 1) {
    g.solid(u, v, 1.917, 0.533, 1.23);
    g.detail(u, v, 93, (k) => bicycle(k, teal, true), angle + PI * 0.491);
  } else if (i % 4 === 3) {
    g.solid(u, v, 1.805, 1.018, 1.254);
    g.detail(u, v, 94, (k) => pallet(k, i), angle);
  } else {
    g.planter(u, v, 3.372, depth - 0.1, 0x925c47, i % 3 === 0);
  }
  if (i % 3 === 2 && span > 7.218) g.guest(x - shift * 0.842, z + n * 1.329, angle + PI + 0.361);
  if (i % 5 === 1 && span > 7.02) {
    const q = x - shift * 0.471,
      r = z + n * 0.922;
    g.seat(q, r, angle);
    if (i % 2) g.sitter(q, r, angle);
  }
  if (i % 3 === 1) g.detail(x - shift, z + n * 0.68, 78, (k) => pot(k, 0, 0.041, 0, 1.427, i * 1379, true), angle);
}
export function loadingYards(g: Grounds, b: Block, span: number, mark: number) {
  const east = b.i === 9;
  for (const [i, l] of b.lots.entries()) {
    if (!l.workshop) unloading(g, b, l, i);
    yard(g, l, Math.sign(l.z - g.z), span, i + 3 * b.j + 2 * b.i, mark);
  }
  const shade = east ? 0x1c5069 : 0x6c3f38;
  for (let j = 0; j < 2; j++) {
    const sign = j * 2 - 1;
    const x = sign * 22.692;
    const start = b.lots[j],
      end = b.lots[j + 2];
    const a = start.z + start.d * 0.5 - g.z,
      depth = end.z - end.d * 0.5 - g.z - a;
    const center = a + depth * 0.5;
    g.detail(x, center, 141, (k) => {
      for (const d of [-1, 1]) {
        k.box(0, 5.189, d * (depth * 0.5 - 0.29), 0.387, 0.532, 0.812, shade, Fx.panel);
        k.box(0, 4.021, d * (depth * 0.5 - 0.38), 0.207, 1.843, 0.467, shade);
        k.rod([0, 3.578, d * (depth * 0.5 - 0.343)], [0, 5.21, d * (depth * 0.5 - 1.626)], 0.063, shade, Fx.paint, 5);
      }
      k.box(0, 5.211, 0, 0.262, 0.316, depth + 0.155, shade);
      k.box(0, 5.407, 0, 0.399, 0.071, depth + 0.184, shade);
      k.box(0, 5.009, 0, 0.397, 0.071, depth + 0.18, shade);
      k.box(0, 4.883, 0, 0.141, 0.154, depth * 0.52, east ? 0x8ce5ed : 0xffedc8, Fx.lamp);
      if (east) {
        for (let j = 0; j < 3; j++) {
          const z = (j - 1) * depth * 0.265;
          k.post(0, 4.381, z, 0.027, 0.539, iron, Fx.paint, 5);
          k.post(0, 4.176, z, 0.307, 0.271, iron, Fx.panel, 9, 0.086);
          k.post(0, 4.119, z, 0.254, 0.064, cream, Fx.lamp, 8);
        }
      } else
        for (let j = -4; j <= 4; j++) {
          const z = j * depth * 0.096;
          const c = [gold, 0xf2694c, teal, 0x397cc5, cream][(j + 8 + b.i) % 5];
          for (const d of [-1, 1]) {
            k.tri([0, 4.872, z - 0.321 * d], [0, 4.184, z], [0, 4.872, z + 0.321 * d], c);
          }
        }
    });
    g.lamp(x, center, 9.528, east ? 0xa5edff : 0xffca6c, 0.671);
  }
}
