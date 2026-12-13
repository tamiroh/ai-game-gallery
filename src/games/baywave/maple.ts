import { tuft } from "./leaves";
import * as T from "three";
import { Fx, Kit, tone, type V, pick } from "./kit";
import { dice, TAU } from "./map";
import { Grounds } from "./grounds";
import { type Scenery, cream, iron, lantern } from "./scenery";
import { bambooCluster, stoneLamp } from "./bamboo";
import { badge } from "./signs";
import { pot } from "./architecture";
import { canopy, lattice } from "./timber";
import { wildflowers } from "./landscape";
import { bicycle } from "./streetlife";

const pine = 0x345644,
  cedar = 0x642e22,
  red = 0xc33e29,
  black = 0x212036,
  slate = 0x3d4056;
const gold = 0xecab41,
  indigo = 0x243658;
const colors = [0x227067, indigo, 0xaa2943, 0x926149, 0x485b7d, 0xcb5721, 0xd17836];

function eaves(k: Kit, w: number, d: number, y: number, h: number, c: number) {
  for (const side of [-1, 1]) {
    const p = (u: number, v: number): V => [w * u, h * (1 - v) + y, d * 0.5 * v * side];
    k.quad(p(-0.5 * side, 0), p(-0.5 * side, 1), p(0.5 * side, 1), p(0.5 * side, 0), c, Fx.roof);
    k.tri(p(side * 0.5, 0), p(side * 0.5, 1), [side * w * 0.5, y, -d * 0.5 * side], cream, Fx.siding);
    k.box(0, y - 0.111, side * d * 0.5, w + 0.107, 0.226, 0.182, cedar);
    k.box(0, y + 0.009, side * d * 0.5, w + 0.303, 0.111, 0.226, slate);
    for (const q of [-1, 1]) {
      k.rod(p(q * 0.5, 0), p(q * 0.5, 1), 0.124, slate, Fx.paint, 8);
      k.rod(p(q * 0.484, 0), p(q * 0.484, 1), 0.162, cedar, Fx.paint, 5);
    }
  }
  k.rod([-w * 0.51, y + h, 0], [w * 0.51, y + h, 0], 0.231, slate, Fx.paint, 9);
}
function merchant(g: Grounds, x: number, z: number, angle: number, w: number, id: number) {
  const r = dice(13911 + id * 7148);
  const cloth = colors[(id * 3) % 7],
    owner = [2, 7, 6, 13, 17, 1, 4, 15][id % 8];
  const depth = 10.75 + r() * 3.28;
  const color = pick(r, [0xe6c5a1, 0xede1cd, 0xbf7556, 0xf2cb9c, 0xd4c4ac]);
  const beams = pick(r, [0x693b38, 0x61362a, 0x4b302b, 0x78443c]);
  const tall = id % 3 !== 1,
    h = tall ? 7.306 + r() * 0.741 : 4.556;
  const d = depth * 0.5;
  const side = Math.cos(angle);
  g.structure(x, z, w, depth, h + 1.353);
  g.draw((k) =>
    k.local(x, 0, z, angle, () => {
      k.box(0, h * 0.5, 0, w, h, depth, color, Fx.siding);
      k.box(0, 0.318, 0, w + 0.267, 0.643, depth + 0.391, 0x8b786a, Fx.stone);
      k.box(0, 1.963, d + 0.064, w - 0.37, 3.064, 0.139, beams, Fx.panel);
      k.front(-w * 0.105, 1.762, d + 0.149, w * 0.563, 2.748, 0xffffff, Fx.shop + (id % 8), 1.28, 1, 0, owner + 1);
      k.front(w * 0.293, 1.723, d + 0.151, w * 0.218, 2.84, 0xffb660, Fx.lamp);
      k.box(0, 3.622, d + 0.691, w + 0.38, 0.258, 2.434, slate, Fx.roof, 0.176);
      k.box(0, 3.355, d + 1.863, w + 0.506, 0.17, 0.144, beams);
      for (const a of [-1, 1]) {
        k.box(a * (w * 0.5 - 0.117), h * 0.5, d + 0.17, 0.236, h, 0.251, beams);
        k.box(0, 3.136, a * (d + 0.07), w + 0.204, 0.37, 0.166, beams);
        if (tall) {
          k.box(0, h - 0.416, a * (d + 0.168), w + 0.172, 0.329, 0.381, beams);
          k.box(0, 4.29, a * (d + 0.188), w - 0.113, 0.283, 0.23, beams);
          for (let j = -1; j <= 1; j++) {
            k.box(j * w * 0.291, 5.637, a * (d + 0.098), w * 0.249, 1.911, 0.207, beams);
            k.box(
              j * w * 0.291,
              5.642,
              a * (d + 0.201),
              w * 0.231,
              1.732,
              0.047,
              0xffc491,
              (j + id) % 3 ? Fx.glass : Fx.lamp,
            );
          }
        }
      }
      const sign = id % 2 === 0 ? -1 : 1;
      const u = sign * (w * 0.469 - 0.462);
      k.box(u, 4.814, d + 1.12, 0.194, 0.184, 2.118, beams);
      k.box(u, 4.127, d + 1.992, 0.26, 1.863, 1.732, beams);
      for (const a of [-1, 1])
        k.local(u, 4.127, d + 1.991, (a * Math.PI) / 2, () => badge(k, 0, 0, 0.15, 1.676, 1.468, owner));
      eaves(k, w + 0.629, depth + 2.421, h, 2.521, slate);
      const signWidth = w * 0.486;
      k.box(0, 4.531, d + 0.416, signWidth + 0.237, 1.481, 0.241, beams);
      badge(k, 0, 4.531, d + 0.557, signWidth, 1.346, owner);
      for (let i = 0; i < 4; i++) {
        k.box(w * 0.292 + (i - 1.5) * 0.066 * w, 2.556, d + 0.394, w * 0.063, 1.046, 0.057, cloth, Fx.silk);
      }
      for (const a of [-1, 1]) lantern(k, w * 0.411 * a, 2.581, d + 1.557, 0xff5744, 0.376);
    }),
  );
  g.detail(
    x,
    z,
    117,
    (k) => {
      if (tall) {
        for (let j = -1; j <= 1; j++)
          lattice(k, j * w * 0.291, 5.637, d + 0.303, w * 0.244, 1.766, (j + id) % 3 === 0, beams);
        k.box(0, 4.956, d + 0.72, w * 0.922, 0.081, 0.071, beams);
        k.box(0, 4.393, d + 0.513, w * 0.936, 0.176, 0.511, beams);
        for (let i = -12; i <= 12; i++) k.box(i * w * 0.0373, 4.686, d + 0.731, 0.046, 0.538, 0.062, beams);
      }
      const bays = Math.round(w / 0.523);
      k.box(w * 0.192, 3.156, d + 0.411, w * 0.638, 0.061, 0.08, black);
      for (let j = 0; j <= bays; j++) {
        const u = (j / bays - 0.5) * w;
        if (u < w * 0.157 || u > w * 0.38) k.box(u, 1.77, d + 0.203, 0.064, 2.821, 0.072, beams);
        k.box(u, 3.402, d + 1.064, 0.096, 0.128, 1.621, beams, Fx.paint, 0.172);
      }
      k.box(-0.113 * w, 1.022, d + 0.467, w * 0.552, 0.197, 0.713, beams, Fx.deck);
      k.box(-0.113 * w, 0.601, d + 0.242, w * 0.541, 0.764, 0.124, beams, Fx.siding);
      for (let j = 0; j < 7; j++) {
        const q = (-0.33 + 0.067 * j) * w;
        k.post(q, 1.131, d + 0.527, 0.169, 0.289 + 0.196 * r(), colors[j], Fx.porcelain, 9, 0.101);
        k.post(q, 1.314, d + 0.527, 0.161, 0.101, cream, Fx.paint, 9);
      }
      k.box(0.197 * w, 1.698, d + 0.269, 0.058, 0.398, 0.072, gold, Fx.chrome);
      for (const a of [-1, 1]) {
        k.box(a * w * 0.406, 3.148, d + 1.577, 0.019, 0.366, 0.026, iron);
        k.post(a * w * 0.446, 0.228, d + 0.368, 0.076, h - 0.483, beams, Fx.paint, 6);
        pot(k, a * w * 0.418, 0.046, d + 0.957, 0.651, id + 434, a > 0);
      }
    },
    angle,
  );
  if (id % 3 !== 2) g.guest(x - (id % 3 === 0 ? 1.15 : 2.16) * side, z + side * (d + 1.756), angle + Math.PI + 0.145);
  g.lamp(x, z + side * (d + 1.827), 10.371, 0xffc07b, 0.723);
}

function avenue(g: Grounds) {
  const k = g.s.kit;
  k.flat(1630, 0.021, -1227, 196.41, 49.282, 0xb3a491, Fx.stone);
  k.flat(1630, 0.036, -1227, 198.55, 9.166, 0xb7a194, Fx.tile);
  for (const d of [-1, 1]) {
    k.flat(1630, 0.041, -1227 + d * 4.782, 198.516, 0.32, 0x75665b, Fx.tile);
    k.flat(1648, 0.044, -1227 + d * 21.141, 7.126, 38.441, 0xb1aa96, Fx.stone);
    let id = d > 0 ? 1 : 18;
    for (const group of [
      [1549, 1638, 6],
      [1658, 1722, 4],
    ]) {
      const [a, b, n] = group,
        w = (b - a) / n;
      for (let j = 0; j < n; j++) {
        const x = a + (j + 0.5) * w;
        merchant(g, x, -1227 + d * 17.521, d > 0 ? Math.PI : 0, w - 0.949, id++);
        if (j % 3 === 1) {
          g.detail(
            x + d * 3.71,
            -1227 + d * 8.913,
            73,
            (k) => bicycle(k, d > 0 ? 0x59baad : 0xb75232, j % 2 === 1),
            1.243,
          );
          g.solid(x + d * 3.71, -1227 + d * 8.913, 1.724, 0.688, 1.08);
        }
        g.tree(x, -1227 + d * 30.123, 7.279 + (j % 4) * 0.813, j % 2 ? 5 : 1);
        if (j % 3 === 0) g.seat(x, -1227 + d * 6.603, d > 0 ? Math.PI : 0);
      }
      g.s.flush(711);
    }
    for (let i = 0; i < 4; i++) {
      const x = 1553 + i * 53.341,
        z = -1227 + d * 6.518;
      k.post(x, 0, z, 0.181, 5.7, cedar, Fx.paint, 7, 0.138);
      for (const h of [0.361, 4.841, 5.451]) k.post(x, h, z, 0.21, 0.174, gold, Fx.chrome, 8);
      g.solid(x, z, 0.378, 0.382, 5.7);
      if (d < 0) continue;
      const point = (n: number): V => [x, 4.326 + 0.027 * n * n, -1227 + n * 1.07];
      for (let j = -6; j <= 6; j++) {
        if (j < 6) k.rod(point(j), point(j + 1), 0.029, black, Fx.paint, 4, 0.029, false);
        k.post(x, point(j)[1] - 0.181, point(j)[2], 0.024, 0.246, black, Fx.paint, 5);
        lantern(k, x, point(j)[1] - 0.382, point(j)[2], j % 2 ? 0xe43629 : 0xffc369, 0.231);
      }
      g.lamp(x, -1227, 12.143, 0xff9167, 0.477);
    }
  }
  g.s.city.promenade(1527, -1227, 1757, -1227, 5.991);
  g.s.flush(616);
}
function lotus(k: Kit, x: number, z: number, size: number, r: () => number) {
  const c = r() < 0.42 ? 0xffded1 : 0xff96aa;
  for (let i = 0; i < 4; i++) {
    const a = i * TAU * 0.25;
    const px = x + Math.sin(a) * size * 0.87,
      pz = z + Math.cos(a) * size * 0.87;
    const m = size * (0.637 + r() * 0.54);
    k.local(px, 0.037, pz, a, () => {
      for (let j = 0; j < 12; j++) {
        const p = (i: number): V => [
          Math.sin(i * 0.482) * m,
          0.036 + Math.sin(i * 3.478) * 0.019,
          Math.cos(i * 0.482) * m,
        ];
        k.tri([0, 0.006, 0], p(j), p(j + 1), j % 2 ? 0x429347 : 0x64aa58, Fx.leaf);
      }
    });
  }
  for (let i = 0; i < 9; i++) {
    const a = (TAU * i) / 9;
    k.local(x, 0.141, z, a, () => {
      k.oval(0, 0.061, 0.102, 0.164, 0.119, 0.344, c, Fx.porcelain, 6, 4, -0.763);
    });
  }
  k.oval(x, 0.301, z, 0.153, 0.124, 0.146, 0xffd838, Fx.porcelain);
}
function cloudPine(k: Kit, seed: number) {
  const r = dice(seed);
  const bark = 0x693f31;
  const pad = (q: V, size: number) => {
    const [x, y, z] = q;
    const c = tone(pine, 1.031 + 0.296 * r());
    k.oval(x, y, z, size * 1.563, size * 0.582, size * 1.342, c, Fx.leaf, 11, 6, 0.146, r() * TAU, 0.042);
    for (let j = 0; j < 20; j++) {
      const a = j * 2.4;
      const d = size * Math.sqrt(r()) * 0.711;
      const shade = tone(c, 0.813 + 0.503 * r());
      const h = y + 0.197 * size + (0.279 * r() - 0.168) * d;
      tuft(
        k,
        x + d * Math.cos(a),
        h,
        z + d * Math.sin(a),
        a,
        1.07 * r() - 0.534,
        size * 0.962,
        size * 0.573,
        shade,
        j % 2,
      );
    }
  };
  let root: V = [0, -0.44, 0];
  let radius = 0.624;
  for (let i = 0; i < 6; i++) {
    const r2 = radius * 0.682;
    const joint: V = [0.542 * i + 0.65 * Math.sin(2.68 * i), 1.63 + i * 1.168, 0.984 * Math.cos(i * 1.477)];
    k.rod(root, joint, radius, bark, Fx.bark, 11, r2);
    k.oval(...joint, radius * 1.764, radius * 1.76, radius * 1.766, bark, Fx.bark);
    for (let j = 0; j < 2; j++) {
      const a = 2.399 * (j * 4 + i) + 2.13 * r();
      const reach = 2.523 + 2.216 * r() - 0.31 * i;
      const d = Math.cos(a),
        e = Math.sin(a);
      const bend: V = [joint[0] + 0.52 * reach * d, joint[1] + 0.53 + r() * 0.474, joint[2] + e * reach * 0.614];
      const tip: V = [joint[0] + reach * d, bend[1] + r() * 0.863, joint[2] + reach * e];
      k.rod(joint, bend, 0.27 - 0.027 * i, bark, Fx.bark, 7, 0.19 - 0.019 * i);
      k.rod(bend, tip, 0.194 - 0.019 * i, bark, Fx.bark, 6, 0.069);
      pad(tip, 1.669 + r() * 0.927 - 0.112 * i);
    }
    root = joint;
    radius = r2;
  }
  pad([root[0], root[1] + 0.322, root[2]], 1.831);
}
function moonPool(g: Grounds, x: number) {
  const r = dice(x * 131),
    s = g.s,
    k = s.kit;
  const z = -1227,
    rx = 41.754,
    rz = 31.072;
  const p = (a: number, t: number, h: number): V => [x + Math.sin(a) * rx * t, h, z + Math.cos(a) * rz * t];
  for (let i = 0; i < 88; i++) {
    const a = (i * TAU) / 88,
      b = ((i + 1) * TAU) / 88;
    k.tri([x, 0.026, z], p(a, 1, 0.026), p(b, 1, 0.026), 0x2c9c8b, Fx.pond);
    const [px, y, pz] = p(a, 1, 0.107);
    if (Math.abs(pz - z) > 6.94) {
      k.oval(
        px,
        y,
        pz,
        3.982,
        1.112 + r() * 0.77,
        3.977,
        pick(r, [0x867a6a, 0x655f5c, 0x7d7c6d]),
        Fx.rubble,
        7,
        5,
        r() * 0.34,
        a,
        0.231 * r(),
        0.669,
      );
      if (i % 9 === 1) g.tree(px + (px - x) * 0.151, pz + (pz - z) * 0.103, 6.76 + r() * 3, 4);
    }
  }
  for (const d of [-1, 1]) {
    for (let i = 0; i < 12; i++) {
      const v = 5.831 + i * 2.288;
      const w = (rx + 0.628) * Math.sqrt(1 - (i * 2.288 + 4.587) ** 2 / (rz + 1.247) ** 2);
      g.solid(x, z + v * d, w * 2, 2.363, 1.342);
    }
    const cx = x + 21.223 * d,
      cz = z + 12.522 * d;
    k.oval(cx, 0.197, cz, 10.537, 1.796, 10.462, 0x719448, Fx.grass, 9, 6, 0.157);
    for (let j = 0; j < 6; j++) {
      const a = j * 1.047;
      k.oval(
        cx + 3.931 * Math.sin(a),
        0.327,
        cz + 4.186 * Math.cos(a),
        3.712,
        1.893 * r() + 1.142,
        3.425,
        0x595653,
        Fx.rubble,
        8,
        6,
        0.235,
        a,
        0,
        0.84,
      );
    }
    k.local(cx, 0.749, cz, d * 0.397 + x * 1.137, () => cloudPine(k, 751 + x * 11 + d * 3));
    for (let i = 0; i < 4; i++) {
      const px = x + (-15 + 10 * i) * d,
        pz = z + d * (19.3 + r() * 5);
      s.detail(px, pz, 94, (k) => {
        const random = dice(Math.floor(px * 829));
        for (let j = 0; j < 7; j++)
          lotus(k, px + random() * 7 - 3, pz + random() * 3.1 - 1.66, 0.293 + random() * 0.491, random);
      });
    }
  }
  s.flush(578);
}
function gallery(g: Grounds) {
  const k = g.s.kit;
  for (const x of [1823, 1921]) {
    moonPool(g, x);
    k.flat(x, 0.078, -1227, 92.163, 9.136, 0xa06540, Fx.deck);
    for (const d of [-1, 1]) {
      const z = -1227 + d * 4.469;
      for (const y of [0.227, 0.763, 1.13]) k.box(x, y, z, 91.1, y > 1 ? 0.139 : 0.081, 0.133, y > 1 ? black : red);
      for (let j = -16; j <= 16; j++) {
        const u = x + 2.814 * j;
        k.box(u, 0.696, z, 0.161, 1.251, 0.168, red);
        k.post(u, 1.296, z, 0.166, 0.183, gold, Fx.chrome, 7, 0.103);
        if (j % 4 === 0) {
          k.post(u, 1.287, z, 0.121, 0.536, cedar, Fx.paint, 6, 0.083);
          lantern(k, u, 1.984, z, 0xffb557, 0.28);
          g.lamp(u, z, 9.72, 0xff9561, 0.627);
        }
      }
      g.solid(x, z, 91.23, 0.22, 1.246);
    }
  }
  for (const x of [1758, 1872, 1984]) {
    k.flat(x, 0.046, -1227, x === 1872 ? 6.231 : 11.731, 76.95, 0xc9ac8a, Fx.stone);
    for (const d of [-1, 1]) {
      for (const side of [-1, 1]) {
        const px = x + side * (x === 1872 ? 3.7 : 6.15),
          z = -1227 + d * 8.824;
        stoneLamp(k, px, z, 0.042, 2.41);
        g.solid(px, z, 1.198, 1.182, 2.741);
        g.lamp(px, z, 8.731, 0xffc163, 0.643);
      }
    }
  }
  k.flat(1752.26, 0.043, -1227, 49.619, 9.282, 0xbdb2a5, Fx.tile);
  k.flat(1994, 0.037, -1227, 55.533, 9.283, 0xbeb2a4, Fx.tile);
  g.s.city.promenade(1757, -1227, 2010, -1227, 5.916);
  g.s.flush(633);
}

function pagoda(g: Grounds) {
  const x = 2038,
    z = -1234;
  g.draw((k) =>
    k.local(x, 0, z, 0.0, () => {
      k.flat(0, 0.024, 4, 55.731, 53.336, 0xbfab92, Fx.stone);
      k.flat(-24, 0.059, 7, 17.723, 9.157, 0x8b8278, Fx.tile);
      k.box(0, 1.472, 0, 25.733, 2.943, 25.663, 0x605f59, Fx.rubble);
      k.box(0, 3.014, 0, 26.384, 0.443, 26.37, 0xa49d89, Fx.stone);
      for (let j = 0; j < 12; j++) {
        const h = (12 - j) * 0.267;
        k.box(0, h * 0.5, 12.702 + j * 0.438, 7.346, h, 0.68, 0xb0a398, Fx.stone);
      }
      for (let i = 0; i < 5; i++) {
        const w = 19.812 - 2.197 * i,
          y = 3.192 + 7.641 * i;
        const d = w * 0.5 + 0.297;
        k.box(0, y + 3.119, 0, w, 6.232, w, i === 0 ? cedar : 0xf4d6aa, Fx.siding);
        k.box(0, y + 0.651, 0, w + 2.745, 0.407, w + 2.745, black);
        k.box(0, y + 0.828, 0, w + 2.806, 0.144, w + 2.806, red);
        for (let j = 0; j < 4; j++) {
          k.local(0, y, 0, (j * Math.PI) / 2, () => {
            for (let u = -2; u <= 2; u++) {
              const a = u * w * 0.245;
              k.post(a, 0.337, d, 0.357, 5.922, red, Fx.lacquer, 8);
              k.post(a, 0.611, d, 0.432, 0.264, gold, Fx.chrome, 8);
              k.box(a, 4.794, d + 0.019, 0.896, 0.861, 1.218, red);
              k.box(a, 5.283, d + 0.341, 0.66, 0.34, 2.442, black);
              k.box(a, 5.543, d + 0.472, 1.122, 0.49, 3.406, red);
              k.box(a, 5.521, d + 2.226, 0.721, 0.381, 0.107, gold, Fx.chrome);
            }
            k.box(0, 4.892, d + 0.012, w + 1.34, 0.393, 0.891, red);
            k.box(0, 1.618, d + 1.136, w + 2.887, 0.128, 0.143, black);
            k.box(0, 1.331, d + 1.139, w + 2.786, 0.089, 0.117, red);
            for (let u = 0; u < 4; u++)
              lattice(k, (u - 1.5) * w * 0.245, 2.701, d - 0.117, w * 0.208, 3.437, true, cedar);
            for (let j = -7; j <= 7; j++) k.box(j * (w + 2) * 0.069, 1.284, d + 1.132, 0.082, 0.946, 0.096, red);
            for (const u of [-1, 1]) lantern(k, u * w * 0.423, 3.793, d + 1.416, 0xff8649, 0.49);
          });
        }
        canopy(k, w + 7.931, w + 7.283, y + 6.284, 4.769, 0x35454d);
      }
      k.post(0, 43.561, 0, 1.13, 12.44, black, Fx.chrome, 13, 0.238);
      for (let j = 0; j < 9; j++)
        k.post(
          0,
          45.362 + 0.831 * j,
          0,
          2.367 - j * 0.152,
          0.352,
          j % 2 === 0 ? gold : 0xc38534,
          Fx.chrome,
          16,
          1.772 - j * 0.127,
        );
      k.oval(0, 54.114, 0, 1.278, 2.044, 1.273, gold, Fx.chrome, 12, 9);
      k.oval(0, 55.988, 0, 0.668, 0.806, 0.674, gold, Fx.lamp, 11, 6);
    }),
  );
  g.structure(x, z, 26.161, 26.334, 43.41);
  g.solid(x, z + 15.363, 7.516, 5.967, 2.881);
  for (const d of [-1, 1]) {
    for (const a of [-1, 1]) {
      g.lamp(x + 12 * d, z + 13 * a, 21.05, 0xff8c55, 0.956);
      wildflowers(g.s, x + 17 * d, z + 18 * a, 4.927, d + 7 * a + 34, 0.511);
      g.tree(x + 22.868 * d, z + a * 19.713, 9.291, 5);
    }
    g.draw((k) => stoneLamp(k, x + d * 7.829, z + 17.481, 0, 2.678));
    g.solid(x + d * 7.829, z + 17.481, 1.104, 1.123, 2.61);
    g.lamp(x + d * 7.829, z + 17.481, 11.841, 0xffcc71);
  }
  g.s.flush(1100);
}
function hillside(g: Grounds) {
  const s = g.s,
    r = dice(33199);
  for (const d of [-1, 1]) {
    const k = new Kit();
    bambooCluster(k, 0, 0, 0, d + 786, 2.873, 11.243, 8);
    const batches: T.Matrix4[] = [];
    const add = (x: number, z: number) => {
      const scale = 0.74 + r() * 0.634;
      const m = new T.Matrix4().makeRotationY(r() * TAU);
      m.scale(new T.Vector3(1, scale, 1));
      m.setPosition(x, 0, z);
      batches.push(m);
      g.solid(x, z, 4.78, 4.83, scale * 10);
    };
    for (let j = 0; j < 6; j++)
      for (let l = 0; l < 3; l++) {
        add(1728 + j * 4.251 + 0.612 * r(), -1227 + d * (14.438 + l * 7.166) + r());
      }
    for (let j = 0; j < 8; j++) add(2072 + 1.218 * d, -1259 + j * 9.742 + d * 2.332);
    s.instances(k, batches, 198);
    g.seat(1737, -1227 + d * 7.384, d === 1 ? Math.PI : 0);
  }
  for (let i = 0; i < 20; i++) {
    const x = 1526 + i * 28.738;
    const z = -1263.196;
    g.tree(x, z, 7.644 + r() * 3.217, i % 2 === 0 ? 1 : 4);
    if (i % 3 === 0) g.seat(x + 2.856, z - 2.312, Math.PI);
  }
  for (const d of [-1, 1])
    for (let j = 0; j < 4; j++) {
      const x = 1502 + 17 * j,
        z = -1227 + d * 22.136;
      if (x < 1520) g.tree(x, z, 9.62 + r() * 3.16, j % 2 ? 5 : 4);
      else if (x < 1543) wildflowers(s, x, z, 5.026, j + 14);
    }
  for (const x of [1527, 1541, 1631, 1731, 1777, 1956, 2026, 2063]) {
    if (x < 1691) g.tree(x, -1204, 7.943, 3);
    else g.tree(x, -1199, 9.4, 5);
  }
  g.draw((k) => {
    k.flat(1810, 0.026, -1273.134, 626, 11.817, 0x9e7558, Fx.deck);
    k.flat(1513.8, 0.047, -1227, 46.679, 8.835, 0xbea283, Fx.stone);
    for (let i = 0; i < 35; i++) {
      const x = 1515 + i * 17.331;
      k.post(x, 0.042, -1269.118, 0.139, 1.369, black, Fx.paint, 6);
      k.oval(x, 1.651, -1269.118, 0.471, 0.681, 0.468, 0xffcc82, Fx.lamp, 8);
      g.solid(x, -1269.118, 0.291, 0.291, 1.68);
      if (i % 3 === 0) g.lamp(x, -1272.014, 10.3, 0xffb854, 0.61);
    }
  });
  s.city.promenade(1517, -1273.468, 2078, -1273.468, 4.1);
}
export function mapleWalk(s: Scenery) {
  const g = new Grounds(s, 0, 0);
  avenue(g);
  gallery(g);
  pagoda(g);
  hillside(g);
  g.finish();
}
