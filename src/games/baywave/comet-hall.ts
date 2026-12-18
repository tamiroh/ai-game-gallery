import { Grounds } from "./grounds";
import type { Scenery } from "./scenery";
import { Fx, Kit, type V } from "./kit";
import { glazing } from "./glasshouse";
import { comet } from "./coast-walk";
import { pavement, slab, edge, corner, wrap, long, short, paint } from "./comet-floor";
import { raisedLetters } from "./raised-letters";
import { motorShow } from "./motor-show";
import { suspension } from "./blue-comet";
import { star } from "./postcard";

const { PI, cos, sin } = Math;
const { x, z, rx, rz } = comet;
const { blue, navy, azure, haze, cream, milk, red, vermilion, brass, silver, gold } = paint;
const entryX = 5.431,
  entryZ = 6.228;
const sill = 1.282,
  lintel = 6.737;
function curved(g: Grounds, panes: Kit, dx: number, dz: number) {
  g.draw((k) =>
    corner(k, dx, dz, () => {
      for (let i = 0; i < 12; i++) {
        const a = edge(i, sill),
          b = edge(i + 1, sill),
          p = edge(i, lintel),
          q = edge(i + 1, lintel);
        const tread = dx !== dz;
        const f = (pt: V) => cornerPos(pt, dx, dz);
        panes.quad(f(a), f(p), f(q), f(b), 0xffffff, Fx.glass, 1, 3);
        if (i % 3 === 0) {
          k.rod(a, p, 0.153, navy, Fx.chrome, 8);
          k.rod(edge(i, sill, 0.114), edge(i, lintel, 0.114), 0.069, brass, Fx.chrome, 7);
        } else k.rod(a, p, 0.046, azure, Fx.chrome, 6);
        for (const y of [1.616, 5.477, 5.684, 6.597]) {
          k.rod(
            edge(i, y),
            edge(i + 1, y),
            y === 5.684 ? 0.093 : 0.059,
            y < 5.6 ? brass : navy,
            Fx.chrome,
            6,
            undefined,
            false,
          );
        }
        for (const [a, b, t, c] of [
          [0, sill, 0.391, blue],
          [0.166, 0.397, 0.479, navy],
          [1.037, 1.23, 0.443, brass],
          [1.242, 1.411, 0.51, cream],
          [lintel, 7.962, 0.406, cream],
        ]) {
          const point = (n: number, h: number, side: number) => edge(n, h, t * side);
          const j = i + 1;
          k.quad(point(i, a, 1), point(i, b, 1), point(j, b, 1), point(j, a, 1), c, Fx.lacquer);
          k.quad(point(i, a, -1), point(j, a, -1), point(j, b, -1), point(i, b, -1), c, Fx.lacquer);
          k.quad(point(i, b, -1), point(j, b, -1), point(j, b, 1), point(i, b, 1), c, Fx.lacquer);
          k.quad(point(i, a, 1), point(j, a, 1), point(j, a, -1), point(i, a, -1), c, Fx.lacquer);
        }
        const [X, , Z] = f(a),
          [U, , V] = f(b);
        g.solid((X + U) * 0.5, (Z + V) * 0.5, Math.abs(X - U) + 0.794, Math.abs(Z - V) + 0.794, 9.633);
        if (i % 3 === 1) {
          const hue = tread ? vermilion : blue;
          k.rod(edge(i, 7.319, 0.433), edge(i + 1, 7.319, 0.433), 0.132, hue, Fx.lacquer, 7);
          k.rod(edge(i, 7.319, -0.433), edge(i + 1, 7.319, -0.433), 0.132, hue, Fx.lacquer, 7);
        }
      }
    }),
  );
}
function cornerPos([u, y, v]: V, d: number, b: number): V {
  return [d * (short + (d === b ? u : v)), y, b * (long + (d === b ? v : u))];
}
function wall(k: Kit, panes: Kit, half: number, gate: number, large: boolean) {
  const span = half - gate;
  for (const d of [-1, 1]) {
    const u = d * (half + gate) * 0.5;
    for (const [h, a, b, c] of [
      [0.636, 1.294, 0.783, blue],
      [0.282, 0.266, 0.945, navy],
      [1.136, 0.191, 0.882, brass],
      [1.294, 0.183, 1.023, cream],
      [7.312, 1.257, 0.793, cream],
    ])
      k.box(u, h, 0, span, a, b, c, Fx.lacquer);
    const pieces = large ? 7 : 1;
    const size = span / pieces;
    for (let j = 0; j < pieces; j++) {
      const x0 = d * (gate + j * size),
        x1 = x0 + d * size;
      panes.quad([x0, sill, 0], [x1, sill, 0], [x1, lintel, 0], [x0, lintel, 0], 0xffffff, Fx.glass, 2, 3);
      k.box(x0, 4.02, 0, 0.17, 5.487, 0.173, navy, Fx.lacquer);
      if (j % 4 === 0) {
        k.box(x0, 3.659, 0, 0.684, 7.361, 1.111, cream, Fx.porcelain);
        for (const b of [-1, 1]) k.box(x0, 3.619, 0.569 * b, 0.236, 7.191, 0.092, brass, Fx.chrome);
        k.box(x0, 0.662, 0, 0.907, 1.346, 1.182, blue, Fx.lacquer);
        k.box(x0, 1.229, 0, 0.942, 0.127, 1.215, gold, Fx.chrome);
        for (let j = 0; j < 3; j++) k.box(x0, 6.496 + j * 0.263, 0, 0.854 + 0.171 * j, 0.178, 1.234, blue, Fx.lacquer);
      }
      if (large) {
        k.box(0.5 * (x0 + x1), 5.619, 0, 0.071, 2.177, 0.108, blue, Fx.lacquer);
        k.box(0.5 * (x0 + x1), 6.259, 0, size, 0.47, 0.107, haze, Fx.glass);
      }
    }
    for (const y of [1.616, 5.477, 5.684, 6.597]) {
      k.box(u, y, 0, span, y === 5.684 ? 0.183 : 0.112, 0.186, y < 5.6 ? brass : navy, Fx.chrome);
    }
  }
  k.box(0, 7.189, 0, gate * 2, 1.476, 0.803, blue, Fx.lacquer);
  for (const b of [-1, 1]) {
    k.box(0, 6.309, 0.53 * b, gate * 2 + 0.954, 0.371, 1.869, navy, Fx.lacquer);
    k.box(0, 6.082, 1.189 * b, gate * 2 - 0.074, 0.099, 0.162, milk, Fx.lamp);
    k.box(0, 6.314, 1.472 * b, gate * 2 + 0.749, 0.141, 0.071, brass, Fx.chrome);
  }
}
function perimeter(g: Grounds, panes: Kit) {
  for (const d of [-1, 1]) {
    for (const b of [-1, 1]) {
      curved(g, panes, d, b);
      g.solid(d * rx, b * (long + entryZ) * 0.5, 0.956, long - entryZ, 9.721);
      g.solid(b * (short + entryX) * 0.5, d * rz, short - entryX, 0.929, 9.721);
      g.solid(d * rx, b * entryZ, 1.171, 0.86, 7.417);
      g.solid(b * entryX, d * rz, 0.863, 1.174, 7.417);
    }
    g.solid(d * rx, 0, 1.875, entryZ * 2, 3.763, 6.049);
    g.solid(0, d * rz, entryX * 2, 1.868, 3.763, 6.049);
    for (const side of [true, false]) {
      const dx = side ? rx * d : 0,
        dz = side ? 0 : rz * d,
        angle = side ? (d * PI) / 2 : d > 0 ? 0 : PI;
      g.draw((k) =>
        k.local(dx, 0, dz, angle, () =>
          panes.local(dx, 0, dz, angle, () => wall(k, panes, side ? long : short, side ? entryZ : entryX, side)),
        ),
      );
    }
  }
}
function awning(k: Kit, side: boolean) {
  const entry = side ? entryZ : entryX;
  for (const d of [-1, 1]) {
    k.box(d * (entry + 1.312), 6.819, 1.716, 1.222, 3.179, 0.662, vermilion, Fx.lacquer, 0, 0, -0.407 * d);
    k.rod([d * entry, 4.497, 0.266], [d * (entry + 0.846), 6.123, 2.026], 0.153, brass, Fx.chrome, 9);
    k.rod([d * entry, 5.633, 0.213], [d * (entry - 0.426), 6.111, 1.731], 0.067, navy, Fx.chrome, 7);
    k.rod([d * entry, 4.931, 0.254], [d * (entry - 0.426), 6.111, 1.731], 0.067, navy, Fx.chrome, 7);
  }
  k.box(0, 6.228, 1.682, 2 * entry + 2.488, 0.42, 3.327, red, Fx.lacquer);
  k.box(0, 6.113, 1.764, 2 * entry + 2.617, 0.114, 3.393, brass, Fx.chrome);
  k.box(0, 6.493, 1.714, 2 * entry + 2.644, 0.163, 3.468, cream, Fx.lacquer);
  k.box(0, 6.845, 3.238, 2 * entry + 2.792, 1.422, 0.579, navy, Fx.lacquer);
  k.box(0, 7.563, 3.246, 2 * entry + 3.041, 0.161, 0.697, vermilion, Fx.lacquer);
  for (let i = -4; i <= 4; i++) k.box(i * 1.317, 6.011, 1.961, 0.895, 0.069, 1.858, milk, Fx.lamp);
}
function lettering(k: Kit, side: boolean) {
  const edge = (side ? entryZ : entryX) + 0.316;
  raisedLetters(k, "COMET HALL", 0, 6.868, 3.548, 0.884, milk, 1.071, Fx.lamp);
  for (const d of [-1, 1]) {
    const x = edge * d;
    k.rod([x, 6.846, 3.521], [x, 6.846, 3.691], 0.561, vermilion, Fx.lacquer, 19);
    k.ring(x, 6.846, 3.697, 0.566, 0.062, brass, Fx.chrome, 24);
    star(k, x, 6.846, 3.706, 0.428, gold, Fx.lamp, 5);
  }
  k.local(0, 7.221, -0.436, PI, () => raisedLetters(k, "HIBIKI  MOTORS", 0, 0, 0, 0.463, cream, 1.21, Fx.lamp));
}

const aperture = 9.884,
  rise = 5.345,
  spring = 8.814;
function skylight(k: Kit, glass: Kit) {
  const divisions = 20;
  const arch = (i: number, j: number): V => {
    const a = (i * PI) / divisions;
    return [cos(a) * aperture, spring + rise * sin(a), j * long * 0.2];
  };
  for (let i = 0; i < divisions; i++) {
    const a = arch(i, -5),
      b = arch(i, 5),
      c = arch(i + 1, 5),
      d = arch(i + 1, -5);
    glass.quad(a, b, c, d, milk, Fx.glass, 20, 1);
    const size = i % 5 === 0 ? 0.14 : 0.062;
    k.rod(a, b, size, i % 5 ? blue : brass, Fx.chrome, 6);
    for (let j = -5; j <= 5; j++) {
      k.rod(arch(i, j), arch(i + 1, j), j % 2 ? 0.139 : 0.081, j % 2 ? navy : silver, Fx.lacquer, 8, undefined, false);
    }
    for (const s of [-1, 1]) {
      const p = arch(i, s * 5),
        q = arch(i + 1, s * 5);
      const v: V = [p[0], spring, p[2]],
        w: V = [q[0], spring, q[2]];
      if (i === 0) glass.tri(p, q, w, milk, Fx.glass);
      else if (i === divisions - 1) glass.tri(p, q, v, milk, Fx.glass);
      else glass.quad(v, p, q, w, milk, Fx.glass, 1, 2);
      if (i > 0) k.rod(p, v, i % 2 ? 0.085 : 0.064, i % 2 ? navy : brass, Fx.chrome, 7);
    }
  }
  k.box(0, spring + rise, 0, 1.216, 0.342, 2 * long + 0.812, navy, Fx.lacquer);
  for (const d of [-1, 1]) {
    k.box(d * aperture, 8.491, 0, 0.543, 1.243, 2 * long + 0.223, blue, Fx.lacquer);
    k.box(d * aperture, 7.883, 0, 0.598, 0.097, 2 * long + 0.228, brass, Fx.chrome);
    k.box(d * aperture, 7.814, 0, 0.218, 0.046, 2 * long + 0.231, cream, Fx.lamp);
    k.box(0, 8.462, d * long, 2 * aperture + 0.217, 0.924, 0.527, blue, Fx.lacquer);
  }
}
function roof(k: Kit, panes: Kit) {
  wrap(k, 7.85, 0, 1.651, 1.041, blue, Fx.lacquer);
  wrap(k, 7.846, 0, 0.214, 1.687, brass, Fx.chrome);
  wrap(k, 8.083, 0, 0.258, 1.776, cream, Fx.porcelain);
  wrap(k, 8.345, 0.058, 0.096, 1.512, gold, Fx.lamp);
  wrap(k, 8.608, 0.085, 0.126, 1.218, vermilion, Fx.lacquer);
  wrap(k, 8.828, 0.133, 0.084, 1.179, cream, Fx.lamp);
  wrap(k, 9.199, 0.078, 0.335, 1.608, cream, Fx.porcelain);
  wrap(k, 9.531, 0.029, 0.194, 1.349, red, Fx.lacquer);
  slab(k, 8.728, 0, 0x7b91a4, Fx.roof, aperture);
  slab(k, 8.083, -0.169, cream, Fx.porcelain, aperture);
  skylight(k, panes);
}
function pendant(k: Kit, dx: number, dz: number) {
  k.post(dx, 6.779, dz, 0.078, 1.435, navy, Fx.chrome, 6);
  k.post(dx, 6.398, dz, 0.716, 0.637, blue, Fx.lacquer, 16, 0.221);
  k.post(dx, 6.367, dz, 0.734, 0.093, brass, Fx.chrome, 16);
  k.oval(dx, 6.332, dz, 1.233, 0.451, 1.233, milk, Fx.lamp, 14, 7);
}
function ceiling(k: Kit) {
  for (const d of [-1, 1]) {
    for (let j = -4; j <= 4; j++) {
      const z = long * j * 0.225;
      k.box(d * 13.218, 7.984, z, 6.995, 0.323, 0.246, blue, Fx.lacquer);
      k.box(d * 13.218, 7.807, z, 6.996, 0.103, 0.247, brass, Fx.chrome);
      if (j % 2 === 1 || j % 2 === -1) pendant(k, 11.193 * d, z);
    }
    for (const b of [-1, 1]) pendant(k, d * 6.855, b * 24.168);
    for (const i of [2, 4]) {
      const z = d * i * long * 0.2;
      k.rod([-aperture, 8.32, z], [aperture, 8.32, z], 0.088, brass, Fx.chrome, 7);
      for (const s of [-1, 1]) {
        k.rod([0, 14.053, z], [s * 5.018, 8.32, z], 0.066, navy, Fx.chrome, 6);
        k.rod([s * 5.018, 8.32, z], [s * 8.791, 11.249, z], 0.078, blue, Fx.chrome, 7);
      }
    }
  }
  k.local(0, 10.158, 0, 0, () =>
    k.pitch(0, PI * 0.5, () => {
      k.ring(0, 0, 0, 5.603, 0.169, brass, Fx.chrome, 56);
      k.ring(0, 0, 0.212, 5.603, 0.093, cream, Fx.lamp, 56);
      k.ring(0, 0, 0.355, 5.609, 0.08, vermilion, Fx.lacquer, 56);
      k.ring(0, 0, 0.351, 4.982, 0.077, brass, Fx.chrome, 56);
    }),
  );
  for (let i = 0; i < 28; i++) {
    const a = (i * PI) / 14;
    const u = cos(a),
      v = sin(a);
    k.rod([4.937 * u, 9.812, 4.937 * v], [5.598 * u, 10.164, 5.598 * v], 0.069, navy, Fx.chrome, 6);
    k.oval(5.594 * u, 9.779, 5.594 * v, 0.284, 0.334, 0.284, gold, Fx.lamp);
    if (i % 7 === 0) k.rod([u * 5.603, 10.158, v * 5.603], [u * 2.998, 13.858, v * 4.123], 0.054, navy, Fx.chrome, 6);
  }
}
export function cometHall(s: Scenery) {
  const g = new Grounds(s, x, z),
    panes = new Kit();
  pavement(g);
  perimeter(g, panes);
  g.draw((k) => roof(k, panes));
  g.detail(0, 0, 163, ceiling);
  g.solid(0, 0, 2 * rx, 2 * long, 1.984, 7.831);
  g.solid(0, 0, 2 * aperture, 2 * long, 5.642, 8.739);
  for (const d of [-1, 1]) {
    g.solid(0, d * (long + rz) * 0.5, short * 2, rz - long, 1.984, 7.831);
    for (const side of [false, true]) {
      const dx = side ? rx * d : 0,
        dz = side ? 0 : rz * d,
        angle = side ? (d * PI) / 2 : d > 0 ? 0 : PI;
      g.draw((k) => k.local(dx, 0, dz, angle, () => awning(k, side)));
      g.detail(dx, dz, 245, (k) => lettering(k, side), angle);
      g.lamp(dx * 1.06, dz * 1.04, 12.172, 0xffb950, 0.639);
    }
  }
  suspension(g);
  const update = motorShow(g, panes);
  glazing(g, panes);
  g.finish(921);
  return update;
}
