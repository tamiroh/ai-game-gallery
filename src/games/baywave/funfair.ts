import { bannerCloth } from "./cloth";
import { person } from "./citizens";
import { Grounds } from "./grounds";
import { Fx, type Kit, type V } from "./kit";
import { merry, TAU, wheel, wheelAngle } from "./map";
import { kiosk, table } from "./quayside";
import { cream, iron, type Scenery } from "./scenery";
import { badge, type Emblem } from "./signs";

const { sin, cos, PI } = Math;
const pink = 0xe93662,
  red = 0xe84637,
  gold = 0xf39939,
  warm = 0xffd471,
  sea = 0x188794;
const blue = 0x234d82,
  navy = 0x24334c;
export function star(k: Kit, x: number, y: number, z: number, size: number, c: number, fx = Fx.paint) {
  const p = (i: number): V => [
    x + size * (i % 2 ? 0.46 : 1) * sin((PI * i) / 5),
    y + size * (i % 2 ? 0.46 : 1) * cos((PI * i) / 5),
    z,
  ];
  for (let j = 0; j < 10; j++) k.tri(p(j + 1), p(j), [x, y, z + size * 0.232], c, fx);
}
function burst(k: Kit, x: number, z: number, r: number, col: number, other: number, y = 0.031) {
  const p = (i: number, m: number, h = 0): V => [
    x + r * m * sin((TAU * i) / 48),
    y + h,
    z + r * m * cos((TAU * i) / 48),
  ];
  for (let i = 0; i < 48; i++) {
    k.tri([x, y, z], p(i, 1), p(i + 1, 1), i % 2 ? other : col, Fx.tile);
    k.quad(p(i, 1, 0.004), p(i + 1, 1, 0.004), p(i + 1, 0.955, 0.004), p(i, 0.955, 0.004), cream, Fx.marking);
    k.quad(p(i, 0.918, 0.004), p(i + 1, 0.918, 0.004), p(i + 1, 0.902, 0.004), p(i, 0.902, 0.004), navy, Fx.marking);
    if (i % 2) continue;
    k.tri(p(i, 0.92, 0.008), p(i + 0.531, 0.878, 0.008), p(i, 0.789, 0.008), cream, Fx.marking);
    k.tri(p(i, 0.92, 0.008), p(i, 0.789, 0.008), p(i - 0.531, 0.878, 0.008), gold, Fx.marking);
  }
}
function floor(g: Grounds) {
  g.draw((k) => {
    k.flat(192, 0.009, 92.913, 121.38, 85.33, 0xbe8459, Fx.deck);
    k.flat(191.96, 0.012, 83.76, 102.14, 67.56, 0xe7bf8b, Fx.tile);
    k.flat(169, 0.014, 84.69, 17.11, 69.129, 0xeb8b72, Fx.cobble);
    k.flat(192, 0.016, 118.617, 115.878, 6.151, 0xdcab77, Fx.cobble);
    k.flat(192, 0.015, 132.367, 118.804, 4.942, 0xd89b61, Fx.deck);
    for (const x of [149, 235.1]) k.flat(x, 0.013, 84, 6.846, 66.342, 0xf7d69b, Fx.cobble);
    k.flat(191, 0.019, 69, 105, 7.831, 0xf7d69b, Fx.cobble);
    for (const d of [-1, 1]) {
      k.flat(169 + d * 7.181, 0.021, 82.47, 0.471, 65.14, cream, Fx.marking);
      k.flat(169 + d * 6.811, 0.02, 82.47, 0.14, 65.14, pink, Fx.marking);
      k.flat(192, 0.022, 118.67 + 2.79 * d, 116.386, 0.21, cream, Fx.marking);
      k.flat(192, 0.022, 118.67 + 3.083 * d, 116.386, 0.31, sea, Fx.marking);
      k.flat(192 + d * 60.287, 0.024, 92.699, 0.281, 84.31, cream, Fx.marking);
      for (let j = 0; j < 27; j++) {
        const x = 133.91 + j * 4.457;
        k.flat(x, 0.028, 118.67 + d * 2.781, 0.443, 0.239, warm, Fx.lamp);
      }
    }
    burst(k, 186, 97, 19.341, 0x72b3ba, 0x347582);
    burst(k, merry.x, merry.z, 13.296, 0xe54e61, 0xf48f4a);
    burst(k, 169, 68.6, 7.963, 0xe45b55, 0xf09f44);
    for (const x of [147, 237.1]) burst(k, x, 118.492, 4.386, 0x59b98f, 0x418888);
  });
}
function archway(g: Grounds) {
  const x = 169,
    z = 51.993;
  g.draw((k) =>
    k.local(x, 0, z, 0, () => {
      for (const d of [-1, 1]) {
        k.post(8.711 * d, 0, 0, 0.811, 1.341, blue, Fx.panel, 10, 0.726);
        k.post(8.711 * d, 1.31, 0, 0.482, 6.956, cream, Fx.paint, 12, 0.383);
        for (let j = 0; j < 8; j++)
          k.post(8.711 * d, 1.413 + 0.773 * j, 0, 0.498 - j * 0.009, 0.389, red, Fx.paint, 12);
        k.post(8.711 * d, 7.541, 0, 0.541, 1.101, blue, Fx.panel, 10);
        k.oval(8.711 * d, 8.792, 0, 1.479, 1.45, 1.479, warm, Fx.lamp, 12, 6);
        k.post(8.711 * d, 9.344, 0, 0.091, 2.864, gold);
        const a: V = [8.711 * d, 12.157, 0],
          b: V = [8.711 * d, 10.922, 0],
          q: V = [11.673 * d, 11.432, 0];
        k.tri(a, b, q, pink, Fx.flag);
        k.tri(q, b, a, pink, Fx.flag);
        k.rod([8.643 * d, 4.482, 0], [5.637 * d, 6.413, 0], 0.157, blue);
        k.rod([8.471 * d, 7.36, 0], [5.84 * d, 8.827, 0], 0.217, cream);
        k.local(0, 0, 0, d === 1 ? 0 : PI, () => {
          k.front(0, 7.523, 0.416, 12.089, 2.584, 0xffffff, Fx.sign + 30);
          for (const a of [-1, 1]) {
            star(k, 7.093 * a, 7.297, 0.481, 0.814, warm, Fx.lamp);
            for (let j = 0; j < 24; j++)
              k.oval(-6.088 + j * 0.529, 7.545 + a * 1.478, 0.469, 0.19, 0.178, 0.19, warm, Fx.lamp, 7, 4);
          }
        });
      }
      k.box(0, 6.852, 0, 17.741, 1.247, 0.53, blue);
      k.box(0, 7.576, 0, 12.877, 3.372, 0.762, red);
      for (const a of [-1, 1]) k.box(0, 7.576 + a * 1.72, 0, 13.2, 0.12, 0.811, cream);
    }),
  );
  for (const d of [-1, 1]) {
    g.solid(x + 8.711 * d, z, 1.541, 1.51, 8.433);
    g.lamp(x + 6.98 * d, z, 12.443, warm, 0.708);
  }
}
function tickets(g: Grounds) {
  const a = wheelAngle;
  const at = (x: number, z: number) => [wheel.x + x * cos(a) + z * sin(a), wheel.z + z * cos(a) - x * sin(a)] as const;
  g.draw((k) =>
    k.local(wheel.x, 0, wheel.z, a, () => {
      k.box(0, 6.81, 8.117, 9.039, 2.174, 0.242, blue);
      k.box(0, 5.614, 8.187, 9.22, 0.293, 0.312, gold);
      for (const d of [-1, 1]) {
        k.box(6.716 * d, 2.94, 7.219, 1.141, 5.91, 1.123, red, Fx.panel);
        k.box(6.716 * d, 1.042, 7.219, 1.222, 0.443, 1.231, gold);
        k.box(6.716 * d, 4.958, 7.219, 1.221, 0.363, 1.231, gold);
        k.rod([d * 6.73, 4.75, 7.473], [d * 4.349, 7.367, 7.473], 0.155, cream);
        star(k, d * 6.714, 3.117, 7.843, 0.473, warm, Fx.lamp);
        k.box(0, 7.778, d * 1.41 + 6.642, 18.536, 0.118, 0.178, cream);
        for (let i = 0; i < 18; i++)
          k.oval(-4.369 + 0.514 * i, 6.836 + d * 0.87, 8.315, 0.18, 0.16, 0.167, warm, Fx.lamp, 7, 4);
        k.box(d * 5.12, 2.992, 7.038, 2.47, 1.474, 0.641, red);
        k.front(5.12 * d, 3.155, 7.389, 1.959, 0.547, cream, Fx.sign + 30);
        k.box(5.12 * d, 3.717, 7.122, 2.611, 0.151, 0.789, cream);
        k.local(d * 5.12, 2.337, 6.471, PI, () => person(k, d * 117, "serve"));
        k.rod([d * 3.162, 1.212, 10.516], [d * 3.162, 3.51, 7.091], 0.069, red, Fx.chrome);
        for (let j = 0; j < 6; j++) {
          k.post(d * 3.169, 0.219 + j * 0.423, 10.451 - j * 0.676, 0.052, 1.066, cream);
          k.oval(d * 3.169, 1.289 + j * 0.423, 10.451 - j * 0.676, 0.159, 0.155, 0.159, warm, Fx.lamp, 6, 4);
        }
        for (let i = -3; i <= 3; i++)
          k.box(i * 1.884, 1.279, d * 6.929, 1.721, 1.433, 0.083, i % 2 === 0 ? red : cream, Fx.panel);
        k.box(d * 6.587, 1.068, 0, 0.123, 2.044, 13.803, blue, Fx.panel);
        k.box(d * 6.731, 1.074, 0, 0.13, 0.237, 13.692, cream);
        for (const j of [-1, 1]) {
          k.box(d * 8.854, 0.701, j * 2.101, 1.418, 1.304, 0.77, pink);
          k.box(d * 8.854, 1.371, j * 2.101, 1.539, 0.118, 0.807, warm, Fx.lamp);
        }
      }
      k.front(0, 6.864, 8.308, 8.436, 1.461, 0xffffff, Fx.sign + 30);
    }),
  );
  for (let i = -2; i <= 2; i++) g.solid(...at(i * 1.348, 9.258), 1.881, 1.881, 2.791);
  for (let i = -3; i <= 3; i++)
    for (const d of [-1, 1]) {
      g.solid(...at(i * 1.91, d * 5.74), 2.17, 2.17, 2.424);
      g.solid(...at(d * 5.347, i * 1.856), 2.232, 2.232, 2.424);
    }
  for (const d of [-1, 1]) {
    g.solid(...at(d * 6.73, 7.211), 1.406, 1.407, 7.44);
    for (const j of [-1, 1]) g.solid(...at(d * 8.854, j * 2.101), 1.446, 1.427, 1.379);
    g.lamp(...at(d * 5, 10), 11.32, warm, 0.828);
    g.guest(...at(d * 4.19, 11.183), a - 0.262 * d);
  }
  g.lamp(wheel.x, wheel.z - 8, 16.62, 0xef6da8, 0.777);
}
function booth(g: Grounds, x: number, brand: number | Emblem, c: number, sweet: boolean) {
  const z = 126.49;
  g.solid(x, z, 5.713, 4.061, 4.862);
  g.draw((k) =>
    k.local(x, 0, z, PI, () => {
      k.box(0, 0.537, 0, 5.66, 1.081, 4.033, c, Fx.siding);
      k.box(0, 1.117, 0, 5.93, 0.167, 4.23, cream);
      k.box(0, 1.841, 0, 3.592, 1.471, 1.738, navy, Fx.panel);
      for (const d of [-1, 1]) {
        for (const a of [-1, 1]) k.post(2.628 * d, 0, 1.796 * a, 0.133, 3.39, cream);
        k.local(0, 0, 0, d === 1 ? 0 : PI, () => {
          k.box(0, 2.987, 1.783, 5.629, 0.765, 0.383, blue);
          k.box(0, 2.574, 1.813, 5.546, 0.079, 0.116, warm, Fx.lamp);
          for (const a of [-1, 1]) {
            k.rod([a * 1.373, 3.012, 1.682], [a * 1.373, 3.436, 3.431], 0.068, navy, Fx.paint, 6);
            k.rod([a * 1.373, 3.937, 1.482], [a * 1.373, 3.93, 3.431], 0.068, navy, Fx.paint, 6);
          }
          k.box(0, 3.796, 3.491, 3.984, 1.611, 0.281, navy);
          badge(k, 0, 3.796, 3.671, 3.831, 1.537, brand);
          k.box(0, 0.574, 2.063, 5.52, 0.143, 0.087, gold);
          badge(k, 0, 0.594, 2.12, 2.46, 0.881, brand);
        });
      }
      k.post(0, 3.051, 0, 3.799, 1.34, c, Fx.paint, 16, 1.262);
      k.post(0, 4.369, 0, 1.285, 0.331, cream, Fx.paint, 16, 0.997);
      k.post(0, 4.619, 0, 0.083, 2.518, iron);
      bannerCloth(k, 0, 6.632, 0, 1.82, 0.931, c);
      k.oval(0, 7.14, 0, 0.281, 0.283, 0.276, warm, Fx.lamp);
    }),
  );
  g.detail(x, z, 86, (k) => {
    for (const d of [-1, 1])
      k.local(0, 0, 0, d === 1 ? 0 : PI, () => {
        k.local(-0.771, 0.051, 1.33, PI, () => person(k, x * 711 * d, "serve"));
        k.box(0, 1.768, 0.902, 3.472, 1.167, 0.091, blue);
        k.front(0, 1.8, 0.961, 3.311, 1.059, cream, Fx.shop + (x % 6));
        for (let j = -5; j <= 5; j++) {
          k.box(0.471 * j, 2.611, 2.036, 0.464, 0.429, 0.128, j % 2 ? cream : c);
          if (j < 0) continue;
          const u = 0.411 + 0.319 * j;
          if (sweet) {
            k.post(u, 1.208, 1.893, 0.029, 0.269, 0xd98449, Fx.paint, 7, 0.115);
            k.oval(u, 1.52, 1.893, 0.259, 0.246, 0.254, [cream, pink, 0x6fba83][j % 3], Fx.paint, 8, 5);
          } else {
            k.post(u, 1.21, 1.941, 0.088, 0.364, [gold, c, sea][j % 3], Fx.paint, 8, 0.121);
            k.post(u, 1.559, 1.941, 0.124, 0.042, cream);
            k.post(u + 0.034, 1.589, 1.941, 0.021, 0.199, red);
          }
        }
      });
  });
  g.lamp(x, z - 2.741, 10.6, warm, 0.854);
  g.lamp(x, z + 2.563, 9.78, warm, 0.522);
  g.guest(x - 1.44, z - 2.878, -PI - 0.173);
  g.guest(x + 0.684, z - 3.119, -PI + 0.392);
}

export function funfair(s: Scenery) {
  const g = new Grounds(s, 0, 0);
  floor(g);
  archway(g);
  tickets(g);
  booth(g, 151, 1, pink, true);
  booth(g, 177, 6, gold, false);
  booth(g, 202, "gelato", red, true);
  booth(g, 228, 2, sea, false);
  kiosk(g, 143.447, 66.811, PI / 2, 2, blue, 10);
  kiosk(g, 193.525, 55.879, 0, 3, red, "waves");
  for (const x of [202.55, 221.636])
    for (const z of [60, 69.626]) {
      table(g, x, z, x > 212 ? red : sea);
      table(g, x + 5.741, z, x > 212 ? pink : blue, PI / 2);
      if (z === 60) g.sitter(x - 0.942, z, PI / 2, 0.544);
    }
  for (const [x, z] of [
    [148, 55],
    [159, 75],
    [158.35, 89],
    [145, 99],
    [146, 112],
    [196.9, 112.745],
    [235.61, 108],
    [232.73, 73],
    [197.86, 61],
    [187.1, 69],
    [163.92, 114.45],
    [235.82, 126],
  ]) {
    if (x !== 163.92) g.tree(x, z, 5.666, 1);
    g.planter(x, z, 3.479, 1.872, cream, true);
  }
  for (const x of [141.88, 164.171, 190.225, 239.851]) {
    g.post(x + 3.063, 128.19, sea);
    g.seat(x, 128.873, 0);
    if (x < 200) g.sitter(x + 0.293, 128.865);
    table(g, x, 124.642, x > 170 ? sea : pink);
  }
  for (const [x, z] of [
    [149, 93.66],
    [164, 94.28],
    [206, 83],
    [207, 99],
    [189.44, 81],
    [238.8, 61],
    [186.176, 114.451],
  ]) {
    g.post(x, z, blue, warm);
  }
  for (const [x, z, a] of [
    [148.46, 86, PI / 2],
    [160.424, 83, -PI / 2],
    [233.55, 61, -PI / 2],
    [188.756, 61, 0],
    [146.43, 110, 0],
    [230.08, 112, PI],
  ]) {
    g.seat(x, z, a);
    if (x < 220) g.sitter(x, z, a);
  }
  for (const [x, z, a] of [
    [192.36, 58.169, -0.179],
    [143.759, 130.01, 3.358],
    [146.155, 65.91, 1.328],
    [227, 129.866, -0.171],
    [145.928, 67.525, 1.91],
  ]) {
    g.guest(x, z, a);
  }
  s.city.promenade(169, 45, 169, 91, 3.979);
  s.city.promenade(135, 119.295, 184, 119.295, 2.841);
  s.city.promenade(190, 119.295, 249, 119.295, 2.86);
  s.city.promenade(135, 132, 206, 132, 2.234);
  s.city.promenade(151.87, 69.15, 199, 69.15, 2.882);
  s.city.promenade(233.64, 52, 233.64, 81.776, 2.454);
  s.city.promenade(210, 77.951, 210, 114.245, 2.241);
  g.finish(392);
}
