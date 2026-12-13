import type { Mesh } from "three";
import { person } from "./life";
import { type Block, dice, height, stage, TAU } from "./map";
import { Fx, Kit, pick, type V } from "./kit";
import { bench, cream, foliage, ground, iron, lantern, shrub, vending, wood, type Scenery } from "./scenery";

const red = 0xdf3828,
  slate = 0x393249;
const blossom = 0xf58793;
export const tower = { x: 131, z: -67 };
export const lift = { x: 131, z: -57 };
const tube = (k: Kit, p: (t: number) => V, n: number, r: number, color: number, fx = Fx.paint) => {
  for (let i = 0; i < n; i++) k.rod(p(i / n), p((i + 1) / n), r, color, fx, 5, r, false);
};
function market(s: Scenery, b: Block) {
  const { city, kit: k } = s;
  const { x, z } = b;
  const rng = dice(b.seed);
  ground(k, x, z, 53.4, 53.4, 0.004, 0x998681, Fx.tile);
  for (let i = 0; i < 4; i++) {
    const angle = (i * TAU) / 4;
    for (const side of [-1, 1]) {
      const xx = x + Math.sin(angle) * 17 + side * 11 * Math.cos(angle),
        zz = z + Math.cos(angle) * 17 - side * 11 * Math.sin(angle);
      k.local(xx, 0, zz, angle + Math.PI, () => {
        k.box(0, 3.21, 0, 12, 6.42, 14.15, 0x995749, Fx.deck);
        k.front(0, 2.01, 7.09, 10.66, 3.11, 0xffffff, Fx.shop + 5);
        k.front(0, 5.516, 7.138, 11.267, 1.672, 0xf6b65c, Fx.window + 4, 2, 1);
        k.box(0, 4.24, 7.707, 12, 0.34, 1.636, slate, Fx.roof, 0.18);
        k.box(0, 6.52, 0, 13, 0.5, 15.63, slate, Fx.roof);
        k.front(0, 4.55, 8.619, 4.58, 1.526, 0xffffff, Fx.sign + pick(rng, [1, 2, 7, 11, 14]));
        for (let j = -2; j <= 2; j++) lantern(k, j * 2.31, 3.031, 8.04, j % 2 ? 0xff5536 : 0xffbd4f, 0.321);
      });
      city.solid(xx, zz, 12.03, 12.03, 7.1);
    }
  }
  for (let i = 0; i < 4; i++) {
    const a = (i * TAU) / 4;
    const xx = x + 26 * Math.sin(a),
      zz = z + 26 * Math.cos(a);
    k.local(xx, 0, zz, a, () => {
      k.box(0, 6.64, 0, 11.364, 0.56, 1.617, slate, Fx.roof);
      k.box(0, 5.57, 0, 10.131, 1.64, 0.71, red);
      k.front(0, 5.62, 0.374, 6.753, 1.63, 0xffffff, Fx.sign + 28);
      for (let j = 0; j < 8; j++) lantern(k, j - 3.5, 4.12, 0, j % 2 ? 0xff4e33 : 0xffbc56, 0.317);
      for (const side of [-1, 1]) {
        k.post(side * 4.41, 0, 0, 0.281, 7.413, red);
        k.post(side * 4.41, 0.02, 0, 0.377, 1.52, iron);
      }
    });
    for (const side of [-1, 1])
      city.solid(xx + Math.cos(a) * side * 4.41, zz - Math.sin(a) * side * 4.41, 0.721, 0.721, 7.413);
  }
  for (const side of [-1, 1]) {
    for (let j = -2; j <= 2; j++) {
      const p = x + side * 4.31,
        q = z + j * 8;
      const type = (j + 2 + (side + 1)) % 5;
      const shade = [0xc53537, 0x126b74, 0xe18d47, 0x4f63b4, 0x943f63][type];
      const sign = [11, 7, 14, 1, 2][type];
      k.local(p, 0, q, (-Math.PI / 2) * side, () => {
        k.box(0, 0.531, 0.657, 4.637, 1.062, 0.77, wood, Fx.deck);
        k.box(0, 1.067, 0.646, 4.74, 0.158, 1.014, cream);
        k.box(0, 2.647, 0, 5.32, 0.2, 2.68, shade);
        for (let i = 0; i < 6; i++) k.box(i * 0.82 - 2.05, 2.378, 1.33, 0.757, 0.514, 0.118, shade);
        for (let i = 0; i < 4; i++) k.post((i % 2 ? 1 : -1) * 2.16, 0, i < 2 ? 0.815 : -0.59, 0.064, 2.618, iron);
        k.box(0, 2.423, 0.46, 4.11, 0.089, 0.076, 0xffcd68, Fx.lamp);
        k.front(0, 2.773, 1.428, 3.751, 0.82, 0xffffff, Fx.sign + sign);
        k.box(0, 1.16, -0.64, 4.23, 2.36, 0.148, iron);
        k.front(0, 1.329, -0.555, 4.192, 1.811, 0xffffff, Fx.shop + [0, 1, 2, 1, 2][type]);
      });
      city.solid(p, q, 2.32, 4.772, 2.8);
      s.detail(p, q, 62, (k) =>
        k.local(p, 0, q, (-Math.PI / 2) * side, () => {
          k.local((j % 2) * 0.77 + 0.17, 0.069, -0.127, Math.PI, () =>
            person(k, 26207 + 14933 * j + side * 8203, "serve"),
          );
          for (let i = -2; i <= 2; i++) {
            const x = i * 0.8;
            k.box(x, 0.608, 1.06, 0.72, 0.664, 0.033, shade);
            if (i === 0) k.front(x, 0.613, 1.079, 0.679, 0.354, 0xffffe7, Fx.sign + sign);
            if (type === 0) {
              k.post(x, 1.16, 0.715, 0.158, 0.173, 0xffffff, Fx.paint, 10, 0.238);
              k.post(x, 1.334, 0.715, 0.224, 0.008, 0xbc5223, Fx.paint, 10);
              k.oval(x + 0.052, 1.365, 0.675, 0.126, 0.055, 0.144, cream);
              k.oval(x + 0.048, 1.394, 0.675, 0.064, 0.024, 0.066, 0xffab23);
              for (const n of [-1, 1])
                k.rod([x - 0.05, 1.299, 0.688], [x - 0.182 + n * 0.03, 1.68, 0.721], 0.011, wood, Fx.paint, 4);
            } else if (type === 4) {
              k.post(x, 1.163, 0.736, 0.166, 0.267, 0xf5d6ac, Fx.paint, 9, 0.197);
              k.post(x, 1.43, 0.736, 0.202, 0.036, cream);
              k.post(x, 1.466, 0.736, 0.014, 0.219, red);
              k.post(x, 1.221, 0.736, 0.192, 0.144, 0x7e493e);
            } else {
              k.box(x, 1.172, 0.696, 0.686, 0.034, 0.478, 0x453142);
              for (let n = 0; n < 4; n++) {
                const u = x + ((n % 2) - 0.5) * 0.29,
                  v = 0.58 + 0.223 * Math.floor(n / 2);
                if (type === 2) {
                  k.oval(u, 1.29, v, 0.191, 0.212, 0.197, n % 2 ? 0xff942f : 0xfa541a, Fx.paint, 7, 4);
                  k.oval(u + 0.018, 1.4, v, 0.083, 0.028, 0.053, 0x7bb653, Fx.paint, 5, 3);
                } else {
                  k.oval(
                    u,
                    1.248,
                    v,
                    0.224,
                    0.122,
                    0.168,
                    type === 1 ? cream : [0xb77338, 0xfdb885, 0xa3632c, 0xe17f52][n],
                    Fx.paint,
                    7,
                    4,
                    0,
                    0,
                    0,
                    0.76,
                  );
                  if (type === 1) k.oval(u, 1.31, v, 0.25, 0.071, 0.151, n % 2 ? 0xff8459 : 0xdd4331, Fx.paint, 6, 4);
                }
              }
            }
          }
          lantern(k, -2, 1.827, 1.042, 0xff9b47, 0.173);
        }),
      );
      if ((j + side + 3) % 3 === 0) {
        const px = p - side * 1.679,
          pz = q - 0.946;
        city.solid(px, pz, 0.46, 0.58, 1.7);
        s.detail(px, pz, 61, (k) =>
          k.local(px, 0, pz, -side * 1.608, () => person(k, 1271 + j * 3515 + side * 381, "stand")),
        );
      }
    }
  }
  for (let i = -3; i <= 3; i++) {
    const c = (t: number): V => [x + (t - 0.5) * 17, 5.801 - 1.96 * Math.sin(Math.PI * t), z + i * 6.57];
    tube(k, c, 12, 0.028, iron);
    for (let j = 0; j < 11; j++) {
      const [x, y, z] = c((j + 0.5) / 11);
      lantern(k, x, y - 0.373, z, pick(rng, [0xff6344, 0xff9448, 0xffd56b, 0xff5252]), 0.23);
    }
  }
}
function tree(s: Scenery, b: Block, dx: number, dz: number, h: number, pink = false) {
  const x = b.x + dx,
    z = b.z + dz;
  const y = height(x, z);
  foliage(s.kit, x, y, z, h, Math.round(b.seed * 16 + x * 11 + z * 5), pink);
  s.city.solid(x, z, h * 0.06, h * 0.06, h * 0.54);
}
function park(s: Scenery, b: Block) {
  const { x, z, kind } = b;
  const k = s.kit,
    rng = dice(b.seed);
  ground(k, x, z, 56.8, 56.8, 0.006, 0x8fb148, Fx.grass);
  ground(k, x, z, 57.7, 6, 0.018, 0xd3b59c, Fx.sand);
  ground(k, x, z, 6, 57.7, 0.02, 0xdeb48c, Fx.sand);
  for (const dx of [-1, 1]) {
    for (const dz of [-1, 1]) {
      for (let j = 0; j < 7; j++) {
        const px = dx * (4 + rng() * 22.37),
          pz = dz * (4 + rng() * 22.37);
        if (kind === "shrine" && dz === -1 && Math.abs(px) < 16) continue;
        if (kind === "garden" && dx === 1 && dz === 1) continue;
        tree(s, b, px, pz, 4.433 + rng() * 7, kind === "shrine" || rng() < 0.36);
      }
      for (let i = 0; i < 18; i++) {
        const px = x + dx * (6 + rng() * 21.53),
          pz = z + dz * (4 + rng() * 23.97);
        if (kind === "garden" && dx === 1 && dz === 1) continue;
        const y = height(px, pz);
        shrub(k, px, y - 0.12, pz, 1.94, 0.681 + rng() * 0.86, 1.951);
        if (i % 2 === 0)
          for (let j = 0; j < 6; j++) {
            k.oval(
              px + rng() * 1.469 - 0.75,
              y + 0.599 + rng() * 0.44,
              pz + rng() - 0.5,
              0.24,
              0.261,
              0.27,
              pick(rng, [0xff535c, 0xffef67, blossom, 0xffefdc]),
              Fx.paint,
              5,
              3,
            );
          }
      }
    }
  }
  if (kind === "park") {
    for (const dz of [-5.45, 6.51]) {
      for (const dx of [-17, 17]) {
        bench(k, x + dx, 0, z + dz, dz < 0 ? 0 : Math.PI);
        s.city.solid(x + dx, z + dz, 2.33, 0.765, 1.027);
      }
    }
    k.front(x + 8, 2, z + 27, 6.61, 2.041, 0xffffff, Fx.sign + 41);
    for (const dx of [-2.851, 2.851]) k.post(x + 8 + dx, 0, z + 26.892, 0.111, 3.041, wood);
    s.city.solid(x + 8, z + 27, 6.021, 0.281, 3.123);
  }
  if (kind === "garden") {
    const xx = x + 14.7,
      zz = z + 13;
    for (let j = 0; j < 4; j++) {
      const px = xx - 6.7 + j * 4.52,
        y = height(px - 2.19, zz);
      k.box(px, y - 2.159, zz, 4.5, 4.31, 16.379, 0x66615e, Fx.stone);
      k.flat(px, y + 0.023, zz, 4.43, 16.304, 0x44ab9c, Fx.glass);
      for (let n = 0; n < 12; n++) {
        k.post(
          px + rng() * 3.8 - 1.91,
          y + 0.026,
          zz + 14 * rng() - 7,
          0.147 + rng() * 0.41,
          0.022,
          0x7cbe42,
          Fx.paint,
          7,
        );
      }
    }
    s.city.solid(xx, zz, 18.2, 16.69, 4);
    for (const side of [-1, 1]) {
      k.post(x + side * 2.141, height(x + side * 2.141, z + 24), z + 24, 0.16, 5.12, wood);
    }
    k.front(x, 24.016, z + 24, 6.432, 1.68, 0xffffff, Fx.sign + 46);
  }
}
function shrine(s: Scenery, b: Block) {
  const { x, z } = b;
  const { kit: k, city } = s;
  const y = height(x, z);
  for (const offset of [24, 13, 3]) {
    k.local(x, y, z + offset, 0, () => {
      for (const side of [-1, 1]) {
        const bottom = height(x + side * 3.77, z) - y;
        k.post(3.77 * side, bottom, 0, 0.362, 8.26 - bottom, red, Fx.paint, 10, 0.286);
        k.post(3.77 * side, bottom, 0, 0.411, 1.62, slate, Fx.paint, 9);
        k.post(3.77 * side, 7.873, 0, 0.562, 0.339, 0x2a2031);
        k.box(5.431 * side, 8.612, 0, 2.542, 0.642, 1.15, slate, Fx.paint, 0, 0, 0.153 * side);
      }
      k.box(0, 8.12, 0, 11.063, 0.525, 0.927, red);
      k.box(0, 8.44, 0, 9.42, 0.504, 1.16, slate);
      k.box(0, 6.471, 0, 10.339, 0.444, 0.429, red);
      k.box(0, 7.306, 0, 0.96, 1.528, 0.531, 0xfbc35a);
      k.front(0, 7.306, 0.278, 0.782, 1.399, 0x402539);
      for (let i = -2; i <= 2; i++) lantern(k, i * 1.25, 5.734, 0, i % 2 ? 0xffbf49 : 0xff593b, 0.265);
    });
    for (const side of [-1, 1]) city.solid(x + 3.77 * side, z + offset, 0.721, 0.721, 8);
  }
  for (const dx of [-1, 1])
    for (let i = 0; i < 6; i++) {
      const xx = x + dx * 6.181,
        zz = z + 23 - i * 6;
      const y = height(xx, zz);
      k.post(xx, y, zz, 0.283, 1.861, 0x615661, Fx.stone);
      k.box(xx, y + 1.561, zz, 1.05, 0.31, 1.052, 0x84726d, Fx.stone);
      k.box(xx, y + 2.141, zz, 0.784, 0.875, 0.786, 0xffb642, Fx.lamp);
      k.post(xx, y + 2.571, zz, 1.049, 0.662, slate, Fx.paint, 4, 0.167);
      city.solid(xx, zz, 0.74, 0.74, 2.58);
    }
  const p = z - 17.825;
  const base = y + 2.81;
  k.local(x, base, p, 0, () => {
    k.box(0, -4.34, 0, 21.76, 8.684, 16.96, 0x797176, Fx.stone);
    for (let j = 0; j < 3; j++) {
      const w = 18.95 - j * 3.677,
        d = 13.32 - j * 2.46;
      const top = j * 5.056;
      k.box(0, top + 1.887, 0, w, 3.887, d, red);
      k.front(0, top + 1.922, d / 2 + 0.035, w - 0.43, 3.051, 0xffdb87, Fx.window + 4, 4, 1);
      for (let i = 0; i <= 6; i++) k.post(w * (i / 6 - 0.5), top, d / 2 + 0.194, 0.239, 4.181, red);
      k.box(0, top + 3.82, 0, w + 3.48, 0.452, d + 3.371, 0xc3512b);
      k.box(0, top + 4.33, 0, w + 4.7, 0.746, d + 4.661, slate, Fx.roof);
      for (const side of [-1, 1])
        k.box((w / 2 + 0.68) * side, top + 4.682, 0, 4.36, 0.673, d + 4.661, slate, Fx.roof, 0, 0, 0.227 * side);
      k.box(0, top + 4.865, 0, w + 1.762, 0.562, d + 1.693, slate);
      for (let i = -2; i <= 2; i++) lantern(k, (w * i) / 5, top + 2.839, d / 2 + 0.888, 0xff6c35, 0.387);
    }
    k.post(0, 15.23, 0, 7.352, 4.336, slate, Fx.roof, 4, 0.993);
    k.post(0, 19.36, 0, 0.187, 3.218, 0xffca5c);
    for (let i = 0; i < 5; i++) k.post(0, 19.51 + i * 0.356, 0, 0.802 - i * 0.108, 0.166, 0xffba44);
    for (let i = 0; i < 11; i++) k.box(0, -3.01 + i * 0.243, 12.68 - i * 0.399, 8.82, 0.467, 0.524, 0xb1937b, Fx.stone);
  });
  city.solid(x, p, 21.8, 17.03, 28);
  city.solid(x, p + 10.33, 8.76, 4.89, 2.8);
}
function fountain(s: Scenery, b: Block) {
  const k = s.kit,
    { x, z } = b;
  ground(k, x, z, 54, 54, 0.024, 0xd1c3b3, Fx.tile);
  k.post(x, 0.026, z, 6.212, 0.617, cream, Fx.stone, 32);
  k.post(x, 0.643, z, 5.68, 0.015, 0x58bfd4, Fx.glass, 32);
  k.post(x, 0.046, z, 1.454, 3.031, iron, Fx.paint, 16, 0.852);
  k.post(x, 3.076, z, 0.812, 0.83, 0xf2d47a, Fx.paint, 16, 2.497);
  k.post(x, 3.898, z, 2.431, 0.061, 0x69c5d7, Fx.glass, 16);
  k.oval(x, 4.412, z, 1.151, 1.158, 1.163, 0xffdf78, Fx.lamp);
  s.city.solid(x, z, 10.49, 10.49, 1.23);
  const drops = new Kit();
  for (let j = 0; j < 18; j++) {
    const angle = (j * TAU) / 18;
    const p = (t: number): V => [
      Math.cos(angle) * (1.36 + 3.57 * t),
      4.272 + 4.23 * t - 7.87 * t * t,
      Math.sin(angle) * (1.36 + 3.57 * t),
    ];
    tube(
      k,
      (t) => {
        const a = p(t);
        return [x + a[0], a[1], z + a[2]];
      },
      12,
      0.066,
      0x85deeb,
      Fx.lamp,
    );
    for (let n = 0; n < 5; n++) {
      const [dx, y, dz] = p(n * 0.2);
      drops.oval(dx, y, dz, 0.19, 0.134, 0.19, 0x8efff6, Fx.lamp, 5, 3);
    }
  }
  const sparkle = s.view.mesh(drops);
  sparkle.position.set(x, 0, z);
  for (let i = 0; i < 12; i++) {
    const t = (TAU * i) / 12 + 0.226;
    const xx = x + 23 * Math.sin(t),
      zz = z + 23 * Math.cos(t);
    k.box(xx, 0.41, zz, 3.351, 0.829, 3.424, 0xb5795d, Fx.deck);
    tree(s, b, xx - x, zz - z, 7.236, i % 2 === 0);
    s.city.solid(xx, zz, 3.33, 3.36, 0.86);
  }
  return (t: number) => {
    sparkle.rotation.y = t * 0.623;
    sparkle.position.y = 0.188 * Math.cos(t * 4.32);
  };
}
function studio(s: Scenery) {
  const { kit: k, city } = s,
    { x, z } = stage;
  ground(k, x, z + 9, 54, 50, 0.018, 0xb29998, Fx.tile);
  ground(k, x, z + 14, 21, 14, 0.028, 0x90635c, Fx.deck);
  k.local(x, 0, z, 0, () => {
    k.box(0, 0.596, 0, 21.9, 1.19, 9.33, slate, Fx.stone);
    k.box(0, 1.2, 0, 22, 0.151, 9.43, wood, Fx.deck);
    k.box(0, 5.11, -3.781, 19.1, 8.16, 0.656, 0x141836);
    k.front(0, 4.91, -3.438, 18.57, 6.39, 0x10152a, Fx.spectrum);
    k.box(0, 9.271, 0, 23.2, 0.386, 10.23, slate);
    k.box(0, 9.401, 0, 23.323, 0.103, 10.369, 0xff508b, Fx.neon);
    k.box(0, 9.83, 4.24, 10.7, 3.46, 0.41, slate);
    k.front(0, 9.871, 4.473, 10.32, 3.15, 0xffffff, Fx.sign + 24);
    k.box(0, 1.827, 2.127, 4.26, 1.11, 0.864, iron);
    k.front(0, 1.811, 2.59, 3.94, 0.932, 0xffffff, Fx.sign + 16);
    for (const side of [-1, 1]) {
      const tint = side < 0 ? 0xff398e : 0x34daef;
      k.box(side * 6.941, 0.686, 4.71, 7.463, 0.438, 0.13, 0x192739);
      for (let i = 0; i < 10; i++) k.box(side * (3.707 + i * 0.714), 0.685, 4.799, 0.543, 0.149, 0.094, tint, Fx.neon);
      for (const a of [-1, 1]) {
        k.post(10.38 * side, 1.248, a * 3.96, 0.168, 7.8, iron);
        k.post(9.589 * side, 1.248, a * 3.96, 0.168, 7.8, iron);
        for (let j = 0; j < 7; j++)
          k.box(
            9.983 * side,
            1.806 + j * 1.02,
            a * 3.96,
            1.311,
            0.077,
            0.081,
            cream,
            Fx.paint,
            0,
            0,
            j % 2 ? 0.913 : -0.913,
          );
      }
      k.box(side * 7.317, 3.33, 2.176, 2.864, 4.096, 2.235, 0x2a273a);
      for (const y of [2.4, 4.322]) {
        k.rod([side * 7.317, y, 3.289], [side * 7.317, y, 3.35], 0.932, iron, Fx.paint, 16);
        k.ring(side * 7.317, y, 3.354, 0.814, 0.044, tint, Fx.lamp, 16);
        k.rod([side * 7.317, y, 3.35], [side * 7.317, y, 3.493], 0.714, 0x282336, Fx.paint, 16, 0.238);
        k.oval(side * 7.317, y, 3.467, 0.422, 0.422, 0.211, 0x131324);
      }
      for (let j = 0; j < 6; j++) {
        k.box(side * (0.861 + j * 1.476), 8.877, 3.317, 0.748, 0.428, 0.732, iron);
        k.box(side * (0.861 + j * 1.476), 8.663, 3.317, 0.61, 0.074, 0.639, tint, Fx.neon);
      }
      k.post(side * 0.667, 2.381, 2.147, 0.333, 0.06, slate, Fx.paint, 18);
      k.post(side * 0.667, 2.44, 2.147, 0.099, 0.02, tint, Fx.lamp);
    }
  });
  city.solid(x, z, 22, 9.47, 9.54);
  const members: Mesh[] = [];
  const musician = new Kit();
  person(musician, 8454, "dj");
  const dj = s.view.mesh(musician);
  dj.position.set(x, 1.28, z + 1.423);
  dj.rotation.y = Math.PI;
  members.push(dj);
  for (const side of [-1, 1]) {
    const px = x + side * 20.041;
    k.box(px, 7.423, z - 4, 11.71, 14.86, 22.031, 0x536180, Fx.stone);
    k.box(px, 14.953, z - 4, 12.437, 0.574, 22.616, cream);
    k.front(px, 9.5, z + 7.04, 11.68, 10.58, cream, Fx.window + 18, 3, 3);
    k.front(px, 1.923, z + 7.056, 11.377, 3.812, cream, Fx.shop + (side < 0 ? 1 : 2), 2);
    k.box(px, 3.868, z + 7.672, 11.926, 0.234, 1.52, red);
    k.front(px, 4.349, z + 8.455, 6.714, 1.947, 0xffffff, Fx.sign + (side < 0 ? 4 : 2));
    k.local(px - side * 5.871, 0, z - 4, (-side * Math.PI) / 2, () =>
      k.front(0, 7.536, 0, 21.63, 14.542, cream, Fx.window + 26, 5, 4),
    );
    k.post(px, 14.86, z - 1.692, 0.431, 18.98, slate, Fx.paint, 7, 0.134);
    for (let i = 0; i < 4; i++) {
      k.post(px, 16.126 + i * 3.35, z - 1.692, 1.694 - i * 0.31, 0.213, cream);
      k.post(px, 17.11 + i * 3.35, z - 1.692, 0.538, 0.557, red);
    }
    k.post(px, 33.794, z - 1.692, 0.261, 0.469, 0xf34429, Fx.neon);
    city.solid(px, z - 4, 11.766, 22.12, 15);
    for (let j = 0; j < 3; j++) {
      const pz = z + 12 + j * 5.278;
      foliage(k, px, 0.018, pz, 6.46, 342 + j, true);
      city.solid(px, pz, 0.58, 0.58, 5.21);
      bench(k, px - side * 2.412, 0.028, pz, (-side * Math.PI) / 2);
      city.solid(px - side * 2.412, pz, 0.791, 2.327, 1.056);
    }
  }
  const rng = dice(2187);
  for (let i = 0; i < 14; i++) {
    const side = i % 2 === 0 ? 1 : -1;
    const xx = x + side * (2.908 + rng() * 6),
      zz = z + 7 + (i >> 1) * 1.445;
    const angle = 0.47 * (rng() - 0.5) + side * 0.382;
    person(musician, 373 + i * 7919, "stand");
    const dancer = s.view.mesh(musician);
    dancer.position.set(xx, 0.029, zz);
    dancer.rotation.y = angle;
    members.push(dancer);
    city.solid(xx, zz, 0.488, 0.512, 1.827);
  }
  return (time: number) => {
    const cam = s.view.camera.position;
    const close = Math.hypot(cam.x - x, cam.z - z) < 88;
    const sound = s.view.light.bands.value[1];
    members.forEach((d, i) => {
      d.visible = close;
      if (!close) return;
      const beat = Math.sin(time * 5.4 + i * 4.76);
      d.rotation.z = beat * sound * 0.092;
      d.position.y = (i === 0 ? 1.28 : 0.029) + sound * (0.5 + 0.5 * beat) * 0.118;
    });
  };
}
function stadium(s: Scenery, b: Block) {
  const k = s.kit,
    { x, z } = b;
  ground(k, x, z, 44, 53, 0.021, 0x4a9951, Fx.grass);
  for (const side of [-1, 1]) {
    k.flat(x + side * 17, 0.041, z, 0.164, 48, cream);
    k.flat(x, 0.041, z + 24 * side, 34, 0.166, cream);
    k.box(x, 2.82, z + 26 * side, 37, 5.67, 1.25, 0x666973);
    k.box(x, 5.749, z + 26 * side, 37, 0.31, 3.67, 0xffad35);
    s.city.solid(x, z + side * 26, 37, 1.28, 6);
    for (const dx of [-1, 1]) {
      const xx = x + dx * 21,
        zz = z + side * 21;
      k.post(xx, 0, zz, 0.239, 17, iron);
      k.box(xx, 17.38, zz, 4.128, 2.485, 0.27, iron);
      for (let j = 0; j < 8; j++)
        k.box(xx + ((j % 4) - 1.5) * 0.95, j < 4 ? 16.826 : 17.954, zz, 0.741, 0.893, 0.413, cream, Fx.lamp);
      k.post(x + dx * 4.018, 0, z + side * 22.647, 0.086, 2.578, cream);
      s.city.solid(x + dx * 4.018, z + side * 22.647, 0.181, 0.181, 2.581);
    }
    k.box(x, 2.581, z + side * 22.647, 8.204, 0.146, 0.169, cream);
    for (let j = 0; j < 8; j++)
      k.box(
        x + side * (20.179 + j * 0.92),
        0.365 + 0.597 * j,
        z,
        1.257,
        0.727 + 0.597 * j,
        31.72,
        j % 2 ? 0x244d93 : 0xcd4352,
      );
    s.city.solid(x + side * 23, z, 8.95, 31.66, 5);
  }
  k.flat(x, 0.041, z, 34, 0.17, cream);
  tube(k, (t) => [x + Math.cos(t * TAU) * 5, 0.043, z + Math.sin(t * TAU) * 5], 26, 0.072, cream);
  k.front(x, 3.436, z + 26.656, 13.827, 3.765, 0xffffff, Fx.sign + 40);
  k.front(x, 3.436, z - 25.338, 13.827, 3.765, 0xffffff, Fx.sign + 24);
}
function lookout(s: Scenery) {
  const k = s.kit,
    { x, z } = tower;
  const orange = 0xff552f;
  k.post(x, 0, z, 7.468, 5.73, 0xeae3d3, Fx.stone, 20);
  k.post(x, 5.706, z, 8.563, 1.213, 0x486084, Fx.glass, 20);
  k.front(x, 4.067, z + 7.669, 9.75, 2.557, 0xffffff, Fx.sign + 38);
  k.front(x, 1.41, z + 7.604, 3.11, 2.768, 0x334458, Fx.glass);
  k.post(x, 6.63, z, 3.87, 111.1, cream, Fx.paint, 12, 1.18);
  for (let j = 0; j < 8; j++) {
    const t = (j * TAU) / 8;
    const pt = (y: number, a = t): V => [
      x + (8.14 - 5.225 * Math.sin(y / 76)) * Math.cos(a),
      y,
      z + (8.14 - 5.225 * Math.sin(y / 76)) * Math.sin(a),
    ];
    for (let m = 0; m < 12; m++) {
      const lo = m * 8.774 + 6.776,
        hi = lo + 8.774;
      const c = m % 4 < 2 ? orange : cream;
      k.rod(pt(lo), pt(hi), 0.321, c, Fx.paint, 6, 0.287);
      k.rod(pt(lo), pt(hi, t + TAU / 8), 0.146, c, Fx.paint, 5);
      k.rod(pt(lo), pt(lo, t + TAU / 8), 0.155, c, Fx.paint, 5);
    }
  }
  k.post(x, 100, z, 3.72, 5, orange, Fx.paint, 24, 10.581);
  k.post(x, 105, z, 10.68, 0.761, 0xffaa34, Fx.lamp, 24);
  k.post(x, 105.761, z, 10.35, 4.32, 0x427e9c, Fx.glass, 24);
  k.post(x, 110.08, z, 11.282, 0.968, cream, Fx.paint, 24);
  k.post(x, 111, z, 9.334, 3.389, orange, Fx.paint, 24, 5.277);
  k.post(x, 114, z, 5.27, 0.682, 0xffb956, Fx.lamp, 20);
  for (let j = 0; j < 8; j++)
    k.post(x, 114 + j * 5.3, z, 1.913 - 0.209 * j, 5.32, j % 2 ? orange : cream, Fx.paint, 12, 1.725 - 0.21 * j);
  k.post(x, 156.2, z, 0.592, 0.871, 0xff3937, Fx.neon);
  s.city.solid(x, z, 14, 14, 155);
}
export function squares(s: Scenery) {
  const shows: Array<(t: number) => void> = [];
  for (const b of s.city.blocks) {
    if (b.kind === "lantern") market(s, b);
    if (["garden", "park", "shrine"].includes(b.kind)) park(s, b);
    if (b.kind === "shrine") shrine(s, b);
    if (b.kind === "plaza") shows.push(fountain(s, b));
    if (b.kind === "studio") shows.push(studio(s));
    if (b.kind === "stadium") stadium(s, b);
    s.flush();
  }
  lookout(s);
  for (const z of [-305, -159]) {
    const k = s.kit;
    k.post(6, 0, z - 5.212, 0.156, 4, iron);
    k.post(6, 0, z + 5.212, 0.156, 4, iron);
    k.box(6, 4.12, z, 5.46, 0.243, 11.76, 0x3c6276, Fx.roof, 0, 0, 0.091);
    vending(k, 9, 0.011, z - 2, Math.PI * 1.5, true);
    bench(k, 9, 0.022, z + 2.2, -Math.PI / 2);
    s.city.solid(9, z - 2, 0.896, 1.36, 2.02);
    s.city.solid(9, z + 2.2, 0.77, 2.34, 1.04);
  }
  s.flush();
  return (t: number) => {
    for (const update of shows) update(t);
  };
}
