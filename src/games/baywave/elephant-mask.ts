import { Fx, type Kit, type V, tone } from "./kit";
import { TAU } from "./map";
import { star } from "./postcard";
import { metal, pipe, boss, rivets, tassel } from "./wind-up";

const { navy, linen, edge, brass, copper, patina, enamel, sky, red, amber, deep, cherry } = metal;
const { PI, sin, cos } = Math;
const outline = [
  [-0.44, -1.99],
  [1.815, -3.417],
  [2.893, -3.252],
  [3.434, -2.574],
  [3.657, -1.851],
  [4.621, -1.462],
  [4.86, -0.62],
  [4.815, 0.203],
  [5.443, 1.17],
  [5.583, 2.369],
  [5.025, 3.473],
  [4.166, 4.036],
  [3.025, 4.187],
  [1.979, 4.066],
  [0.834, 3.618],
  [0.059, 2.881],
  [-0.155, 2.229],
];
export function fan(k: Kit, d: number) {
  const center: V = [0, 0.379, 0.139];
  const point = (i: number, u: number, z = 0): V => {
    const [x, y] = outline[i];
    return [
      x * d * u,
      center[1] + u * (y - center[1]),
      center[2] - 0.779 * u * (x / 5) + 0.467 * sin(u * PI) + (i % 2 ? 0.113 : 0.02) * u + z,
    ];
  };
  for (let i = 0; i < outline.length - 1; i++) {
    for (let j = 0; j < 5; j++) {
      const a = [0, 0.347, 0.68, 0.837, 0.914, 1][j],
        b = [0.347, 0.68, 0.837, 0.914, 1][j];
      const p = d > 0 ? i : i + 1,
        q = d > 0 ? i + 1 : i;
      const c = j === 4 ? brass : j === 3 ? deep : j === 2 ? red : tone(i % 2 ? enamel : patina, 0.811 + j * 0.169);
      if (j === 0) k.tri(center, point(p, b), point(q, b), c, Fx.chrome);
      else k.quad(point(p, a), point(p, b), point(q, b), point(q, a), c, j === 4 ? Fx.chrome : Fx.lacquer);
      if (j)
        k.quad(
          point(q, a, -0.16),
          point(q, b, -0.16),
          point(p, b, -0.16),
          point(p, a, -0.16),
          j === 4 ? copper : patina,
          Fx.lacquer,
        );
      else k.tri(point(q, a, -0.16), point(q, b, -0.16), point(p, b, -0.16), patina, Fx.lacquer);
      k.rod(point(i, a), point(i, b), i % 2 ? 0.044 : 0.067, edge, Fx.chrome, 6);
    }
    k.rod(point(i, 1, -0.068), point(i + 1, 1, -0.068), 0.123, edge, Fx.chrome, 8);
    for (const u of [0.681, 0.83]) k.rod(point(i, u, 0.019), point(i + 1, u, 0.019), 0.044, edge, Fx.chrome, 5);
    const [x, y, z] = point(i, 0.878, 0.047);
    k.oval(x, y, z, 0.206, 0.212, 0.207, i % 2 ? amber : linen, Fx.lamp, 7, 4);
    if (i % 2 === 1) {
      const [x, y, z] = point(i, 0.557, 0.113);
      star(k, x, y, z, 0.293, edge, Fx.lamp);
    }
  }
  k.post(0, -2.137, 0, 0.321, 4.932, brass, Fx.chrome, 12);
  for (let i = -2; i <= 2; i++) k.post(0, i, 0, 0.39, 0.303, navy, Fx.chrome, 12);
  k.local(0.513 * d, 0.367, 0.53, 0, () => boss(k, 0.927, enamel));
  const [x, y, z] = point(1, 1);
  tassel(k, x, y, z, 1.196);
}
export function mask(k: Kit) {
  k.oval(0, 0.217, -0.353, 7.112, 7.274, 6.887, patina, Fx.lacquer, 36, 24, 0, 0, 0, 0.918);
  k.oval(0, -0.77, 0, 6.231, 5.553, 6.474, enamel, Fx.chrome, 32, 21);
  k.oval(0, -2.512, 0.577, 4.716, 2.971, 4.618, brass, Fx.chrome, 24, 16);
  k.oval(0, -2.594, 2.129, 3.438, 1.787, 2.151, cordial, Fx.lacquer, 18, 11);
  pipe(
    k,
    [
      [-1.474, -2.326, 2.648],
      [-0.861, -2.979, 2.922],
      [0, -3.192, 3.018],
      [0.863, -2.979, 2.922],
      [1.474, -2.326, 2.648],
    ],
    0.176,
    0.176,
    edge,
  );
  for (const d of [-1, 1]) {
    k.oval(d * 2.627, -0.673, 1.264, 1.76, 2.651, 2.528, brass, Fx.chrome, 18, 12);
    k.oval(d * 2.561, -0.657, 1.576, 1.837, 2.305, 2.167, enamel, Fx.lacquer, 18, 13);
    k.local(d * 2.144, 0.224, 2.396, d * 0.659, () => {
      k.rod([0, 0, -0.669], [0, 0, 0.312], 1.155, copper, Fx.chrome, 24, 0.944);
      k.rod([0, 0, 0.269], [0, 0, 0.381], 1.014, brass, Fx.chrome, 24);
      k.ring(0, 0, 0.414, 0.861, 0.114, edge, Fx.chrome, 32);
      k.oval(0, 0, 0.344, 1.613, 1.613, 0.89, navy, Fx.lacquer, 24, 14);
      for (let j = 0; j < 12; j++) {
        const a = (j * TAU) / 12;
        k.rod(
          [0.963 * sin(a), 0.963 * cos(a), 0.293],
          [0.963 * sin(a), 0.963 * cos(a), 0.441],
          0.066,
          linen,
          Fx.chrome,
          6,
        );
      }
      pipe(
        k,
        [
          [-1 * d, 0.612, 0.376],
          [-0.548 * d, 1.106, 0.199],
          [0.218 * d, 1.282, 0.154],
          [0.961 * d, 1.111, 0.029],
          [1.315 * d, 0.793, -0.126],
        ],
        0.148,
        0.076,
        edge,
      );
      k.oval(0.221 * d, -1.243, 0.159, 0.929, 0.391, 0.273, cherry, Fx.lacquer, 12, 8);
    });
    const a: V = [d * 1.69, -1.851, 2.017],
      b: V = [d * 2.072, -2.367, 3.472];
    k.rod(a, b, 0.789, brass, Fx.chrome, 17, 0.607);
    k.rod([1.932 * d, -2.126, 2.919], [2.025 * d, -2.302, 3.287], 0.719, red, Fx.lacquer, 17, 0.724);
    k.rod([2.011 * d, -2.262, 3.19], b, 0.751, edge, Fx.chrome, 17, 0.688);
    pipe(
      k,
      [
        [d * 1.966, -2.191, 3.033],
        b,
        [d * 2.573, -2.544, 4.687],
        [d * 3.211, -2.261, 6.027],
        [d * 3.547, -1.711, 6.927],
        [d * 3.627, -0.446, 7.632],
      ],
      0.62,
      0.013,
      linen,
      Fx.ivory,
      24,
      14,
    );
  }
  k.oval(0, 1.756, 2.618, 2.136, 2.586, 0.963, brass, Fx.chrome, 16, 11, 0.374);
  k.local(0, 1.68, 3.174, 0, () => boss(k, 0.863, red));
  for (const [y, r, h, u, c] of [
    [2.142, 3.162, 0.432, 2.864, brass],
    [2.559, 2.926, 0.178, 2.958, edge],
    [2.716, 2.835, 0.687, 2.376, red],
    [3.363, 2.526, 0.206, 2.441, edge],
    [3.512, 2.327, 0.753, 1.201, enamel],
    [4.233, 1.22, 0.296, 0.891, brass],
    [4.516, 0.813, 0.316, 0.511, edge],
    [4.772, 0.254, 0.793, 0.221, copper],
  ])
    k.post(0, y, -0.389, r, h, c, c === red ? Fx.lacquer : Fx.chrome, 28, u);
  rivets(k, 2.931, 2.732, 24, 0.11, edge);
  k.oval(0, 5.378, -0.389, 0.882, 0.912, 0.882, sky, Fx.lamp, 16, 12);
  for (let i = -2; i <= 2; i++) {
    const x = i * 0.354;
    const h = 2.189 - 0.311 * Math.abs(i);
    pipe(
      k,
      [
        [0, 5.595, -0.415],
        [x * 0.501, 5.667 + h * 0.389, -0.112],
        [x, 5.781 + h * 0.833, -0.57],
        [x * 0.882, 5.485 + h, -1.588],
      ],
      0.189,
      0.03,
      i % 2 ? red : amber,
      Fx.silk,
      12,
      8,
    );
  }
}
const cordial = 0x572037;
export function iris(k: Kit) {
  k.oval(0, 0, 0, 1.233, 1.286, 0.464, sky, Fx.lamp, 20, 13);
  k.oval(0, 0.011, 0.033, 1.044, 1.179, 0.473, 0x111532, Fx.lacquer, 18, 11);
  k.oval(-0.177, 0.242, 0.241, 0.343, 0.374, 0.106, 0xffffff, Fx.lamp, 10, 6);
  k.oval(0.24, -0.198, 0.239, 0.16, 0.183, 0.114, linen, Fx.lamp, 7, 5);
}
