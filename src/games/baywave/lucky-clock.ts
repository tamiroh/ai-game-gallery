import * as T from "three";
import { Kit, Fx, type V } from "./kit";
import { type Grounds } from "./grounds";
import { TAU } from "./map";
import { raisedLetters } from "./raised-letters";
import { cream } from "./scenery";

const { sin, cos, PI } = Math;
const porcelain = 0xfff2d5,
  ink = 0x282238,
  gold = 0xffbd3c,
  ginger = 0xe57021,
  pink = 0xff7763,
  red = 0xc31d27,
  jade = 0x085952;
const clockY = 2.572;
function curve(k: Kit, at: (t: number) => V, r: number, c: number, n: number) {
  for (let j = 0; j < n; j++) k.rod(at(j / n), at((j + 1) / n), r, c, Fx.lacquer, 8, r, false);
  for (const a of [0, 1]) k.oval(...at(a), r * 2, r * 2, r * 2, c, Fx.lacquer, 8, 5);
}
function ears(k: Kit, d: number) {
  const c = d === 1 ? ink : ginger;
  const shell = (u: number, v: number): V => {
    const radius = 1.36 * (1 - v) + 0.171;
    return [d * (1.792 + 1.082 * v) + radius * sin(u * TAU), 1.041 + 2.581 * v, 0.04 + radius * 0.696 * cos(u * TAU)];
  };
  k.sheet(24, 10, shell, () => c, Fx.porcelain, 1);
  k.oval(d * 2.876, 3.609, 0.042, 0.343, 0.348, 0.252, c, Fx.porcelain, 11, 6);
  k.sheet(
    12,
    9,
    (u, v) => {
      const b = 0.159 * u - 0.0795;
      const p = shell(b, 0.187 + v * 0.713);
      p[2] += 0.114 + 0.069 * cos(TAU * b);
      return p;
    },
    () => pink,
    Fx.lacquer,
  );
  for (let i = 0; i < 3; i++) {
    const q = shell(d * 0.107, 0.314 + 0.136 * i);
    k.oval(q[0], q[1], q[2] + 0.013, 0.236, 0.251, 0.166, gold, Fx.chrome, 9, 6, 0, d * 0.563);
  }
}
function face(k: Kit) {
  const power = (n: number) => Math.sign(n) * Math.abs(n) ** 0.817;
  k.sheet(
    49,
    32,
    (u, v) => {
      const a = u * TAU,
        b = PI * (v - 0.5);
      return [3.488 * power(sin(a) * cos(b)), 2.474 * power(sin(b)), 2.468 * power(cos(a) * cos(b))];
    },
    (u, v) => {
      const t = v - 0.53,
        a = u - 0.5;
      if ((a - 0.093 + t * 0.089) ** 2 * 109 + (t - 0.136) ** 2 * 27 < 1) return ginger;
      if ((a + 0.112 - t * 0.127) ** 2 * 164 + (t - 0.078) ** 2 * 32 < 1) return ink;
      return porcelain;
    },
    Fx.porcelain,
    1,
  );
  k.oval(0, -0.876, 1.687, 5.294, 2.211, 1.905, porcelain, Fx.porcelain, 31, 15);
  for (const d of [-1, 1]) {
    ears(k, d);
    const pattern = d > 0 ? ink : ginger;
    k.oval(d * 1.671, 1.724, -0.161, 2.036, 1.415, 3.019, pattern, Fx.porcelain, 24, 13, 0, d * 0.213, -d * 0.355);
    k.oval(d * 1.563, 1.681, 1.751, 0.721, 0.247, 0.309, pattern, Fx.porcelain, 14, 8, -0.357, d * 0.259, d * 0.279);
    k.oval(d * 2.085, -0.467, 2.171, 0.967, 0.542, 0.292, pink, Fx.porcelain, 18, 10, 0, d * 0.336);
    curve(
      k,
      (t) => [d * (0.76 + t * 1.164), 0.117 + 0.463 * sin(PI * t) + t * 0.122, 2.449 - 0.194 * t - 0.058 * t * t],
      0.117,
      ink,
      13,
    );
    for (let i = 0; i < 3; i++) {
      const h = (i - 1) * 0.261;
      k.rod(
        [1.616 * d, -0.956 + h, 2.411],
        [d * ((d < 0 ? 2.902 : 3.493) - 0.142 * i), -0.831 + 2.007 * h, 2.495],
        0.056,
        ink,
        Fx.lacquer,
        7,
        0.026,
      );
    }
    curve(k, (t) => [d * t * 0.79, -0.876 - 0.281 * sin(t * PI) + 0.097 * t, 2.68 - 0.078 * t * t], 0.067, ink, 11);
  }
  k.oval(0, -0.597, 2.672, 0.596, 0.312, 0.232, red, Fx.lacquer, 18, 9);
  k.rod([0, -0.697, 2.66], [0, -0.892, 2.68], 0.066, ink, Fx.lacquer);
  k.ring(0, 1.484, 2.169, 0.291, 0.063, gold, Fx.chrome, 17);
  k.box(0, 1.471, 2.144, 0.262, 0.262, 0.137, gold, Fx.lamp, 0, 0, PI * 0.25);
}
function clock(k: Kit) {
  k.rod([0, clockY, 1.433], [0, clockY, 2.689], 1.593, gold, Fx.chrome, 36);
  k.rod([0, clockY, 2.667], [0, clockY, 2.716], 1.419, jade, Fx.lacquer, 36);
  k.rod([0, clockY, 2.711], [0, clockY, 2.751], 1.282, 0xffe9ae, Fx.porcelain, 36);
  for (let i = 0; i < 60; i++) {
    const a = (i * TAU) / 60;
    k.box(
      1.143 * sin(a),
      clockY + 1.143 * cos(a),
      2.771,
      i % 5 ? 0.031 : 0.107,
      i % 5 ? 0.076 : 0.218,
      0.04,
      i % 15 ? ink : red,
      Fx.paint,
      0,
      0,
      -a,
    );
  }
  k.rod([0, clockY, 2.721], [0, clockY, 2.989], 0.139, gold, Fx.chrome, 13);
  k.oval(0, clockY, 3.012, 0.18, 0.18, 0.111, red, Fx.lacquer, 11, 6);
}
function body(k: Kit) {
  k.oval(0, 2.841, -0.171, 5.467, 4.812, 4.761, porcelain, Fx.porcelain, 28, 17, 0, 0, 0, 0.788);
  k.oval(1.497, 2.068, -1.779, 2.551, 2.548, 1.481, ginger, Fx.porcelain, 20, 11, 0, -0.73);
  k.oval(-1.314, 3.269, -1.877, 3.025, 2.166, 1.403, ink, Fx.porcelain, 20, 11, 0, 0.431);
  k.oval(0, 4.396, 0.033, 5.807, 0.911, 4.681, red, Fx.lacquer, 24, 10);
  k.oval(0, 4.278, 0.119, 5.646, 0.351, 4.719, jade, Fx.lacquer, 24, 9);
  k.oval(0, 4.194, 2.296, 1.064, 0.922, 0.896, gold, Fx.chrome, 18, 12);
  k.box(0, 4.147, 2.749, 0.071, 0.363, 0.067, ink);
  k.oval(0, 4.253, 2.741, 0.16, 0.161, 0.073, ink, Fx.lacquer, 11);
  for (const n of [-1, 1]) {
    k.oval(n * 2.044, 1.178, 1.386, 1.774, 1.301, 2.392, n === 1 ? ginger : ink, Fx.porcelain, 21, 11);
    k.oval(n * 2.049, 1.217, 2.194, 1.634, 1.211, 1.096, porcelain, Fx.porcelain, 18, 10);
    for (const d of [-1, 1])
      k.oval(n * 2.049 + d * 0.247, 1.207, 2.697, 0.076, 0.481, 0.094, ginger, Fx.lacquer, 11, 6);
  }
  k.oval(-2.812, 2.977, 0.73, 2.432, 2.426, 2.294, ginger, Fx.porcelain, 16, 12);
  k.oval(2.223, 3.222, 1.423, 1.726, 2.451, 2.085, porcelain, Fx.porcelain, 18, 12, -0.491, 0.117, -0.613);
  k.oval(1.68, 3.053, 2.151, 1.396, 1.296, 1.657, porcelain, Fx.porcelain, 17, 12);
  for (let i = -1; i <= 1; i++)
    k.oval(1.473, 3.046 + i * 0.294, 2.871, 0.573, 0.083, 0.136, ginger, Fx.lacquer, 11, 6, 0, -0.097, -0.05);
  const path = new T.CatmullRomCurve3(
    [
      [0.913, 1.662, -1.245],
      [2.718, 1.262, -1.423],
      [3.519, 1.785, -1.561],
      [3.808, 3.038, -1.25],
      [4.371, 3.851, -1.211],
      [4.864, 3.822, -1.047],
    ].map((p) => new T.Vector3(...p)),
  );
  k.tube(path, (t) => 0.486 - 0.133 * t, ginger, Fx.porcelain, 24, 12);
  k.oval(4.864, 3.822, -1.047, 0.711, 0.71, 0.713, ink, Fx.lacquer, 13, 8);
  for (let i = 0; i < 3; i++) {
    const t = 0.621 + i * 0.141;
    k.rod(
      path.getPointAt(t).toArray() as V,
      path.getPointAt(t + 0.054).toArray() as V,
      0.493 - t * 0.131,
      ink,
      Fx.lacquer,
      12,
    );
  }
  clock(k);
  k.local(0, 6.607, -0.124, 0, () => face(k));
}
function paw(k: Kit) {
  k.oval(0, 0.971, 0, 1.681, 3.941, 1.761, porcelain, Fx.porcelain, 17, 12);
  k.oval(0, 2.389, 0.071, 1.837, 2.163, 1.726, porcelain, Fx.porcelain, 19, 12);
  for (let i = -1; i <= 1; i++) {
    const y = 3.214 - 0.27 * Math.abs(i);
    k.oval(i * 0.511, y, 0.148, 0.767, 0.923, 0.929, porcelain, Fx.porcelain, 13, 8);
    k.oval(i * 0.53, y - 0.062, 0.672, 0.259, 0.387, 0.251, pink, Fx.lacquer, 11, 7);
  }
  k.oval(0, 2.239, 0.926, 0.846, 0.692, 0.194, pink, Fx.lacquer, 14, 8);
  k.oval(0, 0.694, 0, 1.782, 0.642, 1.807, red, Fx.lacquer, 17, 9);
  k.oval(0, 0.698, 0, 1.833, 0.231, 1.832, gold, Fx.chrome, 17, 9);
}
export function luckyClock(g: Grounds, x: number, z: number) {
  g.draw((k) =>
    k.local(x, 0, z, 0, () => {
      k.box(0, 0.326, 0, 10.327, 0.633, 6.923, jade, Fx.lacquer);
      k.box(0, 0.489, 0, 10.378, 0.061, 6.976, gold, Fx.chrome);
      k.oval(0, 0.643, 0.14, 10.728, 0.592, 6.932, red, Fx.silk, 24, 9, 0, 0, 0, 0.388);
      for (const d of [-1, 1])
        k.local(0, 0.303, d * 3.477, d > 0 ? 0 : PI, () => {
          raisedLetters(k, "CLOCK SQUARE", 0, 0, 0.027, 0.312, cream, 1.171, Fx.lamp);
          for (let i = 0; i < 6; i++)
            for (const n of [-1, 1])
              k.box(n * (2.751 + 0.395 * i), 0, 0, 0.17, 0.17, 0.056, i % 2 ? gold : red, Fx.lamp, 0, 0, PI / 4);
        });
      k.local(0, 0.287, 0, 0, () => body(k));
    }),
  );
  g.solid(x, z, 10.437, 7.029, 9.334);
  g.lamp(x, z + 3.531, 11.644, 0xffca7a, 0.543);
  const k = new Kit();
  paw(k);
  const hand = g.s.view.mesh(k);
  hand.position.set(g.x + x - 3.781, 3.667, g.z + z + 1.471);
  hand.rotation.z = 0.121;
  const needles = [0.776, 1.068].map((len, i) => {
    k.box(0, len * 0.411, 0, i ? 0.067 : 0.123, len * 1.182, 0.044, i ? red : ink, Fx.lacquer);
    const m = g.s.view.mesh(k);
    m.position.set(g.x + x, 0.287 + clockY, g.z + z + 2.838 + i * 0.064);
    return m;
  });
  return (time: number, hour: number) => {
    const range = hand.position.distanceToSquared(g.s.view.camera.position);
    hand.visible = range < 446 ** 2;
    needles[0].visible = needles[1].visible = range < 127 ** 2;
    if (!hand.visible) return;
    hand.rotation.x = 0.702 + 0.377 * sin((TAU * time) / 3.2);
    needles[0].rotation.z = (-TAU * hour) / 12;
    needles[1].rotation.z = -TAU * hour;
  };
}
