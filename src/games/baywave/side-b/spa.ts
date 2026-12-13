import type { Kit, V } from "../kit";
import type { Matrix4 } from "three";
import { TAU } from "../map";
import { Ink, pose, type Stage } from "./stage";
import { label, butter, ivory, ink } from "./relics";
import { floatingBath } from "./duck";
const { PI, sin, cos, abs } = Math;
const teal = 0x155567,
  sea = 0x148f8c,
  night = 0x152d51,
  water = 0x82fff1,
  ceramic = 0xcce8d7,
  peach = 0xff7744;
const x0 = 141,
  z0 = 93;

function foundation(s: Stage) {
  const k = s.k;
  const deck = (x: number, z: number, w: number, d: number, h: number, col: number) => {
    k.box(x, h * 0.5 - 0.21, z, w, h + 0.42, d, col, Ink.wall);
    k.flat(x, h + 0.012, z, w, d, col, Ink.mosaic, Math.round(w * 2.5), Math.round(d * 2.5));
  };
  for (const d of [-1, 1]) {
    deck(x0 + 41 * d, z0, 17.8, 16, 0.229, teal);
    deck(x0, z0 + 39.1 * d, 15, 33.72, 0.229, teal);
    deck(x0, z0 + 16.22 * d, 74, 13.56, 0.247, ceramic);
    deck(x0 + 34.5 * d, z0, 5, 18.9, 0.241, ceramic);
    k.box(x0, 0.17, z0 + 9.419 * d, 64.15, 0.218, 0.433, sea, Ink.porcelain);
    k.box(x0, 0.162, z0 + 9.156 * d, 64.15, 0.088, 0.083, water, Ink.neon);
    for (const offset of [10.74, 15.36, 20.281]) {
      k.flat(x0, 0.266, z0 + offset * d, 73.84, 0.37, sea, Ink.mosaic, 134, 1);
      k.flat(x0, 0.267, z0 + (offset - 0.28) * d, 73.84, 0.073, teal, Ink.porcelain);
    }
    for (let j = 0; j < 13; j++) {
      const x = x0 - 29.826 + 4.972 * j;
      k.flat(x, 0.273, z0 + 10.194 * d, 1.441, 0.079, teal, Ink.porcelain);
      k.flat(x, 0.274, z0 + 10.194 * d, 0.084, 0.778, teal, Ink.porcelain);
      k.post(x, -0.111, z0 + 16.87 * d, 0.412, 0.462, night, Ink.lacquer, 12);
      k.post(x, 0.158, z0 + 16.87 * d, 0.369, 6.82, sea, Ink.porcelain, 10);
      k.post(x, 5.937, z0 + 16.87 * d, 0.481, 0.218, water, Ink.neon, 10);
      s.post(x, z0 + 16.87 * d, 0.383);
    }
    k.box(x0, 6.817, z0 + d * 16.87, 71, 0.581, 0.967, teal, Ink.lacquer);
    k.box(x0, 6.511, z0 + d * 16.87, 70, 0.085, 0.996, water, Ink.neon);
  }
  const floor = s.floor;
  s.floor = (x, z, y) => {
    const u = abs(x - x0),
      v = abs(z - z0);
    if (
      (u < 37 && v < 23 && (u > 32 || v > 9.451)) ||
      (u > 32 && u < 49.9 && v < 8) ||
      (v >= 23 && v < 55.96 && u < 7.5)
    )
      return 0.257;
    return floor(x, z, y);
  };
  s.flush()?.layers.set(1);
}
function rainbow(k: Kit, z: number, end: boolean) {
  const n = 28;
  const bow = (u: number, out: number, dz = 0): V => [
    (21.64 + out) * cos(u * PI),
    7.168 + (14.47 + out) * sin(u * PI),
    z + dz,
  ];
  for (let i = 0; i < n; i++) {
    const a = i / n,
      b = (i + 1) / n;
    k.rod(bow(a, 0), bow(b, 0), 0.32, teal, Ink.lacquer, 6, 0.32, false);
    k.rod(bow(a, -0.293), bow(b, -0.293), 0.078, end ? butter : water, Ink.neon, 5, 0.078, false);
    if (!end) continue;
    k.rod(bow(a, 1.971), bow(b, 1.971), 0.417, teal, Ink.grille, 6, 0.417, false);
    k.rod(bow(a, 2.28), bow(b, 2.28), 0.126, water, Ink.neon, 5, 0.126, false);
    k.rod(bow(a, 0), bow(b, 1.971), 0.13, peach, Ink.luminous, 5, 0.13, false);
    k.rod(bow(a, 1.971), bow(b, 0), 0.147, ceramic, Ink.porcelain, 6, 0.147, false);
    k.oval(...bow(a, 1.973), 0.872, 0.872, 0.827, i % 2 ? ivory : peach, Ink.neon, 6, 4);
  }
  for (const d of [-1, 1]) {
    k.post(d * 21.64, 0, z, 0.586, 7.819, teal, Ink.bricks, 10);
    k.post(d * 21.64, 0.215, z, 0.733, 1.817, night, Ink.porcelain, 10);
    k.post(d * 21.64, 1.751, z, 0.764, 0.233, water, Ink.neon, 10);
    k.post(d * 21.64, 6.258, z, 0.709, 0.963, ceramic, Ink.porcelain, 10, 0.947);
    k.rod([16.877 * d, 6.793, z], [21.52 * d, 10.331, z], 0.183, teal, Ink.lacquer, 6);
    k.rod([16.877 * d, 6.793, z], [13.641 * d, 17.944, z], 0.107, teal, Ink.lacquer, 5);
  }
}
function arcade(s: Stage) {
  const k = s.k;
  k.local(x0, 0, z0, -PI / 2, () => {
    for (let i = -5; i <= 5; i++) {
      const z = i * 7.212;
      rainbow(k, z, abs(i) === 5);
      for (const d of [-1, 1]) {
        s.post(x0 - z, z0 + 21.642 * d, 0.668);
        if (abs(i) < 5 && i % 2 === 0) {
          const u = 10.632 * d;
          k.post(u, 5.671, z, 0.034, 14.18, ink, Ink.shine, 5);
          k.post(u, 5.193, z, 0.853, 0.603, teal, Ink.lacquer, 10, 0.239);
          k.oval(u, 5.132, z, 1.345, 0.539, 1.339, butter, Ink.neon, 12, 6);
          s.light(x0 - z, 4.984, z0 + u, 12.419, 0xffbe7e, 6.312);
        }
      }
    }
    const point = (i: number, u: number): V => [21.64 * cos((PI * i) / 28), 7.168 + 14.47 * sin((PI * i) / 28), u];
    for (let j = 0; j <= 28; j++) {
      k.rod(point(j, -36.1), point(j, 36.1), 0.116, teal, Ink.shine, 6);
      if (j === 28) break;
      if (j % 4 === 0 || j % 4 === 3) {
        k.quad(
          point(j, -36.01),
          point(j + 1, -36.01),
          point(j + 1, 36.01),
          point(j, 36.01),
          j % 2 ? sea : night,
          Ink.glass,
        );
        k.quad(
          point(j, 36.01),
          point(j + 1, 36.01),
          point(j + 1, -36.01),
          point(j, -36.01),
          j % 2 ? teal : night,
          Ink.grille,
        );
      }
    }
    for (const d of [-1, 1]) {
      k.box(d * 21.638, 7.226, 0, 1.244, 1.216, 73.411, night, Ink.bricks);
      k.box(d * 21.638, 6.468, 0, 1.521, 0.198, 74.128, water, Ink.neon);
    }
  });
  s.flush();
}

function facade(s: Stage) {
  const k = s.k;
  const title = label(s, "SEA BATHS", "W A T E R    T E M P.    /    3 7 °", night, water, 4, true);
  for (const d of [-1, 1]) {
    const x = x0 + 36.07 * d;
    k.local(x, 0, z0, (d * PI) / 2, () => {
      for (const j of [-1, 1]) {
        k.box(15.346 * j, 5.437, 0, 12.199, 10.421, 1.224, ceramic, Ink.bricks);
        k.box(15.348 * j, 11.004, 0, 13.122, 0.795, 1.721, teal, Ink.porcelain);
        k.box(15.348 * j, 1.117, 0, 12.372, 2.179, 1.449, teal, Ink.bricks);
        k.front(15.348 * j, 5.926, 0.634, 10.091, 6.183, sea, Ink.windows, 6, 2);
        k.box(9.366 * j, 5.449, 0, 0.843, 10.932, 1.631, teal, Ink.lacquer);
        for (let i = 0; i < 3; i++) {
          k.box(15.328 * j, 9.513 + 0.286 * i, 0.674, 11.96, 0.121, 0.113, peach, Ink.neon);
          k.box(j * (9.961 + 0.343 * i), 5.345, 0.896, 0.107, 10.237, 0.137, sea, Ink.grille);
        }
        k.local(15.311 * j, 5.587, -0.638, PI, () => k.front(0, 0, 0, 9.962, 6.076, 0x6daaa7, Ink.windows, 5, 2));
        s.wall(x, z0 + 15.349 * j, 1.482, 12.71);
        k.rod([7.63 * j, 7.397, 0], [10.252 * j, 4.312, 0], 0.312, teal, Ink.porcelain, 8);
        k.box(7.61 * j, 7.103, 0, 0.2, 2.813, 0.188, water, Ink.neon);
        k.post(7.62 * j, 8.234, 0, 0.149, 10.558, teal, Ink.lacquer);
      }
      k.box(0, 8.844, 0, 19.319, 4.191, 1.216, night, Ink.bricks);
      k.box(0, 6.466, 0, 25.718, 0.558, 4.254, sea, Ink.grille);
      k.box(0, 6.184, 2.111, 25.818, 0.17, 0.211, water, Ink.neon);
      for (const side of [-1, 1])
        k.local(0, 8.86, 0.625 * side, side < 0 ? PI : 0, () => k.front(0, 0, 0, 15.884, 3.747, 0xffffff, title));
      for (let i = 0; i < 3; i++) {
        k.box(
          0,
          10.913 + 0.392 * i,
          0,
          21.371 - 4.873 * i,
          0.268,
          1.726,
          i === 1 ? peach : teal,
          i === 1 ? Ink.neon : Ink.porcelain,
        );
      }
      k.rod([0, 15.23, -0.53], [0, 15.23, 0.584], 3.681, teal, Ink.lacquer, 36);
      k.ring(0, 15.23, 0.646, 3.535, 0.149, water, Ink.neon, 38);
      k.ring(0, 15.23, 0.656, 3.262, 0.079, peach, Ink.neon, 38);
      for (let j = -1; j <= 1; j++) {
        const wave = (u: number): V => [j * 1.288 + 0.264 * sin(TAU * u), 14.722 + 2.666 * u, 0.691];
        for (let i = 0; i < 10; i++) k.rod(wave(i / 10), wave((i + 1) / 10), 0.113, ivory, Ink.neon, 6);
      }
      for (let i = 0; i < 16; i++) {
        const wave = (u: number): V => [2.382 * cos(u * PI), 14.141 - 1.167 * sin(u * PI), 0.691];
        k.rod(wave(i / 16), wave((i + 1) / 16), 0.169, water, Ink.neon, 6);
      }
    });
    s.light(x + 3.284 * d, 5.675, z0, 17.117, water, 5.226);
  }
  s.flush();
}

function sinks(s: Stage) {
  const sets: Matrix4[] = [];
  for (const u of [-26.06, -12.51, 12.51, 26.06]) {
    for (const side of [-1, 1]) {
      const z = z0 + 21.617 * side;
      sets.push(pose(x0 + u, 0.259, z, side === 1 ? PI : 0));
      s.wall(x0 + u, z - 0.481 * side, 6.312, 2.689);
    }
  }
  s.copies((k) => {
    k.box(0, 1.682, 0, 6.41, 3.457, 0.717, teal, Ink.bricks);
    k.front(0, 1.781, 0.373, 6.374, 3.327, 0x78c1ab, Ink.mosaic, 23, 12);
    k.box(0, 3.432, 0, 6.563, 0.211, 1.237, night, Ink.lacquer);
    k.box(0, 0.343, 0.606, 6.412, 0.701, 0.747, ceramic, Ink.bricks);
    k.box(0, 0.714, 0.674, 6.475, 0.117, 0.971, night, Ink.porcelain);
    for (const j of [-1, 0, 1]) {
      k.local(j * 2.087, 0, 0, 0, () => {
        k.box(0, 2.096, 0.452, 1.414, 1.718, 0.178, night);
        k.front(0, 2.112, 0.563, 1.238, 1.554, 0x587d8e, Ink.mirror);
        k.box(0, 3.117, 0.594, 1.071, 0.119, 0.212, ivory, Ink.neon);
        k.post(0, 0.827, 0.842, 0.048, 0.324, ivory, Ink.shine, 6);
        k.rod([0, 1.148, 0.842], [0, 1.148, 1.134], 0.046, ivory, Ink.shine, 6);
        for (const d of [-1, 1])
          k.post(0.184 * d, 0.824, 0.771, 0.057, 0.126, d === -1 ? peach : water, Ink.porcelain, 7);
        k.post(0, 0, 1.723, 0.299, 0.344, butter, Ink.lacquer, 8, 0.229);
        k.post(0, 0.346, 1.723, 0.307, 0.074, butter, Ink.lacquer, 9);
      });
    }
  }, sets);
}

export function spa(s: Stage) {
  foundation(s);
  arcade(s);
  facade(s);
  sinks(s);
  floatingBath(s, x0, z0);
}
