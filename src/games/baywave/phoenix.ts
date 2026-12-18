import { type Kit, Fx, type V } from "./kit";
import { cream } from "./scenery";

const { PI, sin } = Math;
const plum = 0x6c1530,
  ochre = 0xea4e26,
  navy = 0x212345,
  scarlet = 0xdd2736,
  saffron = 0xffa223,
  lime = 0xece657,
  jade = 0x1cb385,
  azure = 0x1e68ba;
const fire = [scarlet, ochre, saffron, lime, cream];
const silk = [navy, azure, jade, saffron, cream];
function line(k: Kit, curve: (t: number) => V, r: number, c: number, n = 12, fx = Fx.paint) {
  for (let i = 0; i < n; i++) k.rod(curve(i / n), curve((i + 1) / n), r, c, fx, 5, r, false);
}
function feather(k: Kit, spine: (t: number) => V, w: V, colors: number[], i: number) {
  const surface = (t: number, v: number): V => {
    const pt = spine(t);
    const width = (v - 0.5) * (0.277 + 0.769 * sin(PI * t) ** 0.682) * (1 - t ** 6);
    return [pt[0] + width * w[0], pt[1] + width * w[1], pt[2] + width * w[2]];
  };
  k.sheet(
    14,
    6,
    surface,
    (u, v) => {
      const band = u + 0.073 * sin(PI * v);
      if (band > 0.907) return colors[4];
      if (band > 0.846) return colors[0];
      if (band > 0.781) return colors[3];
      return colors[i % 3];
    },
    Fx.ricePaper,
  );
  for (const j of [0, 1]) line(k, (t) => surface(t, j), 0.021, navy);
  line(k, (t) => spine(t * 0.829), 0.019, saffron, 10, Fx.ricePaper);
}
function pinions(k: Kit, d: number) {
  for (let i = 0; i < 10; i++) {
    const q = i / 9;
    const r = 1.079 + 3.909 * q;
    const p = (t: number): V => [
      1.157 - 2.287 * q + t * (0.557 - 3.033 * q) - 1.131 * t * t,
      4.779 + t * (3.147 - 2.729 * q) + 0.834 * sin(PI * t) + 0.893 * t * t,
      d * (0.494 + t * (5.351 - 1.602 * q ** 2) + 0.134 * q + 0.791 * sin(PI * t) + 0.217 * r),
    ];
    feather(k, p, [1.471, 0.269, 0.457 * d], i % 4 ? fire : silk, 9 - i);
  }
  for (let i = 0; i < 9; i++) {
    const q = i / 8;
    feather(
      k,
      (t) => [
        1.131 - 2.391 * q + t * (0.524 - 1.983 * q) - 0.527 * t * t,
        4.766 + (2.254 - 1.514 * q) * t + 0.513 * sin(PI * t),
        d * (0.364 + t * 3.772 + 0.547 * sin(PI * t) + 0.291 * q),
      ],
      [1.29, 0.34, 0.121 * d],
      i % 3 ? fire : silk,
      i + 2,
    );
  }
  for (let i = 0; i < 7; i++) {
    const q = i / 6;
    feather(
      k,
      (t) => [
        1.629 - 2.513 * q - 0.628 * t * t,
        4.508 + 1.348 * t + 0.287 * sin(PI * t),
        d * (0.666 + 1.882 * t + 0.513 * sin(t * PI)),
      ],
      [1.133, 0.56, 0.081 * d],
      fire,
      i + 1,
    );
  }
}
function head(k: Kit) {
  k.oval(2.716, 6.561, 0, 1.998, 1.909, 1.732, ochre, Fx.ricePaper, 20, 12);
  k.oval(3.163, 6.184, 0, 1.432, 0.814, 1.672, saffron, Fx.ricePaper, 16, 9);
  k.rod([3.579, 6.614, 0], [4.837, 6.192, 0], 0.512, saffron, Fx.ricePaper, 11, 0.096);
  k.rod([4.803, 6.216, 0], [4.614, 5.787, 0], 0.121, saffron, Fx.ricePaper, 9, 0.011);
  k.rod([3.731, 6.227, 0], [4.629, 6.009, 0], 0.242, ochre, Fx.ricePaper, 8, 0.037);
  for (const d of [-1, 1]) {
    k.rod([3.763, 6.41, d * 0.412], [4.646, 6.131, d * 0.112], 0.032, plum, Fx.paint, 6);
    k.local(3.183, 6.786, d * 0.701, d > 0 ? 0.431 : PI - 0.431, () => {
      k.oval(0, 0, 0, 0.888, 0.636, 0.318, cream, Fx.ricePaper, 17, 8, 0, 0, -d * 0.416);
      k.rod([0, 0, 0.089], [0, 0, 0.19], 0.266, plum, Fx.paint, 18);
      k.rod([0.054 * d, 0, 0.187], [0.054 * d, 0, 0.217], 0.201, navy, Fx.lacquer, 14);
      k.oval(0.132 * d, 0.089, 0.225, 0.115, 0.114, 0.08, cream, Fx.neon, 9, 5);
      line(k, (t) => [d * (0.429 - 1.149 * t), 0.078 + 0.314 * t + 0.068 * sin(PI * t), 0.117], 0.079, plum);
    });
    for (let i = 0; i < 5; i++) {
      const u = i * 0.218;
      feather(
        k,
        (t) => [2.427 - (2.041 + u) * t, 6.912 + 1.429 * t - 0.987 * u + 0.52 * sin(PI * t), d * (0.429 + 0.66 * t)],
        [-0.147, 1.149, 0],
        i % 2 ? fire : silk,
        i + 1,
      );
    }
  }
  for (let i = -1; i <= 1; i++) {
    const at = (t: number): V => [2.823 - 0.849 * t, 7.241 + 1.317 * t - 0.083 * Math.abs(i), i * (0.277 + 0.515 * t)];
    line(k, at, 0.049, saffron, 8, Fx.ricePaper);
    k.oval(...at(1), 0.237, 0.379, 0.237, scarlet, Fx.ricePaper, 9, 6);
  }
}
export function phoenix(k: Kit) {
  k.oval(0, 4.343, 0, 5.421, 2.249, 2.346, scarlet, Fx.ricePaper, 24, 14, 0, 0, 0.327);
  k.oval(1.791, 5.311, 0, 3.182, 1.719, 1.888, ochre, Fx.ricePaper, 18, 11, 0, 0, 0.789);
  k.oval(2.191, 5.336, 0, 1.259, 2.465, 1.537, saffron, Fx.ricePaper, 18, 11, 0, 0, -0.564);
  for (const n of [-1, 1]) {
    pinions(k, n);
    k.rod([0.081, 2.187, 0.594 * n], [0.14, 3.914, 0.568 * n], 0.144, saffron, Fx.ricePaper, 9);
    for (let j = -1; j <= 1; j++)
      k.rod([0.069, 2.173, 0.615 * n], [1.185, 1.952, 0.68 * n + 0.318 * j], 0.124, saffron, Fx.ricePaper, 8, 0.039);
    k.rod([1.646, 1.854, n * 0.656], [-2.16, 2.039, n * 0.632], 0.339, plum, Fx.woodgrain, 11);
    for (let j = 0; j < 5; j++)
      k.oval(
        -1.327 + 0.681 * j,
        2.361,
        0.579 * n,
        0.479,
        1.211 + 0.274 * sin(4.172 * j),
        0.572,
        fire[j % 4],
        Fx.ricePaper,
        10,
        6,
        0,
        0,
        0.277,
      );
  }
  for (let i = -3; i <= 3; i++) {
    feather(
      k,
      (t) => [
        -1.341 - 5.286 * t + 0.107 * i * i * t,
        3.81 - 0.939 * sin(t * PI) + 1.08 * t * t + 0.363 * Math.abs(i) * t,
        0.132 * i + i * (0.896 * t + 0.261 * sin(PI * 2 * t)),
      ],
      [0.251, 0.419, 1.131],
      i % 2 ? fire : silk,
      i + 4,
    );
  }
  head(k);
}
