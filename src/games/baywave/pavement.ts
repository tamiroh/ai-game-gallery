import { loadingBay } from "./workshops";
import { type Kit, Fx, type V } from "./kit";
import { dice, dist, height, type Point } from "./map";

const tactile = 0xf0b841,
  white = 0xf3eee1,
  cream = 0xe5dace;
export function pavement(k: Kit, a: Point, b: Point, width: number, major: boolean, core = false) {
  const length = dist(a, b);
  if (length < 39) return;
  const ux = (b.x - a.x) / length,
    uz = (b.z - a.z) / length;
  const half = width / 2;
  const r = dice(1298 + a.x * 199 + a.z * 238 + b.z * 732);
  const flat = core ? 0.03 : 0.043;
  const point = (u: number, v: number, above: number): V => {
    const x = a.x + ux * u + uz * v,
      z = a.z + uz * u - ux * v;
    return [x, height(x, z) + above, z];
  };
  const paint = (u: number, v: number, w: number, d: number, h: number, c: number, fx = Fx.marking, repeat = 1) => {
    const parts = Math.ceil(d / 3.66);
    for (let j = 0; j < parts; j++) {
      const start = u - d / 2 + (d * j) / parts,
        end = start + d / parts;
      k.quad(
        point(end, v - w / 2, h),
        point(end, v + w / 2, h),
        point(start, v + w / 2, h),
        point(start, v - w / 2, h),
        c,
        fx,
        1,
        repeat / parts,
        0,
        (repeat * j) / parts,
      );
    }
  };
  for (const sign of [-1, 1]) {
    const edge = core ? 1.16 : 1.34;
    const corner = core ? 10.126 : dist(sign > 0 ? a : b, { x: -152, z: -584 }) < 1 ? 17.42 : 9.231;
    const span = length - 2 * corner;
    if (span > 2) {
      const segments = Math.ceil(span / 1.392);
      const lift = (q: number) => {
        if (core) {
          const [x, , z] = point(q, sign * half, 0);
          if (loadingBay(x, z)) return 0.033;
        }
        return 0.051 + 0.11 * Math.max(0, Math.min((q - corner) / 2.66, (length - q - corner) / 2.66, 1));
      };
      const color = core ? 0xcbbeb2 : 0xb3ada9;
      const lip = half + (core ? 0.019 : 0.031);
      for (let i = 0; i < segments; i++) {
        const a = corner + (i * span) / segments + 0.009,
          b = corner + ((i + 1) * span) / segments - 0.009;
        const lo = sign === 1 ? a : b,
          hi = sign === 1 ? b : a;
        const edge = (d: number, h: number, base = false): [V, V] => [
          point(lo, sign * (lip + d), h + (base ? 0 : lift(lo))),
          point(hi, sign * (lip + d), h + (base ? 0 : lift(hi))),
        ];
        const section = (p: [V, V], q: [V, V], c: number) => k.quad(p[0], p[1], q[1], q[0], c, Fx.curb);
        const A = edge(0, -0.029, true),
          B = edge(0, -0.027),
          C = edge(0.033, 0),
          D = edge(0.192, 0),
          E = edge(0.226, -0.034),
          F = edge(0.226, -0.032, true);
        section(A, B, 0x877e7e);
        section(B, C, cream);
        section(C, D, color);
        section(D, E, 0xa39c91);
        section(E, F, 0x756d66);
      }
      if (major) {
        for (let u = corner + 3.371; u < length - corner; u += 11.64) {
          const [x, y, z] = point(u, sign * 0.014, 0.062);
          if (sign > 0) {
            k.box(x, y, z, 0.102, 0.042, 0.126, 0xd6a454, Fx.chrome);
            k.box(x, y + 0.015, z, 0.078, 0.038, 0.097, 0xffad45, Fx.lamp);
          }
        }
      }
    }
    const gutter = half - (core ? 0.25 : 0.39);
    const n = Math.floor(length / 11);
    const m = length / 2;
    for (let j = 1; j < n; j++) paint((j * length) / n, sign * gutter, 0.389, 0.767, flat + 0.021, 0x696978, Fx.drain);
    const lane = sign * (half * 0.5);
    const u = m + sign * (m * (0.543 - r() * 0.3));
    paint(u, sign * (half - 1.34), 0.873, 0.873, flat + 0.018, 0x676b72, Fx.cover);
    if (length > 71 && r() > 0.397) {
      const d = 1.375 + r() * 5.593;
      paint(m + sign * r() * m * 0.36, lane, 0.948 + r() * 1.912, d, flat, 0x515261, Fx.repair);
    }
    const near = core ? 8.18 : 6.512;
    if (major || core) {
      const center = half + edge;
      if (major)
        paint(
          m,
          sign * center,
          0.314,
          length - 2 * near,
          0.026,
          tactile,
          Fx.guides,
          Math.round((length - 2 * near) / 0.326),
        );
      for (const pos of [near, length - near]) {
        if (!core && dist(point2d(pos), { x: -152, z: -584 }) < 16) continue;
        paint(pos, sign * (half + edge), 0.612, 2.162, flat + 0.026, tactile, Fx.dots, 7);
        if (!core) paint(pos, sign * (half + 0.566), 0.734, 1.279, flat + 0.021, tactile, Fx.dots, 4);
      }
    }
    if (core) continue;
    const entry = sign > 0 ? length - 17.43 : 17.43;
    if (major) {
      paint(entry, lane, 0.184, 2.872, flat + 0.008, white);
      const u = entry + sign * 1.082;
      if (sign > 0)
        k.tri(
          point(u, lane - 0.562, flat + 0.013),
          point(u + 1.316, lane, flat + 0.013),
          point(u, lane + 0.562, flat + 0.013),
          white,
          Fx.marking,
        );
      else
        k.tri(
          point(u, lane + 0.562, flat + 0.013),
          point(u - 1.316, lane, flat + 0.013),
          point(u, lane - 0.562, flat + 0.013),
          white,
          Fx.marking,
        );
    }
    if (!major && length > 73 && r() < 0.411) {
      for (const dir of [-1, 1])
        for (const side of [-1, 1]) {
          const p = entry - dir * 1.634;
          const q = entry;
          const x = lane + side * 0.721;
          const w = 0.168;
          const corners = [
            point(p, lane - w, flat + 0.012),
            point(q, x - w, flat + 0.012),
            point(q, x + w, flat + 0.012),
            point(p, lane + w, flat + 0.012),
          ];
          if (dir < 0) corners.reverse();
          k.quad(corners[0], corners[1], corners[2], corners[3], white, Fx.marking);
        }
    }
    if (major && length >= 83 && r() < 0.748) {
      const at = m + sign * (m - 34),
        yellow = 0xffab32;
      const bar = (x: number, z: number, w: number, d: number) =>
        paint(at - z * sign, lane - x * sign, w, d, flat + 0.007, yellow);
      for (const x of [0.091, 0.923]) bar(x, 0, 0.178, 2.56);
      for (const dir of [-1, 1]) bar(0.507, dir * 1.341, 0.844, 0.221);
      bar(-0.326, 0, 0.172, 2.92);
      bar(-0.988, -0.72, 0.178, 1.47);
      bar(-0.661, 0.052, 0.822, 0.229);
    }
  }
  function point2d(u: number) {
    return { x: a.x + ux * u, z: a.z + uz * u };
  }
}
