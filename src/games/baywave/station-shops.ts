import { Fx, type Kit } from "./kit";
import type { Grounds } from "./grounds";
import { person } from "./citizens";
import { bogie } from "./rail-sidings";
import { raisedLetters } from "./raised-letters";
import { star } from "./postcard";
import { podium } from "./platform-stalls";
import { pivot } from "./machine";

const { PI } = Math;
const brass = 0xde8c37,
  honey = 0xffc647,
  ivory = 0xffe9c1,
  glass = 0x386388,
  oak = 0x9e4e2d,
  ink = 0x17334b;
const cars = [
  { c: 0x174586, trim: 0xc95332, name: "BIRD", item: "JAZZ", n: "22" },
  { c: 0x87333b, trim: 0x1a5967, name: "MIST", item: "PIANO", n: "23" },
  { c: 0x006262, trim: 0xe96727, name: "BEAN", item: "COFFEE", n: "25" },
  { c: 0xb84726, trim: 0x184562, name: "STEAM", item: "WORKS", n: "26" },
];
function ends(k: Kit, i: number) {
  const { c, n } = cars[i];
  k.box(0, 2.257, 0, 2.687, 2.404, 0.157, c, Fx.lacquer);
  k.box(0, 2.646, 0.093, 2.692, 1.262, 0.118, ivory, Fx.lacquer);
  k.box(0, 2.186, 0.153, 1.094, 2.231, 0.087, oak, Fx.woodgrain);
  k.front(0, 2.629, 0.199, 0.88, 1.018, glass, Fx.glass);
  k.box(0, 1.657, 0.213, 0.898, 0.638, 0.061, c, Fx.lacquer);
  k.box(0.411, 2.041, 0.272, 0.083, 0.234, 0.067, brass, Fx.chrome);
  k.box(0, 3.464, 0.146, 2.517, 0.443, 0.136, ink, Fx.panel);
  raisedLetters(k, "HIBIKI", -0.233, 3.466, 0.219, 0.226, ivory, 1.183, Fx.lamp);
  k.box(0.827, 3.468, 0.219, 0.533, 0.34, 0.039, ivory, Fx.lamp);
  raisedLetters(k, n, 0.836, 3.461, 0.243, 0.202, ink, 0.989);
  k.box(0, 0.989, 0.079, 2.858, 0.242, 0.473, ink, Fx.panel);
  k.box(0, 0.964, 0.337, 2.834, 0.077, 0.086, brass, Fx.chrome);
  for (const d of [-1, 1]) {
    const x = 0.923 * d;
    k.rod([x, 1.52, 0.061], [x, 1.52, 0.177], 0.224, brass, Fx.chrome, 15);
    k.oval(x, 1.522, 0.191, 0.311, 0.314, 0.114, d < 0 ? 0xff4726 : 0xffd675, Fx.lamp, 12, 7);
    k.front(x, 2.523, 0.162, 0.565, 0.786, glass, Fx.glass);
    k.front(x, 3.024, 0.163, 0.566, 0.141, 0xffc571, Fx.lamp);
    k.rod([x - 0.203, 2.186, 0.191], [x + 0.182, 2.768, 0.193], 0.018, ink, Fx.chrome, 6);
    k.rod([0.538 * d, 1.366, 0.244], [0.538 * d, 2.466, 0.244], 0.033, brass, Fx.chrome, 8);
    k.rod([d * 0.878, 0.941, 0.161], [d * 0.878, 0.941, 0.517], 0.107, ink, Fx.chrome, 8);
    k.rod([d * 0.878, 0.941, 0.504], [d * 0.878, 0.941, 0.598], 0.188, 0x383541, Fx.chrome, 11);
    k.box(d * 1.285, 2.292, 0.091, 0.103, 2.429, 0.137, brass, Fx.chrome);
  }
  for (let j = 0; j < 2; j++) k.box(0, 0.454 + j * 0.224, 0.453 - j * 0.168, 1.041, 0.079, 0.218, brass, Fx.chrome);
}
function shell(k: Kit, i: number) {
  const { c, trim } = cars[i];
  k.box(0, 1.089, 0, 15.14, 0.248, 2.804, ink, Fx.panel);
  k.box(0, 1.311, 0, 15.044, 0.281, 2.723, c, Fx.lacquer);
  k.box(0, 2.483, -1.239, 15.01, 2.326, 0.162, c, Fx.lacquer);
  k.box(0, 2.541, -1.348, 15.09, 1.417, 0.063, ivory, Fx.lacquer);
  k.box(0, 3.681, 0, 15.323, 0.172, 2.887, c, Fx.lacquer);
  k.oval(0, 3.802, 0, 15.447, 0.684, 2.983, ivory, Fx.lacquer, 24, 10, 0, 0, 0, 0.392);
  k.box(0, 4.116, 0, 12.036, 0.262, 1.627, trim, Fx.panel);
  k.box(0, 4.284, 0, 12.235, 0.097, 1.782, ink, Fx.panel);
  for (const d of [-1, 1]) {
    for (const h of [1.166, 1.432, 3.629]) k.box(0, h, d * 1.362, 15.144, 0.049, 0.092, brass, Fx.chrome);
    k.box(d * 5.461, 2.503, 0, 4.031, 2.243, 2.643, c, Fx.lacquer);
    k.box(d * 5.43, 2.562, 1.311, 4.081, 1.391, 0.083, ivory, Fx.porcelain);
    k.box(d * 5.484, 0.866, 0, 3.851, 0.443, 2.041, ink, Fx.panel);
    k.box(d * 5.519, 2.682, 1.366, 3.896, 1.084, 0.041, glass, Fx.glass);
    for (let j = -5; j <= 5; j++) k.box(j * 1.018, 4.166, d * 0.823, 0.746, 0.13, 0.044, glass, Fx.glass);
  }
  k.box(0, 0.753, 0, 5.942, 0.509, 1.927, c, Fx.panel);
  k.box(0, 0.619, 0, 5.992, 0.074, 2.031, ink, Fx.chrome);
  k.box(0, 2.54, -1.393, 14.693, 1.031, 0.044, glass, Fx.glass);
  k.box(0, 3.303, 1.456, 7.146, 0.677, 0.383, trim, Fx.lacquer);
  k.box(0, 1.433, 1.352, 7.08, 0.115, 1.21, oak, Fx.woodgrain);
  for (let j = -7; j <= 7; j++)
    k.box(0.474 * j, 3.009, 1.854, 0.477, 0.116, 1.322, j % 2 ? trim : ivory, Fx.lacquer, 0.162);
}
function fittings(k: Kit, i: number) {
  const { c, n, name, item, trim } = cars[i];
  for (const d of [-1, 1]) {
    k.local(d * 7.479, 0, 0, (d * PI) / 2, () => ends(k, i));
    k.local(d * 5.211, -0.146, 0, 0, () => bogie(k, 0));
    k.box(d * 3.551, 2.274, 1.44, 0.138, 1.717, 0.184, oak, Fx.woodgrain);
    k.rod([d * 3.411, 2.316, 1.467], [d * 3.421, 2.87, 2.31], 0.031, brass, Fx.chrome);
    k.post(d * 3.473, 0.951, 1.87, 0.043, 0.463, ink, Fx.chrome, 7);
    k.rod([d * 3.469, 0.971, 1.343], [d * 3.47, 0.983, 1.889], 0.052, ink, Fx.chrome, 6);
    k.box(0, 3.318 + d * 0.318, 1.669, 7.199, 0.058, 0.093, honey, Fx.chrome);
    k.rod([d * 2.853, 3.327, 1.627], [d * 2.853, 3.327, 1.714], 0.228, c, Fx.lacquer, 16);
    star(k, d * 2.853, 3.327, 1.732, 0.196, honey, Fx.lamp, 6);
    for (let j = 0; j < 4; j++) {
      const x = d * (4.047 + 0.965 * j);
      k.box(x, 2.684, 1.398, 0.084, 1.113, 0.06, brass, Fx.chrome);
      k.front(x - 0.469 * d, 3.038, 1.403, 0.861, 0.24, 0xffb665, Fx.lamp);
      k.box(x - 0.469 * d, 2.884, 1.43, 0.913, 0.04, 0.058, oak, Fx.woodgrain);
      k.box(x - 0.469 * d, 1.691, 1.347, 0.82, 0.399, 0.063, trim, Fx.lacquer);
    }
    k.local(d * 6.548, 0, 1.372, 0, () => {
      k.box(0, 2.389, 0, 1.22, 2.317, 0.087, oak, Fx.woodgrain);
      for (const f of [-1, 1]) {
        k.box(0.297 * f, 2.396, 0.061, 0.529, 2.199, 0.042, c, Fx.lacquer);
        k.front(0.297 * f, 2.716, 0.094, 0.434, 1.141, glass, Fx.glass);
        k.box(0.297 * f, 1.743, 0.082, 0.449, 0.586, 0.048, trim, Fx.lacquer);
        k.rod([0.607 * f, 1.465, 0.204], [0.607 * f, 2.418, 0.202], 0.026, honey, Fx.chrome, 6);
        for (const h of [1.464, 2.413]) k.rod([0.607 * f, h, 0.211], [0.607 * f, h, 0.012], 0.031, honey, Fx.chrome);
      }
      for (let j = 0; j < 3; j++) k.box(0, 0.349 + 0.254 * j, 0.443 - 0.122 * j, 1.324, 0.074, 0.342, ink, Fx.chrome);
    });
  }
  raisedLetters(k, name + "   " + item, 0, 3.322, 1.686, 0.324, ivory, 1.117, Fx.lamp);
  k.box(0, 2.892, 2.494, 7.151, 0.066, 0.079, brass, Fx.chrome);
  k.box(0, 2.934, 1.804, 6.422, 0.069, 0.149, ivory, Fx.lamp);
  k.box(0, 1.439, 1.953, 7.179, 0.064, 0.034, brass, Fx.chrome);
  k.local(0, 0, 0, PI, () => {
    for (let j = -7; j <= 7; j++) {
      k.box(j * 1.037, 2.523, 1.427, 0.107, 1.117, 0.054, oak, Fx.woodgrain);
      if (j === 7) continue;
      k.front((j + 0.5) * 1.037, 2.859, 1.421, 0.932, 0.249, 0xffb85d, Fx.lamp);
      k.box((j + 0.5) * 1.037, 2.712, 1.436, 0.996, 0.047, 0.049, oak);
    }
    k.box(0, 1.714, 1.399, 6.623, 0.568, 0.064, trim, Fx.lacquer);
    raisedLetters(k, name + "   " + n, 0, 1.714, 1.44, 0.311, ivory, 1.291, Fx.lamp);
    for (const d of [-1, 1])
      for (const y of [1.566, 1.684, 1.802]) k.box(d * 5.219, y, 1.38, 3.417, 0.038, 0.033, brass, Fx.chrome);
  });
}
export function railwayShop(g: Grounds, x: number, i: number) {
  const d = i % 2 ? 1 : -1;
  const z = pivot.z - g.z + pivot.rail * d;
  const angle = d < 0 ? PI : 0;
  g.draw((k) => k.local(x, 0, z, angle, () => shell(k, i)));
  g.detail(x, z, 144, (k) => fittings(k, i), angle);
  g.detail(
    x,
    z,
    74,
    (k) => {
      k.local(0, 0.513, 0.594, PI, () => person(k, 79487 + i * 611, "dj", false, i === 2 ? "agent" : "crew"));
      podium(k, i);
    },
    angle,
  );
  g.solid(x, z, 15.433, 2.889, 4.27);
  g.solid(x, z + 1.694 * d, 7.14, 0.533, 1.483);
  for (const b of [-1, 1]) {
    g.solid(x + 6.548 * b, z + 1.669 * d, 1.357, 0.459, 0.956);
    g.solid(x + 7.897 * b, z, 0.411, 2.093, 1.086);
  }
  g.guest(x + 1.32 * d, z + 2.93 * d, angle + 0.318);
  g.guest(x + 2.337 * d, z + 3.138 * d, angle + 0.587, 0.049, i % 2 ? "stand" : "admire");
  g.lamp(x, z + 1.719 * d, 9.481, 0xffca7b, 0.565);
}
