import { Fx, Kit, pick, tone, type V } from "./kit";
import { dice, TAU } from "./map";
import { ferryPose, hump, keep } from "./canal";
import { Grounds } from "./grounds";
import { lantern, cream, type Scenery } from "./scenery";
import { canopy, lattice } from "./timber";
import { badge } from "./signs";
import type { Simulation } from "./simulation";

const cedar = 0x4b2f32,
  black = 0x172b36,
  teal = 0x1b5a58,
  jade = 0x448678;
const gold = 0xe8a642,
  red = 0xce3d29,
  ivory = 0xffeed8,
  stone = 0x737678,
  whiteLight = 0xffbe6f;

function base(k: Kit, w: number, d: number, y: number, h: number, taper: number) {
  for (let i = 0; i < 4; i++) {
    const u = i % 2 === 0 ? w * 0.5 : d * 0.5,
      v = i % 2 === 0 ? d * 0.5 : w * 0.5;
    k.local(0, y, 0, (i * Math.PI) / 2, () => {
      const p = (t: number, side: number): V => {
        const dx = (1 - (1 - t) ** 1.56) * taper;
        return [side * (u - dx), h * t, v - dx];
      };
      for (let n = 0; n < 4; n++) {
        const f = n / 4,
          g = (n + 1) / 4;
        k.quad(p(f, -1), p(f, 1), p(g, 1), p(g, -1), stone, Fx.rubble);
      }
      for (let n = 0; n < Math.floor(h); n++) {
        const [x, y, z] = p((n + 0.54) / Math.floor(h), 1);
        k.box(
          x - 0.486,
          y,
          z - 0.338,
          n % 2 === 0 ? 1.55 : 1.231,
          0.913,
          n % 2 === 0 ? 1.063 : 1.593,
          n % 2 === 0 ? 0x938b84 : 0x6d7273,
          Fx.stone,
        );
      }
    });
  }
  k.box(0, y + h - 0.093, 0, w - 2 * taper + 0.297, 0.356, d - 2 * taper + 0.297, 0xb7a897, Fx.stone);
}
function crest(k: Kit, x: number, y: number, z: number, r: number) {
  k.rod([x, y, z], [x, y, z + 0.066], r, black, Fx.paint, 20);
  k.ring(x, y, z + 0.106, r * 0.91, r * 0.078, gold, Fx.chrome);
  for (let j = 0; j < 5; j++) {
    const a = (TAU * j) / 5;
    k.oval(
      x + r * 0.439 * Math.sin(a),
      y + r * 0.439 * Math.cos(a),
      z + 0.115,
      r * 0.39,
      r * 0.653,
      r * 0.094,
      gold,
      Fx.chrome,
      7,
      5,
      0,
      0,
      -a,
    );
  }
  k.oval(x, y, z + 0.143, r * 0.229, r * 0.229, r * 0.227, cream, Fx.lamp, 7, 5);
}
function gable(k: Kit, w: number, z: number, y: number, h: number, peak: number, trim = black) {
  k.tri([-w * 0.5, y, z], [w * 0.5, y, z], [0, y + h, z], ivory, Fx.concrete);
  k.box(0, y + 0.064, z, w + 0.639, 0.334, 0.559, trim);
  for (let i = -4; i <= 4; i++) {
    const dy = h * (0.932 - Math.abs(i) * 0.179);
    k.box(w * 0.091 * i, y + dy * 0.5, z + 0.114, i === 0 ? 0.276 : 0.128, dy, 0.175, cedar);
  }
  for (const d of [-1, 1]) {
    const p = (t: number, side: number): V => [
      w * 0.5 * t * d,
      y + h * (1 - t) + 0.116 + 0.214 * peak * Math.sin(t * TAU),
      z + 0.594 - side * 4.619,
    ];
    for (let j = 0; j < 7; j++) {
      const a = d === 1 ? (j + 1) / 7 : j / 7,
        b = d === 1 ? j / 7 : (j + 1) / 7;
      const u = p(b, 0),
        v = p(a, 0);
      k.quad(u, v, p(a, 1), p(b, 1), teal, Fx.roof);
      k.rod(u, v, 0.239, trim, Fx.paint, 7, 0.239, false);
      k.rod(
        [u[0], u[1] + 0.12, u[2] + 0.186],
        [v[0], v[1] + 0.12, v[2] + 0.186],
        0.091,
        peak ? gold : ivory,
        Fx.chrome,
        6,
        0.091,
        false,
      );
    }
    k.oval(w * 0.5 * d, y + 0.167, z + 0.62, 0.536, 0.516, 0.519, gold, Fx.chrome);
  }
  if (peak) crest(k, 0, y + h * 0.479, z + 0.235, Math.min(h * 0.386, w * 0.153));
}
function shachi(k: Kit, side: number, y: number) {
  k.local(side * 5.494, y, 0, 0, () => {
    k.box(0, 0.21, 0, 1.711, 0.399, 1.341, black);
    k.oval(0.641 * side, 0.739, 0, 1.711, 1.119, 1.242, gold, Fx.chrome, 11, 8);
    k.oval(1.131 * side, 0.657, 0, 0.841, 0.673, 0.954, 0xffc155, Fx.chrome);
    for (const s of [-1, 1]) {
      k.oval(0.891 * side, 0.946, 0.471 * s, 0.337, 0.384, 0.223, black);
      k.oval(0.92 * side, 0.972, 0.532 * s, 0.229, 0.229, 0.171, cream, Fx.lamp);
      k.oval(-0.068 * side, 1.314, 0.49 * s, 0.629, 1.233, 0.402, gold, Fx.chrome, 9, 5, 0.21 * s, 0, -side * 0.483);
    }
    for (let j = 0; j < 6; j++) {
      const at = (q: number): V => [side * (-0.87 * Math.sin(q * 2.926) + 0.24 * q), 0.822 + 2.419 * q, 0];
      k.rod(
        at(j / 6),
        at((j + 1) / 6),
        0.713 - 0.09 * j,
        j % 2 === 0 ? gold : 0xffc456,
        Fx.chrome,
        10,
        0.627 - 0.09 * j,
        false,
      );
    }
    for (const s of [-1, 1])
      k.oval(0.284 * side, 3.512, s * 0.223, 0.474, 1.399, 0.409, gold, Fx.chrome, 9, 6, s * 0.579, 0, -side * 0.744);
  });
}
function tier(k: Kit, w: number, d: number, y: number, h: number, roofHeight: number, top: boolean, small: boolean) {
  k.box(0, y + 0.5 * h, 0, w, h, d, top ? black : ivory, Fx.concrete);
  for (let i = 0; i < 4; i++) {
    const a = i % 2 === 0 ? w : d,
      b = i % 2 === 0 ? d : w;
    k.local(0, y, 0, (i * Math.PI) / 2, () => {
      const edge = b * 0.5 + 0.048;
      const n = Math.max(2, Math.floor((a - 1) / 3.33));
      for (let j = 0; j < n; j++) {
        const x = a * ((j + 0.5) / n - 0.5);
        const long = top || j % 2 === 0;
        const window = long ? 1.441 : 1.071;
        const center = long ? h * 0.548 : h * 0.633;
        const glass = top || j % 3 === 1 ? whiteLight : 0x2d3942;
        const tall = long ? h * 0.37 : h * 0.232;
        k.box(x, center, edge, window + 0.237, tall + 0.327, 0.172, black);
        k.front(x, center, edge + 0.093, window, tall, glass, glass === whiteLight ? Fx.lamp : Fx.paint);
        k.box(x, center, edge + 0.121, 0.139, tall, 0.102, black);
        k.box(x, center + tall * 0.5 + 0.188, edge + 0.161, window + 0.754, 0.157, 0.711, teal, Fx.roof, 0.164);
      }
      k.box(0, 0.309, edge, a + 0.23, 0.497, 0.372, black);
      k.box(0, h - 0.381, edge + 0.326, a + 0.649, 0.411, 1.143, cedar);
      for (const s of [-1, 1])
        k.box((a * 0.5 - 0.166) * s, h * 0.5, edge, 0.369, h, 0.244, top ? gold : black, Fx.panel);
      if (top) {
        k.box(0, 0.159, edge + 0.626, a + 2.539, 0.342, 1.553, cedar);
        for (const t of [0.755, 1.356]) k.box(0, t, edge + 1.192, a + 2.594, 0.131, 0.167, red);
        for (let j = 0; j <= n * 2; j++)
          k.box((j / (n * 2) - 0.5) * (a + 2.304), 0.896, edge + 1.192, 0.182, 1.364, 0.19, red);
        k.box(0, 1.476, edge + 1.196, a + 2.78, 0.09, 0.23, gold, Fx.chrome);
      }
    });
  }
  const overhang = small ? 2.661 : 5.626;
  canopy(k, w + overhang, d + overhang, y + h + 0.257, roofHeight, top ? teal : 0x234e52);
  if (!small) {
    for (let j = 0; j < 4; j++) {
      const width = j % 2 ? w : d,
        edge = j % 2 ? d : w;
      k.local(0, 0, 0, (Math.PI / 2) * (j + 1), () => {
        const a = width * 0.5 + overhang * 0.5;
        const z = edge * 0.5 + overhang * 0.5;
        for (const side of [-1, 1]) {
          k.rod(
            [a * side, y + h + 0.42, z],
            [(a + 0.581) * side, y + h + 1.492, z + 0.566],
            0.181,
            gold,
            Fx.chrome,
            7,
            0.076,
          );
          k.oval((a + 0.512) * side, y + h + 1.339, z + 0.551, 0.321, 0.413, 0.322, gold, Fx.lamp);
        }
        if (j % 2 || !top) {
          const pair = width >= 26;
          if (pair) {
            for (const sign of [-1, 1])
              k.local(sign * width * 0.254, 0, 0, 0, () =>
                gable(k, width * 0.379, z - 0.219, y + h + 0.382, roofHeight * 0.633, 0),
              );
          } else gable(k, width * 0.651, z - 0.283, y + h + 0.336, roofHeight * 0.751, 1);
        }
      });
    }
  }
}
function mainKeep(k: Kit) {
  base(k, 56, 43.37, 0, 11.351, 5.526);
  for (const [j, [w, d, y, h]] of [
    [41.76, 29, 11.389, 5.875],
    [35.67, 24.546, 18.55, 5.241],
    [29.184, 20.614, 25.091, 5.21],
    [22.72, 16.79, 31.704, 5.191],
    [16.81, 11.99, 38.243, 5.116],
  ].entries()) {
    tier(k, w, d, y, h, j === 4 ? 5.341 : 4.693, j === 4, false);
  }
  for (const side of [-1, 1]) shachi(k, side, 48.881);
  k.box(0, 3.238, 20.974, 14.88, 6.454, 2.051, black, Fx.panel);
  for (const d of [-1, 1]) {
    for (let j = 0; j < 11; j++)
      k.box(d * (j + 0.5) * 0.426, 2.944, 22.481, 0.404, 5.89, 0.163, tone(cedar, 1.42 + 0.146 * (j % 3)), Fx.deck);
    k.box(d * 5.176, 3.349, 22.22, 0.918, 6.697, 1.183, red);
    for (const y of [0.554, 3.043, 5.752]) k.box(d * 2.364, y, 22.612, 4.439, 0.313, 0.187, black);
    crest(k, d * 2.338, 3.055, 22.667, 0.929);
    lantern(k, d * 5.926, 4.216, 23.293, 0xff7a41, 0.567);
  }
  k.local(0, 0, 22.317, 0, () => canopy(k, 16.717, 6.277, 6.838, 2.932, teal));
  gable(k, 11.921, 25.477, 6.982, 3.833, 1);
}
function bridge(k: Kit) {
  const color = 0xc53321;
  const p = (x: number, z: number, h = 0): V => [x, hump(z) + 0.021 + h, z];
  const run = 32.8 / 48;
  for (let j = 0; j < 48; j++) {
    const a = -16.4 + j * run,
      b = a + run;
    k.quad(p(-5.04, b), p(5.04, b), p(5.04, a), p(-5.04, a), 0xb77244, Fx.deck);
    k.quad(p(-5.08, a, -0.437), p(5.08, a, -0.437), p(5.08, b, -0.437), p(-5.08, b, -0.437), cedar, Fx.deck);
    k.rod(p(-5.046, a), p(5.046, a), 0.021, cedar, Fx.paint, 4, 0.021, false);
    for (const side of [-1, 1]) {
      const x = side * 5.081,
        u = side === 1 ? a : b,
        v = side === 1 ? b : a;
      k.quad(p(x, u), p(x, v), p(x, v, -0.479), p(x, u, -0.479), color);
      for (const h of [0.217, 0.771, 1.135]) {
        const x = side * 4.827;
        const r = h === 1.135 ? 0.107 : 0.062;
        k.rod(p(x, a, h), p(x, b, h), r, color, Fx.paint, 6, r, false);
      }
      if (j % 3 === 0) {
        const [q, y, z] = p(side * 4.829, a);
        k.post(q, y - 0.087, z, 0.127, 1.512, color, Fx.paint, 8);
        k.post(q, y + 1.294, z, 0.161, 0.171, black, Fx.paint, 8);
        k.oval(q, y + 1.554, z, 0.299, 0.449, 0.299, gold, Fx.chrome);
      }
    }
  }
  for (const x of [-4.829, 4.829])
    for (const z of [-16.313, 16.313]) {
      k.post(x, -0.073, z, 0.347, 2.868, color, Fx.paint, 9);
      k.post(x, 0.085, z, 0.389, 0.493, black, Fx.paint, 9);
      k.post(x, 2.411, z, 0.438, 0.284, black, Fx.paint, 9);
      k.post(x, 2.816, z, 0.411, 0.51, gold, Fx.chrome, 10, 0.078);
      lantern(k, x, 2.237, z + Math.sign(z) * 0.714, ivory, 0.379);
      k.box(x, 2.771, z + Math.sign(z) * 0.438, 0.175, 0.178, 1.689, black);
      k.post(x, -0.041, z * 0.534, 0.32, 2.21, cedar, Fx.paint, 8, 0.24);
    }
  for (const s of [-1, 1])
    for (const i of [-1, 1]) {
      k.rod([s * 4.504, 0, i * 8.919], [s * 4.504, 2.38, i * 3.481], 0.282, cedar, Fx.paint, 7);
    }
}
function ramparts(g: Grounds) {
  for (let j = 0; j < 4; j++) {
    const angle = j * Math.PI * 0.5,
      sin = Math.round(Math.sin(angle)),
      cos = Math.round(Math.cos(angle));
    const side = j % 2 !== 0;
    const half = side ? 90 : 78.5,
      mid = side ? 67.5 : 79,
      section = side ? 61 : 50,
      wall = side ? 50 : 61;
    const port = (u: number, v: number, w: number, d: number, h: number, base = 0) =>
      g.solid(cos * u + sin * v, cos * v - sin * u, side ? d : w, side ? w : d, h, base);
    g.draw((k) =>
      k.local(0, 0, 0, angle, () => {
        k.flat(0, 0.017, mid, 2 * half, 22.161, 0x227278, Fx.pond);
        for (const sign of [-1, 1]) {
          const w = half - 5.07;
          const x = (half + 5.048) * 0.5 * sign;
          port(x, mid, w, 22.386, 1.21);
          k.box(x, 0.169, mid + 11, w, 0.342, 0.468, stone, Fx.rubble);
          k.box(x, 0.316, mid - 11, w, 0.61, 0.478, stone, Fx.rubble);
          const inner = (section + 5) * 0.5 * sign;
          port(inner, wall, section - 5, 5.47, 5.167);
          k.local(inner, 0, wall, 0, () => {
            base(k, section - 5, 5.489, 0, 2.178, 1.053);
            k.box(0, 3.353, 0.5, section - 3.386, 2.769, 0.915, ivory, Fx.concrete);
            k.box(0, 2.342, 0.5, section - 3.39, 0.435, 1.012, black);
            k.box(0, 4.596, 0.5, section - 3.408, 0.196, 1.043, cedar);
            for (let n = 1; n < 10; n++) {
              const x = (n / 10 - 0.5) * (section - 5);
              k.box(x, 3.486, 0.5, 0.419, 0.871, 0.997, black);
              k.box(x, 3.619, 0.5, 0.124, 0.989, 1.026, 0x54403c);
            }
            for (const d of [-1, 1])
              k.box(0, 4.859, 0.5 + d * 0.422, section - 3.61, 0.314, 1.257, teal, Fx.roof, d * 0.361);
            k.box(0, 5.138, 0.5, section - 3.47, 0.272, 0.312, jade);
          });
          port(sign * 4.84, mid, 0.282, 32.912, 1.382, 0);
          port(sign * 4.84, mid, 0.311, 24.218, 3.743, 0);
          port(sign * 5.432, wall, 1.288, 5.529, 6.197);
          for (const d of [-1, 1]) {
            k.post(5.396 * sign, 0, wall + 2.091 * d, 0.531, 5.61, red, Fx.paint, 10);
            k.post(5.396 * sign, 0, wall + 2.091 * d, 0.584, 0.532, black, Fx.paint, 10);
            lantern(k, 4.381 * sign, 4.364, wall + 2.461 * d, 0xff5732, 0.466);
          }
        }
        port(0, wall, 15.632, 6.618, 6.682, 4.841);
        k.local(0, 0, wall, 0, () => {
          k.box(0, 5.198, 0, 17.693, 0.901, 6.387, cedar);
          tier(k, 14.76, 6.363, 5.532, 3.491, 2.59, false, true);
          k.box(0, 5.659, 3.441, 4.333, 1.526, 0.462, gold, Fx.chrome);
          badge(k, 0, 5.664, 3.683, 4.118, 1.381, "castle");
          for (let i = -6; i <= 6; i++) k.box(i * 1.173, 4.75, 0, 0.211, 0.222, 6.887, black);
        });
        k.local(0, 0, mid, 0, () => bridge(k));
        for (const v of [-16.33, 16.33]) g.lamp((mid + v) * sin, (mid + v) * cos, 13, 0xff7259, 0.861);
        g.lamp(wall * sin, wall * cos, 12.61, 0xff8d43);
      }),
    );
    g.s.flush(827);
  }
  for (const dx of [-1, 1])
    for (const dz of [-1, 1]) {
      const u = dx * 49.454,
        v = dz * 60.271;
      g.structure(u, v, 12.811, 13.411, 14.54);
      g.draw((k) =>
        k.local(u, 0, v, 0, () => {
          base(k, 13.4, 13.74, 0, 4.629, 1.394);
          tier(k, 11.166, 10.914, 4.716, 3.381, 2.961, false, true);
          tier(k, 8.374, 7.131, 9.237, 3.362, 2.811, false, true);
        }),
      );
    }
  g.s.flush(1129);
}
function garden(g: Grounds) {
  g.draw((k) => {
    k.flat(0, -0.008, 0, 201, 226, 0x8cab56, Fx.grass);
    k.flat(0, 0.001, 0, 15.11, 228, 0xc6b798, Fx.stone);
    k.flat(0, 0.006, 0, 204, 13.103, 0xd1b28a, Fx.stone);
    for (const d of [-1, 1]) {
      k.flat(0, 0.009, 97 * d, 193, 12, 0xceaa7d, Fx.sand);
      k.flat(d * 85, 0.009, 0, 10.63, 185.667, 0xc8ab88, Fx.sand);
      k.flat(d * 36, 0.009, 0, 7.881, 97, 0xd5b992, Fx.sand);
      k.flat(0, 0.011, d * 47, 84, 6.347, 0xe5c595, Fx.sand);
    }
    k.flat(0, 0.014, 20, 46, 21, 0xcfbb9e, Fx.tile);
    k.flat(0, 0.026, 32, 11.656, 47, 0xd1b693, Fx.stone);
    k.flat(-24, 0.077, 92.141, 10.226, 7.911, 0x9e6949, Fx.deck);
    for (const x of [-29, -19]) {
      k.post(x, 0.041, 88.391, 0.194, 0.928, cedar, Fx.deck);
      k.post(x, 0.868, 88.391, 0.21, 0.254, gold, Fx.chrome);
      g.solid(x, 88.391, 0.43, 0.43, 1.12);
    }
  });
  const r = dice(5853231);
  for (const d of [-1, 1]) {
    for (let i = -7; i <= 7; i++) {
      if (i === 0) continue;
      g.tree(d * (92.512 + r() * 4.66), i * 12.712 + r() * 1.44, 9.882 + r() * 5.731, i % 4 === 1 ? 1 : 4);
      g.tree(i * 12.913, d * (105.014 + r() * 4.277), 8.896 + r() * 6.871, i % 5 === 1 ? 0 : 4);
      if (i % 2 === 0) {
        g.post(d * 80.373, i * 12.713, cedar, 0xffba69, 3.738);
        g.seat(d * 90.718, i * 12.543, d * -Math.PI * 0.5);
        g.post(i * 12.761, d * 91.691, cedar, 0xffc26f, 3.56);
        g.seat(i * 12.783, d * 103.611, d === 1 ? Math.PI : 0);
      }
    }
    for (let i = -4; i <= 4; i++) {
      if (i === 0) continue;
      g.tree(d * 42.751, i * 10.123, 7.531 + r() * 3.172, i % 3 === 1 ? 6 : 4);
      if (Math.abs(i) < 4) g.tree(d * 52.826, i * 11.721, 6.134 + r() * 3.732, i % 2 === 1 ? 4 : 0);
      if (i % 2 === 1) g.seat(d * 39.61, i * 10.311, d * -Math.PI * 0.5);
    }
    for (let i = 1; i <= 3; i++) {
      const x = d * (9.734 + i * 7.011);
      g.tree(x, 54.372, 8.334 + r() * 4.526, 4);
      g.tree(x, -54.211, 7.141 + r() * 2.57, 1);
      if (i !== 1) g.tree(x, -39.623, 7.136 + r() * 2.679, 4);
    }
    for (let i = 0; i < 5; i++) {
      const x = d * 8.321,
        z = 14.119 + i * 9.94;
      g.draw((k) => {
        k.post(x, 0, z, 0.268, 3.219, red, Fx.paint, 8, 0.136);
        k.post(x, 0, z, 0.31, 0.46, black, Fx.paint, 8);
        k.box(x, 3.174, z, 2.481, 0.179, 0.278, cedar);
        k.post(x, 3.194, z, 0.241, 0.217, gold, Fx.chrome, 7, 0.098);
        for (const dir of [-1, 1]) lantern(k, x + 0.937 * dir, 2.739, z, dir === 1 ? 0xff694a : ivory, 0.302);
      });
      g.solid(x, z, 0.567, 0.567, 3.279);
      g.lamp(x, z, 9.86, 0xff9264, 0.836);
    }
    for (let n = 0; n < 4; n++) {
      const x = d * (14 + (n % 2) * 11),
        z = 19.573 + Math.floor(n / 2) * 16.8;
      if (n === 0) {
        g.planter(x, z, 7.83, 1.9, stone, true);
        g.seat(x, z + 2);
      } else {
        g.tree(x, z, 8.97 + r() * 3.11, n === 1 ? 4 : n === 2 ? 1 : 4);
        g.planter(x, z, 8.18, 4.743, stone, n % 2 === 1);
      }
    }
    for (let i = 0; i < 3; i++) {
      const x = (53 + 16 * i) * d;
      g.board(x, 107.211, i % 2 === 0 ? "historic" : "castle", 0, 4.613, cedar);
    }
    g.board(d * 13.148, 110.457, "castle", 0, 5.17, cedar);
    for (const [x, z, yaw] of [
      [10, 36, 1.21],
      [11, 35.79, -0.86],
      [7, 17, 2.798],
      [87, 33, 1.537],
      [2.74, 103, 3.102],
      [6.741, 95, 2.71],
      [28, 96, 3.14],
    ])
      g.guest(d * x, z, yaw * d);
  }
  g.board(-17.413, 93.184, "skiff", 0, 3.028, cedar, 1.491);
  g.draw((k) =>
    k.local(-35, 0, 94.48, 0, () => {
      k.box(0, 1.628, 0, 7.186, 3.222, 4.511, cedar, Fx.siding);
      canopy(k, 8.849, 6.115, 3.899, 1.651, teal);
      lattice(k, -2, 1.834, 2.34, 2.676, 1.919, true);
      lattice(k, 1.265, 1.648, 2.343, 3.564, 1.364, true);
      k.box(1.21, 0.917, 2.548, 4.421, 0.137, 0.644, black);
      badge(k, 0, 2.94, 2.531, 3.071, 0.927, "skiff");
      lantern(k, 3.311, 2.571, 2.941, 0xff5338, 0.283);
    }),
  );
  g.structure(-35, 94.48, 7.213, 4.926, 4.876);
  g.lamp(-24, 92.452, 12.1, 0xffbd5c, 0.917);
  g.lamp(0, 12, 20.21, 0xff9c44, 0.811);
  g.lamp(-22, 9, 17.312, 0xffb748, 0.572);
  g.lamp(22, 9, 17.312, 0xffb748, 0.572);
  g.s.flush(784);
}
function punt(s: Scenery) {
  const k = new Kit();
  const p = (t: number, side: number, h: number): V => [
    (1.211 - 0.817 * t ** 4) * side * (0.795 + 0.263 * h),
    -0.119 + h * 0.586 + 0.341 * t ** 6,
    t * 4.61,
  ];
  for (let i = 0; i < 20; i++) {
    const a = i * 0.1 - 1,
      b = a + 0.1;
    k.quad(p(a, 1, 0.327), p(a, -1, 0.327), p(b, -1, 0.327), p(b, 1, 0.327), 0xc48659, Fx.deck);
    for (const d of [-1, 1]) {
      const u = a + (d === 1 ? 0.1 : 0),
        v = b - (d === 1 ? 0.1 : 0);
      k.quad(p(u, d, 0), p(v, d, 0), p(v, d, 1), p(u, d, 1), cedar, Fx.deck);
      k.quad(p(v, d, 0), p(u, d, 0), p(u, d, 1), p(v, d, 1), 0x8e4e39, Fx.deck);
      k.rod(p(a, d, 1), p(b, d, 1), 0.071, red, Fx.paint, 7, 0.071, false);
      k.rod(p(a, d, 0.877), p(b, d, 0.877), 0.031, gold, Fx.chrome, 6, 0.031, false);
      if (i % 2 === 0) k.rod(p(a, d, 0.114), p(a, d, 0.961), 0.051, cedar, Fx.paint, 5);
    }
  }
  for (const d of [-1, 1]) {
    k.rod(p(d, -1, 1), p(d, 1, 1), 0.091, black, Fx.paint, 7);
    k.box(0, 0.171, d * 1.423, 2.1, 0.184, 0.56, 0xa55934, Fx.deck);
    k.box(0, 0.307, d * 1.423, 1.632, 0.114, 0.523, red, Fx.paint);
    k.post(0.821 * d, 0.247, -3.419, 0.047, 0.801, cedar, Fx.deck, 7);
    k.box(0.812 * d, 1.014, -3.419, 0.722, 0.063, 0.122, black);
    lantern(k, 0.53 * d, 0.787, -3.419, 0xfe6838, 0.126);
    k.rod([1.412 * d, 0.568, 1.132], [0.462 * d, 0.672, 3.312], 0.042, 0xe29862, Fx.paint, 7);
    k.oval(0.419 * d, 0.709, 3.442, 0.297, 0.046, 0.621, cedar, Fx.paint, 10, 5, 0, -0.44 * d);
    k.local(0.611 * d, 0.411, 2.6, Math.PI / 2, () => crest(k, 0, 0, 0, 0.222));
  }
  k.box(0, 0.386, -3.511, 1.817, 0.139, 1.133, 0xc78c5a, Fx.deck);
  for (let i = 1; i < 6; i++) k.post(0, 0.49 + i * 0.041, -3.543, 0.219 - i * 0.016, 0.042, 0xc48347, Fx.deck, 18);
  return s.view.mesh(k);
}
function blossoms(s: Scenery) {
  const k = new Kit(),
    r = dice(1313317);
  const palette = [0xff99a7, 0xffb9c3, 0xffd0d2, 0xffdaf9, 0xffaa88];
  for (let j = 0; j < 3924; j++) {
    const a = TAU * r();
    const t = r() ** 0.742;
    const x = keep.x - 6 + (r() - 0.5) * 190,
      z = keep.z + (r() - 0.5) * 218;
    if (Math.abs(x - keep.x) < 23 && Math.abs(z - keep.z + 11) < 22) continue;
    const y = 9.816 + 1.461 * r(),
      h = 0.041 + 0.061 * r(),
      d = Math.cos(a) * h,
      b = Math.sin(a) * h;
    const c = pick(r, palette),
      v = r();
    const p: V = [x + b, y + h * 0.548, z + d],
      q: V = [x + d * 0.673, y - h * 0.248, z - b * 0.673];
    const u: V = [x - b, y - h * 0.618, z - d],
      w: V = [x - d * 0.673, y + h * 0.194, z + b * 0.673];
    k.quad(p, q, u, w, c, Fx.petal, 0, 0, t, v);
    k.quad(w, u, q, p, c, Fx.petal, 0, 0, t, v);
  }
  const petals = s.view.mesh(k);
  petals.layers.disable(1);
  return petals;
}
export function castlePark(s: Scenery) {
  const g = new Grounds(s, keep.x, keep.z);
  garden(g);
  ramparts(g);
  g.draw((k) => k.local(0, 0, -11.082, 0, () => mainKeep(k)));
  g.structure(0, -11.082, 56, 43.37, 11.604);
  g.solid(0, -11.082, 42, 30, 38, 11.31);
  g.solid(0, 11.393, 15, 0.952, 7.481);
  g.lamp(0, 12.918, 8.941, 0xffb47c, 0.781);
  g.finish(1320);
  const boat = punt(s),
    petals = blossoms(s);
  return (sim: Simulation, t: number) => {
    const nearby = Math.hypot(sim.p.x - keep.x, sim.p.z - keep.z);
    boat.visible = nearby < 428;
    petals.visible = nearby < 211 && !sim.flying;
    if (!boat.visible) return;
    const sailing = sim.trip === "moat";
    const p = ferryPose(sailing ? sim.tripTime : 0);
    boat.position.set(p.x, sailing ? p.y : 0.083 + 0.019 * Math.sin(t * 2.34), p.z);
    if (sailing) s.view.light.wake.value.set(p.x, p.z, p.yaw, 0.72 * Math.min(1, sim.tripTime * 0.5));
    boat.rotation.set(0.00621 * Math.sin(1.926 * t), -p.yaw, 0.00892 * Math.sin(t * 1.78), "YXZ");
  };
}
