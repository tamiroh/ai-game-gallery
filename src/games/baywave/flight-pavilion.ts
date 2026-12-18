import { Grounds } from "./grounds";
import { Fx, type Kit, type V } from "./kit";
import { valise } from "./apron";
import { medallion } from "./air-lounge";
import { terminalSeat, tickets } from "./air-waiting";
import { raisedLetters } from "./raised-letters";
import { person } from "./citizens";
import { cream, iron, type Scenery } from "./scenery";

const sea = 0x116476,
  navy = 0x1f385c,
  sun = 0xffb63f,
  red = 0xe55130;
const warm = 0xffda97;
const pi = Math.PI;
function fin(k: Kit, h: number) {
  k.box(0, h * 0.5, 0, 0.319, h, 0.524, sea, Fx.lacquer);
  k.box(0, 0.579, 0, 0.482, 1.09, 0.739, navy, Fx.panel);
  k.box(0, 1.113, 0, 0.516, 0.104, 0.771, sun, Fx.chrome);
  k.box(0, h - 0.449, 0, 0.445, 0.907, 6.338, cream);
  for (const d of [-1, 1]) {
    k.rod([0, h - 1.907, 0], [0, h - 0.237, 3.873 * d], 0.119, red, Fx.paint, 8, 0.088);
    k.rod([0, h - 1.099, 1.771 * d], [0, h - 0.261, 1.771 * d], 0.06, sea);
  }
}
function wing(k: Kit, side: number, c: number) {
  const cut = (u: number, h: number, d: number): V => [u, h + 4.927 + 0.045 * d * d, d];
  const mat = (a: number, b: number, p: number, q: number, y: number, depth: number, c: number) => {
    k.quad(cut(a, y, p), cut(a, y, q), cut(b, y, q), cut(b, y, p), c, Fx.lacquer);
    k.quad(cut(a, y - depth, p), cut(b, y - depth, p), cut(b, y - depth, q), cut(a, y - depth, q), cream, Fx.white);
    k.quad(cut(a, y, p), cut(a, y - depth, p), cut(a, y - depth, q), cut(a, y, q), c);
    k.quad(cut(b, y, q), cut(b, y - depth, q), cut(b, y - depth, p), cut(b, y, p), c);
  };
  for (let i = -4; i < 4; i++) {
    const a = (4.911 * i) / 4,
      b = (4.911 * (i + 1)) / 4;
    mat(-8.37, 8.37, a, b, 0, 0.288, c);
    for (const d of [-1, 1]) {
      k.rod(cut(d * 8.369, 0, a), cut(d * 8.369, 0, b), 0.179, red, Fx.lacquer, 8, 0.179);
      k.rod(cut(d * 8.377, -0.297, a), cut(d * 8.377, -0.297, b), 0.09, warm, Fx.lamp, 8, 0.09);
    }
  }
  for (const d of [-1, 1]) {
    k.box(0, 5.866, 4.901 * d, 16.782, 0.417, 0.257, navy);
    k.box(0, 5.774, 4.948 * d, 16.615, 0.111, 0.195, sun, Fx.lamp);
    k.box(0, 4.764, 2.151 * d, 16.014, 0.228, 0.321, navy);
    k.box(0, 4.634, 2.151 * d, 15.928, 0.071, 0.121, cream, Fx.lamp);
    k.local(0, 4.907, 4.076 * d, d > 0 ? 0 : pi, () => {
      k.box(0, 0, 0, 8.429, 1.86, 0.325, red);
      k.box(0, 0, 0.134, 8.23, 1.674, 0.187, navy);
      k.local(0, 0, -0.182, pi, () => {
        k.box(0, 0, 0, 8.23, 1.674, 0.067, navy);
        k.front(0, 0.043, 0.052, 5.441, 1.367, cream, Fx.directory + 12);
        for (const a of [-1, 1])
          for (let j = -1; j <= 1; j++) k.box(a * 3.32, j * 0.264, 0.071, 0.919, 0.082, 0.027, sun, Fx.lamp);
      });
      for (const sign of [-1, 1]) {
        k.box(sign * 3.782, 0.001, 0.23, 0.124, 1.422, 0.077, sun, Fx.lamp);
        k.rod([sign * 3.539, 0.611, 0], [sign * 3.539, 1.035, 0], 0.051, navy, Fx.chrome);
      }
      raisedLetters(k, side === d ? "STADIUM" : "SEABIRD", 0, 0.016, 0.297, 0.934, cream, 1.021, Fx.lamp);
    });
  }
  k.box(0, 5.78, 0, 2.334, 1.806, 2.197, navy, Fx.panel);
  for (const d of [-1, 1]) k.local(0, 6.898, d * 1.11, d > 0 ? 0 : pi, () => medallion(k, 1.158));
  k.post(0, 6.211, 0, 0.083, 2.733, iron, Fx.chrome);
  k.oval(0, 8.98, 0, 0.311, 0.351, 0.307, red, Fx.neon);
}
export function stadiumDesk(s: Scenery, x: number, z: number) {
  const g = new Grounds(s, x, z);
  g.draw((k) =>
    k.local(0, 0, 0, pi * 0.5, () => {
      k.flat(0, 0.026, 0, 16.919, 9.654, navy, Fx.tile);
      k.flat(0, 0.031, 0, 16.38, 9.114, 0xdaa377, Fx.tile);
      k.flat(0.394, 0.043, 0, 3.734, 9.674, 0x227776, Fx.cobble);
      wing(k, 1, sea);
      for (const d of [-1, 1]) {
        k.flat(0.394 + 1.819 * d, 0.058, 0, 0.131, 9.649, cream, Fx.marking);
        k.local(d * 7.524, 0, 0, 0, () => fin(k, 4.739));
        k.box(d * 4.974, 0.619, -3.496, 5.049, 1.185, 0.419, navy);
        k.box(d * 4.974, 1.273, -3.496, 5.193, 0.137, 0.486, cream);
        g.solid(0, -d * 7.524, 0.77, 0.493, 4.926);
        g.solid(-3.496, -d * 4.974, 0.479, 5.137, 1.334);
        g.lamp(1.843, d * 4.154, 10.323, warm, 0.452);
      }
      k.local(-4.497, 0, -0.451, 0, () => tickets(k, "STADIUM"));
    }),
  );
  g.solid(-0.451, 4.497, 1.338, 4.329, 1.42);
  g.solid(-1.819, 4.899, 0.534, 0.542, 1.743);
  g.detail(
    -1.819,
    4.899,
    111,
    (k) => k.local(0, 0.043, 0, 0, () => person(k, 8152, "stand", false, "agent")),
    -pi * 0.5,
  );
  for (let i = 0; i < 4; i++) {
    const u = -3.018 - i * 1.152;
    g.draw((k) => {
      k.box(-1.483, 0.373, u, 0.522, 0.648, 0.258, iron, Fx.chrome);
      k.box(-1.481, 0.398, u, 0.291, 0.127, 1.144, navy);
    });
    g.detail(-1.481, u, 113, (k) => terminalSeat(k, 2 + i), pi * 0.5);
    g.solid(-1.481, u, 1.017, 1.113, 1.376);
    if (i % 3 === 0) g.sitter(-1.481, u, pi * 0.5, 0.736);
  }
  g.detail(1.235, -5.148, 107, (k) => {
    for (let i = 0; i < 3; i++)
      valise(k, i === 2 ? 0.167 : 0.347 * (2 * i - 1), 0.044 + 0.305 * Math.floor(i / 2), 0, i + 2);
  });
  g.solid(1.235, -5.148, 1.327, 0.617, 0.761);
  g.guest(1.294, 3.866, 1.391, 0.045);
  g.guest(3.192, -6.741, -1.48, 0.045);
  g.finish(494);
}
