import * as T from "three";
import { Kit, Fx, type V, pick, tone } from "./kit";
import type { Grounds } from "./grounds";
import { bogie } from "./rail-sidings";
import { pivot } from "./machine";
import { dice } from "./map";

const iron = 0x214653,
  brocade = 0x2d7f75,
  brass = 0xd88f32,
  brick = 0xaf3b33;
const cream = 0xffdfaa,
  plum = 0x583663,
  mahogany = 0x74352c;
const { cos, sin, sqrt, PI } = Math;
const hues = [0x9755da, 0xb871d7, 0x9777ea, 0xe278ab, 0xe4a3fe, 0xffc0e1];
const width = 3.162,
  span = 6.714;
function bed(k: Kit, c: number) {
  k.local(0, -0.147, 0, 0, () => bogie(k, 0));
  k.box(0, 1.057, 0, width * 2, 0.278, 2.753, iron, Fx.panel);
  k.box(0, 1.373, 0, width * 2 - 0.274, 0.401, 2.481, c, Fx.deck);
  k.flat(0, 1.575, 0, 5.982, 2.392, 0x472c23, Fx.grass);
  for (const d of [-1, 1]) {
    k.box(0, 1.613, d * 1.227, width * 2 - 0.073, 0.087, 0.136, brass, Fx.chrome);
    k.box(3.018 * d, 1.613, 0, 0.124, 0.087, 2.374, brass, Fx.chrome);
    k.box(d * 2.346, 0.82, 0, 1.029, 0.432, 2.31, mahogany, Fx.deck);
    k.box(d * 2.326, 0.734, 0, 0.756, 0.13, 2.416, iron, Fx.chrome);
    k.box(0, 1.113, d * 1.38, 6.343, 0.111, 0.094, brass, Fx.chrome);
    k.box(0, 1.322, d * 1.331, 1.827, 0.432, 0.081, iron, Fx.lacquer);
    for (let i = -3; i <= 3; i++) {
      if (Math.abs(i) > 1) k.box(i * 0.943, 1.374, d * 1.233, 0.109, 0.491, 0.148, iron, Fx.chrome);
      const x = i * 0.211;
      k.rod(
        [x, 1.329, 1.364 * d],
        [x, 1.329, 1.417 * d],
        i === 0 ? 0.124 : 0.095,
        i % 2 ? cream : brass,
        i % 2 ? Fx.lamp : Fx.chrome,
        i === 0 ? 8 : 4,
      );
    }
    for (const j of [-1, 1]) {
      k.rod([d * 3.066, 1.039, j * 0.846], [d * 3.413, 1.039, j * 0.846], 0.096, brass, Fx.chrome, 9);
      k.rod([d * 3.39, 1.039, j * 0.846], [d * 3.47, 1.039, j * 0.846], 0.192, iron, Fx.chrome, 12);
      k.post(d * 2.784, 1.562, j * 0.996, 0.091, 0.531, iron, Fx.chrome, 6);
      k.oval(d * 2.784, 2.131, j * 0.996, 0.339, 0.319, 0.313, 0xffdc7d, Fx.lamp, 8, 6);
    }
  }
}
function bumper(g: Grounds, z: number) {
  const x = 11.992;
  g.solid(x, z, 1.516, 2.483, 1.433);
  g.draw((k) =>
    k.local(x, 0, z, 0, () => {
      for (const d of [-1, 1]) {
        k.rod([-0.596, 0.023, d * 0.845], [0, 1.121, d * 0.845], 0.111, iron, Fx.panel, 7);
        k.rod([0.732, 0.022, d * 0.845], [0, 1.121, d * 0.845], 0.123, iron, Fx.panel, 7);
        k.rod([-0.23, 1.007, d * 0.845], [-0.55, 1.007, d * 0.845], 0.18, iron, Fx.chrome, 10);
      }
      k.box(0, 1.038, 0, 0.493, 0.492, 2.497, brick, Fx.panel);
      for (let i = -2; i <= 2; i++) k.box(0, 1.038, i * 0.524, 0.517, 0.495, 0.201, cream, Fx.lacquer);
      k.post(0, 1.254, 0, 0.054, 0.268, iron, Fx.chrome, 8);
      k.oval(0, 1.573, 0, 0.202, 0.225, 0.218, 0xee3819, Fx.red, 8, 6);
    }),
  );
}
function roots(k: Kit, r: () => number) {
  for (let i = 0; i < 12; i++) {
    const u = ((i % 6) - 2.5) * 0.85,
      v = i < 6 ? 0.644 : -0.644;
    k.oval(u, 1.661, v, 1.497, 0.384, 0.967, pick(r, [0x338150, 0x5f932f, 0x5d913e]), Fx.leaf, 8, 5);
    for (let n = 0; n < 7; n++) {
      const a = n * 2.398 + i,
        b = 0.512 * r();
      const h = 1.8 + r() * 0.171;
      const x = u + b * cos(a),
        z = v + b * sin(a);
      k.rod([x, h - 0.261, z], [x, h, z], 0.023, 0x679134, Fx.leaf, 5, 0.01);
      k.oval(
        x,
        h,
        z,
        0.232,
        0.16,
        0.182,
        pick(r, [0xffba29, 0xffe4ad, 0xf35861, 0xed62aa]),
        Fx.paint,
        6,
        4,
        0,
        a,
        0.453,
      );
    }
  }
  for (let j = 0; j < 4; j++) {
    const p = (t: number): V => [
      0.289 * sin(t * 5.937) + (0.174 + 0.071 * t) * cos(j * PI * 0.5 + t * 4),
      1.6 + t * 3.911,
      0.157 * cos(t * 4) + 0.24 * sin(j * PI * 0.5 + t * 4),
    ];
    for (let n = 0; n < 9; n++) {
      const radius = 0.215 - 0.011 * n;
      k.rod(p(n / 9), p((n + 1) / 9), radius, j % 2 ? 0x79503e : 0x61382d, Fx.bark, 8, radius - 0.009);
    }
    for (let i = 0; i < 3; i++) {
      const a = j * PI * 0.5 + 0.426 * i + r() * 0.483;
      const q: V = [3.284 * cos(a), 5.851 + 0.471 * r(), 2.715 * sin(a)];
      const b: V = [q[0] * 0.487, 4.971 + i * 0.193, q[2] * 0.466];
      const c: V = [q[0] * 0.872, q[1] - 0.366, q[2] * 0.873];
      k.rod(p(0.57 + i * 0.096), b, 0.14, 0x543626, Fx.bark, 7, 0.117);
      k.rod(b, c, 0.123, 0x764435, Fx.bark, 6, 0.092);
      k.rod(c, q, 0.096, 0x764435, Fx.bark, 6, 0.063);
    }
  }
}
function cluster(k: Kit, color: number, index: number) {
  const r = dice(11297 + index * 197);
  const n = 12;
  const bent = (t: number): V => [0.052 * t * t, t * -1, 0.014 * sin(t * 7.447)];
  k.rod([0, 0.178, 0], bent(1.081), 0.051, tone(color, 0.769), Fx.wisteria, 4, 0.007);
  for (let i = 0; i < n; i++) {
    const t = i / n;
    const a = 2.399 * i;
    const [x, y, z] = bent(t);
    const w = 0.161 - 0.096 * t,
      tint = tone(color, 0.817 + 0.279 * r() + 0.275 * t);
    k.local(x, y, z, a, () => {
      const tip: V = [0, -0.084, w * 0.418],
        high: V = [0, 0.075, w * 0.728];
      const l: V = [-0.818 * w, 0.016, w * 0.26],
        r: V = [0.816 * w, 0.029, w * 0.332];
      const seam: V = [0.066 * w, -0.056, w * 1.132],
        back: V = [0, 0.014, -0.215 * w];
      k.tri(l, tip, seam, tint, Fx.wisteria);
      k.tri(seam, tip, r, tone(tint, 1.04), Fx.wisteria);
      k.tri(l, seam, high, tone(tint, 1.168), Fx.wisteria);
      k.tri(seam, r, high, tone(tint, 1.118), Fx.wisteria);
      k.tri(l, high, back, tone(tint, 0.912), Fx.wisteria);
      k.tri(back, high, r, tint, Fx.wisteria);
      k.tri(tip, l, back, tone(tint, 0.89), Fx.wisteria);
      k.tri(tip, back, r, tint, Fx.wisteria);
    });
  }
  k.oval(0.048, -1.023, 0, 0.052, 0.107, 0.052, tone(color, 1.38), Fx.wisteria, 4, 3);
}
export function flowerCars(g: Grounds) {
  const rng = dice(7564773);
  const bunches = hues.map(() => [] as T.Matrix4[]);
  for (const d of [-1, 1]) {
    const z = d * pivot.rail;
    bumper(g, z);
    for (const b of [-1, 1]) {
      const x = b * span;
      const seed = 17415 + d * 67 + b * 3629;
      g.solid(x, z, 6.427, 2.821, 2.11);
      g.solid(x + 0.137, z, 1.134, 1.026, 5.421);
      g.detail(x, z, 171, (k) => {
        bed(k, b === d ? plum : brocade);
        roots(k, dice(seed));
      });
      g.draw((k) =>
        k.local(x, 0, z, 0, () => {
          for (let j = 0; j < 42; j++) {
            const a = j * 2.399,
              t = sqrt((j + 0.5) / 42);
            k.oval(
              cos(a) * 3.858 * t,
              5.839 + 0.833 * (1 - t) + rng() * 0.473,
              2.976 * sin(a) * t,
              1.892,
              0.866,
              1.773,
              pick(rng, [0x28683c, 0x4f903f, 0x5b8237, 0x558147]),
              Fx.leaf,
              7,
              4,
              0.153,
              a,
              0.127,
            );
          }
        }),
      );
      for (let i = 0; i < 268; i++) {
        const a = i * 2.39996 + rng() * 0.147,
          t = sqrt(0.147 + (0.851 * (i + rng())) / 268);
        const u = 4.097 * t * cos(a),
          v = 3.121 * t * sin(a),
          w = 0.62 + rng() * 0.652;
        const index = (b === d ? 0 : 2) + Math.floor(rng() * 3.413);
        const scale = 1.001 + 0.643 * rng() + 0.251 * t + 0.591 * (1 + sin(a * 5));
        const m = new T.Matrix4().makeRotationY(a).scale(new T.Vector3(w, scale, w));
        m.setPosition(g.x + x + u, 5.961 + 0.784 * (1 - t) + rng() * 0.25, g.z + z + v);
        bunches[index].push(m);
      }
    }
  }
  const k = new Kit();
  bunches.forEach((poses, i) => {
    k.rod([0, 0.124, 0], [0.039, -0.975, 0], 0.129, hues[i], Fx.wisteria, 5, 0.023);
    const far = k.build();
    cluster(k, hues[i], i);
    g.s.instances(k, poses, 131, far, 37, false);
  });
}
