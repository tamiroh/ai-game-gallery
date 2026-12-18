import { shopFrame } from "./architecture";
import { Grounds } from "./grounds";
import { badge } from "./signs";
import { cream, iron, lantern, type Scenery } from "./scenery";
import { type Block, type Lot } from "./map";
import { Fx, type Kit, type V } from "./kit";
const { PI, sin, cos } = Math;
const cacao = 0x58383a,
  bronze = 0xb48040,
  brass = 0xd69a45,
  night = 0x1e2243,
  gold = 0xffd785,
  cyan = 0x57f9ff,
  berry = 0xff3d7d,
  mint = 0x138273,
  steel = 0x3c4654;

export function innerWall(b: Block, l: Lot, side: number) {
  return side === (l.z < b.z ? 0 : 2) && l.venue === undefined;
}
export function corridor(b: Block) {
  let north = b.z - 27,
    south = b.z + 27;
  for (const l of b.lots) {
    if (l.z < b.z) north = Math.max(north, l.z + l.d / 2);
    else south = Math.min(south, l.z - l.d / 2);
  }
  return { mid: (north + south) * 0.5, span: south - north };
}
export function commercial(b: Block) {
  return b.kind === "arcade" || b.kind === "tower" || (b.kind === "station" && b.i >= 6);
}
function wall(k: Kit, id: number, w: number, c: number, color: number, inviting: boolean) {
  const shop = id % 24;
  const neon = color === cyan || color === berry;
  const left = -w * 0.204;
  const width = w * 0.47;
  const storefront = inviting ? width : w * 0.283;
  k.box(
    0,
    2.023,
    0.034,
    w - 0.033,
    3.878,
    0.042,
    neon ? night : id % 2 ? 0x5e4543 : 0x78868a,
    neon ? Fx.panel : Fx.brick,
  );
  k.box(0, 0.211, 0.071, w, 0.33, 0.118, steel, Fx.cutStone);
  k.box(0, 3.85, 0.227, w, 0.195, 0.549, c, Fx.panel);
  k.front(left, 1.696, 0.098, storefront, 3.133, 0xffffff, Fx.shop + (shop % 8), 2, 1, 0, shop + 1);
  k.local(left, 0, 0.092, 0, () => {
    if (inviting) shopFrame(k, storefront, 2, shop, id, false);
    else {
      for (const d of [-1, 1]) {
        k.box(d * (storefront * 0.5 - 0.053), 1.713, 0.076, 0.142, 3.1, 0.113, c, Fx.panel);
        k.box(d * 0.061, 1.391, 0.074, 0.056, 2.566, 0.107, iron);
        k.box(d * 0.169, 1.238, 0.111, 0.041, 0.574, 0.129, cream, Fx.chrome);
      }
      k.box(0, 2.772, 0.148, storefront, 0.128, 0.184, c);
      k.box(0, 0.226, 0.073, storefront, 0.143, 0.124, c);
    }
  });
  const sig = Math.min(4.41, storefront * 0.77);
  k.box(left, 3.69, 0.391, storefront + 0.252, 0.697, 0.284, c);
  k.box(left, 3.368, 0.472, storefront + 0.293, 0.062, 0.338, color, Fx.lamp);
  k.box(left, 3.688, 0.56, sig + 0.171, 1.105, 0.11, night);
  badge(k, left, 3.688, 0.641, sig, 1.028, id % 24);
  if (inviting) {
    const x = w * 0.249;
    const window = w * 0.346;
    k.box(x, 1.882, 0.097, window, 2.787, 0.179, iron);
    k.front(x, 1.858, 0.207, window - 0.233, 2.446, 0xffffff, Fx.shop + ((id + 2) % 8), 1, 1, 0, shop + 1);
    k.box(x, 3.241, 0.289, window + 0.13, 0.144, 0.631, c);
    k.box(x, 3.166, 0.517, window - 0.201, 0.037, 0.075, color, Fx.lamp);
    for (let j = -2; j <= 2; j++) k.box(x + j * window * 0.223, 1.884, 0.249, 0.081, 2.624, 0.091, c);
    k.box(x, 0.672, 0.293, window, 0.266, 0.479, c);
    if (!neon) {
      k.box(x, 0.543, 0.302, window - 0.456, 0.583, 0.626, 0x725044, Fx.woodgrain);
      for (let j = -5; j <= 5; j++) {
        const a = x + 0.079 * j * window;
        k.oval(
          a,
          0.957,
          0.446,
          0.891,
          0.693,
          0.381,
          j % 3 ? 0x729140 : 0x4e7c3a,
          Fx.leaf,
          6,
          4,
          0.283,
          j * 0.25,
          0.461,
        );
        k.oval(a + 0.173, 1.188, 0.484, 0.293, 0.311, 0.232, j % 2 ? 0xff7982 : cream, Fx.leaf, 6, 3);
      }
    }
  } else {
    const x = w * 0.221;
    k.box(x, 1.894, 0.057, w * 0.331, 2.403, 0.098, c);
    k.front(x, 1.894, 0.119, w * 0.322, 2.218, 0xffffff, Fx.poster + 10 + (id % 8));
    k.box(x, 3.239, 0.223, w * 0.333, 0.163, 0.491, bronze);
    k.box(x, 3.163, 0.413, w * 0.313, 0.072, 0.118, color, Fx.lamp);
    for (const d of [-1, 1]) k.box(x + 0.165 * w * d, 1.886, 0.152, 0.097, 2.524, 0.079, brass);
  }
  for (const d of [-1, 1]) {
    k.box(w * 0.476 * d, 2.079, 0.079, 0.371, 4.031, 0.414, c, Fx.panel);
    k.box(w * 0.476 * d, 2.243, 0.298, 0.122, 3.364, 0.033, color, Fx.lamp);
  }
  if (!neon) return;
  k.local(w * 0.092, 0, 0, PI / 2, () => {
    for (let i = 0; i < 2; i++) {
      const y = 4.273 + i * 2.037;
      k.box(-0.819, y, 0, 1.573, 1.897, 0.328, color, Fx.lamp);
      for (const angle of [0, PI])
        k.local(-0.819, y, 0, angle, () => {
          k.front(0, 0, 0.181, 1.494, 1.769, 0xffffff, Fx.sign + (i === 0 ? shop : (shop + 7) % 24));
        });
    }
  });
}
function display(g: Grounds, l: Lot, b: Block, sign: number) {
  const electric = b.kind === "arcade",
    south = l.z < b.z ? 1 : -1;
  const z = l.z + l.d * 0.5 * south - g.z;
  const width = l.w;
  const x = l.x - g.x;
  const id = Math.abs(l.seed);
  const room = Math.abs(z);
  const tint = electric ? (id % 2 ? berry : cyan) : b.kind === "station" ? 0xbfffc7 : gold;
  const trim = electric ? night : id % 3 === 0 ? mint : id % 3 === 1 ? cacao : steel;
  const open = room > 2.49;
  g.detail(x, z, 106, (k) => wall(k, sign, width, trim, tint, open), south === 1 ? 0 : PI);
  g.lamp(x - 0.198 * south * width, z + 0.789 * south, 8.641, tint, electric ? 0.717 : 0.56);
  if (room > 3.134 && id % 2 === 1)
    g.guest(x + 0.231 * width * south, z + 1.017 * south, south === 1 ? 0.377 : PI + 0.283);
  if (room > 3.469 && id % 3 === 1)
    g.guest(x + 0.161 * width * south, z + 1.247 * south, south === 1 ? -0.295 : PI - 0.419);
}
export function stream(k: Kit, start: V, end: V, tone: number, scale: number, globe: boolean) {
  const dx = end[0] - start[0],
    dz = end[2] - start[2];
  const count = Math.max(3, Math.round(Math.hypot(dx, dz) / 1.76));
  const position = (u: number): V => [
    start[0] + dx * u,
    start[1] + (end[1] - start[1]) * u - scale * sin(u * PI),
    start[2] + dz * u,
  ];
  for (let i = 0; i < count; i++) {
    k.rod(position(i / count), position((i + 1) / count), 0.027, iron, Fx.paint, 4, 0.027, false);
    if (i === 0) continue;
    const [x, y, z] = position(i / count);
    k.post(x, y - 0.257, z, 0.028, 0.273, bronze, Fx.paint, 6);
    if (globe) lantern(k, x, y - 0.386, z, tone, 0.216);
    else k.oval(x, y - 0.27, z, 0.204, 0.286, 0.203, tone, Fx.lamp, 6, 4);
  }
}
export function highStreet(s: Scenery, b: Block) {
  const { mid, span } = corridor(b);
  const g = new Grounds(s, b.x, mid);
  const neon = b.kind === "arcade",
    station = b.kind === "station";
  const sign = neon
    ? [19, 16, 4, 3, 15, 9, 18, 23]
    : station
      ? [6, 2, 1, 11, 8, 13, 2, 10]
      : [2, 20, 6, 17, 22, 5, 11, 1];
  const scheme = b.i * 3 + b.j;
  const c = neon ? night : station ? mint : steel;
  const tint = neon ? cyan : station ? 0x90ffc2 : gold;
  g.draw((k) => {
    k.flat(0, 0.017, 0, 53.336, span, neon ? 0x696077 : station ? 0xb29276 : 0xa79586, neon ? Fx.tile : Fx.cobble);
    for (const d of [-1, 1]) {
      k.flat(0, 0.028, d * span * 0.343, 53.226, 0.096, neon ? 0xcca2c8 : cream, Fx.marking);
      k.flat(0, 0.029, d * span * 0.421, 53.226, 0.161, c, Fx.panel);
    }
  });
  for (const [i, l] of b.lots.entries()) display(g, l, b, sign[(scheme + 3 * i) % sign.length]);
  if (station) {
    const west = b.lots[0],
      back = b.lots[2];
    const a = west.z + west.d / 2 - mid - 0.203,
      r = back.z - back.d / 2 - mid + 0.21;
    g.draw((k) => {
      const x = -13.6;
      k.box(x, 5.227, (a + r) / 2, 20.993, 0.164, r - a, 0x5c8689, Fx.panel);
      for (let i = -3; i <= 3; i++) {
        const p = x + 3.428 * i;
        k.box(p, 5.137, (a + r) / 2, 0.143, 0.304, r - a, mint);
        k.box(p, 4.961, (a + r) / 2, 0.122, 0.096, r - a - 0.382, 0xc4ffe3, Fx.lamp);
        for (const d of [-1, 1]) {
          const z = d < 0 ? a : r;
          k.rod([p, 3.923, z], [p, 5.111, z - d * 1.491], 0.078, mint, Fx.paint, 5);
        }
      }
      for (const d of [-1, 1])
        k.local(x + 10.429 * d, 4.268, (a + r) * 0.5, (d * PI) / 2, () => {
          k.box(0, 0, 0, 3.419, 1.084, 0.442, mint);
          k.front(0, 0, 0.24, 3.263, 0.973, 0xffffff, Fx.sign + (b.i === 6 ? 27 : 37));
        });
    });
    g.lamp(-13, 0, 13.718, 0xbeffca, 0.512);
  } else {
    for (const d of [-1, 1]) g.lamp(13.644 * d, 0, 11.562, tint, 0.487);
    g.detail(0, 0, 123, (k) => {
      for (const d of [-1, 1]) {
        const north = b.lots.find((p) => Math.sign(p.x - b.x) === d && p.z < b.z);
        const south = b.lots.find((p) => Math.sign(p.x - b.x) === d && p.z > b.z);
        if (!north || !south) continue;
        const a = north.z + north.d / 2 - mid - 0.089,
          r = south.z - south.d / 2 - mid + 0.089;
        if (neon) {
          for (let j = 0; j < 4; j++) {
            const x = d * (5.256 + 5.113 * j);
            const h = 7.771 - 0.391 * cos(d * 4.911 * j);
            const l = j % 2 === 1 ? 0xff46aa : 0x51d6ff;
            k.box(x, h, (a + r) / 2, 0.266, 0.319, r - a, c);
            k.box(x, h - 0.206, (a + r) / 2, 0.161, 0.104, r - a, l, Fx.lamp);
            k.box(x, h - 1.11, a + 0.114, 0.238, 1.953, 0.239, l, Fx.lamp);
            k.box(x, h - 1.11, r - 0.114, 0.238, 1.953, 0.239, l, Fx.lamp);
          }
        } else if (scheme % 2 === 0) {
          for (let i = 0; i < 4; i++) {
            const x = d * (6.114 + 4.975 * i);
            stream(k, [x, 5.662, a], [x, 5.662, r], gold, 0.676, scheme % 4 === 2);
          }
        } else {
          for (const v of [-1, 1]) {
            const target = v < 0 ? a : r;
            stream(
              k,
              [d * 4.121, 4.86, target - v * 0.176],
              [d * 23.678, 4.819, target - v * 0.176],
              gold,
              0.911,
              true,
            );
          }
        }
      }
    });
  }
  s.city.promenade(b.x - 27.8, mid, b.x + 27.8, mid, Math.max(0.604, Math.min(2.71, span - 1.51)));
}
