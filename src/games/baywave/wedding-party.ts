import { face } from "./citizens";
import { Fx, type Kit, type V, tone } from "./kit";
import { dice, TAU } from "./map";
import { raisedLetters } from "./raised-letters";
import { car } from "./vehicles";

const { sin, cos, PI } = Math;
const satin = 0xfff6e8,
  suit = 0x262a4a,
  gold = 0xffbe53,
  rose = 0xd92149,
  hair = 0x552a24;

export function corsage(k: Kit, x: number, y: number, z: number, size: number, c: number) {
  k.local(x, y, z, 0, () => {
    k.scale(size, () => {
      for (let j = 0; j < 6; j++) {
        const t = (j * TAU) / 6;
        k.oval(
          0.222 * cos(t),
          0.218 * sin(t),
          0,
          0.596,
          0.434,
          0.512,
          tone(c, j % 2 ? 1.041 : 0.899),
          Fx.satin,
          7,
          5,
          0.334,
          -0.21,
          t,
        );
      }
      k.oval(0, 0, -0.15, 0.591, 0.592, 0.392, c, Fx.satin, 8, 6);
      k.oval(0, 0, -0.333, 0.293, 0.271, 0.088, tone(c, 0.849), Fx.satin, 7, 4);
    });
  });
}
function forearm(k: Kit, a: V, b: V, c: V, cloth: number, hand: number) {
  k.oval(...a, 0.166, 0.178, 0.168, cloth, Fx.satin, 9, 6);
  k.rod(a, b, 0.084, cloth, Fx.satin, 10, 0.066);
  k.oval(...b, 0.139, 0.14, 0.14, cloth, Fx.satin, 8, 5);
  k.rod(b, c, 0.068, cloth, Fx.satin, 8, 0.046);
  const near: V = b.map((u, j) => u * 0.23 + c[j] * 0.77) as V;
  k.rod(near, c, 0.064, satin, Fx.satin, 8, 0.057);
  k.oval(...c, 0.122, 0.121, 0.125, hand, Fx.paint, 9, 6);
  k.oval(c[0] - 0.049, c[1] + 0.03, c[2] - 0.026, 0.048, 0.079, 0.061, hand, Fx.paint, 6, 4);
}
function groom(k: Kit) {
  const skin = 0xea9b6a;
  face(k, dice(5389), skin, 0x27202c, false, false, "stand");
  k.oval(0, 1.098, 0, 0.472, 0.603, 0.338, suit, Fx.satin, 12, 8, 0, 0, 0, 0.59);
  k.oval(0, 0.862, 0, 0.446, 0.222, 0.344, suit, Fx.satin, 12, 6, 0, 0, 0, 0.687);
  k.oval(0, 1.374, -0.008, 0.276, 0.131, 0.252, satin, Fx.satin, 12, 6);
  for (const d of [-1, 1]) {
    const x = d * 0.11;
    k.rod([x, 0.928, 0], [x, 0.154, 0], 0.117, suit, Fx.satin, 12, 0.084);
    k.rod([x, 0.111, 0], [x, 0.169, 0], 0.091, tone(suit, 0.874), Fx.satin, 12);
    k.oval(x, 0.039, -0.049, 0.188, 0.069, 0.351, 0x191729, Fx.rubber, 12, 5, 0, 0, 0, 0.526);
    k.oval(x, 0.094, -0.048, 0.183, 0.131, 0.336, 0x38202a, Fx.lacquer, 12, 7, 0.111);
    k.tri([0, 1.038, -0.181], [d * 0.121, 1.362, -0.159], [0, 1.409, -0.149], satin, Fx.satin);
    k.tri([0, 1.409, -0.149], [d * 0.121, 1.362, -0.159], [0, 1.038, -0.181], satin, Fx.satin);
    k.rod([d * 0.112, 1.348, -0.136], [0, 1.05, -0.172], 0.054, 0x444966, Fx.satin, 6, 0.012);
    k.oval(d * 0.054, 1.344, -0.183, 0.082, 0.077, 0.063, rose, Fx.satin, 8, 5, 0, 0, d * 0.199, 0.731);
    k.oval(0, 0.969 + d * 0.054, -0.169, 0.024, 0.024, 0.014, gold, Fx.chrome, 7, 5);
  }
  k.oval(0, 1.341, -0.193, 0.049, 0.055, 0.048, 0xa71d36, Fx.satin, 8, 5);
  k.oval(0.14, 1.204, -0.171, 0.054, 0.119, 0.022, 0x307552, Fx.leaf, 6, 4, 0, 0, -0.332);
  corsage(k, 0.159, 1.233, -0.183, 0.084, 0xff6675);
  forearm(k, [-0.209, 1.319, 0], [-0.29, 1.062, 0.044], [-0.447, 1.031, 0.245], suit, skin);
  forearm(k, [0.202, 1.319, 0], [0.271, 1.051, 0.011], [0.247, 0.787, -0.078], suit, skin);
}
function bride(k: Kit) {
  const skin = 0xffbf94;
  face(k, dice(212), skin, hair, true, false, "stand");
  k.oval(0, 1.787, 0.111, 0.303, 0.286, 0.247, hair, Fx.paint, 12, 7);
  k.oval(0, 1.209, 0, 0.441, 0.394, 0.333, satin, Fx.satin, 12, 8, 0, 0, 0, 0.752);
  k.oval(0, 1.35, 0, 0.369, 0.103, 0.243, skin, Fx.paint, 12, 7);
  k.post(0, 1.026, 0, 0.172, 0.186, satin, Fx.satin, 14, 0.209);
  for (let i = -5; i <= 5; i++) {
    const a = i * 0.298;
    k.oval(sin(a) * 0.139, 1.356 - cos(a) * 0.074, -cos(a) * 0.176, 0.027, 0.027, 0.027, satin, Fx.chrome, 7, 5);
  }
  const skirt = (u: number, v: number): V => {
    const a = -u * TAU,
      r =
        0.174 +
        (0.473 * v ** 1.27 + 0.032 * sin(v * PI * 1.24)) * (1 + 0.053 * sin(14 * a + v) + 0.034 * cos(7 * a + v));
    return [sin(a) * r, 1.073 - v * 1.044 + 0.014 * cos(a * 14) * v, cos(a) * r * (0.942 + 0.451 * v) + v * v * 0.355];
  };
  k.sheet(70, 15, skirt, (u, t) => tone(satin, 0.987 + 0.07 * sin(-u * TAU * 14 + t)), Fx.satin, 1);
  for (let i = 0; i < 84; i++) {
    k.rod(skirt(i / 84, 0.964), skirt((i + 1) / 84, 0.964), 0.017, 0xffce97, Fx.satin, 6, 0.017, false);
    if (i % 2 === 0)
      k.oval(...skirt(i / 84, 0.921 + 0.023 * sin((i * PI) / 6)), 0.041, 0.044, 0.042, 0xffecd2, Fx.chrome, 7, 5);
  }
  k.post(0, 1.021, 0, 0.183, 0.067, 0xff9c87, Fx.satin, 16, 0.175);
  for (const d of [-1, 1])
    k.oval(d * 0.091, 1.047, 0.181, 0.181, 0.138, 0.132, 0xff8e78, Fx.satin, 9, 6, 0, 0, -0.331 * d);
  const veil = (u: number, t: number): V => {
    const a = 2 * u - 1;
    return [
      a * (0.123 + 0.283 * t + 0.086 * sin(t * PI)),
      1.858 - t * (1.171 - 0.286 * a * a) + 0.024 * cos(u * 25.1) * t,
      0.228 + 0.424 * t - 0.123 * a * a + 0.027 * sin(11 * PI * u + t) + 0.025 * sin(PI * t),
    ];
  };
  k.sheet(31, 12, veil, (u) => tone(0xffe6db, 1 + 0.053 * sin(u * 11 * PI)), Fx.satin);
  for (let i = 0; i <= 20; i++) {
    k.oval(...veil(i / 20, 1), 0.067, 0.057, 0.064, satin, Fx.satin, 7, 4);
  }
  for (const d of [-1, 1]) {
    k.oval(0.083 * d, 1.825, 0.238, 0.166, 0.091, 0.072, 0xff988b, Fx.satin, 10, 7, 0, 0, 0.33 * d);
  }
  k.oval(0, 1.814, 0.26, 0.087, 0.078, 0.058, 0xffd2b1, Fx.chrome, 9, 6);
  for (let i = -3; i <= 3; i++) {
    const a = i * 0.482;
    corsage(k, 0.181 * sin(a), 1.811 - 0.059 * sin(a) ** 2, -0.155 * cos(a), 0.079, i % 2 === 0 ? satin : 0xff7893);
  }
  forearm(k, [0.185, 1.313, 0], [0.263, 1.049, -0.064], [0.061, 1.023, -0.297], satin, skin);
  forearm(k, [-0.185, 1.313, 0], [-0.269, 1.07, -0.061], [-0.071, 1.05, -0.308], satin, skin);
  k.rod([0, 0.919, -0.237], [0, 1.211, -0.416], 0.047, 0x428041, Fx.woodgrain, 8, 0.062);
  for (let i = 0; i < 10; i++) {
    const a = (i * TAU) / 10;
    k.oval(0.132 * sin(a), 1.187 + 0.084 * cos(a), -0.392, 0.091, 0.275, 0.068, 0x42724a, Fx.leaf, 7, 4, 0.304, 0, -a);
    corsage(k, 0.136 * sin(a), 1.216 + 0.104 * cos(a), -0.455 + 0.048 * cos(a), 0.113, [rose, 0xff8477, satin][i % 3]);
  }
  corsage(k, 0, 1.213, -0.533, 0.171, 0xff5e75);
}
export function couple(k: Kit) {
  k.local(0.341, 0, 0.097, 0.121, () => k.scale(1.058, () => groom(k)));
  k.local(-0.328, 0, 0, -0.13, () => bride(k));
}
export function honeymoon(k: Kit) {
  car(k, 0xfff0c8, false, false, true, 5);
  k.box(0, 0.761, 2.385, 1.596, 0.282, 0.081, satin, Fx.limewash);
  raisedLetters(k, "JUST MARRIED", 0, 0.772, 2.431, 0.128, rose, 0.951, Fx.paint);
  for (const d of [-1, 1]) {
    k.rod([0, 1.012, -2.047], [d * 0.799, 1.086, -1.213], 0.052, rose, Fx.satin, 6);
    k.oval(d * 0.159, 1.042, -2.018, 0.333, 0.187, 0.213, rose, Fx.satin, 10, 6, 0, 0, d * 0.416, 0.781);
    for (let j = 0; j < 5; j++) {
      const z = 1.728 + d * 0.025 + j * 0.087;
      k.oval(d * 0.579, 1.018, z, 0.339, 0.176, 0.193, 0x308048, Fx.leaf, 7, 5, 0, j * 2);
      k.local(d * 0.582, 1.114, z, PI, () =>
        corsage(k, sin(j * 7.34) * 0.079, 0, 0, 0.142, j % 3 === 1 ? satin : 0xff4c61),
      );
    }
    for (let i = 0; i < 3; i++) {
      const x = d * (0.224 + i * 0.217),
        z = 3.28 + 0.356 * sin(i * 1.835 + d);
      k.rod([d * 0.432, 0.394, 2.324], [x, 0.049, z], 0.009, satin, Fx.satin, 5);
      k.rod([x, 0.049, z], [x, 0.049, z + 0.18], 0.047, 0xebd6b8, Fx.chrome, 10);
      k.rod([x, 0.049, z + 0.02], [x, 0.049, z + 0.147], 0.048, i % 2 === 1 ? 0xee675b : 0x42aeb4, Fx.lacquer, 10);
    }
  }
}
