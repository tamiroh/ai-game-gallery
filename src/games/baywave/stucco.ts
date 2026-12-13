import { pot, shopFrame } from "./architecture";
import { arch } from "./arcades";
import { TerracePlants } from "./bougainvillea";
import { Fx, type Kit, pick, tone } from "./kit";
import { dice, height } from "./map";
import { cream, iron, type Scenery } from "./scenery";
import { badge, type Emblem } from "./signs";
const { PI, sin, cos, ceil, abs, round } = Math;
export const cobalt = 0x14489b,
  snow = 0xfff7e7,
  lagoon = 0x077f88,
  clay = 0xc95a30;
const blues = [cobalt, 0x196bb8, 0x23a1bb, 0x283777, 0x267ac1, lagoon, 0x128987];
const ochres = [0xf5a943, 0xf7cc6d, 0xe6764a, 0xea8e78, 0xe66253, 0x88bbb3, 0xeeb457];
const roofColors = [0xd5663c, 0xc4492d, 0xc5592b, 0xd57a41];
const shopList: [Emblem, number, number][] = [
  ["sole", 14, 0xfabb16],
  ["olive", 11, 0x117f46],
  ["sorbet", 1, 0xed495e],
  ["vera", 22, cobalt],
  ["luna", 2, 0x188596],
  ["panini", 6, 0xc63c1e],
  ["mistral", 6, 0x194c9f],
];
function shutters(k: Kit, x: number, y: number, z: number, color: number, high: boolean, seed: number, more: boolean) {
  const h = high ? 2.224 : 1.767,
    w = 1.204;
  const p = high ? y + 1.472 : y + 1.648;
  if (!more) {
    k.front(
      x,
      p,
      z + 0.031,
      w + 0.079,
      h + 0.142,
      snow,
      Fx.window + 5,
      0.432,
      0.766,
      0.034 + (seed % 7),
      0.117 + (seed % 13),
    );
    for (const d of [-1, 1]) k.front(x + d * 0.936, p, z + 0.089, 0.521, h, color, Fx.shutter);
    return;
  }
  k.box(x, p - h * 0.5 - 0.074, z + 0.061, w + 0.31, 0.132, 0.315, snow, Fx.stone);
  k.box(x, p + h * 0.5 + 0.068, z + 0.073, w + 0.33, 0.146, 0.224, snow, Fx.stone);
  for (const d of [-1, 1]) {
    k.box(x + d * (w * 0.5 + 0.027), p, z + 0.073, 0.097, h + 0.02, 0.13, tone(color, 0.757));
    k.box(x + 0.919 * d, p - 0.18, z + 0.11, 0.098, 0.064, 0.057, iron, Fx.chrome);
  }
  k.box(x, p, z + 0.058, 0.064, h, 0.103, color);
  k.box(x, p + 0.269, z + 0.061, w, 0.057, 0.091, color);
}
function balcony(k: Kit, x: number, y: number, z: number, w: number, c: number, seed: number) {
  const stone = seed % 4 === 2;
  const color = stone ? snow : seed % 5 === 0 ? c : 0x25364a;
  k.box(x, y + 0.175, z + 0.552, w, 0.225, 1.17, snow, Fx.stone);
  k.box(x, y + 0.197, z + 1.142, w + 0.116, 0.106, 0.093, c);
  for (const d of [-1, 1]) {
    const u = x + d * (w * 0.5 - 0.086);
    k.box(u, y + 1.209, z + 0.567, 0.106, 0.093, 1.093, color);
    k.box(u, y + 0.74, z + 0.581, 0.062, 0.061, 1.054, color);
    for (let j = 1; j < 4; j++) k.post(u, y + 0.281, z + 0.245 * j, 0.029, 0.943, color, Fx.paint, 5);
    k.box(x + d * w * 0.33, y - 0.116, z + 0.443, 0.173, 0.191, 0.882, c, Fx.stone, -0.44);
  }
  for (const h of [0.373, 0.947, 1.206]) k.box(x, y + h, z + 1.068, w, 0.079, stone ? 0.158 : 0.077, color);
  const n = ceil(w / (stone ? 0.431 : 0.227));
  for (let i = 0; i <= n; i++) {
    const at = x + (i / n - 0.5) * (w - 0.182);
    if (stone) k.post(at, y + 0.346, z + 1.068, 0.074, 0.739, snow, Fx.stone, 6, 0.169);
    else k.box(at, y + 0.723, z + 1.071, 0.04, 0.948, 0.047, color);
  }
  if (seed % 3 === 1) {
    k.box(x, y + 1.233, z + 1.128, w * 0.819, 0.251, 0.332, clay, Fx.pantile);
    for (let j = 0; j < w * 4; j++) {
      const i = x - w * 0.358 + 0.197 * j;
      k.oval(i, y + 1.413, z + 1.127, 0.318, 0.218, 0.359, 0x43742c, Fx.leaf, 6, 4);
      k.oval(
        i,
        y + 1.512 + 0.073 * cos(j * 2.1),
        z + 1.136,
        0.181,
        0.191,
        0.266,
        seed % 2 ? 0xff3159 : 0xffc822,
        Fx.leaf,
        6,
        4,
      );
    }
  }
}
function door(k: Kit, w: number, z: number, c: number, id: number, more: boolean) {
  const wood = id % 2 === 1 ? c : 0x784127;
  if (!more) {
    k.box(0, 1.264, z, 1.732, 2.522, 0.247, wood, Fx.siding);
    k.oval(0, 2.363, z + 0.016, 1.713, 1.582, 0.166, wood, Fx.paint, 16, 9);
    return;
  }
  k.local(0, 0.096, z + 0.113, 0, () => {
    k.box(0, 0.053, 0.163, 2.48, 0.177, 0.772, snow, Fx.stone);
    k.box(0, 0.098, 0.491, 2.431, 0.076, 0.291, 0x786549, Fx.stone);
    arch(k, 0.839, 2.191, 0.229, 0.172, snow, cream, Fx.limewash, 11);
    for (const d of [-1, 1]) {
      const x = d * 0.384;
      for (let j = 0; j < 3; j++) {
        k.box(x, 0.574 + j * 0.619, 0.026, 0.637, 0.569, 0.069, tone(wood, 0.739));
        k.box(x, 0.58 + j * 0.619, 0.047, 0.548, 0.501, 0.087, tone(wood, 1.16));
      }
      k.oval(d * 0.163, 1.192, 0.111, 0.071, 0.134, 0.077, 0xe5a43a, Fx.chrome, 7, 5);
    }
    k.box(0, 1.232, 0.08, 0.046, 2.441, 0.093, tone(wood, 0.651));
    k.oval(0, 2.618, 0.216, 0.183, 0.357, 0.194, 0xffd686, Fx.lamp, 8, 5);
    k.box(-1.278, 1.671, 0.061, 0.316, 0.269, 0.117, c, Fx.azulejo);
    if (w > 7.58) pot(k, 1.473, 0.013, 0.54, 1.138, id, true);
  });
}
export function stripes(k: Kit, width: number, h: number, z: number, color: number, reach = 1.731) {
  const n = 2 * round(width * 0.971) + 1;
  for (let i = 0; i < n; i++) {
    const c = i % 2 === 1 ? snow : color;
    const u = (width / n) * (i + 0.5 - 0.5 * n);
    const p = reach * 0.331;
    k.box(u, h - p * 0.5, z + reach * 0.5, width / n + 0.002, 0.092, reach * 1.066, c, Fx.paint, 0.319);
    k.box(u, h - p - 0.144, z + reach, width / n + 0.007, 0.323, 0.088, c);
    k.oval(u, h - p - 0.29, z + reach, width / n + 0.004, 0.291, 0.086, c, Fx.paint, 9, 6);
  }
}
function shop(k: Kit, w: number, z: number, id: number, seed: number, more: boolean) {
  const [emblem, brand, c] = shopList[id % shopList.length];
  const count = Math.max(1, round(w / 5.874));
  if (!more) {
    k.front(0, 1.748, z + 0.077, w, 3.357, 0xffffff, Fx.shop + (seed % 8), count, 1, 0, brand + 1);
    k.box(0, 4.146, z + 0.051, w + 0.614, 1.289, 0.277, c);
    badge(k, 0, 4.162, z + 0.199, Math.min(4.229, 0.865 * w), 1.166, emblem);
    for (const d of [-1, 1]) k.box(d * (0.5 * w + 0.147), 1.756, z + 0.121, 0.383, 3.567, 0.463, cream, Fx.limewash);
    return;
  }
  k.local(0, 0.059, z + 0.086, 0, () => shopFrame(k, w, count, brand, seed, false));
  stripes(k, w + 0.411, 3.556, z + 0.167, c);
  for (const side of [-1, 1]) pot(k, side * (w * 0.5 + 0.193), 0.083, z + 1.167, 0.947 + side * 0.214, seed, true);
}
export function terracotta(k: Kit, w: number, d: number, y: number, c: number) {
  const h = 0.216 * d;
  k.tri([-w / 2, y, d / 2], [-w / 2, y + h, 0], [-w / 2, y, -d / 2], tone(c, 1.08), Fx.limewash);
  k.tri([w / 2, y, -d / 2], [w / 2, y + h, 0], [w / 2, y, d / 2], c, Fx.limewash);
  for (const q of [-1, 1]) {
    k.box(0, y + 0.5 * h, q * (d * 0.25 + 0.058), w + 0.709, 0.217, d * 0.544 + 0.561, c, Fx.pantile, q * 0.409);
    k.box(0, y - 0.153, q * (d * 0.5 + 0.271), w + 0.686, 0.159, 0.124, tone(c, 0.672));
  }
  k.rod([-w / 2 - 0.467, y + h + 0.059, 0], [w / 2 + 0.467, y + h + 0.059, 0], 0.184, c, Fx.pantile, 9);
}
export function vault(k: Kit, w: number, d: number, y: number, cap: number, color: number, fx = Fx.limewash) {
  k.sheet(
    24,
    1,
    (u, v) => [0.5 * w * cos(u * PI), y + cap * sin(u * PI), (v - 0.5) * d],
    () => color,
    fx,
  );
  for (const sign of [-1, 1]) {
    const z = d * 0.5 * sign;
    for (let i = 0; i < 24; i++) {
      const a = (sign * PI * (sign > 0 ? i : i - 24)) / 24;
      const b = a + (sign * PI) / 24;
      k.tri([0, y, z], [0.5 * w * cos(a), y + cap * sin(a), z], [0.5 * w * cos(b), y + cap * sin(b), z], color, fx);
    }
  }
}

export type Villa = {
  x: number;
  z: number;
  w: number;
  d: number;
  angle: number;
  seed: number;
  floors: number;
  store?: number;
  white?: boolean;
};
export function villa(s: Scenery, plants: TerracePlants, q: Villa) {
  const { x, z, w, d, angle, seed, floors, store, white } = q;
  const dx = round(sin(angle)),
    dz = round(cos(angle));
  const f = d / 2,
    side = dx !== 0;
  const frontX = x + dx * f,
    frontZ = z + dz * f,
    y = height(frontX, frontZ);
  const w0 = side ? d : w,
    d0 = side ? w : d;
  const r = dice(seed);
  const top = store === undefined ? 3.669 : 4.878;
  const wall = white ? snow : r() < 0.19 ? cream : pick(r, ochres);
  const color = pick(r, blues);
  const tint = tone(wall, 0.747);
  const h = top + 3.449 * (floors - 1);
  const roof = white ? (seed % 4 === 0 ? 2 : 0) : r() < 0.714 ? 1 : 0;
  const basement =
    Math.min(
      y,
      height(x, z),
      height(x - w0 * 0.5, z - d0 * 0.5),
      height(x + w0 * 0.5, z - d0 * 0.5),
      height(x - w0 * 0.5, z + d0 * 0.5),
      height(x + w0 * 0.5, z + d0 * 0.5),
    ) -
    y -
    1.224;
  const dims = (k: Kit, face: number, more: boolean) => {
    const front = face === 0;
    const width = face % 2 === 1 ? d : w,
      depth = face % 2 === 1 ? w : d;
    const z = depth / 2;
    const bays = Math.max(2, Math.floor(width / 3.167));
    const cell = width / bays;
    k.local(0, 0, 0, (PI / 2) * face, () => {
      if (front) {
        if (store !== undefined) shop(k, width - 1.719, z, store, seed, more);
        else door(k, width, z, color, seed, more);
      }
      for (let j = 0; j < floors; j++) {
        if (front && j === 0 && store !== undefined) continue;
        const base = j ? top + (j - 1) * 3.449 : 0;
        const count = front && j === 0 ? Math.max(3, bays) : bays;
        const id = seed + face * 19 + j * 3;
        const high = front && j === 1 && seed % 5 !== 0;
        for (let i = 0; i < count; i++) {
          const px = width * ((i + 0.5) / count - 0.5);
          if (front && j === 0 && abs(px) < 2.291) continue;
          shutters(k, px, base, z, color, high, id + i, more);
          if (more && high && i % 2 === 0) balcony(k, px, base, z, Math.min(cell - 0.367, 2.99), color, id + i);
        }
      }
      if (more && !front && face === 1) {
        const u = width * 0.5 - 0.156;
        k.post(u, -0.221, z + 0.061, 0.065, h + 0.223, 0x95795a, Fx.paint, 6);
        for (let j = 1; j < h; j += 2.917) k.post(u, j, z + 0.061, 0.091, 0.117, iron, Fx.chrome, 7);
      }
    });
  };
  s.kit.local(x, y, z, angle, () => {
    const k = s.kit;
    k.box(0, (h + basement) * 0.5, 0, w, h - basement, d, wall, Fx.limewash);
    k.box(0, (0.32 + basement) * 0.5, 0, w + 0.074, 0.32 - basement, d + 0.066, tint, Fx.stone);
    k.box(0, h - 0.114, 0, w + 0.318, 0.274, d + 0.271, cream, Fx.limewash);
    k.box(0, h - 0.287, 0, w + 0.172, 0.137, d + 0.146, tone(color, 1.217));
    if (roof === 1) terracotta(k, w, d, h, pick(r, roofColors));
    else if (roof === 2) vault(k, w, d, h, Math.min(w * 0.25, 2.548), snow);
    else {
      const a = d * 0.5,
        b = w * 0.5;
      k.flat(0, h + 0.163, 0, w, d, 0xcfb999, Fx.tile);
      for (const t of [-1, 1]) {
        k.box(t * (b - 0.169), h + 0.321, 0, 0.337, 0.62, d, snow, Fx.limewash);
        k.box(0, h + 0.321, t * (a - 0.169), w - 0.633, 0.62, 0.337, snow, Fx.limewash);
      }
      if (r() < 0.43) {
        k.box(w * 0.179, h + 1.295, -d * 0.213, w * 0.471, 2.549, d * 0.418, wall, Fx.limewash);
        k.box(w * 0.179, h + 2.584, -d * 0.213, w * 0.471 + 0.247, 0.149, d * 0.418 + 0.249, snow);
        k.box(w * 0.179, h + 1.244, -d * 0.003, 1.127, 2.226, 0.148, color, Fx.shutter);
      }
    }
    for (let i = 0; i < 4; i++) dims(k, i, false);
    if (seed % 4 !== 0) {
      const px = w * 0.31,
        pz = -d * 0.117;
      k.box(px, h + 1.236, pz, 0.614, 2.811, 0.611, cream, Fx.limewash);
      k.box(px, h + 2.693, pz, 0.711, 0.212, 0.704, clay);
      k.post(px, h + 2.803, pz, 0.216, 0.478, snow, Fx.limewash, 8);
    }
  });
  s.detail(x, z, 96, (k) =>
    k.local(x, y, z, angle, () => {
      for (let i = 0; i < 4; i++) dims(k, i, true);
      if (floors === 1 && roof === 0) {
        for (let i = 0; i < 4; i++) pot(k, w * (i * 0.172 - 0.341), h + 0.302, d * 0.359, 0.93, seed + i);
      }
    }),
  );
  if (seed % 3 !== 0) {
    const offset = (seed % 2 ? 1 : -1) * (w * 0.5 - 0.22);
    plants.vine(
      frontX + offset * dz + dx * 0.117,
      y,
      frontZ - offset * dx + dz * 0.117,
      angle,
      seed % 4,
      floors > 1 ? 1.18 : 0.817,
    );
  }
  const span = w0 + 0.164;
  s.city.solid(x, z, span, d0 + 0.164, h + 2.914 - basement, y + basement);
  if (store !== undefined) {
    const a = frontX + dx * 1.019,
      b = frontZ + dz * 1.019;
    s.city.solid(a, b, side ? 2.043 : w - 0.913, side ? w - 0.913 : 2.043, 2.244, y + 2.419);
  }
  s.city.footprints.push({ x, z, w: w0, d: d0 });
  s.view.lamps.lamp(
    frontX + dx * 1.46,
    frontZ + dz * 1.46,
    store !== undefined ? 9.437 : 6.069,
    0xffba71,
    store !== undefined ? 0.61 : 0.35,
  );
}
export function row(
  s: Scenery,
  plants: TerracePlants,
  x: number,
  z: number,
  u: number,
  v: number,
  dir: number,
  n: number,
  seed: number,
  white = false,
  shops: number[] = [],
  depth = 10.36,
  floors = 2,
) {
  const across = z === v,
    l = Math.hypot(x - u, z - v);
  const side = dir === 1 ? 1 : -1;
  const angle = across ? (side === 1 ? 0 : PI) : (side * PI) / 2;
  const width = l / n;
  const r = dice(seed);
  for (let i = 0; i < n; i++) {
    const shop = shops[i] === undefined || shops[i] < 0 ? undefined : shops[i];
    const w = width - 0.576 - 0.721 * r(),
      d = depth * (0.82 + 0.18 * r());
    const setback = (d * 0.5 + 0.212 + r() * 0.69) * side;
    const px = across ? x + (i + 0.5) * width : x - setback;
    const pz = across ? z - setback : z + (i + 0.5) * width;
    villa(s, plants, {
      x: px,
      z: pz,
      w,
      d,
      seed: Math.round(r() * 99777),
      angle,
      white,
      store: shop,
      floors: floors + (r() < 0.35 ? 1 : r() < 0.25 && shop === undefined && floors > 1 ? -1 : 0),
    });
  }
  s.flush(837);
}
