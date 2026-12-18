import * as T from "three";
import { Grounds } from "./grounds";
import { Fx, Kit, type V } from "./kit";
import { TAU } from "./map";
import type { Scenery } from "./scenery";
import { deckColors, windmark } from "./wind-house";

const { white, teal, lemon, ink, coral, steel } = deckColors;
const blue = 0x126cb8,
  navy = 0x1d4794,
  sky = 0x42e2f6;
const { sin, cos, PI, sqrt } = Math;
const x = 3459.053,
  z = -194.142,
  h = 10.883;
const rope = 2.231,
  span = 9.278;
const radius = (u: number) => 0.214 + 1.322 * ((1 - u) ** 2 + 0.393 * sin(u * PI) + 0.189 * sin(u * TAU));
function hull(u: number, a: number, extra = 0): V {
  const r = radius(u) + extra;
  const flap = 0.046 * sin(8 * PI * u) * sin(PI * u);
  const y = r * sin(a) * (0.717 + 0.24 * u + flap);
  return [u * span, y - r * 0.07, r * cos(a) * (1.143 - 0.223 * u + flap)];
}
function spots(k: Kit, side: number) {
  const angle = (a: number) => (side > 0 ? a : PI - a);
  for (let i = 0; i < 9; i++) {
    const n = 12 - Math.floor(0.4 * i);
    for (let j = 0; j < n; j++) {
      const a = angle(0.055 + 0.178 * i + 0.046 * sin(j * 1.847 + i * 1.56));
      const u = 0.052 + (0.886 * (j + (i % 2) * 0.44 + 0.123 * cos(2.376 * i - j))) / n;
      if (u < 0.259 && i < 4) continue;
      const r = radius(u);
      const w = 0.059 * r * (1 + 0.246 * cos(j + i * 3.78));
      k.sheet(
        9,
        1,
        (p, m) => hull(u + (w * (m * 0.986 + 0.014) * sin(p * TAU)) / span, a + (w * m * cos(p * TAU)) / r, 0.024),
        () => (i % 2 === 0 && j % 3 === 0 ? sky : white),
        Fx.lamp,
        2,
      );
    }
  }
}
function head(k: Kit) {
  for (const side of [-1, 1]) {
    const [x, y, z] = hull(0.121, side > 0 ? 0.216 : PI - 0.216);
    k.oval(x, y, z, 0.976, 1.031, 0.187, ink, Fx.satin, 20, 9);
    k.oval(x, y, z + side * 0.038, 0.878, 0.961, 0.223, white, Fx.lamp, 20, 9);
    k.oval(x - 0.033, y - 0.014, z + side * 0.145, 0.699, 0.757, 0.134, lemon, Fx.satin, 18, 9);
    k.oval(x - 0.086, y - 0.037, z + side * 0.178, 0.584, 0.641, 0.186, ink, Fx.paint, 18, 9);
    k.oval(x - 0.128, y + 0.123, z + side * 0.263, 0.189, 0.192, 0.068, white, Fx.lamp, 12, 6);
    k.oval(x + 0.052, y - 0.148, z + side * 0.259, 0.093, 0.097, 0.048, sky, Fx.lamp, 9, 5);
    for (let i = 0; i < 4; i++) {
      const at = (t: number) => {
        const a = 0.48 - t * 0.617;
        return hull(0.196 + 0.017 * i + 0.012 * sin(PI * t), side > 0 ? a : PI - a, 0.026);
      };
      for (let j = 0; j < 7; j++) k.rod(at(j / 7), at((j + 1) / 7), 0.04 - (0.011 * i) / 4, ink, Fx.paint, 6);
    }
    spots(k, side);
  }
}
function skin(k: Kit) {
  for (const [a, b, c] of [
    [-0.342, -0.272, lemon],
    [-0.272, -0.173, sky],
    [-0.173, 0.39, blue],
    [0.39, 0.68, 0x165ab3],
    [0.68, PI - 0.68, navy],
    [PI - 0.68, PI - 0.39, 0x165ab3],
    [PI - 0.39, PI + 0.173, blue],
    [PI + 0.173, PI + 0.272, sky],
    [PI + 0.272, PI + 0.342, lemon],
    [PI + 0.342, TAU - 0.342, white],
  ]) {
    const n = Math.ceil((b - a) * 6);
    k.sheet(
      37,
      n,
      (u, v) => hull(u, a + (b - a) * v),
      () => c,
      c === blue || c === lemon ? Fx.paint : Fx.silk,
    );
  }
  for (const [a, b, c] of [
    [0, 0.038, coral],
    [0.038, 0.049, lemon],
    [0.049, 0.061, white],
    [0.879, 0.914, coral],
    [0.914, 0.946, lemon],
    [0.946, 1, white],
  ]) {
    k.sheet(
      5,
      36,
      (u, v) => hull(a + (b - a) * u, v * TAU, 0.039),
      () => c,
      Fx.satin,
    );
  }
  k.sheet(
    5,
    36,
    (u, v) => hull(u * 0.195, v * TAU, -0.091),
    () => teal,
    Fx.silk,
  );
  for (let i = 0; i < 36; i++) {
    const a = (i * TAU) / 36,
      b = ((i + 1) * TAU) / 36;
    k.rod(hull(0, a), hull(0, b), 0.119, lemon, Fx.lamp, 8);
    if (!(i % 6)) k.rod([-rope, 0, 0], hull(0, a), 0.025, white, Fx.satin, 5);
  }
  head(k);
}

function fins(k: Kit) {
  const fin = (point: (u: number, v: number) => V, base: number, tip: number) => {
    for (const [a, b, c] of [
      [0, 0.682, base],
      [0.682, 0.735, white],
      [0.735, 0.879, tip],
      [0.879, 1, lemon],
    ]) {
      k.sheet(
        8,
        4,
        (u, v) => point(u, a + v * (b - a)),
        () => c,
        Fx.silk,
      );
    }
    for (const d of [0, 1])
      for (let j = 0; j < 10; j++) k.rod(point(d, j / 10), point(d, (j + 1) / 10), 0.033, navy, Fx.lacquer, 5);
  };
  for (const d of [-1, 1]) {
    fin(
      (u, v) => [
        3.311 + u * (1 - v) * 2.68 + v * 2.814 - 0.138 * sin(PI * u),
        -0.117 - v * (1.132 + 0.647 * sin(PI * u)) + 0.231 * sin(PI * v),
        d * (1.09 + 2.557 * v - 0.635 * u * (1 - v)),
      ],
      blue,
      coral,
    );
    fin(
      (u, v) => [
        8.664 + 0.811 * u * (1 - v) + 1.633 * v + 0.292 * sin(v * PI) * (1 - u),
        d * (0.079 + (d > 0 ? 2.187 : 1.72) * v) - 0.281 * u * (1 - v),
        0.207 * sin(u * PI) * sin(v * PI),
      ],
      navy,
      sky,
    );
  }
  fin(
    (u, v) => [
      3.379 + 2.891 * u * (1 - v) + v * 1.947 - 0.179 * sin(v * PI),
      0.824 + v * 2.021 - 0.536 * u * (1 - v),
      0.257 * sin(PI * u) * sin(PI * v),
    ],
    blue,
    coral,
  );
  for (let i = 0; i < 5; i++) {
    const a = (TAU * i) / 5;
    k.sheet(
      23,
      2,
      (u, v) => {
        const f = cos(u * 7 + i) * u;
        const r = 0.232 + u * 0.463 + f * 0.231;
        const w = (v - 0.5) * 0.204;
        return [
          span + (0.183 + 3.434 + 0.361 * i) * u - 0.087,
          r * sin(a) + w * cos(a) + 0.107 * sin(15 * u + i) * u,
          r * cos(a) - w * sin(a),
        ];
      },
      () => [white, lemon, sky, coral, blue][i],
      Fx.silk,
    );
  }
}
function mast(g: Grounds) {
  g.draw((k) => {
    k.post(0, 0, 0, 1.142, 0.295, ink, Fx.panel, 14);
    k.post(0, 0.283, 0, 1.167, 0.11, lemon, Fx.lamp, 14);
    k.post(0, 0.371, 0, 1.121, 0.743, teal, Fx.lacquer, 14, 0.668);
    k.post(0, 1.114, 0, 0.697, 0.144, coral, Fx.lacquer, 14);
    k.post(0, 1.23, 0, 0.297, h - 0.664, white, Fx.lacquer, 12, 0.12);
    for (let i = 0; i < 9; i++)
      k.post(0, 1.48 + i, 0, 0.327 - i * 0.018, 0.513, i % 2 ? blue : coral, Fx.lacquer, 12, 0.309 - i * 0.018);
    k.post(0, h - 0.166, 0, 0.272, 0.394, steel, Fx.chrome, 14);
    k.oval(0, h + 0.657, 0, 0.483, 0.478, 0.481, lemon, Fx.lamp, 12, 7);
  });
  g.solid(0, 0, 1.911, 1.911, 1.228);
  g.solid(0, 0, 0.584, 0.599, h + 0.831);
  g.lamp(0, 0, 11, 0xffbc6b, 0.553);
  g.detail(0, 0, 148, (k) => {
    for (const d of [0, PI * 0.5, PI, PI * 1.5])
      k.local(0, 0, 0, d, () => {
        k.box(0, 2.771, 0.122, 0.186, 0.671, 0.411, ink, Fx.panel);
        windmark(k, 0, 2.744, 0.314, 0.646);
      });
    for (let i = 0; i < 12; i++)
      k.local(0, 0, 0, (i * PI) / 6, () => k.post(0.513, 1.251, 0, 0.066, 0.06, steel, Fx.chrome, 6));
  });
}

function bend(mesh: T.Mesh) {
  const geometry = mesh.geometry;
  const p = geometry.getAttribute("position") as T.BufferAttribute;
  const n = geometry.getAttribute("normal") as T.BufferAttribute;
  p.setUsage(T.DynamicDrawUsage);
  n.setUsage(T.DynamicDrawUsage);
  const original = p.array.slice(),
    faces = n.array.slice();
  const by = new Float32Array(142),
    bz = new Float32Array(142);
  const reach = new Uint16Array(p.count);
  const gap = new Float32Array(p.count);
  for (let i = 0; i < p.count; i++) {
    const u = Math.max(0, p.getX(i)) * 10;
    reach[i] = u;
    gap[i] = u - reach[i];
  }
  geometry.boundingSphere!.radius += 3.8;
  return (t: number) => {
    const gust = 0.099 * sin(t * 0.493) + 0.059 * cos(t * 1.126);
    for (let j = 0; j < by.length; j++) {
      const u = j * 0.1,
        q = u * 0.071;
      const flap = sin(1.827 * t - 0.421 * u) + 0.31 * sin(4.113 * t - 0.966 * u);
      by[j] = u * (0.087 + 0.078 * cos(1.207 * t - 0.253 * u) + 0.056 * q * flap - 0.156 * q);
      bz[j] = u * (gust + q * (0.117 * sin(2.102 * t - 0.526 * u) + 0.044 * cos(4.792 * t - u)));
    }
    for (let i = 0; i < p.count; i++) {
      const a = reach[i],
        f = gap[i],
        j = i * 3;
      const y = by[a],
        z = bz[a],
        dy = by[a + 1] - y,
        dz = bz[a + 1] - z;
      p.array[j + 1] = original[j + 1] + y + dy * f;
      p.array[j + 2] = original[j + 2] + z + dz * f;
      const nx = faces[j] - 10 * (dy * faces[j + 1] + dz * faces[j + 2]);
      const m = 127 / sqrt(nx * nx + faces[j + 1] ** 2 + faces[j + 2] ** 2 || 1);
      n.array[j] = Math.round(m * nx);
      n.array[j + 1] = Math.round(m * faces[j + 1]);
      n.array[j + 2] = Math.round(m * faces[j + 2]);
    }
    p.needsUpdate = n.needsUpdate = true;
  };
}
export function windShark(s: Scenery) {
  const g = new Grounds(s, x, z);
  mast(g);
  g.finish(641);
  const k = new Kit();
  skin(k);
  fins(k);
  const fish = k.mesh(s.view.material);
  s.view.scene.add(fish);
  fish.position.set(x + rope, h, z);
  const fly = bend(fish);
  let prev = -1;
  return (t: number) => {
    const dist = fish.position.distanceTo(s.view.camera.position);
    fish.visible = dist < 477;
    if (!fish.visible || Math.abs(t - prev) < (dist > 174 ? 0.112 : dist > 86 ? 0.031 : 0.007)) return;
    prev = t;
    fly(t);
  };
}
