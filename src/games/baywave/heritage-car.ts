import { Fx, type Kit } from "./kit";
import { person } from "./citizens";
import { bogie } from "./rail-sidings";
import { raisedLetters } from "./raised-letters";
import { star } from "./postcard";

const { PI } = Math;
const steel = 0x243044,
  green = 0x075745,
  glass = 0x29526f,
  trim = 0x12916e,
  wood = 0x723928,
  brass = 0xce8030,
  gold = 0xffbd48,
  red = 0xa72e22,
  ivory = 0xffefbf,
  light = 0xffda72;

function headlamp(k: Kit, x: number, y: number, r: number, c: number) {
  k.rod([x, y, 0], [x, y, 0.187], r, brass, Fx.chrome, 18, r * 1.029);
  k.rod([x, y, 0.181], [x, y, 0.214], r * 0.896, steel, Fx.chrome, 19);
  k.oval(x, y, 0.226, 1.526 * r, 1.526 * r, 0.582 * r, c, Fx.lamp, 16, 8);
}
function end(k: Kit) {
  k.box(0, 1.716, 0.026, 3.162, 1.296, 0.171, green, Fx.lacquer);
  k.box(0, 2.956, 0.027, 3.18, 1.743, 0.177, ivory, Fx.lacquer);
  for (const h of [1.149, 2.094, 3.687, 4.433, 4.61, 6.243]) k.box(0, h, 0.121, 3.238, 0.061, 0.104, brass, Fx.chrome);
  k.box(0, 1.016, 0.149, 3.286, 0.261, 0.198, steel, Fx.panel);
  k.box(0, 1.047, 0.23, 3.353, 0.114, 0.086, brass, Fx.chrome);
  for (const d of [-1, 1]) {
    k.rod([d * 1.364, 0.987, 0.216], [d * 1.426, 0.228, 0.609], 0.081, steel, Fx.chrome, 8);
    k.rod([d * 1.383, 0.979, 0.273], [d * 1.428, 2.433, 0.262], 0.036, brass, Fx.chrome, 8);
    k.rod([d * 1.416, 2.418, 0.27], [d * 1.416, 2.418, 0.086], 0.042, brass, Fx.chrome, 8);
    k.rod([d * 1.34, 3.495, 0.124], [d * 1.752, 3.396, 0.427], 0.031, steel, Fx.chrome);
    k.box(d * 1.772, 3.207, 0.426, 0.244, 0.422, 0.141, steel, Fx.lacquer);
    headlamp(k, d * 1.139, 1.665, 0.125, d > 0 ? 0xff4439 : light);
    for (let i = 0; i < 3; i++)
      k.box(d * (0.721 + i * 0.119), 1.758, 0.127, 0.651 - i * 0.118, 0.043, 0.043, gold, Fx.chrome, 0, 0, 0.171 * d);
  }
  k.box(0, 0.218, 0.611, 2.956, 0.122, 0.116, steel, Fx.chrome);
  for (let i = -8; i <= 8; i++) k.rod([0.161 * i, 0.957, 0.232], [0.174 * i, 0.245, 0.611], 0.031, brass, Fx.chrome, 6);
  headlamp(k, 0, 1.632, 0.302, ivory);
  for (let j = -1; j <= 1; j++) {
    const x = j * 1.002;
    k.box(x, 2.874, 0.134, 0.966, 1.247, 0.083, wood, Fx.woodgrain);
    k.front(x, 2.888, 0.188, 0.846, 1.113, glass, Fx.glass);
    k.rod([x - 0.239, 2.348, 0.207], [x + 0.273, 3.052, 0.214], 0.022, steel, Fx.chrome, 6);
    k.rod([x - 0.16, 2.673, 0.229], [x + 0.332, 3.224, 0.239], 0.027, steel, Fx.chrome, 6);
    k.box(x, 5.412, 0.129, 0.943, 1.378, 0.116, wood, Fx.woodgrain);
    k.front(x, 5.411, 0.191, 0.844, 1.247, glass, Fx.glass);
    k.front(x, 5.886, 0.197, 0.822, 0.216, 0xc6ad70, Fx.lamp);
  }
  k.box(0, 4.052, 0.151, 3.108, 0.72, 0.147, green, Fx.lacquer);
  k.box(0, 4.058, 0.213, 2.776, 0.532, 0.122, steel, Fx.panel);
  raisedLetters(k, "HIBIKI", -0.274, 4.066, 0.294, 0.314, ivory, 1.111, Fx.lamp);
  k.box(1.011, 4.066, 0.294, 0.64, 0.502, 0.061, ivory, Fx.lamp);
  raisedLetters(k, "21", 1.011, 4.067, 0.33, 0.306, red, 0.934, Fx.paint);
  k.box(0, 6.083, 0.276, 3.463, 0.089, 0.549, green, Fx.lacquer, -0.088);
  k.box(0, 6.047, 0.547, 3.414, 0.074, 0.067, gold, Fx.chrome);
}
function doors(k: Kit, x: number) {
  for (const d of [-1, 1]) {
    const u = x + d * 0.297;
    k.box(u, 2.465, 0.119, 0.577, 2.484, 0.138, wood, Fx.woodgrain);
    k.box(u, 1.756, 0.197, 0.449, 0.782, 0.047, green, Fx.lacquer);
    k.front(u, 2.889, 0.197, 0.431, 1.089, glass, Fx.glass);
    k.box(u, 2.889, 0.221, 0.029, 1.098, 0.041, wood, Fx.woodgrain);
    k.rod([x + d * 0.694, 1.386, 0.247], [x + d * 0.694, 2.467, 0.247], 0.031, gold, Fx.chrome, 7);
    for (const y of [1.386, 2.467]) k.rod([x + d * 0.694, y, 0.251], [x + d * 0.694, y, 0], 0.037, gold, Fx.chrome);
  }
  for (let i = 0; i < 3; i++) {
    k.box(x, 0.523 + 0.265 * i, 0.27 - 0.058 * i, 1.326, 0.068, 0.223, steel, Fx.chrome);
    k.box(x, 0.528 + 0.265 * i, 0.384 - 0.058 * i, 1.312, 0.048, 0.037, edgeColor, Fx.chrome);
  }
}
const edgeColor = 0xdebd82;
function side(k: Kit) {
  k.box(0, 1.654, 0.061, 14.769, 0.996, 0.096, green, Fx.lacquer);
  k.box(0, 2.917, 0.067, 14.762, 1.523, 0.112, ivory, Fx.lacquer);
  k.box(0, 4.161, 0, 14.866, 0.994, 0.172, green, Fx.lacquer);
  for (const y of [1.164, 1.296, 2.141, 3.638, 3.807, 4.541, 4.693, 6.113])
    k.box(0, y, 0.121, 14.952, 0.061, 0.136, y === 3.807 ? gold : brass, Fx.chrome);
  for (let j = -4; j <= 4; j++) {
    const x = j * 1.116;
    k.box(x, 2.936, 0.101, 1.048, 1.254, 0.112, wood, Fx.woodgrain);
    k.front(x, 2.938, 0.161, 0.906, 1.143, glass, Fx.glass);
    k.front(x, 3.368, 0.169, 0.904, 0.241, 0xffc54a, Fx.lamp);
    k.box(x, 3.234, 0.174, 0.997, 0.07, 0.044, wood, Fx.woodgrain);
    k.box(x, 1.701, 0.132, 1.048, 0.699, 0.081, trim, Fx.lacquer);
    k.box(x, 1.696, 0.166, 0.923, 0.569, 0.061, green, Fx.lacquer);
    if (j === 0) raisedLetters(k, "21", 0, 1.746, 0.211, 0.318, gold, 1.042);
    else star(k, x, 1.72, 0.212, 0.184, brass, Fx.chrome, 5);
  }
  for (const d of [-1, 1]) {
    doors(k, d * 5.943);
    k.box(d * 6.977, 2.917, 0.128, 0.541, 1.254, 0.115, wood, Fx.woodgrain);
    k.front(d * 6.977, 2.916, 0.193, 0.38, 1.123, glass, Fx.glass);
    k.box(d * 7.237, 2.42, 0.099, 0.076, 2.48, 0.186, brass, Fx.chrome);
    k.local(d * 5.733, 4.18, 0.104, 0, () => {
      k.rod([0, 0, 0], [0, 0, 0.104], 0.287, brass, Fx.chrome, 15);
      star(k, 0, 0, 0.119, 0.237, ivory, Fx.lamp, 6);
    });
  }
  k.box(0, 4.161, 0.107, 9.219, 0.573, 0.126, ivory, Fx.lacquer);
  raisedLetters(k, "HIBIKI ELECTRIC", 0, 4.161, 0.189, 0.321, green, 1.601, Fx.paint);
  for (let j = -6; j <= 6; j++) {
    const x = j * 1.137;
    k.box(x, 5.406, 0, 0.106, 1.529, 0.193, ivory, Fx.lacquer);
    k.box(x, 5.396, 0.101, 0.038, 1.564, 0.037, brass, Fx.chrome);
    k.box(x, 5.982, 0, 0.167, 0.228, 0.237, brass, Fx.chrome);
  }
  k.box(0, 4.864, 0, 14.864, 0.484, 0.184, ivory, Fx.lacquer);
  k.box(0, 5.103, 0.022, 14.816, 0.091, 0.228, wood, Fx.woodgrain);
  k.rod([-7.446, 5.348, 0.012], [7.446, 5.348, 0.012], 0.046, brass, Fx.chrome, 8);
}

function trolleyPole(k: Kit) {
  k.box(0, 6.128, 0, 15.211, 0.166, 3.531, wood, Fx.woodgrain);
  k.oval(0, 6.291, 0, 15.387, 0.705, 3.637, green, Fx.lacquer, 24, 11, 0, 0, 0, 0.33);
  k.box(0, 6.538, 0, 12.584, 0.32, 2.41, ivory, Fx.panel);
  k.box(0, 6.73, 0, 12.683, 0.137, 2.529, steel, Fx.chrome);
  for (const d of [-1, 1]) {
    for (let j = -9; j <= 9; j++) k.box(j * 0.62, 6.564, d * 1.212, 0.486, 0.161, 0.027, glass, Fx.glass);
    for (let j = -5; j <= 5; j++) k.box(j * 1.194, 6.028, d * 0.856, 0.682, 0.061, 0.227, light, Fx.lamp);
    for (const x of [-1, 1]) {
      k.post(x * 0.991, 6.754, d * 0.442, 0.119, 0.227, red, Fx.lacquer);
      k.rod([x * 0.791, 6.976, d * 0.442], [x * 2.226, 7.707, d * 0.467], 0.059, steel, Fx.chrome, 8);
      k.rod([x * 2.226, 7.707, d * 0.467], [x * 0.417, 8.466, d * 0.447], 0.048, brass, Fx.chrome, 8);
    }
    k.rod([-1.446, 6.976, d * 0.442], [1.446, 6.976, d * 0.442], 0.065, steel, Fx.chrome);
    k.rod([d * 0.411, 8.466, -0.868], [d * 0.411, 8.466, 0.868], 0.064, steel, Fx.chrome);
    k.rod([-0.484, 8.463, d * 0.484], [0.484, 8.463, d * 0.484], 0.067, steel, Fx.chrome);
  }
}
export function heritageCar(k: Kit) {
  k.box(0, 1.22, 0, 14.836, 0.312, 3.127, steel, Fx.panel);
  k.box(0, 0.817, 0, 4.933, 0.599, 1.946, green, Fx.panel);
  k.box(0, 4.051, 0, 14.744, 0.424, 3.033, wood, Fx.deck);
  k.box(0, 4.293, 0, 14.696, 0.067, 3.119, 0xad703f, Fx.deck);
  for (const d of [-1, 1]) {
    bogie(k, d * 4.32);
    k.local(d * 7.43, 0, 0, (d * PI) / 2, () => end(k));
    k.local(0, 0, d * 1.484, d < 0 ? PI : 0, () => side(k));
    for (let j = -4; j <= 4; j++) {
      const x = j * 1.249,
        z = d * 0.904;
      k.box(x, 4.574, z, 0.414, 0.512, 0.698, wood, Fx.woodgrain);
      k.box(x, 4.791, z, 0.681, 0.118, 0.846, red, Fx.lacquer);
      k.box(x - 0.287, 5.156, z, 0.137, 0.741, 0.864, wood, Fx.woodgrain, 0, 0, 0.097);
      k.box(x - 0.214, 5.167, z, 0.117, 0.594, 0.789, red, Fx.lacquer, 0, 0, 0.093);
      k.box(x - 0.331, 5.522, z, 0.121, 0.098, 0.873, brass, Fx.chrome);
      if ((d === 1 && [3, -2, -3].includes(j)) || (d === -1 && [1, -2].includes(j))) {
        k.local(x, 4.093, z, -PI / 2, () => person(k, j * 611 + 97 + d, "seated"));
      }
    }
    for (let i = -9; i <= 9; i++) k.box(i * 0.206, 0.837, d * 0.98, 0.081, 0.383, 0.081, steel, Fx.chrome);
  }
  trolleyPole(k);
}
