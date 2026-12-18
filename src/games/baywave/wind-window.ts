import { CatmullRomCurve3, Vector3 } from "three";
import { type Kit, type V, Fx, tone } from "./kit";
import { brassWind, fiddle } from "./luthier";
import { raisedLetters } from "./raised-letters";
import { workshop } from "./walnut-case";

const { PI, sin, cos } = Math;
const { rose, ebony, walnut, gold, light, ivory, pine } = workshop;
const brass = 0xefaa35;
function tuba(k: Kit) {
  const tube = (points: V[], r: number, last = r, c = brass) => {
    const path = new CatmullRomCurve3(points.map((a) => new Vector3(...a)));
    k.tube(path, (u) => r + (last - r) * u, c, Fx.chrome, points.length * 6, 10);
  };
  tube(
    [
      [0.147, 0.624, -0.077],
      [0.159, 0.899, -0.099],
      [0.004, 1.015, -0.111],
      [-0.133, 0.841, -0.113],
      [-0.038, 0.348, -0.096],
      [0.143, 0.137, -0.093],
      [0.319, 0.219, -0.092],
      [0.358, 0.926, -0.085],
    ],
    0.04,
    0.086,
  );
  tube(
    [
      [0.172, 0.783, 0.008],
      [0.157, 0.306, 0.015],
      [0.002, 0.227, 0.031],
      [-0.154, 0.294, 0.028],
      [-0.203, 0.705, 0.024],
      [-0.323, 0.88, 0.067],
      [-0.498, 0.895, 0.137],
    ],
    0.043,
    0.026,
  );
  for (const d of [-1, 1]) {
    tube(
      [
        [d * 0.136, 0.598, 0.05],
        [d * 0.214, 0.66, 0.114],
        [d * 0.327, 0.632, 0.132],
        [d * 0.318, 0.434, 0.139],
        [d * 0.228, 0.424, 0.134],
        [d * 0.137, 0.531, 0.087],
      ],
      0.027,
    );
    k.post(d * 0.284, 0.299, 0.008, 0.022, 0.497, gold, Fx.chrome, 9);
  }
  k.rod([-0.491, 0.895, 0.137], [-0.55, 0.895, 0.163], 0.024, ivory, Fx.chrome, 10, 0.051);
  for (let i = -1; i <= 1; i++) {
    const x = 0.086 * i;
    k.post(x, 0.372, 0.146, 0.039, 0.42, brass, Fx.chrome, 12);
    for (const y of [0.367, 0.769]) k.post(x, y, 0.146, 0.046, 0.041, light, Fx.chrome, 10);
    k.post(x, 0.796, 0.146, 0.018, 0.071, ivory, Fx.chrome, 9);
    k.post(x, 0.857, 0.146, 0.043, 0.019, ivory, Fx.porcelain, 10);
  }
  k.local(0.358, 0.918, -0.085, 0, () =>
    k.pitch(0, 0.333, () => {
      const rim = (u: number, t: number, r = 0): V => {
        const a = 2 * u * PI,
          w = 0.085 + 0.309 * t ** 4.119 + r;
        return [w * cos(a), 0.567 * t, w * sin(a)];
      };
      k.sheet(30, 12, rim, (_, v) => tone(brass, 0.799 + 0.272 * v), Fx.chrome);
      k.sheet(
        30,
        12,
        (u, v) => rim(u, v, -0.008),
        (_, v) => tone(gold, 0.143 + 0.832 * v),
        Fx.chrome,
      );
      for (let i = 0; i < 30; i++)
        k.rod(rim(i / 30, 1), rim((i + 1) / 30, 1), 0.016, light, Fx.chrome, 7, 0.016, false);
      k.post(0, -0.015, 0, 0.074, 0.144, ebony, Fx.lacquer, 12);
    }),
  );
}
function label(k: Kit, name: string, x: number, y: number, z: number) {
  k.box(x, y, z, 0.614, 0.188, 0.031, gold, Fx.chrome);
  k.box(x, y, z + 0.017, 0.577, 0.167, 0.011, ivory, Fx.porcelain);
  raisedLetters(k, name, x, y, z + 0.028, 0.078, pine, 0.956, Fx.lacquer);
}
function plinth(k: Kit, x: number, h: number, c: number, r = 0.371) {
  k.post(x, 0, 0, r, h, c, Fx.satin, 22);
  k.post(x, 0.024, 0, r + 0.015, 0.031, gold, Fx.chrome, 22);
  k.post(x, h - 0.036, 0, r + 0.018, 0.041, light, Fx.chrome, 22);
  k.post(x, h + 0.004, 0, r - 0.023, 0.007, walnut, Fx.lacquer, 22);
}
function brassShow(k: Kit) {
  plinth(k, -0.114, 0.172, rose, 0.591);
  k.post(-0.052, 0.167, -0.116, 0.097, 0.163, ebony, Fx.lacquer, 9, 0.127);
  k.local(-0.203, 0.194, 0, 0.146, () => tuba(k));
  label(k, "TUBA", -0.076, 0.111, 0.603);
  for (const d of [-1, 1]) {
    const x = d * 1.405;
    const h = d < 0 ? 0.537 : 0.348;
    plinth(k, x, h, rose, 0.41);
    const horn = d > 0;
    const u = x + (horn ? 0.088 : -0.133);
    const y = horn ? 1.024 : 1.067;
    k.post(u, h, -0.093, 0.023, y - h - 0.096, light, Fx.chrome, 8);
    k.rod([u, y - 0.111, -0.093], [u + (horn ? 0.141 : -0.081), y - 0.098, 0.053], 0.029, light, Fx.chrome, 8);
    k.local(u, y, -0.176, horn ? 2.963 : -2.131, () => k.scale(horn ? 1.51 : 1.61, () => brassWind(k, horn)));
    label(k, horn ? "HORN" : "TRUMPET", x, h * 0.66, 0.426);
  }
}
function stringsShow(k: Kit) {
  const colors = [0xc36127, 0x9b3823, 0xe58a35];
  for (const i of [-1, 0, 1]) {
    const big = i === 0;
    const x = i * 1.361,
      h = big ? 0.146 : i < 0 ? 0.498 : 0.378;
    const scale = big ? 2.108 : i < 0 ? 1.331 : 1.605;
    plinth(k, x, h, pine, big ? 0.459 : 0.381);
    const y = h + 0.106 + scale * 0.218;
    k.post(x, h, 0, 0.016, y - h, ebony, Fx.chrome, 8);
    k.local(x, y, 0, -i * 0.247, () => k.scale(scale, () => fiddle(k, colors[1 + i], big)));
    label(k, ["VIOLIN", "CELLO", "VIOLA"][i + 1], x, h * 0.642, big ? 0.468 : 0.402);
    const u = x - 0.326;
    k.rod([u - 0.053, h, 0.016], [u + 0.109, h + 0.643 * scale, 0.038], 0.012, walnut, Fx.woodgrain, 6);
    k.rod([u - 0.045, h + 0.094, 0.061], [u + 0.108, h + 0.643 * scale, 0.058], 0.006, ivory, Fx.satin, 6);
    k.box(u - 0.036, h + 0.071, 0.032, 0.063, 0.122, 0.045, ebony, Fx.lacquer, 0, 0, -0.128);
  }
}
export function windowCases(k: Kit) {
  for (const d of [-1, 1]) {
    const x = d * 4.92;
    const tint = d > 0 ? rose : pine;
    k.box(x, 1.876, 4.037, 4.554, 1.973, 0.149, tint, Fx.panel);
    k.box(x, 2.868, 4.084, 4.604, 0.114, 0.261, gold, Fx.chrome);
    k.box(x, 2.812, 4.639, 4.441, 0.068, 1.337, walnut, Fx.woodgrain);
    k.box(x, 2.776, 5.211, 4.393, 0.038, 0.089, ivory, Fx.lamp);
    for (const j of [-1, 1]) k.box(x + j * 2.219, 1.835, 4.218, 0.117, 1.837, 0.451, walnut, Fx.woodgrain);
    k.local(x, 0.954, 4.762, 0, () => (d < 0 ? brassShow(k) : stringsShow(k)));
    raisedLetters(k, d > 0 ? "STRINGS" : "BRASS", x, 0.573, 5.512, 0.173, light, 1.284, Fx.lamp);
  }
}
