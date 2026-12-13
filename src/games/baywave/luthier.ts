import * as T from "three";
import { Fx, type Kit, tone, type V } from "./kit";
import { TAU } from "./map";

const ebony = 0x261824,
  bridge = 0xffbd76,
  gilt = 0xe1a447,
  rope = 0xffdfac;
const half = [
  [0, -0.218],
  [0.061, -0.207],
  [0.097, -0.178],
  [0.116, -0.136],
  [0.107, -0.086],
  [0.081, -0.059],
  [0.092, -0.041],
  [0.069, -0.036],
  [0.057, -0.009],
  [0.061, 0.029],
  [0.082, 0.045],
  [0.079, 0.058],
  [0.094, 0.088],
  [0.09, 0.126],
  [0.067, 0.159],
  [0.044, 0.172],
  [0, 0.176],
];
const shape = new T.CatmullRomCurve3(
  [
    ...half,
    ...half
      .slice(1, -1)
      .reverse()
      .map(([x, y]) => [-x, y]),
  ].map(([x, y]) => new T.Vector3(x, y, 0)),
  true,
);
const bouts = shape.getPoints(72);
export function fiddle(k: Kit, c: number, big: boolean) {
  const depth = big ? 0.049 : 0.026;
  const outline = (i: number, z: number, scale = 1): V => [bouts[i].x * scale, bouts[i].y * scale, z];
  const back = tone(c, 0.622),
    maple = tone(c, 1.17);
  for (let i = 0; i < bouts.length - 1; i++) {
    const a = outline(i, depth),
      b = outline(i + 1, depth),
      d = outline(i, -depth),
      e = outline(i + 1, -depth);
    k.quad(a, d, e, b, back);
    k.tri([0, 0, -depth - 0.016], e, d, c);
    k.tri([0, 0, depth + 0.018], a, b, i % 3 ? c : tone(c, 0.94));
    k.rod(a, b, 0.0038, maple, Fx.chrome, 4, 0.0038, false);
    k.rod(
      outline(i, depth + 0.003, 0.94),
      outline(i + 1, depth + 0.003, 0.94),
      0.0025,
      ebony,
      Fx.paint,
      4,
      0.0025,
      false,
    );
  }
  const z = depth + 0.048;
  k.rod([0, 0.141, 0], [0, 0.409, -0.014], 0.029, c, Fx.paint, 9, 0.017);
  k.rod([0, 0.052, z - 0.017], [0, 0.407, 0.021], 0.031, ebony, Fx.paint, 5, 0.017);
  k.box(0, 0, depth + 0.017, 0.077, 0.012, 0.063, bridge);
  k.oval(0, -0.135, z - 0.014, 0.062, 0.144, 0.027, ebony, Fx.paint, 8, 5, 0.166, 0, 0, 0.592);
  k.rod([0, 0.429, 0.021], [0, 0.488, -0.011], 0.019, maple, Fx.paint, 9, 0.02);
  k.oval(0, 0.481, -0.01, 0.063, 0.054, 0.048, c, Fx.paint, 9, 6, 0, 0, 0, 0.742);
  for (let j = 0; j < 4; j++) {
    const u = (j - 1.5) * 0.0094;
    k.rod([u, -0.128, z - 0.006], [u, 0, z], 0.00164, rope, Fx.chrome, 4);
    k.rod([u, 0, z], [u * 0.65, 0.397, 0.035], 0.00156, rope, Fx.chrome, 4);
    const side = j % 2 ? 1 : -1,
      h = 0.401 + j * 0.018;
    k.rod([0, h, 0.009], [side * 0.034, h, 0.009], 0.004, ebony, Fx.paint, 6);
    k.oval(side * 0.039, h, 0.009, 0.017, 0.024, 0.014, ebony, Fx.chrome, 6, 4);
  }
  if (!big) k.oval(0.048, -0.171, z - 0.026, 0.123, 0.066, 0.031, ebony, Fx.paint, 9, 5, 0, 0.015, 0.437);
  for (const side of [-1, 1]) {
    const path = new T.CatmullRomCurve3(
      [
        [0.039, 0.037],
        [0.032, 0.033],
        [0.034, 0.021],
        [0.042, -0.001],
        [0.047, -0.033],
        [0.058, -0.038],
        [0.059, -0.027],
      ].map(([x, y]) => new T.Vector3(side * x, y, depth + 0.014)),
    );
    k.tube(path, () => 0.00352, ebony, Fx.paint, 12, 5);
    for (const p of [path.getPoint(0), path.getPoint(1)])
      k.oval(p.x, p.y, p.z, 0.013, 0.012, 0.008, ebony, Fx.paint, 6, 4);
  }
}
export function horsehair(k: Kit, big: boolean) {
  const side = big ? 1 : -1,
    end = 0.694 * side;
  k.rod([-0.081 * side, 0, 0.024], [end, 0, 0.021], 0.0067, 0x74301c, Fx.paint, 6, 0.0048);
  k.rod([-0.07 * side, 0, 0], [end, 0, 0], 0.005, rope, Fx.chrome, 5, 0.004);
  k.box(0, 0, 0.02, 0.167, 0.026, 0.028, ebony);
  k.rod([end, 0, 0.029], [end, 0, 0], 0.009, bridge, Fx.paint, 5, 0.013);
  k.oval(side * 0.061, 0, 0.016, 0.025, 0.033, 0.034, gilt, Fx.chrome, 7, 4);
}
export function harp(k: Kit) {
  k.oval(0, 0.105, 0, 1.113, 0.219, 0.597, 0x7f4328, Fx.paint, 14, 7);
  k.rod([0.371, 0.153, 0], [-0.427, 1.661, 0], 0.233, bridge, Fx.chrome, 10, 0.043);
  k.post(0.594, 0.098, 0, 0.069, 1.887, gilt, Fx.chrome, 9, 0.046);
  k.box(0.317, 0.163, 0, 0.775, 0.16, 0.28, gilt, Fx.chrome);
  for (let j = 0; j < 3; j++) {
    k.post(0.594, 1.741 + j * 0.064, 0, 0.119, 0.06, bridge, Fx.chrome, 10, 0.081);
  }
  k.oval(0.594, 1.976, 0, 0.178, 0.244, 0.161, bridge, Fx.chrome, 9, 5);
  const crown = (t: number): V => [-0.454 + 1.071 * t, 1.674 - 0.326 * Math.sin(Math.PI * t) + 0.209 * t, 0];
  for (let j = 0; j < 32; j++) {
    const a = crown(j / 32),
      b = crown((j + 1) / 32);
    k.rod(a, b, 0.073, gilt, Fx.chrome, 8, 0.074, false);
    if (j < 3 || j > 29) continue;
    const x = a[0] * 0.894;
    const y = 0.229 + (1 - j / 32) * 1.432;
    k.rod(
      [a[0], a[1], 0.014],
      [0.449 - (1 - j / 32) * 0.867, y, 0.01],
      0.0042,
      j % 7 === 1 ? 0xff2134 : j % 7 === 4 ? 0x2c4966 : rope,
      Fx.chrome,
      4,
    );
    k.oval(x, a[1], 0.067, 0.024, 0.023, 0.028, ebony, Fx.chrome, 6, 4);
  }
}
function flared(k: Kit, bell: number, r: number, len: number) {
  const lip = (u: number, v: number): V => {
    const a = TAU * u,
      w = r * (0.23 + 0.77 * v ** 4.44);
    return [Math.cos(a) * w, Math.sin(a) * w, bell - len * v];
  };
  k.sheet(19, 8, lip, (_, v) => tone(gilt, 0.771 + 0.226 * v), Fx.chrome);
  k.ring(0, 0, bell - len, r, 0.008, bridge, Fx.chrome, 20);
  k.rod([0, 0, bell + 0.11], [0, 0, bell], r * 0.24, ebony, Fx.paint, 10);
}
export function brassWind(k: Kit, horn: boolean) {
  const path = horn
    ? [
        [0, 0.012, 0.088],
        [0.031, -0.112, -0.027],
        [0.004, -0.214, -0.212],
        [-0.102, -0.121, -0.288],
        [0.121, 0.036, -0.292],
        [0.264, -0.188, -0.223],
      ]
    : [
        [0, 0, 0.128],
        [0, 0, -0.284],
        [0, -0.071, -0.351],
        [0, -0.139, -0.246],
        [0, -0.108, -0.094],
        [0.062, -0.064, -0.077],
        [0.061, -0.012, -0.199],
      ];
  k.tube(new T.CatmullRomCurve3(path.map((v) => new T.Vector3(...v))), () => 0.017, brass, Fx.chrome, 27, 7);
  k.rod([0, 0, 0.175], [0, 0, 0.012], 0.023, gilt, Fx.chrome, 7, 0.012);
  if (horn) {
    for (let i = 0; i < 3; i++) k.ring(0, -0.22, -0.179, 0.129 + 0.032 * i, 0.015, gold, Fx.chrome);
    k.local(0.227, -0.265, -0.193, -1.241, () => flared(k, 0, 0.148, 0.214));
  } else flared(k, -0.183, 0.094, 0.295);
  for (let i = 0; i < 3; i++) {
    k.post(0.031, -0.166, -0.081 - i * 0.043, 0.018, 0.197, gold, Fx.chrome, 8);
    k.post(0.031, 0.015, -0.081 - i * 0.043, 0.011, 0.053, gilt, Fx.chrome, 6);
    k.post(0.031, 0.062, -0.081 - i * 0.043, 0.022, 0.012, rope, Fx.chrome, 7);
  }
}
const brass = 0xc99438,
  gold = 0xf0b24e;
export function winds(k: Kit, flute: boolean) {
  const silver = 0xe8ecff;
  if (flute) {
    k.rod([-0.144, 0, 0], [0.596, 0, 0], 0.0177, silver, Fx.chrome, 9);
    for (let i = 0; i < 13; i++) {
      const x = 0.074 + 0.037 * i;
      k.rod([x, 0, 0], [x + 0.018, 0, 0], 0.023, i % 3 === 1 ? brass : silver, Fx.chrome, 7);
      k.oval(x, 0.022, 0, 0.029, 0.016, 0.031, silver, Fx.chrome, 6, 4);
    }
  } else {
    k.post(0, -0.721, 0, 0.064, 0.162, ebony, Fx.paint, 10, 0.024);
    k.post(0, -0.574, 0, 0.026, 0.576, ebony, Fx.paint, 9, 0.013);
    k.post(0, -0.728, 0, 0.064, 0.016, brass, Fx.chrome, 10);
    for (let i = 0; i < 12; i++) {
      const y = -0.558 + i * 0.039;
      k.post(0, y, 0, 0.031, 0.013, silver, Fx.chrome, 7);
    }
  }
}
