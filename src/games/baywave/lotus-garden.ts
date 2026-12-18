import { waterMusic } from "./water-harp";
import { lotusPavilion } from "./lotus-pavilion";
import { Fx, type V } from "./kit";
import { Grounds } from "./grounds";
import { moonBridges } from "./moon-bridge";
import { lanternPond, irisBridge, moonBridge } from "./lantern-pond";
import { festivalLoop, festivalPath } from "./festival-ways";
import { lotus } from "./garden-craft";
import { bench, cream, foliage, lantern, shrub, type Scenery } from "./scenery";
import { TAU, dice } from "./map";

const { sin, cos } = Math;
const { rx, rz, water, level } = lanternPond;
const ink = 0x232440,
  pine = 0x114755,
  gold = 0xfbb445,
  red = 0xbe3023;
const ax = irisBridge.island,
  az = moonBridge.island;
function shore(g: Grounds) {
  const n = 104;
  const r = dice(81111);
  const p = (t: number, q: number, y: number): V => [(rx + q) * sin(t), y, (rz + q) * cos(t)];
  g.draw((k) => {
    for (let i = 0; i < n; i++) {
      const a = (TAU * i) / n,
        b = (TAU * (i + 1)) / n,
        t = (a + b) * 0.5;
      k.tri([0, water, 0], p(a, 0, water), p(b, 0, water), 0x1b818b, Fx.pond);
      const ring = (from: number, to: number, y: number, c: number, fx: Fx) =>
        k.quad(p(a, from, y), p(a, to, y), p(b, to, y), p(b, from, y), c, fx);
      ring(0, 6.676, 0.037, 0xb39a81, Fx.tile);
      ring(3.218, 5.892, 0.046, 0xd29e70, Fx.cobble);
      for (const v of [2.994, 5.941]) ring(v, v + 0.168, 0.053, cream, Fx.marking);
      const [u, , v] = p(t, 0, 0);
      if (Math.abs(u) < moonBridge.width + 0.716 || Math.abs(v) < irisBridge.width + 0.584) continue;
      k.quad(p(a, 0.26, 0.362), p(a, 0.26, 0.016), p(b, 0.26, 0.016), p(b, 0.26, 0.362), 0x827976, Fx.basalt);
      const angle = Math.atan2(rz * sin(t), rx * cos(t));
      k.oval(
        u,
        0.237,
        v,
        1.791 + r() * 0.468,
        0.626 + r() * 0.293,
        1.014,
        [0x947673, 0x7a716f, 0x566475, 0xa69789, 0x78757a][i % 5],
        Fx.basalt,
        8,
        5,
        0,
        angle,
        0,
        0.721,
      );
      if (i % 4 === 0) {
        const [x, , z] = p(t, -1.716, water);
        for (let j = -2; j <= 2; j++) {
          const q = j * 0.673 + r() * 0.132;
          const dx = x + q * cos(angle),
            dz = z - q * sin(angle);
          lotus(k, dx, water + 0.04 * r(), dz, 0.337 + r() * 0.236, j === 0 || (j === 2 && i % 3 === 1), i * 17 + j);
        }
      }
    }
    for (let i = 0; i < 12; i++) {
      const a = (TAU * (i + 0.5)) / 12;
      const [x, , z] = p(a, 1.321, 0);
      const angle = Math.atan2(-rz * sin(a), -rx * cos(a));
      if (Math.abs(z) > 5.848) {
        bench(k, x, 0.038, z, angle);
        const w = Math.abs(cos(angle)),
          d = Math.abs(sin(angle));
        g.solid(x, z, 2.241 * w + 0.662 * d, 2.241 * d + 0.662 * w, 1.129);
      }
      const [u, , v] = p(a + (Math.abs(z) > 5.848 ? (i % 3 === 0 ? 0.09 : -0.093) : 0), 0.299, 0.136);
      k.post(u, 0.027, v, 0.161, 2.162, pine, Fx.lacquer, 8, 0.073);
      k.post(u, 0.117, v, 0.281, 0.676, ink, Fx.basalt, 8, 0.199);
      k.post(u, 0.809, v, 0.22, 0.092, gold, Fx.chrome, 8);
      lantern(k, u, 2.167, v, 0xff7532, 0.398);
      for (const h of [-0.224, 0, 0.224])
        k.post(u, 2.147 + h, v, 0.437 - h * h * 0.461, 0.033, 0xb12d21, Fx.lacquer, 12);
      k.post(u, 2.725, v, 0.349, 0.139, pine, Fx.lacquer, 9, 0.161);
      k.oval(u, 2.927, v, 0.154, 0.169, 0.163, gold, Fx.chrome, 7, 4);
      g.solid(u, v, 0.372, 0.372, 2.941);
      g.lamp(u, v, 10.381, i % 3 ? 0xff9654 : 0xff8a79, 0.849);
    }
  });
}
function banks(g: Grounds) {
  for (const sign of [-1, 1])
    for (const f of [-1, 1]) {
      const barrier = (lo: number, hi: number, from: number, count: number) => {
        const step = (hi - lo) / count;
        for (let j = 0; j < count; j++) {
          const z = lo + (j + 0.5) * step;
          const to = (rx + 0.418) * Math.sqrt(1 - (z / (rz + 0.416)) ** 2);
          if (to <= from) continue;
          g.solid(sign * (to + from) * 0.5, f * z, to - from, 0.011 + step, 0.713);
        }
      };
      barrier(irisBridge.width - 0.057, az, ax - 0.041, 5);
      barrier(az, rz + 0.315, moonBridge.width - 0.056, 22);
    }
}
function isle(g: Grounds) {
  g.draw((k) => {
    k.box(0, level * 0.5, 0, 2 * ax, level, 2 * az, 0x6e6463, Fx.basalt);
    k.box(0, level - 0.119, 0, 2 * ax + 0.151, 0.241, 2 * az + 0.153, red, Fx.lacquer);
    k.flat(0, level + 0.026, 0, 2 * ax, 2 * az, 0xc27e51, Fx.deck);
    k.post(0, level + 0.029, 0, 3.247, 0.014, red, Fx.marble, 48);
    k.post(0, level + 0.044, 0, 3.046, 0.012, pine, Fx.porcelain, 48);
    const p = (a: number, r: number): V => [r * sin(a), level + 0.061, r * cos(a)];
    for (let i = 0; i < 10; i++) {
      const a = (i * TAU) / 10;
      k.quad(p(a, 0.091), p(a - 0.269, 1.692), p(a, 2.881), p(a + 0.269, 1.692), i % 2 ? cream : 0xf48278, Fx.washi);
    }
    k.post(0, level + 0.062, 0, 0.627, 0.01, gold, Fx.chrome, 24);
    for (const d of [-1, 1])
      for (const q of [-1, 1]) {
        const x = d * 5.639,
          z = q * 4.189;
        k.box(x, level + 0.199, z, 2.34, 0.341, 2.345, pine, Fx.brick);
        k.box(x, level + 0.362, z, 2.417, 0.069, 2.435, 0xf0bd74, Fx.limestone);
        k.flat(x, level + 0.402, z, 2.091, 2.128, 0x4a6f38, Fx.grass);
        const size = d === q ? 10.311 : 8.689;
        foliage(k, x, level + 0.324, z, size, 73477 + 673 * d + 4411 * q, true, d === q ? 0xfe90ac : 0xffb9c6);
        g.solid(x, z, 2.317, 2.342, 1.617);
        g.solid(x, z, 0.644, 0.642, size * 0.8);
        g.s.city.canopies.push({ x: g.x + x, z: g.z + z, radius: 2.471, hue: 4 });
        g.lamp(x, z, 7.978, 0xff9184, 0.577);
        if (d === q || q < 0) shrub(k, x, level + 0.326, z - 0.571, 0.982, 0.601, 0.615);
        if (d === q || q > 0) shrub(k, x - 0.187, level + 0.377, z + 0.571, 1.616, 0.456, 0.672);
        const banister = (u: number, v: number, w: number, l: number) => {
          k.box(u, level + 0.257, v, w, 0.13, l, pine, Fx.lacquer);
          k.box(u, level + 0.864, v, w, 0.126, l, red, Fx.lacquer);
          g.solid(u, v, w, l, level + 0.931);
        };
        banister(d * (ax - 0.106), q * (az + irisBridge.width) * 0.5, 0.107, az - irisBridge.width);
        banister(d * (ax + moonBridge.width) * 0.5, q * (az - 0.116), ax - moonBridge.width, 0.111);
        for (const [x, z] of [
          [ax - 0.107, az - 0.113],
          [ax - 0.107, 4.18],
          [4.831, az - 0.113],
        ]) {
          k.post(x * d, level, z * q, 0.103, 0.963, red, Fx.lacquer, 8);
          k.oval(x * d, level + 0.987, z * q, 0.221, 0.256, 0.211, gold, Fx.chrome, 8, 4);
        }
      }
  });
}
export function lotusGarden(s: Scenery) {
  const { x, z } = lanternPond,
    g = new Grounds(s, x, z);
  shore(g);
  banks(g);
  isle(g);
  moonBridges(g);
  lotusPavilion(g);
  festivalPath(s, x - 29.296, z, x + 29.296, z, 2.456);
  festivalPath(s, x, z - 23.59, x, z + 23.59, 2.456);
  festivalLoop(s, lanternPond, rx + 4.548, rz + 4.548, 1.846);
  const drops = waterMusic(g);
  g.finish(394);
  return drops;
}
