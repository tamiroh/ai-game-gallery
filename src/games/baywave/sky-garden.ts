import { type Grounds } from "./grounds";
import { Fx, type Kit, tone, type V } from "./kit";
import { groundcover, lanternStone, lotus, bambooGrove, stoneWalk, stone, trellis } from "./garden-craft";
import { height, dice, skyPond, type Block } from "./map";
import { type Scenery, ground, wood, lantern } from "./scenery";
import { canopy } from "./timber";
const { sin, cos, PI } = Math;
const slate = 0x454655,
  vermilion = 0xce3c27,
  gold = 0xf8b94b;
const { x, z, y, half, bridge } = skyPond;
function spill(k: Kit, u: number, v: number, h: number, drop: number, wide: number) {
  const stream = (i: number, r: number): V => {
    const off = (i - 0.5) * wide * (1 + 0.12 * r);
    const fall = r * r * drop;
    return [
      u - 0.32 + (1.31 + drop * 0.224) * r + 0.11 * r * sin(8 * off + 1.75 * r),
      h + 0.078 - fall + 0.026 * sin(6.1 * off + 1.34 * r),
      v + off,
    ];
  };
  k.sheet(
    19,
    12,
    (a, b) => stream(a, b),
    (a) => tone(0x60bed1, 0.913 + 0.123 * sin(a * 19.5)),
    Fx.torrent,
    2,
    1,
    1,
  );
  for (let j = 0; j < 13; j++) {
    const a = (j + 0.5) / 13;
    const p = stream(a, 1);
    k.oval(
      p[0],
      p[1] + 0.069,
      p[2],
      0.81 + 0.541 * sin(2.61 * j),
      0.207 + 0.124 * cos(j * 4.19),
      0.211 + wide / 11,
      0x9bdddc,
      Fx.whitewater,
      7,
      4,
    );
  }
}

function gardenPool(s: Scenery) {
  const k = s.kit;
  const borders = [-360.47, -355.67, -351.91, -348.69, -344, -325.26, -320.73, -316.81, -313.691, -311.62];
  const levels = borders.slice(0, -1).map((t) => (t === -344 ? y : height(t, z) + 0.207));
  const sizes = [1.536, 2.131, 2.87, 4.621, half, 5.691, 5.21, 6.186, 4.128];
  const r = dice(65214);
  for (let i = 0; i < levels.length; i++) {
    const left = borders[i],
      right = borders[i + 1],
      center = (left + right) * 0.5;
    const w = right - left;
    const h = levels[i],
      d = sizes[i];
    const low = height(right, z) - 0.453;
    k.box(center, (h + low) * 0.5 - 0.099, z, w, h - low - 0.134, d * 2, 0x70726a, Fx.basalt);
    k.flat(center, h, z, w + 0.006, d * 2, 0x328f8b, Fx.pond);
    for (const sign of [-1, 1]) {
      const n = Math.ceil(w / 1.522);
      for (let j = 0; j < n; j++) {
        const u = left + (w * (j + 0.5)) / n;
        if (Math.abs(u - x) < bridge + 0.624) continue;
        const base = height(u, z);
        const edge = z + sign * d;
        k.box(u, h - 0.135, edge, w / n + 0.028, 0.279, 0.37, slate, Fx.stone);
        stone(k, u, h - 0.319, edge, (w / n) * 1.684, 0.879 + r() * 0.554, 0.976 + r() * 0.235, j + 31 * i + sign * 13);
        if (j % 2 === 1 || base < h - 0.686)
          stone(k, u, base + 0.086, edge + sign * 1.021, 1.458, 0.913 + r() * 0.863, 1.239, 31 * i + sign * j);
        if (base < h - 0.573) k.oval(u, h - 0.243, edge + 0.281 * sign, 0.741, 0.843, 0.51, 0x6d9a49, Fx.leaf, 7, 4);
      }
    }
    if (i < levels.length - 1) {
      const width = Math.min(d, sizes[i + 1]);
      spill(k, right, z, h, h - levels[i + 1], width * 1.231);
      for (const a of [-1, 1]) {
        for (let j = 0; j <= 3; j++) {
          const v = z + a * (width * 0.71 + (j * (d - 0.71 * width)) / 3);
          stone(k, right - 0.116, h - 0.319, v, 1.436, 1.082 + j * 0.099, 1.462, j + 176 * a + i * 21);
        }
      }
    } else
      for (let j = -4; j <= 4; j++)
        stone(k, right, h - 0.219, z + j * 0.991, 1.588, 1.047 + r() * 0.749, 1.852, 1422 + j);
    s.detail(center, z, 86, (k) => {
      const r = dice(i * 816 + 427);
      for (let j = 0; j < Math.ceil(w * d * 0.391); j++) {
        const u = center + (r() - 0.5) * (w - 1.28),
          v = z + (r() - 0.5) * (d * 2 - 1.371);
        if (Math.abs(u - x) < bridge || (Math.abs(v - z) < d * 0.53 && i !== 4)) continue;
        lotus(k, u, h, v, 0.173 + 0.352 * r(), j % 3 === 0, j);
      }
    });
    const barrier = (a: number, b: number) => {
      const minimum = height(b, z) - 0.483;
      s.city.solid((a + b) / 2, z, b - a, d * 2 + 0.443, h - minimum + 0.463, minimum);
    };
    if (left < x && right > x) {
      barrier(left, x - bridge);
      barrier(x + bridge, right);
    } else barrier(left, right);
  }
  for (const a of [-1, 1]) {
    k.post(-360.184, levels[0], z + 1.187 * a, 0.514, 1.241, slate, Fx.basalt, 7, 0.233);
    stone(k, -360.71, levels[0] + 0.167, z + a * 0.65, 1.47, 2.118, 1.472, a * 371);
  }
  s.flush(336);
}

function footbridge(g: Grounds) {
  const k = g.s.kit;
  const n = 32,
    d = half + 1.484;
  for (let j = 0; j < n; j++) {
    const v = -d + (2 * d * (j + 0.5)) / n;
    const top = 0.155 * Math.min(1, (d - Math.abs(v)) / 1.484);
    k.box(
      x,
      20 + top - 0.073,
      z + v,
      bridge * 2,
      0.146,
      (d * 2) / n - 0.013,
      wood,
      Fx.deck,
      Math.abs(v) < half ? 0 : Math.sign(v) * 0.103,
    );
  }
  k.local(x, 20, z, 0, () => {
    for (const a of [-1, 1]) {
      const u = a * bridge;
      k.box(u, 0.068, 0, 0.294, 0.287, 2 * d, vermilion);
      k.box(u, 0.56, 0, 0.106, 0.147, 2 * d, vermilion);
      k.box(u, 0.901, 0, 0.13, 0.153, 2 * d, vermilion);
      k.box(u, 1.111, 0, 0.218, 0.096, 2 * d, slate);
      for (let i = 0; i <= 8; i++) {
        const v = d * (i / 4 - 1);
        k.post(u, 0, v, 0.132, 1.279, vermilion);
        k.post(u, 1.252, v, 0.162, 0.078, slate);
        k.oval(u, 1.361, v, 0.217, 0.246, 0.217, gold, Fx.chrome, 10, 5);
        if (i % 4 === 0) {
          k.post(u, 1.27, v, 0.356, 0.708, 0xffad5a, Fx.lamp, 8);
          k.post(u, 1.952, v, 0.477, 0.317, slate, Fx.paint, 8, 0.085);
          k.post(u, 1.94, v, 0.094, 0.421, gold, Fx.chrome, 8, 0.041);
          g.lamp(u, z - g.z + v, 8.139, 0xffac42, 0.819);
        }
      }
      g.solid(u, z - g.z, 0.27, d * 2, 1.32);
    }
  });
}

function pavilion(g: Grounds) {
  const z = -18.721;
  g.draw((k) =>
    k.local(0, 0, z, 0, () => {
      k.flat(0, 0.054, 0, 11.6, 9.57, 0xa86542, Fx.deck);
      canopy(k, 13.19, 10.514, 4.854, 2.766, 0x387668);
      for (const d of [-1, 1]) {
        k.box(0, 3.787, 3.909 * d, 11.77, 0.337, 0.256, vermilion);
        k.box(0, 3.83, 4.078 * d, 11.286, 0.134, 0.127, 0xffd780, Fx.lamp);
        k.box(5.269 * d, 3.9, 0, 0.334, 0.271, 8.763, vermilion);
        k.box(d * 5.269, 0.644, 0, 0.107, 0.192, 7.77, vermilion);
        k.box(d * 5.269, 0.944, 0, 0.156, 0.146, 7.77, slate);
        for (const u of [-5.269, -2.754, 2.754, 5.269]) {
          k.post(u, 0, 3.917 * d, 0.149, 4.686, vermilion, Fx.paint, 10, 0.131);
          k.post(u, 0.027, 3.917 * d, 0.272, 0.297, slate, Fx.stone);
          k.post(u, 3.313, 3.917 * d, 0.19, 0.37, gold, Fx.chrome, 10, 0.236);
          k.box(u, 4.133, 3.917 * d, 0.719, 0.26, 0.522, vermilion);
          g.solid(u, z + 3.917 * d, 0.383, 0.383, 4.869);
        }
        for (let j = 0; j < 17; j++) k.post(d * 5.269, 0.031, -3.76 + 0.47 * j, 0.041, 0.946, vermilion, Fx.paint, 5);
        lantern(k, d * 3.863, 3.151, 3.867, 0xf16146, 0.347);
        lantern(k, d * 3.863, 3.151, -3.867, 0xf16146, 0.347);
      }
    }),
  );
  for (const d of [-1, 1]) {
    g.solid(5.269 * d, z, 0.274, 7.8, 1.146);
    for (const e of [-1, 1]) g.seat(4.37 * d, z + e * 1.593, -PI * 0.5 * d);
    g.sitter(4.37 * d, z + 1.693, -PI * 0.5 * d);
    g.lamp(3.72 * d, z + 2.38, 11.791, 0xffad57, 0.888);
  }
  g.guest(-3.488, z - 1.81, -PI / 2);
}

export function skyGarden(s: Scenery, b: Block) {
  const g = stoneWalk(s, b, 4.772, 5.57);
  gardenPool(s);
  footbridge(g);
  pavilion(g);
  trellis(g, 0, -6.771, 2, 0xbf82ee);
  g.board(4.781, 25.79, "garden", 0, 3.982, 0x235349, 1.912);
  for (const [i, v] of [
    [-4.873, -3.029],
    [4.873, -3.029],
    [-4.889, 3.619],
    [4.889, 3.619],
    [-4.922, 24.073],
  ])
    lanternStone(g, i, v, 1.839);
  for (const d of [-1, 1]) {
    for (const u of [10.521, 18.576, 23.96]) lanternStone(g, u * d, -3.714);
    for (const [x, z] of [
      [7.47, -11],
      [8.72, -21.718],
      [19.73, -15.127],
      [23.42, -16.172],
      [20.17, -22.334],
      [25.416, -6.71],
      [16.686, 23.928],
    ])
      bambooGrove(g, d * x, z, 6.31 + 1.39 * sin(x), 1.211);
    const path = height(g.x + d * 14.37, g.z - 12.1);
    ground(s.kit, g.x + d * 14.37, g.z - 12.1, 2.871, 20.1, 0.035, 0xe0c99d, Fx.sand);
    ground(s.kit, g.x + d * 14.71, g.z - 21.3, 17.471, 2.77, 0.025, 0xe0c99d, Fx.sand);
    for (let j = 0; j <= 11; j++)
      s.kit.post(g.x + d * 14.37, path + 0.039, g.z - 4 - j * 1.493, 0.661, 0.021, 0xb3a498, Fx.stone, 8);
  }
  const r = dice(b.seed);
  for (const d of [-1, 1]) {
    for (const [x, z] of [
      [5.024, -7.68],
      [11.13, -13.83],
      [18.58, -6.88],
      [20.165, -25.331],
      [16.72, 4.68],
      [9.525, 23.816],
      [23.19, 22.06],
      [24.143, -9.16],
      [5.397, -25.37],
    ]) {
      const i = z < -20 ? 1 : d === 1 ? 4 : 3;
      g.tree(d * x, z, 6.347 + r() * 3.711, i);
    }
    for (const [x, z] of [
      [6.481, -7.041],
      [10.38, -14.81],
      [18.08, -8.541],
      [17.865, -18.21],
      [20.39, -25.336],
      [12.333, 4.517],
      [24.181, 6.55],
      [11, 22.169],
      [6.86, 24.016],
      [23.173, 20.733],
      [19.851, 23.84],
      [24.25, -11.91],
      [8.351, -25.86],
    ])
      groundcover(g, d * x, z, 1.617 + r(), r() > 0.47 ? 0xed78a7 : 0x9a89fc, r() * 19867);
  }
  s.city.promenade(-337, 262, -337, 323, 2.69);
  s.city.promenade(-363, 293, -310, 293, 3.17);
  g.finish(438);
}
