import { Fx, type Kit, type V } from "./kit";
import type { Grounds } from "./grounds";
import { comet } from "./coast-walk";
import { walkway } from "./landscape";

const { PI, sin, cos } = Math;
const { x, z, rx, rz, bend } = comet;
export const short = rx - bend,
  long = rz - bend;
export const paint = {
  blue: 0x1d4085,
  navy: 0x183050,
  ink: 0x152339,
  azure: 0x3281c2,
  haze: 0x6cadce,
  sky: 0x389baf,
  cream: 0xffedc6,
  milk: 0xffffeb,
  red: 0xc03929,
  vermilion: 0xef4c26,
  brass: 0xd79037,
  gold: 0xffba43,
  silver: 0xc1c9d2,
};
const { navy, sky, cream, brass } = paint;
const steps = 12;
export function corner(k: Kit, dx: number, dz: number, draw: () => void) {
  k.local(dx * short, 0, dz * long, dx === dz ? (dx === 1 ? 0 : PI) : dx > 0 ? PI / 2 : -PI / 2, draw);
}
export function edge(i: number, h: number, delta = 0): V {
  const a = (PI * 0.5 * i) / steps;
  return [(bend + delta) * cos(a), h, (bend + delta) * sin(a)];
}
export function wrap(k: Kit, h: number, offset: number, tall: number, w: number, c: number, fx: Fx) {
  const y = h + tall / 2;
  for (const d of [-1, 1]) {
    k.box(0, y, d * (rz + offset), 2 * short, tall, w, c, fx);
    k.box(d * (rx + offset), y, 0, w, tall, 2 * long, c, fx);
    for (const b of [-1, 1]) {
      corner(k, d, b, () => {
        for (let i = 0; i < steps; i++) {
          const j = i + 1;
          const p = (n: number, v: number, f: number) => edge(n, h + tall * v, offset + f * w * 0.5);
          k.quad(p(i, 0, 1), p(i, 1, 1), p(j, 1, 1), p(j, 0, 1), c, fx);
          k.quad(p(i, 0, -1), p(j, 0, -1), p(j, 1, -1), p(i, 1, -1), c, fx);
          k.quad(p(i, 1, -1), p(j, 1, -1), p(j, 1, 1), p(i, 1, 1), c, fx);
          k.quad(p(i, 0, 1), p(j, 0, 1), p(j, 0, -1), p(i, 0, -1), c, fx);
        }
      });
    }
  }
}
export function slab(k: Kit, h: number, rim: number, c: number, material: Fx, opening = 0) {
  if (!opening) k.flat(0, h, 0, 2 * (rx + rim), 2 * long, c, material);
  else for (const d of [-1, 1]) k.flat(d * (rx + rim + opening) * 0.5, h, 0, rx + rim - opening, 2 * long, c, material);
  for (const d of [-1, 1]) {
    k.flat(0, h, d * (long + (bend + rim) * 0.5), 2 * short, bend + rim, c, material);
    for (const f of [-1, 1]) {
      corner(k, d, f, () => {
        for (let i = 0; i < steps; i++) k.tri([0, h, 0], edge(i + 1, h, rim), edge(i, h, rim), c, material);
      });
    }
  }
}
function access(g: Grounds) {
  const s = g.s;
  const link = (points: number[][], w: number, y: number, c: number) => walkway(s, points, w, Fx.stone, c, y);
  link(
    [
      [3425.888, 51.741],
      [3426.094, 56.931],
      [3428.687, 65.254],
      [x, 71.648],
    ],
    5.392,
    0.059,
    sky,
  );
  link(
    [
      [3404.634, z],
      [x - 18, z],
      [x - 16.012, z],
    ],
    6.595,
    0.053,
    0x99abaf,
  );
  link(
    [
      [x + 16.089, z],
      [3451.941, z],
      [3464.354, z],
    ],
    6.588,
    0.055,
    0x99abaf,
  );
  link(
    [
      [x, 131.034],
      [3429.215, 137.934],
      [3432.127, 144.224],
      [3443.926, 150.133],
      [3447.783, 158.586],
      [3447.197, 163.495],
    ],
    5.251,
    0.057,
    sky,
  );
  link(
    [
      [3413.611, 148.725],
      [3419.83, 148.279],
      [3433.477, 145.844],
    ],
    3.679,
    0.049,
    0xdb9954,
  );
  for (const dz of [-1, 1]) {
    s.city.promenade(x, z + rz * dz, x, z, 4.372, 1.231);
    s.city.promenade(x + rx * dz, z, x, z, 5.337, 1.231);
  }
  g.draw((k) => {
    const street = (h: number, d: number): V => [3396.904 + d + h * 0.447 - 0.002 * h * h, 0.029, z + h];
    s.kit.local(-x, 0, -z, 0, () => {
      for (let i = -5; i < 5; i++)
        k.quad(street(i + 1, 5.125), street(i + 1, 10), street(i, 10), street(i, 5.125), 0x99abaf, Fx.tile);
    });
  });
}
function racingLine(k: Kit) {
  k.flat(0, 0.047, 0, 7.641, 58.761, navy, Fx.marble);
  k.flat(0, 0.05, 0, 7.028, 58.748, 0xb27448, Fx.stone);
  k.flat(0, 0.053, 0, 2 * rx - 0.029, 8.564, navy, Fx.marble);
  k.flat(0, 0.056, 0, 2 * rx - 0.052, 7.235, 0xb27448, Fx.stone);
  for (const d of [-1, 1]) {
    for (const offset of [3.691, 3.437]) {
      k.flat(offset * d, 0.061, 0, 0.062, 58.743, brass, Fx.chrome);
      k.flat(0, 0.062, d * offset, 2 * rx - 0.05, 0.062, brass, Fx.chrome);
    }
    for (let i = 0; i < 19; i++) {
      const u = 4.772 + i * 1.228;
      for (const b of [-1, 1])
        k.local(d * 3.085, 0.058, b * u, PI * 0.25, () =>
          k.flat(0, 0, 0, 0.364, 0.364, i % 2 ? navy : cream, Fx.porcelain),
        );
    }
    for (let j = 0; j < 2; j++)
      for (let i = -6; i <= 6; i++) {
        k.flat(i * 0.487, 0.063, (rz - 1.425 + j * 0.486) * d, 0.488, 0.483, (i + j) % 2 ? navy : cream, Fx.porcelain);
        k.flat((rx - 1.421 + j * 0.486) * d, 0.065, i * 0.487, 0.483, 0.488, (i + j) % 2 ? navy : cream, Fx.porcelain);
      }
  }
}
export function pavement(g: Grounds) {
  g.draw((k) => {
    slab(k, 0.021, 2.61, 0xd1ad84, Fx.tile);
    slab(k, 0.036, -0.032, 0x71828c, Fx.stone);
    racingLine(k);
  });
  access(g);
}
