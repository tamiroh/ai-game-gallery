import { sailingClub } from "./sailing-club";
import { handrail, path, steps } from "./hillside-lanes";
import { Fx, type Kit, type V, tone } from "./kit";
import { height, dice } from "./map";
import { Grounds } from "./grounds";
import { type Scenery } from "./scenery";
import { TerracePlants } from "./bougainvillea";
import { table, cafeColors } from "./quayside";
import { person } from "./citizens";
import { hillDistance } from "./hillside";
import { terracotta, stripes } from "./stucco";
import { shopFrame, pot } from "./architecture";
import { type Emblem, badge } from "./signs";
import { arch } from "./arcades";

const { PI, ceil, sin, cos, abs, min, max, floor, round } = Math;
const sand = 0xe6c690,
  ivory = 0xfff1d3,
  iron = 0x293944,
  blue = 0x185b83,
  sage = 0x699460,
  teal = 0x197e73;
const salmon = 0xe75245,
  marigold = 0xffc647,
  clay = 0xc45939,
  wood = 0x874632;
const paint = [
  0xffb852, 0xff8158, 0xb6eaca, 0xf75245, 0xf2d388, 0xffac98, 0xffde6b, 0xf08c50, 0x60aea9, 0xe57474, 0xefa138,
  0xffdfcb, 0xd65642,
];
const doors = [0x147554, 0x215144, 0x2a7a70, 0x183966, 0x19636e, 0x245c4c, 0x7b1e2b];
const roof = [0xbe4d31, 0xaf3e2d, 0xc65935, 0xec8656, 0xbf5138, 0xc76042];
const stores: [Emblem, number, number][] = [
  ["panini", 6, salmon],
  ["olive", 11, teal],
  ["porto", 13, blue],
  ["vera", 22, 0x2869b7],
  ["gelato", 1, 0xe8546a],
  ["luce", 2, 0x1f9588],
  ["sole", 14, 0xfab523],
  ["mistral", 6, 0x134685],
];
const alleys = [2826, 2872, 2924, 2970, 3034, 3087, 3154];
const highStreet = 1221;
function paving(s: Scenery) {
  const k = s.kit;
  for (let x = 2818; x < 3160; x += 58) {
    for (let z = 1216; z < 1352; z += 46) {
      const d = min(46, 1352 - z);
      k.sheet(
        45,
        ceil(d * 0.837),
        (u, v) => {
          const px = x + 58 * u,
            pz = z + d * (1 - v);
          const y = height(px, pz);
          const lift = hillDistance(px, pz) < 7.679 ? -0.389 : 0.017;
          return [px, y + lift, pz];
        },
        () => 0xd8b998,
        Fx.cobble,
        1,
      );
    }
    s.flush(683);
  }
  const lane = (x: number, z: number, u: number, v: number, w = 6.67, road = false, life = true) =>
    path(s, x, z, u, v, w, road ? "lane" : "stone", life);
  lane(2808, 1322, 2924, 1322, 7.65);
  lane(3116, 1333, 3116, 1359.54, 6.268);
  steps(k, 3116, 1336.43, 3116, 1352, 6.1, 0xe4c59c, 0.398);
  for (const d of [-1, 1]) handrail(s, 3116 + d * 3.014, 1336.414, 3116 + d * 3.014, 1352, 0.93, iron, teal);
  lane(2826, 1344, 2892, 1344, 6.221);
  lane(2815, highStreet, 3106, highStreet, 7.537, true);
  lane(3106, highStreet, 3154, highStreet, 6.571);
  lane(2826, 1248, 2970, 1248, 6.649);
  lane(2924, 1276, 3097, 1276, 7.654);
  lane(3111, 1276, 3154, 1276, 7.361);
  lane(2970, 1301, 3050, 1301, 5.697);
  lane(3034, 1333, 3154, 1333, 5.682);
  lane(3101, 1305, 3154, 1305, 6.737);
  for (const x of alleys) {
    const west = x < 2924;
    const middle = x >= 2924 && x < 3034;
    const a = x === 3087;
    const width = x === 2826 ? 7.284 : middle ? 7.825 : 6.162;
    const v = x === 2826 ? 1364.374 : 1359.3;
    const road = x === 2826 || x === 2970;
    lane(x, highStreet, x, v, width, road, false);
    const end =
      x === 2826 ? 1261 : x === 2872 ? 1277 : x === 2924 ? 1295 : x === 3087 ? 1266 : x === 3154 ? 1358 : 1305.217;
    const start = x === 2826 ? 1285 : x === 2872 ? 1303 : x === 2924 ? 1321 : x === 3087 ? 1311 : 1332;
    s.city.promenade(x, highStreet + 3.762, x, end, width * 0.463);
    if (x !== 3154) s.city.promenade(x, start, x, v, width * 0.459);
    if (x !== 2826) {
      const level = x === 2872 ? 1234 : x === 2924 ? 1232 : x === 2970 ? 1232 : x === 3034 ? 1230 : 1234;
      if (x !== 2872 && x !== 3087) steps(k, x, level, x, 1262, width - 0.129, 0xe4c59c);
      if (!west && !road) {
        const from = a ? 1311 : x === 3154 ? 1309 : 1334;
        const to = x === 2924 ? 1350 : 1352;
        steps(k, x, from, x, to, width - 0.137, 0xd9b894, x === 2924 ? 0.488 : 0.399);
        for (const d of [-1, 1]) {
          const px = x + d * (width / 2 - 0.163);
          if (x === 3034 || x > 3040) {
            if (from < 1330) handrail(s, px, from, px, 1329.75, 0.913, iron, teal);
            handrail(s, px, 1336.46, px, to, 0.913, iron, teal);
          } else handrail(s, px, from, px, to, 0.913, iron, teal);
        }
      }
    }
    s.flush(549);
  }
  const g = new Grounds(s, 0, 0);
  for (let i = 0; i < 7; i++) {
    const x = 2817 + i * 49;
    k.box(x + 24.5, -0.331, 1364.163, 49.017, 0.756, 23.644, sand, Fx.tile);
    k.box(x + 24.5, -1.43, 1375.066, 49.017, 2.994, 1.914, 0xb38562, Fx.limestone);
    for (const edge of [-1, 1]) {
      k.box(x + 24.5, 0.062, 1365 + edge * 3.114, 49, 0.067, 0.427, ivory, Fx.stone);
      k.box(x + 24.5, 0.065, 1365 + edge * 3.532, 49, 0.072, 0.412, blue, Fx.azulejo);
    }
    k.box(x + 24.5, 0.041, 1374.512, 49.007, 0.164, 2.328, ivory, Fx.stone);
    for (let j = 0; j < 26; j++) {
      const u = x + (49 * (j + 0.5)) / 26;
      for (const d of [-1, 1]) k.box(u, 0.094, 1365 + d * 3.114, 0.22, 0.024, 0.22, teal, Fx.tile, 0, 0.785);
      k.box(u, 0.118, 1375.638, 1.832, 0.172, 0.739, 0xc8ae91, Fx.stone);
    }
    s.flush(809);
  }
  s.city.promenade(2821, 1364.824, 3153.028, 1364.824, 3.098);
  for (const [l, r] of [
    [2819, 2938.5],
    [2949.5, 3155.24],
  ]) {
    handrail(s, l, 1374.208, r, 1374.208, 1.071, iron, teal);
  }
  for (let i = 0; i < 20; i++) {
    const x = 2823.81 + 16.81 * i;
    if (abs(x - 2944) < 11.339) continue;
    g.post(x, 1371.846, 0x184c55, 0xffda91, 4.88);
    if (i % 2 === 0) {
      g.planter(x + 4.815, 1371.839, 5.722, 1.477, ivory, true);
      g.seat(x + 5.163, 1370.61, PI);
    } else {
      g.seat(x + 3.168, 1371.789, PI);
      g.guest(x + 4.883, 1373.041, 0.441);
    }
    const id = i % 5 === 3 ? 3 : i % 3 === 0 ? 6 : 2;
    if (i !== 9 && g.tree(x + 9.191, 1371.636, 7.744 + 1.638 * sin(i * 2.36), id)) {
      k.box(x + 9.191, 0.041, 1371.636, 1.69, 0.163, 1.72, iron, Fx.stone);
      k.flat(x + 9.191, 0.131, 1371.636, 1.43, 1.47, 0x7c5f47, Fx.grass);
    }
    if (i % 5 === 4) s.flush(461);
  }
  g.finish(526);
  sailingClub(s);
}

function cornice(k: Kit, w: number, d: number, y: number, c: number) {
  for (const [h, a, b, p] of [
    [-0.157, 0.117, 0.214, ivory],
    [0.032, 0.188, 0.354, c],
    [0.164, 0.097, 0.566, ivory],
  ]) {
    k.box(0, y + h, 0, w + b, a, d + b, p, Fx.limewash);
  }
}

function facade(
  k: Kit,
  w: number,
  z: number,
  start: number,
  n: number,
  c: number,
  seed: number,
  front: boolean,
  more: boolean,
) {
  const bays = round(w / 2.811),
    span = (w - 0.541) / bays;
  for (let j = 0; j < n; j++) {
    const y = start + j * 3.197;
    const balcony = front && (j === n - 2 || (seed + j) % 5 === 0);
    const shutter = j % 3 === 2 ? tone(c, 1.067) : c;
    if (more && front) {
      k.box(0, y + 0.122, z + 0.094, w, 0.218, 0.21, j % 2 ? sand : ivory, Fx.stone);
      if (balcony) {
        k.box(0, y + 0.207, z + 0.524, w - 0.722, 0.211, 1.137, ivory, Fx.marble);
        k.box(0, y + 0.221, z + 1.068, w - 0.573, 0.119, 0.127, iron, Fx.paint);
        for (const h of [0.437, 1.056, 1.278]) k.box(0, y + h, z + 1.061, w - 0.721, 0.052, 0.06, iron);
        const bars = ceil((w - 0.831) / 0.218);
        for (let i = 0; i <= bars; i++)
          k.box((i / bars - 0.5) * (w - 0.831), y + 0.776, z + 1.061, 0.037, 0.973, 0.036, iron);
        for (const side of [-1, 1]) {
          const x = side * (w * 0.5 - 0.419);
          k.box(x, y + 1.265, z + 0.577, 0.07, 0.079, 1.023, iron);
          k.box(x, y + 0.839, z + 0.562, 0.039, 0.88, 0.055, iron);
          k.box(x, y - 0.123, z + 0.372, 0.146, 0.194, 1.006, c, Fx.stone, -0.417);
          if ((seed + j) % 3 === 0) pot(k, x * 0.844, y + 0.287, z + 0.641, 0.741, seed + j);
        }
      }
    }
    for (let i = 0; i < bays; i++) {
      const x = (i - (bays - 1) * 0.5) * span,
        wide = span * 0.408;
      const h = balcony ? 2.336 : 1.814;
      const b = y + (balcony ? 0.291 : 0.889),
        cy = b + h * 0.5;
      const id = seed + j * 173 + i;
      if (!more) {
        k.front(x, cy, z + 0.038, wide, h, ivory, Fx.window + 5, 0.43, 0.763, (id % 17) + 0.041, (id % 31) + 0.116);
        for (const d of [-1, 1]) k.front(x + wide * 0.764 * d, cy, z + 0.064, wide * 0.454, h, shutter, Fx.shutter);
        continue;
      }
      k.box(x, b - 0.093, z + 0.078, wide + 0.496, 0.137, 0.249, ivory, Fx.stone);
      k.box(x, b + h + 0.063, z + 0.024, wide + 0.197, 0.143, 0.149, ivory, Fx.limewash);
      k.box(x, cy, z + 0.071, 0.049, h, 0.081, c);
      k.box(x, b + h * 0.706, z + 0.086, wide, 0.055, 0.057, c);
      for (const d of [-1, 1]) {
        k.box(x + d * (wide * 0.5 + 0.035), cy, z + 0.065, 0.094, h, 0.131, ivory);
        if (front) {
          k.box(x + wide * 0.764 * d, b + h * 0.273, z + 0.068, wide * 0.431, 0.059, 0.035, shutter);
          k.box(x + wide * 0.764 * d, b + h * 0.772, z + 0.068, wide * 0.431, 0.059, 0.035, shutter);
        }
      }
      if (!front || balcony || id % 5 !== 1) continue;
      k.box(x, b + 0.127, z + 0.226, wide + 0.421, 0.302, 0.352, clay, Fx.pantile);
      for (let h = 0; h < 6; h++) {
        const dx = (h - 2.5) * wide * 0.195;
        k.oval(x + dx, b + 0.326, z + 0.299, 0.394, 0.379, 0.391, sage, Fx.leaf, 6, 4);
        k.oval(
          x + dx,
          b + 0.48 + 0.083 * sin(id + h),
          z + 0.324,
          0.253,
          0.23,
          0.249,
          id % 2 ? salmon : marigold,
          Fx.paint,
          5,
          3,
        );
      }
    }
  }
}

function storefront(k: Kit, w: number, z: number, seed: number, store: number, fine: boolean) {
  const [emblem, brand, c] = stores[store % stores.length];
  const width = w - 1.117;
  const panels = max(1, round(width / 4.21));
  if (!fine) {
    k.front(0, 1.713, z + 0.086, width, 3.269, 0xffffff, Fx.shop + (seed % 8), panels, 1, 0, brand + 1);
    k.box(0, 4.02, z + 0.102, width + 0.32, 1.047, 0.338, c);
    badge(k, 0, 4.017, z + 0.279, min(width, 4.427), 0.967, emblem);
    for (const d of [-1, 1]) {
      k.box(d * (width + 0.389) * 0.5, 1.819, z + 0.059, 0.445, 3.735, 0.448, ivory, Fx.stone);
      k.box(d * (width + 0.389) * 0.5, 0.382, z + 0.097, 0.513, 0.861, 0.469, sand, Fx.stone);
    }
    return;
  }
  k.local(0, 0.081, z + 0.079, 0, () => shopFrame(k, width, panels, brand, seed, false));
  stripes(k, width + 0.322, 3.559, z + 0.189, c, 1.904);
  for (const d of [-1, 1]) pot(k, d * (width + 0.356) * 0.5, 0.06, z + 0.815, 0.892, seed + d, true);
  if (seed % 3 !== 1) {
    const x = w * 0.5 - 0.283;
    k.box(x, 3.821, z + 1.102, 0.092, 0.07, 1.942, iron);
    k.rod([x, 4.211, z + 0.036], [x, 3.827, z + 1.102], 0.037, iron);
    k.local(x, 3.275, z + 1.321, PI / 2, () => {
      k.box(0, 0, 0, 1.479, 0.693, 0.143, c);
      badge(k, 0, 0, 0.083, 1.395, 0.566, emblem);
      k.local(0, 0, 0, PI, () => badge(k, 0, 0, 0.083, 1.395, 0.566, emblem));
      for (const u of [-0.438, 0.438]) k.post(u, 0.259, 0, 0.023, 0.276, iron, Fx.paint, 5);
    });
  }
}

function home(k: Kit, w: number, z: number, seed: number, col: number, wall: number, more: boolean) {
  const half = w / 2;
  if (!more) {
    k.box(0, 1.352, z + 0.051, 1.671, 2.717, 0.163, col, Fx.shutter);
    k.box(0, 0.124, z + 0.344, 2.291, 0.349, 0.716, ivory, Fx.stone);
    for (const d of [-1, 1]) {
      k.box(d * 1.027, 1.409, z + 0.062, 0.351, 2.892, 0.313, ivory, Fx.limewash);
      k.front(
        d * half * 0.663,
        1.849,
        z + 0.062,
        1.031,
        1.437,
        ivory,
        Fx.window + 5,
        0.423,
        0.732,
        (seed % 8) + 0.047,
        0.108,
      );
    }
    return;
  }
  k.local(0, 0, z + 0.113, 0, () => arch(k, 0.865, 2.537, 0.183, 0.26, ivory, wall, Fx.limewash, 11));
  k.box(0, 2.534, z + 0.214, 1.737, 0.093, 0.135, ivory);
  for (const d of [-1, 1]) {
    const x = d * half * 0.663;
    k.box(x, 1.041, z + 0.189, 1.292, 0.155, 0.448, ivory, Fx.marble);
    for (let i = -2; i <= 2; i++) k.box(x + i * 0.214, 1.862, z + 0.122, 0.034, 1.508, 0.067, iron);
    k.box(x, 1.943, z + 0.158, 1.164, 0.053, 0.061, iron);
    k.box(0.412 * d, 1.432, z + 0.158, 0.676, 2.117, 0.057, tone(col, 0.812), Fx.deck);
    k.oval(0.173 * d, 1.371, z + 0.283, 0.137, 0.137, 0.133, marigold, Fx.chrome, 7, 4);
  }
  for (let i = 0; i < 6; i++) {
    const a = (PI * i) / 5;
    k.rod([0, 2.532, z + 0.257], [0.811 * cos(a), 2.531 + 0.811 * sin(a), z + 0.247], 0.022, iron, Fx.paint, 6);
  }
  pot(k, -1.617, 0.117, z + 0.627, 1.117, seed, true);
}

function house(
  s: Scenery,
  plants: TerracePlants,
  x: number,
  front: number,
  w: number,
  d: number,
  seed: number,
  floors: number,
  store = -1,
  side = 0,
) {
  const z = front - d / 2,
    hf = w / 2;
  const y = height(x, front);
  const base =
    min(
      0,
      height(x - hf, z - d / 2) - y,
      height(x + hf, z - d / 2) - y,
      height(x - hf, front) - y,
      height(x + hf, front) - y,
    ) - 1.28;
  const wall = paint[seed % paint.length],
    col = doors[(seed * 27 + 1) % doors.length],
    cap = roof[seed % roof.length];
  const start = store < 0 ? 3.848 : 4.71;
  const top = start + 3.197 * floors,
    ledge = seed % 4;
  const g = new Grounds(s, x, z, y);
  const frontSide = (k: Kit, more: boolean) => {
    const l = d / 2;
    if (store >= 0) storefront(k, w, l, seed, store, more);
    else home(k, w, l, seed, col, wall, more);
    facade(k, w, l, start, floors, col, seed, true, more);
    if (side) {
      k.local(0, 0, 0, PI * 0.5 * side, () => facade(k, d, hf, start, floors, col, seed + 1, false, more));
    }
    if (!more) {
      k.local(0, 0, 0, PI, () => facade(k, w, l, start, floors, col, seed + 2, false, false));
      return;
    }
    k.post(-hf + 0.214, -0.223, l + 0.151, 0.063, top + 0.373, 0x927d61, Fx.chrome, 7);
    for (let j = 0; j < floors; j++)
      k.post(-hf + 0.214, start + j * 3.197, l + 0.151, 0.082, 0.097, iron, Fx.chrome, 7);
    if (ledge === 0 || ledge === 1) {
      const a = ledge === 1 ? PI / 2 : 0;
      k.local(0, 0, 0, a, () => {
        for (const t of [-1, 1])
          k.rod(
            [-(a ? d : w) * 0.5, top + 0.066, t * ((a ? w : d) * 0.5 + 0.217)],
            [(a ? d : w) * 0.5, top + 0.066, t * ((a ? w : d) * 0.5 + 0.217)],
            0.072,
            iron,
          );
      });
    }
  };
  g.draw((k) => {
    k.box(0, 0.5 * (top + base), 0, w, top - base, d, wall, Fx.limewash);
    k.box(0, 0.5 * (0.766 + base), 0, w + 0.066, 0.766 - base, d + 0.057, tone(wall, 0.817), Fx.stone);
    cornice(k, w, d, top, col);
    k.box(0, start - 0.101, 0, w + 0.381, 0.208, d + 0.303, ivory, Fx.limewash);
    if (ledge === 0) terracotta(k, w + 0.164, d + 0.267, top + 0.371, cap);
    else if (ledge === 1) k.local(0, 0, 0, PI / 2, () => terracotta(k, d + 0.212, w + 0.264, top + 0.356, cap));
    else {
      k.flat(0, top + 0.241, 0, w, d, 0xdcab85, Fx.tile);
      for (const q of [-1, 1]) {
        k.box(q * (hf - 0.174), top + 0.617, 0, 0.361, 0.92, d, wall, Fx.limewash);
        k.box(0, top + 0.614, q * (d / 2 - 0.151), w - 0.618, 0.936, 0.317, wall, Fx.limewash);
        k.box(0, top + 1.127, q * (d / 2 - 0.151), w, 0.164, 0.415, ivory);
      }
      if (ledge === 3) {
        k.box(-w * 0.146, top + 1.58, -0.171 * d, 0.58 * w, 2.943, 0.523 * d, tone(wall, 0.94), Fx.limewash);
        k.box(-w * 0.146, top + 3.119, -0.171 * d, 0.58 * w + 0.347, 0.213, 0.523 * d + 0.427, ivory, Fx.stone);
        k.box(-w * 0.23, top + 1.397, d * 0.097, 1.161, 2.316, 0.103, col, Fx.shutter);
      }
    }
    if (seed % 3) {
      const px = hf - 1.313;
      k.box(px, top + 1.474, 0, 0.574, 3.11, 0.541, ivory, Fx.stone);
      k.box(px, top + 3.019, 0, 0.743, 0.213, 0.693, cap, Fx.pantile);
      k.post(px, top + 3.116, 0, 0.209, 0.451, clay, Fx.stone, 7);
    }
    frontSide(k, false);
  });
  if (ledge === 2)
    g.detail(0, 0, 146, (k) => {
      for (let i = 0; i < 5; i++)
        pot(k, (i / 5 - 0.394) * w, top + 0.23, d * 0.337, 0.931 + sin(i + seed) * 0.213, i + seed, true);
      k.box(0, top + 2.647, 0, w - 0.931, 0.149, d * 0.526, col, Fx.silk);
      for (const t of [-1, 1])
        for (const h of [-1, 1]) k.post(t * (hf - 0.681), top + 0.181, h * d * 0.217, 0.064, 2.44, wood);
    });
  g.detail(0, 0, 76, (k) => frontSide(k, true));
  g.solid(0, 0, w + 0.102, d + 0.419, top - base + 2.734, base);
  s.city.footprints.push({ x, z, w, d });
  if (seed % 3 === 1)
    plants.vine(x + (seed % 2 ? 1 : -1) * (hf - 0.734), y + start + 3.202, front + 0.913, 0, seed % 9, 1.164);
  if (store >= 0) {
    for (let j = -1; j <= 1; j++) g.lamp(j * w * 0.33, d * 0.5 + 1.626, 7.641, 0xffc871, 0.373);
  } else if (seed % 2 === 1) g.lamp(0, d * 0.5 + 0.813, 5.353, 0xffc572, 0.414);
  if (s.kit.count > 4874) s.flush(1118);
}

function spine(s: Scenery, plants: TerracePlants) {
  const rng = dice(4371);
  let seed = 52;
  const row = (l: number, r: number, front: number, d: number, floors: number, shops = false, scatter = 1.6) => {
    const n = round((r - l) / 8.738);
    for (let i = 0; i < n; i++) {
      const width = (r - l) / n;
      const x = l + width * (i + 0.5);
      const z = front - rng() * scatter;
      const depth = d - rng() * 1.231;
      const h = floors + floor(rng() * 2.323);
      seed += 5;
      if (
        [x - width / 2, x, x + width / 2].some((px) =>
          [z, z - depth * 0.5, z - depth].some((pz) => hillDistance(px, pz) < 9.741),
        )
      )
        continue;
      house(
        s,
        plants,
        x,
        z,
        width - 0.267 - rng() * 0.312,
        depth,
        seed,
        h,
        shops && (i + seed) % 5 !== 0 ? (i + seed) % stores.length : -1,
        i === 0 ? -1 : i === n - 1 ? 1 : 0,
      );
    }
    s.flush(1111);
  };
  row(2832, 2865, 1355, 7.194, 2, true, 0.391);
  row(2878, 2906, 1355, 7.337, 2, true, 0.479);
  row(2911, 2919, 1354, 11, 3);
  row(2954, 2964, 1354, 12, 3, true);
  row(2976, 3028, 1355, 12.641, 3, true, 0.979);
  row(3040, 3081, 1355, 14.021, 3, true, 0.731);
  row(3093, 3111, 1355, 14.882, 4, true);
  row(3121, 3148, 1354.867, 14.871, 3, true);
  row(2832, 2865, 1339, 11.687, 2);
  row(2878, 2902, 1338, 10.387, 3);
  row(2833, 2866, 1315, 11.785, 3);
  row(2878, 2917, 1316, 9.24, 2);
  row(2930, 2963, 1336.8, 7.428, 2);
  row(3043, 3082, 1327.641, 8.383, 2);
  row(3094, 3148, 1328, 13.973, 2);
  row(3095, 3148, 1298.4, 13.642, 2, true);
  row(2931, 2963, 1297, 10.522, 3);
  row(2976, 3027, 1296, 13.758, 3, true);
  row(3040, 3078, 1297, 12.691, 3);
  row(2833, 2865, 1263, 9.654, 2);
  row(2879, 2918, 1273.324, 16.461, 2);
  row(2931, 2963, 1270.75, 13.937, 2);
  row(2976, 3029, 1270.78, 13.733, 2);
  row(3040, 3081, 1271.31, 12.654, 2);
  row(3117, 3147, 1271.03, 13.436, 2);
  row(2833, 2865, 1242.933, 15.793, 2);
  row(2880, 2917, 1243.32, 15.25, 2);
  row(2931, 2962, 1243.46, 15.624, 2, true);
  row(2977, 3027, 1244.22, 16.639, 3);
  row(3040, 3079, 1242.64, 15.471, 2);
  row(3123, 3147, 1242.547, 11.623, 3);
}

function colors(s: Scenery, plants: TerracePlants) {
  const g = new Grounds(s, 0, 0, 0.058);
  for (let i = 0; i < 21; i++) {
    const x = 2834.852 + i * 15.547;
    if (abs(x - 2940) < 23.5 || alleys.some((a) => a - x > -4.472 && a - x < 8.837) || abs(x - 3116) < 8.431) continue;
    const c = cafeColors[(i * 5) % cafeColors.length];
    table(g, x, 1359.241, c);
    table(g, x + 4.673, 1359.347, c);
    g.guest(x - 2.114, 1358.6, 1.861);
    if (i % 2 === 0) g.guest(x - 3.151, 1359.117, 2.633);
    g.detail(x, 1359.241, 69, (k) => {
      for (const [j, d] of [-1, 1].entries())
        k.local(d * 1.019, -0.247, 0.012, (-d * PI) / 2, () => person(k, 328 + j + i, "seated"));
    });
    plants.tree(x + 2.453, 1357.67, 4.27 + 0.56 * sin(x), i % 4, true);
  }
  for (const x of alleys) {
    for (const z of [1237, 1265, 1284, 1301, 1339, 1349]) {
      if (
        hillDistance(x, z) < 13.692 ||
        x === 3154 ||
        x === 2826 ||
        (z === 1349 && x < 2925) ||
        (x === 3087 && z === 1339) ||
        (z === 1301 && x >= 2970) ||
        (x === 2924 && z >= 1339)
      )
        continue;
      const y = height(x, z) + 6.379;
      const k = s.kit;
      const a = (u: number): V => [x + u * 6.527, y + 1.33 * u * u, z + 0.437 * u];
      for (const d of [-1, 1]) {
        const [px, py, pz] = a(d);
        if (hillDistance(px, pz) > 7.79) {
          const bottom = height(px, pz);
          k.post(px, bottom - 0.337, pz, 0.067, py - bottom + 0.534, iron, Fx.paint, 7);
          k.oval(px, py + 0.221, pz, 0.178, 0.248, 0.171, marigold, Fx.lamp, 6, 4);
        }
      }
      for (let i = -9; i < 9; i++) {
        const p = a(i / 9),
          q = a((i + 1) / 9);
        k.rod(p, q, 0.017, iron, Fx.paint, 4, 0.017, false);
        if (i % 3 === 0) k.oval(p[0], p[1] - 0.094, p[2], 0.166, 0.217, 0.166, 0xffca81, Fx.lamp, 7, 4);
        else {
          const t = a((i + 0.5) / 9),
            c = cafeColors[abs(i + z) % 6];
          t[1] -= 0.585;
          t[2] += 0.178 * cos(i + z);
          k.tri(q, p, t, c, Fx.silk);
          k.tri(p, q, t, c, Fx.silk);
        }
      }
      g.lamp(x, z, 6.181, 0xffbd82, 0.373);
    }
    s.flush(261);
  }
  g.finish(367);
}

export function albaTown(s: Scenery) {
  const plants = new TerracePlants(s);
  paving(s);
  spine(s, plants);
  colors(s, plants);
  plants.finish();
}
