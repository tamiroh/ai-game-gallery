import * as T from "three";
import { tuft } from "./leaves";
import { Kit, Fx, tone, pick, type V } from "./kit";
import { height, dice, TAU } from "./map";
import type { Scenery } from "./scenery";
const { sin, cos, floor } = Math;

function florets(k: Kit, r: () => number, x: number, y: number, z: number, h: number, color: number) {
  for (let j = 0; j < 17; j++) {
    const a = j * 2.39;
    const p = x + cos(a) * h * 0.401,
      b = y + sin(a) * h * 0.32,
      q = z + 0.386 * h * r();
    const s = h * (0.08 + r() * 0.169);
    const tint = tone(j % 5 === 0 ? 0xffdc97 : color, 0.751 + r() * 0.527);
    k.local(p, b, q, 1.23 * r() - 0.59, () => {
      for (let i = 0; i < 2; i++) {
        const u = 2.78 * i + a,
          v = u + 2.23;
        const w: V = [cos(u) * s, sin(u) * s, 0.23 * s],
          d: V = [cos(v) * s * 0.78, sin(v) * s * 0.83, 0.63 * s];
        k.tri([0, 0, 0], w, d, tint, Fx.leaf);
        k.tri([0, 0, 0], d, w, tint, Fx.leaf);
      }
    });
  }
}
function vine(id: number) {
  const k = new Kit(),
    far = new Kit(),
    r = dice(17184 + id * 1387);
  const color = [0xee0866, 0xee2f48, 0x9540ae, 0xff5e36][id];
  const h = 4.42 + 1.61 * r();
  let a: V = [0, -0.253, 0];
  for (let i = 0; i < 9; i++) {
    const p: V = [0.14 * sin(i * 0.76), (h * (i + 1)) / 9, 0.149 + 0.173 * r()];
    k.rod(a, p, 0.078 - 0.005 * i, 0x65422a, Fx.deck, 6, 0.071 - 0.005 * i);
    a = p;
  }
  const blooms: { x: number; y: number; z: number; d: number; c: number }[] = [];
  for (let j = 0; j < 5; j++) {
    const fall = j > 2;
    const direction = j % 2 ? 1 : -1;
    const y = h * (j === 0 ? 0.51 : j === 1 ? 0.72 : 0.94);
    const span = (1.35 + 0.677 * r()) * (fall ? 1.663 : 0.686);
    a = [0, y, 0.196];
    for (let i = 0; i < 6; i++) {
      const u = (i + 1) / 6;
      const x = u * direction * span,
        b = y + 0.393 * cos(u * 3) + 0.318 * r() - (fall ? 1.23 * u * u : 0),
        z = 0.224 + r() * 0.257;
      const next: V = [x, b, z];
      k.rod(a, next, 0.049 - 0.004 * i, 0x6a462c, Fx.paint, 5, 0.045 - 0.004 * i, false);
      a = next;
      const d = 0.426 + 0.39 * r();
      const c = r() < 0.43 ? pick(r, [0x44651d, 0x356030, 0x63871a]) : tone(color, 0.687 + 0.517 * r());
      far.oval(x, b, z, d * 1.497, 0.847 * d, 0.978 * d, c, Fx.leaf, 5, 3, 0.316, i, u * -0.89);
      k.oval(
        x,
        b,
        z,
        d * 1.483,
        0.793 * d,
        0.814 * d,
        tone(0x537324, 0.76 + 0.327 * r()),
        Fx.leaf,
        7,
        4,
        0.316,
        i,
        u * -0.89,
      );
      for (let f = 0; f < 3; f++)
        k.oval(
          x + cos(i + 2.33 * f) * d * 0.372,
          b + sin(i + 2.33 * f) * d * 0.262,
          z + 0.228 * d,
          d * 0.886,
          0.574 * d,
          0.729 * d,
          tone(c, 0.744 + 0.32 * r()),
          Fx.leaf,
          6,
          4,
          r(),
          f,
          r() * 2,
        );
      if (fall || r() < 0.836) blooms.push({ x, y: b, z: z + 0.414 * d, d, c: tone(color, 0.937 + r() * 0.177) });
    }
  }
  const base = k.build();
  for (const { x, y, z, d, c } of blooms) florets(k, r, x, y, z, d, c);
  return [base, k.build(), far.build()];
}
function cypress(id: number) {
  const k = new Kit(),
    r = dice(id * 47813 + 6124);
  k.post(0, -0.211, 0, 0.032, 0.991, 0x694327, Fx.bark, 7, 0.014);
  for (let i = 0; i < 4; i++) {
    const radius = 0.189 - 0.023 * i;
    k.oval(
      0.017 * sin(i),
      0.325 + 0.16 * i,
      0,
      radius,
      0.331,
      radius,
      tone(0x295138, 0.749 + 0.181 * i),
      Fx.leaf,
      9,
      5,
      0.056,
      i,
      0.058,
    );
  }
  const base = k.build();
  for (let j = 0; j < 59; j++) {
    const a = j * 2.4,
      t = j / 59;
    const width = 0.071 * (1 - t * 0.49) * (0.769 + 0.391 * r());
    const p: V = [sin(a) * width, 0.149 + 0.804 * t, cos(a) * width];
    const b: V = [p[0] * 1.431, p[1] + 0.073 + 0.052 * r(), p[2] * 1.431];
    k.rod(p, b, 0.038 - t * 0.02, tone(0x396036, 0.63 + t * 0.497 + r() * 0.47), Fx.leaf, 5, 0.003, false);
  }
  return [base, k.build()];
}
function citrus(id: number) {
  const k = new Kit(),
    far = new Kit(),
    r = dice(456416 + 3192 * id);
  const fruit = id % 2 ? 0xffaf16 : 0xfde632;
  const dark = 0x315b2d,
    light = 0x68a329;
  far.rod([0, -0.087, 0], [0.035, 0.58, 0], 0.036, 0x66472c, Fx.bark, 5, 0.021);
  k.rod([0, -0.087, 0], [0.035, 0.46, 0], 0.036, 0x66472c, Fx.bark, 8, 0.023);
  for (let i = 0; i < 6; i++) {
    const a = i * 2.4,
      q = 0.257 - 0.032 * i;
    const x = sin(a) * q,
      z = cos(a) * q,
      y = 0.48 + 0.084 * i;
    k.rod([0.026, 0.316, 0], [x, y, z], 0.022, 0x674623, Fx.bark, 7, 0.009, false);
    const c = tone(i < 3 ? dark : light, 0.891 + 0.169 * r());
    k.oval(x, y, z, 0.391, 0.347, 0.328, c, Fx.leaf, 8, 5, 0.272, a, 0.16);
    far.oval(x, y, z, 0.427, 0.358, 0.347, c, Fx.leaf, 6, 3, 0.272, a, 0.16);
  }
  for (let i = 0; i < 33; i++) {
    const a = i * 2.374,
      b = i / 33;
    const h = 0.41 + 0.491 * b + 0.06 * r();
    const radius = 0.432 - 0.169 * b - 0.036 * r();
    const x = cos(a) * radius,
      z = sin(a) * radius;
    if (i % 4 === 0) far.oval(x, h, z, 0.063, 0.08, 0.069, fruit, Fx.paint, 4, 2);
    k.oval(x, h, z, 0.048, 0.064, 0.049, tone(fruit, 0.916 + 0.167 * r()), Fx.porcelain, 6, 4, 0.419, a, 0.254);
  }
  const base = k.build();
  for (let i = 0; i < 87; i++) {
    const t = i / 87,
      a = i * 2.312;
    const d = 0.419 - 0.173 * t + 0.051 * r();
    const x = d * sin(a),
      z = d * cos(a),
      y = 0.415 + 0.495 * t + 0.087 * r();
    const c = tone(t < 0.43 ? dark : light, 0.74 + r() * 0.572);
    k.oval(x, y, z, 0.071, 0.031, 0.179, c, Fx.leaf, 5, 3, 0.662 * r(), a);
  }
  return [base, k.build(), far.build()];
}
function pine(index: number) {
  const k = new Kit(),
    far = new Kit(),
    r = dice(index * 651773);
  const trunk = 0x754f37,
    base = index === 8 ? 0x355d35 : 0x307140;
  far.rod([0, -0.131, 0], [0.036, 0.755, 0.002], 0.027, trunk, Fx.bark, 5, 0.014);
  k.rod([0, -0.131, 0], [0.036, 0.463, 0.002], 0.029, trunk, Fx.bark, 7, 0.021);
  k.rod([0.036, 0.458, 0.002], [-0.026, 0.79, 0.061], 0.021, trunk, Fx.bark, 6, 0.011);
  for (let i = 0; i < 7; i++) {
    const a = 2.4 * i + 0.721 * r();
    const d = 0.287 - 0.029 * i;
    const x = sin(a) * d,
      z = cos(a) * d;
    const y = 0.622 + i * 0.047 + 0.064 * r(),
      v = y - 0.154;
    k.rod(
      [0.032 - i * 0.009, 0.421 + 0.038 * i, 0.027],
      [x * 0.69, v, z * 0.691],
      0.013,
      trunk,
      Fx.bark,
      5,
      0.012,
      false,
    );
    k.rod([x * 0.69, v, z * 0.691], [x, y, z], 0.012, trunk, Fx.bark, 5, 0.007, false);
    far.oval(
      x,
      y,
      z,
      0.546 - i * 0.016,
      0.263,
      0.502,
      tone(base, 0.937 + 0.078 * i),
      Fx.leaf,
      5,
      3,
      0.086,
      a,
      0.126,
      0.824,
    );
    k.oval(
      x,
      y,
      z,
      0.527 - i * 0.016,
      0.237,
      0.481,
      tone(base, 0.917 + 0.078 * i),
      Fx.leaf,
      7,
      4,
      0.086,
      a,
      0.126,
      0.824,
    );
  }
  const proxy = k.build();
  for (let i = 0; i < 56; i++) {
    const t = i / 56,
      a = i * 2.38;
    const d = 0.414 - 0.258 * t + 0.069 * r();
    const x = sin(a) * d,
      z = cos(a) * d;
    const y = 0.566 + 0.403 * t + 0.097 * r();
    const color = tone(base, 0.991 + 0.48 * t + 0.236 * r());
    tuft(k, x, y, z, a, 0.764 - 0.738 * t, 0.347, 0.339, color, i % 2);
    if (i % 3 === 0) tuft(k, x, y, z, a + 0.93, 0.329, 0.272, 0.288, color, i % 2);
  }
  return [proxy, k.build(), far.build()];
}
const library = new WeakMap<Scenery, T.BufferGeometry[][]>();
export class TerracePlants {
  private cells = new Map<number, { kind: number; group: T.Matrix4[] }>();
  constructor(private s: Scenery) {}
  private place(kind: number, x: number, y: number, z: number, w: number, h: number, a: number) {
    const id = 100000 * kind + floor(x / 157) + 100 * floor(z / 143);
    if (!this.cells.has(id)) this.cells.set(id, { kind, group: [] });
    const m = new T.Matrix4().makeRotationY(a).scale(new T.Vector3(w, h, w));
    m.setPosition(x, y, z);
    this.cells.get(id)!.group.push(m);
  }
  vine(x: number, y: number, z: number, a: number, id: number, scale = 1) {
    this.place(id % 4, x, y, z, scale, scale, a);
  }
  tree(x: number, z: number, h: number, id = 0, fruit = false, solid = true) {
    const y = height(x, z);
    this.place((fruit ? 6 : 4) + (id % 2), x, y, z, h, h, x * 0.512 + z * TAU * 0.463);
    if (solid) this.s.city.solid(x, z, 0.054 * h, 0.054 * h, h);
  }
  pine(x: number, z: number, h: number, id: number) {
    this.place(8 + (id % 2), x, height(x, z), z, h, h, x + z);
    this.s.city.solid(x, z, 0.052 * h, 0.052 * h, h);
  }
  finish() {
    if (!library.has(this.s)) library.set(this.s, []);
    const assets = library.get(this.s)!;
    for (const { kind, group } of this.cells.values()) {
      const [far, near, silhouette] = (assets[kind] ??=
        kind < 4 ? vine(kind) : kind < 6 ? cypress(kind) : kind < 8 ? citrus(kind) : pine(kind));
      this.s.instances(far, group, kind < 4 ? 149 : 533, silhouette, kind < 4 ? 63 : kind < 8 ? 87 : 143);
      this.s.instances(near, group, kind < 4 ? 42 : 57, undefined, 0, false);
    }
  }
}
