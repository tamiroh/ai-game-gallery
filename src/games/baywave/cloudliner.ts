import { Fx, type Kit, type V } from "./kit";
import { cream, railColor } from "./scenery";
import { raisedLetters } from "./raised-letters";

const { PI, cos, sin } = Math;
const pearl = 0xf5ebcf,
  jade = 0x13989a,
  blue = 0x15557c,
  navy = 0x163045;
const brass = 0xffae28,
  red = 0xdf4a34,
  linen = 0xdac89a,
  warm = 0xffd488;
const axle = 1.552,
  radius = 3.394;
const arch = [
  -0.659,
  -0.482,
  -0.337,
  -0.249,
  -0.184,
  -0.101,
  0.051,
  0.206,
  0.344,
  0.413,
  0.51,
  0.625,
  0.783,
  0.941,
  1.098,
  1.256,
  1.414,
  PI / 2,
];
const paint = [
  blue,
  blue,
  jade,
  brass,
  jade,
  pearl,
  pearl,
  pearl,
  jade,
  jade,
  brass,
  pearl,
  pearl,
  pearl,
  pearl,
  pearl,
  pearl,
];
const ring = (a: number, x: number, h: number, r: number, d: number, lift = 0): V => [
  x,
  h + (r + lift) * sin(a),
  d * (r + lift) * cos(a),
];
const side = (x: number, y: number, d: number, lift = 0): V => [
  x,
  y,
  d * (Math.sqrt(Math.max(0, radius ** 2 - (y - axle) ** 2)) + lift),
];

function panel(k: Kit, p: V, q: V, r: V, s: V, d: number, ink: number, finish = Fx.white) {
  if (d === 1) k.quad(p, q, r, s, ink, finish);
  else k.quad(q, p, s, r, ink, finish);
}
function end(k: Kit, d: number, front: boolean) {
  const stations = front
    ? [
        [-21.219, 0.913, 0.042],
        [-21.082, 0.893, 0.415],
        [-20.599, 1.022, 1.106],
        [-19.993, 1.296, 1.683],
        [-19.484, 1.446, 2.018],
        [-18.318, 1.546, 2.584],
        [-16.711, 1.552, 3.142],
        [-15, axle, radius],
      ]
    : [
        [13, axle, radius],
        [15.791, 1.993, 2.76],
        [19.931, 2.936, 1.644],
        [22.244, 3.57, 0.774],
        [23.638, 3.64, 0.224],
        [23.746, 3.657, 0.039],
      ];
  const at = (j: number, i: number, depth = 0) => {
    const [x, y, r] = stations[j];
    const p = ring(i < 0 ? -PI / 2 : i === arch.length ? -1.079 : arch[i], x, y, r, d, depth);
    if (front && j === 2 && p[1] > y) p[1] = y + 0.467 * (p[1] - y);
    return p;
  };
  const shell = (j: number, i: number, a: number, b: number) => {
    const wind = front && j >= 4 && i >= 5 && i < 11;
    let c = paint[Math.max(0, i)];
    if (j <= 2 && front) c = i > 3 ? navy : blue;
    if (front && i >= 6 && (j === 2 || (j === 3 && i < 11))) {
      if (i === 6) k.rod(at(j, i), at(j + 1, i), 0.094, navy, Fx.chrome, 8);
      if (j === 2) {
        k.rod(at(2, i), at(2, i + 1), 0.091, navy, Fx.chrome, 8);
        if (i >= 11) k.rod(at(3, i), at(3, i + 1), 0.083, pearl, Fx.chrome, 8);
        if (i === 16 && d === 1) k.rod(at(2, 17), at(3, 17), 0.069, navy, Fx.chrome, 8);
      } else {
        if (i === 10) k.rod(at(3, 11), at(4, 11), 0.079, pearl, Fx.paint, 6);
        if (i === 10) k.rod(at(4, i), at(4, i + 1), 0.116, pearl, Fx.paint, 6);
      }
      return;
    }
    if (!front && j > 2) c = i < 7 ? jade : pearl;
    const p = at(j, a),
      q = at(j + 1, a),
      r = at(j + 1, b),
      s = at(j, b);
    if (!wind) {
      panel(k, p, q, r, s, d, c);
      if (front) panel(k, p, q, r, s, -d, i < 5 ? blue : linen, Fx.paint);
      return;
    }
    if (i === 5 || i === 10) {
      k.rod(p, q, 0.081, navy, Fx.panel, 6);
      if (i === 10) k.rod(s, r, 0.163, pearl, Fx.white, 8);
      if (i === 5) k.rod(p, q, 0.109, brass, Fx.chrome, 8);
    }
    if (i === 10 || (j === 6 && i >= 9)) for (const face of [d, -d]) panel(k, p, q, r, s, face, navy, Fx.motorGlass);
    if (j > 3) {
      k.rod(p, s, 0.091, blue, Fx.panel, 8);
      if (j === 6) k.rod(q, r, 0.146, pearl, Fx.paint, 8);
    }
  };
  for (let j = 0; j < stations.length - 1; j++) {
    shell(j, 0, -1, arch.length);
    shell(j, 0, arch.length, 0);
    for (let i = 0; i < arch.length - 1; i++) shell(j, i, i, i + 1);
  }
}
function porthole(k: Kit, x: number, d: number, u: number, v: number) {
  const hole = 1.718,
    top = 2.685,
    bottom = 0.977;
  const rim = (j: number, r: number) => {
    const a = (j * PI) / 8;
    const c = cos(a),
      s = sin(a);
    return [
      x + (0.32 + r) * Math.sign(c) * Math.abs(c) ** 0.584,
      hole + (0.474 + r) * Math.sign(s) * Math.abs(s) ** 0.618,
    ];
  };
  const square = (j: number) => {
    const a = (j * PI) / 8;
    const c = cos(a),
      s = sin(a),
      f = Math.max(Math.abs(c), Math.abs(s));
    return [x + ((v - u) * 0.5 * c) / f, hole + ((s < 0 ? hole - bottom : top - hole) * s) / f];
  };
  const pt = (v: number[], z: number) => side(v[0], v[1], d, z);
  for (let j = 0; j < 16; j++) {
    const a = square(j),
      b = square(j + 1),
      p = rim(j, 0.097),
      q = rim(j + 1, 0.097),
      i = rim(j, 0.021),
      n = rim(j + 1, 0.021);
    const stripe = (p: number[], q: number[], a: number[], b: number[], lift: number, color: number, dir = d) => {
      panel(k, pt(a, lift), pt(b, lift), pt(q, lift), pt(p, lift), dir, color, Fx.white);
    };
    stripe(p, q, a, b, 0, pearl);
    stripe(p, q, a, b, -0.137, linen, -d);
    stripe(i, n, p, q, 0, blue);
    stripe(i, n, p, q, -0.137, cream, -d);
    panel(k, pt(i, 0), pt(n, 0), pt(n, -0.137), pt(i, -0.137), d, railColor, Fx.chrome);
  }
}
function stations(k: Kit, d: number, x: number, a: number, window: boolean, door: boolean) {
  const arc = (j: number, u: number, r = 0) => ring(arch[j], u, axle, radius, d, r);
  for (let i = 0; i < arch.length - 1; i++) {
    if ((door && i < 10) || (window && i >= 4 && i < 8)) continue;
    const cell = (lift: number, sign: number, c: number, fx: Fx) => {
      panel(k, arc(i, x, lift), arc(i, a, lift), arc(i + 1, a, lift), arc(i + 1, x, lift), sign, c, fx);
    };
    cell(0, d, paint[i], Fx.white);
    cell(-0.129, -d, i < 5 ? blue : i < 11 ? linen : pearl, Fx.white);
  }
  if (window) {
    const span = (i: number, y: number, above: boolean) => {
      for (const dir of [-1, 1]) {
        const q = dir === 1 ? 0 : -0.137;
        const r = dir === 1 ? 0 : -0.129;
        panel(
          k,
          arc(i, x, r),
          arc(i, a, r),
          side(a, y, d, q),
          side(x, y, d, q),
          dir * d * (above ? -1 : 1),
          i === 4 ? jade : pearl,
          Fx.white,
        );
      }
    };
    span(4, 0.977, false);
    span(8, 2.685, true);
    porthole(k, (x + a) * 0.5, d, x, a);
  }
  if (door) {
    for (const end of [x, a]) {
      for (let j = 0; j < 10; j++) {
        const p = arc(j, end),
          q = arc(j + 1, end);
        k.rod(p, q, 0.116, blue, Fx.panel, 8);
        k.rod(arc(j, end, 0.069), arc(j + 1, end, 0.069), 0.063, brass, Fx.chrome, 7);
      }
    }
    k.rod(arc(10, x), arc(10, a), 0.122, blue, Fx.panel, 8);
    k.box((x + a) * 0.5, 3.203, 2.191 * d, 4.014, 0.094, 1.379, pearl, Fx.panel);
    k.box((x + a) * 0.5, 3.134, 2.46 * d, 3.778, 0.062, 0.169, warm, Fx.lamp);
    k.local((x + a) * 0.5, 3.627, d * 2.829, d === 1 ? 0 : PI, () => {
      k.box(0, 0, 0, 4.377, 0.831, 0.168, blue, Fx.panel);
      raisedLetters(k, x < 0 ? "FLIGHT DECK" : "CABIN", 0, 0, 0.128, 0.404, cream, 0.97, Fx.lamp);
    });
  }
}
function foil(k: Kit, d: number, tail: boolean) {
  const p = (u: number, v: number, h: number): V => {
    const x = tail ? 15.539 + 4.039 * u : -4.443 + 5.051 * u;
    const width = tail ? 6.677 - 4.662 * u : 8.34 - 6.737 * u;
    const y = tail ? 3.761 + 0.328 * u : 4.674 + 0.217 * u;
    const z = tail ? 0.394 + 8.367 * u : 1.979 + 19.744 * u;
    return [x + v * width, y + h * width, d * z];
  };
  const sections = [
    [0, 0.017],
    [0.067, 0.057],
    [0.287, 0.074],
    [0.629, 0.049],
    [1, 0.009],
    [1, -0.013],
    [0.417, -0.026],
    [0.093, -0.033],
    [0, -0.016],
    [0, 0.017],
  ];
  for (let j = 0; j < sections.length - 1; j++) {
    const [v, h] = sections[j],
      [w, l] = sections[j + 1];
    const color = j < 2 || j >= 7 ? jade : j >= 3 && j < 5 ? blue : pearl;
    for (const [a, b] of [
      [0, 0.763],
      [0.763, 0.831],
      [0.831, 0.903],
      [0.903, 1],
    ]) {
      panel(k, p(a, v, h), p(b, v, h), p(b, w, l), p(a, w, l), d, a === 0.763 ? brass : a === 0.903 ? jade : color);
    }
    k.tri(p(1, v, h), p(1, w, l), p(1, 0.417, 0), jade);
    k.tri(p(1, w, l), p(1, v, h), p(1, 0.417, 0), jade);
  }
  if (tail) return;
  k.oval(...p(1, 0.344, 0.039), 0.581, 0.287, 0.313, d < 0 ? 0xff4038 : 0x27ffb2, Fx.neon, 10, 7);
  for (let j = 1; j < 10; j++) {
    const u = j * 0.094;
    k.rod(p(u, 0.629, 0.049), p(u, 1, 0.009), 0.031, blue, Fx.panel, 5);
    k.rod(p(u, 0.071, -0.033), p(u, 0.417, -0.026), 0.028, railColor, Fx.chrome, 5);
  }
}
function airscrew(k: Kit, d: number) {
  const z = 8.421 * d,
    h = 3.608;
  const hull = (x: number, end: number, r: number, r2: number, c: number, fx = Fx.white) => {
    k.rod([x, h, z], [end, h, z], r, c, fx, 28, r2);
  };
  hull(-4.13, 0.827, 1.123, 0.758, pearl);
  hull(-4.871, -4.113, 1.03, 1.121, jade);
  hull(-4.97, -4.83, 1.051, 1.09, brass, Fx.chrome);
  hull(-5.226, -4.951, 0.967, 1.044, blue);
  hull(-5.243, -5.169, 0.817, 0.818, navy, Fx.rubber);
  hull(-5.818, -5.191, 0.157, 0.322, railColor, Fx.chrome);
  hull(-6.452, -5.686, 0.117, 0.491, jade);
  k.oval(-6.429, h, z, 0.231, 0.287, 0.288, brass, Fx.chrome, 12, 6);
  for (let i = 0; i < 12; i++) {
    const a = (i * PI) / 6;
    k.rod(
      [-5.283, h + 0.367 * cos(a), z + 0.367 * sin(a)],
      [-5.285, h + 0.76 * cos(a), z + 0.76 * sin(a)],
      0.084,
      railColor,
      Fx.chrome,
      6,
      0.114,
    );
  }
  for (let j = 0; j < 4; j++) {
    const a = (j * PI) / 2 + 0.338 * d;
    const p = (r: number, w: number, delta: number): V => [
      -5.671 + delta + w * (0.439 - 0.129 * r),
      h + r * cos(a) + w * sin(a),
      z + r * sin(a) - w * cos(a),
    ];
    const sections = [
      [0.329, 0.104, 0],
      [0.924, 0.231, 0.028],
      [2.126, 0.158, 0.037],
      [2.31, 0.141, 0.039],
      [2.537, 0.129, 0.052],
      [2.664, 0.052, 0.054],
    ];
    for (let i = 0; i < sections.length - 1; i++) {
      const [r, w, b] = sections[i],
        [rr, ww, bb] = sections[i + 1];
      const c = i < 2 ? navy : i === 2 ? brass : red;
      const a = p(r, -w, b),
        end = p(r, w, b),
        b1 = p(rr, -ww, bb),
        b2 = p(rr, ww, bb);
      k.quad(a, end, b2, b1, c, Fx.chrome);
      k.quad(end, a, b1, b2, c, Fx.chrome);
      k.rod(a, b1, 0.031, railColor, Fx.chrome, 5);
    }
  }
  k.rod([-0.384, 2.97, z], [2.539, 2.782, z], 0.221, blue, Fx.chrome, 8, 0.154);
}
function tailplane(k: Kit, d: number) {
  const skin = (v: number, u: number): V => [
    12.982 + 6.855 * v + (9.116 - 6.863 * v) * u,
    3.437 + 8.139 * v,
    d * (0.326 - 0.193 * v),
  ];
  const band = (a: number, b: number, c: number) => {
    panel(k, skin(a, 0), skin(a, 1), skin(b, 1), skin(b, 0), d, c);
    k.rod(skin(a, 0), skin(b, 0), a < 0.6 ? 0.237 : 0.152, c, Fx.paint);
    for (const end of [0, 1]) {
      const A = skin(a, end),
        B = skin(b, end);
      panel(k, A, [A[0], A[1], -A[2]], [B[0], B[1], -B[2]], B, end === 0 ? -d : d, c);
    }
  };
  band(0, 0.393, blue);
  band(0.393, 0.464, brass);
  band(0.464, 0.861, jade);
  band(0.861, 0.927, cream);
  band(0.927, 1, red);
  if (d === 1) k.box(20.964, 11.572, 0, 2.367, 0.136, 0.321, red);
  k.local(19.585, 8.879, d * 0.272, d === 1 ? 0 : PI, () => {
    k.oval(0, 0, 0, 2.598, 2.47, 0.221, cream, Fx.white, 22, 7);
    k.oval(0, 0, 0.091, 2.11, 2.061, 0.196, brass, Fx.lacquer, 19, 7);
    raisedLetters(k, "H", 0, 0, 0.19, 1.482, blue, 0.776, Fx.chrome);
  });
}
export function airfoils(k: Kit) {
  for (const d of [-1, 1]) {
    foil(k, d, false);
    foil(k, d, true);
    airscrew(k, d);
    tailplane(k, d);
  }
  k.post(22.017, 11.62, 0, 0.086, 0.261, red, Fx.lamp);
}
export function fuselage(k: Kit) {
  for (const d of [-1, 1]) {
    end(k, d, true);
    end(k, d, false);
    stations(k, d, -15, -12.537, true, false);
    stations(k, d, -12.537, -8.263, false, true);
    for (let j = 0; j < 9; j++) {
      const x = ((j - 4.5) * 8.263) / 4.5;
      stations(k, d, x, x + 8.263 / 4.5, true, false);
    }
    stations(k, d, 8.263, 12.537, false, true);
    stations(k, d, 12.537, 13, false, false);
  }
  k.oval(-21.209, 0.921, 0, 0.113, 0.203, 0.173, navy);
  k.oval(23.728, 3.643, 0, 0.132, 0.176, 0.197, red, Fx.lamp);
  k.post(0, 4.879, 0, 0.127, 0.259, red, Fx.neon);
}
