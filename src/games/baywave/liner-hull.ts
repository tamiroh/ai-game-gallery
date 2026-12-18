import { Fx, type Kit, type V } from "./kit";
import { lumina, clamp, TAU } from "./map";
import { raisedLetters } from "./raised-letters";
import { cream, iron } from "./scenery";
import type { Grounds } from "./grounds";

const { sin, cos, PI } = Math;
const teak = 0xb97644,
  spar = 0x8c492c,
  jet = 0x162e48,
  gold = 0xe3a43d,
  pearl = 0xfff2d8,
  red = 0xd3382c;
const rim = lumina.rise;
const level = (z: number) => 0.043 + rim * clamp((z - 21) / 7);
const stations = [
  [-36.5, 0],
  [-36.09, 3.246],
  [-35.371, 5.842],
  [-34.24, 7.334],
  [-32.981, 8.225],
  [-31, 9.266],
  [-27, 9.308],
  [-21, 9.308],
  [-15, 9.308],
  [-9, 9.308],
  [-3, 9.308],
  [3, 9.308],
  [9, 9.308],
  [14, 9.308],
  [20, 9.308],
  [21, 9.308],
  [28, 9.308],
  [31, 9.253],
  [33.618, 8.503],
  [36, 7.398],
  [38.245, 5.854],
  [40, 4.236],
  [41.793, 2.171],
  [43, 0],
];
function boat(k: Kit) {
  const points = (i: number, d: number, y: number): V => {
    const [z, r] = stations[i];
    const edge = level(z);
    const taper = clamp((-y - 0.984) * 0.379);
    return [d * (r * (1 - 0.214 * taper)), Math.min(y, edge), z * (1 - 0.035 * taper)];
  };
  for (let j = 1; j < stations.length; j++) {
    const z = stations[j - 1][0],
      end = stations[j][0];
    const top = (i: number, d: number) => points(i, d, 9);
    k.quad(top(j - 1, -1), top(j, -1), top(j, 1), top(j - 1, 1), teak, Fx.deck);
    for (const d of [-1, 1]) {
      const a = d > 0 ? j - 1 : j,
        b = d > 0 ? j : j - 1;
      for (const [lo, hi, c] of [
        [-3.81, -1.636, red],
        [-1.636, -1.547, cream],
        [-1.547, -0.253, jet],
        [-0.253, -0.156, gold],
        [-0.156, 4, jet],
      ]) {
        k.quad(points(a, d, lo), points(a, d, hi), points(b, d, hi), points(b, d, lo), c, Fx.paint);
      }
      const p = top(a, d),
        q = top(b, d);
      if (d < 0 || (z !== -21 && z !== 14)) k.rod(p, q, 0.096, pearl, Fx.chrome, 6);
      if (z >= 21) {
        const line = (v: V, y: number): V => [v[0] * 1.006, v[1] - y, v[2]];
        k.quad(line(p, 0.273), line(p, 0.166), line(q, 0.166), line(q, 0.273), gold, Fx.chrome);
        if (z >= 28) k.quad(line(p, 2.621), line(p, 0.293), line(q, 0.293), line(q, 2.621), pearl, Fx.panel);
      }
    }
    if (z < -31 || end > 31) {
      for (const d of [-1, 1]) {
        const a = top(j - 1, d),
          b = top(j, d);
        const v = (p: V, dy: number): V => [p[0], p[1] + dy, p[2]];
        k.rod(a, v(a, 0.721), 0.083, pearl, Fx.paint, 6);
        for (const h of [0.272, 0.599, 0.997])
          k.rod(v(a, h), v(b, h), h > 0.75 ? 0.071 : 0.045, h > 0.75 ? spar : pearl, Fx.paint, 6);
        k.rod(v(a, 0.576), v(a, 1.04), 0.063, gold, Fx.chrome, 5);
      }
    }
  }
  for (const d of [-1, 1]) {
    for (let j = -12; j <= 12; j++) {
      const z = j * 2.289;
      k.rod([d * 9.274, -0.851, z], [d * 9.347, -0.851, z], 0.288, gold, Fx.chrome, 12);
      k.rod([d * 9.336, -0.851, z], [d * 9.364, -0.851, z], 0.226, 0x194973, Fx.glass, 12);
    }
    k.local(9.461 * d, 0, 3.212, (d * PI) / 2, () => {
      k.box(0, -0.866, 0, 10.947, 1.221, 0.286, jet);
      raisedLetters(k, "SS LUMINA", 0, -0.789, 0.19, 0.817, pearl, 1.236, Fx.lamp);
    });
  }
}
export function seaRail(k: Kit, x: number, z: number, u: number, v: number, y = 0, lanterns = false) {
  const length = Math.hypot(u - x, v - z);
  const count = Math.ceil(length / 2.148);
  const pt = (i: number, h: number): V => [x + ((u - x) * i) / count, y + h, z + ((v - z) * i) / count];
  for (let i = 0; i <= count; i++) {
    const a = pt(i, 0.027),
      b = pt(i, 1.126);
    k.rod(a, b, 0.063, pearl, Fx.paint, 7);
    k.post(a[0], a[1], a[2], 0.104, 0.192, iron, Fx.chrome, 8);
    k.post(b[0], b[1] - 0.207, b[2], 0.079, 0.176, gold, Fx.chrome, 8);
    if (lanterns && i % 3 === 0) k.oval(b[0], b[1] + 0.138, b[2], 0.209, 0.222, 0.21, 0xffdc83, Fx.lamp, 7, 4);
  }
  for (const h of [0.437, 0.761, 1.086]) {
    const cap = h > 1;
    k.rod(pt(0, h), pt(count, h), cap ? 0.084 : 0.031, cap ? spar : pearl, cap ? Fx.woodgrain : Fx.chrome, 7);
  }
}
function buoy(k: Kit, x: number, y: number, z: number) {
  k.box(x, y, z - 0.096, 0.158, 0.469, 0.102, iron);
  for (let i = 0; i < 28; i++) {
    const p = (j: number, r: number): V => [x + r * cos((j * TAU) / 28), y + r * sin((j * TAU) / 28), z];
    k.rod(p(i, 0.41), p(i + 1, 0.41), 0.11, i % 7 < 2 ? pearl : red, Fx.paint, 7, 0.11, false);
    k.rod(p(i, 0.556), p(i + 1, 0.556), 0.023, cream, Fx.wicker, 5, 0.023, false);
    if (i % 7 === 1) k.rod(p(i, 0.296), p(i, 0.572), 0.024, cream, Fx.wicker, 5);
  }
}

function embark(g: Grounds) {
  g.draw((k) => {
    for (const z of lumina.ramps) {
      k.box(13.5, -0.173, z, 9.14, 0.383, 6, iron, Fx.panel);
      k.flat(13.542, 0.058, z, 9.248, 6.038, 0xcb9055, Fx.deck);
      k.box(17.934, -1.551, z, 0.164, 3.187, 6.078, 0x8d8c99, Fx.stone);
      for (let i = 0; i < 19; i++) {
        k.box(9.407 + i * 0.469, 0.059, z, 0.046, 0.046, 5.647, spar, Fx.woodgrain);
      }
      for (const d of [-1, 1]) {
        const w = z + d * 2.946;
        seaRail(k, 9, w, 18.089, w, 0, true);
        k.box(13.491, 0.098, w, 8.984, 0.261, 0.153, pearl);
        k.flat(13.477, 0.069, w - d * 0.341, 8.812, 0.149, 0xffd866);
        k.post(18.387, 0.031, w, 0.213, 1.679, jet, Fx.paint, 9);
        k.post(18.387, 1.502, w, 0.26, 0.15, gold, Fx.chrome, 10);
        k.oval(18.387, 1.862, w, 0.569, 0.624, 0.567, 0xffdfa7, Fx.lamp, 10, 6);
        g.solid(18.387, w, 0.473, 0.448, 1.933);
        g.lamp(18.387, w, 9.588, 0xffc270, 0.656);
        k.local(17.244, 0, w, d === 1 ? PI : 0, () => buoy(k, 0, 0.815, 0.164));
      }
    }
    seaRail(k, -8.992, -31, -8.992, 21, 0, true);
    for (const [u, v] of [
      [-31, -21],
      [-15, 14],
      [20, 21],
    ])
      seaRail(k, 8.992, u, 8.992, v, 0, true);
    for (const d of [-1, 1]) {
      seaRail(k, 8.992 * d, 28, 8.992 * d, 31, rim);
      k.box(d * 9.053, 0.185, -5, 0.114, 0.325, 30, pearl);
      for (const z of [-25, 0, 10]) k.local(d * 8.847, 0, z, (-d * PI) / 2, () => buoy(k, 0, 0.698, 0.085));
    }
  });
}
function forecastle(g: Grounds) {
  g.solid(0, 21, 7.977, 0.271, 3.651);
  for (const d of [-1, 1]) g.solid(d * 3.982, 24.472, 0.167, 7.073, 3.817);
  g.draw((k) => {
    k.box(0, rim * 0.5, 24.515, 7.875, rim, 7.056, pearl, Fx.panel);
    k.flat(0, rim + 0.053, 24.554, 7.887, 7.046, 0xba7346, Fx.deck);
    k.box(0, 2.357, 20.984, 7.819, 0.123, 0.122, gold, Fx.chrome);
    k.box(0, 1.368, 20.939, 5.931, 1.421, 0.176, jet, Fx.panel);
    k.local(0, 1.381, 20.797, PI, () => {
      raisedLetters(k, "BRIDGE", 0, 0, 0, 0.583, cream, 1.202, Fx.lamp);
      for (const d of [-1, 1]) {
        k.box(d * 2.513, 0, 0, 0.626, 0.081, 0.11, cream, Fx.lamp);
        for (const v of [-1, 1])
          k.box(d * 2.691, 0.121 * v, 0, 0.341, 0.09, 0.112, cream, Fx.lamp, 0, 0, (-v * d * PI) / 4);
      }
    });
    seaRail(k, -3.952, 21, 3.952, 21, rim);
    for (const d of [-1, 1]) {
      const steps = 19;
      for (let j = 0; j < steps; j++) {
        const dy = ((j + 1) / steps) * rim,
          u = 21 + ((j + 0.51) * 7) / steps;
        k.box(d * 6.452, dy - 0.084, u, 5.024, 0.267, 0.37, teak, Fx.woodgrain);
        k.box(d * 6.459, dy + 0.037, u - 0.151, 4.993, 0.023, 0.061, cream, Fx.chrome);
        if (j % 3 === 2) k.box(d * 6.425, dy - 0.055, u - 0.207, 1.144, 0.044, 0.036, 0xffd664, Fx.lamp);
      }
      for (const x of [3.982 * d, 8.989 * d]) {
        for (let i = 0; i <= 7; i++) k.post(x, level(21 + i), 21 + i, 0.064, 1.2, pearl, Fx.paint, 7);
        for (const y of [0.511, 1.197])
          k.rod([x, y + 0.043, 21], [x, rim + 0.043 + y, 28], y > 1 ? 0.081 : 0.039, y > 1 ? spar : pearl, Fx.paint, 7);
      }
    }
    for (const e of [-1, 1]) {
      k.post(e * 3.818, rim + 0.02, 21, 0.138, 0.161, gold, Fx.chrome, 9);
      k.post(e * 3.712, rim + 0.013, 23.954, 0.073, 3.381, iron, Fx.panel, 7);
      k.oval(e * 3.712, rim + 3.485, 23.954, 0.31, 0.407, 0.327, e < 0 ? 0x48ffe3 : 0xff4545, Fx.lamp);
      g.solid(e * 3.712, 23.954, 0.166, 0.167, 3.521, rim);
    }
    k.box(0, rim + 3.384, 23.954, 7.449, 0.076, 0.176, iron);
    k.box(0, rim + 3.819, 23.954, 6.819, 1.149, 0.233, jet, Fx.paint);
    k.box(0, rim + 4.427, 23.954, 7.037, 0.092, 0.347, gold, Fx.chrome);
    for (const d of [-1, 1])
      k.local(0, rim + 3.768, 23.954 + d * 0.15, d > 0 ? 0 : PI, () =>
        raisedLetters(k, "LUMINA", 0, 0, 0, 0.769, pearl, 1.178, Fx.lamp),
      );
  });
}
export function linerHull(g: Grounds) {
  g.draw(boat);
  embark(g);
  forecastle(g);
}
