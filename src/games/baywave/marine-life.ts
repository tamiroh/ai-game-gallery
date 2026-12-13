import * as T from "three";
import { Kit, tone, type V } from "./kit";
import { dice, TAU, mix } from "./map";
import { sea } from "./reef-light";
const { cos, sin, PI, sqrt, abs, pow } = Math;
const black = 0x0b1727,
  ice = 0xedfffb,
  gold = 0xffbf52,
  ink = 0x172743,
  pink = 0xff9369;
type Section = [number, number, number, number];
function shape(
  k: Kit,
  points: Section[],
  color: (height: number, length: number, angle: number) => number,
  fx: number,
  sides = 36,
  res = 5,
) {
  const sections = points.map((q) => new T.Vector3(q[0], q[1], q[2]));
  const horizontal = new T.CatmullRomCurve3(sections);
  const vertical = new T.CatmullRomCurve3(points.map((q) => new T.Vector3(q[0], q[3], 0)));
  const n = (points.length - 1) * res;
  const rings = Array.from(
    { length: n + 1 },
    (_, i) => [horizontal.getPoint(i / n), vertical.getPoint(i / n).y] as const,
  );
  k.sheet(
    sides,
    n,
    (u, v) => {
      const [p, h] = rings[Math.round(v * n)];
      return [-sin(TAU * u) * p.z, p.y + h * cos(TAU * u), p.x];
    },
    (u, v) => color(cos(TAU * u), rings[Math.round(v * n)][0].x, u * TAU),
    fx,
    1,
  );
}
function arc(k: Kit, path: V[], r: number | ((q: number) => number), color: number, fx: number, n = 14, m = 6) {
  k.tube(
    new T.CatmullRomCurve3(path.map((v) => new T.Vector3(...v))),
    typeof r === "number" ? () => r : r,
    color,
    fx,
    n,
    m,
  );
}
function eye(k: Kit, x: number, y: number, z: number, r: number, fx: number, rim = gold) {
  for (const d of [-1, 1]) {
    k.oval(d * x, y, z, r * 1.061, r * 2.291, r * 2.416, rim, fx, 12, 7);
    k.oval(d * (x + 0.281 * r), y, z + 0.105 * r, r * 0.897, r * 1.987, r * 1.949, black, fx, 12, 8);
    k.oval(d * (x + 0.672 * r), y + 0.337 * r, z + 0.518 * r, r * 0.217, r * 0.473, r * 0.431, 0xfffdf4, fx, 8, 5);
  }
}
function turtle(k: Kit) {
  const shell = 0x315441,
    cream = 0xffe892,
    scale = 0x53683d,
    moss = 0x85af73;
  const rand = dice(891);
  k.oval(0, -0.074, 0, 1.21, 0.409, 1.639, cream, sea.shell, 28, 14);
  k.oval(0, 0.038, -0.051, 1.376, 0.663, 1.785, shell, sea.shell, 38, 22);
  const point = (a: number, r: number, h: number): V => [
    0.686 * r * cos(a),
    0.04 + 0.335 * sqrt(1 - r * r) + h,
    -0.051 + 0.895 * r * sin(a),
  ];
  let first = 0.0;
  for (const [outer, count, offset] of [
    [0.311, 4, 0],
    [0.69, 8, 0.5],
    [0.921, 12, 0],
    [0.998, 28, 0.125],
  ]) {
    for (let i = 0; i < count; i++) {
      const a = (TAU * (i + offset)) / count,
        w = TAU / count;
      const shade = tone(count > 15 ? 0xe1b547 : rand() > 0.52 ? 0x8f934c : 0xbb8a3d, 0.897 + rand() * 0.265);
      k.sheet(
        9,
        6,
        (u, v) => {
          const cut = 0.051 + 0.066 * (2 * v - 1) ** 4;
          return point(
            a + w * mix(cut, 1 - cut, u),
            mix(first + 0.014, outer - 0.008, v),
            0.026 * pow(sin(PI * u) * sin(PI * v), 0.45) + 0.006,
          );
        },
        (u, v) => tone(shade, 0.879 + 0.214 * v + 0.164 * sin(38 * u) * sin(5 * v)),
        sea.shell,
        2,
      );
    }
    first = outer;
  }
  k.oval(0, -0.039, 0.731, 0.461, 0.352, 0.881, moss, sea.skin, 18, 11, -0.169);
  k.oval(0, 0.067, 1.081, 0.437, 0.427, 0.563, scale, sea.skin, 24, 15, -0.061);
  k.oval(0, -0.014, 1.148, 0.414, 0.236, 0.431, cream, sea.beak, 16, 10);
  k.oval(0, 0.016, 1.273, 0.325, 0.152, 0.257, 0xb6ae61, sea.beak, 16, 10, -0.127);
  k.oval(0, -0.037, 1.347, 0.215, 0.016, 0.087, shell, sea.beak, 14, 7);
  eye(k, 0.196, 0.11, 1.171, 0.051, sea.eye, 0xe2bd66);
  for (let i = 0; i < 61; i++) {
    const a = TAU * rand(),
      r = sqrt(rand()),
      dx = cos(a) * r,
      dz = sin(a) * r;
    const y = 0.057 + 0.219 * sqrt(1 - r * r);
    const size = rand() * 0.048 + 0.019;
    k.oval(
      0.214 * dx,
      y + 0.01,
      1.071 + 0.269 * dz,
      size,
      0.026,
      size * 0.965,
      rand() > 0.4 ? 0xb7bd65 : 0xb69049,
      sea.skin,
      6,
      4,
    );
  }
  for (const d of [-1, 1]) {
    k.oval(0.072 * d, 0.091, 1.348, 0.021, 0.026, 0.031, ink, sea.beak, 6, 5);
    k.oval(d * 0.417, -0.131, -0.751, 0.252, 0.109, 0.565, scale, sea.skin, 14, 6, -0.08, -d * 0.57);
    k.sheet(
      18,
      14,
      (u, v) => {
        const span = 0.409 * sqrt(sin(v * PI)) * (1.263 - v * 0.678);
        const a = TAU * u;
        return [
          d * (0.363 + 0.966 * v),
          -0.093 - 0.19 * v + 0.214 * v * v - 0.081 * span * sin(a) * d,
          0.313 + 0.16 * sin(v * PI) - 0.812 * v * v + span * cos(a),
        ];
      },
      (u, v) =>
        (Math.round(u * 18) + Math.round(v * 18)) % 5 === 1 ? 0xc9b658 : abs(u - 0.5) < 0.093 ? cream : 0x437051,
      sea.flipper,
      2,
    );
    for (let i = 0; i < 22; i++) {
      const a = i * 0.576 + rand(),
        q = rand();
      k.oval(0.496 * d, -0.088 + 0.087 * cos(a), 0.791 * q - 0.414, 0.126, 0.111, 0.073, 0xaaad52, sea.skin, 6, 4);
    }
  }
  k.rod([0, -0.081, -0.697], [0, -0.213, -1.06], 0.077, moss, sea.skin, 9, 0.012);
}
function fork(k: Kit, z: number, h: number, w: number, tip: number, col: number, fx: number, sweep = 0.3) {
  for (const d of [-1, 1]) {
    k.sheet(
      10,
      10,
      (u, v) => {
        const t = mix(0.1, 0.92, v);
        const dx = w * sin(u * PI) * sin(t * PI) * 0.241;
        return [d * dx, h * v, z - tip * v ** 1.731 + u * w * (0.107 + 0.841 * (1 - v) + sweep * sin(PI * v))];
      },
      (u, v) => tone(col, 0.843 + 0.136 * u + 0.271 * v),
      fx,
      2,
    );
  }
}
function sideFin(k: Kit, origin: V, tip: V, depth: number, paint: number, fx: number) {
  for (const d of [-1, 1]) {
    k.sheet(
      11,
      14,
      (u, v) => {
        const width = sin(PI * (0.364 + 0.636 * v)) * depth;
        return [
          d * mix(origin[0], tip[0], v),
          mix(origin[1], tip[1], v) + sin(u * PI) * 0.126 * width,
          mix(origin[2], tip[2], v) + width * (u - 0.5) - depth * 0.214 * sin(v * PI),
        ];
      },
      (u, v) => tone(paint, 0.881 + 0.178 * u + 0.24 * v),
      fx,
      2,
    );
  }
}
export function damselfish(k: Kit, paint: number, stripe: number, accent: number, id = 0) {
  const fx = id === 0 ? sea.fish : sea.school;
  const body = (y: number, z: number) => {
    if (id === 0) {
      const band = Math.min(abs(z + 0.226 + 0.024 * y), abs(z + 0.028 + 0.035 * y), abs(z - 0.166 + 0.049 * y));
      if (band < 0.026) return 0xfff5de;
      if (band < 0.046) return ink;
      return y > -0.5 ? paint : 0xffc765;
    }
    return id === 1
      ? y > 0.47
        ? accent
        : y < -0.38
          ? ice
          : paint
      : id === 2
        ? sin(z * 28) > 0.23
          ? stripe
          : paint
        : abs(y - 0.224) < 0.161
          ? stripe
          : y > -0.214
            ? paint
            : accent;
  };
  shape(
    k,
    [
      [-0.331, 0, 0.026, 0.052],
      [-0.211, 0, 0.061, 0.091],
      [-0.076, 0.0, 0.091, 0.173],
      [0.081, 0, 0.103, 0.184],
      [0.193, 0.006, 0.074, 0.12],
      [0.304, 0.006, 0.009, 0.02],
    ],
    body,
    id === 0 ? sea.clown : fx,
    id === 0 ? 28 : 9,
    id === 0 ? 6 : 2,
  );
  k.sheet(
    8,
    9,
    (u, v) => [
      0.011 * cos(PI * u),
      0.147 * (2 * u - 1) * (0.29 + 0.73 * v),
      -0.277 + v * (-0.171 - 0.053 * sin(PI * u)),
    ],
    (u, v) => (v > 0.861 || abs(u - 0.5) > 0.425 ? stripe : accent),
    fx,
    2,
  );
  k.sheet(
    7,
    4,
    (u, v) => [0.0, 0.126 + (v * 0.099 + 0.014) * sin(PI * u) + u * 0.051, -0.216 + 0.389 * u],
    (_, v) => (v > 0.75 ? stripe : accent),
    fx,
    2,
  );
  sideFin(k, [0.057, -0.035, 0.101], [0.209, -0.108, -0.078], 0.145, accent, fx);
  if (!id) eye(k, 0.076, 0.043, 0.201, 0.0261, fx, 0xffb347);
  else for (const d of [-1, 1]) k.oval(0.074 * d, 0.04, 0.199, 0.012, 0.047, 0.047, ink, fx, 5, 3);
}
function manta(k: Kit) {
  const navy = 0x1b4261;
  const rad = (x: number, z: number) => sqrt(Math.max(0.0, 1 - x * x * 0.145 - z * z * 0.57));
  for (const d of [-1, 1]) {
    k.sheet(
      40,
      28,
      (u, v) => {
        const x = 2.718 * u;
        const width = 2.284 * (1 - u) ** 0.753 + 0.043;
        const z = (v - 0.5) * width - 0.737 * u ** 2;
        const h = 0.324 * (1 - u) ** 3 * rad(x, z) + 0.069 * sin(PI * v);
        return [d * x, h * sin(PI * v), z];
      },
      (u, v) =>
        v > 0.889 - u * 0.313 && u < 0.238 && v < 0.961 - u * 0.316 ? ice : tone(navy, 1 - 0.31 * u + 0.21 * v),
      sea.ray,
      2,
    );
    k.sheet(
      28,
      12,
      (u, v) => {
        const height = 0.243 * (1 - u) ** 5 + 0.02;
        return [
          d * 2.718 * u,
          -sin(v * PI) * height - 0.016,
          (v - 0.5) * (2.284 * (1 - u) ** 0.753 + 0.043) - 0.737 * u * u,
        ];
      },
      (u, v) => (v > 0.21 && v < 0.961 && u < 0.916 ? 0xd1f1ef : navy),
      sea.ray,
      2,
    );
    arc(
      k,
      [
        [0.39 * d, 0.052, 0.693],
        [0.451 * d, 0.129, 1.077],
        [0.332 * d, 0.113, 1.39],
        [0.264 * d, 0.068, 1.508],
      ],
      (v) => 0.176 - 0.124 * v,
      navy,
      sea.ray,
      15,
      12,
    );
    k.oval(0.44 * d, 0.082, 1.029, 0.21, 0.167, 0.42, 0xadcbd4, sea.ray, 15, 8);
    for (let i = 0; i < 5; i++) k.oval(0.214 * d, -0.212, 0.531 - i * 0.116, 0.193, 0.068, 0.046, navy, sea.ray, 9, 5);
  }
  k.oval(0, 0.011, 0.891, 0.893, 0.395, 0.567, navy, sea.ray, 21, 9);
  k.oval(0, -0.071, 1.124, 0.673, 0.157, 0.143, black, sea.ray, 15, 6);
  eye(k, 0.519, 0.106, 1.054, 0.049, sea.ray);
  arc(
    k,
    [
      [0, 0.026, -0.739],
      [0, 0.132, -1.11],
      [0.11, 0.134, -2.016],
      [0.194, 0.042, -3.114],
      [0.416, -0.37, -3.95],
    ],
    (q) => 0.064 - 0.059 * q,
    navy,
    sea.ray,
    26,
    8,
  );
  fork(k, -1.282, 0.357, 0.39, 0.19, navy, sea.ray);
}
function dolphin(k: Kit) {
  const blue = 0x39819e;
  shape(
    k,
    [
      [-1.371, 0.061, 0.031, 0.064],
      [-1.092, 0.084, 0.079, 0.124],
      [-0.53, 0.027, 0.171, 0.246],
      [0.072, 0, 0.298, 0.312],
      [0.469, 0.027, 0.282, 0.294],
      [0.758, 0.073, 0.203, 0.211],
      [0.91, 0.081, 0.049, 0.061],
    ],
    (y, z) => (y < -0.241 + 0.253 * sin(z * 3.17) ? ice : y < 0.431 ? (0.5 < z ? 0x26465e : 0x68c0cc) : blue),
    sea.dolphin,
  );
  k.oval(0, 0.001, 0.9, 0.189, 0.139, 0.713, 0x7ec4d2, sea.dolphin, 21, 9, -0.051);
  k.oval(0, -0.041, 0.929, 0.154, 0.094, 0.593, ice, sea.dolphin, 16, 8, -0.051);
  eye(k, 0.241, 0.059, 0.623, 0.026, sea.dolphin, ink);
  sideFin(k, [0.196, -0.091, 0.374], [0.58, -0.421, -0.13], 0.244, blue, sea.dolphin);
  sideFin(k, [0, 0.064, -1.331], [0.447, 0.141, -1.543], 0.287, blue, sea.tail);
  fork(k, -0.396, 0.54, 0.443, 0.135, blue, sea.dolphin, 0.1);
}
function whaleShark(k: Kit) {
  const fx = sea.shark,
    blue = 0x26627b;
  shape(
    k,
    [
      [-4.338, 0.076, 0.17, 0.228],
      [-3.678, 0.134, 0.283, 0.396],
      [-2.41, 0.076, 0.521, 0.678],
      [-0.811, 0, 0.721, 0.923],
      [1.219, 0.031, 0.997, 1.046],
      [2.197, -0.021, 1.048, 0.963],
      [3.046, -0.086, 0.98, 0.741],
      [3.936, -0.243, 0.721, 0.214],
      [4.083, -0.274, 0.419, 0.016],
    ],
    (y, z) => (y < -0.417 ? (0.734 < z ? 0xe3eed2 : 0xa9cacf) : y < -0.261 ? 0x657e8e : blue),
    fx,
    44,
    7,
  );
  k.oval(0, -0.303, 3.961, 1.359, 0.18, 0.274, ink, fx, 19, 9);
  k.oval(0, -0.403, 3.834, 1.351, 0.186, 0.424, 0xe2deb4, fx, 20, 9);
  for (const d of [-1, 1]) {
    for (let i = 0; i < 5; i++) {
      const z = 1.614 + i * 0.164;
      arc(
        k,
        [
          [0.86 * d, 0.531, z],
          [1.046 * d, 0.126, z - 0.126],
          [0.982 * d, -0.374, z - 0.21],
        ],
        0.031,
        ink,
        fx,
        11,
        6,
      );
    }
    for (let j = 0; j < 3; j++)
      arc(
        k,
        [
          [0.161 * d, 0.24, -4.12],
          [0.541 * d, 0.378, -1.736],
          [0.732 * d, 0.619, -0.1],
          [0.793 * d, 0.683, 1.24],
        ].map(([x, y, z]) => [x * (1 - j * 0.16), y + 0.073 * j, z]),
        (q) => 0.091 * sin(PI * q),
        0x53949f,
        fx,
        17,
        7,
      );
  }
  eye(k, 0.941, 0.036, 3.132, 0.089, fx, 0x8cbacc);
  sideFin(k, [0.752, -0.211, 0.913], [2.229, -0.731, -0.667], 1.239, blue, fx);
  sideFin(k, [0.512, -0.296, -1.791], [1.173, -0.455, -2.581], 0.763, blue, fx);
  fork(k, -1.116, 2.091, 1.62, 0.593, blue, fx);
  fork(k, -3.381, 0.941, 0.767, 0.284, blue, fx);
  for (const d of [-1, 1]) fork(k, -4.75, d > 0 ? 2.371 : -1.457, 0.922, d > 0 ? 0.989 : 0.606, blue, fx, 0.14);
}

function lionfish(k: Kit) {
  const red = 0xb33631,
    cream = 0xffe1ba,
    fx = sea.fish;
  const band = (y: number, z: number) => (sin((z + 0.027 * cos(y * 6) - 0.041 * y) * 62.87) < 0.0 ? red : cream);
  shape(
    k,
    [
      [-0.533, 0.0, 0.019, 0.079],
      [-0.272, 0.023, 0.114, 0.18],
      [-0.061, 0.026, 0.183, 0.264],
      [0.241, 0.03, 0.204, 0.267],
      [0.361, -0.036, 0.173, 0.179],
      [0.473, -0.058, 0.041, 0.048],
    ],
    band,
    sea.lion,
    28,
    8,
  );
  eye(k, 0.183, 0.076, 0.281, 0.05, fx, 0xff9936);
  for (const d of [-1, 1]) {
    for (let j = 0; j < 11; j++) {
      const v = j / 10;
      const p: V = [d * 0.129, 0.011, 0.162],
        e: V = [d * (0.161 + 0.463 * sqrt(1 - v * v)), 0.313 - 0.716 * v, 0.083 - 0.541 * v];
      k.rod(p, e, 0.0141, cream, fx, 7, 0.0041);
      if (j < 10)
        k.sheet(
          4,
          22,
          (u, s) => {
            const h = v + 0.099 * u;
            const w = s * (0.924 - 0.126 * sin(u * PI));
            return [
              d * (0.129 + w * (0.032 + 0.463 * sqrt(1 - h * h))),
              0.011 + w * (0.302 - 0.716 * h),
              0.162 + w * (-0.079 - 0.541 * h),
            ];
          },
          (u, s) => (sin(14 * u) * cos(39 * s) > 0.37 ? 0x5b212b : s < 0.56 ? cream : 0xf76735),
          fx,
          2,
        );
    }
    k.rod([0.13 * d, 0.112, 0.266], [0.207 * d, 0.41, 0.391], 0.024, red, fx, 8, 0.006);
  }
  for (let i = 0; i < 13; i++) {
    const z = 0.224 - 0.048 * i;
    k.rod(
      [0.01, 0.131, z],
      [0.021 * sin(i), 0.617 - i * 0.018, z - 0.126],
      0.02,
      i % 2 ? 0xf66947 : cream,
      fx,
      8,
      0.006,
    );
    if (i < 12)
      k.sheet(
        2,
        8,
        (u, v) => [
          0.008 * sin(i + u),
          0.109 + v * (0.431 - 0.0171 * i - 0.044 * sin(PI * u)),
          z - 0.048 * u - 0.126 * v,
        ],
        (u, v) => (sin(v * 24 + u) > 0.5 ? red : cream),
        fx,
        2,
      );
  }
  k.sheet(
    16,
    12,
    (u, v) => [0, (u - 0.5) * (0.106 + 0.313 * v), -0.436 - 0.217 * v - 0.069 * sin(PI * u)],
    (u, v) => (cos(u * 26) * cos(v * 31) > 0.216 ? red : pink),
    fx,
    2,
  );
}
function horse(k: Kit) {
  const skin = 0xffb52d,
    coral = 0xf87821,
    fx = sea.skin;
  const path: V[] = [
    [0, 0.221, 0.057],
    [0, 0.143, -0.093],
    [0, 0.074, -0.08],
    [0, 0.035, 0.006],
    [0, -0.061, 0.047],
    [0, -0.162, -0.029],
    [0.012, -0.244, -0.073],
    [0.009, -0.332, -0.014],
    [0, -0.293, 0.079],
    [0, -0.247, 0.034],
    [0, -0.274, 0.009],
  ];
  arc(k, path, (t) => 0.013 + 0.039 * (1 - t) + 0.051 * expBump(t, 0.326, 0.127), skin, fx, 51, 16);
  const line = new T.CatmullRomCurve3(path.map((p) => new T.Vector3(...p)));
  for (let i = 1; i < 24; i++) {
    const u = i / 24,
      p = line.getPointAt(u),
      d = 0.029 + 0.091 * (1 - u) + 0.114 * expBump(u, 0.326, 0.127);
    k.oval(p.x, p.y, p.z, d, d * 0.79, d, coral, fx, 10, 7);
  }
  k.oval(0, 0.211, 0.051, 0.163, 0.142, 0.224, skin, fx, 19, 11, 0.37);
  k.rod([0, 0.181, 0.086], [0, 0.108, 0.25], 0.047, skin, fx, 15, 0.022);
  k.rod([0, 0.108, 0.25], [0, 0.105, 0.263], 0.031, coral, fx, 14, 0.029);
  eye(k, 0.078, 0.221, 0.09, 0.024, sea.eye, 0xffe4a6);
  for (let i = 0; i < 11; i++) {
    const t = i * 0.026,
      o = line.getPointAt(t);
    k.rod([0, o.y, o.z], [0, o.y + 0.092 * (1 - t * 3), o.z - 0.144], 0.027, i % 3 ? skin : 0xf66d32, fx, 7, 0.004);
  }
  k.sheet(
    15,
    8,
    (u, v) => [0.017 * cos(u * 33), 0.09 - 0.214 * u, -0.023 - 0.139 * v - 0.043 * sin(PI * u)],
    (_, v) => (v > 0.84 ? coral : 0xffed69),
    fx,
    2,
  );
}
function expBump(t: number, c: number, r: number) {
  return Math.exp(-(((t - c) / r) ** 2));
}
function octopus(k: Kit) {
  const coral = 0xef5638,
    scarlet = 0xaf2b41,
    apricot = 0xff8d56;
  k.oval(0, 0.261, -0.19, 0.912, 1.136, 1.051, coral, sea.skin, 26, 21, 0.513);
  k.oval(0, -0.051, 0.118, 0.743, 0.714, 0.679, apricot, sea.skin, 24, 17);
  eye(k, 0.264, 0.123, 0.296, 0.103, sea.eye, 0xffba39);
  const r = dice(217);
  for (let i = 0; i < 61; i++) {
    const a = r() * TAU,
      t = r() * 2.097 - 0.391,
      x = cos(a) * cos(t),
      y = sin(t),
      z = sin(a) * cos(t);
    k.oval(
      0.444 * x,
      0.266 + 0.476 * y - 0.171 * z,
      -0.211 + 0.249 * y + 0.451 * z,
      0.084,
      0.106,
      0.073,
      i % 3 ? 0xf99659 : scarlet,
      sea.skin,
      7,
      4,
    );
  }
  for (let i = 0; i < 8; i++) {
    const a = i * PI * 0.25;
    k.local(0, 0, 0, a, () => {
      const dy = cos(i * 8) * 0.221;
      const list: V[] = [
        [0, -0.061, 0.076],
        [0, -0.317, 0.339],
        [0.067, -0.437, 0.647],
        [0.168, -0.471 + dy, 0.887],
        [0.085, -0.441 + dy, 1.02],
        [0, -0.378 + dy, 1.133],
        [-0.079, -0.22 + dy, 1.067],
      ];
      arc(k, list, (u) => 0.162 * (1 - u) + 0.015, i % 2 ? 0xfa633a : coral, sea.octopus, 24, 11);
      const path = new T.CatmullRomCurve3(list.map((q) => new T.Vector3(...q)));
      for (let j = 1; j < 13; j++) {
        const t = j / 14,
          o = path.getPointAt(t),
          s = 1 - t;
        k.oval(o.x - 0.064 * s, o.y - 0.164 * s, o.z, 0.119 * s, 0.076 * s, 0.126 * s, 0xffd39c, sea.octopus, 7, 4);
      }
    });
  }
}
export function jelly(k: Kit, main = true) {
  const blue = main ? 0x70d8ff : 0x8c89e8,
    glow = main ? 0xffbfd6 : 0x7afee6;
  k.sheet(
    main ? 64 : 23,
    main ? 21 : 8,
    (u, v) => {
      const a = TAU * u,
        r = 0.782 * pow(sin(v * PI * 0.599), 0.817);
      return [sin(a) * r, 0.137 + 0.662 * cos(v * PI * 0.61) + 0.052 * cos(12 * a) * v * v, cos(a) * r];
    },
    (u, v) => (v > 0.86 || cos(u * TAU * 12) > 0.94 ? glow : tone(blue, 0.72 + 0.196 * cos(4 * u * TAU) + 0.233 * v)),
    sea.jelly,
    2,
  );
  k.oval(0, 0.16, 0, 1.29, 0.521, 1.29, blue, sea.jelly, 16, 7);
  for (let j = 0; j < (main ? 22 : 11); j++) {
    const a = (TAU * j) / (main ? 22 : 11),
      small = j % 3 > 0,
      r = small ? 0.579 : 0.342;
    const w = small ? 1.5 : 0.931;
    k.local(0, 0, 0, a, () => {
      const len = w + 0.431 * sin(6.713 * j);
      k.sheet(
        4,
        main ? 26 : 12,
        (u, t) => [
          (u - 0.5) * (small ? 0.037 : 0.163) * (1 - 0.716 * t) + 0.124 * sin(9 * t + a),
          0.151 - len * t,
          r + 0.113 * cos(8 * t + a),
        ],
        (_, v) => tone(j % 2 ? blue : glow, 1.19 - v * 0.714),
        sea.tentacle,
        2,
      );
    });
  }
}
function sunfish(k: Kit) {
  const shade = 0x385775,
    pearl = 0xd2e3e4,
    fx = sea.skin;
  shape(
    k,
    [
      [-1.079, -0.023, 0.041, 0.39],
      [-0.812, 0.0, 0.146, 0.638],
      [-0.336, 0.0, 0.309, 0.783],
      [0.326, 0.01, 0.397, 0.76],
      [0.809, 0.034, 0.272, 0.441],
      [1.111, 0.024, 0.048, 0.088],
    ],
    (y, z) => (y < -0.491 ? pearl : y > 0.691 || z < -0.911 ? shade : tone(0x80b6c7, 1 - 0.291 * y)),
    fx,
  );
  for (const d of [-1, 1]) {
    fork(k, -0.746, d * 1.716, 0.814, 0.202, shade, fx, 0.256);
    k.oval(0.291 * d, 0.016, 0.291, 0.219, 0.464, 0.736, 0xa9c8ca, fx, 16, 9);
  }
  sideFin(k, [0.388, -0.079, 0.164], [0.741, 0.057, -0.264], 0.213, shade, fx);
  eye(k, 0.313, 0.141, 0.716, 0.077, sea.eye, 0x96b8db);
  k.oval(0, 0, 1.049, 0.279, 0.213, 0.251, 0x749aa6, fx, 13, 7);
  k.oval(0, 0.01, 1.167, 0.113, 0.103, 0.033, ink, fx, 9, 5);
}
export const exhibits = [
  turtle,
  (k: Kit) => damselfish(k, 0xff6728, ink, 0xff9638),
  manta,
  lionfish,
  dolphin,
  horse,
  octopus,
  jelly,
  sunfish,
  whaleShark,
];
