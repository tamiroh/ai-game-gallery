import { Fx, type Kit, type V } from "./kit";
import { paint } from "./comet-floor";
import { star } from "./postcard";
import { pipe } from "./wind-up";
import { numberPlate } from "./speedway";
import type { Grounds } from "./grounds";

const { PI, cos, sin, abs } = Math;
const tau = PI * 2;
const { ink, navy, cream, milk, gold, red, brass, silver } = paint;
const enamel = 0x1360da,
  cyan = 0x2ab9e7,
  cobalt = 0x203eaa;
const belly = 0x254777;
const bump = (t: number, r: number) => Math.exp((-t * t) / (r * r));
const powered = (v: number, u: number) => Math.sign(v) * abs(v) ** u;
const mount = 4.51,
  direction = 1.082,
  climb = 0.105;
function profile(u: number, a: number, delta = 0): V {
  const z = (u - 0.5) * 12.681;
  const m = (1 - (u * 2 - 1) ** 4) ** 0.513;
  const w = (0.299 + 1.341 * (1 - u) ** 0.778) * m + delta;
  const taper = 0.988 + 0.481 * bump(z - 1.112, 1.473) - 0.127 * bump(z + 3.774, 1.194);
  const y = 1.064 + 0.121 * cos(u * PI) + 0.364 * bump(z - 1.596, 1.951);
  return [w * powered(sin(a), 0.786), y + (taper * m + delta) * powered(cos(a), 0.942), z];
}
function fuselage(k: Kit) {
  k.sheet(
    64,
    44,
    (u, v) => profile(u, tau * v),
    (u, v) => {
      const p = cos(tau * v);
      if (p < -0.77) return belly;
      if (p < -0.627) return cyan;
      if (u < 0.025) return gold;
      if (u < 0.053 || u > 0.951) return cream;
      return p > 0.933 ? 0x2580de : enamel;
    },
    Fx.lacquer,
    1,
  );
  for (const d of [-1, 1]) {
    const line = (u: number, r: number) => profile(u, d * (1.386 + sin(PI * (u - 0.1)) * r - 0.323 * u), 0.024);
    for (const [a, b, c] of [
      [0, 0.341, cream],
      [-0.123, -0.066, gold],
      [0.405, 0.449, gold],
    ]) {
      for (let j = 2; j < 45; j++) {
        const u = j / 48,
          v = (j + 1) / 48;
        k.quad(line(u, a), line(u, b), line(v, b), line(v, a), c, Fx.lacquer);
      }
    }
    for (const u of [0.123, 0.187, 0.396, 0.633, 0.776]) {
      for (let i = 0; i < 12; i++) {
        k.rod(
          profile(u, ((i * PI) / 12) * d, 0.012),
          profile(u, (((i + 1) * PI) / 12) * d, 0.012),
          0.013,
          brass,
          Fx.chrome,
          5,
          undefined,
          false,
        );
      }
    }
    for (let j = 0; j < 6; j++) {
      const z = -2.712 + 0.318 * j;
      const x = d * (1.387 - 0.008 * j);
      pipe(
        k,
        [
          [d * 0.714, 0.984, z],
          [d * 1.204, 0.706, z + 0.122],
          [x, 0.644, z + 0.319],
          [x, 0.672, z + 0.617],
        ],
        0.079,
        0.104,
        silver,
        Fx.chrome,
        11,
        9,
      );
      k.rod([x, 0.668, z + 0.601], [x, 0.675, z + 0.667], 0.116, brass, Fx.chrome, 11);
      k.rod([x, 0.678, z + 0.668], [x, 0.678, z + 0.675], 0.084, ink, Fx.rubber, 11);
    }
    for (let j = 0; j < 8; j++) {
      const z = -2.684 + j * 0.242,
        u = z / 12.681 + 0.5;
      const [x, y] = profile(u, d * 0.892, 0.009);
      k.oval(x, y, z, 0.414, 0.09, 0.133, navy, Fx.lacquer, 9, 6, 0.214, 0, -0.774 * d, 0.472);
      k.oval(x, y + 0.022, z + 0.049, 0.397, 0.075, 0.059, silver, Fx.chrome, 9, 6, 0.214, 0, -0.774 * d, 0.472);
    }
    k.local(d * 1.088, 1.273, 0.489, d * PI * 0.5, () => {
      k.rod([0, 0, -0.211], [0, 0, 0.045], 0.766, brass, Fx.chrome, 30);
      k.rod([0, 0, 0.043], [0, 0, 0.077], 0.718, cream, Fx.porcelain, 30);
      numberPlate(k, 55, 0, 0, 0.086, 0.838, cobalt);
    });
  }
}
function cowl(k: Kit) {
  k.oval(0, 1.162, -6.069, 1.275, 0.892, 0.672, silver, Fx.chrome, 20, 9, 0, 0, 0, 0.519);
  k.oval(0, 1.155, -6.291, 1.103, 0.753, 0.296, ink, Fx.rubber, 18, 9, 0, 0, 0, 0.61);
  for (let i = -4; i <= 4; i++) {
    const h = 0.317 * (1 - (i / 5.188) ** 4) ** 0.5;
    k.rod([i * 0.102, 1.15 - h, -6.436], [i * 0.102, 1.15 + h, -6.436], 0.018, silver, Fx.chrome, 6);
  }
  k.rod([0, 1.159, -6.291], [0, 1.159, -6.471], 0.19, red, Fx.lacquer, 16);
  k.local(0, 1.159, -6.483, PI, () => star(k, 0, 0, 0, 0.151, milk, Fx.lamp, 5));
  k.oval(0, 2.569, 0.143, 1.494, 1.298, 3.462, navy, Fx.lacquer, 24, 11, -0.291, 0, 0, 0.894);
  k.oval(0, 2.642, 0.087, 1.43, 1.299, 3.437, 0x357fb7, Fx.motorGlass, 28, 15, -0.305, 0, 0, 0.894);
  for (const d of [-1, 1]) {
    pipe(
      k,
      [
        [0.031 * d, 1.954, -1.678],
        [d * 0.627, 2.235, -0.704],
        [d * 0.736, 2.507, 0.081],
        [0.601 * d, 2.79, 1.167],
        [0.091 * d, 2.562, 2.137],
      ],
      0.042,
      0.05,
      gold,
    );
    k.rod([d * 0.302, 2.311, -0.773], [d * 0.883, 2.581, -0.971], 0.052, silver, Fx.chrome, 9);
    k.oval(d * 0.883, 2.581, -0.971, 0.427, 0.223, 0.621, enamel, Fx.lacquer, 12, 7);
  }
  pipe(
    k,
    [
      [-0.707, 2.394, -0.129],
      [-0.614, 2.984, -0.121],
      [0, 3.238, -0.094],
      [0.614, 2.984, -0.121],
      [0.707, 2.394, -0.129],
    ],
    0.05,
    0.05,
    silver,
  );
}

function fin(k: Kit) {
  const edge = (s: number, u: number, v: number): V => {
    const y = 1.177 + 2.419 * v;
    return [s * (0.144 - 0.091 * v), y, 1.221 + 3.731 * v + u * (4.874 - 3.652 * v) + 0.258 * Math.sin(v * PI)];
  };
  for (const s of [-1, 1]) {
    k.sheet(
      4,
      22,
      (u, v) => edge(s, u, v),
      (_, v) => (v > 0.914 ? gold : v > 0.84 ? cream : v > 0.756 ? red : enamel),
      Fx.lacquer,
    );
    k.local(0.132 * s, 2.432, 4.716, s * PI * 0.5, () => {
      k.rod([0, 0, -0.123], [0, 0, 0], 0.622, red, Fx.lacquer, 28);
      k.ring(0, 0, 0.014, 0.621, 0.026, cream, Fx.chrome, 28);
      star(k, 0, 0, 0.022, 0.522, cream, Fx.porcelain, 5);
    });
    k.oval(
      s * 1.037,
      1.109,
      4.932,
      2.598,
      0.236,
      1.236,
      enamel,
      Fx.lacquer,
      18,
      8,
      0.079,
      -0.291 * s,
      0.131 * s,
      0.549,
    );
    k.oval(s * 2.17, 1.238, 5.236, 0.317, 0.223, 1.13, gold, Fx.chrome, 13, 7, 0.121, -0.112 * s, 0.131 * s, 0.683);
    k.oval(s * 2.17, 1.209, 5.718, 0.231, 0.159, 0.267, red, Fx.lamp);
  }
  for (const u of [0, 1]) {
    for (let i = 0; i < 12; i++) {
      const a = i / 12,
        b = (i + 1) / 12;
      k.quad(edge(-1, u, a), edge(1, u, a), edge(1, u, b), edge(-1, u, b), u ? gold : cyan, Fx.lacquer);
    }
  }
  k.quad(edge(-1, 0, 1), edge(1, 0, 1), edge(1, 1, 1), edge(-1, 1, 1), gold, Fx.chrome);
  k.oval(0, 1.021, 6.142, 0.711, 0.447, 0.771, silver, Fx.chrome, 14, 8, 0.1);
  k.oval(0, 1.012, 6.337, 0.581, 0.391, 0.523, red, Fx.lamp, 12, 7);
}
function fender(k: Kit, s: number, z: number) {
  const X = 1.393 * s;
  const rim = (a: number, b: number, r: number, c: number, fx: Fx) =>
    k.rod([X + s * a, 0.866, z], [X + s * b, 0.866, z], r, c, fx, 28);
  rim(-0.266, 0.239, 0.867, ink, Fx.rubber);
  rim(0.236, 0.268, 0.778, silver, Fx.chrome);
  rim(0.267, 0.273, 0.683, cream, Fx.porcelain);
  rim(0.272, 0.289, 0.598, cobalt, Fx.lacquer);
  for (let j = 0; j < 12; j++) {
    const a = (j * PI) / 6,
      y = 0.866 + 0.474 * cos(a),
      t = z + 0.474 * sin(a);
    k.rod([X + s * 0.284, y, t], [X + s * 0.309, y, t], 0.069, ink, Fx.rubber, 7);
  }
  k.oval(X + s * 0.279, 0.866, z, 0.27, 0.736, 0.736, brass, Fx.chrome, 16, 11);
  k.local(X + s * 0.406, 0.866, z, (s * PI) / 2, () => star(k, 0, 0, 0, 0.266, milk, Fx.lamp, 5));
  k.rod([0.234 * s, 0.891, z], [X, 0.866, z], 0.252, navy, Fx.chrome, 12);
  for (const a of [-1, 1]) {
    k.rod([0.438 * s, 0.661, z + a * 0.756], [X, 0.866, z], 0.096, silver, Fx.chrome, 8);
  }
  const cowl = (u: number, v: number): V => {
    const m = (1 - (u * 2 - 1) ** 4) ** 0.614;
    const a = tau * v;
    const hump = 0.273 + 0.614 * bump(u - 0.415, 0.344);
    const y = 1.102 + 0.211 * bump(u - 0.432, 0.184);
    const rx = 0.464 * m;
    const x = s * (1.358 - 0.326 * (u - 0.38) ** 2);
    const at = (u - 0.434) * 4.174;
    const h = y + hump * powered(cos(a), 0.743) * m;
    const taper = Math.min(1, Math.max(0, (Math.hypot(h - 0.866, at) - 0.966) * 12.711));
    return [x + rx * sin(a) - s * (1 - taper) * (0.62 + 0.31 * sin(a) * s), h, z + at];
  };
  k.sheet(
    54,
    24,
    cowl,
    (u, v) => {
      const a = cos(v * tau);
      if (a < -0.551) return belly;
      if (u < 0.106) return cream;
      if (a > 0.972) return gold;
      if (a > 0.79) return cream;
      return a > 0.153 ? enamel : cobalt;
    },
    Fx.lacquer,
    1,
  );
  k.oval(s * 1.263, 1.213, z - 1.568, 0.799, 0.589, 0.838, silver, Fx.chrome, 18, 8);
  k.oval(s * 1.263, 1.207, z - 1.764, 0.698, 0.507, 0.593, milk, Fx.lamp, 17, 8);
}
function chassis(k: Kit) {
  fuselage(k);
  cowl(k);
  fin(k);
  for (const v of [-3.566, 3.293]) {
    for (const s of [-1, 1]) fender(k, s, v);
  }
  k.oval(0, 0.273, -0.187, 1.629, 0.332, 8.732, navy, Fx.lacquer, 22, 9, -0.022, 0, 0, 0.482);
  k.oval(0, 0.194, -0.196, 0.716, 0.224, 8.732, silver, Fx.chrome, 18, 8, -0.022, 0, 0, 0.553);
  for (let j = -9; j <= 9; j++) {
    k.box(0, 0.092 + j * 0.007, j * 0.331, 0.364, 0.041, 0.071, j % 4 ? ink : gold, Fx.chrome, -0.022);
  }
}
export function suspension(g: Grounds) {
  g.detail(0, 0, 161, (k) => k.local(0, mount, 0, direction, () => k.pitch(0, climb, () => chassis(k))));
  g.draw((k) => {
    for (const s of [-1, 1])
      for (const d of [-1, 1]) {
        const x = 0.926 * s,
          y = 1.418,
          z = 2.871 * d - 0.229;
        const dz = z * cos(climb) + y * sin(climb);
        const a: V = [
          x * cos(direction) + dz * sin(direction),
          mount + y * cos(climb) - z * sin(climb),
          dz * cos(direction) - x * sin(direction),
        ];
        const b: V = [4.983 * sin(direction + d * s * 0.418) * d, 9.836, 4.983 * cos(direction + d * s * 0.418) * d];
        k.rod(a, b, 0.034, silver, Fx.chrome, 7);
        k.oval(...a, 0.212, 0.214, 0.214, brass, Fx.chrome, 9, 5);
        k.oval(...b, 0.301, 0.301, 0.301, brass, Fx.chrome, 9, 5);
      }
  });
  g.solid(0, 0, 11.351, 5.438, 4.529, 4.134);
  g.lamp(0, 0, 16.3, 0x8cd5ff, 0.683);
}
