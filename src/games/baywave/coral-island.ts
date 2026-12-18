import { CatmullRomCurve3, Vector3 } from "three";
import { type Grounds } from "./grounds";
import { type Kit, Fx, type V } from "./kit";
import { raisedLetters } from "./raised-letters";
import { palm } from "./scenery";
import { TAU, dice } from "./map";

const { sin, cos, PI } = Math;
const pink = 0xff644f,
  orange = 0xff9022,
  periwinkle = 0x7286ee,
  golden = 0xffcb38;
const ink = 0x123759,
  sky = 0x1f9fc5,
  white = 0xffefc5,
  mint = 0x29daba;
function antler(k: Kit, h: number, c: number, seed: number) {
  const r = dice(seed);
  const spur = (from: V, points: V[], size: number) => {
    const path = new CatmullRomCurve3([from, ...points].map((p) => new Vector3(...p)));
    k.tube(path, (t) => size * (1 - 0.491 * t), c, Fx.lacquer, 4 * points.length, 7);
    const [x, y, z] = points[points.length - 1];
    k.oval(x, y, z, size * 1.197, size * 1.496, size * 1.197, white, Fx.lamp, 8, 5);
  };
  const main = (u: number): V => [0.064 * h * sin(6 * u), h * u, 0.027 * cos(8 * u)];
  spur([0, 0, 0], [main(0.52), main(0.794), main(1)], h * 0.095);
  for (const d of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      const t = 0.147 + i * 0.237 + 0.071 * r();
      const [x, y, z] = main(t);
      const spread = d * h * (0.342 - 0.061 * i + 0.084 * r());
      const side = (u: number): V => [
        x + spread * (u + 0.171 * sin(3 * u)),
        y + 0.26 * h * u * u,
        z + 0.134 * sin(u * 4 + 2.36 * i),
      ];
      const [a, b, f] = side(0.576);
      spur([x, y, z], [side(0.431), side(0.794), side(1)], h * 0.059);
      spur(
        [a, b, f],
        [
          [a + 0.169 * spread, b + 0.074 * h, f - 0.104],
          [a - spread * 0.006, b + 0.166 * h, f - 0.135],
        ],
        h * 0.031,
      );
    }
  }
}
function seaStar(k: Kit, r: number, c: number) {
  k.post(0, 0.055, 0, 0.396 * r, 0.056, c, Fx.inflatable, 10);
  for (let i = 0; i < 5; i++)
    k.local(0, 0, 0, (TAU * i) / 5, () => {
      k.rod([0, 0.095, 0.23 * r], [0, 0.031, 0.961 * r], 0.215 * r, c, Fx.lacquer, 8, 0.041 * r);
      k.oval(0, 0.043, 0.953 * r, 0.096 * r, 0.086 * r, 0.119 * r, c, Fx.lacquer, 7, 4);
      for (let j = 0; j < 3; j++) {
        const w = r * (0.102 - j * 0.02);
        k.oval(0, 0.073 + 0.191 * r - j * 0.029, 0.316 * r + 0.16 * r * j, w, w, w, white, Fx.ivory, 6, 4);
      }
    });
}
function reef(k: Kit, d: number) {
  k.post(0, 0, 0, 2.329, 0.307, ink, Fx.porcelain, 28, 2.27);
  k.post(0, 0.272, 0, 2.289, 0.138, golden, Fx.chrome, 28, 2.242);
  k.post(0, 0.391, 0, 2.263, 0.115, mint, Fx.lamp, 28);
  k.post(0, 0.462, 0, 2.267, 0.089, ink, Fx.lacquer, 28);
  k.post(0, 0.549, 0, 2.179, 0.084, sky, Fx.tideTile, 28);
  for (let i = 0; i < 12; i++) {
    const a = (i * TAU) / 12,
      x = 1.883 * sin(a),
      z = 1.879 * cos(a);
    const c = i % 2 ? 0xe5bf82 : 0xffdead;
    k.oval(x, 0.626, z, 0.794, 0.44, 0.574, c, Fx.limestone, 8, 5, 0, a);
  }
  k.oval(0, 0.601, 0, 3.689, 0.713, 3.743, 0xffd18d, Fx.sand, 11, 6);
  k.local(-0.403, 0.849, -0.384, 0.976 * d, () => antler(k, 2.986, d === 1 ? pink : periwinkle, 624 + d));
  k.local(1.179, 0.771, 0.353, -0.693 * d, () => antler(k, 1.647, d === 1 ? periwinkle : orange, 71 + d));
  k.local(-1.112, 0.718, 0.811, 0.296, () => antler(k, 1.372, d > 0 ? orange : pink, 17 + d));
  k.local(0.29, 0.842, 1.164, 0.387, () => k.pitch(0, 0.221, () => seaStar(k, 0.622, d === 1 ? golden : pink)));
  for (let j = 0; j < 11; j++) {
    const t = (j * TAU) / 11;
    k.local(1.246 * sin(t), 0.726, 1.279 * cos(t), t, () => {
      for (let i = -1; i <= 1; i++)
        k.oval(
          i * 0.146,
          0.21,
          0.092 * i,
          0.131,
          0.641 - i * 0.059,
          0.266,
          j % 2 ? mint : 0x81b246,
          Fx.lacquer,
          8,
          5,
          -0.238,
          0,
          -0.557 * i,
        );
    });
  }
}

function arch(k: Kit) {
  for (const d of [-1, 1]) {
    k.post(4.54 * d, 0.022, 0, 0.284, 4.592, ink, Fx.lacquer, 10, 0.144);
    k.post(4.54 * d, 0.031, 0, 0.394, 0.721, sky, Fx.lacquer);
    k.post(4.54 * d, 0.739, 0, 0.325, 0.159, white, Fx.lamp);
    k.rod([4.54 * d, 3.087, 0], [3.111 * d, 4.506, 0], 0.091, golden, Fx.chrome, 8);
  }
  k.box(0, 4.706, 0, 9.585, 0.489, 0.35, ink, Fx.panel);
  k.box(0, 4.481, 0, 9.523, 0.081, 0.39, golden, Fx.lamp);
  k.box(0, 5.078, 0, 6.821, 1.077, 0.455, sky, Fx.lacquer);
  for (const d of [-1, 1])
    k.local(0, 0, 0, d > 0 ? 0 : PI, () => {
      k.box(0, 5.062, 0.201, 6.641, 0.94, 0.164, ink, Fx.lacquer);
      raisedLetters(k, "CORAL LOOP", 0, 5.062, 0.306, 0.533, white, 1.119, Fx.lamp);
      for (const side of [-1, 1]) {
        k.post(side * 4.543, 4.767, 0, 0.121, 1.934, ink, Fx.chrome, 7, 0.064);
        k.oval(side * 4.537, 6.757, 0, 0.224, 0.263, 0.221, golden, Fx.lamp, 8, 6);
        for (let i = 0; i < 4; i++)
          for (let j = 0; j < 2; j++)
            k.front(
              (3.674 + 0.25 * i) * side,
              4.657 + 0.186 * j,
              0.182,
              0.247,
              0.182,
              (i + j) % 2 ? white : ink,
              Fx.paint,
            );
      }
      k.sheet(
        8,
        4,
        (u, v) => [
          4.579 + 1.845 * u,
          5.694 + 0.889 * v - 0.152 * u + 0.064 * sin(u * TAU),
          0.166 * sin(u * 9.137 + 0.497 * v),
        ],
        (u) => (u > 0.384 ? pink : orange),
        Fx.flag,
      );
    });
}
function beach(k: Kit) {
  k.flat(0, 0.02, 0, 11.124, 14.616, ink, Fx.tile);
  k.flat(0, 0.025, 0, 10.783, 14.271, white, Fx.tile);
  k.flat(0, 0.03, 0, 10.431, 13.971, sky, Fx.tideTile);
  for (const d of [-1, 1]) {
    for (const [a, b, c] of [
      [1.132, 1.318, white],
      [1.318, 1.951, 0x48c4c4],
      [1.951, 2.149, white],
      [2.149, 6.812, 0xddaa6a],
    ]) {
      k.sheet(
        36,
        1,
        (u, v) => {
          const x = (u - 0.5) * 10.428,
            h = a + (b - a) * (d < 0 ? v : 1 - v);
          return [x, 0.039, d * (h + 0.323 * sin(0.992 * x) * Math.min(1, 6.812 - h))];
        },
        () => c,
        Fx.tile,
        1,
      );
    }
  }
}
export function coralIsland(g: Grounds) {
  g.draw((k) => k.local(-9.863, 0, 0, 0, () => beach(k)));
  g.detail(-5.653, 0, 192, arch, PI / 2);
  for (const d of [-1, 1]) {
    const x = -10.427,
      z = d * 4.496;
    g.solid(-5.653, 4.54 * d, 0.683, 0.677, 4.768);
    g.detail(x, z, 143, (k) => reef(k, d), d > 0 ? PI / 2 : 0);
    g.solid(x, z, 4.603, 1.702, 3.12);
    for (const sign of [-1, 1]) {
      g.solid(x, z + 1.281 * sign, 3.863, 0.86, 1.783);
      g.solid(x, z + 2.009 * sign, 2.068, 0.596, 0.912);
    }
    g.lamp(x, z, 8.211, d > 0 ? 0xff9547 : 0x91bafa, 0.598);
    g.seat(-14.528, d * 3.158, PI / 2);
    for (const side of [-1, 1]) {
      const a = 25.336 * side,
        b = 13.393 * d;
      g.draw((k) => {
        k.post(a, 0, b, 0.934, 0.103, ink, Fx.panel, 16);
        k.post(a, 0.079, b, 0.831, 0.071, 0x965f43, Fx.stone, 14);
        palm(k, a, b, 7.845 + 1.04 * side, 871 + d * 32 + side * 27, 0.097);
      });
      g.solid(a, b, 0.721, 0.716, 8.416);
      g.post(20.39 * side, 14.968 * d, ink, 0xffcb88, 4.611);
    }
    g.draw((k) => palm(k, -14.766, d * 5.604, 8.13 + d * 0.485, 655 + d * 6, 0.017));
    g.solid(-14.766, d * 5.604, 0.682, 0.712, 8.916);
    g.seat(10.361, d * 6.457, d > 0 ? PI : 0);
    g.post(5.481, d * 6.521, ink, 0x84fddf, 4.441);
  }
  g.sitter(-14.527, 3.484, PI / 2);
  g.sitter(10.371, -6.46);
  g.guest(-7.05, -3.135, 1.218, 0.047, "camera");
  g.guest(-12.129, 7.215, 0.399, 0.028);
  g.guest(7.663, -2.162, -1.143, 0.04);
}
