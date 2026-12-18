import { type Grounds } from "./grounds";
import { type Kit, type V, Fx, tone } from "./kit";
import { TAU } from "./map";
import { raisedLetters } from "./raised-letters";
import { prismSites } from "./prism-plan";

const { PI, cos, sin, abs } = Math;
const black = 0x171936,
  gold = 0xe09537,
  honey = 0xffcf6d,
  steel = 0xb3c8d5,
  red = 0xbe294d;
function curve(k: Kit, r: number, c: number, fx: Fx, n: number, f: (u: number) => V) {
  for (let i = 0; i < n; i++) k.rod(f(i / n), f((i + 1) / n), r, c, fx, 7, r, false);
}
function headsets(k: Kit) {
  k.rod([0, 1.674, -0.127], [0, 1.674, 0.127], 1.563, black, Fx.lacquer, 56);
  k.rod([0, 1.674, -0.13], [0, 1.674, 0.13], 0.473, red, Fx.lacquer, 36);
  k.rod([0, 1.674, -0.196], [0, 1.674, 0.196], 0.112, honey, Fx.chrome, 16);
  for (const d of [-1, 1]) {
    k.local(0, 1.674, 0, d === 1 ? 0 : PI, () => {
      for (let j = 0; j < 6; j++)
        k.ring(
          0,
          0,
          0.126,
          0.602 + j * 0.164,
          j % 2 ? 0.015 : 0.008,
          j === 4 ? honey : 0x687091,
          j === 4 ? Fx.lamp : Fx.chrome,
          52,
        );
      for (const v of [-1, 1]) {
        for (let i = 0; i < 3; i++)
          k.box(
            v * 0.983 - i * 0.068,
            v * 0.337 + i * 0.175,
            0.137,
            0.657,
            0.052,
            0.016,
            i === 0 ? 0x596780 : 0x343957,
            Fx.chrome,
            0,
            0,
            0.389,
          );
      }
      k.ring(0, 0, 0.142, 0.421, 0.018, honey, Fx.chrome, 36);
      raisedLetters(k, "SIDE A", 0, 0.226, 0.143, 0.091, honey, 0.916, Fx.lamp);
      raisedLetters(k, "PRISM", 0, -0.228, 0.143, 0.098, 0xffefd0, 1.1, Fx.lamp);
    });
    k.rod([1.592 * d, 1.543, 0], [2.032 * d, 1.543, 0], 0.681, black, Fx.rubber, 20);
    k.rod([1.902 * d, 1.543, 0], [2.228 * d, 1.543, 0], 0.559, red, Fx.lacquer, 20);
    k.rod([2.219 * d, 1.543, 0], [2.313 * d, 1.543, 0], 0.401, gold, Fx.chrome, 20);
    k.rod([2.311 * d, 1.543, 0], [2.337 * d, 1.543, 0], 0.28, honey, Fx.neon, 20);
    k.box(2.037 * d, 2.284, 0, 0.224, 1.211, 0.353, red, Fx.lacquer);
    k.box(2.157 * d, 2.39, 0, 0.052, 0.671, 0.114, honey, Fx.lamp);
    for (const z of [-0.139, 0.139]) {
      curve(k, 0.066, gold, Fx.chrome, 16, (u) => [
        d * 2.037 * cos((PI * u) / 2),
        2.456 + 1.507 * sin((PI * u) / 2),
        z,
      ]);
    }
    curve(k, 0.129, red, Fx.lacquer, 12, (u) => [
      d * 1.984 * cos((PI * (0.166 + 0.834 * u)) / 2),
      2.456 + 1.436 * sin((PI * (0.166 + 0.834 * u)) / 2),
      0,
    ]);
    curve(k, 0.038, honey, Fx.lamp, 16, (u) => [
      d * 2.037 * cos((PI * u) / 2),
      2.456 + 1.507 * sin((PI * u) / 2),
      0.196,
    ]);
  }
}
function onAir(k: Kit) {
  const water = 0x59fff5,
    blue = 0x18729d;
  k.post(0, 0.013, 0, 0.613, 0.194, black, Fx.panel, 22, 0.39);
  k.post(0, 0.185, 0, 0.138, 1.111, gold, Fx.chrome, 14);
  k.oval(0, 2.545, 0, 1.366, 2.034, 1.277, steel, Fx.chrome, 20, 13, 0, 0, 0, 0.51);
  for (const d of [-1, 1]) {
    k.local(0, 2.545, 0, d === 1 ? 0 : PI, () => {
      k.oval(0, 0.047, 0.513, 1.284, 1.776, 0.413, black, Fx.mesh, 16, 10, 0, 0, 0, 0.71);
      for (let i = -4; i <= 4; i++) {
        const extent = 0.637 - 0.014 * i * i;
        const z = 0.727 - 0.006 * i * i;
        k.rod([-extent, i * 0.161 + 0.048, z], [extent, i * 0.161 + 0.048, z], 0.047, steel, Fx.chrome, 7);
      }
      k.box(0, 0.051, 0.721, 0.181, 1.51, 0.104, steel, Fx.chrome);
      k.box(0, 0.051, 0.774, 0.078, 1.168, 0.046, water, Fx.lamp);
    });
    k.rod([0, 1.227, 0], [0.97 * d, 1.227, 0], 0.109, blue, Fx.panel);
    k.post(0.97 * d, 1.223, 0, 0.112, 1.294, blue, Fx.panel);
    k.rod([0.632 * d, 2.512, 0], [1.146 * d, 2.512, 0], 0.229, gold, Fx.chrome, 12);
    for (let i = 0; i < 3; i++) {
      const p = (u: number): V => [
        d * (0.823 + (0.723 + i * 0.455) * cos(u * 1.795 - 0.897)),
        2.417 + (1.117 + 0.412 * i) * sin(1.795 * u - 0.897),
        -0.141,
      ];
      curve(k, 0.069, i === 1 ? honey : water, Fx.neon, 14, p);
      const x = p(0)[0];
      k.post(x, 0.106, -0.141, 0.037, p(0)[1], steel, Fx.chrome, 7);
      for (const t of [0, 1]) {
        const [x, y, z] = p(t);
        k.oval(x, y, z, 0.219, 0.213, 0.209, gold, Fx.chrome, 8, 5);
      }
    }
  }
}
function lucky(k: Kit) {
  const grass = 0x43823e,
    mint = 0x6caf43,
    lemon = 0xccdc6f,
    pink = 0xff738f;
  const bush = (x: number, y: number, z: number, w: number, h: number, d: number, c: number, a = 0) =>
    k.oval(x, y, z, w, h, d, c, Fx.leaf, 16, 10, 0, 0, a, 0.858);
  const dot = (x: number, y: number, z: number, d: number, c: number) => k.oval(x, y, z, d, d, d, c, Fx.lacquer, 10, 6);
  bush(0, 0.921, 0, 1.934, 1.857, 1.386, grass);
  bush(0.088, 0.934, 0.546, 1.24, 1.398, 0.476, lemon);
  for (const d of [-1, 1]) {
    bush(0.635 * d, 0.283, 0.417, 0.842, 0.59, 0.886, mint);
    bush(0.636 * d, 0.239, 0.78, 0.546, 0.346, 0.216, lemon);
  }
  bush(0, 1.719, 0.044, 1.973, 0.392, 1.537, red);
  dot(0, 1.634, 0.898, 0.486, honey);
  k.rod([-0.198, 1.566, 1.079], [0.198, 1.566, 1.079], 0.024, black);
  dot(0, 1.557, 1.105, 0.101, black);
  bush(0, 2.656, 0, 2.483, 1.934, 1.854, mint);
  for (const d of [-1, 1]) {
    k.rod([0.831 * d, 3.129, -0.041], [1.106 * d, 3.897, -0.134], 0.462, grass, Fx.leaf, 9, 0.081);
    k.rod([0.878 * d, 3.246, 0.186], [1.101 * d, 3.814, -0.037], 0.238, pink, Fx.leaf, 9, 0.023);
    bush(0.253 * d, 2.346, 0.886, 0.591, 0.512, 0.255, lemon);
    curve(k, 0.051, black, Fx.rubber, 9, (u) => [
      d * (0.306 + 0.421 * u),
      2.693 + 0.135 * sin(u * PI),
      0.916 - 0.099 * u,
    ]);
    for (let i = 0; i < 3; i++)
      k.rod([0.711 * d, 2.439 - i * 0.11, 0.807], [1.29 * d, 2.587 - i * 0.252, 0.641], 0.029, honey, Fx.chrome);
  }
  dot(0, 2.491, 1.033, 0.19, pink);
  bush(1.17, 1.974, 0.367, 0.582, 1.246, 0.66, mint, -0.333);
  bush(1.518, 2.553, 0.515, 0.772, 0.84, 0.779, mint);
  bush(1.514, 2.492, 0.895, 0.383, 0.29, 0.117, pink);
  for (let i = -1; i <= 1; i++) dot(1.518 + 0.17 * i, 2.727 - 0.056 * abs(i), 0.854, 0.132, pink);
  bush(-0.995, 1.196, 0.421, 0.496, 1.14, 0.674, grass, 0.477);
  bush(-0.797, 0.883, 0.653, 0.651, 0.625, 0.571, mint);
  curve(k, 0.156, grass, Fx.leaf, 15, (t) => [
    -0.538 - 1.173 * sin(t * 2.257),
    0.759 + 0.664 * t - 0.23 * sin(t * PI * 2),
    -0.162,
  ]);
  for (let i = 0; i < 24; i++) {
    const x = cos((TAU * i) / 24) * 2.074,
      z = sin((TAU * i) / 24) * 0.836;
    bush(x, 0.177, z, 0.825, 0.418 + 0.064 * sin(i), 0.64, tone(grass, 1 + 0.26 * cos(i)));
    dot(x, 0.407, z, 0.213, [pink, lemon, honey][i % 3]);
  }
}
export function prismArt(g: Grounds) {
  for (const [i, make] of [lucky, headsets, onAir].entries()) {
    const { ink, light, trim } = prismSites[i];
    const x = [-106.714, -197.671, -196.562][i],
      z = i === 2 ? -518.611 : -649.423,
      a = i === 2 ? PI : 0;
    g.draw((k) =>
      k.local(x, 0, z, a, () => {
        k.box(0, 0.214, 0, 5.433, 0.393, 2.721, ink, Fx.marble);
        k.box(0, 0.387, 0, 5.508, 0.104, 2.807, trim, Fx.chrome);
        k.box(0, 0.417, 0, 5.312, 0.169, 2.637, ink, Fx.panel);
        k.box(0, 0.206, 1.367, 5.221, 0.038, 0.036, light, Fx.lamp);
      }),
    );
    g.detail(x, z, 176, (k) => k.local(0, 0.49, 0, 0, () => make(k)), a);
    g.solid(x, z, 5.42, 2.736, 0.519);
    g.solid(x, z, 4.957, 1.534, 4.14);
    g.lamp(x, z + cos(a) * 1.672, 9, light, 0.779);
    const name = ["LUNA", "PRISM RECORDS", "BAYWAVE FM"][i];
    g.detail(
      x,
      z,
      62,
      (k) => {
        k.box(0, 0.414, 1.383, 2.797, 0.448, 0.094, ink, Fx.panel);
        raisedLetters(k, name, 0, 0.414, 1.439, 0.211, honey, 0.947, Fx.lamp);
      },
      a,
    );
    g.guest(x + (i % 2 ? 3.891 : -3.857), z + cos(a) * 2.62, a + (i % 2 ? 0.923 : -0.94), 0.041, "camera");
  }
}
