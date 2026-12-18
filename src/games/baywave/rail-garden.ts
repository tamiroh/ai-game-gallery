import { Fx } from "./kit";
import { type Grounds } from "./grounds";
import { lawn, walkway } from "./landscape";
import { TAU } from "./map";
import { miniatureLine } from "./model-line";
import { pergola, kiosk, table } from "./quayside";
import { waterTower } from "./water-tower";
import { cableSpool, stackPallets } from "./yard-tools";

const { PI } = Math;
const rust = 0xb2653e,
  jade = 0x155456,
  brass = 0xe8a547,
  red = 0xb93427,
  light = 0xffc776;
function gallery(g: Grounds) {
  const x = miniatureLine.x - g.x,
    z = miniatureLine.z - g.z;
  g.draw((k) => {
    k.post(x, 0.016, z, 10.424, 0.025, rust, Fx.cobble, 64);
    k.post(x, 0.039, z, 10.241, 0.01, brass, Fx.chrome, 64);
    k.post(x, 0.047, z, 10.144, 0.01, 0xb77656, Fx.cobble, 64);
    for (let j = 0; j < 48; j++) {
      k.local(x, 0, z, (TAU * j) / 48, () => {
        k.flat(0, 0.062, 9.867, 0.227, 0.261, j % 3 ? 0xe7af7a : jade, Fx.porcelain);
      });
    }
  });
  g.guest(x - 7.21, z - 8.132, -2.417, 0.049, "admire");
  g.guest(x + 8.316, z + 7.138, 0.948, 0.053, "camera");
  g.guest(x + 8.93, z + 5.961, 0.947, 0.048, "stand");
  for (const d of [-1, 1]) {
    g.post(x + d * 8.283, z - 8.4, jade, light, 4.181);
    g.planter(x + 9.992 * d, z - 7.667, 1.271, 4.436, jade, true);
  }
  g.seat(x + 9.007, z + 8.684, PI);
  g.sitter(x + 8.726, z + 8.659, PI);
  g.post(x + 9.914, z + 10.092, jade, light);
  g.seat(x - 8.31, z + 7.791, PI / 2);
  g.tree(x + 5.916, z + 16.718, 7.684, 3);
  g.seat(x + 5.974, z + 18.844, 0);
  g.planter(x + 5.92, z + 14.083, 6.771, 1.417, rust, true);
}
function plate(g: Grounds, x: number, z: number, w: number, d: number, c: number) {
  lawn(g.s, g.x + x - w * 0.5, g.z + z - d * 0.5, g.x + x + w * 0.5, g.z + z + d * 0.5, c);
}
function north(g: Grounds) {
  waterTower(g, -16.742, -44.123);
  g.guest(-9.582, -39.719, 1.137, 0.046, "admire");
  g.post(-24.257, -40.094, jade, light);
  g.post(-6.725, -47.236, jade, light);
  g.tree(-24.593, -46.585, 6.847, 2);
  for (const d of [-1, 1]) {
    const u = -47.518 + 10.664 * d;
    for (const i of [-1, 1]) {
      g.post(u + i * 4.257, -39.404, jade, light);
      table(g, u + i * 2.791, -41.472, d === i ? 0xff8623 : jade);
    }
    kiosk(g, u, -46.652, 0, d === 1 ? 66 : 89, d > 0 ? red : jade, d > 0 ? 11 : 14);
  }
  g.tree(-47.423, -45.784, 8.875, 4);
  g.seat(-47.673, -44.081);
  g.sitter(-47.452, -44.027);
  g.planter(-47.554, -47.776, 9.053, 1.676, rust, true);
  g.guest(-59.331, -44.337, 0.196);
  g.guest(-58.397, -44.329, -0.063);
  plate(g, 12.87, -43.866, 16.642, 10.048, 0x8fa341);
  g.seat(9.319, -42.026);
  g.seat(16.149, -42.097);
  g.sitter(16.011, -42.077);
  for (const i of [8.029, 17.359]) {
    g.post(i, -39.54, jade, light);
    g.tree(i, -45.414, 7.71, i < 9 ? 4 : 1);
  }
  g.planter(12.819, -47.682, 8.446, 1.861, jade, true);
  g.planter(41.284, -44.917, 2.553, 7.448, rust, true);
  g.seat(39.192, -44.735, -PI / 2);
  g.post(39.584, -47.347, jade, light);
  g.tree(43.744, -41.03, 6.611, 2);
  for (const u of [-24.147, 24.134]) {
    g.tree(u, -30.979, 6.314, 4);
    g.post(u, -28.145, jade, light);
  }
}
function east(g: Grounds) {
  cableSpool(g, 28.271, -28.49, 1.767, 1);
  cableSpool(g, 29.638, -24.82, 1.132, 2);
  stackPallets(g, 34.13, -24.356, 13);
  stackPallets(g, 34.207, -22.998, 16);
  for (const d of [-1, 1]) {
    const u = 34.714 + 8.392 * d;
    g.tree(u, -17.471, 7.841, d === 1 ? 3 : 0);
    g.planter(u, -14.127, 3.557, 1.441, rust, true);
    g.seat(u, -12.516);
    if (d > 0) g.sitter(u + 0.421, -12.516);
    g.post(u, -5.864, jade, light);
    g.post(u, -21.858, jade, light);
  }
  kiosk(g, 34.635, -16.275, 0, 7, jade, "cafe");
  g.guest(34.031, -13.764, -0.121);
  table(g, 30.991, -6.874, red);
  table(g, 38.499, -6.874, jade);
  table(g, 34.744, -6.874, brass);
  g.draw((k) => k.flat(34.723, 0.021, -11.783, 20.292, 16.387, 0xb48557, Fx.deck));
}
function south(g: Grounds) {
  for (const d of [-1, 1]) {
    const x = d * 15.74;
    plate(g, x, 33.77, 20.906, 8.151, d === 1 ? 0x9daf53 : 0x769442);
    pergola(g, x, 33.271, 0, jade);
    g.sitter(x - d * 4.097, 32.257, 0, 0.585);
    for (const j of [-1, 1]) {
      g.tree(x + 8.999 * j, 31.778, 7.614, d === j ? 4 : 3);
      g.post(x + 8.913 * j, 36.146, jade, light);
    }
    g.planter(x, 29.008, 8.074, 1.647, rust, true);
  }
  for (const [i, x] of [-56.412, -39.763, -15.841, 15.631, 36.262].entries()) {
    g.planter(x, 47.007, 9.416, 1.883, i % 2 ? rust : jade, true);
    g.seat(x, 45.175, PI);
    if (i % 2 === 1) g.sitter(x - 0.277, 45.181, PI);
    for (const n of [-1, 1]) {
      g.tree(x + 6.53 * n, 46.432, 6.737, i % 2 ? 1 : 4);
      if (n < 0) g.post(x + 6.128 * n, 43.758, jade, light);
    }
  }
}
export function railGarden(g: Grounds) {
  const path = (z: number, a: number, b: number, w = 2.754) =>
    walkway(
      g.s,
      [
        [g.x + a, g.z + z],
        [g.x + (a + b) * 0.5, g.z + z],
        [g.x + b, g.z + z],
      ],
      w,
      Fx.cobble,
      0xb58c73,
      0.073,
    );
  path(-16.353, -65.569, -29.07);
  path(16.627, -65.569, -34.587);
  path(36.977, -65.569, -29.07);
  path(-30.293, -18.728, 18.473);
  north(g);
  g.s.flush(486);
  east(g);
  gallery(g);
  south(g);
}
