import { Grounds } from "./grounds";
import { Fx, type Kit, type V } from "./kit";
import { signalHouse, signalSlope } from "./map";
import { raisedLetters } from "./raised-letters";
import { lifesaver, compass } from "./beacon-quay";
import { telescope } from "./plane-spotting";
import { flyer } from "./architecture";
const { height, back, lip, foot, inner, outer } = signalHouse;
const { PI } = Math;
const base = 0xa74636,
  beam = 0x183755,
  gold = 0xf7ad42,
  cream = 0xffefc6,
  aqua = 0x216e74;
function parapet(k: Kit, start: V, end: V, count: number, c: number, batten = false) {
  const p = (t: number, h = 0): V => [
    start[0] + t * (end[0] - start[0]),
    start[1] + t * (end[1] - start[1]) + h,
    start[2] + t * (end[2] - start[2]),
  ];
  for (let i = 0; i <= count; i++) {
    const a = i / count;
    k.rod(p(a, -0.083), p(a, 1.141), 0.048, c, Fx.panel, 6);
    if (!(i % 4)) k.rod(p(a), p(a, 0.278), 0.089, beam, Fx.panel, 7, 0.067);
    if (batten && i < count) {
      for (const j of [1, 2, 3]) {
        const b = (i + 0.25 * j) / count;
        k.rod(p(b, 0.214), p(b, 1.072), 0.022, c, Fx.panel, 5);
      }
    }
  }
  k.rod(p(0, 1.159), p(1, 1.159), 0.073, gold, Fx.chrome, 8);
  for (const h of [0.228, 0.667, 1.03]) k.rod(p(0, h), p(1, h), 0.027, c, Fx.panel, 6);
}
function gradient(k: Kit, d: number) {
  const mid = d * (outer + inner) * 0.5;
  const span = outer - inner;
  const point = (u: number, t: number, dy = 0): V => {
    const v = lip + (foot - lip) * t;
    return [mid + u, signalSlope(v) + dy, v];
  };
  const run = 22;
  for (let i = 0; i < run; i++) {
    const a = i / run,
      b = (i + 1) / run,
      h = span * 0.5;
    k.quad(point(-h, b), point(h, b), point(h, a), point(-h, a), 0xae7249, Fx.deck);
    for (const edge of [-1, 1]) {
      const side = h * edge;
      const p = point(side, a),
        q = point(side, b);
      {
        const u: V = [p[0], -0.036, p[2]],
          v: V = [q[0], -0.036, q[2]];
        k.quad(p, q, v, u, base, Fx.brick);
        k.quad(q, p, u, v, base, Fx.brick);
      }
      k.rod(p, q, 0.149, beam, Fx.panel, 6, 0.149, false);
      const j = side * 0.867;
      k.quad(
        point(j - 0.051, b, 0.018),
        point(j + 0.051, b, 0.018),
        point(j + 0.051, a, 0.018),
        point(j - 0.051, a, 0.018),
        cream,
        Fx.marking,
      );
    }
    if (i % 2 === 0)
      for (const edge of [-1, 1]) {
        parapet(k, point(h * edge, a), point(h * edge, (i + 2) / run), 1, cream);
        const p = point(h * edge, a);
        if (i % 6 === 0) k.oval(p[0], p[1] + 1.238, p[2], 0.191, 0.254, 0.191, 0xffc868, Fx.lamp, 8, 6);
        if (i > 0 && i < 18) k.post(p[0], 0, p[2], 0.193, p[1], 0xcca983, Fx.limestone, 8, 0.184);
      }
  }
  for (const j of [-1, 1]) {
    const u = mid + j * span * 0.5;
    k.post(u, 0, foot, 0.184, 1.193, beam, Fx.chrome, 8);
    k.oval(u, 1.25, foot, 0.347, 0.312, 0.347, cream, Fx.lamp, 9, 5);
  }
}
function workshop(k: Kit) {
  k.box(0, height * 0.5, (back + lip) * 0.5, outer * 2, height, lip - back, base, Fx.brick);
  k.box(0, height - 0.221, (back + lip) * 0.5, outer * 2 + 0.102, 0.445, lip - back + 0.088, beam, Fx.panel);
  k.flat(0, height + 0.012, (back + lip) * 0.5, outer * 2 - 0.013, lip - back - 0.02, 0xb77951, Fx.deck);
  k.flat(0, height + 0.024, -7.732, 17.148, 4.376, 0x387a8d, Fx.tile);
  for (const v of [-5.553, -9.91]) k.flat(0, height + 0.035, v, 17.259, 0.123, cream, Fx.marking);
  for (const d of [-1, 1]) {
    k.flat(8.559 * d, height + 0.035, -7.732, 0.123, 4.357, cream, Fx.marking);
    const u = d * outer;
    parapet(k, [u, height, back], [u, height, lip], 6, cream, true);
    k.box(u, height * 0.452, (back + lip) * 0.5, 0.432, height * 0.931, lip - back + 0.021, base, Fx.brick);
    k.box(u, height - 0.626, (back + lip) * 0.5, 0.576, 0.266, lip - back + 0.204, cream, Fx.limestone);
    k.local(u, 0, (back + lip) * 0.5, (d * PI) / 2, () => {
      for (let j = -1; j <= 1; j++) {
        k.box(j * 2.888, 2.647, 0.228, 2.193, 2.732, 0.104, cream);
        k.front(j * 2.888, 2.629, 0.29, 1.921, 2.379, 0x567b89, Fx.shutter);
        k.box(j * 2.888, 3.906, 0.296, 2.452, 0.147, 0.294, aqua);
        k.front(j * 2.888, 1.948, 0.303, 1.918, 0.439, gold, Fx.chevron, 4);
      }
    });
  }
  parapet(k, [-outer, height, back], [outer, height, back], 19, cream, true);
  k.local(0, 0, back, PI, () => {
    k.box(0, 0.641, 0.062, 2 * outer + 0.02, 1.327, 0.141, 0x616971, Fx.basalt);
    for (let i = -4; i <= 4; i++) {
      const u = i * 2.804;
      k.box(u, 3.139, 0.023, 2.204, 2.312, 0.071, 0xddd2bc, Fx.limestone);
      k.box(u, 3.152, 0.066, 1.987, 2.105, 0.041, beam, Fx.panel);
      k.front(u, 3.163, 0.102, 1.825, 1.916, 0x487fa3, Fx.glass);
      for (let j = -1; j <= 1; j++) {
        k.box(u + j * 0.528, 3.162, 0.134, 0.061, 1.97, 0.064, cream);
        k.box(u, 3.162 + j * 0.567, 0.134, 1.942, 0.073, 0.059, cream);
      }
      k.box(u, 1.965, 0.109, 2.359, 0.158, 0.376, 0xc8aa8c, Fx.limestone);
      k.box(u, 4.305, 0.119, 2.251, 0.233, 0.381, cream, Fx.limestone);
    }
  });
  k.local(0, 0, lip, 0, () => {
    k.box(0, 0.421, 0.079, inner * 2, 0.918, 0.146, beam, Fx.limestone);
    k.box(0, 2.134, 0.116, 5.354, 4.364, 0.226, 0xd9c5a8, Fx.limestone);
    k.box(0, 1.931, 0.239, 4.986, 3.808, 0.062, aqua, Fx.shutter);
    k.box(0, 3.887, 0.424, 5.768, 0.296, 1.114, beam, Fx.panel, -0.118);
    k.box(0, 3.637, 0.556, 3.947, 0.064, 0.061, cream, Fx.lamp);
    k.box(0, 1.351, 0.266, 4.961, 0.477, 0.027, gold, Fx.chevron);
    k.box(0, 4.58, 0.156, 6.071, 0.841, 0.207, beam, Fx.panel);
    raisedLetters(k, "COAST SIGNAL", 0, 4.603, 0.312, 0.434, cream, 1.014, Fx.lamp);
    for (const d of [-1, 1]) {
      k.box(d * 4.747, 2.482, 0.09, 2.33, 1.783, 0.221, cream);
      k.box(d * 4.747, 2.482, 0.192, 2.187, 1.638, 0.059, beam);
      for (const u of [-1, 1]) flyer(k, d * 4.747 + 0.505 * u, 2.479, 0.229, 0.951, 1.431, 16 + u + 2 * d);
      k.box(d * 4.747, 1.557, 0.166, 2.527, 0.155, 0.337, 0xbf895f, Fx.deck);
      k.post(6.672 * d, 0.079, 0.193, 0.118, 5.433, 0x223450, Fx.chrome, 8);
    }
  });
}
export function lookouts(g: Grounds) {
  const roofSpan = lip - back;
  const run = foot - lip;
  g.draw((k) => {
    workshop(k);
    for (const d of [-1, 1]) gradient(k, d);
  });
  g.solid(0, back, outer * 2, 0.348, height + 1.281);
  g.solid(0, lip, inner * 2, 0.412, height + 1.342);
  for (const d of [-1, 1]) {
    g.solid(d * outer, (back + lip) * 0.5, 0.402, roofSpan, height + 1.299);
    for (const x of [inner, outer]) {
      for (let i = 0; i < 10; i++) {
        const v = lip + (run * (i + 0.5)) / 10;
        g.solid(d * x, v, 0.279, run / 10 + 0.002, signalSlope(v) + 1.25);
      }
    }
    g.lamp(10.289 * d, 5.624, 10.814, 0xffbf69, 0.483);
    g.detail(10.518 * d, back + 1.579, 109, (k) => k.local(0, height, 0, d * 0.36, () => telescope(k, 1)), PI);
    g.solid(10.518 * d, back + 1.579, 0.653, 0.653, height + 2.059);
    g.detail(8.676 * d, back + 0.021, 86, (k) => lifesaver(k, 0, height + 0.904, 0, 0));
  }
  g.guest(5.142, back + 0.781, 0.262, height + 0.062);
  g.guest(-4.17, back + 0.682, -0.419, height + 0.062);
  g.guest(-4.968, back + 0.878, -0.226, height + 0.062);
  g.guest(3.314, lip - 2.24, 2.619, height + 0.06);
  g.detail(0, 0, 121, (k) => compass(k, 0, -7.732, 1.992, height + 0.043));
}
