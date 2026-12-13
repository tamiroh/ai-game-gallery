import * as T from "three";
import type { TerracePlants } from "./bougainvillea";
import { Grounds } from "./grounds";
import { path, handrail, steps } from "./hillside-lanes";
import { Fx, Kit, tone, type V } from "./kit";
import { cask } from "./milling";
import { height, dice, TAU } from "./map";
import type { Scenery } from "./scenery";
import { badge } from "./signs";
import { villa } from "./stucco";

const { PI, sin, cos, round } = Math;
const wood = 0xa06637,
  trim = 0xfde4ba,
  deep = 0x63274b,
  olive = 0x537f1b,
  rope = 0x574a2e;

function cluster(k: Kit, x: number, y: number, z: number, c: number) {
  k.rod([x, y + 0.074, z], [x + 0.023, y - 0.104, z], 0.011, 0x795323, Fx.paint, 5);
  for (let j = 0; j < 4; j++) {
    const n = 5 - j,
      r = 0.023 * (3 - j * 0.68);
    for (let i = 0; i < n; i++) {
      const a = (TAU * i) / n + j * 0.646;
      k.oval(
        x + cos(a) * r,
        y - 0.043 - j * 0.054,
        z + sin(a) * r,
        0.079,
        0.104,
        0.083,
        tone(c, 1 + 0.172 * sin(j * 2 + i)),
        Fx.paint,
        6,
        4,
      );
    }
  }
}
function leaflet(k: Kit, color: number, w: number, a: number) {
  const outline: V[] = [];
  for (let j = 0; j < 20; j++) {
    const angle = j * PI * 0.1;
    const size = j % 4 === 0 ? 1.187 : j % 2 === 1 ? 0.743 : 0.627;
    const radius = size * w;
    outline.push([
      sin(angle + a) * radius,
      -cos(angle + a) * radius,
      w * (j % 4 === 0 ? 0.26 : -0.05) + cos(angle + a) * radius * 0.217,
    ]);
  }
  for (let j = 0; j < 20; j++) {
    const u = outline[j],
      v = outline[(j + 1) % 20];
    k.tri([0, 0, 0.013], u, v, tone(color, j % 2 === 0 ? 1 : 0.92), Fx.leaf);
    if (j % 4 === 0) k.tri([0, 0.013, 0.019], u, [0.009, 0, 0.019], tone(color, 1.37));
  }
}

function trellis(kind: number) {
  const k = new Kit();
  const r = dice(kind * 7 + 14628);
  const c = [0x355e19, olive, 0x34651e][kind],
    light = [0x6d9e21, 0x83971d, 0x659e29][kind];
  const fruit = [0x652174, 0xb69216, 0xaa3349][kind];
  k.box(0, 0.757, 0, 0.081, 1.517, 0.081, 0x67301a, Fx.bark);
  k.oval(0, 1.518, 0, 1.081, 1.162, 2.637, c, Fx.leaf, 6, 4, 0, 0, 0, 0.687);
  const far = k.build();
  k.rod([-0.037, 0, 0.022], [0.064, 0.578, -0.061], 0.057, 0x69391b, Fx.bark, 6, 0.053);
  k.rod([0.064, 0.578, -0.061], [-0.034, 1.021, 0], 0.059, 0x683818, Fx.bark, 6, 0.031);
  for (const d of [-1, 1]) {
    k.rod([-0.034, 1.021, 0], [0.011, 1.281, d * 0.96], 0.038, 0x804319, Fx.bark, 6, 0.022);
    for (let j = 0; j < 3; j++) {
      const v = (r() - 0.5) * 0.184;
      k.oval(
        0.127 * d,
        1.47 + v,
        (j - 1) * 0.867,
        0.883,
        0.881 + r() * 0.211,
        1.297,
        tone(c, 0.91 + r() * 0.276),
        Fx.leaf,
        8,
        5,
        v,
        0.17 * d,
        0,
        0.791,
      );
      k.oval(
        0.26 * d,
        1.801 + v,
        (j - 1) * 0.807 + 0.093 * d,
        0.677,
        0.639,
        1.123,
        tone(light, 0.92 + r() * 0.127),
        Fx.leaf,
        8,
        5,
        v,
        0.382 * d,
      );
    }
  }
  const near = k.build();
  for (const d of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      const z = (i - 1) * 0.711 + 0.124 * d + 0.091 * r(),
        y = 1.125 + 0.139 * r();
      const x = (0.291 + r() * 0.145) * d;
      cluster(k, x, y, z, fruit);
      k.rod([x, y, z], [x - 0.062 * d, y + 0.417, z + 0.071], 0.015, 0x4e6718, Fx.paint, 4);
      k.oval(x * 1.227, y + 0.106, z - 0.039, 0.083, 0.227, 0.318, light, Fx.paint, 7, 4, 0.574, 0.294 * d, 0.635 * d);
    }
    for (let j = 0; j < 17; j++) {
      const z = (r() - 0.5) * 2.41,
        y = 1.136 + r() * 0.929,
        x = (0.537 + r() * 0.097) * d;
      const a = 0.381 + r() * 0.481,
        v = 0.179 + r() * 0.223;
      k.local(x, y, z, d * (PI / 2 + (r() - 0.5) * 0.93), () =>
        leaflet(k, j % 3 ? tone(light, 0.84 + r() * 0.334) : tone(c, 1.198), v * 0.614, a),
      );
    }
  }
  return { far, near, fruit: k.build() };
}

function grapes(s: Scenery) {
  const k = s.kit,
    r = dice(1862);
  const rows = [
    3106, 3110, 3114, 3117, 3127, 3131, 3136, 3140, 3145, 3150, 3155, 3160, 3165, 3170, 3175, 3186, 3190, 3194, 3198,
  ];
  const plants = Array.from({ length: 3 }, () => [] as T.Matrix4[]);
  for (const [i, x] of rows.entries()) {
    const strips =
      x < 3122
        ? [
            [682, 712],
            [718, 755],
          ]
        : x > 3180
          ? [[734, 750]]
          : [
              [699, 725],
              [735, 756],
            ];
    for (const [a, b] of strips) {
      const y = height(x, a),
        n = Math.max(1, round((b - a) / 5.4)),
        length = b - a;
      k.sheet(
        2,
        4,
        (u, v) => {
          const xx = x + 1.481 - 2.962 * u,
            zz = a + length * v;
          return [xx, height(xx, zz) + 0.056, zz];
        },
        () => 0xa57740,
        Fx.sand,
        1,
      );
      for (let j = 0; j <= n; j++) {
        const z = a + (length * j) / n,
          h = height(x, z);
        k.box(x, h + 0.944, z, 0.118, 2.059, 0.121, wood, Fx.deck);
        k.box(x, h + 1.686, z, 0.627, 0.089, 0.105, wood, Fx.deck);
        if (j === 0) continue;
        const z1 = z - length / n;
        for (const level of [0.711, 1.128, 1.686]) {
          k.rod([x, height(x, z1) + level, z1], [x, h + level, z], 0.012, rope, Fx.paint, 4, 0.012, false);
        }
        for (const u of [0.25, 0.75]) {
          const p = z1 + (length * u) / n;
          const mat = new T.Matrix4()
            .makeRotationY((r() - 0.5) * 0.114)
            .scale(new T.Vector3(1, 0.911 + r() * 0.197, length / (n * 5.126)));
          plants[i % 3].push(mat.setPosition(x, height(x, p), p));
        }
      }
      s.city.solid(x, (a + b) / 2, 1.048, length + 0.092, 3.644, y - 0.813);
    }
  }
  for (const [kind, matrices] of plants.entries()) {
    const g = trellis(kind);
    s.instances(g.near, matrices, 261, g.far, 41);
    s.instances(g.fruit, matrices, 18, undefined, 0, false);
  }
  s.flush(341);
}
function stone(s: Scenery, x: number, z: number, u: number, v: number) {
  const n = Math.ceil(Math.hypot(u - x, v - z) / 2.483);
  const a = Math.atan2(u - x, v - z);
  const k = s.kit;
  let prev: V | undefined;
  const length = Math.hypot(u - x, v - z) / n;
  for (let i = 0; i <= n; i++) {
    const px = x + (i * (u - x)) / n,
      pz = z + (i * (v - z)) / n;
    const h = height(px, pz);
    const pt: V = [px, h + 0.79, pz];
    if (prev) {
      const y = (h + prev[1] - 0.79) * 0.5;
      const x0 = (px + prev[0]) / 2,
        z0 = (pz + prev[2]) / 2;
      const alpha = -Math.atan2(h + 0.79 - prev[1], length);
      k.box(x0, y + 0.294, z0, 0.567, 1.06, length / Math.cos(alpha) + 0.03, 0xb5a189, Fx.stone, alpha, a);
      k.box(x0, y + 0.842, z0, 0.614, 0.123, length / Math.cos(alpha) + 0.058, 0xe3c798, Fx.concrete, alpha, a);
    }
    if (i % 4 === 0 || i === n) {
      k.box(px, h + 0.412, pz, 0.809, 1.385, 0.82, 0xc7af8e, Fx.stone);
      k.box(px, h + 1.121, pz, 0.934, 0.199, 0.937, 0xf1d2a1, Fx.stone);
      if (i % 8 === 0) k.oval(px, h + 1.232, pz, 0.333, 0.312, 0.331, 0xffbb57, Fx.lamp, 8, 5);
    }
    prev = pt;
  }
  s.city.solid((x + u) / 2, (z + v) / 2, Math.abs(x - u) + 0.73, Math.abs(v - z) + 0.73, 8, height(x, z) - 5.8);
}

function cellar(s: Scenery, plants: TerracePlants) {
  const x = 3199,
    z = 712,
    y = 67.381;
  villa(s, plants, { x, z, w: 23.917, d: 12.241, angle: -PI * 0.5, seed: 15804, floors: 3 });
  villa(s, plants, { x: 3214, z: 705, w: 13.81, d: 14.343, angle: 0, seed: 3195, floors: 2 });
  villa(s, plants, { x: 3155.5, z: 678, w: 13.526, d: 9.863, angle: 0, seed: 9146, floors: 2, white: true });
  villa(s, plants, { x: 3203, z: 672, w: 20.11, d: 12.207, angle: 0, seed: 6297, floors: 2 });
  const g = new Grounds(s, 3188, z, y);
  g.draw((k) =>
    k.local(0, 0, 0, -PI / 2, () => {
      for (const d of [-1, 1]) {
        for (const i of [-1, 1]) {
          k.post(4.27 * d, -0.22, 2.442 * i, 0.117, 4.83, wood, Fx.deck, 8);
          k.post(4.27 * d, -0.22, 2.442 * i, 0.224, 0.799, 0x836252, Fx.stone, 8);
        }
        k.box(0, 4.191, 2.442 * d, 9.533, 0.236, 0.237, wood, Fx.deck);
      }
      for (let i = -6; i <= 6; i++) k.box(i * 0.768, 4.323, 0, 0.113, 0.173, 6.636, trim, Fx.deck);
      k.box(0, 3.752, 2.562, 4.613, 1.285, 0.21, deep, Fx.deck);
      badge(k, 0, 3.752, 2.677, 4.493, 1.128, "violet");
      for (let i = -4; i <= 4; i++) {
        k.oval(i * 1.121, 4.561, 2.499, 0.947, 0.881, 1.192, olive, Fx.leaf, 8, 6);
        k.oval(i * 1.121 + 0.198, 4.696, 2.843, 1.317, 0.762, 1.02, 0x92ae37, Fx.leaf, 7, 5);
        if (Math.abs(i) >= 3) {
          k.oval(i * 1.086, 3.311, 2.449, 0.272, 0.428, 0.297, 0xffc163, Fx.lamp);
          k.post(i * 1.086, 3.522, 2.449, 0.021, 0.793, wood, Fx.paint, 5);
        }
      }
    }),
  );
  for (const d of [-1, 1]) {
    for (const j of [-1, 1]) g.solid(j * 2.441, d * 4.274, 0.363, 0.363, 4.378);
    g.guest(-1.43, 1.583 * d, -PI * (0.5 + d * 0.286));
    g.lamp(-2.861, d * 4.19, 7.64, 0xffc569, 0.738);
    g.planter(0.792, 8.973 * d, 5.971, 1.621, 0xaa6f4c, true);
    g.solid(-0.252, 5.602 * d, 3.164, 1.013, 1.21);
    g.detail(-0.252, 5.602 * d, 91, (k) => {
      for (let j = -1; j <= 1; j++) cask(k, 1.033 * j, 0.054, 0, 0.894);
    });
    g.detail(0, d * 3.333, 36, (k) => {
      for (let j = -6; j <= 6; j++) {
        const x = j * 0.38,
          y = 4.064 + 0.051 * sin(j * 13);
        cluster(k, x, y, 0, 0x7e2354);
      }
    });
    for (let j = 0; j < 3; j++) plants.vine(3192.183, 67.851, z + d * (4 + 2.12 * j), -PI * 0.5, 1 + j, 1.273);
  }
  g.post(-2.668, 14, wood, 0xffc666, 4.61);
  g.finish(462);
}
function orchardWalls(s: Scenery, plants: TerracePlants) {
  for (const x of [3122, 3180]) {
    const k = s.kit;
    const w = x === 3122 ? 3.8 : 3.926;
    for (const d of [-1, 1]) {
      for (const [a, b] of [
        [696, 725],
        [735, 759],
      ])
        if (x === 3122 || d < 0) stone(s, x + w * d, a, x + w * d, b);
      for (const z of [699, 711, 722, 737, 749, 756]) {
        if (x === 3180 && d === 1 && z <= 731) continue;
        const px = x + w * d,
          h = height(px, z);
        k.post(px, h + 0.427, z, 0.521, 0.709, 0xb47547, Fx.stone, 10, 0.69);
        k.post(px, h + 1.063, z, 0.722, 0.138, 0xe5c39a, Fx.concrete, 10, 0.747);
        k.post(px, h + 1.197, z, 0.609, 0.028, 0x795128, Fx.sand, 10);
        plants.tree(px, z, 6.311 + sin(z) * 1.61, z);
      }
    }
  }
  for (const x of [3108, 3133, 3147, 3162]) {
    for (const z of [758.313, 778]) {
      plants.tree(x, z, 5.73 + 1.214 * cos(x), x, true);
    }
  }
  for (const x of [3130.766, 3155.419]) {
    for (const z of [727.213, 733.161, 756.261]) s.view.lamps.lamp(x, z, 5.941, 0xffdb85, 0.321);
  }
  for (const z of [703, 713, 724, 742, 753]) {
    s.city.solid(3104, z, 0.37, 0.341, 4.104);
    s.kit.post(3104, height(3104, z), z, 0.151, 4.183, wood, Fx.deck, 7, 0.086);
    s.kit.oval(3104, height(3104, z) + 4.233, z, 0.459, 0.621, 0.459, 0xffc761, Fx.lamp);
    s.view.lamps.lamp(3104, z, 8.467, 0xffbc61, 0.524);
  }
  for (const x of [3127, 3134, 3146, 3165, 3161, 3174]) {
    plants.tree(x, 696.4, 6.721 + sin(x), x);
    plants.tree(x, 684.8, 5.475 + cos(x), x, true);
  }
  s.flush(372);
}
export function vineyard(s: Scenery, plants: TerracePlants) {
  path(s, 3122, 730, 3180, 730, 4.234, "trail");
  for (const [x, u] of [
    [3134, 3152],
    [3163, 3176],
  ]) {
    steps(s.kit, x, 730, u, 730, 4.351, 0xdeb982, 0.497);
    for (const d of [-1, 1]) handrail(s, x, 730 + d * 2.051, u, 730 + d * 2.051, 0.913, wood, trim);
  }
  s.flush(271);
  grapes(s);
  cellar(s, plants);
  orchardWalls(s, plants);
}
