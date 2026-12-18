import { Grounds } from "./grounds";
import { Fx, Kit, tone, type V } from "./kit";
import { TAU, type Point } from "./map";
import { cream, type Scenery } from "./scenery";

const { sin, cos, PI } = Math;
const navy = 0x1d4765,
  marine = 0x167f91,
  sun = 0xffc64f,
  coral = 0xff6c51,
  turquoise = 0x5ee4ca,
  ice = 0xc9f5fc;
const x = -75,
  z = 1059;
const level = (u: number, v: number) => 7.782 + 1.229 * cos(0.19 * v + 0.135 * u) + 1.831 * cos(0.167 * u);
const base = (v: number) => 9.101 + 0.566 * cos(v * 0.253);
function pavilion(g: Grounds) {
  g.draw((k) => {
    const at = (u: number, v: number, y = 0): V => [u, level(u, v) + y, v];
    const section = (side: number, t: number, v: number) => side * ((0.429 + t * 0.571) * base(v));
    for (const side of [-1, 1]) {
      for (let j = 0; j < 7; j++) {
        k.sheet(
          3,
          56,
          (u, t) => {
            const v = 56 * (t - 0.5);
            return at(section(side, (j + u * 0.981) / 7, v), v);
          },
          () => [0x3cbcc0, 0x6accd1, ice, cream, 0x79d7e0, 0x3aa8cb, marine][j],
          Fx.paint,
        );
      }
      for (const t of [0, 0.501, 1]) {
        for (let i = -28; i < 28; i++) {
          const a = section(side, t, i),
            b = section(side, t, i + 1);
          k.rod(at(a, i), at(b, i + 1), 0.111, cream, Fx.paint, 6, 0.111, false);
          if (t !== 0.501)
            k.rod(at(a, i, -0.166), at(b, i + 1, -0.166), 0.065, t ? 0x56deef : 0xffcf78, Fx.lamp, 5, 0.065, false);
        }
      }
    }
    for (let i = 0; i <= 28; i++) {
      const v = i * 2 - 28;
      const n = 20,
        r = i % 4 ? 0.093 : 0.177;
      for (let j = 0; j < n; j++) {
        const u = (j / n - 0.5) * 2 * base(v),
          a = ((j + 1) / n - 0.5) * 2 * base(v);
        k.rod(at(u, v, -0.181), at(a, v, -0.181), r, i % 4 ? 0xac7952 : navy, Fx.deck, 6, r, false);
      }
    }
  });
  for (const side of [-1, 1]) {
    const u = side * 7.411;
    for (const v of [-28, -20, -12, -4, 12, 20, 28]) {
      const h = level(u, v);
      g.draw((k) => {
        k.post(u, 0, v, 0.296, h - 0.102, cream, Fx.panel, 12, 0.164);
        k.post(u, 0.023, v, 0.447, 0.735, navy, Fx.tile, 12, 0.39);
        k.post(u, 0.766, v, 0.393, 0.106, sun, Fx.bronze, 12, 0.373);
        for (const j of [-1, 1]) {
          const a = Math.max(0.206 - base(v), Math.min(base(v) - 0.206, u + j * 2.136));
          k.rod([u, h - 3.097, v], [a, level(a, v) - 0.159, v], 0.127, marine, Fx.paint, 6);
          k.post(u, 2.163, v + j * 0.267, 0.167, 1.233, ice, Fx.lamp, 8);
          k.post(u, 3.31, v + j * 0.267, 0.212, 0.151, marine, Fx.bronze, 8, 0.141);
        }
      });
      g.solid(u, v, 0.734, 0.734, h);
      g.lamp(u, v, 11.571, side === 1 ? 0x87eeff : 0xffbc88, 0.476);
    }
    for (const v of [-24, -16, -8, 16, 24]) {
      const face = (-side * PI) / 2;
      g.seat(u, v, face);
      if ((side + v / 4) % 3) g.sitter(u, v, face);
      if (v !== -8) g.planter(u + side * 0.988, v, 1.036, 5.619, cream, true);
    }
  }
}
function tile(g: Grounds) {
  g.draw((k) => {
    k.flat(0, 0.082, 0, 18.624, 57.409, 0x558fa3, Fx.tile);
    k.flat(0, 0.09, 0, 12.873, 57.391, 0x74b4bb, Fx.tile);
    for (const d of [-1, 1]) {
      for (let j = 0; j < 3; j++) {
        for (let i = -28; i < 28; i++) {
          const at = (v: number, h: number): V => [
            d * (4.825 + 0.514 * j + 0.814 * sin(0.317 * v + j * 0.59) + h),
            0.155,
            v,
          ];
          const a = at(i, -0.081),
            b = at(i + 1, -0.081),
            c = at(i + 1, 0.081),
            e = at(i, 0.081);
          if (d > 0) k.quad(a, b, c, e, j === 1 ? sun : cream, Fx.marking);
          else k.quad(e, c, b, a, j === 1 ? sun : cream, Fx.marking);
        }
      }
    }
    for (let i = 0; i < 7; i++) {
      const v = 8 * (i - 3);
      k.post(0, 0.145, v, 1.76, 0.017, cream, Fx.tile, 24);
      k.post(0, 0.162, v, 1.654, 0.008, i % 2 ? marine : navy, Fx.tile, 24);
      for (const d of [-1, 1]) k.flat(0, 0.178, v + 0.543 * d, 0.538, 0.391, 0x94cce0, Fx.marking);
      k.oval(0, 0.178, v - 0.244, 1.299, 0.032, 1.633, i % 2 ? cream : sun, Fx.paint, 14, 6);
      k.tri([0, 0.198, v + 0.148], [-0.693, 0.198, v + 1.136], [0.696, 0.198, v + 1.136], i % 2 ? cream : sun);
      for (const d of [-1, 1]) k.post(d * 0.241, 0.197, v - 0.631, 0.074, 0.009, navy, Fx.paint, 7);
    }
  });
}
function fish(k: Kit, c: number, size: number) {
  const a = (u: number, v: number, w: number): V => [u * size, v * size, w * size];
  const fin = (p: V, q: V, r: V, color: number) => {
    k.tri(p, q, r, color, Fx.paint);
    k.tri(r, q, p, tone(color, 0.889), Fx.paint);
  };
  const blade = tone(c, 0.726);
  k.oval(0, 0, 0, 2.273 * size, 0.981 * size, 0.574 * size, c, Fx.paint, 12, 7);
  k.oval(...a(0.312, -0.065, 0), 0.134 * size, 0.942 * size, 0.589 * size, cream, Fx.lamp, 8, 6);
  k.oval(...a(-0.247, 0.014, 0), 0.204 * size, 0.996 * size, 0.579 * size, cream, Fx.lamp, 8, 6);
  fin(a(-0.173, 0.378, 0), a(-0.821, 0.984, 0), a(0.376, 0.367, 0), blade);
  fin(a(-0.873, 0, 0), a(-1.74, 0.721, 0), a(-1.414, -0.012, 0), blade);
  fin(a(-0.873, 0, 0), a(-1.414, -0.012, 0), a(-1.74, -0.703, 0), c);
  for (const d of [-1, 1]) {
    k.oval(...a(0.704, 0.113, d * 0.215), 0.236 * size, 0.234 * size, 0.057 * size, cream, Fx.lamp, 7, 5);
    k.oval(...a(0.724, 0.124, d * 0.237), 0.138 * size, 0.135 * size, 0.069 * size, navy, Fx.paint, 6, 5);
    fin(a(0.228, 0.117, d * 0.279), a(-0.548, -0.261, d * 0.591), a(0.127, -0.153, d * 0.268), blade);
  }
}

function mobile(s: Scenery, v: number, key: number) {
  const h = level(0, v) - 0.192;
  const k = new Kit();
  const colors = [coral, turquoise, 0x58bbf3, sun, 0xe94a83];
  k.post(0, -1.026, 0, 0.036, 1.042, navy, Fx.chrome, 5);
  k.oval(0, -0.942, 0, 0.324, 0.322, 0.325, sun, Fx.bronze, 8, 5);
  for (let i = 0; i < 5; i++) {
    const side = (i * TAU) / 5;
    const r = i % 2 ? 1.937 : 2.573;
    const drop = 2.05 + ((i + key * 2) % 5) * 0.382;
    k.local(0, 0, 0, side, () => {
      k.rod([0, -0.973, 0], [0, -1.251, r], 0.036, sun, Fx.bronze, 5);
      k.post(0, -drop, r, 0.018, drop - 1.251, navy, Fx.paint, 4);
      k.oval(0, -1.23, r, 0.173, 0.184, 0.171, cream, Fx.lamp, 7, 4);
      k.local(0, -drop, r, key % 2 ? PI : 0, () =>
        fish(k, colors[(i + key) % 5], 0.559 + 0.157 * cos(2.37 * (key + i))),
      );
    });
  }
  const mesh = k.mesh(s.view.material);
  mesh.position.set(x, h, z + v);
  s.view.scene.add(mesh);
  return mesh;
}
export function shoalPavilion(s: Scenery) {
  const g = new Grounds(s, x, z);
  tile(g);
  pavilion(g);
  g.finish(616);
  const mobiles = Array.from({ length: 7 }, (_, i) => mobile(s, 8 * (i - 3), i));
  return (time: number, p: Point) => {
    const visible = Math.abs(p.x - x) < 285 && Math.abs(p.z - z) < 306;
    for (const [j, mesh] of mobiles.entries()) {
      mesh.visible = visible;
      if (!visible) continue;
      const t = time * (0.113 + 0.017 * j);
      mesh.rotation.y = (j % 2 ? -1 : 1) * (j + 1.5 * t + 0.278 * sin(0.861 * t));
      mesh.rotation.x = 0.037 * sin(time * 0.912 + j);
      mesh.rotation.z = 0.041 * cos(time * 0.633 + j);
    }
  };
}
