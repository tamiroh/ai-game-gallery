import type { Grounds } from "./grounds";
import { type Park, bedAngle, bedRadius, blooms } from "./garden-plan";
import { type Kit, type V, Fx, tone } from "./kit";
import { dice, TAU } from "./map";
const { sin, cos, PI } = Math;

export function daisy(k: Kit, c: number, h: number, size: number, disc: number, cupped: boolean) {
  k.rod([0, 0.088, 0], [0.052, h, 0], 0.021, 0x368141, Fx.daisy, 4, 0.015, false);
  const tilt = cupped ? 0.896 : 0.207;
  const n = cupped ? 5 : 8;
  for (let j = 0; j < n; j++) {
    const a = (j * TAU) / n;
    const p = (w: number, r: number, v: number): V => [
      0.052 + size * (cos(a) * w + r * sin(a)),
      h + size * v,
      size * (cos(a) * r - sin(a) * w),
    ];
    const l = p(-0.316, 0.771, tilt),
      r = p(0.316, 0.771, tilt);
    const o = p(0, 0.059, 0),
      m = p(0, 0.993, tilt + 0.11);
    const shade = j % 2 ? c : tone(c, 0.947);
    k.tri(o, l, r, shade, Fx.daisy);
    k.tri(r, l, o, shade, Fx.daisy);
    k.tri(m, r, l, c, Fx.daisy);
    k.tri(l, r, m, c, Fx.daisy);
  }
  k.oval(0.052, h + 0.012, 0, 0.609 * size, 0.497 * size, 0.611 * size, disc, Fx.daisy, 7, 4);
}

function bed(k: Kit, q: Park, i: number) {
  const rim = (f: number, d: number): V => {
    const a = bedAngle + f * (PI / 2 - 2 * bedAngle);
    const r = bedRadius + q.wave * 3.02 * cos((f * 6.283 * q.sectors) / 2);
    const delta = 0.983 * Math.sqrt(Math.max(0, sin(f * PI))) * (0.876 + 0.114 * cos(7 * PI * f));
    return [(r + d * delta) * sin(a), 0.036, (r + d * delta) * cos(a)];
  };
  for (let j = 0; j < 40; j++) {
    const a = j / 40,
      b = (j + 1) / 40;
    k.quad(rim(a, -1), rim(a, 1), rim(b, 1), rim(b, -1), 0x675b34, Fx.grass);
    const [x, , z] = rim((j + 0.5) / 40, 0);
    k.oval(x, 0.132, z, 0.813, 0.437 + 0.051 * sin(j * 1.23), 0.909, j % 3 ? 0x578b3d : 0x587f3e, Fx.leaf, 7, 4);
  }
  const r = dice(q.x * 64 + i * 2437 + q.sectors);
  const petals = blooms[q.name];
  const sun = q.name === "Sun",
    tulips = q.name === "Castle" || q.name === "Swing" || q.name === "Moon";
  for (let j = 0; j < 98; j++) {
    const f = (j + r()) / 98;
    const side = ((j % 3) - 1) * 0.707 + r() * 0.253 - 0.127;
    const [x, , z] = rim(f, side);
    const a = TAU * r();
    const c = petals[(i + (j % 3 ? Math.floor(f * 4) : Math.floor(r() * 4))) % 4];
    const h = (sun ? 0.665 : 0.512) + 0.193 * r() - 0.136 * side;
    const size = (sun ? 0.173 : 0.12) + r() * 0.065;
    k.local(x, 0, z, a, () => {
      const u = 0.257 + 0.294 * r();
      const tint = j % 3 ? 0x6ea542 : 0x418548;
      for (const d of [-1, 1]) {
        const o: V = [0, 0.034, 0],
          l: V = [-0.133, 0.224, d * 0.172],
          v: V = [0.156, 0.219, d * 0.143],
          w: V = [0.011, u, d * 0.238];
        k.quad(o, l, w, v, tint, Fx.leaf);
        k.quad(v, w, l, o, tint, Fx.leaf);
      }
      daisy(k, c, h, size, sun ? 0x883d25 : 0xffbc2f, tulips);
    });
  }
}
export function fountainBorders(g: Grounds, q: Park) {
  for (let j = 0; j < 4; j++) {
    const a = (j * PI) / 2;
    const u = sin(a + PI / 4) * bedRadius,
      v = cos(a + PI / 4) * bedRadius;
    g.detail(u, v, 91, (k) => k.local(-u, 0, -v, a, () => bed(k, q, j)));
    for (const end of [bedAngle + 0.034, PI / 2 - bedAngle - 0.034]) {
      const x = bedRadius * sin(a + end),
        z = bedRadius * cos(a + end);
      const c = q.palette[3 + (j % 2)];
      g.draw((k) => {
        k.post(x, 0.013, z, 0.123, 0.694, q.palette[0], Fx.lacquer, 8, 0.068);
        k.post(x, 0.457, z, 0.093, 0.096, 0xe9b253, Fx.chrome, 8);
        k.oval(x, 0.744, z, 0.29, 0.414, 0.289, c, Fx.lamp, 10, 6);
        k.post(x, 0.912, z, 0.132, 0.087, q.palette[0], Fx.lacquer, 8, 0.031);
      });
      g.solid(x, z, 0.241, 0.241, 0.926);
      g.lamp(x, z, 4.526, c, 0.419);
    }
  }
}
