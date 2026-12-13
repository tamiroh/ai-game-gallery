import { Fx, Kit, tone, type V } from "./kit";

const beams = 0x583630;
export function lattice(k: Kit, x: number, y: number, z: number, w: number, h: number, lit: boolean, cedar = beams) {
  k.box(x, y, z, w + 0.116, h + 0.144, 0.138, cedar);
  k.front(x, y, z + 0.084, w, h, lit ? 0xf69d54 : 0x9d8266, lit ? Fx.lamp : Fx.glass);
  const n = Math.max(4, 2 * Math.round(w / 1.142));
  for (let i = 0; i <= n; i++) {
    const wide = i === 0 || i === n || i === n * 0.5;
    k.box(
      x + (i / n - 0.5) * w,
      y,
      z + 0.109,
      wide ? 0.086 : 0.032,
      h + 0.043,
      wide ? 0.091 : 0.052,
      wide ? cedar : tone(cedar, 1.41),
    );
  }
  for (let j = 0; j <= 4; j++)
    k.box(x, y + h * (j / 4 - 0.5), z + 0.106, w + 0.138, j === 0 || j === 4 ? 0.081 : 0.042, 0.072, cedar);
  k.box(x, y - h * 0.5 - 0.013, z + 0.117, w + 0.311, 0.098, 0.224, cedar);
}
export function canopy(k: Kit, w: number, d: number, y: number, h: number, roof = 0x384155) {
  const half = w * 0.5,
    depth = d * 0.5;
  const run = Math.max(0.031, half - depth * 0.836);
  const cap = tone(roof, 1.38);
  k.box(0, y - 0.244, 0, w - 0.359, 0.277, d - 0.264, beams);
  k.box(0, y - 0.057, 0, w + 0.142, 0.125, d + 0.164, 0xbf8247);
  const a = (u: number, t: number, side: number): V => [
    (half - (half - run) * t) * u,
    y + 0.043 + h * (0.529 * t + 0.471 * t * t) + 0.136 * (1 - t) * u * u,
    side * depth * (1 - t),
  ];
  const b = (u: number, t: number, side: number): V => [
    side * (half - (half - run) * t),
    y + 0.043 + h * (0.529 * t + 0.471 * t * t) + 0.136 * (1 - t) * u * u,
    depth * (1 - t) * u,
  ];
  for (const side of [-1, 1]) {
    for (let j = 0; j < 4; j++) {
      const t = j / 4,
        end = (j + 1) / 4;
      const u = a(1, t, side),
        v = a(1, end, side),
        p = a(-1, t, side),
        q = a(-1, end, side);
      k.rod(u, v, 0.154, cap, Fx.paint, 7, 0.147, false);
      k.rod(p, q, 0.154, cap, Fx.paint, 7, 0.147, false);
      for (let i = 0; i < 10; i++) {
        const l = side * (i / 5 - 1),
          r = l + side / 5;
        k.quad(a(l, t, side), a(r, t, side), a(r, end, side), a(l, end, side), roof, Fx.roof);
        if (j === 3) k.tri(b(r, t, side), b(l, t, side), b(l, 1, side), roof, Fx.roof);
        else k.quad(b(r, t, side), b(l, t, side), b(l, end, side), b(r, end, side), roof, Fx.roof);
        if (!j) {
          k.rod(a(l, 0, side), a(r, 0, side), 0.111, cap, Fx.paint, 6, 0.11, false);
          k.rod(b(l, 0, side), b(r, 0, side), 0.111, cap, Fx.paint, 6, 0.11, false);
        }
      }
    }
    for (let i = -1; i <= 1; i += 2) {
      k.box(i * half, y + 0.226, side * depth, 0.174, 0.216, 0.527, cap, Fx.paint, i * side * 0.054);
      k.box(i * (half - 0.221), y - 0.149, side * (depth - 0.326), 0.323, 0.237, 0.529, 0xa25d3b);
    }
    for (let i = 1; i < w; i++) k.box(i - half, y - 0.331, side * (depth - 0.781), 0.138, 0.161, 1.556, 0x704333);
    k.box(0, y - 0.484, side * (depth - 1.133), w - 1.517, 0.238, 0.235, beams);
  }
  k.box(0, y + h + 0.049, 0, run * 2 + 0.664, 0.22, 0.331, roof);
  k.rod([-run - 0.486, y + h + 0.184, 0], [run + 0.486, y + h + 0.184, 0], 0.156, cap, Fx.paint, 9);
}
