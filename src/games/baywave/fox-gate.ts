import { Fx, type Kit, type V } from "./kit";
import { type Grounds } from "./grounds";
import { cream, lantern } from "./scenery";
import { TAU } from "./map";

const { sin, cos, PI, pow } = Math;
const ink = 0x28172e,
  gold = 0xffab2f,
  red = 0xcf2420,
  porcelain = 0xfff1dc,
  teal = 0x14797d;
const height = 5.209;
const width = (t: number) => 0.081 + 3.01 * pow(Math.max(0.0001, sin(PI * t)), 0.511) * (0.772 + 0.353 * t);
function face(u: number, t: number, raise = 0): V {
  const ridge = Math.sqrt(Math.max(0, 1 - u * u));
  const cheek = 0.694 + 0.536 * sin(t * PI);
  const muzzle = 1.394 * Math.exp(-((t - 0.247) ** 2) * 16.166 - u * u * 9.426);
  return [
    u * width(t),
    t * height,
    0.492 + raise + (0.081 + 0.971 * pow(Math.abs(sin(t * PI)), 0.413)) * ridge * (cheek + muzzle),
  ];
}
function ear(k: Kit, d: number) {
  const at = (u: number, v: number): V => {
    const w = 1.239 * (1 - v) + 0.085;
    return [d * (1.928 + 1.233 * v) + w * sin(u * TAU), 3.217 + 3.369 * v, 0.501 + w * 0.517 * cos(u * TAU)];
  };
  k.sheet(19, 13, at, () => porcelain, Fx.ricePaper);
  k.oval(d * 3.161, 6.573, 0.501, 0.174, 0.177, 0.152, porcelain, Fx.ricePaper, 8, 4);
  for (const i of [0, 1]) {
    k.sheet(
      7,
      10,
      (u, v) => {
        const [x, y, z] = at((u - 0.5) * (i ? 0.226 : 0.289), 0.2 + (i ? 0.609 : 0.691) * v);
        return [x, y, z + 0.033 + i * 0.051];
      },
      () => (i ? red : gold),
      i ? Fx.lacquer : Fx.chrome,
    );
  }
}
function painting(k: Kit) {
  k.sheet(
    48,
    42,
    (u, v) => face(2 * u - 1, v),
    () => porcelain,
    Fx.ricePaper,
  );
  const stripe = (
    x: (t: number) => number,
    y: (t: number) => number,
    thickness: number,
    c: number,
    pad = 0.063,
    fx = Fx.lacquer,
  ) => {
    k.sheet(
      19,
      3,
      (t, v) => {
        const w = 0.031 + 0.969 * pow(Math.abs(sin(PI * t)), 0.637);
        return face(x(t), y(t) + w * thickness * (v - 0.5), pad);
      },
      () => c,
      fx,
    );
  };
  for (const d of [-1, 1]) {
    ear(k, d);
    stripe(
      (t) => d * (0.147 + 0.773 * t),
      (t) => 0.503 + 0.127 * t * t + 0.019 * sin(TAU * t),
      0.147,
      red,
    );
    stripe(
      (t) => d * (0.18 + 0.661 * t),
      (t) => 0.486 + 0.082 * t - 0.053 * sin(PI * t),
      0.09,
      ink,
      0.109,
    );
    stripe(
      (t) => d * (0.253 + 0.461 * t),
      (t) => 0.485 + 0.081 * t - 0.059 * sin(PI * t),
      0.046,
      gold,
      0.158,
      Fx.chrome,
    );
    stripe(
      (t) => d * (0.281 + 0.374 * t),
      (t) => 0.63 + 0.076 * t + 0.038 * sin(PI * t),
      0.053,
      red,
    );
    stripe(
      (t) => d * (0.376 + 0.588 * t),
      (t) => 0.354 + 0.131 * t * t - 0.029 * sin(PI * t),
      0.051,
      red,
    );
    stripe(
      (t) => d * (0.429 + 0.513 * t),
      (t) => 0.271 + 0.086 * t * t - 0.022 * sin(PI * t),
      0.043,
      teal,
    );
    stripe(
      (t) => d * (0.444 + 0.404 * t),
      (t) => 0.185 + 0.059 * t,
      0.042,
      red,
    );
    stripe(
      (t) => d * 0.499 * t,
      (t) => 0.133 - 0.031 * sin(PI * t) + 0.024 * t,
      0.025,
      ink,
    );
    stripe(
      (t) => d * (0.091 + 0.487 * t),
      (t) => 0.748 + 0.141 * t - 0.012 * sin(PI * t),
      0.042,
      gold,
      0.09,
      Fx.chrome,
    );
    for (const i of [-1, 0, 1]) {
      const p = face(d * (0.474 + 0.083 * i), 0.191 - 0.016 * i, 0.077);
      k.oval(...p, 0.122, 0.123, 0.147, gold, Fx.chrome, 7, 5);
    }
  }
  k.sheet(
    7,
    16,
    (u, v) => face((u - 0.5) * 0.206 * pow(sin(PI * v), 0.877), 0.567 + v * 0.371, 0.091),
    () => red,
    Fx.lacquer,
  );
  k.sheet(
    8,
    12,
    (u, v) => face((u - 0.5) * 0.088 * pow(sin(PI * v), 0.679), 0.63 + 0.237 * v, 0.147),
    () => gold,
    Fx.chrome,
  );
  const nose = face(0, 0.227);
  k.oval(...nose, 0.832, 0.497, 0.51, ink, Fx.lacquer, 17, 9);
  k.oval(nose[0] - 0.146, nose[1] + 0.086, nose[2] + 0.25, 0.163, 0.069, 0.067, cream, Fx.lamp, 8, 5);
  k.rod(nose, face(0, 0.137, 0.096), 0.067, ink, Fx.lacquer, 8);
}
export function foxGate(g: Grounds, x: number, z: number) {
  g.draw((k) =>
    k.local(x, 0, z, 0, () => {
      for (const d of [-1, 1]) {
        const a = 3.945 * d;
        k.post(a, 0, 0, 0.683, 0.649, ink, Fx.cutStone, 12, 0.598);
        k.post(a, 0.566, 0, 0.513, 8.61, red, Fx.lacquer, 12, 0.449);
        k.post(a, 0.631, 0, 0.551, 1.129, ink, Fx.lacquer, 12);
        for (const h of [0.708, 1.764, 4.931, 7.387, 8.967]) k.post(a, h, 0, 0.573, 0.118, gold, Fx.chrome, 12);
        k.rod([a, 5.019, 0], [a - 1.762 * d, 6.917, 0], 0.237, red, Fx.lacquer, 8);
        k.rod([a, 5.805, 0], [a + 1.266 * d, 7.224, 0], 0.207, red, Fx.lacquer, 8);
        k.box(d * 4.83, 7.891, 0, 3.753, 0.321, 1.617, ink, Fx.roof, 0, 0, d * 0.178);
        k.box(d * 4.83, 7.646, 0, 3.724, 0.193, 1.576, gold, Fx.chrome, 0, 0, d * 0.178);
        k.post(5.654 * d, 5.943, 0, 0.054, 1.617, ink, Fx.chrome);
        lantern(k, 5.654 * d, 5.917, 0, 0xff4b26, 0.91);
        k.post(5.654 * d, 4.257, 0, 0.076, 1.201, red, Fx.paint, 7, 0.039);
        k.post(5.654 * d, 3.736, 0, 0.156, 0.552, gold, Fx.chrome, 8, 0.114);
        k.sheet(
          6,
          42,
          (u, v) => [d * width(v), 4.052 + height * v, (u - 0.5) * 0.989],
          () => gold,
          Fx.chrome,
        );
        k.local(0, 4.052, 0, d > 0 ? 0 : PI, () => painting(k));
      }
      for (const t of [0, 1])
        k.sheet(
          8,
          4,
          (u, v) => {
            const [x, y, z] = face(u * 2 - 1, t);
            return [x, y + 4.052, z * (2 * v - 1)];
          },
          () => gold,
          Fx.chrome,
        );
      k.box(0, 7.341, 0, 11.703, 0.614, 0.864, red, Fx.lacquer);
      k.box(0, 7.679, 0, 6.526, 0.471, 1.381, ink, Fx.roof);
      k.box(0, 5.679, 0, 9.603, 0.351, 0.732, red, Fx.lacquer);
      k.box(0, 5.47, 0, 8.154, 0.111, 0.451, cream, Fx.lamp);
    }),
  );
  for (const d of [-1, 1]) {
    g.solid(x + 3.945 * d, z, 1.301, 1.301, 8.978);
    g.lamp(x + 5.652 * d, z, 11.95, 0xff7846, 0.902);
  }
}
