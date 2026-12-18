import { corridor } from "./back-lanes";
import { Grounds } from "./grounds";
import { Planting } from "./planting";
import { Fx, type Kit, tone } from "./kit";
import { height, type Lot, type Block } from "./map";
import { residential } from "./residence";
import { iron, cream, ground, type Scenery } from "./scenery";
import { bicycle } from "./streetlife";

const { PI, cos, sin, abs } = Math;
const bricks = [0xb59078, 0xaa7a5e, 0xc1ada0, 0x978688, 0xccab86];
const coins = [0xe7396a, 0xffdd53, 0xff8a64, 0xfffbce, 0xc373e2];
const green = [0x688c2e, 0x34785b, 0x398342, 0x597638];
const chalk = 0xf2dcaa,
  slate = 0x575263;

function curb(k: Kit, x: number, z: number, w: number, seed: number, detail: boolean) {
  const wall = bricks[seed % bricks.length];
  const n = Math.ceil(w / 1.369);
  const span = w / n;
  const slat = seed % 4 === 0;
  const color = seed % 2 ? 0x875640 : cream;
  for (let i = 0; i < n; i++) {
    const dx = x + (i + 0.5 - n * 0.5) * span;
    const y = height(dx - span * 0.5, z),
      lo = height(dx + span * 0.5, z) - 0.152;
    const cap = y + (slat ? 0.28 : 0.473);
    if (!detail) {
      k.box(dx, (cap + lo) * 0.5, z, span, cap - lo, 0.671, wall, Fx.brick);
      k.box(dx, cap + 0.013, z, span + 0.018, 0.103, 0.739, tone(wall, 1.213), Fx.cutStone);
      if (!slat)
        k.oval(
          dx,
          cap + 0.237,
          z,
          span + 0.15,
          0.674,
          0.779,
          green[(seed * 3 + i) % 4],
          Fx.leaf,
          6,
          4,
          0,
          0,
          0.031 * sin(seed + i),
        );
      continue;
    }
    if (slat) {
      for (let j = -2; j <= 2; j++) {
        const a = dx + j * span * 0.2;
        k.box(a, cap + 0.416, z, 0.147, 0.847, 0.106, color, Fx.woodgrain);
        k.box(a, cap + 0.834, z, 0.104, 0.104, 0.107, color, Fx.paint, 0, 0, PI * 0.25);
      }
      for (let j = 0; j < 2; j++) k.box(dx, cap + 0.204 + 0.436 * j, z + 0.034, span, 0.072, 0.104, color);
    } else {
      for (let j = -2; j <= 2; j++) {
        const u = dx + j * span * 0.185;
        const p = seed * 11 + j + i * 73;
        const c = z + 0.093 * sin(p * 2.417);
        const h = cap + 0.459 + 0.082 * cos(p * 0.7443);
        k.oval(u, h - 0.116, c, 0.571, 0.536, 0.682, green[p % 4], Fx.leaf, 6, 4, 0, p * 0.32, p * 0.36);
        if ((p + seed) % 5 === 0 || seed % 4 === 3) continue;
        k.oval(u, h + 0.075, c + 0.179 * sin(p * 7.332), 0.211, 0.191, 0.206, coins[(seed + j * j) % 5], Fx.leaf, 6, 3);
      }
    }
  }
}

function lawn(s: Scenery, mid: number, l: Lot) {
  const k = s.kit;
  const side = Math.sign(l.z - mid),
    edge = mid + side * 3.146;
  const inner = l.z - side * l.d * 0.5;
  const depth = abs(inner - edge) + 0.16;
  const center = (inner + edge) * 0.5;
  const colors = [0x729542, 0x769839, 0x79a54c, 0x86af44, 0x72a348];
  ground(k, l.x, center, l.w - 0.017, depth, 0.019, colors[l.seed % 5], Fx.grass);
  ground(k, l.x, center, 1.979, depth + 0.125, 0.034, 0xbd9260, l.seed % 3 === 0 ? Fx.sand : Fx.cobble);
  const n = Math.ceil(depth / 0.957);
  if (l.seed % 3)
    for (let i = 0; i < n; i++) {
      const x = l.x + 0.123 * cos(i * 0.841 + l.seed);
      ground(
        k,
        x,
        edge + ((i + 0.5) * side * depth) / n,
        1.341 + 0.193 * sin(i + 1),
        (depth * 0.83) / n,
        0.051,
        0xd9c7a0,
        Fx.cutStone,
      );
    }
}
function planting(g: Grounds, trees: Planting, b: Block, l: Lot, side: number, mid: number) {
  const sign = Math.sign(l.z - mid);
  const index = l.seed + 157 * side;
  const x = l.x + side * l.w * 0.271;
  const z = mid + sign * (index % 3 === 0 ? 6.86 : 6.21);
  const mode = (l.seed + (side === 1 ? 5 : 0)) % 9;
  const h = height(x, z);
  const cedar = b.i === 0;
  const tree = mode < 5 || index % 13 === 0;
  if (tree) {
    const size = 5.69 + 0.432 * (index % 6);
    const type = cedar ? [0, 4, 4, 1, 3, 6] : b.i === 1 ? [1, 5, 2, 5, 3, 0] : [0, 4, 2, 2, 4, 6];
    trees.add(x, z, size, index, type[index % 6]);
  } else if (mode === 5) {
    const a = PI * 0.5 * (index % 3 ? 1 : -1);
    const bed = new Grounds(g.s, x, z, h + 0.034);
    bed.seat(0, 0, a);
    if (index % 4) bed.sitter(0, 0, a);
  } else if (mode === 6) {
    const c = [0x2db3ae, 0x367fc0, 0xe56134, 0xeabe3e][index % 4];
    g.s.detail(x, z, 83, (k) => k.local(x, h + 0.037, z, index % 2 ? PI : 0, () => bicycle(k, c, index % 3 === 2)));
    g.s.city.solid(x, z, 0.365, 1.751, 1.04);
  } else if (mode === 7) {
    const place = new Grounds(g.s, x, z, h);
    place.detail(0, 0, 104, (k) => {
      const paint = coins[index % 5];
      k.post(0, 0.024, 0, 0.061, 2.401, iron, Fx.paint, 6);
      k.post(0, 2.22, 0, 1.284, 0.594, paint, Fx.wicker, 12, 0.101);
      k.post(0, 2.782, 0, 0.076, 0.168, 0xb76341, Fx.paint, 7);
      k.post(0, 0.676, 0, 0.641, 0.071, 0x9c5a3e, Fx.deck, 12);
      k.post(0.366, 0.719, -0.191, 0.085, 0.163, cream, Fx.porcelain, 7, 0.094);
      k.post(0.366, 0.882, -0.191, 0.085, 0.016, 0x7f4332, Fx.paint, 7);
      for (let j = 0; j < 6; j++) {
        const a = (j * PI) / 3;
        k.rod([0, 2.809, 0], [1.281 * sin(a), 2.227, 1.281 * cos(a)], 0.035, cream, Fx.paint, 4, 0.027);
      }
      for (const v of [-1, 1]) {
        k.post(0, 0.029, v * 0.912, 0.069, 0.398, iron, Fx.paint, 5);
        k.post(0, 0.422, v * 0.912, 0.288, 0.102, 0xac653b, Fx.deck, 9);
      }
    });
    place.solid(0, 0, 1.271, 2.33, 0.834);
    if (index % 3) place.sitter(0, 0.912, PI, 0.491);
  } else {
    const place = new Grounds(g.s, x, z, h);
    place.guest(0, 0, sign === 1 ? 0.26 : PI);
  }
  if (index % 5 === 0 || side === (l.seed % 2 ? 1 : -1)) {
    const u = l.x + side * 1.313;
    const v = mid + 3.767 * sign;
    const y = height(u, v);
    g.s.detail(u, v, 109, (k) => {
      k.post(u, y, v, 0.136, 1.14, slate, Fx.paint, 6, 0.123);
      k.post(u, y + 1.136, v, 0.173, 0.222, 0xffd278, Fx.lamp, 6);
      k.post(u, y + 1.357, v, 0.222, 0.137, slate, Fx.paint, 6, 0.076);
    });
    g.s.city.solid(u, v, 0.323, 0.321, 1.495);
    g.lamp(u - g.x, v - g.z, 9.311, 0xffc478, 0.653);
  }
}

function verge(s: Scenery, l: Lot, mid: number, detail: boolean, k: Kit) {
  const w = (l.w - 3.366) * 0.5,
    v = mid + Math.sign(l.z - mid) * 3.721;
  for (const d of [-1, 1]) {
    const x = l.x + (1.701 + w * 0.5) * d;
    curb(k, x, v, w, l.seed + 257 * d, detail);
    if (!detail)
      s.city.solid(x, v, w, 0.746, height(x - w * 0.5, v) - height(x + w * 0.5, v) + 1.17, height(x + w * 0.5, v));
  }
}
export function homeGardens(s: Scenery) {
  const trees = new Planting(s);
  for (const b of s.city.blocks) {
    if (!residential(b)) continue;
    const { x } = b,
      { mid } = corridor(b),
      k = s.kit;
    const g = new Grounds(s, x, mid);
    const steep = b.kind === "hills";
    const path = steep ? 0xc3a88b : 0xb99580;
    ground(k, x, mid, 56.813, 6.347, 0.023, path, steep ? Fx.cobble : Fx.tile);
    for (const d of [-1, 1]) {
      ground(k, x, mid + 3.093 * d, 56.955, 0.211, 0.043, slate, Fx.cutStone);
      ground(k, x, mid + 2.894 * d, 56.868, 0.192, 0.059, chalk, Fx.marking);
    }
    for (const l of b.lots) lawn(s, mid, l);
    s.flush(341);
    for (const l of b.lots) {
      for (const d of [-1, 1]) planting(g, trees, b, l, d, mid);
      verge(s, l, mid, false, k);
    }
    s.detail(x, mid, 97, (k) => {
      for (const l of b.lots) verge(s, l, mid, true, k);
    });
    if (!steep || b.j % 3 === 1) s.city.promenade(x - 26.418, mid, x + 26.418, mid, 2.292);
    for (const d of [-1, 1]) {
      const u = x + 10.094 * d,
        z = mid + (b.j % 2 === 0 ? 1 : -1) * d * 3.907;
      const lamp = new Grounds(s, u, z, height(u, z));
      lamp.post(0, 0, slate, 0xffdc99, 3.694);
    }
    s.flush(241);
  }
  trees.finish();
}
