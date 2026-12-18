import { bicycle } from "./streetlife";
import { Grounds } from "./grounds";
import { corridor, stream } from "./back-lanes";
import { shopFrame, pot } from "./architecture";
import { Fx, type Kit, type V } from "./kit";
import { cream, iron, wood, lantern, type Scenery } from "./scenery";
import { type Block, type Lot } from "./map";
import { badge } from "./signs";

const { PI, sin, cos } = Math;
const dark = 0x35354a,
  brass = 0xd79946,
  green = 0x237560,
  jade = 0x72c9b8,
  blue = 0x29609d,
  lime = 0xe4ce37,
  cherry = 0xb32739,
  cocoa = 0x78413b,
  coral = 0xf26644,
  amber = 0xffda92,
  rose = 0xff7b9d;

const rows = [
  { stores: [2, 6, 4, 21, 18, 2, 4, 3], frame: 0x205765, light: 0x88dfed },
  { stores: [11, 7, 1, 11, 3, 2, 8, 6], frame: cherry, light: 0xff9456 },
  { stores: [13, 10, 17, 20, 6, 9, 2, 14], frame: green, light: 0xf1d298 },
  { stores: [2, 23, 5, 1, 7, 14, 2, 3], frame: 0xb9647e, light: 0xffbed8 },
  { stores: [0, 3, 10, 14, 0, 8, 16, 6], frame: blue, light: 0x8beaf5 },
  { stores: [14, 8, 6, 2, 17, 1, 22, 14], frame: 0xe78934, light: 0xffbc73 },
];
type Row = (typeof rows)[number];
function family(b: Block) {
  if (b.kind === "beach") return [4, 5, 4, 3][b.j - 5];
  if (b.i === 3) return b.j === 6 ? 2 : [1, 0, 3][b.j - 2];
  return b.j === 4 ? 1 : b.j === 3 ? 5 : 0;
}
export function storeRow(b: Block) {
  return b.kind === "shops" || b.kind === "beach" || (b.kind === "station" && b.i === 4);
}
export function outlet(b: Block, l: Lot) {
  return l.venue === undefined && (l.seed + b.j * 2) % 5 !== 1;
}
function valance(k: Kit, w: number, shade: number, style: number) {
  if (style === 1) {
    k.box(0, 3.351, 0.753, w, 0.167, 1.654, cocoa, Fx.woodgrain, 0.165);
    for (let i = 0; i < 7; i++) {
      const x = ((i - 3) * (w - 0.417)) / 7;
      const col = i === 0 || i === 6 ? 0xe25134 : shade;
      k.box(x, 2.979, 1.482, (w - 0.478) / 7 - 0.061, 0.601, 0.049, col, Fx.paint, 0.051);
      k.box(x, 2.787, 1.529, 0.192, 0.182, 0.037, cream, Fx.paint, 0, 0, 0.785);
    }
    lantern(k, w * 0.461, 2.342, 1.342, 0xff693d, 0.356);
    k.post(w * 0.461, 2.652, 1.342, 0.031, 0.518, dark, Fx.paint, 6);
  } else {
    const n = Math.ceil(w / 0.642),
      dx = w / n;
    for (let j = 0; j < n; j++) {
      const x = (j + 0.5) * dx - w / 2;
      const c = j % 2 ? shade : cream;
      k.box(x, 3.268, 0.891, dx, 0.082, 1.881, c, Fx.paint, 0.276);
      k.box(x, 2.888, 1.789, dx, 0.292, 0.063, c);
    }
  }
}
function sideSign(k: Kit, w: number, brand: number, c: number) {
  const x = -w * 0.454;
  k.box(x, 3.576, 1.118, 0.113, 0.122, 2.171, dark);
  k.local(x, 2.718, 1.376, PI / 2, () => {
    k.box(0, 0, 0, 1.438, 1.321, 0.236, c);
    for (const angle of [0, PI]) k.local(0, 0, 0, angle, () => badge(k, 0, 0, 0.13, 1.293, 1.186, brand));
    for (const d of [-1, 1]) k.post(d * 0.517, 0.648, 0, 0.031, 0.237, brass, Fx.bronze, 5);
  });
}
function records(k: Kit, w: number, id: number) {
  const x = -w * 0.241;
  k.box(x, 0.391, 0.774, 2.478, 0.783, 0.831, wood, Fx.woodgrain);
  for (const d of [-1, 1]) k.box(x + d * 1.191, 0.876, 0.774, 0.101, 0.431, 0.885, cocoa);
  for (let i = 0; i < 6; i++) {
    const u = x + (i - 2.5) * 0.375;
    for (let j = 0; j < 7; j++) {
      k.box(
        u,
        1.027,
        0.557 + j * 0.082,
        0.34,
        0.346,
        0.054,
        [coral, iron, jade, blue, rose, brass][(j + 2 * i + id) % 6],
        Fx.paint,
        j * 0.04,
      );
    }
    k.front(u, 1.032, 1.142, 0.332, 0.312, 0xffffff, Fx.poster + 9 + ((i * 3 + id) % 11));
  }
}
export function surf(k: Kit, w: number, id: number) {
  const x = w * 0.182;
  for (const z of [0.357, 1]) k.box(x, 0.312, z, 2.761, 0.629, 0.159, cocoa, Fx.woodgrain);
  for (let i = 0; i < 4; i++) {
    const u = x + (i - 1.5) * 0.646;
    const c = [coral, blue, cream, lime][(i + id) % 4];
    k.local(u, 1.414, 0.871, 0.226, () => {
      k.oval(0, 0, 0, 0.576, 2.719, 0.164, c, Fx.paint, 11, 9, -0.183, 0.01, 0.05, 0.733);
      k.box(0, 0.096, 0.084, 0.052, 2.16, 0.041, c === cream ? blue : cream, Fx.paint, -0.183, 0, 0.05);
      k.box(0, 0.394, 0.014, 0.533, 0.146, 0.044, c === coral ? lime : coral, Fx.paint, -0.183, 0, 0.05);
    });
  }
}
function produce(k: Kit, w: number, id: number) {
  const x = w * 0.173;
  for (let i = 0; i < 3; i++) {
    const x0 = x + (i - 1) * 0.889;
    k.box(x0, 0.39, 0.788, 0.842, 0.73, 0.886, wood, Fx.woodgrain);
    k.box(x0, 0.649, 0.759, 0.737, 0.324, 0.78, 0x70412a);
    const tint = [0xff8b12, 0xea354c, 0x85ae21][(i + id) % 3];
    for (let j = 0; j < 12; j++) {
      const h = j >= 9;
      k.oval(
        x0 + 0.221 * ((j % 3) - 1) + (h ? 0.031 : 0),
        0.829 + (h ? 0.165 : 0),
        0.77 + (h ? 0 : 0.227 * (Math.floor(j / 3) - 1)),
        0.238,
        0.219,
        0.233,
        tint,
        Fx.paint,
        6,
        4,
      );
    }
    k.box(x0, 0.673, 1.263, 0.48, 0.194, 0.042, cream);
    k.front(x0, 0.671, 1.296, 0.312, 0.131, 0xffffff, Fx.poster + 4);
  }
}
function table(k: Kit) {
  k.post(0, 0, 0, 0.346, 0.106, dark, Fx.paint, 10, 0.184);
  k.post(0, 0.081, 0, 0.076, 0.786, iron, Fx.chrome, 6);
  k.post(0, 0.839, 0, 0.614, 0.094, cocoa, Fx.woodgrain, 14);
  for (const d of [-1, 1]) {
    k.post(d * 0.162, 0.936, d * 0.241, 0.089, 0.231, cream, Fx.paint, 8, 0.124);
    k.post(d * 0.162, 1.152, d * 0.241, 0.109, 0.013, 0x532f29, Fx.paint, 8);
    k.post(d * 0.987, 0, 0, 0.122, 0.471, iron, Fx.chrome, 7);
    k.post(d * 0.987, 0.44, 0, 0.319, 0.098, wood, Fx.woodgrain, 10);
  }
  k.box(0, 0.942, 0, 0.29, 0.016, 0.357, amber, Fx.paint, 0, 0.527);
}

function front(g: Grounds, b: Block, l: Lot, row: Row, index: number, style: number) {
  const side = l.z < b.z ? 1 : -1;
  const x = l.x - g.x,
    z = l.z + (side * l.d) / 2 - g.z;
  const w = l.w - 0.466,
    id = l.seed;
  const shop = row.stores[(index + (b.j + b.i)) % 8];
  const shade = [row.frame, dark, cocoa, green, blue][id % 5];
  const run = (v: number) => z + side * v;
  const clear = (v: number) => Math.abs(z) - v > 2.346;
  const mirror = side > 0 ? 0 : PI;
  const boards = shop === 0,
    boxes = shop === 14,
    recordsBin = shop === 4;
  const keep = (boards || boxes || recordsBin) && clear(1.34);
  const tableSpace = !keep && [2, 6, 11, 1, 7, 3, 5].includes(shop) && clear(2.248);
  const tint = shop === 0 ? 0x6ecdc8 : shop === 4 ? 0xf07563 : shop === 17 ? 0x90d394 : row.light;
  g.detail(
    x,
    z,
    116,
    (k) => {
      k.front(
        0,
        1.732,
        0.106,
        w,
        3.314,
        0xffffff,
        Fx.shop + ((id + 1) % 8),
        Math.max(1, Math.round(w / 5.343)),
        1,
        0,
        shop + 1,
      );
      k.local(0, 0, 0.111, 0, () => shopFrame(k, w, Math.max(1, Math.round(w / 5.343)), shop, id, false));
      k.box(0, 3.915, 0.209, w + 0.29, 1.172, 0.612, shade, Fx.panel);
      for (const d of [-1, 1]) {
        k.box(0, 3.922 + d * 0.603, 0.407, w + 0.281, 0.088, 0.359, brass, Fx.bronze);
        k.box(w * 0.496 * d, 1.969, 0.131, 0.272, 3.891, 0.488, shade, Fx.panel);
      }
      const label = Math.min(w * 0.637, 5.032);
      if (id % 3) badge(k, 0, 3.934, 0.532, label, 1.083, shop);
      else k.front(0, 3.931, 0.532, label, 1.067, 0xffffff, Fx.sign + shop);
      if (id % 4 !== 1) valance(k, w, shade, style);
      if (id % 3 !== 1) sideSign(k, w, shop, tint);
      if (tableSpace) k.local(-1.341, 0, 1.976, 0, () => table(k));
      if (keep) {
        if (boards) surf(k, w, id);
        if (boxes) produce(k, w, id);
        if (recordsBin) records(k, w, id);
      }
      if (!keep && id % 3 === 1) {
        for (let j = 0; j < 3; j++) {
          const u = w * 0.44 - 0.61 * j;
          pot(k, u, 0.023, 0.914, 0.932 + 0.257 * cos(j + id), id + 19 * j);
        }
      }
      if (!tableSpace && !keep && id % 3 === 0 && clear(1.137)) {
        k.local(-w * 0.299, 0.029, 0.872, PI / 2 + 0.124, () => bicycle(k, coral, true));
      }
    },
    mirror,
  );
  if (tableSpace) {
    g.solid(x - side * 1.341, run(1.976), 2.53, 1.017, 1.061);
    if (id % 3 !== 0) g.sitter(x - 2.329 * side, run(1.976), (PI / 2) * side, 0.539);
    if (id % 2 === 1) g.sitter(x - 0.354 * side, run(1.976), (-PI / 2) * side, 0.539);
  }
  if (keep) {
    g.solid(x + (recordsBin ? -0.241 : 0.176) * w * side, run(0.863), 2.818, 1.058, boards ? 2.476 : 1.102);
  }
  if (!keep && id % 3 === 1 && clear(1.246)) g.solid(x + side * (w * 0.44 - 0.616), run(0.914), 1.73, 0.614, 0.919);
  if (!tableSpace && !keep && id % 3 === 0 && clear(1.137))
    g.solid(x - w * 0.299 * side, run(0.872), 1.83, 0.712, 1.118);
  if (clear(2.248) && id % 3 === 2) g.guest(x + side * w * 0.373, run(1.893), mirror + 0.724);
  if (clear(2.897) && keep && id % 2) g.guest(x + side * (boards ? 1.447 : -1.783), run(2.423), mirror - 0.112);
  g.lamp(x, run(1.433), 8.572, tint, 0.494);
}
function sails(k: Kit, length: number, w: number, c: number, bend: number) {
  const position = (u: number, v: number): V => {
    const a = (u - 0.5) * length,
      b = (v - 0.5) * w;
    return [a, 7.267 - 0.951 * sin(u * PI) - 0.729 * sin(v * PI) + bend * a * b * 0.039, b];
  };
  k.sheet(8, 8, position, (u) => (u > 0.381 && u < 0.619 ? cream : c), Fx.paint);
  for (const side of [0, 1])
    for (let i = 0; i < 8; i++) {
      k.rod(position(i / 8, side), position((i + 1) / 8, side), 0.056, cream, Fx.paint, 4, 0.056, false);
      k.rod(position(side, i / 8), position(side, (i + 1) / 8), 0.056, dark, Fx.paint, 4, 0.056, false);
    }
}
function decorations(k: Kit, b: Block, z: number, row: Row, style: number) {
  const rig = style === 3 || style === 4;
  for (let j = 0; j < 4; j++) {
    const north = b.lots[j],
      south = b.lots[j + 4];
    if (!north || !south || north.venue !== undefined || south.venue !== undefined) continue;
    const x = north.x - b.x;
    const a = north.z + north.d / 2 - z - 0.081,
      end = south.z - south.d / 2 - z + 0.081;
    if (rig && j % 3 !== 2) {
      k.local(x, 0, (a + end) / 2, 0, () => sails(k, 8.567, end - a, row.frame, j % 2 ? 0.74 : -0.74));
    } else if (style === 0) {
      for (const offset of [-3, 0, 3]) {
        k.rod([x + offset, 5.18, a], [x + offset, 5.18, end], 0.082, iron, Fx.paint, 5);
        for (let i = 1; i < 12; i++) {
          const z = a + ((end - a) * i) / 12;
          k.post(x + offset, 4.916, z, 0.021, 0.246, iron, Fx.paint, 4);
          k.oval(x + offset, 4.828, z, 0.239, 0.31, 0.248, i % 3 ? row.light : rose, Fx.lamp, 6, 4);
        }
      }
    } else {
      for (let t = 0; t < 2; t++) {
        const u = x + (t - 0.5) * 5.976;
        stream(k, [u, 5.691, a], [u, 5.691, end], t ? amber : row.light, 0.931, style === 1);
      }
    }
  }
}
export function crossStreet(s: Scenery, b: Block) {
  const style = family(b);
  const row = rows[style];
  const { mid, span } = corridor(b);
  const g = new Grounds(s, b.x, mid);
  g.draw((k) => {
    const seaside = b.kind === "beach";
    const tint = seaside ? 0xb77a4a : style === 1 ? 0xb88071 : 0x827e77;
    k.flat(0, 0.022, 0, 52.84, span - 0.082, tint, seaside ? Fx.deck : Fx.cobble);
    for (const d of [-1, 1]) {
      k.flat(0, 0.032, d * span * 0.319, 52.84, 0.21, style === 1 ? cherry : cream, Fx.marking);
      k.flat(0, 0.038, d * span * 0.291, 52.84, 0.083, brass, Fx.marking);
    }
  });
  for (const [i, l] of b.lots.entries()) if (outlet(b, l)) front(g, b, l, row, i, style);
  g.detail(0, 0, 139, (k) => decorations(k, b, mid, row, style));
  s.city.promenade(b.x - 27.11, mid, b.x + 27.11, mid, 3.761);
}
