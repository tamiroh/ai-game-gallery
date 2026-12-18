import { Grounds } from "./grounds";
import { Fx, type Kit, type V } from "./kit";
import { TAU, type Block } from "./map";
import { cream, iron, lantern, type Scenery } from "./scenery";
import { badge, type Emblem } from "./signs";
import { canopy, lattice } from "./timber";
import { pot, shopFrame } from "./architecture";
import { person } from "./citizens";

const { sin, cos, PI } = Math;
const cinnabar = 0xb43425,
  fire = 0xf14a2c,
  curry = 0xffb735,
  charcoal = 0x362535,
  slat = 0x6d352b,
  cherry = 0x9d4432,
  pine = 0x175456,
  rice = 0xffdda6,
  blue = 0x314364;
const tiles = [0x2a4959, 0x57303a, 0x2d554e, 0x413550];
const stalls: [number, Emblem | number, number][] = [
  [11, "noodles", cinnabar],
  [1, "lucky", pine],
  [7, 7, blue],
  [2, "jade", pine],
  [6, 6, 0xce5d2d],
  [14, 14, 0xa33340],
  [11, "dumplings", 0x8c2442],
  [1, 1, 0xba6936],
];

function shade(k: Kit, w: number, c: number, y: number, z: number) {
  k.box(0, y + 0.282, z - 0.711, w + 0.112, 0.156, 1.642, charcoal, Fx.roof, 0.206);
  k.box(0, y + 0.074, z + 0.113, w + 0.168, 0.179, 0.173, slat);
  k.box(0, y - 0.018, z - 0.077, w - 0.231, 0.079, 0.059, rice, Fx.lamp);
  for (let i = 0; i < 9; i++) {
    const x = (w * (i - 4)) / 9;
    k.box(x, y - 0.391 + 0.043 * sin(x), z + 0.128, w / 9 - 0.041, 0.712 + 0.04 * cos(x), 0.057, c, Fx.silk);
    k.box(x, y - 0.679 + 0.043 * sin(x), z + 0.162, w / 9 - 0.042, 0.036, 0.018, rice);
    if (Math.abs(i - 4) % 3 === 0) {
      k.rod([x, y - 0.318, z + 0.173], [x, y - 0.318, z + 0.187], 0.132, rice, Fx.paint, 9);
      k.rod([x, y - 0.318, z + 0.186], [x, y - 0.318, z + 0.198], 0.074, c, Fx.paint, 7);
    }
  }
}
function townhouse(g: Grounds, a: number, d: number, id: number) {
  const x = sin(a) * 21.051 + cos(a) * 9.871 * d,
    z = cos(a) * 21.051 - sin(a) * 9.871 * d;
  const levels = Number(id === 2 || id === 5 || id === 7) + 1;
  const y = 4.471 + levels * 2.772;
  const w = 9.12,
    b = 8.09;
  const [shop, mark, color] = stalls[id];
  const face = (angle: number) => a + (angle * PI) / 2;
  g.draw((k) =>
    k.local(x, 0, z, a, () => {
      k.box(0, y * 0.5, 0, w, y, b, id % 3 ? 0xa0543d : 0x804733, id % 2 ? Fx.deck : Fx.brick);
      k.box(0, y - 1.418, 0, w + 0.119, 2.413, b + 0.129, id % 2 ? 0xd2a073 : 0xf6d2a3, Fx.limewash);
      k.box(0, 0.268, 0, w + 0.183, 0.541, b + 0.176, charcoal, Fx.stone);
      canopy(k, 10.364, 9.382, y + 0.227, id % 2 ? 1.241 : 1.587, tiles[id % 4]);
      for (let j = 0; j < 4; j++) {
        const full = j % 2 ? w : b,
          width = j % 2 ? b : w;
        k.local(0, 0, 0, PI * j * 0.5, () =>
          k.local(0, 0, full * 0.5, 0, () => {
            for (const sign of [-1, 1])
              k.box(sign * (width * 0.5 - 0.111), y * 0.502, 0.132, 0.221, y + 0.057, 0.268, slat);
            k.box(0, 4.379, 0.114, width + 0.217, 0.28, 0.338, slat);
            for (let m = 0; m < levels; m++) {
              const center = 5.682 + 2.772 * m;
              for (const sign of [-1, 1]) {
                k.front(
                  sign * width * 0.224,
                  center,
                  0.103,
                  width * 0.39,
                  1.849,
                  0xffd2a1,
                  Fx.window + ((id + m + j) % 7),
                  2,
                  1,
                );
                k.box(sign * width * 0.228, center - 1.003, 0.197, width * 0.417, 0.116, 0.356, slat);
                k.box(sign * width * 0.228, center, 0.143, 0.116, 2.088, 0.132, cherry);
              }
              k.box(0, center, 0.143, 0.247, 2.712, 0.263, slat);
              k.box(0, center + 1.193, 0.139, width - 0.278, 0.157, 0.201, slat);
              if (j === 2 || (!j && id % 2)) {
                k.box(0, center - 0.99, 0.467, width - 0.769, 0.169, 0.873, slat);
                k.box(0, center - 0.368, 0.866, width - 0.886, 0.091, 0.129, cinnabar);
                for (let p = -4; p <= 4; p++)
                  k.box((p * (width - 1.122)) / 8, center - 0.678, 0.866, 0.061, 0.638, 0.075, cherry);
              }
            }
            if (j % 2 === 0) {
              k.front(0, 1.752, 0.144, width - 0.523, 3.401, 0xffffff, Fx.shop + ((id + j) % 8), 2, 1, 0, shop + 1);
              k.box(0, 4.026, 0.431, width - 0.211, 1.042, 0.716, slat, Fx.deck);
              shade(k, width - 0.332, color, 3.317, 1.509);
              k.box(0, 4.121, 0.881, 4.828, 1.461, 0.31, charcoal);
              badge(k, 0, 4.121, 1.059, 4.621, 1.31, mark);
              for (const p of [-1, 1]) lantern(k, p * 3.452, 2.584, 1.691, id % 2 ? 0xffae54 : 0xff543b, 0.39);
            } else {
              k.box(0, 3.447, 0.319, width - 0.138, 0.171, 0.938, tiles[id % 4], Fx.roof, 0.151);
              k.box(0, 3.305, 0.699, width - 0.167, 0.146, 0.092, cherry);
              k.box(0, 1.677, 0.086, width - 0.62, 2.636, 0.101, slat, Fx.panel);
              for (const d of [-1, 1]) {
                k.box(3.119 * d, 1.872, 0.193, 1.262, 2.921, 0.09, color);
                k.front(
                  3.119 * d,
                  1.873,
                  0.246,
                  1.157,
                  2.733,
                  0xffffff,
                  Fx.poster + [6, 14, 16, 19, 12, 20, 21, 13][id],
                );
              }
            }
          }),
        );
      }
    }),
  );
  const side = Math.abs(sin(a)) > 0.5;
  g.structure(x, z, (side ? b : w) + 0.323, (side ? w : b) + 0.323, y + 0.109);
  for (const j of [0, 1, 2, 3]) {
    const phi = face(j),
      q = j % 2 === 0 ? b : w;
    const px = x + sin(phi) * q * 0.5,
      pz = z + cos(phi) * q * 0.5;
    if (j % 2 === 0) {
      g.detail(
        px,
        pz,
        81,
        (k) => k.local(0, 0.038, 0.147, 0, () => shopFrame(k, w - 0.479, 2, shop, 3131 + id * 742, false)),
        phi,
      );
      g.lamp(px + 1.57 * sin(phi), pz + 1.57 * cos(phi), 6.724, 0xffab52, 0.559);
    } else {
      g.detail(
        px,
        pz,
        91,
        (k) => {
          lattice(k, 0, 1.782, 0.168, 4.514, 2.103, (id + j) % 3 !== 0, slat);
          for (const u of [-1, 1]) {
            const x = u * 1.773;
            k.box(x, 2.947, 0.443, 0.082, 0.468, 0.077, iron);
            lantern(k, x, 2.481, 0.492, u > 0 ? 0xff642d : curry, 0.214);
          }
        },
        phi,
      );
    }
  }
}
function gate(g: Grounds, a: number, id: number) {
  const x = 26.281 * sin(a),
    z = 26.281 * cos(a);
  g.draw((k) =>
    k.local(x, 0, z, a, () => {
      canopy(k, 11.993, 2.728, 6.581, 1.123, tiles[id]);
      k.box(0, 5.341, 0, 10.657, 1.73, 0.83, cinnabar, Fx.deck);
      for (const u of [-1, 1]) {
        k.local(0, 0, 0, u < 0 ? PI : 0, () => {
          k.box(0, 5.481, 0.563, 6.978, 2.014, 0.227, slat);
          k.front(0, 5.482, 0.686, 6.821, 1.847, 0xffffff, Fx.sign + 28);
          for (const d of [-1, 1]) {
            k.box(0, 5.461 + 0.956 * d, 0.674, 7.016, 0.062, 0.052, curry, Fx.chrome);
            k.box(d * 3.48, 5.47, 0.688, 0.062, 1.926, 0.052, curry, Fx.chrome);
          }
        });
        k.post(u * 4.336, 0, 0, 0.321, 6.689, cinnabar, Fx.lacquer, 10);
        k.post(u * 4.336, 0, 0, 0.444, 0.796, charcoal, Fx.stone, 10);
        k.rod([u * 4.32, 3.512, 0], [u * 2.98, 4.847, 0], 0.129, slat, Fx.paint, 8);
        k.box(u * 4.336, 6.146, 0, 2.067, 0.182, 1.856, fire);
        for (const h of [0.766, 1.027, 3.921, 4.49]) k.post(u * 4.336, h, 0, 0.37, 0.102, curry, Fx.chrome, 10);
        k.box(0, 5.461 + u * 0.914, 0, 11.03, 0.093, 1.083, 0xf07934);
      }
      for (let j = -4; j <= 4; j++) {
        const u = Math.abs(j);
        const h = 3.972 - 0.126 * cos(j);
        k.post(j * 0.767, h, 0, 0.018, 0.775, iron, Fx.paint, 5);
        lantern(k, j * 0.767, h, 0, u % 2 ? 0xffbc51 : 0xff5432, 0.312);
      }
    }),
  );
  for (const d of [-1, 1]) g.solid(x + cos(a) * d * 4.336, z - sin(a) * d * 4.336, 0.877, 0.876, 6.383);
  g.lamp(x, z, 8.133, 0xff864c, 0.861);
}

function pocket(g: Grounds, a: number, id: number) {
  const x = sin(a) * 30.48,
    z = cos(a) * 30.48;
  g.draw((k) =>
    k.local(x, 0, z, 0, () => {
      k.post(0, 0.008, 0, 5.979, 0.032, 0xb9947e, Fx.cobble, 20);
      k.post(0, 0.039, 0, 5.726, 0.007, slat, Fx.deck, 20);
      k.post(0, 0.045, 0, 5.513, 0.012, 0xba9789, Fx.tile, 20);
      k.post(0, 0.061, 0, 1.622, 0.622, charcoal, Fx.stone, 12);
      k.post(0, 0.688, 0, 1.653, 0.117, slat, Fx.deck, 12);
      k.post(0, 0.799, 0, 1.393, 0.018, 0x618343, Fx.grass, 12);
    }),
  );
  g.tree(x, z, 7.74, id % 2 === 1 ? 1 : 0, 7947 + id * 781);
  g.solid(x, z, 3.192, 3.192, 1.345);
  for (const d of [-1, 1]) {
    const b = a + d * PI * 0.303;
    const u = x - 3.826 * sin(b),
      v = z - 3.826 * cos(b);
    g.seat(u, v, b);
    if (d < 0) g.sitter(u + 0.264 * cos(b), v - 0.264 * sin(b), b);
  }
  for (let t = 0; t < 4; t++) {
    const b = a + (t * PI) / 2;
    const u = x + 4.892 * sin(b),
      v = z + 4.892 * cos(b);
    g.solid(u, v, 0.324, 0.324, 3.498);
    g.detail(
      u,
      v,
      139,
      (k) => {
        k.post(0, 0.024, 0, 0.161, 3.698, slat, Fx.paint, 7, 0.091);
        k.post(0, 0.114, 0, 0.181, 0.737, charcoal, Fx.stone, 8);
        k.box(0, 3.268, 0.411, 0.142, 0.152, 1.233, slat);
        lantern(k, 0, 2.692, 0.809, t % 2 ? curry : 0xff6139, 0.414);
        k.post(0, 3.291, 0, 0.143, 0.19, curry, Fx.chrome, 8);
        pot(k, 0.361, 0.042, 0.149, 1.131, 58 + id * 4 + t, true);
      },
      b + PI,
    );
    g.lamp(u, v, 5.517, t % 2 ? 0xffae53 : 0xff7141, 0.598);
  }
}
function fixture(k: Kit) {
  k.post(0, 3.741, 0, 1.774, 0.153, slat, Fx.lacquer, 16);
  k.post(0, 3.697, 0, 1.497, 0.066, 0xffad53, Fx.lamp, 16);
  k.post(0, 3.634, 0, 0.654, 0.112, cinnabar, Fx.paint, 16);
  k.post(0, 3.879, 0, 1.828, 0.166, curry, Fx.lamp, 16);
  k.post(0, 4.039, 0, 1.842, 1.629, 0xf9ad67, Fx.lamp, 16, 2.314);
  k.post(0, 5.622, 0, 2.374, 0.241, cinnabar, Fx.lacquer, 16);
  k.post(0, 5.842, 0, 2.456, 0.124, curry, Fx.chrome, 16);
  k.post(0, 5.936, 0, 2.648, 1.137, tiles[0], Fx.roof, 16, 0.17);
  k.post(0, 7.051, 0, 0.134, 0.29, curry, Fx.chrome);
  k.oval(0, 7.321, 0, 0.396, 0.484, 0.396, curry, Fx.lamp, 10, 6);
  for (let j = 0; j < 16; j++) {
    const a = (j * TAU) / 16;
    k.local(0, 0, 0, a, () => {
      k.rod([0, 3.874, 1.792], [0, 5.649, 2.292], 0.054, cherry, Fx.paint, 6);
      k.rod([0, 5.991, 2.612], [0, 7.089, 0.116], 0.047, curry, Fx.paint, 6);
      k.post(0, 3.429, 1.511, 0.021, 0.349, fire, Fx.paint, 5);
      k.post(0, 3.267, 1.511, 0.071, 0.231, fire, Fx.paint, 6, 0.016);
      if (j % 2 === 0) {
        k.box(0, 4.827, 2.099, 0.701, 0.702, 0.101, cinnabar, Fx.paint, 0.27, 0, PI / 4);
        k.rod([0, 4.828, 2.122], [0, 4.828, 2.245], 0.213, curry, Fx.lamp, 9);
      }
    });
  }
}
function alley(g: Grounds, a: number, t: number) {
  const x = sin(a) * 14.796 + cos(a) * 10.477 * t;
  const z = cos(a) * 14.796 - sin(a) * 10.477 * t;
  const h = a + PI;
  g.detail(
    x,
    z,
    95,
    (k) => {
      k.box(0, 0.532, 0, 4.041, 0.958, 0.877, slat, Fx.deck);
      k.box(0, 0.986, 0.043, 4.214, 0.159, 1.019, 0xbb7846, Fx.deck);
      for (let m = -2; m <= 2; m++) {
        const p = m * 0.754;
        k.box(p, 1.127, 0, 0.661, 0.138, 0.657, iron, Fx.panel);
        k.post(p, 1.203, 0, 0.265, 0.052, 0x9d6f48, Fx.paint, 12);
        for (const d of [-1, 1]) {
          k.rod([p, 0.981, 0.081], [p + 0.031 * d, 1.532, 0.064], 0.014, slat, Fx.paint, 5);
          for (let j = 0; j < 3; j++)
            k.oval(
              p + 0.071 * d,
              1.274 + j * 0.094,
              0.08,
              0.158,
              0.108,
              0.162,
              [cream, 0x9ebb7b, 0xff9993][j],
              Fx.paint,
              7,
              5,
            );
        }
        k.box(p, 0.54, 0.454, 0.604, 0.573, 0.044, pine);
        k.front(p, 0.54, 0.493, 0.474, 0.414, 0xffffff, Fx.sign + 1);
      }
      k.local(0.713, 0, -0.921, PI, () => person(k, Math.floor(x * z * 2341), "serve"));
      for (const d of [-1, 1]) {
        k.post(1.973 * d, 0.02, -0.431, 0.047, 2.729, slat, Fx.paint, 6);
        k.post(1.973 * d, 0.02, 0.41, 0.047, 2.729, slat, Fx.paint, 6);
      }
      k.box(0, 2.841, 0, 4.627, 0.194, 2.667, pine, Fx.silk, 0.109);
      k.front(0, 2.778, 1.379, 3.081, 0.69, 0xffffff, Fx.sign + 1);
      for (const d of [-1, 1]) lantern(k, 1.816 * d, 2.157, 0.926, curry, 0.21);
    },
    h,
  );
  g.solid(
    x - 0.21 * sin(h),
    z - 0.21 * cos(h),
    Math.abs(sin(h)) > 0.5 ? 1.611 : 4.133,
    Math.abs(sin(h)) > 0.5 ? 4.133 : 1.611,
    2.813,
  );
  g.guest(x + 1.177 * sin(h), z + 1.177 * cos(h), h);
  g.lamp(x, z, 6.017, 0xffba69, 0.539);
}
export function lanternMarket(s: Scenery, b: Block) {
  const g = new Grounds(s, b.x, b.z);
  g.draw((k) => {
    k.flat(0, 0.017, 0, 54, 54, 0xb3907a, Fx.cobble);
    k.flat(0, 0.022, 0, 7.748, 54.41, 0xb5998d, Fx.tile);
    k.flat(0, 0.025, 0, 54.41, 7.748, 0xb5998d, Fx.tile);
    for (const d of [-1, 1]) {
      k.flat(d * 2.921, 0.038, 0, 0.118, 53.427, 0xc16f43, Fx.marking);
      for (const t of [-1, 1]) k.flat(14.921 * t, 0.039, 2.812 * d, 23.69, 0.111, 0xc16f43, Fx.marking);
    }
    k.post(0, 0.022, 0, 3.362, 0.028, 0x973d2f, Fx.deck, 24);
    k.post(0, 0.051, 0, 3.117, 0.009, curry, Fx.chrome, 24);
    k.post(0, 0.061, 0, 3.022, 0.004, 0x8a4834, Fx.deck, 24);
    fixture(k);
    for (let j = 0; j < 8; j++) {
      const a = ((j + 0.5) * TAU) / 8;
      const end = Math.max(Math.abs(sin(a)), Math.abs(cos(a)));
      const point = (m: number): V => {
        const t = m / 16,
          r = 2.593 + (16.997 / end - 2.593) * t;
        return [r * sin(a), 5.96 + 0.312 * t - 2.004 * sin(PI * t), r * cos(a)];
      };
      for (let m = 0; m < 16; m++) {
        k.rod(point(m), point(m + 1), 0.031, iron, Fx.paint, 5);
        if (m % 2 === 1) {
          const [x, y, z] = point(m);
          lantern(k, x, y - 0.384, z, m % 4 === 1 ? 0xff6332 : 0xfbbb45, 0.28);
        }
      }
    }
  });
  g.lamp(0, 0, 10.414, 0xffb451, 0.513);
  for (let j = 0; j < 4; j++) {
    const a = (j * PI) / 2;
    for (const d of [-1, 1]) townhouse(g, a, d, 2 * j + (d + 1) / 2);
    pocket(g, a + PI / 4, j);
    if (j % 2 === 1) alley(g, a, j === 1 ? 1 : -1);
    gate(g, a, j);
  }
  g.finish(548);
}
