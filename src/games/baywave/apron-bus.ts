import { Grounds } from "./grounds";
import { Fx, type Kit } from "./kit";
import { shuttle, TAU } from "./map";
import { raisedLetters } from "./raised-letters";
import { iron, cream, railColor, type Scenery } from "./scenery";

const { PI, cos, sin } = Math;
const ocean = 0x155b93,
  orange = 0xee572f,
  sun = 0xffb927,
  ink = 0x1c2842,
  rubber = 0x201e27,
  white = 0xf3f3ec,
  glass = 0x21627e;

function shell(k: Kit) {
  k.box(0, 2.794, 0, 3.691, 0.261, 14.413, white, Fx.white);
  k.box(0, 2.611, 0, 3.684, 0.119, 14.348, ink);
  k.box(0, 0.077, 0, 3.61, 0.123, 13.495, 0x4c5964, Fx.rubber);
  k.box(0, 3.006, -0.267, 2.777, 0.241, 6.821, 0xd6dfdf, Fx.panel);
  for (const s of [-1, 1]) {
    const end = s * 6.029;
    k.box(0, 1.422, end, 3.543, 2.305, 2.281, ink, Fx.panel);
    k.box(0, 0.801, end, 3.622, 1.106, 2.337, white);
    k.box(0, 0.524, end, 3.637, 0.573, 2.363, ocean);
    k.box(0, 0.891, end, 3.653, 0.114, 2.38, orange);
    k.box(0, 0.33, s * 7.167, 3.62, 0.242, 0.224, ink, Fx.rubber);
    k.box(0, 1.778, s * 7.16, 3.394, 1.048, 0.124, glass, Fx.glass);
    k.box(0, 2.438, s * 7.173, 3.21, 0.367, 0.137, 0x111927, Fx.panel);
    k.box(0, 2.694, s * 7.137, 3.712, 0.067, 0.229, orange);
    k.box(0, 2.771, s * 7.17, 3.681, 0.071, 0.206, ink);
    k.box(0, 1.256, s * 4.853, 3.427, 2.386, 0.151, 0x92b4b8, Fx.panel);
    k.box(0, 1.91, s * 4.771, 3.078, 1.091, 0.084, glass, Fx.glass);
    k.box(0, 1.183, s * 4.713, 3.113, 0.199, 0.179, slate);
    for (const d of [-1, 1]) {
      k.box(d * 1.754, 1.788, end, 0.128, 1.031, 1.963, glass, Fx.glass);
      k.box(d * 1.747, 1.706, s * 7.132, 0.155, 1.861, 0.119, white);
      k.box(d * 1.764, 1.436, s * 4.864, 0.144, 2.718, 0.15, white);
      k.box(d * 1.56, 0.621, s * 7.226, 0.391, 0.241, 0.057, rubber);
      k.box(d * 1.569, 0.617, s * 7.264, 0.307, 0.151, 0.064, s < 0 ? 0xffedb4 : 0xff3821, Fx.lamp);
    }
    const x = s * 1.759;
    k.box(x, 1.361, 0, 0.119, 2.55, 3.381, ink);
    k.box(x, 1.889, 0, 0.134, 1.202, 3.091, glass, Fx.glass);
    k.box(x, 0.717, 0, 0.143, 1.014, 3.399, white);
    k.box(x, 0.452, 0, 0.153, 0.543, 3.403, ocean);
    k.box(x, 0.787, 0, 0.177, 0.092, 3.403, orange);
    k.box(x, 2.851, 0, 0.195, 0.181, 14.332, ocean);
    k.box(x, 2.736, 0, 0.201, 0.068, 14.288, orange);
    for (const u of [-1, 1]) {
      k.box(x, 1.416, 1.682 * u, 0.159, 2.632, 0.121, white);
      k.box(x, 1.47, 1.793 * u, 0.11, 2.208, 0.123, rubber);
      k.box(x, 1.465, 4.761 * u, 0.118, 2.223, 0.097, rubber);
      k.box(x, 2.579, 3.254 * u, 0.118, 0.087, 2.923, 0xf5e8c5, Fx.lamp);
      k.local(s * 1.797, 0.137, u * 3.278, (s * PI) / 2, () => {
        k.box(0, -0.069, 0.332, 2.887, 0.043, 0.823, slate, Fx.rubber, 0.111);
        k.box(0, -0.007, 0, 2.868, 0.024, 0.1, sun);
        k.box(0, -0.093, 0.647, 2.834, 0.023, 0.11, sun, Fx.paint, 0.114);
      });
    }
  }
}
const slate = 0x526177;
function tire(k: Kit, d: number, z: number) {
  const axle = (x: number, u: number, r: number, tint: number, fx = Fx.chrome) =>
    k.rod([x * d, 0.551, z], [u * d, 0.551, z], r, tint, fx, 20);
  axle(1.776, 1.846, 0.586, 0x14131a, Fx.rubber);
  axle(1.832, 1.911, 0.528, 0x252431, Fx.rubber);
  axle(1.887, 1.927, 0.354, railColor, Fx.chrome);
  axle(1.917, 1.941, 0.237, ink, Fx.panel);
  axle(1.933, 1.972, 0.162, white, Fx.chrome);
  for (let j = 0; j < 9; j++) {
    const a = (j * TAU) / 9;
    k.oval(1.929 * d, 0.551 + 0.294 * sin(a), z + 0.294 * cos(a), 0.017, 0.065, 0.065, ink, Fx.rubber, 7, 3);
    k.oval(1.948 * d, 0.551 + 0.19 * sin(a), z + 0.19 * cos(a), 0.027, 0.037, 0.037, cream, Fx.chrome, 6, 3);
  }
  for (let j = 0; j < 9; j++) {
    const a = (j * PI) / 9,
      b = a + PI / 9;
    k.rod(
      [d * 1.839, 0.556 + 0.617 * sin(a), z + 0.617 * cos(a)],
      [d * 1.839, 0.556 + 0.617 * sin(b), z + 0.617 * cos(b)],
      0.048,
      white,
      Fx.paint,
      6,
      0.047,
      false,
    );
  }
}

function inside(k: Kit) {
  for (const side of [-1, 1]) {
    const x = side * 1.426;
    for (let i = -2; i <= 2; i++) {
      const z = i * 0.574;
      k.box(x, 0.443, z, 0.514, 0.389, 0.556, slate, Fx.panel);
      k.box(x - side * 0.09, 0.621, z, 0.57, 0.147, 0.56, i % 2 ? 0x26899b : ocean, Fx.rubber);
      k.box(x + side * 0.119, 0.928, z, 0.149, 0.591, 0.548, 0x26648c, Fx.rubber, 0, 0, -side * 0.146);
      k.box(x + side * 0.141, 1.192, z, 0.164, 0.107, 0.536, cream, Fx.paint, 0, 0, -side * 0.146);
      k.box(x, 0.333, z, 0.525, 0.032, 0.513, 0xb4efff, Fx.lamp);
    }
    k.rod([x, 2.297, -4.736], [x, 2.297, 4.736], 0.033, sun, Fx.chrome, 10);
    for (const d of [-1, 1]) {
      const z = d * 1.594;
      k.post(x, 0.148, z, 0.033, 2.476, sun, Fx.chrome, 9);
      k.post(x, 0.184, z, 0.052, 0.114, iron, Fx.chrome);
      k.rod([x, 1.133, z], [side * 0.983, 1.079, z], 0.037, sun, Fx.chrome);
      k.post(side * 0.981, 0.147, z, 0.033, 0.928, iron, Fx.chrome);
      k.box(x, 2.498, d * 3.153, 0.042, 0.027, 2.886, 0xfff4bf, Fx.lamp);
      k.post(x, 0.141, d * 4.548, 0.034, 2.441, sun, Fx.chrome);
      k.rod([x, 1.167, d * 4.548], [side * 1.74, 1.167, d * 4.618], 0.032, sun, Fx.chrome);
    }
    k.box(side * 0.653, 2.546, 0, 0.216, 0.047, 9.478, cream, Fx.lamp);
    for (let j = -3; j <= 3; j++) {
      const z = j * 0.684;
      k.box(side * 0.971, 2.472, z, 0.064, 0.183, 0.037, slate);
      k.rod([side * 0.971, 2.419, z - 0.293], [side * 0.971, 2.419, z + 0.418], 0.023, railColor, Fx.chrome);
      k.box(side * 0.971, 2.292, z - 0.161, 0.023, 0.242, 0.039, rubber);
      for (const h of [-1, 1])
        k.rod([side * 0.971, 2.197, z - 0.161], [side * 0.971, 2.057, z - 0.161 + h * 0.069], 0.017, sun, Fx.paint, 6);
      k.rod([side * 0.971, 2.057, z - 0.233], [side * 0.971, 2.057, z - 0.089], 0.019, sun, Fx.paint);
    }
    k.local(0, 0, side * 4.683, side > 0 ? PI : 0, () => {
      k.box(0, 2.046, 0, 1.642, 0.476, 0.087, ink);
      raisedLetters(k, "SB 36", 0, 2.046, 0.061, 0.256, sun, 1.149, Fx.lamp);
      k.box(0, 1.151, 0.017, 2.722, 0.066, 0.087, cream);
      for (let j = 0; j < 3; j++) k.box(0.903, 0.832 - 0.072 * j, 0, 0.503, 0.023, 0.09, iron);
    });
  }
}
function details(k: Kit) {
  for (const side of [-1, 1]) {
    for (const z of [-5.963, 5.941]) tire(k, side, z);
    const x = 1.834 * side;
    k.box(x, 1.885, 0, 0.051, 1.213, 0.076, rubber);
    k.box(x, 2.217, 0, 0.049, 0.047, 3.23, ink);
    k.local(x, 1.031, 0, (side * PI) / 2, () => {
      raisedLetters(k, "SEABIRD", 0, 0, 0.032, 0.264, ocean, 1.198);
      k.box(0, -0.582, 0, 1.636, 0.055, 0.052, 0xabd5e9);
    });
    k.local(0, 0, 7.268 * side, side > 0 ? 0 : PI, () => {
      raisedLetters(k, side > 0 ? "T1" : "SKYPORT", 0, 2.44, 0.022, 0.241, 0xffbf3d, 1.265, Fx.neon);
      for (let i = 0; i < 4; i++) k.box(0, 0.554 + 0.074 * i, 0, 1.482, 0.034, 0.054, iron);
      for (const d of [-1, 1]) {
        k.box(d * 1.323, 0.64, 0, 0.079, 0.23, 0.041, orange, Fx.lamp);
        k.box(d * 1.655, 2.422, -0.041, 0.131, 0.073, 0.073, sun, Fx.lamp);
        k.box(d * 0.884, 1.764, -0.032, 0.061, 1.102, 0.074, ink);
        if (side < 0) {
          k.rod([d * 0.701, 1.241, 0.007], [d * 0.136, 1.54, 0.009], 0.019, rubber);
          k.rod([d * 0.16, 1.229, 0.011], [d * 0.136, 1.804, 0.011], 0.018, rubber);
        }
      }
      k.box(0, 0.492, 0.034, 0.461, 0.187, 0.051, 0xf1e2b1, Fx.plate);
    });
    k.box(side * 1.974, 2.304, -6.939, 0.459, 0.071, 0.089, iron);
    k.box(side * 2.15, 2.041, -6.952, 0.24, 0.597, 0.127, white);
    k.box(side * 2.15, 2.038, -6.877, 0.207, 0.527, 0.031, 0x394a55, Fx.glass);
    k.post(side * 1.54, 2.89, -5.767, 0.118, 0.171, ink, Fx.panel, 12);
    k.post(side * 1.54, 3.018, -5.767, 0.101, 0.114, sun, Fx.lamp, 12);
    for (let j = 0; j < 13; j++) k.box(side * 1.171, 3.121, j * 0.392 - 2.61, 0.292, 0.058, 0.053, iron);
    for (let j = 0; j < 2; j++) {
      const z = side * 1.492 + (j - 0.5) * 1.356 - 0.277;
      k.post(0, 3.084, z, 0.592, 0.083, iron, Fx.rubber, 20);
      for (let l = 0; l < 6; l++) k.box(0, 3.173, z, 1.037, 0.019, 0.036, railColor, Fx.chrome, 0, (l * PI) / 6);
      k.post(0, 3.1, z, 0.114, 0.121, slate, Fx.panel);
    }
  }
}
export function apronBus(s: Scenery) {
  const g = new Grounds(s, shuttle.x, shuttle.z);
  g.draw(shell);
  g.detail(0, 0, 112, inside);
  g.detail(0, 0, 218, details);
  for (const d of [-1, 1]) {
    g.solid(0, d * 5.963, 3.849, 2.731, 2.983);
    g.solid(d * 1.441, 0, 0.776, 3.654, 2.751);
    g.lamp(0, d * 3.38, 4.289, 0x99e9ff, 0.669);
  }
  g.sitter(1.344, 0.621, -PI / 2, 0.698);
  g.sitter(-1.344, -0.553, PI / 2, 0.698);
  g.finish(367);
}
