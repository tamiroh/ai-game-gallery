import { Grounds } from "./grounds";
import { stone } from "./garden-craft";
import { Fx, pick, tone, type Kit } from "./kit";
import { dice, TAU } from "./map";
import { otterPoint } from "./otter-point";
import { cream, type Scenery } from "./scenery";
import { waterLevel } from "./water";

const { sin, cos, PI, abs } = Math;
const gray = 0x728291,
  ink = 0x1b263e,
  peach = 0xf69636;

function kelp(k: Kit, x: number, z: number, size: number, seed: number) {
  const rand = dice(seed),
    r = 0.076 * size;
  const root = rand() * TAU;
  const bud = pick(rand, [0xb89127, 0xc7a22d, 0x958527]);
  k.oval(x, 0.046, z, 2.16 * r, r * 1.624, 1.818 * r, bud, Fx.float, 9, 6);
  for (let j = 0; j < 6; j++) {
    const a = root + j * 1.08 + rand() * 0.362;
    const length = size * (0.506 + 0.656 * rand()),
      bend = rand() * 4.9;
    const color = pick(rand, [0x97a617, 0x678321, 0x348145, 0x558019, 0x688c25, 0x789423]);
    k.sheet(
      3,
      11,
      (u, v) => {
        const h = sin(PI * v);
        const d = length * v + 0.021;
        const w =
          length *
          (0.076 * sin(6.897 * v) +
            0.057 * h * cos(bend + 9.483 * v) +
            (u - 0.5) * (0.016 + 0.166 * h ** 0.58 * (1 + 0.127 * sin(v * 24.1))));
        const y =
          0.023 +
          0.028 * cos(bend + v * 9.317) +
          size * h * (0.048 + 0.044 * sin(12.11 * v + bend) + 0.035 * sin(PI * u)) -
          0.03 * v;
        return [x + d * cos(a) + w * sin(a), y, z + d * sin(a) - w * cos(a)];
      },
      (u, v) => tone(color, 0.806 + 0.19 * sin(PI * u) + v * 0.255),
      Fx.float,
    );
  }
}

function bird(k: Kit) {
  k.oval(0, 0.247, 0, 0.319, 0.35, 0.554, cream, Fx.paint, 10, 7, 0.242);
  k.oval(0, 0.455, 0.153, 0.276, 0.272, 0.302, 0xffffff, Fx.paint, 11, 8);
  k.rod([0, 0.451, 0.263], [0, 0.425, 0.458], 0.054, peach, Fx.paint, 8, 0.014);
  k.box(0, 0.408, 0.425, 0.041, 0.036, 0.031, 0xe43d23);
  for (const d of [-1, 1]) {
    k.oval(d * 0.105, 0.485, 0.243, 0.039, 0.04, 0.035, ink, Fx.glass, 7, 5);
    k.oval(d * 0.134, 0.287, -0.077, 0.094, 0.224, 0.425, gray, Fx.paint, 8, 5, -0.176, -0.288 * d);
    k.oval(d * 0.07, 0.341, -0.268, 0.102, 0.072, 0.314, ink, Fx.paint, 7, 5, 0.286, 0.12 * d);
    k.rod([d * 0.066, 0.142, 0.022], [d * 0.077, -0.067, 0.041], 0.015, peach, Fx.paint, 5);
    k.oval(d * 0.075, -0.013, 0.081, 0.083, 0.024, 0.119, peach, Fx.paint, 6, 4);
  }
}
function starfish(k: Kit, c: number) {
  for (let i = 0; i < 5; i++) {
    const a = (TAU * i) / 5,
      b = a + 0.153 * sin(i * 4.4);
    k.rod([0, 0.031, 0], [0.18 * cos(a), 0.016, 0.18 * sin(a)], 0.071, c, Fx.paint, 7, 0.036);
    k.rod(
      [0.18 * cos(a), 0.016, 0.18 * sin(a)],
      [0.269 * cos(b), -0.008, 0.269 * sin(b)],
      0.036,
      c,
      Fx.paint,
      7,
      0.012,
    );
    for (let j = 1; j <= 4; j++) {
      const t = j * 0.046;
      k.oval(t * cos(a), 0.104 - t * 0.323, t * sin(a), 0.021, 0.019, 0.021, 0xffd694, Fx.paint, 5, 3);
    }
  }
}
function shelves(g: Grounds) {
  for (const [i, [x, z, w, h, a]] of [
    [-4.293, 10.634, 1.437, 0.351, -1.696],
    [5.316, 10.721, 1.615, 0.526, 2.332],
    [6.983, 9.261, 1.219, 0.238, -2.674],
    [-6.17, 4.698, 1.438, 0.208, -0.743],
    [6.136, 3.291, 1.33, 0.331, 2.778],
  ].entries()) {
    g.draw((k) => k.oval(x, 0, z, w, 2 * h, w * 0.769, 0x575e65, Fx.basalt, 13, 10, 0, a, 0, 0.442));
    g.detail(x, z, 111, (k) => {
      if (i < 2) k.local(-0.135, h - 0.011, 0, a, () => bird(k));
      if (i === 1) k.local(0.372, h - 0.042, -0.236, 1.921, () => k.scale(0.91, () => bird(k)));
      if (i !== 1)
        k.local(i === 0 ? 0.241 : 0, h - 0.01, 0.037, 1.373 * i, () => starfish(k, i === 3 ? 0xdf3b46 : 0xff7334));
      for (let j = 0; j < 5; j++) {
        const u = -w * (0.286 + 0.046 * sin(j * 1.567));
        const r = 0.077 + 0.036 * sin(j * 4.672);
        k.oval(
          u,
          h - 0.034 + j * 0.005,
          0.117 * j - 0.269,
          r,
          r * 1.042,
          r * 1.41,
          0x282448,
          Fx.artGlass,
          7,
          5,
          0,
          0.571 * j,
        );
      }
    });
  }
}

export function otterReef(s: Scenery) {
  const g = new Grounds(s, otterPoint.x, otterPoint.z, waterLevel);
  const r = dice(6885432);
  g.draw((k) => {
    for (let i = 0; i <= 28; i++) {
      const a = ((i + 0.412) * PI) / 28.811;
      const high = abs(cos(3.623 * a)) ** 2;
      const wide = 2.02 + r() * 1.434;
      const x = (13.177 + 0.513 * r()) * cos(a),
        z = (11.949 + 0.623 * r()) * sin(a);
      const h = (0.534 + 0.817 * r() + 1.371 * high) * (0.36 + Math.min(1, abs(x) * 0.2));
      stone(k, x, -0.23, z, wide, h, wide * 0.921, i + 732);
      for (const u of [-1, 1]) {
        const w = 0.714 + r() * 0.947;
        stone(
          k,
          x + 1.147 * u * cos(a),
          -0.053,
          z + 1.136 * u * sin(a),
          w,
          w * (0.622 + 0.331 * r()),
          w * 0.911,
          i * 49 + u,
        );
      }
    }
  });
  shelves(g);
  g.detail(0, 5.1, 78, (k) => {
    for (const [j, [x, z, w]] of [
      [5.663, 6.021, 0.812],
      [4.128, 8.182, 0.714],
      [3.188, 5.643, 0.767],
      [5.917, 7.361, 0.943],
      [2.143, 8.328, 0.511],
      [4.991, 8.241, 0.976],
      [4.247, 5.411, 0.464],
      [-1.702, 7.214, 0.605],
      [-4.622, 5.617, 0.751],
      [-5.377, 6.861, 0.915],
      [-3.711, 8.552, 0.812],
      [-1.847, 9.738, 0.692],
      [-1.362, 4.444, 0.764],
      [1.666, 5.261, 0.597],
      [0.332, 3.56, 0.523],
      [-5.187, 3.455, 0.817],
      [3.228, 3.143, 0.866],
      [-1.072, 10.951, 0.703],
    ].entries())
      kelp(k, x, z, w, 772551 + j * 889);
  });
  g.finish(453);
}
