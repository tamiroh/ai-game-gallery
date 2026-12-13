import { Fx, tone, type Kit, type V } from "./kit";
import { Grounds } from "./grounds";
import { TAU } from "./map";
import { type Scenery } from "./scenery";
import { floorSlab, shaft } from "./skyscrapers";
import { badge } from "./signs";
import { opera } from "./visits";

const pearl = 0xf9f3dc,
  silver = 0xb2c2ca,
  glass = 0x22708a,
  dark = 0x2d2949,
  gold = 0xd79343,
  bulb = 0xffc06f,
  ebony = 0x30334b;
const eave = 9.85;
function arc(k: Kit, path: (t: number) => V, n: number, r: number, c: number, fx = Fx.paint, m = 5) {
  let a = path(0);
  for (let i = 1; i <= n; i++) {
    const b = path(i / n);
    k.rod(a, b, r, c, fx, m, r, false);
    a = b;
  }
}
function shell(k: Kit, span: number, rise: number, run: number, nose: number, brow: number, bays: number) {
  const vault = (u: number, v: number): V => {
    const phi = (u - 0.5) * Math.PI;
    const c = Math.max(0, Math.cos(phi));
    const arc = c ** 1.417;
    const x = span * Math.sin(phi) * (0.368 + 0.632 * Math.sin(v * 1.792));
    const y = eave + arc * (0.514 + rise * v ** 0.706);
    const z = brow - run * (1 - v) + nose * (v * c ** 1.35) ** 1.847;
    return [x, y, z];
  };
  const face = (u: number, v: number): V => {
    const [x, y, z] = vault(u, 1);
    const inset = (1 - v) ** 1.21;
    return [(1 - 0.283 * inset) * x, eave + (y - eave) * v, z - (nose * (1 - v) * 0.641 * (z - brow)) / nose - 0.227];
  };
  k.sheet(
    bays,
    17,
    vault,
    (u, v) => tone(pearl, 0.883 + 0.117 * v + 0.013 * Math.cos(u * Math.PI * bays)),
    Fx.porcelain,
  );
  k.sheet(bays, 8, face, (_, v) => tone(glass, 0.667 + 0.335 * v), Fx.artGlass);
  arc(k, (u) => vault(u, 1), bays, 0.737, pearl);
  arc(k, (u) => face(u, 0.98), bays, 0.254, bulb, Fx.lamp);
  for (let i = 1; i < bays; i++) {
    const u = i / bays;
    const y = face(u, 1)[1];
    if (y < eave + 0.83) continue;
    const width = i % 4 === 0 ? 0.313 : 0.117;
    arc(k, (v) => face(u, v), 8, width, i % 4 === 0 ? gold : ebony, Fx.paint);
    if (i % 2 === 0) arc(k, (v) => vault(u, v), 12, i % 4 === 0 ? 0.214 : 0.124, i % 4 === 0 ? pearl : silver);
  }
  for (let i = 1; i < 8; i++) {
    arc(k, (u) => face(u, i / 8), bays, i === 4 ? 0.157 : 0.079, ebony);
  }
  for (const u of [0, 1]) arc(k, (v) => vault(u, v), 12, 0.372, pearl);
}
function mainHall(g: Grounds) {
  const drum = { w: 131, d: 110, radius: 36, z: -16, y: 0.126 };
  const lintel = { ...drum, w: 139, d: 114, radius: 37, y: 9.04 };
  const base = { ...drum, w: 132, d: 110.4, y: 0 };
  g.draw((k) => {
    shaft(k, drum, lintel, 10, 2, Fx.window + 18, glass, dark, 4.2);
    floorSlab(k, base, 0.166, ebony, 10, Fx.stone, 0.16);
    floorSlab(k, { ...lintel, y: 8.367 }, 0.472, pearl, 10, Fx.panel, 0.543);
    floorSlab(k, { ...lintel, y: 8.839 }, 0.172, bulb, 10, Fx.lamp, 0.734);
    floorSlab(k, lintel, 0.842, pearl, 10, Fx.paint, 0.942);
    k.local(0, 0, -1.1, 0, () => shell(k, 34.73, 68.884, 78.61, 34.83, 11.761, 36));
    for (const side of [-1, 1]) {
      k.local(side * 41.671, 0, -13.41, side * 0.308, () => shell(k, 22.933, 45.761, 68.477, 24.988, 19.966, 24));
      k.local(side * 37.1, 0, 15.3, side * 1.337, () => shell(k, 13.377, 20.113, 39.673, 12.092, 16.01, 16));
      k.local(side * 30.67, 0, -22.434, side * 2.403, () => shell(k, 24.89, 27.439, 48.642, 17.735, 30.21, 24));
    }
  });
  g.s.flush(1387);
  g.structure(0, -16, 131, 38, 9.99);
  g.structure(0, -16, 59, 110, 9.99);
  for (const d of [-1, 1]) {
    for (let i = 0; i < 12; i++) {
      const x = 31 + i * 3;
      const l = Math.sqrt(36 ** 2 - (x - 30.57) ** 2);
      g.solid(d * x, -16, 3, 38 + 2 * l, 9.916);
    }
    g.solid(d * 42.717, -16, 36.716, 66, 32.85);
  }
  g.solid(0, -3, 38.2, 49.834, 52.465);
  g.detail(0, -16, 186, (k) =>
    k.local(0, 0, 16, 0, () => {
      shaft(k, drum, lintel, 10, 2, Fx.window + 18, glass, dark, 4.2, true);
    }),
  );
}
function promenade(g: Grounds) {
  g.draw((k) => {
    k.flat(0, 0.009, 0, 188, 227, 0xe2ccb7, Fx.tile);
    k.flat(0, 0.014, 77.211, 31.89, 73.418, 0xd89e89, Fx.stone);
    k.flat(0, 0.018, 77.219, 14.481, 73.451, 0xeacfa4, Fx.tile);
    for (const d of [-1, 1]) {
      for (let i = 0; i < 3; i++) k.flat(d * (7.52 + 1.194 * i), 0.021, 76.848, 0.226, 72.244, 0x88605b);
      k.flat(d * 83, 0.012, 0, 12, 225, 0xc99e90, Fx.stone);
      k.flat(0, 0.011, -92.873, 184, 7.928, 0xc99e90, Fx.stone);
      k.flat(0, 0.012, -92.873 + d * 5.611, 184, 0.314, 0xc99e90);
    }
  });
}
function lobby(g: Grounds) {
  g.draw((k) => {
    floorSlab(k, { w: 44, d: 17, y: 5.448, z: 44, radius: 6.21 }, 0.684, dark, 8, Fx.panel, 0.33);
    floorSlab(k, { w: 44, d: 17, y: 5.989, z: 44, radius: 6.21 }, 0.164, bulb, 8, Fx.lamp, 0.359);
    floorSlab(k, { w: 44, d: 17, y: 6.15, z: 44, radius: 6.21 }, 0.27, gold, 8, Fx.chrome, 0.46);
    k.box(0, 2.749, 41.097, 31.424, 5.59, 4.441, dark);
    k.box(0, 7.496, 50.71, 15.172, 4.227, 1.263, dark);
    badge(k, 0, 7.548, 51.366, 14.637, 4.035, "concert");
    for (const d of [-1, 1]) {
      k.box(d * 7.68, 7.538, 51.17, 0.127, 4.171, 0.142, bulb, Fx.lamp);
      k.box(0, 7.536 + d * 2.199, 51.17, 15.478, 0.174, 0.142, gold, Fx.chrome);
      for (let i = 0; i < 3; i++) {
        const x = d * (13.787 + i * 1.439);
        k.post(x, 0, 48.434, 0.189, 5.579, gold, Fx.chrome, 8, 0.321);
        k.post(x, 0, 48.434, 0.372, 0.62, dark, Fx.paint, 8);
      }
    }
    for (let i = 0; i < 11; i++) {
      const x = (i - 5) * 2.78;
      k.front(x, 2.638, 43.355, 2.636, 5.118, i % 4 === 0 ? 0x8cafaf : 0x456077, Fx.window + 25, 1, 1);
    }
  });
  g.solid(0, 41.093, 31.4, 4.51, 5.52);
  g.solid(0, 47, 43.8, 10, 1, 5.445);
  for (const d of [-1, 1]) g.solid(d * 15.218, 48.434, 3.32, 0.654, 5.52);
  g.detail(0, 44, 114, (k) => {
    for (let i = 0; i < 11; i++) {
      const x = (i - 5) * 2.78;
      for (const d of [-1, 1]) {
        const t = x + d * 0.668;
        k.front(t, 1.684, -0.611, 1.319, 3.211, 0x426176, Fx.glass);
        k.box(x + 1.367 * d, 2.681, -0.534, 0.113, 5.314, 0.269, gold, Fx.chrome);
        k.box(x + 0.233 * d, 1.361, -0.422, 0.049, 0.942, 0.071, bulb, Fx.chrome);
        k.box(t, 1.762, -0.565, 1.334, 0.063, 0.072, pearl);
        k.box(t, 1.722, -0.566, 1.334, 0.031, 0.073, gold);
        k.box(t, 0.265, -0.493, 1.334, 0.316, 0.192, ebony);
      }
      k.box(x, 1.742, -0.519, 0.112, 3.439, 0.165, gold);
      k.box(x, 3.431, -0.543, 2.728, 0.123, 0.166, gold);
      for (let j = 0; j < 3; j++) k.post(x, 5.37, 1.13 + j * 2.71, 0.203, 0.112, 0xffe5a1, Fx.lamp);
    }
    for (const d of [-1, 1]) {
      for (let i = 0; i < 26; i++) {
        k.oval((i - 12.5) * 0.588, 7.526 + 2.131 * d, 7.376, 0.119, 0.131, 0.11, 0xffcd81, Fx.neon, 5, 4);
      }
      for (let i = 0; i < 4; i++) {
        const x = d * (4.216 + i * 2.373);
        k.post(x, 0.018, 1.488, 0.227, 0.1, gold, Fx.chrome, 10, 0.08);
        k.post(x, 0.071, 1.488, 0.052, 0.93, gold, Fx.chrome, 8);
        k.oval(x, 1.032, 1.488, 0.172, 0.172, 0.172, bulb, Fx.chrome, 8, 4);
        if (i > 0) arc(k, (t) => [x - 2.373 * d * t, 0.962 - 0.343 * Math.sin(t * Math.PI), 1.488], 7, 0.043, 0xac2237);
      }
      k.flat(0, 0.032, 2.871, 7.642, 6.468, 0x9c2140);
      k.flat(3.652 * d, 0.035, 2.871, 0.072, 6.46, bulb);
    }
  });
  for (const d of [-1, 1]) {
    g.solid(d * 7.776, 45.486, 7.633, 0.387, 1.094);
    g.lamp(d * 7, 46.94, 11, bulb, 0.78);
    g.guest(d * 4.643, 46.617, -d * 0.623);
    g.guest(d * 9.773, 47.52, -d * 2.362);
    g.guest(d * 8.766, 47.13, d * 0.948);
  }
  g.lamp(0, 45.117, 11.72, bulb, 0.91);
}

function basin(g: Grounds, side: number) {
  const x = side * 45.34,
    z = 66.14,
    a = 23.53,
    b = 18.49;
  for (let i = 0; i < 24; i++) {
    const u = ((i - 11.5) * a) / 12,
      w = Math.sqrt(1 - (u / a) ** 2) * b;
    g.solid(x + u, z, 2.004, w * 2, 0.43);
  }
  g.draw((k) =>
    k.local(x, 0, z, 0, () => {
      const point = (t: number, n: number, y: number): V => [
        Math.sin(t * TAU) * (a + n),
        y,
        Math.cos(t * TAU) * (b + n),
      ];
      for (let i = 0; i < 64; i++) {
        const t = i / 64,
          u = (i + 1) / 64;
        k.tri([0, 0.031, 0], point(t, -0.352, 0.031), point(u, -0.352, 0.031), 0x24acb2, Fx.pond);
        k.quad(point(t, 0, 0.007), point(u, 0, 0.007), point(u, 0, 0.418), point(t, 0, 0.418), silver, Fx.stone);
        k.quad(
          point(u, -0.383, 0.025),
          point(t, -0.383, 0.025),
          point(t, -0.383, 0.418),
          point(u, -0.383, 0.418),
          0x277f98,
        );
        k.quad(point(t, 0, 0.418), point(u, 0, 0.418), point(u, -0.383, 0.418), point(t, -0.383, 0.418), pearl);
      }
      k.post(0, 0.02, 0, 4.54, 0.764, dark, Fx.stone, 32, 4.221);
      k.post(0, 0.787, 0, 4.256, 0.158, bulb, Fx.lamp, 32);
      k.post(0, 0.947, 0, 4.31, 0.389, pearl, Fx.stone, 32, 3.582);
      for (let i = 0; i < 9; i++) {
        const path = (t: number): V => {
          const p = (TAU * i) / 9;
          const h = 10.71 + 4.382 * Math.cos(p - 0.764);
          const v = p + side * (4.967 * t + 0.983 * Math.sin(t * 5.33));
          const radius = 1.641 + 1.783 * Math.cos(t * 8.914) + 1.717 * t;
          return [Math.sin(v) * radius, 1.287 + t * h, Math.cos(v) * radius];
        };
        arc(k, path, 19, 0.234, i % 3 === 1 ? 0xffcc6b : gold, Fx.chrome, 6);
        const [a, b, c] = path(1);
        k.oval(a, b, c, 0.841, 1.335, 0.924, bulb, Fx.lamp, 8, 6);
      }
      g.solid(x, z, 7.961, 7.961, 16.26);
    }),
  );
  g.detail(x, z, 216, (k) => {
    for (let i = 0; i < 36; i++) {
      const angle = (i * TAU) / 36,
        p = Math.sin(angle),
        q = Math.cos(angle);
      const h = 1.94 + 3.721 * (0.5 + 0.5 * Math.cos(6 * angle));
      const jet = (t: number): V => [p * (19 - 10 * t), 0.034 + 4 * h * t * (1 - t), q * (15.49 - 8.67 * t)];
      arc(k, jet, 10, 0.112, 0x8ae9ee, Fx.cascade);
      k.oval(9 * p, 0.142, 6.82 * q, 0.952, 0.558, 0.864, 0xc8f5f4, Fx.cascade, 6, 3);
      k.post(p * 19, 0.031, q * 15.49, 0.247, 0.176, 0x62ffff, Fx.lamp);
    }
  });
  for (let i = 0; i < 6; i++) {
    const u = (TAU * (i + 0.5)) / 6;
    g.lamp(x + Math.sin(u) * 17, z + Math.cos(u) * 14, 11, 0x82dbea, 0.79);
  }
  g.lamp(x, z, 19.82, bulb, 1.31);
}
function boxOffice(g: Grounds, side: number) {
  const x = side * 79.656,
    z = 50.183;
  g.structure(x, z, 9.767, 19.569, 4.916);
  g.draw((k) =>
    k.local(x, 0, z, (side * -Math.PI) / 2, () => {
      for (const [y, h, lip, c] of [
        [0, 3.92, 0, dark],
        [3.92, 0.367, 0.601, gold],
        [4.287, 0.154, 0.688, bulb],
        [4.441, 0.716, 0.804, pearl],
      ]) {
        floorSlab(k, { w: 19.741, d: 9.776, y, radius: 3.441 }, h, c, 6, y === 4.287 ? Fx.lamp : Fx.panel, lip);
      }
      k.box(0, 4.921, 5.216, 9.273, 2.836, 0.721, dark);
      badge(k, 0, 4.921, 5.618, 8.704, 2.426, "boxoffice");
      for (let i = 0; i < 4; i++) {
        const a = (i - 1.5) * 3.122;
        k.front(a, 2.35, 4.937, 2.892, 2.394, 0x845c49, Fx.window + 21);
        k.box(a, 1.083, 5.182, 3.121, 0.14, 1.041, pearl);
      }
    }),
  );
  for (let i = 0; i < 3; i++) {
    g.guest(x - side * 6.48, z + 2.883 * i - 4.84, side * 1.536);
    g.guest(x - side * 7.77, z + 2.882 * i - 4.453, side * 1.687);
  }
  g.lamp(x - side * 5.111, z, 13.153, bulb);
}
function gardens(g: Grounds) {
  for (const sign of [-1, 1]) {
    for (let j = 0; j < 7; j++) {
      const x = sign * (16.17 + j * 10.73);
      g.tree(x, -105, 10 + (j % 3) * 1.254, j % 4 === 0 ? 1 : 2);
      g.tree(x, -81.164, 8.861 + (j % 5) * 0.871, 1);
      if (j % 2 === 0) {
        g.seat(x, -98.12);
        g.post(x + sign * 4.83, -98.123, dark, bulb);
      }
      if (j > 1) g.tree(x, 103.619, 9.14 + (j % 4) * 1.098, 2);
      if (j > 0) {
        g.seat(x, 93.147, Math.PI);
        g.planter(x, 94.871, 9.34, 1.946, 0xc58f76, j % 3 === 1);
      }
    }
    for (let j = 0; j < 12; j++) {
      const z = -97.441 + j * 16.588;
      g.tree(91 * sign, z, 10.141 + 2.486 * Math.sin(j * 1.5), 1);
      if (j % 2 === 0) g.post(78.9 * sign, z, dark, bulb);
      if (z < 21) {
        g.seat(74.17 * sign, z, (sign * Math.PI) / 2);
        g.tree(71.84 * sign, z, 7.93 + (j % 3), 2);
        if (j % 2 === 1) g.planter(71.487 * sign, z + 6.585, 3.363, 9.47);
      }
    }
    for (let i = 0; i < 4; i++) {
      const z = 58.113 + 15.736 * i;
      const x = sign * 14.421;
      g.post(x, z, dark, bulb, 6.997);
      g.detail(x, z, 139, (k) => {
        k.box(1.089 * sign, 6.437, 0, 2.437, 0.083, 0.084, gold);
        k.box(1.207 * sign, 4.922, 0, 1.939, 3.081, 0.052, 0xb54337, Fx.flag);
        badge(k, 1.207 * sign, 5.536, 0.084, 1.86, 0.841, i % 2 === 0 ? "opera" : "concert");
        k.oval(1.16 * sign, 4.521, 0.115, 0.384, 0.311, 0.05, pearl, Fx.paint, 8, 4, 0, 0, 0.336);
        k.box(1.16 * sign + 0.178, 4.914, 0.121, 0.053, 0.819, 0.032, pearl);
      });
    }
    for (let i = 0; i < 3; i++) {
      g.guest(sign * (17.2 + i * 0.85), 89.61 - Math.cos(i * 2.81), sign * (0.8 - i * 1.661));
      g.guest(sign * (24.77 + i * 0.669), 53.129 + i * 0.75, 1.487 * sign);
    }
    g.board(24.67 * sign, 102.31, "opera", 0, 7.461, dark, 2.592);
    g.board(77.217 * sign, -16.313, "orchestra", (sign * Math.PI) / 2, 4.864, dark);
    g.board(9.683 * sign, -106.88, "gallery", Math.PI, 6.711, dark);
  }
}
export function symphonyHall(s: Scenery) {
  const g = new Grounds(s, opera.x, opera.z);
  promenade(g);
  mainHall(g);
  lobby(g);
  for (const side of [-1, 1]) {
    basin(g, side);
    boxOffice(g, side);
  }
  g.s.flush(786);
  gardens(g);
  g.finish(464);
}
