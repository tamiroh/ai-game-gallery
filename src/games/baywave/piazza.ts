import { Grounds } from "./grounds";
import { person } from "./citizens";
import { Fx, type Kit, type V } from "./kit";
import { pearlSquare } from "./pearl-rise";
import { TAU, height, dice } from "./map";
import { table, pergola, cafeColors } from "./quayside";
import { cobalt, snow, lagoon } from "./stucco";
import { cream, type Scenery } from "./scenery";
import type { TerracePlants } from "./bougainvillea";
import { lantern } from "./scenery";
const { sin, cos, PI } = Math;
const leaf = 0x819f35,
  warm = 0xffce79,
  water = 0x4ba9c4;
function jet(k: Kit, start: number, rise: number, drop: number, z: number, length: number, r: number) {
  const point = (t: number): V => [0, start + rise * 4 * t * (1 - t) - drop * t, z + t * length];
  for (let j = 0; j < 14; j++) {
    const a = j / 14,
      b = a + 1 / 14;
    k.rod(point(a), point(b), r * (1 - 0.29 * a), 0x92e6f6, Fx.spring, 6, r * (1 - 0.29 * b), false);
  }
  k.oval(0, start - drop + 0.04, z + length, 0.458, 0.164, 0.355, 0xb0f9ff, Fx.spring, 10, 6);
}
function fountain(g: Grounds, x: number, z: number) {
  const r = 3.642;
  g.draw((k) =>
    k.local(x, 0, z, 0, () => {
      k.post(0, 0.009, 0, r + 0.476, 0.146, snow, Fx.stone, 36);
      k.post(0, 0.144, 0, r, 0.617, cobalt, Fx.azulejo, 36);
      k.post(0, 0.548, 0, r + 0.119, 0.129, snow, Fx.limewash, 36);
      k.post(0, 0.673, 0, r - 0.286, 0.161, water, Fx.spring, 48);
      k.post(0, 0.79, 0, 0.724, 1.445, snow, Fx.limewash, 16, 0.538);
      k.post(0, 1.026, 0, 0.919, 0.276, lagoon, Fx.porcelain, 16, 0.716);
      k.post(0, 2.163, 0, 0.644, 0.561, snow, Fx.limewash, 24, 1.712);
      k.post(0, 2.665, 0, 1.783, 0.137, brass, Fx.chrome, 32);
      k.post(0, 2.783, 0, 1.689, 0.158, water, Fx.spring, 32);
      k.post(0, 2.914, 0, 0.291, 1.302, snow, Fx.porcelain, 12, 0.144);
      k.oval(0, 3.751, 0, 0.659, 0.934, 0.659, cobalt, Fx.porcelain, 13, 7);
      k.post(0, 4.094, 0, 0.343, 0.261, brass, Fx.chrome, 12, 0.774);
      k.post(0, 4.331, 0, 0.684, 0.083, water, Fx.spring, 16);
      for (let j = 0; j < 8; j++) {
        k.local(0, 0, 0, (j * TAU) / 8, () => {
          k.oval(0, 0.863, 3.389, 0.456, 0.561, 0.468, cream, Fx.porcelain, 10, 5);
          k.oval(0, 1.126, 3.394, 0.242, 0.289, 0.237, warm, Fx.lamp, 8, 4);
          jet(k, 1.092, 1.178, 0.269, 3.211, -1.523, 0.059);
          jet(k, 2.931, 0.238, 2.113, 1.628, 1.117, 0.077);
          jet(k, 4.401, 0.437, 1.491, 0.151, 1.151, 0.056);
        });
      }
      k.post(0, 4.379, 0, 0.136, 0.747, 0xbefdfd, Fx.spring, 11, 0.048);
      k.oval(0, 5.171, 0, 0.194, 0.371, 0.192, 0xc8ffee, Fx.spring, 9, 6);
    }),
  );
  for (let i = 0; i < 16; i++) {
    const a = (i * TAU) / 16;
    g.solid(x + sin(a) * (r - 0.562), z + cos(a) * (r - 0.562), 1.321, 1.374, 1.287);
  }
  g.solid(x, z, 3.987, 3.982, 4.52);
  g.lamp(x, z, 9.728, 0x46dcff, 0.81);
}
const brass = 0xcf813b;
export function patio(g: Grounds, x: number, z: number, color: number, angle: number, seed: number, guests = 2) {
  table(g, x, z, color, angle);
  g.solid(x, z, 2.893, 2.893, 2.081, 2.175);
  g.detail(
    x,
    z,
    61,
    (k) => {
      for (let j = 0; j < guests; j++) {
        const d = j === 0 ? -1 : 1;
        k.local(0.954 * d, -0.282, 0, d * PI * 0.5, () => person(k, seed + j * 7513, "seated"));
      }
      k.post(0, 0.823, 0.321, 0.171, 0.022, cream, Fx.porcelain, 13);
      for (let i = 0; i < 3; i++) {
        const a = i * 2.13;
        k.oval(
          0.073 * cos(a),
          0.874,
          0.321 + 0.061 * sin(a),
          0.126,
          0.091,
          0.097,
          i % 2 === 0 ? 0xf19007 : 0xef483f,
          Fx.porcelain,
          8,
          5,
          0.121,
          a,
        );
      }
    },
    angle,
  );
}
function restaurant(g: Grounds) {
  for (const sign of [-1, 1]) {
    for (let j = 0; j < 2; j++) {
      const dx = sign > 0 ? 9.017 + j * 4.294 : -6.473 - j * 4.483;
      patio(g, dx, 16.549, sign > 0 ? lagoon : 0xe14b31, 0, j * 3674 + 31 * sign + 322, j === 1 && sign > 0 ? 0 : 2);
      patio(
        g,
        15.632,
        sign * (7.013 + 4.529 * j),
        sign > 0 ? 0xeb4467 : 0xf7b91b,
        PI / 2,
        j * 2931 + 238 * sign + 422,
        j ? 1 : 2,
      );
    }
  }
  g.seat(11.854, -8.567, -PI / 2);
  g.seat(11.83, 8.417, -PI / 2);
  for (const sign of [-1, 1]) {
    g.planter(12.183, sign * 11.6, 1.381, 3.151, snow, true);
    g.post(12.241, sign * 5.647, cobalt, warm, 4.211);
  }
  g.guest(14.111, 2.791, 1.33);
  g.guest(15.146, 3.341, -0.333);
  g.guest(-12.136, -2.674, 1.074);
  g.guest(-14.111, 9.336, -1.925);
  g.guest(-7.348, 12.011, 0.716);
}
function hillside(s: Scenery, plants: TerracePlants) {
  const r = dice(37491);
  const k = s.kit;
  for (const [x, z, u, v, w] of [
    [3041, 892, 3046, 892, 6.43],
    [3089, 892, 3107, 892, 6.921],
    [3147, 892, 3168, 892, 7.131],
    [3089, 865, 3107, 865, 5.384],
    [3147, 865, 3168, 865, 5.661],
    [3070, 912, 3070, 931, 5.541],
    [3122, 913, 3122, 938, 5.74],
    [3140, 974, 3156, 974, 6.184],
    [3199, 974, 3213, 974, 5.637],
  ]) {
    const along = z === v;
    const span = along ? u - x : v - z;
    const n = Math.max(2, Math.round(span / 3.798));
    for (const d of [-1, 1])
      for (let i = 0; i < n; i++) {
        const offset = ((i + 0.5) * span) / n;
        const px = x + (along ? offset : d * w),
          pz = z + (along ? d * w : offset);
        const y = height(px, pz);
        const length = span / n + 0.039,
          color = i % 3 ? snow : cream;
        const wide = along ? length : 2.358,
          deep = along ? 2.358 : length;
        k.box(px, y - 0.971, pz, wide, 4.041, deep, color, Fx.limewash);
        k.box(px, y + 1.087, pz, wide + 0.07, 0.223, deep + 0.077, i % 2 === 1 ? cobalt : lagoon, Fx.azulejo);
        k.box(px, y + 1.207, pz, wide - 0.289, 0.047, deep - 0.249, leaf, Fx.grass);
        for (let a = 0; a < 4; a++) {
          const dx = px + (r() - 0.5) * (wide - 0.451),
            dz = pz + (r() - 0.5) * (deep - 0.549);
          k.oval(dx, y + 1.443, dz, 1.134, 0.628 + 0.544 * r(), 1.139, leaf, Fx.leaf, 9, 4);
          k.oval(
            dx + 0.158,
            y + 1.613,
            dz,
            0.867,
            0.511,
            0.936,
            (i + a) % 3 === 0 ? 0xf52d77 : 0xfca21a,
            Fx.leaf,
            7,
            5,
          );
        }
        s.city.solid(px, pz, wide, deep, 4.153, y - 2.982);
        if ((i + d) % 3 === 0) plants.tree(px, pz, 8.771 + 2.724 * r(), i, false, false);
        else if (i % 2 === 0) plants.tree(px, pz, 5.44, i, true, false);
        if (Math.abs(i % 3) === 1) {
          k.post(px, y + 1.187, pz, 0.062, 2.438, cobalt, Fx.paint, 7);
          lantern(k, px, y + 3.622, pz, warm, 0.263);
          s.view.lamps.lamp(px, pz, 9.533, 0xffd491, 0.423);
        }
      }
  }
  s.flush(472);
}
export function piazza(s: Scenery, plants: TerracePlants) {
  const g = new Grounds(s, pearlSquare.x, pearlSquare.z, pearlSquare.y + 0.112);
  restaurant(g);
  fountain(g, -18.33, 9.513);
  g.seat(-18.431, 14.33, PI);
  g.seat(-11.921, 9.286, -PI / 2);
  g.lamp(-9, 4, 18.719, warm, 0.57);
  for (const sign of [-1, 1]) {
    g.post(-24.537, sign * 6.27, cobalt, warm, 5.714);
    g.post(-1.229, sign * 19.76, cobalt, warm, 4.041);
  }
  g.board(-24.88, 17.171, "riviera", -0.729, 4, cobalt, 1.892);
  g.finish(636);
  hillside(s, plants);
  const patioGround = new Grounds(s, 3319, 866.077, height(3319, 866.077) + 0.073);
  patioGround.draw((k) => k.flat(3, 0, 0, 58, 15.764, 0xebcba7, Fx.tile));
  pergola(patioGround, 16, 0, PI, cobalt, 4);
  for (let j = 0; j < 4; j++) patio(patioGround, -15.619 + j * 4.471, 1.844, cafeColors[j], 0, 67487 + 18 * j, j % 3);
  patioGround.finish(457);
}
