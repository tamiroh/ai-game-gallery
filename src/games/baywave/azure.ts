import { pot } from "./architecture";
import { arch, fanlight } from "./arcades";
import { chairs, parasol } from "./beach";
import type { TerracePlants } from "./bougainvillea";
import { hip, palmRow } from "./breakers";
import { Grounds } from "./grounds";
import { Fx, type Kit, tone, type V } from "./kit";
import { TAU } from "./map";
import { seaHotel, bluePool } from "./pearl-rise";
import { sunbeds } from "./pool";
import { patio } from "./piazza";
import { pergola } from "./quayside";
import { cream, type Scenery } from "./scenery";
import { badge } from "./signs";
import { snow, lagoon, terracotta } from "./stucco";

const { x: X, y: Y } = seaHotel,
  Z = 911;
const { sin, cos, PI } = Math;
const gold = 0xe1a94f,
  cedar = 0x804229,
  coral = 0xe45330,
  honey = 0xf4b351,
  peach = 0xffd3a4;
const mint = 0x009180,
  viridian = 0x075059,
  sky = 0x3ebcb2,
  pale = 0xffdfad,
  warm = 0xffc164;
function rose(k: Kit, x: number, z: number, h: number, r: number, n: number) {
  k.post(x, h, z, r, 0.016, viridian, Fx.porcelain, n * 4);
  k.post(x, h + 0.016, z, 0.94 * r, 0.009, gold, Fx.porcelain, n * 4);
  k.post(x, h + 0.025, z, 0.905 * r, 0.007, cream, Fx.stone, n * 4);
  for (let j = 0; j < n; j++) {
    const a = (j * TAU) / n;
    const p = (m: number, b = 0): V => [
      x + sin(a + (TAU * b) / n) * m * r,
      h + 0.036,
      z + cos(a + (TAU * b) / n) * m * r,
    ];
    k.tri(p(0.114), p(j % 2 ? 0.593 : 0.893), p(0.243, 0.5), j % 2 ? honey : viridian, Fx.porcelain);
    k.tri(p(0.114), p(0.243, -0.5), p(j % 2 ? 0.593 : 0.893), j % 2 ? coral : mint, Fx.porcelain);
  }
  k.post(x, h + 0.03, z, 0.123 * r, 0.009, cedar, Fx.porcelain, n * 2);
}
function chandelier(k: Kit, r: number, drop: number, n: number) {
  k.post(0, -drop, 0, 0.073, drop, cedar, Fx.chrome);
  for (let i = 0; i < n; i++) {
    const p = (j: number, y: number, s = 1): V => [r * cos((j * TAU) / n) * s, y - drop, r * sin((j * TAU) / n) * s];
    const a = p(i, 0),
      b = p(i + 1, 0);
    k.rod(a, b, 0.063, gold, Fx.chrome, 6, 0.063, false);
    k.rod(p(i, -0.142, 0.4), a, 0.056, cedar, Fx.chrome, 6);
    k.post(a[0], a[1] - 0.063, a[2], 0.111, 0.108, gold, Fx.chrome, 8, 0.169);
    k.oval(a[0], a[1] + 0.233, a[2], 0.223, 0.424, 0.222, warm, Fx.lamp, 8, 5);
    if (i % 3 === 0) k.rod(a, [0, -drop + 0.993, 0], 0.031, cedar, Fx.chrome, 5);
    for (let j = 0; j < 3; j++) {
      const v = j / 3;
      const x = a[0] * (1 - v) + b[0] * v,
        z = a[2] * (1 - v) + b[2] * v;
      const h = j === 0 ? 0.277 : 0.179;
      k.oval(x, a[1] - h, z, 0.157, h * 2, 0.157, 0xffe4b9, Fx.artGlass, 6, 4);
    }
  }
  k.oval(0, -drop - 0.113, 0, r * 0.91, 0.549, r * 0.91, 0xffcb75, Fx.lamp, 16, 6);
  k.post(0, -drop - 0.744, 0, 0.063, 0.38, gold, Fx.chrome, 8, 0.29);
}
function porter(g: Grounds) {
  g.draw((k) => {
    k.box(0, 14.56, 0, 9.63, 10.564, 18.921, peach, Fx.limewash);
    k.box(0, 19.851, 0, 10.339, 0.461, 19.681, snow, Fx.stone);
    k.box(0, 20.083, 0, 10.657, 0.122, 19.784, viridian);
    k.local(0, 0, 0, PI * 0.5, () => terracotta(k, 19.648, 10.204, 20.379, 0xcd5531));
    k.box(0, 20.22, 0, 10.389, 0.275, 19.752, snow, Fx.limewash);
    k.box(0, 9.178, 0, 9.675, 0.325, 18.122, viridian, Fx.limewash);
    k.box(0, 8.945, 0, 8.17, 0.148, 17.625, honey, Fx.azulejo);
    for (const d of [-1, 1]) {
      k.local(0, 0, 9.286 * d, d > 0 ? 0 : PI, () => {
        arch(k, 4.311, 4.472, 0.819, 0.525, snow, peach, Fx.limewash, 26);
        k.box(0, 9.389, 0.216, 10.742, 0.314, 1.135, snow, Fx.stone);
        k.box(0, 9.593, 0.264, 10.849, 0.14, 1.239, gold, Fx.chrome);
        badge(k, 0, 10.956, 0.314, 8.34, 2.327, "azure");
        k.box(0, 12.263, 0.459, 9.812, 0.184, 1.134, snow, Fx.stone);
        for (const i of [-1, 0, 1]) {
          fanlight(k, i * 2.998, 13.096, 0.221, 2.146, 4.826, viridian, snow, 0x24758a, i === 0);
        }
        k.box(0, 18.858, 0.219, 9.716, 0.734, 0.141, lagoon, Fx.azulejo);
      });
      k.local(4.821 * d, 0, 0, (-d * PI) / 2, () => {
        for (let i = -2; i <= 2; i++) {
          const x = i * 3.396;
          fanlight(k, x, 0.359, 0.017, 2.54, 5.495, cedar, peach, 0x257687, i === 0);
          k.box(x, 0.377, 0.126, 2.832, 0.463, 0.353, lagoon, Fx.azulejo);
          k.box(x, 6.712, 0.107, 2.859, 0.739, 0.276, lagoon, Fx.azulejo);
          k.box(x, 7.356, 0.181, 3.406, 0.163, 0.431, pale, Fx.stone);
          k.box(x, 7.162, 0.38, 3.344, 0.061, 0.081, 0xffdf97, Fx.lamp);
        }
        for (let j = -1; j <= 1; j++) {
          k.local(j * 6.476, 0, 0.413, 0, () => arch(k, 2.846, 5.173, 0.451, 0.359, cream, peach, Fx.limewash, 10));
        }
      });
    }
    for (const q of [-1, 1])
      k.local(0, 0, q * 5.514, 0, () => arch(k, 4.167, 4.312, 0.471, 0.515, cream, peach, Fx.stone));
    rose(k, 0, 0, 0.106, 3.477, 16);
  });
  for (const i of [-1, 1]) {
    for (let j = -1; j <= 1; j++) {
      g.solid(4.371 * i, 6.511 * j, 1.54, 1.244, 8.89);
      g.solid(4.371 * i, 6.511 * j + 3.171, 1.54, 1.244, 8.89);
    }
    g.solid(4.371 * i, -9.383, 1.54, 1.244, 8.89);
    g.solid(4.813 * i, 0, 1.116, 19.583, 8.992);
    g.solid(0, i * 9.29, 8.964, 1.771, 3.192, 6.337);
    g.lamp(0, 8.613 * i, 10.546, warm, 0.364);
  }
  g.solid(0, 0, 9.991, 19.433, 16.481, 6.566);
  g.lamp(0, 0, 10.522, 0xffae53, 0.519);
  g.detail(0, 0, 164, (k) => {
    k.local(0, 8.887, 0, 0, () => chandelier(k, 1.717, 2.035, 18));
    for (const q of [-1, 1]) {
      k.local(0, 8.887, 6.398 * q, 0, () => chandelier(k, 0.826, 1.803, 9));
      for (const d of [-1, 1]) pot(k, q * 3.923, 0.143, 8.149 * d, 0.78, 986 + q + d, true);
      for (let j = 0; j < 21; j++) k.box((j - 10) * 0.453, 19.432, q * 9.549, 0.197, 0.442, 0.45, snow, Fx.porcelain);
    }
  });
}

function balcony(k: Kit, w: number, sill: number, z: number, n: number, seed: number) {
  k.box(0, sill, z + 0.494, w, 0.233, 1.174, snow, Fx.stone);
  k.box(0, sill - 0.124, z + 0.872, w + 0.071, 0.117, 0.213, peach, Fx.stone);
  k.box(0, sill + 1.08, z + 0.977, w, 0.107, 0.131, viridian, Fx.paint);
  for (let i = 0; i < n; i++) {
    const j = i * 3 + seed,
      x = w * ((i + 0.5) / n - 0.5);
    k.front(x, sill + 1.465, z + 0.027, 1.733, 2.689, snow, Fx.window + 5, 0.45, 0.8, 0.021 + (j % 7), 0.091 + (j % 9));
    for (const s of [-1, 1])
      k.front(x + s * 1.212, sill + 1.482, z + 0.108, 0.588, 2.697, j % 6 === 1 ? sky : mint, Fx.shutter);
    k.box(x, sill + 2.885, z + 0.129, 2.231, 0.168, 0.29, peach, Fx.porcelain);
  }
  for (let i = 0; i <= n * 3; i++) {
    const x = w * (i / (n * 3) - 0.5);
    k.box(x, sill + 0.514, z + 0.977, 0.173, 1.01, 0.162, i % 3 === 0 ? snow : viridian);
  }
}
function balconyTrim(k: Kit, w: number, sill: number, z: number, n: number, seed: number) {
  for (let i = 0; i < n; i++) {
    const x = w * ((i + 0.5) / n - 0.5);
    k.box(x, sill + 1.48, z + 0.059, 0.067, 2.744, 0.082, cedar);
    for (const q of [-1, 1]) {
      k.box(x + 0.889 * q, sill + 1.486, z + 0.069, 0.061, 2.781, 0.159, peach, Fx.stone);
      k.box(x + (w / n) * 0.49 * q, sill + 1.08, z + 0.542, 0.081, 0.087, 1.042, viridian);
    }
    if ((seed + i) % 3 !== 2) {
      k.box(x, sill + 0.729, z + 1.127, 1.177, 0.26, 0.453, coral, Fx.limewash);
      k.oval(x, sill + 0.93, z + 1.103, 1.577, 0.383, 0.55, 0x739534, Fx.leaf, 8, 4);
      for (let j = 0; j < 6; j++)
        k.oval(
          x + 0.215 * (j - 2.5),
          sill + 0.959 + 0.086 * cos(j),
          z + 1.313,
          0.233,
          0.184,
          0.188,
          seed % 2 === 0 ? 0xee2965 : honey,
          Fx.paint,
          5,
          4,
        );
    }
  }
  const m = n * 12;
  for (let j = 0; j < m; j++) {
    if (j % 4 === 0) continue;
    k.box(w * (j / m - 0.5), sill + 0.591, z + 0.977, 0.049, 0.921, 0.049, viridian);
  }
  k.box(0, sill + 0.368, z + 0.977, w, 0.071, 0.071, viridian);
}
function suites(
  g: Grounds,
  x: number,
  z: number,
  w: number,
  d: number,
  floors: number,
  side: number,
  plants: TerracePlants,
) {
  const high = floors * 3.713 + 5.461;
  const white = floors === 3;
  const paint = white ? snow : 0xffdda6;
  const roof = white ? 0xc9441e : 0xc0562a;
  g.structure(x, z, w, d, high + 1.84);
  g.draw((k) =>
    k.local(x, 0, z, 0, () => {
      k.box(0, high / 2 - 0.1, 0, w, high + 0.2, d, paint, Fx.limewash);
      k.box(0, 4.832, 0, w + 0.476, 0.369, d + 0.517, white ? peach : snow, Fx.stone);
      k.box(0, 4.576, 0, w + 0.762, 0.182, d + 0.772, viridian);
      k.box(0, high - 0.139, 0, w + 0.463, 0.279, d + 0.471, snow, Fx.stone);
      k.box(0, high - 0.54, 0, w + 0.153, 0.266, d + 0.173, mint, Fx.azulejo);
      hip(k, w + 0.899, d + 0.843, high + 0.175, Math.min(w, d) * 0.27, roof);
    }),
  );
  const angles = white ? [0, PI, (side * PI) / 2] : [0, PI, ...(side ? [side * PI * 0.5, -side * PI * 0.5] : [])];
  for (const a of angles) {
    const along = a === 0 || a === PI;
    const width = along && a === 0 && white ? w - 8.954 : along ? w : d;
    const shift = along && a === 0 && white ? -4.477 * side : 0;
    const depth = (along ? d : w) * 0.5;
    const n = Math.round(width / 4.09);
    const pitch = width / n;
    const seed = Math.round(x + z + 144 + a * 43);
    if (!white && a === PI) continue;
    g.draw((k) =>
      k.local(x + shift, 0, z, a, () => {
        for (let i = 0; i < n; i++) {
          const px = pitch * (i - (n - 1) * 0.5);
          k.local(px, 0, depth + 0.041, 0, () => {
            fanlight(
              k,
              0,
              0.313,
              0.022,
              pitch * 0.716,
              3.826,
              viridian,
              white ? peach : snow,
              0x155568,
              (i + seed) % 5 === 1,
            );
            k.box(0, 0.273, 0.05, pitch, 0.361, 0.311, peach, Fx.stone);
          });
        }
        for (let i = 0; i < floors; i++) balcony(k, width - 0.517, 5.116 + i * 3.713, depth, n, seed + i);
      }),
    );
    g.detail(
      x + shift,
      z,
      78,
      (k) => {
        for (let i = 0; i < floors; i++) balconyTrim(k, width - 0.517, 5.116 + i * 3.713, depth, n, seed + i);
        for (const q of [-1, 1]) pot(k, (width * 0.5 - 0.317) * q, 0.083, depth + 0.521, 0.618, seed + q);
      },
      a,
    );
    if (along || a === -side * PI * 0.5) {
      const dx = sin(a) * (depth + 0.417),
        dz = cos(a) * (depth + 0.417);
      g.lamp(x + dx, z + dz, 13.17, 0xffb762, 0.465);
      for (const dir of [-1, 1]) {
        const vx = x + shift + dx + dir * cos(a) * (width * 0.5 - 0.641),
          vz = z + dz - dir * sin(a) * (width * 0.5 - 0.641);
        plants.vine(vx + X, Y + 0.179, vz + Z, a, seed, 1.137);
        g.solid(vx, vz, 0.747, 0.743, 3.394);
      }
    }
  }
  g.s.flush(923);
}
function roofGarden(g: Grounds, side: number, plants: TerracePlants) {
  const x = side * 17.317;
  suites(g, x, 19.038, 8.929, 19.077, 2, side, plants);
  g.draw((k) =>
    k.local(x, 0, 23.447, 0, () => {
      k.box(0, 15.062, 0, 6.88, 5.317, 6.937, snow, Fx.limewash);
      k.box(0, 17.415, 0, 7.317, 0.474, 7.317, lagoon, Fx.azulejo);
      for (let i = 0; i < 4; i++) {
        k.local(0, 0, 0, i * PI * 0.5, () => {
          for (const s of [-1, 1]) fanlight(k, s * 1.459, 13.982, 3.486, 1.997, 2.877, viridian, peach, 0xf7953e, true);
        });
      }
      hip(k, 7.95, 7.95, 17.972, 3.477, 0xd45432);
      k.post(0, 21.019, 0, 0.092, 1.443, viridian, Fx.chrome);
      k.oval(0, 21.576, 0, 0.539, 0.72, 0.539, honey, Fx.chrome, 10, 6);
      k.oval(0, 22.511, 0, 0.327, 0.327, 0.327, warm, Fx.lamp, 8, 4);
    }),
  );
  g.solid(x, 23.447, 7.757, 7.756, 9.982, 12.432);
}

function courtyard(g: Grounds, plants: TerracePlants) {
  const s = g.s;
  s.city.promenade(X, 892, X, 987, 5.469);
  g.draw((k) => {
    k.flat(-1.293, 0.083, 22.31, 48.43, 76.714, 0xd3a778, Fx.tile);
    k.flat(0, 0.09, 29.633, 8.366, 90.996, 0xfadbab, Fx.stone);
    k.flat(0, 0.085, 64.742, 8.29, 9.777, 0xeadcbd, Fx.stone);
    rose(k, 0, 18.993, 0.107, 3.821, 12);
    rose(k, 0, 49.126, 0.107, 3.823, 12);
    for (const d of [-1, 1]) {
      k.flat(4.21 * d, 0.101, 30.739, 0.677, 91.531, lagoon, Fx.azulejo);
      k.flat(4.61 * d, 0.107, 30.74, 0.118, 91.516, viridian);
      k.flat(3.818 * d, 0.107, 30.74, 0.118, 91.516, gold);
    }
  });
  const palms: number[][] = [];
  for (const d of [-1, 1]) {
    const fruit = (x: number, z: number, size: number, id: number) =>
      plants.tree(X + d * x, Z + z, size, id, true, false);
    g.planter(9.018 * d, 17.792, 6.239, 3.191, snow, true);
    g.planter(8.927 * d, 28.864, 3.186, 10.345, peach, true);
    g.seat(6.678 * d, 31.456, -PI * d * 0.5);
    g.seat(6.678 * d, 26.816, -PI * d * 0.5);
    g.planter(16.441 * d, 43.176, 3.528, 21.98, snow, true);
    for (let j = 0; j < 4; j++) fruit(16.477, 35.027 + j * 5.327, 4.711 + 0.546 * sin(d + j), j);
    fruit(7.239, 17.755, 4.381, 1);
    fruit(10.686, 17.755, 5.116, 0);
    for (let j = 0; j < 3; j++) {
      patio(
        g,
        10.87 * d,
        38.636 + 7.199 * j,
        j % 2 ? coral : mint,
        d * 0.153,
        14 + Math.floor(913 * j + 1664 * (1 + d)),
        j === 1 && d > 0 ? 1 : 2,
      );
      g.post(5.479 * d, 38.733 + 9.498 * j, viridian, warm, 3.733);
    }
    for (let j = 0; j < 3; j++) palms.push([X + d * 8.926, Z + 24.651 + j * 4.269, 8.177 + j * 1.9]);
    for (let j = 0; j < 2; j++) palms.push([X + d * 7.122, Z + 41.68 + j * 9.05, 12.296 - 1.224 * j]);
    for (let j = 0; j < 3; j++) {
      const z = 14.96 + j * 9.71;
      if (d < 0) plants.tree(X - 24.999, Z + z, 8.732 + j * 1.363, j);
      else plants.tree(X + 23.216, Z + z, 9.421 - j * 1.214, 1 + j);
    }
    pergola(g, 20.828 * d, 46.201, d > 0 ? -PI * 0.5 : PI * 0.5, viridian, 5);
    g.planter(14.868 * d, 58.111, 12.871, 1.931, cream, true);
    for (let j = 0; j < 3; j++) palms.push([X + d * (10.13 + j * 4.61), Z + 58.111, 11.386 - j * 0.922]);
    g.post(20.023 * d, -12.484, viridian, warm);
    g.post(6.047 * d, -12.312, viridian, warm);
    for (const n of [0, 1, 2]) {
      const x = d * (8.373 + 4.267 * n);
      g.planter(x, -12.973, 2.532, 2.189, snow, true);
      palms.push([X + x, Z - 12.973, n % 2 ? 8.113 : 11.9]);
    }
  }
  g.board(-7.33, 37.2, "arancia", PI, 3.012, viridian, 1.261);
  g.guest(4.871, 17.431, -1.257, 0.094);
  g.guest(-5.448, 22.688, 1.394, 0.092);
  g.guest(7.232, 48.177, 0.688, 0.108);
  g.guest(19.213, 41.611, -0.616, 0.095);
  g.guest(19.117, 42.95, 3.616, 0.095);
  palmRow(new Grounds(s, 0, 0, Y), palms);
}
function ladder(k: Kit) {
  for (const x of [-0.457, 0.457]) {
    k.post(x, -0.391, -1.239, 0.052, 1.319, 0xa7d6ee, Fx.chrome, 8);
    k.post(x, -0.011, -1.239, 0.161, 0.074, snow, Fx.chrome, 9);
    k.post(x, 0, 0.198, 0.066, 0.919, 0xa7d6ee, Fx.chrome, 9);
    const arc = (j: number): V => [x, 0.921 + 0.421 * sin((j * PI) / 12), -0.521 + 0.721 * cos((j * PI) / 12)];
    for (let j = 0; j < 12; j++) k.rod(arc(j), arc(j + 1), 0.061, 0xb3cee2, Fx.chrome, 8, 0.061, false);
  }
  for (const h of [0.153, 0.421]) k.box(0, h, 0.188, 0.931, 0.093, 0.187, cream, Fx.chrome);
}
export function lilo(k: Kit, shade: number) {
  k.oval(0, 0.147, 0, 1.189, 0.287, 2.354, shade, Fx.float, 19, 10, 0, 0, 0, 0.623);
  for (let i = 0; i < 7; i++) {
    const x = 0.147 * (i - 3);
    k.oval(x, 0.261, 0, 0.161, 0.137, 2.107, i % 2 ? shade : tone(shade, 1.122), Fx.float, 9, 6, 0, 0, 0, 0.722);
  }
  k.oval(0, 0.32, -0.837, 0.968, 0.246, 0.531, snow, Fx.float, 11, 6, 0, 0, 0, 0.689);
}
function infinity(g: Grounds) {
  const { width: w, depth: d } = bluePool;
  const h = bluePool.y - Y,
    l = bluePool.z - Z;
  const head = l - d * 0.5;
  g.solid(0, l - 0.425, w + 1.21, d + 0.844, 0.848);
  g.draw((k) => {
    k.flat(-1.613, 0.078, 86.683, 50.907, 36.442, 0xe7c395, Fx.tile);
    k.flat(0, 0.092, 75.49, 39.963, 8.424, 0xc98854, Fx.deck);
    k.box(0, 0.196, l - 0.246, w + 0.576, 0.366, d + 0.491, lagoon, Fx.azulejo);
    k.flat(0, h, l, w, d, 0x33cfc3, Fx.pool);
    k.box(0, 0.277, head - 0.327, w + 1.476, 0.478, 0.653, snow, Fx.stone);
    k.front(0, 0.312, l + d * 0.5 + 0.015, w + 0.129, 0.402, 0x3bd7da, Fx.pool);
    k.box(0, 0.271, l + d * 0.5 + 0.069, w + 0.064, 0.222, 0.131, mint, Fx.porcelain);
    k.box(0, 0.174, l + d * 0.5 + 0.053, w + 0.117, 0.091, 0.144, 0x60f8fd, Fx.lamp);
    for (const q of [-1, 1]) {
      k.box(q * (w * 0.5 + 0.317), 0.238, l, 0.649, 0.514, d, snow, Fx.stone);
      k.box(q * (w * 0.5 + 0.741), 0.177, l, 0.227, 0.262, d, mint, Fx.azulejo);
      k.flat(q * 18.617, 0.105, 75.43, 0.191, 8.524, lagoon);
      k.local(3.451 * q, h, head, 0, () => ladder(k));
      k.local(18.446 * q, h, l + 6.491, -q * PI * 0.5, () => ladder(k));
      for (let j = 0; j < 3; j++) {
        const px = (7.316 + 4.501 * j) * q;
        const c = j === 1 ? coral : mint;
        k.local(px, 0.107, 75.518, 0, () => parasol(k, c, 2.792, 1.914));
        g.detail(px, 75.518, 133, (k) => {
          k.local(0, 0.09, 0, 0, () => chairs(k, c));
          k.post(0, 0, 0, 0.481, 0.217, cream, Fx.porcelain, 9, 0.327);
        });
        g.solid(px, 75.518, 3.118, 2.394, 0.861);
        g.solid(px, 75.518, 0.091, 0.091, 2.807);
      }
    }
    for (const [x, z, a, c] of sunbeds) k.local(x, h, l + z, a, () => lilo(k, c));
  });
  for (const q of [-1, 1]) {
    g.solid(q * 3.451, head - 0.841, 1.114, 1.66, 1.764);
    g.solid(q * 18.941, l + 6.491, 2.147, 1.241, 1.672);
    for (let j = 0; j < 3; j++) {
      const z = l - 8.226 + j * 9.297;
      g.planter(21.284 * q, z, 2.471, 3.116, snow, true);
      g.post(21.284 * q, z, lagoon, 0x9ae9f9, 1.661);
      g.lamp(q * 10.22, z, 10.76, 0x21c4e8, 0.291);
    }
  }
  g.board(-7.321, 70.683, "azure", PI, 4.497, viridian);
  g.guest(10.145, 77.857, 0.397, 0.107);
  g.guest(-14.598, 72.831, 2.482, 0.126);
  g.guest(-15.117, 72.07, 0.489, 0.095);
  palmRow(new Grounds(g.s, 0, 0, Y), [
    [X - 22.142, 982.661, 10.621],
    [X + 21.465, 982.729, 10.61],
    [X - 24.149, 990.462, 8.688],
    [X + 21.129, 990.187, 8.24],
    [X - 23.449, 1001.428, 10.628],
    [X - 23.132, 1013.202, 12.164],
  ]);
}
export function azure(s: Scenery, plants: TerracePlants) {
  const g = new Grounds(s, X, Z, Y);
  courtyard(g, plants);
  porter(g);
  g.finish(963);
  for (const d of [-1, 1]) {
    suites(g, d * 13.295, 0, 16.961, 19, 3, d, plants);
    roofGarden(g, d, plants);
  }
  infinity(g);
  s.flush(844);
}
