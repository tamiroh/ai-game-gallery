import { Fx, type Kit, type V, tone } from "./kit";
import { TAU } from "./map";
import { raisedLetters } from "./raised-letters";
import type { Grounds } from "./grounds";
import { star } from "./postcard";

const { cos, sin, PI } = Math;
const gold = 0xffb63b,
  brass = 0xd98534,
  sea = 0x15c4cd,
  azure = 0x1c77cc,
  blue = 0x164185,
  deep = 0x153058,
  cream = 0xffefd2,
  orange = 0xed6125;
function wing(k: Kit, d: number) {
  const p = (u: number, v: number): V => {
    const w = u * (1 - u);
    return [
      0.86 - 3.336 * u - 1.664 * (1 - 0.657 * u) * v,
      0.021 + 1.588 * u + 0.428 * v + 0.593 * w,
      d * (0.625 + 1.998 * u + 0.623 * w - 0.483 * v * u),
    ];
  };
  for (let i = 0; i < 7; i++) {
    for (let j = 0; j < 8; j++) {
      const c = j === 0 ? gold : j === 7 ? blue : j % 2 ? sea : azure;
      k.quad(
        p(i / 7, j / 8),
        p(i / 7, (j + 1) / 8),
        p((i + 1) / 7, (j + 1) / 8),
        p((i + 1) / 7, j / 8),
        tone(c, 0.766 + 0.051 * i),
        Fx.lacquer,
      );
    }
    for (const j of [0, 0.25, 0.5, 0.75, 1]) {
      k.rod(
        p(i / 7, j),
        p((i + 1) / 7, j),
        j === 0 ? 0.091 : 0.033,
        j === 0 ? brass : j === 1 ? cream : gold,
        j === 1 ? Fx.lamp : Fx.chrome,
        6,
        undefined,
        false,
      );
    }
  }
  k.rod(p(1, 0), p(1, 1), 0.071, gold, Fx.chrome, 7);
  k.oval(...p(1, 0), 0.31, 0.319, 0.312, cream, Fx.lamp, 9, 6);
}
function body(k: Kit) {
  const profile = [
    [-3.614, 0.234, 0.217, 0.26],
    [-2.884, 0.357, 0.346, 0.186],
    [-1.67, 0.717, 0.728, 0.078],
    [-0.099, 0.906, 0.914, 0.012],
    [1.259, 0.927, 0.977, 0.047],
    [2.357, 0.781, 0.827, 0.112],
    [3.012, 0.453, 0.521, 0.098],
    [3.297, 0.052, 0.054, 0.026],
  ];
  const p = (i: number, j: number): V => {
    const [x, h, w, y] = profile[i],
      a = (TAU * j) / 28;
    return [x, y + cos(a) * h, sin(a) * w];
  };
  for (let i = 0; i < profile.length - 1; i++)
    for (let j = 0; j < 28; j++) {
      const t = j < 14 ? j : 27 - j;
      const c = t < 2 ? blue : t < 5 ? azure : t < 7 ? sea : t === 7 ? gold : cream;
      k.quad(p(i, j), p(i, j + 1), p(i + 1, j + 1), p(i + 1, j), c, Fx.lacquer);
    }
  k.oval(3.294, 0.03, 0, 0.124, 0.136, 0.128, gold, Fx.chrome);
  for (const d of [-1, 1]) {
    k.oval(2.136, 0.294, 0.869 * d, 0.717, 0.743, 0.283, cream, Fx.lamp, 13, 9, 0.027, 0.175 * d);
    k.oval(2.217, 0.329, 0.963 * d, 0.511, 0.523, 0.179, deep, Fx.lacquer, 12, 9);
    k.oval(2.264, 0.423, 1.039 * d, 0.149, 0.154, 0.083, cream, Fx.lamp, 7, 5);
    k.rod([2.351, 0.094, d * 0.817], [2.929, -0.041, d * 0.558], 0.049, deep, Fx.chrome, 7);
    k.rod([2.929, -0.041, d * 0.558], [3.285, -0.028, 0.096 * d], 0.041, deep, Fx.chrome, 7);
    k.oval(1.396, 0.206, 0.947 * d, 0.131, 0.736, 0.111, blue, Fx.chrome, 8, 6, 0, 0, -0.237);
    wing(k, d);
    k.oval(-4.089, 0.391 + d * 0.681, 0, 0.927, 2.341, 0.293, orange, Fx.lacquer, 13, 9, 0, 0, 0.661 * d);
    k.oval(-3.866, 0.366 + d * 0.588, 0, 0.321, 2.194, 0.334, gold, Fx.lacquer, 11, 7, 0, 0, 0.714 * d);
    k.oval(-0.166, 0.827 * d, 0, 2.127, 0.282, 0.188, azure, Fx.lacquer, 13, 8, 0, 0, -0.365 * d);
  }
  k.oval(-3.458, 0.247, 0, 0.576, 0.573, 0.617, blue, Fx.lacquer, 12, 7);
}
function crest(k: Kit) {
  k.local(0.413, 10.42, 0, PI * 0.5, () =>
    k.pitch(0, -0.106, () => k.local(0, 0, 0, -PI * 0.5, () => k.scale(0.918, () => body(k)))),
  );
  k.post(0, 8.373, 0, 0.156, 1.556, brass, Fx.chrome, 9);
  for (const d of [-1, 1]) {
    k.post(d * 4.361, 8.159, 0, 0.406, 0.703, blue, Fx.lacquer, 10);
    k.box(d * 4.317, 8.756, 0, 0.706, 0.229, 1.732, brass, Fx.chrome);
    for (let n = 0; n < 3; n++) {
      const x = d * (0.327 + 0.484 * n);
      k.oval(x, 8.733, 0, 0.517, 1.789 - n * 0.142, 0.478, n % 2 ? azure : sea, Fx.lacquer, 8, 5, 0, 0, -d * 0.493);
      k.oval(x + d * 0.837, 9.145, 0, 0.36, 0.543, 0.357, cream, Fx.lamp, 8, 5, 0, 0, -d * 0.716);
    }
  }
  for (const z of [-0.622, 0.622])
    for (let i = 0; i < 22; i++) {
      const p = (j: number, r: number): V => [
        r * 1.104 * cos((PI * j) / 22),
        8.783 + r * 1.252 * sin((PI * j) / 22),
        z,
      ];
      k.rod(p(i, 4.071), p(i + 1, 4.071), 0.109, blue, Fx.lacquer, 8, 0.109, false);
      k.rod(p(i, 3.741), p(i + 1, 3.741), 0.067, gold, Fx.chrome, 7, 0.067, false);
      if (i % 2) k.oval(...p(i, 3.924), 0.273, 0.27, 0.279, cream, Fx.lamp, 8, 5);
      if (i % 2 === 0) k.rod(p(i, 3.741), p(i, 4.071), 0.044, brass, Fx.chrome, 6);
    }
}
function pylons(k: Kit) {
  for (const d of [-1, 1]) {
    const x = d * 5.781;
    k.post(x, 0.016, 0, 0.834, 0.269, deep, Fx.panel, 12);
    k.post(x, 0.244, 0, 0.681, 1.541, blue, Fx.lacquer, 12, 0.57);
    k.post(x, 1.712, 0, 0.491, 5.959, cream, Fx.lacquer, 14, 0.381);
    k.post(x, 1.682, 0, 0.588, 0.201, orange, Fx.lacquer, 14);
    k.post(x, 6.132, 0, 0.569, 1.477, blue, Fx.lacquer, 10, 0.453);
    for (const y of [0.523, 1.863, 5.763, 6.074])
      k.post(x, y, 0, y < 1 ? 0.718 : 0.544, 0.118, y < 1 ? brass : gold, Fx.chrome, 14);
    for (const f of [-1, 1]) {
      k.rod([x, 1.984, 0.36 * f], [x, 5.837, 0.341 * f], 0.117, sea, Fx.lamp, 8, 0.074);
      k.rod([x, 4.481, 0.095 * f], [x - d * 2.322, 6.167, 0.375 * f], 0.165, blue, Fx.chrome, 8);
      k.rod([x, 5.873, 0.228 * f], [d * 7.113, 7.892, 0.185 * f], 0.143, brass, Fx.chrome, 6);
    }
    for (let i = 0; i < 3; i++) {
      const w = 1.799 + 0.614 * i;
      k.box(
        d * (5.981 + w * 0.449),
        6.611 + i * 0.562,
        0,
        w,
        0.342,
        0.697,
        i === 0 ? azure : i === 1 ? orange : sea,
        Fx.lacquer,
        0,
        0,
        d * 0.147,
      );
      k.box(d * (5.981 + w * 0.443), 6.771 + i * 0.562, 0, w + 0.072, 0.061, 0.747, cream, Fx.lamp, 0, 0, d * 0.147);
    }
  }
  k.box(0, 7.074, 0, 11.739, 2.119, 0.846, deep, Fx.lacquer);
  for (const d of [-1, 1]) {
    k.box(0, 7.079 + d * 1.022, 0, 12.333, 0.227, 0.962, blue, Fx.lacquer);
    k.box(0, 7.071 + d * 0.894, 0, 12.281, 0.084, 0.991, brass, Fx.chrome);
    k.box(0, 7.071 + d * 1.143, 0, 12.347, 0.078, 0.912, orange, Fx.lacquer);
    k.rod([d * 5.924, 7.068, -0.618], [d * 5.924, 7.068, 0.618], 1.104, blue, Fx.lacquer, 22);
  }
  k.box(0, 8.334, 0, 5.317, 0.364, 0.766, sea, Fx.lacquer);
}
function face(k: Kit, name: string) {
  raisedLetters(k, name, 0, 7.066, 0.439, 0.792, cream, 0.931, Fx.lamp);
  for (const d of [-1, 1]) {
    const x = d * 5.924;
    k.ring(x, 7.068, 0.631, 0.953, 0.07, brass, Fx.chrome, 24);
    k.rod([x, 7.068, 0.61], [x, 7.068, 0.699], 0.778, orange, Fx.lacquer, 21);
    star(k, x, 7.068, 0.723, 0.659, cream, Fx.lamp, 5);
    for (let j = 0; j < 16; j++)
      k.oval(d * (j + 0.5) * 0.339, 6.039, 0.497, 0.094, 0.095, 0.078, j % 3 ? cream : gold, Fx.lamp, 7, 5);
  }
}
export function pierSign(g: Grounds, x: number, z: number) {
  g.draw((k) => k.local(x, 0, z, PI / 2, () => pylons(k)));
  g.detail(
    x,
    z,
    314,
    (k) => {
      crest(k);
      for (const d of [-1, 1])
        k.local(0, 0, 0, d < 0 ? PI : 0, () => face(k, d < 0 ? "CIRCUIT PIER" : "COAST CIRCUIT"));
    },
    PI / 2,
  );
  for (const d of [-1, 1]) {
    g.solid(x, z + d * 5.781, 1.551, 1.547, 7.249);
    g.lamp(x, z + d * 5.781, 13.018, d < 0 ? 0xffbb63 : 0x7be4ff, 0.944);
  }
  g.solid(x, z, 1.12, 10.371, 7.094, 5.914);
}
