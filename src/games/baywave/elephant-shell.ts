import { Fx, type Kit, tone, type V } from "./kit";
import { TAU } from "./map";
import { star } from "./postcard";
import { metal, pipe, boss, rivets, tassel } from "./wind-up";

const { edge, brass, copper, navy, linen, amber, patina, enamel, deep, sky, red, cherry } = metal;
const { sin, cos, PI, sqrt } = Math;
export const footX = 3.634,
  footZ = 3.896,
  shoulders = 10.741,
  neck = 5.737;

function foot(k: Kit, d: number) {
  for (const [y, h, r, u, c, f] of [
    [0.019, 0.133, 1.946, 1.946, navy, Fx.rubber],
    [0.139, 0.179, 1.972, 1.869, brass, Fx.chrome],
    [0.281, 0.765, 1.864, 1.523, copper, Fx.chrome],
    [0.511, 0.517, 1.793, 1.578, patina, Fx.lacquer],
    [0.985, 0.131, 1.644, 1.571, edge, Fx.chrome],
    [1.111, 0.422, 1.488, 1.387, enamel, Fx.lacquer],
    [1.451, 0.226, 1.536, 1.465, brass, Fx.chrome],
    [1.664, 1.521, 1.113, 0.997, deep, Fx.chrome],
    [2.897, 0.839, 1.487, 1.313, copper, Fx.chrome],
    [2.832, 0.18, 1.529, 1.534, edge, Fx.chrome],
    [3.341, 0.167, 1.465, 1.443, brass, Fx.chrome],
    [3.767, 2.983, 1.329, 1.744, patina, Fx.lacquer],
    [4.053, 0.434, 1.476, 1.521, enamel, Fx.chrome],
    [4.455, 0.119, 1.541, 1.541, edge, Fx.chrome],
    [5.652, 0.519, 1.76, 1.721, brass, Fx.chrome],
  ])
    k.post(0, y, 0, r, h, c, f, 24, u);
  for (let i = -2; i <= 2; i++) {
    const a = i * 0.56;
    k.local(sin(a) * 1.636, 0.483, cos(a) * 1.636, a, () => {
      k.oval(0, 0, 0, 0.935, 0.992, 0.574, edge, Fx.chrome, 10, 8, -0.411, 0, 0, 0.77);
      k.oval(0, 0.007, 0.057, 0.773, 0.869, 0.597, linen, Fx.ivory, 10, 8, -0.434, 0, 0, 0.77);
    });
  }
  for (let i = 0; i < 7; i++)
    k.post(0, 1.702 + 0.172 * i, 0, 1.2 - 0.011 * i, 0.081, i % 2 ? navy : brass, Fx.chrome, 16);
  for (let i = 0; i < 8; i++) {
    const a = (i * PI) / 4;
    k.local(sin(a) * 1.323, 0, cos(a) * 1.323, a, () => {
      k.post(0, 1.651, 0, 0.136, 1.237, edge, Fx.chrome, 8);
      k.post(0, 1.674, 0, 0.19, 0.566, copper, Fx.chrome, 10);
      k.post(0, 2.19, 0, 0.202, 0.102, navy, Fx.chrome, 9);
      k.post(0, 2.291, 0, 0.161, 0.044, sky, Fx.lamp, 9);
      k.rod([0, 4.226, 0.063], [0, 5.719, 0.277], 0.072, brass, Fx.chrome, 7);
    });
  }
  rivets(k, 1.262, 1.451, 18, 0.082, edge);
  rivets(k, 3.175, 1.457, 16, 0.088);
  k.oval(0, 3.697, 0, 2.99, 2.47, 2.973, deep, Fx.chrome, 18, 10);
  for (const sign of [-1, 1])
    k.local(1.461 * sign, 3.661, 0, (sign * PI) / 2, () => boss(k, 0.795, sign === d ? red : navy));
  k.oval(0, 7.113, 0, 3.884, 5.566, 4.782, copper, Fx.chrome, 20, 14);
}

function saddle(k: Kit) {
  const point = (a: number, z: number, offset: number): V => {
    const r = sqrt(1 - ((z + 0.384) / 7.621) ** 2);
    return [(5.079 * r + offset) * sin(a), 9.036 + (4.714 * r + offset) * cos(a), z];
  };
  const width = 5.776;
  const limit = (q: number) => 1.064 - 0.202 * q * q + 0.088 * sin(5 * PI * (q + 1));
  for (let j = 0; j < 30; j++) {
    const a0 = (2 * j) / 30 - 1,
      b0 = a0 + 2 / 30;
    for (let i = -9; i < 9; i++) {
      const p = (q: number, h: number) => point((h / 9) * limit(q), q * width - 0.711, 0.223);
      const edgeCol = i === -9 || i === 8;
      k.quad(p(a0, i), p(b0, i), p(b0, i + 1), p(a0, i + 1), edgeCol ? red : j % 2 ? 0xb52040 : 0xe53c32, Fx.brocade);
    }
    for (const d of [-1, 1]) {
      for (const [w, r, c] of [
        [0.991, 0.089, edge],
        [0.866, 0.053, linen],
      ]) {
        const at = (q: number) => point(d * w * limit(q), q * width - 0.711, 0.266);
        k.rod(at(a0), at(b0), r, c, Fx.chrome, 7);
      }
      const [x, y, z] = point(d * limit(a0), a0 * width - 0.711, 0.241);
      if (j % 3 === 2) tassel(k, x, y, z, 0.761, j % 2 ? amber : red);
    }
  }
  for (const d of [-1, 1]) {
    const p = (i: number) => point((i / 9) * limit(d), d * width - 0.711, 0.234);
    for (let i = -9; i < 9; i++) k.rod(p(i), p(i + 1), 0.077, edge, Fx.chrome, 6);
  }
}
function backPlate(k: Kit) {
  k.rod([0, 0, -1.312], [0, 0, 0.124], 2.153, brass, Fx.chrome, 26);
  k.rod([0, 0, 0.111], [0, 0, 0.21], 1.947, deep, Fx.lacquer, 26);
  for (let i = 0; i < 18; i++) {
    const a = (i * TAU) / 18;
    k.rod([1.48 * sin(a), 1.48 * cos(a), 0.229], [1.81 * sin(a), 1.81 * cos(a), 0.229], 0.065, edge, Fx.chrome, 6);
  }
  k.ring(0, 0, 0.246, 1.427, 0.061, amber, Fx.lamp, 29);
}
export function hull(k: Kit) {
  for (const d of [-1, 1]) {
    for (const f of [-1, 1]) k.local(d * footX, 0, f * footZ, 0, () => foot(k, d));
  }
  k.oval(0, 9.036, -0.384, 10.158, 9.428, 15.242, brass, Fx.chrome, 40, 24);
  for (let i = -4; i <= 4; i++) {
    const z = 1.424 * i - 0.384,
      r = sqrt(1 - ((z + 0.384) / 7.621) ** 2);
    const p = (a: number): V => [5.079 * r * sin(a), 9.036 + 4.714 * r * cos(a), z];
    for (let j = 0; j < 32; j++)
      k.rod(p((j * TAU) / 32), p(((j + 1) * TAU) / 32), i % 2 ? 0.059 : 0.099, i % 2 ? copper : edge, Fx.chrome, 6);
  }
  for (const d of [-1, 1]) {
    k.local(4.926 * d, 7.844, 0, (d * PI) / 2, () => {
      k.rod([0, 0, -1.039], [0, 0, 0.222], 2.212, navy, Fx.chrome, 32);
      k.rod([0, 0, 0.21], [0, 0, 0.289], 1.864, patina, Fx.lacquer, 32);
      k.ring(0, 0, 0.291, 1.598, 0.052, sky, Fx.lamp, 24);
      for (const f of [-1, 1]) {
        k.rod([3.219 * f, -1.376, -1.511], [3.219 * f, -1.376, 0.224], 1.41, deep, Fx.chrome, 24);
        k.rod([3.219 * f, -1.376, 0.211], [3.219 * f, -1.376, 0.293], 1.243, red, Fx.lacquer, 24);
        pipe(
          k,
          [
            [0.747 * f, 1.348, 0.083],
            [1.84 * f, 2.189, -0.013],
            [3.541 * f, 1.961, -0.295],
            [4.211 * f, 1.516, -0.779],
            [4.571 * f, -0.076, -1.497],
          ],
          0.13,
          0.13,
          copper,
        );
      }
    });
    for (const z of [-2.86, 2.86]) k.rod([3.07 * d, 5.187, z], [0, 5.082, z * 0.394], 0.156, navy, Fx.chrome, 8);
  }
  k.local(0, 8.638, -8.014, PI, () => backPlate(k));
  k.post(0, 4.016, 0, 1.728, 0.756, copper, Fx.chrome, 30, 2.217);
  k.post(0, 4.036, 0, 1.842, 0.141, edge, Fx.chrome, 30);
  k.oval(0, 4.033, 0, 3.102, 1.071, 3.102, linen, Fx.lamp, 28, 9);
  for (let i = 0; i < 8; i++) {
    const a = (i * TAU) / 8;
    pipe(
      k,
      [
        [0, 3.444, 0],
        [0.913 * sin(a), 3.548, 0.913 * cos(a)],
        [1.431 * sin(a), 3.753, 1.431 * cos(a)],
        [1.605 * sin(a), 4.048, 1.605 * cos(a)],
      ],
      0.042,
      0.042,
      brass,
      Fx.chrome,
      7,
      6,
    );
  }
  k.post(0, 3.397, 0, 0.276, 0.218, brass, Fx.chrome, 9);
  saddle(k);
}
export function canopy(k: Kit) {
  for (const [y, r, h, u, c, f] of [
    [12.698, 2.811, 0.716, 3.481, deep, Fx.lacquer],
    [13.404, 3.514, 0.183, 3.509, edge, Fx.chrome],
    [13.586, 3.348, 0.583, 3.298, red, Fx.lacquer],
    [14.134, 3.418, 0.172, 3.424, brass, Fx.chrome],
    [14.265, 3.125, 0.184, 3.104, deep, Fx.lacquer],
    [17.011, 2.814, 0.396, 3.644, brass, Fx.chrome],
    [17.394, 3.731, 0.158, 3.739, edge, Fx.chrome],
    [19.683, 0.724, 0.426, 0.403, edge, Fx.chrome],
    [20.096, 0.227, 0.383, 0.118, copper, Fx.chrome],
  ])
    k.post(0, y, 0, r, h, c, f, 30, u);
  rivets(k, 13.859, 3.326, 32, 0.127, edge);
  k.post(0, 14.313, 0, 0.378, 2.863, navy, Fx.chrome, 18);
  for (let j = 0; j < 14; j++) {
    const a = (j * TAU) / 14;
    k.local(3.052 * sin(a), 0, 3.052 * cos(a), a, () => {
      k.post(0, 14.182, 0, 0.144, 2.993, edge, Fx.chrome, 9);
      k.post(0, 14.459, 0, 0.254, 0.631, patina, Fx.lacquer, 9, 0.163);
      k.post(0, 16.322, 0, 0.158, 0.622, patina, Fx.lacquer, 9, 0.311);
      for (const y of [15.076, 16.318]) k.post(0, y, 0, 0.197, 0.116, amber, Fx.chrome, 9);
      k.oval(0, 17.268, 0.587, 1.692, 1.447, 0.143, j % 2 ? red : patina, Fx.lacquer, 12, 8);
      star(k, 0, 17.172, 0.679, 0.542, linen, Fx.lamp, 5);
      tassel(k, 0, 16.623, 0.539, 0.673, j % 2 ? enamel : red);
    });
    const point = (i: number, j: number): V => {
      const u = j / 6,
        angle = (i * TAU) / 14,
        r = 0.38 + 3.348 * (1 - u * u) ** 0.74;
      return [r * sin(angle), 17.552 + 2.459 * u, r * cos(angle)];
    };
    for (let i = 0; i < 6; i++) {
      for (let n = 0; n < 3; n++) {
        const h = j + n / 3;
        k.quad(
          point(h, i),
          point(h + 1 / 3, i),
          point(h + 1 / 3, i + 1),
          point(h, i + 1),
          tone(j % 2 ? cherry : linen, 0.886 + 0.028 * i),
          Fx.silk,
        );
      }
      k.rod(point(j, i), point(j, i + 1), 0.068, brass, Fx.chrome, 6);
    }
  }
  k.oval(0, 20.54, 0, 0.677, 0.739, 0.677, amber, Fx.lamp, 16, 8);
  k.post(0, 20.876, 0, 0.211, 0.614, edge, Fx.chrome, 8, 0);
}
export function carillon(k: Kit) {
  k.post(0, 0, 0, 2.492, 0.166, red, Fx.lacquer, 24);
  for (let j = 0; j < 12; j++) {
    const a = (j * TAU) / 12;
    k.local(2.234 * sin(a), 0, 2.234 * cos(a), a, () => {
      const h = 1.117 + (0.916 * (j % 6)) / 5;
      k.post(0, 0.076, 0, 0.241, h, brass, Fx.chrome, 11, 0.184);
      k.post(0, 0.202, 0, 0.301, 0.129, amber, Fx.lamp, 11);
      k.post(0, h, 0, 0.2, 0.299, edge, Fx.chrome, 11, 0.389);
      k.post(0, h + 0.289, 0, 0.389, 0.018, navy, Fx.paint, 11);
      star(k, 0, h - 0.181, 0.229, 0.212, linen, Fx.lamp, 5);
    });
  }
}
export function key(k: Kit) {
  k.rod([0, 0, 0.067], [0, 0, 1.46], 0.426, brass, Fx.chrome, 12);
  k.rod([0, 0, 0.413], [0, 0, 0.851], 0.554, edge, Fx.chrome, 12);
  k.rod([-1.886, 0, 1.425], [1.886, 0, 1.425], 0.311, brass, Fx.chrome, 9);
  for (const d of [-1, 1]) {
    k.ring(d * 1.351, 0, 1.443, 0.958, 0.193, edge, Fx.chrome, 26);
    k.ring(d * 1.351, 0, 1.443, 0.741, 0.071, copper, Fx.chrome, 24);
    for (const f of [-1, 1]) k.oval(d * 1.351, 0.935 * f, 1.443, 0.556, 0.556, 0.556, amber, Fx.lamp, 8, 6);
  }
  k.local(0, 0, 1.683, 0, () => boss(k, 0.616, red));
}
export function tail(k: Kit) {
  pipe(
    k,
    [
      [0, 0, 0],
      [0, -0.289, 0.454],
      [0.049, -1.341, 0.793],
      [0.187, -2.207, 0.702],
    ],
    0.18,
    0.121,
    copper,
  );
  tassel(k, 0.187, -2.126, 0.702, 1.166);
}
