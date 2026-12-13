import { Fx, type Kit, tone, type V } from "./kit";

export function arch(
  k: Kit,
  r: number,
  y: number,
  d: number,
  t: number,
  trim: number,
  wall: number,
  fx = Fx.brick,
  n = 14,
) {
  for (const s of [-1, 1]) {
    const v = d * 0.5 * s;
    for (let j = 0; j < n; j++) {
      const a = (Math.PI * (s > 0 ? j : n - j)) / n,
        b = a + (Math.PI * s) / n;
      const p = (a: number, u: number, h: number): V => [Math.cos(a) * u, y + Math.sin(a) * u, v + h * s];
      const top = (q: V): V => [q[0], y + r + t + 0.261, v];
      const w = r + t;
      const u = p(a, w, 0),
        q = p(b, w, 0);
      k.quad(q, u, top(u), top(q), wall, fx);
      const face = (a: number, h: number) => p(a, h, 0.122);
      const a0 = face(a, r),
        a1 = face(a, w),
        b0 = face(b, r),
        b1 = face(b, w);
      k.quad(a0, a1, b1, b0, j % 2 === 1 ? trim : tone(trim, 0.889), Fx.stone);
      k.quad(a1, u, q, b1, tone(trim, 0.792), Fx.stone);
      k.quad(p(a, r, -d * 0.5), a0, b0, p(b, r, -d * 0.5), tone(trim, 0.735), Fx.stone);
      if (n >= 12) k.rod(a0, a1, t * 0.049, 0x725857, Fx.paint, 4, t * 0.049, false);
    }
    k.box(0, y + r + t * 0.677, v + 0.117 * s, t * 0.913, t * 1.672, 0.362, tone(trim, 1.09), Fx.stone);
    k.box((r + t * 0.5) * s, y * 0.5, 0, t, y, d + 0.248, trim, Fx.stone);
    k.box((r + t * 0.5) * s, y, 0, t * 1.246, t * 0.477, d + 0.413, tone(trim, 1.063));
    k.box((r + t * 0.5) * s, 0.097 + t * 0.4, 0, t * 1.206, t + 0.19, d + 0.36, tone(trim, 0.815), Fx.stone);
  }
}
export function fanlight(
  k: Kit,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  wall: number,
  trim: number,
  glass: number,
  lit: boolean,
) {
  const r = w * 0.5;
  const y0 = h - r;
  const amber = lit ? 0xffae59 : glass;
  k.local(x, y, z, 0, () => {
    k.front(0, y0 * 0.5, 0.019, w + 0.041, y0 + 0.063, amber, lit ? Fx.lamp : Fx.glass);
    for (let i = 0; i < 14; i++) {
      const p = (i: number, b: number, u: number): V => [
        b * Math.cos((i * Math.PI) / 14),
        y0 + b * Math.sin((i * Math.PI) / 14),
        u,
      ];
      k.tri([0, y0, 0.016], p(i, r, 0.016), p(i + 1, r, 0.016), amber, lit ? Fx.lamp : Fx.glass);
      k.quad(p(i, r, 0.118), p(i, r + 0.19, 0.118), p(i + 1, r + 0.19, 0.118), p(i + 1, r, 0.118), trim, Fx.stone);
      if (i % 2 === 0) k.rod([0, y0, 0.083], p(i, r, 0.083), 0.04, wall, Fx.panel, 4, 0.04, false);
    }
    for (const s of [-1, 1]) {
      k.box(s * (r + 0.087), y0 * 0.5, 0.081, 0.171, y0, 0.235, trim, Fx.stone);
      k.box(s * w * 0.174, y0 * 0.5, 0.101, 0.068, y0, 0.113, wall, Fx.panel);
    }
    k.box(0, y0, 0.117, w + 0.438, 0.144, 0.214, trim);
    k.box(0, y0 * 0.5, 0.08, w, 0.067, 0.124, wall, Fx.panel);
    k.box(0, 0.017, 0.07, w + 0.541, 0.243, 0.44, trim, Fx.stone);
  });
}
