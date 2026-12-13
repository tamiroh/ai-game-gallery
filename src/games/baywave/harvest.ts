import * as T from "three";
import { type TerracePlants } from "./bougainvillea";
import { hillDistance } from "./hillside";
import { onPath } from "./hillside-lanes";
import { Kit, Fx, tone, type V } from "./kit";
import { TAU, inside, height, dice } from "./map";
import { cream, iron, type Scenery } from "./scenery";

const { cos, sin, PI } = Math;
const grain = 0xdf9f32,
  straw = 0xffd15b,
  wood = 0x813d24,
  olive = 0x789534,
  leaf = 0x549627,
  soil = 0xa66e38;
const fx = Fx.bloom;
function flower(kind: number, close: boolean) {
  const k = new Kit();
  const color = kind ? 0xff9f08 : 0xffd007;
  const dark = kind ? 0x6d3011 : 0x5f3006,
    stem = kind ? olive : leaf;
  if (!close) {
    k.rod([0, -0.283, 0], [0, 1.174, 0.109], 0.029, stem, fx, 4, 0.019, false);
    k.oval(0, 1.181, 0.148, 0.527, 0.493, 0.106, color, fx, 8, 4, -0.223, 0.017);
    k.oval(0, 1.202, 0.189, 0.268, 0.26, 0.082, dark, fx, 8, 4, -0.223, 0.017);
    for (let j = 0; j < 5; j++) {
      const a = PI * 0.88 * j;
      const h = 0.209 + j * 0.169;
      const p: V = [0, h, 0.087 * h],
        q: V = [0.379 * cos(a), h + 0.019, 0.081 * h + 0.379 * sin(a)];
      const b: V = [0.154 * cos(a) + 0.136 * sin(a), h + 0.113, 0.087 * h + 0.152 * sin(a) - 0.136 * cos(a)];
      const c: V = [0.154 * cos(a) - 0.136 * sin(a), h + 0.138, 0.087 * h + 0.152 * sin(a) + 0.136 * cos(a)];
      k.quad(p, b, q, c, leaf, fx);
      k.quad(p, c, q, b, tone(stem, 0.784), fx);
    }
  } else {
    for (let j = 0; j < 16; j++) {
      const a = (TAU * j) / 16;
      const p = (r: number, l: number, h: number): V => [
        r * cos(a) - l * sin(a),
        1.186 + r * sin(a) + l * cos(a),
        0.161 + h - 0.226 * (r * sin(a) + l * cos(a)),
      ];
      const A = p(0.087, 0, 0.049),
        B = p(0.213, 0.069, 0.059),
        C = p(0.314, 0, 0.043),
        D = p(0.189, -0.062, 0.052);
      k.quad(A, D, C, B, color, fx);
      k.quad(D, A, B, C, tone(color, 0.842), fx);
      for (const r of [0.051, 0.114]) {
        k.oval(...p(r, 0, 0.081 - r * 0.29), 0.031, 0.038, 0.041, j % 2 ? dark : 0x824313, fx, 4, 3);
      }
    }
  }
  return k.build();
}
function wheat(id: number) {
  const k = new Kit();
  const r = dice(id * 761 + 31);
  for (let i = 0; i < 9; i++) {
    const a = i * 2.42,
      b = 0.411 * Math.sqrt(i / 9);
    const x = b * cos(a),
      z = b * sin(a);
    const h = 0.669 + 0.241 * r(),
      dx = 0.043 + 0.13 * r(),
      dz = 0.117 * (r() - 0.5);
    const u: V = [x, h, z],
      b1: V = [x - 0.047, -0.174, z + 0.029],
      b2: V = [x + 0.043, -0.18, z - 0.039];
    const mid: V = [x - 0.011, h * 0.418, z + 0.017];
    const l: V = [x + 0.077, h * 0.624, z + 0.035],
      tip: V = [x + 0.221, h * 0.879, z + 0.144];
    k.tri(mid, l, tip, grain, fx);
    k.tri(tip, l, mid, grain, fx);
    const light = tone(grain, 0.874 + 0.327 * r());
    k.tri(b1, b2, u, light, fx);
    k.tri(b2, b1, u, light, fx);
    const p: V = [x + dx, h + 0.263, z + dz];
    for (const d of [-1, 1]) {
      const b3: V = [x + 0.48 * dx - 0.044 * d, h + 0.086, z + dz * 0.5 - 0.019 * d];
      const b4: V = [x + 0.55 * dx + 0.044 * d, h + 0.119, z + dz * 0.5 + 0.019 * d];
      k.quad(u, b3, p, b4, tone(straw, 0.909 + 0.171 * r()), fx);
    }
  }
  return k.build();
}
function scarecrow(k: Kit) {
  const jacket = 0x187574,
    coat = 0xc94c28;
  k.post(0, -0.364, 0, 0.113, 2.581, wood, Fx.woodgrain, 8);
  k.box(0, 1.893, 0, 2.34, 0.151, 0.17, wood, Fx.woodgrain, 0, 0, 0.062);
  k.post(0, 1.016, 0, 0.428, 1.004, jacket, Fx.wicker, 12, 0.261);
  k.oval(0, 1.663, 0, 0.742, 0.964, 0.732, coat, Fx.silk, 11, 6);
  k.oval(0, 2.297, 0, 0.71, 0.746, 0.737, straw, Fx.wicker, 15, 10);
  k.oval(0, 2.067, 0, 0.89, 0.187, 0.786, 0xcd2727, Fx.silk, 13, 6, 0.021);
  for (const d of [-1, 1]) {
    const palm: V = [d * 0.893, 1.886 + d * 0.071, 0];
    k.rod([0.141 * d, 1.843, 0], palm, 0.201, coat, Fx.silk, 9, 0.181);
    k.oval(0.284 * d, 1.831, 0, 0.418, 0.419, 0.419, coat, Fx.silk, 11, 6);
    k.oval(0.776 * d, 1.885 + d * 0.068, 0.021, 0.061, 0.39, 0.381, cream, Fx.silk, 9, 5, 0, 0, -0.041 * d);
    k.oval(0.136 * d, 2.353, 0.347, 0.083, 0.097, 0.054, iron, Fx.paint, 7, 4);
    k.oval(0.136 * d, 2.374, 0.369, 0.027, 0.035, 0.028, cream, Fx.paint, 6, 4);
    for (let i = 0; i < 8; i++)
      k.rod(
        palm,
        [d * (1.184 + sin(i) * 0.067), 1.87 + 0.122 * cos(i * 2) + d * 0.108, 0.071 * sin(i * 3)],
        0.022,
        straw,
        Fx.paint,
        4,
        0.018,
      );
    k.box(0.146 * d, 1.476, 0.346, 0.071, 0.847, 0.056, jacket, Fx.wicker, 0, 0, -0.117 * d);
  }
  for (let j = 0; j < 7; j++)
    k.oval(
      (j - 3) * 0.052,
      2.175 + 0.007 * (j - 3) ** 2,
      0.328,
      0.023,
      0.068,
      0.027,
      wood,
      Fx.paint,
      5,
      4,
      0,
      0,
      0.391,
    );
  k.oval(0, 2.286, 0.352, 0.097, 0.112, 0.144, 0xf67b2c, Fx.paint, 8, 5);
  k.oval(0, 2.594, 0, 1.191, 0.123, 1.161, grain, Fx.wicker, 18, 7, 0.062, 0.12, 0.085);
  k.post(0, 2.617, 0, 0.37, 0.268, straw, Fx.wicker, 16, 0.22);
  k.post(0, 2.623, 0, 0.397, 0.083, coat, Fx.silk, 16, 0.344);
}
function bale(k: Kit, x: number, y: number, z: number, r: number) {
  k.rod([x - r, y, z], [x + r, y, z], r, grain, Fx.wicker, 24);
  for (const d of [-1, 1]) {
    const cx = x + d * r;
    k.rod([cx, y, z], [cx + d * r * 0.02, y, z], r * 0.92, straw, Fx.wicker, 22);
    for (let i = 0; i < 24; i++) {
      const curve = (f: number): V => [
        cx + d * r * 0.038,
        y + r * f * 0.026 * cos(f * 0.926),
        z + r * f * 0.026 * sin(f * 0.926),
      ];
      k.rod(curve(i), curve(i + 1), r * 0.023, grain, Fx.paint, 4, r * 0.024, false);
    }
    k.rod([x + d * 0.64 * r, y, z], [x + d * 0.713 * r, y, z], r * 1.019, 0xa15329, Fx.wicker, 24);
  }
}
export function harvest(s: Scenery, plants: TerracePlants) {
  const k = s.kit,
    r = dice(169834);
  const heads = [flower(0, false), flower(1, false), wheat(0), wheat(1)];
  const petals = [flower(0, true), flower(1, true)];
  const free = (x: number, z: number, w: number) =>
    hillDistance(x, z) > 10 + w &&
    !onPath(s, x, z, w) &&
    !s.city.nearby(x, z).some((o) => inside({ x, z }, o, w) && o.bottom < height(x, z) + 3);
  for (const [x, z, angle] of [
    [3138, 606, 2.69],
    [3066, 584, 1.193],
    [3279, 603, -0.241],
    [2986, 638, 0.107],
    [2894, 554, PI],
    [3191, 549, 2.263],
  ]) {
    if (!free(x, z, 0.454)) continue;
    const y = height(x, z);
    s.detail(x, z, 121, (k) => k.local(x, y, z, angle, () => scarecrow(k)));
    s.city.solid(x, z, 0.424, 0.423, 2.913, y - 0.142);
  }
  for (const [x, z, turn] of [
    [3137, 609, 0],
    [3183, 560, 0.513],
    [3046, 645, 0.947],
    [3109, 576, 0.254],
    [3282, 575, 0.361],
    [2957, 573, 0.174],
    [2887, 697, -0.229],
    [2984, 657, 0.633],
  ]) {
    for (let i = -1; i <= 1; i++) {
      const px = x + 1.934 * sin(turn) * i,
        pz = z + 1.934 * cos(turn) * i;
      const y = height(px, pz);
      if (!free(px, pz, 0.976)) continue;
      k.local(px, y, pz, turn, () => bale(k, 0, 0.769, 0, 0.887));
      s.city.solid(px, pz, 1.791, 1.749, 1.669, y - 0.158);
    }
    s.flush(268);
  }
  const plots = [
    [3123, 604, 3159, 616, 1],
    [3172, 606, 3205, 612, 0],
    [3124, 551, 3147, 564, 1],
    [3181, 550, 3201, 567, 1],
    [3059, 562, 3074, 585, 1],
    [3061, 594, 3081, 621, 0],
    [3093, 558, 3117, 585, 0],
    [3038, 593, 3049, 615, 0],
    [3021, 626, 3044, 637, 1],
    [3214, 550, 3247, 581, 1],
    [3254, 570, 3298, 585, 0],
    [3261, 596, 3294, 609, 1],
    [2949, 553, 2983, 571, 0],
    [2847, 653, 2860, 689, 1],
    [2911, 553, 2931, 569, 1],
    [2983, 614, 3019, 637, 1],
    [2983, 649, 3015, 666, 0],
    [2951, 675, 2983, 695, 0],
  ];
  for (const [left, north, right, south, sun] of plots) {
    const matrices: T.Matrix4[][] = [[], []];
    const dx = sun ? 1.479 : 1.061,
      dz = sun ? 1.161 : 0.826;
    for (let u = left; u < right; u += dx)
      for (let v = north; v < south; v += dz) {
        const x = u + r() * 0.388,
          z = v + 0.341 * r();
        if (!free(x, z, sun ? 0.747 : 0.606)) continue;
        if (Math.abs(height(x + 1, z) - height(x - 1, z)) + Math.abs(height(x, z + 1) - height(x, z - 1)) > 1.721)
          continue;
        const y = height(x, z),
          scale = 0.786 + 0.463 * r();
        const a = sun ? (z > 590 && z < 616 ? PI + (r() - 0.5) * 1.269 : r() * 0.913 - 0.717) : TAU * r();
        const m = new T.Matrix4().makeRotationY(a);
        m.scale(new T.Vector3(1, scale, 1)).setPosition(x, y, z);
        matrices[r() < 0.481 ? 0 : 1].push(m);
      }
    for (let id = 0; id < 2; id++) {
      s.instances(heads[sun ? id : id + 2], matrices[id], sun ? 202 : 141);
      if (sun) s.instances(petals[id], matrices[id], 33);
    }
    if (!sun) {
      for (let x = left; x < right; x += 2 * dx) {
        for (let z = north; z < south; z += dz * 3) {
          if (!free(x, z, 0.729)) continue;
          k.sheet(
            1,
            2,
            (u, v) => {
              const px = x + u * 0.538,
                pz = z + dz * 3 * (1 - v);
              return [px, height(px, pz) + 0.076, pz];
            },
            () => soil,
            Fx.sand,
            1,
          );
        }
      }
      s.flush(174);
    }
  }
  for (const [x, z] of [
    [3018, 625],
    [3046, 627],
    [3009, 638],
    [3107, 596],
    [3123, 579],
    [3168, 561],
    [3287, 601],
    [3291, 607],
    [3249, 582],
    [3252, 581],
    [3040, 634],
  ])
    if (free(x, z, 1.415)) plants.tree(x, z, 7.814 + 2.671 * r(), Math.floor(r() * 3213));
}
