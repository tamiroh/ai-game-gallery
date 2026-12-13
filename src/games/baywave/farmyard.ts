import { type TerracePlants } from "./bougainvillea";
import { Grounds } from "./grounds";
import { Fx, type Kit } from "./kit";
import { height } from "./map";
import { path } from "./hillside-lanes";
import { badge } from "./signs";
import { villa } from "./stucco";
import { type Scenery } from "./scenery";

const { PI, hypot, atan2, cos, sin } = Math;
const wood = 0x904524,
  snow = 0xfff3d9,
  red = 0xc73323,
  shingle = 0x374151,
  black = 0x252432;
function barn(k: Kit) {
  k.box(0, -1.521, 0, 16.142, 3.341, 10.641, 0xb58d62, Fx.stone);
  k.box(0, 3.04, 0, 16, 6.08, 10.54, red, Fx.siding);
  for (const d of [-1, 1]) {
    for (const end of [-1, 1]) {
      const z = end * 5.27;
      k.box(d * 7.994, 3.038, z, 0.231, 6.133, 0.253, snow, Fx.deck);
    }
    for (const [x, y, u, v] of [
      [8.376, 5.474, 5.661, 10.416],
      [5.71, 10.376, 0, 12.772],
    ]) {
      const angle = atan2(y - v, x - u) * d;
      const w = hypot(x - u, y - v) + 0.089,
        a = d * 0.5 * (x + u),
        b = 0.5 * (y + v);
      k.box(a, b, 0, w, 0.228, 11.563, shingle, Fx.roof, 0, 0, angle);
      for (const end of [-1, 1]) k.box(a, b, end * 5.81, w + 0.084, 0.269, 0.163, snow, Fx.deck, 0, 0, angle);
      for (let i = -5; i <= 5; i++) k.box(a, b + 0.176, i, w, 0.051, 0.044, 0x6f7880, Fx.chrome, 0, 0, angle);
    }
    k.box(d * 8.191, 5.637, 0, 0.199, 0.231, 11.58, snow, Fx.deck);
  }
  k.box(0, 12.771, 0, 0.579, 0.227, 11.731, 0x5f6d75, Fx.chrome);
  for (const angle of [0, PI])
    k.local(0, 0, 0, angle, () => {
      k.quad([-8, 6, 5.271], [8, 6, 5.271], [5.66, 10.331, 5.271], [-5.66, 10.331, 5.271], red, Fx.siding);
      k.tri([-5.66, 10.331, 5.271], [5.66, 10.331, 5.271], [0, 12.711, 5.271], red, Fx.siding);
      k.box(0, 5.812, 5.294, 15.974, 0.28, 0.185, snow, Fx.deck);
      k.box(0, 1.671, 5.311, 4.21, 3.371, 0.12, 0x612827, Fx.deck);
      k.box(0, 7.656, 5.366, 3.273, 2.898, 0.166, snow, Fx.deck);
      k.box(0, 7.656, 5.481, 2.962, 2.592, 0.171, 0x46323a, Fx.window + 6);
      for (let j = -1; j <= 1; j++) {
        k.box(j * 0.764, 7.656, 5.595, 0.058, 2.687, 0.063, snow);
        k.box(0, 7.656 + j * 0.636, 5.595, 3.02, 0.049, 0.067, snow);
      }
      for (const d of [-1, 1]) {
        const x = d * 0.999,
          z = 5.5;
        k.box(x, 1.627, z, 1.977, 3.24, 0.21, red, Fx.siding);
        for (const e of [-1, 1]) {
          k.box(x + 0.914 * e, 1.639, z + 0.124, 0.13, 3.266, 0.123, snow, Fx.deck);
          k.box(x, 1.639 + 1.521 * e, z + 0.142, 1.931, 0.117, 0.119, snow, Fx.deck);
          k.box(x, 1.639, z + 0.154, 0.144, 3.423, 0.08, snow, Fx.deck, 0, 0, e * 0.529);
        }
        k.box(d * 0.139, 1.411, z + 0.248, 0.064, 0.536, 0.074, black);
        for (const side of [3.56, 6.597]) {
          k.box(side * d, 2.78, 5.346, 1.958, 1.734, 0.169, snow, Fx.deck);
          k.box(side * d, 2.783, 5.447, 1.731, 1.518, 0.089, 0x46323a, Fx.window + 8);
          k.box(side * d, 2.756, 5.543, 1.9, 0.072, 0.056, snow);
          k.box(side * d, 2.756, 5.546, 0.088, 1.627, 0.067, snow);
        }
        k.oval(d * 2.313, 4.351, 5.72, 0.363, 0.416, 0.356, 0xffdc8a, Fx.lamp);
        k.post(d * 2.313, 4.476, 5.72, 0.443, 0.18, shingle, Fx.paint, 12, 0.138);
        k.rod([d * 2.313, 4.65, 5.72], [d * 2.313, 5.014, 5.192], 0.06, shingle);
      }
      k.box(0, 4.534, 5.495, 3.857, 1.224, 0.272, wood, Fx.deck);
      badge(k, 0, 4.534, 5.647, 3.61, 1.048, "clover");
    });
  k.box(0, 13.358, -0.799, 2.311, 2.11, 2.311, snow, Fx.deck);
  for (let d = 0; d < 4; d++)
    k.local(0, 13.591, -0.799, d * PI * 0.5, () => {
      k.box(0, 0, 1.166, 1.812, 1.142, 0.064, black);
      for (let j = -3; j <= 3; j++) k.box(0, j * 0.148, 1.226, 1.844, 0.082, 0.144, 0x8d9693, Fx.chrome, 0.291);
    });
  k.local(0, 14.363, -0.799, PI / 4, () => k.post(0, 0, 0, 2.215, 1.104, shingle, Fx.roof, 4, 0.129));
  k.post(0, 15.441, -0.799, 0.053, 1.512, black);
  k.rod([-1, 16.343, -0.799], [1, 16.343, -0.799], 0.069, 0xe1a131, Fx.chrome);
  k.rod([1, 16.343, -0.799], [1.337, 16.343, -0.799], 0.224, 0xe1a131, Fx.chrome, 3, 0);
  k.oval(-0.966, 16.344, -0.799, 0.547, 0.55, 0.117, 0xd78d31, Fx.chrome);
}
function silo(k: Kit) {
  k.post(0, -2.716, 0, 2.316, 16.871, 0xb2ac99, Fx.concrete, 24);
  k.post(0, 12.014, 0, 2.337, 2.333, red, Fx.paint, 24);
  k.oval(0, 14.172, 0, 4.873, 4.474, 4.873, 0xb8b9a4, Fx.chrome, 24, 16);
  k.post(0, 16.132, 0, 0.418, 0.953, 0xf6ebc4, Fx.paint, 12);
  k.post(0, 17.051, 0, 0.683, 0.311, red, Fx.paint, 12, 0.079);
  for (let j = 0; j < 11; j++) k.post(0, 1.291 * j, 0, 2.36, 0.101, 0x815e49, Fx.chrome, 24);
  for (const d of [-1, 1]) k.post(d * 0.297, 0, -2.627, 0.054, 15.192, black, Fx.chrome, 7);
  for (let j = 0; j < 43; j++)
    k.rod([-0.311, j * 0.341 + 0.273, -2.627], [0.311, j * 0.341 + 0.273, -2.627], 0.042, 0x757675, Fx.chrome, 6);
}
function hay(k: Kit, x: number, y: number, z: number) {
  k.rod([x, y + 0.719, z - 0.662], [x, y + 0.719, z + 0.676], 0.722, 0xde9d30, Fx.deck, 14);
  for (const d of [-1, 1]) {
    const v = z + d * 0.382;
    k.rod([x, y + 0.719, v - 0.05], [x, y + 0.719, v + 0.05], 0.737, 0xa66823, Fx.deck, 14, 0.737, false);
    k.rod([x, y + 0.719, z + d * 0.66], [x, y + 0.719, z + d * 0.685], 0.45, 0xe4a231, Fx.deck, 14);
  }
}
function tractor(k: Kit) {
  for (const side of [-1, 1])
    for (const axle of [-1, 1]) {
      const r = axle < 0 ? 0.775 : 0.445;
      const x = side * (axle > 0 ? 0.671 : 0.801),
        z = axle * 0.976;
      k.rod([x - 0.207, r, z], [x + 0.207, r, z], r, black, Fx.rubber, 17);
      for (let j = 0; j < 18; j++) {
        const a = (j * PI) / 9;
        k.box(x, r + r * cos(a), z + r * sin(a), 0.451, 0.066, 0.192, 0x39373c, Fx.rubber, a, 0.219 * side);
      }
      const a = x + 0.223 * side;
      k.rod([x, r, z], [a, r, z], r * 0.63, snow, Fx.paint, 12);
      k.rod([a, r, z], [a + 0.068 * side, r, z], r * 0.44, red, Fx.paint, 10);
      k.rod([a, r, z], [a + 0.098 * side, r, z], r * 0.211, 0xffcb5e, Fx.chrome, 8);
    }
  k.box(0, 0.616, 0, 1.341, 0.389, 2.822, 0x39333a, Fx.chrome);
  k.oval(0, 1.049, 0.566, 0.916, 0.883, 2.078, red, Fx.paint, 14, 9, 0, 0, 0, 0.367);
  k.box(0, 0.986, 1.618, 0.712, 0.626, 0.072, black);
  for (let j = -4; j <= 4; j++) k.box(j * 0.077, 0.976, 1.663, 0.024, 0.601, 0.042, 0xadaca6, Fx.chrome);
  k.box(0, 0.616, 1.743, 1.315, 0.179, 0.226, 0x605f5a, Fx.chrome);
  k.post(0.27, 1.284, 0.977, 0.058, 1.296, black, Fx.chrome);
  k.post(0.27, 1.582, 0.977, 0.094, 0.673, 0x765547, Fx.chrome);
  k.box(0, 1.329, -0.866, 0.629, 0.216, 0.551, 0x523527, Fx.deck);
  k.box(0, 1.538, -1.126, 0.731, 0.583, 0.173, 0x48302a, Fx.deck, 0.135);
  k.rod([0, 1, -0.316], [0, 1.713, -0.473], 0.061, black);
  k.rod([0, 1.709, -0.477], [0, 1.742, -0.488], 0.266, black);
  for (const d of [-1, 1]) {
    k.box(d * 0.856, 1.616, -0.927, 0.707, 0.113, 1.166, red);
    k.oval(d * 0.487, 1.346, 1.463, 0.211, 0.213, 0.217, 0xffe8ab, Fx.lamp);
    k.post(d * 0.537, 1.013, -1.394, 0.066, 1.748, 0x573631, Fx.chrome);
  }
  k.oval(0, 2.761, -0.779, 2.066, 0.113, 1.714, red, Fx.paint, 14, 6, 0, 0, 0, 0.64);
}

function shed(g: Grounds, x: number, z: number, a: number) {
  const w = 9.541,
    d = 7.231;
  g.structure(x, z, w, d, 5.845);
  g.draw((k) =>
    k.local(x, 0, z, a, () => {
      k.box(0, 1.814, 0, w, 3.874, d, red, Fx.siding);
      k.box(0, 3.841, 0, w + 0.531, 0.231, d + 0.359, snow, Fx.deck);
      for (const e of [0, PI])
        k.local(0, 0, 0, e, () => {
          k.tri([-w / 2, 3.754, d / 2], [w / 2, 3.754, d / 2], [0, 6.731, d / 2], red, Fx.siding);
          k.box(0, 1.633, d / 2, 4.451, 3.293, 0.163, wood, Fx.deck);
          k.box(0, 4.866, d / 2, 1.211, 1.431, 0.152, snow);
          k.box(0, 4.866, d / 2 + 0.124, 1.002, 1.224, 0.147, 0x41343e, Fx.window + 6);
          for (const side of [-1, 1]) {
            k.box(side * 2.615, 5.151, 0, 6.221, 0.259, 7.941, shingle, Fx.roof, 0, 0, -side * 0.548);
            k.box(side * 2.615, 5.151, 3.953, 6.237, 0.327, 0.102, snow, Fx.deck, 0, 0, -side * 0.548);
            k.box(side * 1.097, 1.663, d / 2 + 0.125, 2.089, 3.19, 0.119, red, Fx.siding);
            for (const b of [-1, 1]) {
              k.box(side * 1.097, 1.663, d / 2 + 0.193, 0.096, 3.777, 0.087, snow, Fx.deck, 0, 0, b * 0.578);
              k.box(side * 1.097 + b * 1.089, 1.663, d / 2 + 0.183, 0.109, 3.322, 0.087, snow, Fx.deck);
              k.box(side * 1.097, 1.663 + b * 1.572, d / 2 + 0.187, 2.246, 0.11, 0.092, snow, Fx.deck);
            }
          }
          k.box(-w * 0.5, 1.916, d / 2, 0.142, 3.821, 0.163, snow, Fx.deck);
          k.box(w * 0.5, 1.916, d / 2, 0.142, 3.821, 0.163, snow, Fx.deck);
        });
    }),
  );
}
export function farmyard(s: Scenery, plants: TerracePlants) {
  const x = 3086,
    z = 809.56,
    y = 46.514;
  const g = new Grounds(s, x, z, y);
  path(s, x, 797.142, x, 803.714, 4.583, "trail", false);
  g.draw((k) => k.local(0, 0, 0, PI, () => barn(k)));
  g.lamp(0, -7.24, 11.51, 0xffc561, 0.672);
  g.structure(0, 0, 16.123, 10.93, 13.117);
  const px = x + 11.162,
    pz = z - 3.609,
    py = height(px, pz);
  g.draw((k) => k.local(px - x, py - y, pz - z, 0, () => silo(k)));
  g.solid(px - x, pz - z, 4.903, 5.156, 18, py - y - 1.818);
  g.finish(692);

  const yard = new Grounds(s, 3055, 764, 43.173);
  for (const [x, z, w, d, floors, seed] of [
    [3053, 748, 18.65, 11.86, 2, 163],
    [3085, 751, 14.329, 9.37, 2, 274],
  ]) {
    villa(s, plants, { x, z, w, d, floors, seed, angle: 0 });
  }
  shed(yard, -16, -18, 0);
  shed(yard, -1, 24, PI);
  yard.post(-17, 5.66, 0x453532, 0xffcb87);
  yard.post(9.86, -5.88, 0x443a31, 0xffdc88);
  yard.tree(9.35, 23.749, 10.893, 2);
  yard.tree(8.536, 6.622, 7.321, 4);
  yard.tree(-17.19, 23.711, 8.253, 2);
  yard.tree(20.832, -11.162, 8.162, 0);
  yard.seat(-3, 6.2, PI);
  yard.seat(29, -5.932, 0);
  yard.guest(-4.9, -6.678, 0.313);
  yard.guest(-6.223, -6.934, 1.27);
  yard.guest(2.192, 15.317, 0.913);

  yard.solid(2.348, 10.766, 2.683, 4.013, 2.89);
  yard.detail(2.348, 10.766, 152, (k) => tractor(k), PI - 0.155);
  yard.solid(8.587, 15.748, 2.834, 4.113, 2.96);
  yard.detail(8.587, 15.748, 152, (k) => tractor(k), PI + 0.181);
  for (let j = 0; j < 5; j++) {
    const x = j === 0 ? 22.784 : j === 1 ? 8.93 : j === 2 ? -6.899 : j === 3 ? -7.281 : 8.929;
    const z = j === 0 ? -6.29 : j === 1 ? -10.383 : j === 2 ? 8.141 : j === 3 ? 12.118 : 28.169;
    yard.solid(x, z, 3.131, 2.771, 2.63);
    yard.detail(x, z, 149, (k) => {
      for (const d of [-1, 1]) for (const e of [-1, 1]) hay(k, 0.746 * d, 0, e * 0.671);
      hay(k, 0, 1.231, -0.631);
      hay(k, 0, 1.241, 0.692);
    });
  }
  yard.finish(413);

  for (const [x, z] of [
    [3035, 756],
    [3075, 801],
    [3065, 738],
    [3101, 739],
    [3077, 733],
    [3101, 755],
    [3096, 734],
    [3035, 773],
    [3064, 802],
  ]) {
    plants.tree(x, z, 5.921 + 2.41 * sin(z), Math.round(z), true);
  }
  for (const [x, z, h] of [
    [3034, 751, 11.8],
    [3037, 751, 8.9],
    [3054, 738, 10.8],
    [3062, 734, 13.1],
    [3032, 799, 13.4],
    [3058, 737, 9.143],
    [3076, 806, 10.6],
    [3077, 813, 11.386],
    [3098, 801, 7.31],
    [3100, 801, 9.17],
    [3095, 800, 8.79],
    [3035, 767.92, 7.931],
  ]) {
    plants.tree(x, z, h, Math.round(h));
  }
}
