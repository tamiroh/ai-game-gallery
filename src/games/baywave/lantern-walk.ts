import { beacon } from "./beacon-path";
import { Fx, type Kit, type V } from "./kit";
import { TAU } from "./map";
import { cream, type Scenery } from "./scenery";
import { badge } from "./signs";

const { x, z, inner, rail, outer, turn, end, height } = beacon;
const { sin, cos, PI } = Math;
const brass = 0xe3a341,
  steel = 0x194859,
  red = 0xd14536,
  beam = 0xffcc72,
  white = 0xfff1cb;
const polar = (a: number, r: number, y: number): V => [sin(a) * r, y, cos(a) * r];
function segment(k: Kit, a: number, b: number, y: number, ri: number, ro: number, h: number, top: number, fx: Fx) {
  const l = polar(a, ri, y),
    m = polar(a, ro, y),
    n = polar(b, ro, y),
    o = polar(b, ri, y);
  const L = polar(a, ri, y - h),
    M = polar(a, ro, y - h),
    N = polar(b, ro, y - h),
    O = polar(b, ri, y - h);
  k.quad(m, n, o, l, top, fx);
  k.quad(L, O, N, M, steel);
  k.quad(M, N, n, m, cream);
  k.quad(O, L, l, o, steel);
  k.quad(L, M, m, l, steel);
  k.quad(N, O, o, n, steel);
}
function railing(k: Kit, a: number, b: number, r: number, y: number, v: number, lit: boolean) {
  const top = polar(a, r, y + 1.136);
  k.rod(polar(a, r, y - 0.07), top, 0.047, steel, Fx.paint, 6);
  for (const h of [0.397, 0.713, 1.136]) {
    k.rod(
      polar(a, r, y + h),
      polar(b, r, v + h),
      h === 1.136 ? 0.051 : 0.032,
      h === 1.136 ? brass : steel,
      Fx.paint,
      6,
      undefined,
      false,
    );
  }
  if (lit) {
    k.post(top[0], y + 1.127, top[2], 0.093, 0.251, beam, Fx.lamp);
    k.post(top[0], y + 1.383, top[2], 0.104, 0.044, steel);
  }
}
function spiral(k: Kit) {
  const n = 112;
  for (let i = 0; i < n; i++) {
    const a = (i * turn) / n,
      b = ((i + 1) * turn) / n,
      y = (height * (i + 1)) / n;
    segment(k, a, b, y, rail, outer, 0.236, i % 8 ? 0xc58a5a : 0xe0b072, Fx.deck);
    k.quad(
      polar(a, outer, y + 0.007),
      polar(a + 0.006, outer, y + 0.007),
      polar(a + 0.006, rail, y + 0.007),
      polar(a, rail, y + 0.007),
      i % 4 ? white : beam,
      i % 4 ? Fx.paint : Fx.lamp,
    );
    if (i % 4 === 0)
      for (const r of [rail, outer]) {
        const v = y - height / n;
        railing(k, a, a + (4 * turn) / n, r, v, v + (height * 4) / n, i % 16 === 0);
        k.rod(
          polar(a, r, v - 0.165),
          polar(a + (4 * turn) / n, r, v - 0.165 + (height * 4) / n),
          0.109,
          steel,
          Fx.paint,
          6,
          undefined,
          false,
        );
      }
    if (i % 8 === 4) {
      const yy = y - 0.461;
      const rr = 5.68 - yy * 0.127;
      const brace = polar(a, outer - 0.225, yy);
      k.rod(polar(a, rr - 0.25, yy), brace, 0.16, steel, Fx.paint, 6);
      if (yy > 3.9) {
        k.rod(polar(a, rr + 0.012, yy - 2.11), brace, 0.139, steel, Fx.paint, 7);
        k.rod(polar(a, rr + 1.77, yy - 1.4), polar(a, rr + 1.76, yy), 0.062, brass, Fx.paint, 5);
      }
    }
  }
  const sections = 9;
  for (let i = 0; i < sections; i++) {
    const a = turn + (i * (end - turn)) / sections,
      b = a + (end - turn) / sections;
    segment(k, a, b, height, rail, outer, 0.486, 0xb87548, Fx.deck);
    railing(k, a, b, outer, height, height, i % 3 === 0);
  }
  railingAcross(k, end, rail, outer, height);
  for (let i = 0; i < 72; i++) {
    const a = (TAU * i) / 72,
      b = (TAU * (i + 1)) / 72;
    segment(k, a, b, height, inner - 0.48, rail, 0.486, 0xc28a5f, Fx.deck);
    if (i < 60 || i >= 70) railing(k, a, b, rail, height, height, i % 5 === 0);
    if (i % 3 === 1) {
      const r = a < turn || a > end ? rail : outer;
      k.rod(polar(a, r - 0.13, height - 0.39), polar(a, 3.35, height - 2.791), 0.129, steel, Fx.paint, 6);
    }
  }
  k.rod(polar(turn, rail, height - 0.127), polar(turn, rail, height + 1.151), 0.071, steel);
  for (const r of [rail, outer]) {
    k.post(0, 0, r, 0.147, 3.985, steel, Fx.paint, 9, 0.084);
    k.post(0, 3.69, r, 0.171, 0.453, beam, Fx.lamp);
    k.post(0, 4.157, r, 0.252, 0.156, brass, Fx.paint, 8, 0.061);
  }
  k.local(0, 3.456, (rail + outer) / 2, -PI / 2, () => {
    k.box(0, 0, 0, 3.638, 1.316, 0.207, brass);
    badge(k, 0, 0, 0.111, 3.52, 1.219, "beacon");
    k.local(0, 0, -0.12, PI, () => badge(k, 0, 0, 0, 3.52, 1.219, "beacon"));
  });
}
function railingAcross(k: Kit, a: number, r: number, u: number, y: number) {
  for (const d of [r, (r + u) / 2, u]) k.rod(polar(a, d, y), polar(a, d, y + 1.134), 0.062, steel);
  for (const h of [0.397, 0.713, 1.136]) k.rod(polar(a, r, y + h), polar(a, u, y + h), 0.05, h > 1 ? brass : steel);
}
function tower(k: Kit) {
  for (let j = 0; j < 6; j++) {
    const y = 4 * j,
      r = 5.72 - 0.51 * j;
    k.post(0, y, 0, r, 4, j % 2 ? white : red, Fx.limewash, 40, r - 0.51);
    k.post(0, y, 0, r + 0.086, 0.137, j % 2 ? red : white, Fx.paint, 40);
    for (let m = 0; m < 4; m++) {
      const a = (m * PI) / 2 + (((j % 2) + 0.5) * PI) / 4;
      k.local(0, 0, 0, a, () => {
        k.local(0, y + 2, r - 0.157, 0, () => {
          k.box(0, 0, 0, 1.079, 1.758, 0.319, j % 2 ? steel : white, Fx.paint, -0.127);
          k.box(0, 0, 0.058, 0.872, 1.537, 0.28, 0x244762, Fx.glass, -0.127);
          k.box(0, 0, 0.196, 0.065, 1.6, 0.041, brass, Fx.paint, -0.127);
          for (const v of [-0.256, 0.256]) k.box(0, v, 0.211 - v * 0.127, 0.927, 0.063, 0.073, white);
          k.box(0, -0.879, 0.212, 1.328, 0.138, 0.483, j % 2 ? red : steel);
        });
      });
    }
  }
  k.post(0, 0, 0, 5.853, 0.709, steel, Fx.brick, 40, 5.732);
  k.post(0, 0.697, 0, 5.806, 0.108, white, Fx.paint, 40);
  k.post(0, 24, 0, 4.13, 0.312, steel, Fx.paint, 40);
  k.post(0, 24.301, 0, 4.216, 0.116, beam, Fx.lamp, 40);
  k.post(0, 24.392, 0, 4.24, 0.191, brass, Fx.paint, 40);
  k.post(0, 24.57, 0, 2.43, 0.72, steel, Fx.paint, 32);
  k.post(0, 25.27, 0, 1.936, 2.873, 0xffd47c, Fx.lamp, 32);
  for (let j = 0; j < 14; j++) {
    const r = 1.964 + 0.214 * sin((j * PI) / 14);
    k.post(0, 25.41 + j * 0.184, 0, r, 0.088, j % 3 ? 0xffebb2 : 0xffa643, Fx.neon, 28, r - 0.072);
  }
  for (let j = 0; j < 20; j++) {
    const a = (j * TAU) / 20;
    k.rod(polar(a, 2.367, 25.219), polar(a, 2.367, 28.416), 0.092, steel, Fx.paint, 7);
    railing(k, a, a + TAU / 20, 4, 24.571, 24.571, j % 5 === 0);
    k.rod(polar(a, 3.347, 23.182), polar(a, 3.987, 24.095), 0.096, steel, Fx.paint, 6);
    k.rod(polar(a, 3.147, 28.626), polar(a, 0.417, 30.87), 0.067, brass, Fx.paint, 6);
  }
  k.post(0, 28.281, 0, 3.19, 0.321, steel, Fx.paint, 40);
  k.post(0, 28.579, 0, 3.274, 2.294, red, Fx.paint, 40, 0.469);
  k.post(0, 30.817, 0, 0.581, 0.247, brass);
  k.oval(0, 31.214, 0, 0.737, 0.827, 0.737, brass, Fx.chrome, 12, 8);
  k.post(0, 31.53, 0, 0.056, 2.204, steel);
  k.post(0, 33.72, 0, 0.158, 0.326, red, Fx.neon);
}
export function lanternWalk(s: Scenery) {
  const k = s.kit;
  k.local(x, 0, z, 0, () => {
    tower(k);
    spiral(k);
    for (let j = 0; j < 4; j++) {
      const a = j * 0.191;
      segment(k, a, a + 0.191, 0.118 + j * 0.757, rail, outer, 0.131 + j * 0.757, steel, Fx.brick);
    }
  });
  s.city.solid(x, z, 7.6, 7.6, 30.9);
  s.view.lamps.lamp(x, z, 18, 0xffb55e, 1.123);
  s.flush(673);
}
