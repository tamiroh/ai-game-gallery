import { Fx, Kit, type V } from "./kit";
import { TAU } from "./map";
import { badge } from "./signs";
import { roseWalk } from "./rose-walk";
import { irisPool } from "./iris-pool";
import { crownArcade } from "./crown-arcade";
import { Grounds } from "./grounds";
import { shaft, floorSlab, profile, type Section } from "./skyscrapers";
import { crownTower, loungeAngle } from "./visits";
import { cream, type Scenery } from "./scenery";
import { pot } from "./architecture";
import type { Simulation } from "./simulation";

const brass = 0xc68e4a,
  light = 0xffbc59,
  onyx = 0x25324b,
  alabaster = 0xe3d6c7;
const { x, z, level } = crownTower;
function spire(k: Kit) {
  const shape = (y: number, w: number, radius: number): Section => ({ y, w, d: w, radius });
  for (const [y, h, width, top, count, n] of [
    [0, 15, 66, 66, 2, 0],
    [15, 26, 63, 59, 3, 1],
    [26, 104, 51, 47, 21, 2],
    [104, 172, 43, 38, 18, 3],
    [172, 212, 35, 33, 11, 4],
    [212, 223, 33, 42, 3, 5],
  ]) {
    const lo = shape(y, width, width * 0.344),
      hi = shape(h, top, top * 0.344);
    shaft(k, lo, hi, 6, count, Fx.window + 18 + (n % 4), 0x47849e, 0x293f55, 4.47, false, light);
    floorSlab(k, { ...hi, y: h - 0.539 }, 0.612, brass, 6, Fx.chrome, 0.474);
    floorSlab(k, { ...hi, y: h - 0.393 }, 0.155, light, 6, Fx.lamp, 0.578);
    const a = profile(lo, 6),
      b = profile(hi, 6);
    for (let j = 0; j < a.length; j++) {
      const thick = j % 7 === 0 || j % 7 === 6 || j % 7 === 3;
      const r = thick ? 0.739 : 0.184;
      k.rod(a[j], b[j], r, thick ? alabaster : brass, Fx.panel, 6, r, false);
      if (thick) {
        const p = (v: V): V => [v[0] * (1 + 1.42 / top), v[1], v[2] * (1 + 1.42 / top)];
        k.rod(p(a[j]), p(b[j]), 0.134, light, Fx.lamp, 5, 0.134, false);
      }
    }
    if (n >= 2) {
      for (let j = 1; j < count; j += 3) {
        const w = width + ((top - width) * j) / count;
        floorSlab(k, shape(y + (j * (h - y)) / count - 0.142, w, w * 0.344), 0.301, 0x485675, 6, Fx.panel, 0.157);
      }
    }
  }
  k.post(0, 222.71, 0, 21.43, 2.468, onyx, Fx.panel, 64, 23.561);
  k.post(0, 224.772, 0, 23.343, 0.189, light, Fx.neon, 64);
  k.post(0, 225.19, 0, 23.35, 1.051, 0x9b6042, Fx.deck, 64);
  k.post(0, level, 0, 13.449, 6.811, 0x474a66, Fx.panel, 48);
  k.post(0, 232.441, 0, 24.031, 0.739, 0xb88a54, Fx.panel, 64, 23.52);
  k.post(0, 232.76, 0, 23.861, 0.19, light, Fx.neon, 64);
  k.post(0, 233.18, 0, 23.52, 5.723, 0x203555, Fx.glass, 64, 16.513);
  k.post(0, 238.9, 0, 16.591, 1.223, brass, Fx.chrome, 48, 15.449);
  k.post(0, 240.117, 0, 15.449, 15.3, 0x49799b, Fx.glass, 32, 9.497);
  k.post(0, 255.411, 0, 9.584, 9.351, 0xcc8237, Fx.chrome, 32, 3.641);
  k.post(0, 264.719, 0, 3.88, 14.861, light, Fx.lamp, 16, 0.754);
  for (let j = 0; j < 16; j++) {
    const at = (i: number, h: number, r: number): V => [Math.sin((TAU * i) / 16) * r, h, Math.cos((TAU * i) / 16) * r];
    const p = at(j, 240, 15.746),
      a = at(j + 0.5, j % 2 ? 260 : 266, 13.986),
      q = at(j + 1, 240, 15.746);
    k.tri(p, q, a, j % 2 ? 0xbe7939 : 0xce9459, Fx.chrome);
    for (const u of [p, q]) {
      k.rod(u, a, 0.358, brass, Fx.chrome, 6, 0.194);
      k.rod(a, at(j + 0.5, 245, 12.98), 0.126, 0xffdd96, Fx.neon, 5);
    }
    k.oval(a[0], a[1], a[2], 1.163, 1.726, 1.163, 0xffcd74, Fx.neon, 8, 5);
    k.rod(at(j, 232.5, 23.583), p, 0.219, light, Fx.lamp, 5);
  }
  k.post(0, 279.19, 0, 0.569, 17.675, cream, Fx.panel, 8, 0.197);
  for (let i = 0; i < 5; i++) k.post(0, 279 + i * 3.521, 0, 0.624 - i * 0.069, 1.698, 0xff665b, Fx.lamp, 8);
  k.oval(0, 296.845, 0, 1.43, 1.71, 1.43, 0xff343d, Fx.neon, 9, 5);
}
function lobby(g: Grounds) {
  g.structure(0, 0, 65.79, 48.32, 26.3);
  g.structure(0, 0, 48.21, 65.79, 27.324);
  g.solid(0, 0, 51.754, 51.754, 222, 26);
  g.solid(0, 0, 8.13, 8.13, 274, 23);
  for (const d of [-1, 1])
    for (const v of [-1, 1]) {
      g.solid(25 * d, 24 * v, 10.47, 11.92, 18);
      g.solid(23 * d, 24 * v, 9.49, 14.295, 18);
      g.solid(25 * d, 21 * v, 14.097, 9.49, 18);
    }
  for (let i = 0; i < 4; i++) {
    const angle = (i * TAU) / 4,
      dx = Math.round(Math.sin(angle)),
      dz = Math.round(Math.cos(angle));
    g.draw((k) =>
      k.local(0, 0, 0, angle, () => {
        k.box(0, 6.761, 33.11, 21.49, 7.952, 0.622, onyx, Fx.panel);
        k.box(0, 5.764, 35.415, 23.48, 0.722, 5.423, onyx, Fx.panel);
        k.box(0, 5.713, 38.149, 23.567, 0.117, 0.083, light, Fx.lamp);
        k.front(0, 2.668, 33.518, 20.984, 5.428, 0x355b77, Fx.glass);
        for (const d of [-1, 1]) {
          k.front(d * 7.53, 2.334, 33.553, 5.4, 4.582, 0xffffff, Fx.shop + 1, 1, 1, 0, 6);
          k.box(d * 2.144, 2.421, 33.662, 3.991, 4.832, 0.211, 0x28435f, Fx.glass);
          k.box(d * 2.144, 2.412, 33.794, 3.91, 0.15, 0.054, brass, Fx.chrome);
          k.box(d * 0.311, 1.21, 33.861, 0.071, 0.931, 0.13, light, Fx.chrome);
          k.box(d * 4.523, 2.644, 33.66, 0.654, 5.288, 0.741, brass, Fx.panel);
          k.box(d * 4.523, 2.644, 34.07, 0.117, 3.581, 0.064, light, Fx.lamp);
        }
        k.box(0, 3.741, 33.842, 5.331, 1.784, 0.317, onyx);
        badge(k, 0, 3.762, 34.015, 5.054, 1.636, "lounge");
        k.box(0, 9.247, 33.515, 14.131, 5.146, 0.72, brass, Fx.chrome);
        badge(k, 0, 9.211, 33.912, 13.813, 4.849, "crown");
        for (const d of [-1, 1]) {
          const x = d * 9.834;
          k.post(x, 0.028, 36.561, 0.529, 4.954, alabaster, Fx.stone, 12, 0.474);
          k.post(x, 4.811, 36.561, 0.572, 0.673, brass, Fx.chrome, 12, 0.711);
          for (let j = 0; j <= 3; j++) {
            const px = d * (7.934 + j * 1.186);
            k.box(px, 8.121, 33.861, 0.449, 2.268 + j * 0.91, 0.512, brass, Fx.chrome);
            k.box(px, 8.121, 34.123, 0.171, 2.042 + j * 0.914, 0.052, light, Fx.neon);
          }
          for (let j = 0; j < 3; j++) k.box(0, 5.364, 34.231 + j * 1.316, 17.486, 0.077, 0.098, 0xffdb8e, Fx.lamp);
        }
      }),
    );
    g.solid(33.321 * dx, 33.321 * dz, dx ? 1 : 21.7, dz ? 1 : 21.7, 12.17);
    g.lamp(36 * dx, 36 * dz, 15.83, 0xffc369, 1.12);
    for (const d of [-1, 1]) {
      g.solid(dx * 36.56 + dz * d * 9.834, dz * 36.56 - dx * d * 9.834, 1.032, 1.032, 5.7);
    }
    g.detail(
      0,
      0,
      173,
      (k) => {
        for (let n = -6; n <= 6; n++) {
          const x = n * 1.674;
          k.box(x, 2.634, 33.66, 0.079, 5.315, 0.157, brass, Fx.chrome);
          if (Math.abs(n) % 3 === 1) k.box(x + 0.213, 1.121, 33.813, 0.056, 0.755, 0.115, cream, Fx.chrome);
        }
        for (const d of [-1, 1]) {
          k.box(0, d === 1 ? 4.311 : 0.211, 33.649, 21.19, 0.218, 0.193, onyx, Fx.panel);
          for (let i = 0; i < 7; i++) k.box(d * 9.834, 0.79 + i * 0.186, 37.098, 0.39, 0.078, 0.07, brass, Fx.chrome);
          pot(k, d * 8.461, 0, 34.194, 1.24, 476, true);
          k.local(d * 6, 2.839, 33.645, 0, () => badge(k, 0, 0, 0, 1.711, 0.862, "summit"));
        }
      },
      angle,
    );
  }
}
function lounge(k: Kit) {
  const n = 48,
    a = TAU / n;
  for (let i = 0; i < n; i++) {
    const w = 2 * 22.798 * Math.tan(a * 0.5);
    k.local(0, 0, 0, i * a, () => {
      for (const y of [0.15, 0.356, 5.492]) {
        k.box(0, y, -22.797, w + 0.035, 0.066, 0.099, brass, Fx.chrome);
      }
      k.box(w * 0.5, 3.125, -22.797, 0.048, 6.25, 0.134, onyx, Fx.panel);
      if (i % 2 === 1) {
        k.box(-w * 0.5, 3.125, -22.701, 0.097, 6.25, 0.096, brass, Fx.chrome);
        k.post(0, 3.04, -19.144, 0.028, 3.188, brass, Fx.chrome, 5);
        k.oval(0, 3.04, -19.144, 0.659, 0.641, 0.654, 0xffc583, Fx.lamp, 12, 8);
        k.post(0, 3.09, -19.144, 0.47, 0.229, 0x20525a, Fx.panel, 12, 0.164);
        k.post(0, 3.081, -19.144, 0.48, 0.036, light, Fx.lamp, 12);
      }
      k.box(0, 2.335, -13.473, 1.471, 4.669, 0.165, 0x31516a, Fx.glass);
      if (i % 4 === 2) badge(k, 0, 2.113, -13.584, 1.35, 0.648, "lounge");
    });
  }
  for (let j = 0; j < 24; j++)
    k.local(0, 0, 0, (j * TAU) / 24, () => {
      k.post(0, -0.121, -20.38, 0.335, 0.239, onyx, Fx.chrome, 14, 0.26);
      k.post(0, 0.071, -20.38, 0.078, 0.689, brass, Fx.chrome, 9, 0.057);
      k.post(0, 0.702, -20.38, 0.741, 0.092, 0xd59c58, Fx.chrome, 32);
      k.post(0, 0.791, -20.38, 0.729, 0.027, 0xf0e2ce, Fx.stone, 32);
      for (const side of [-1, 1])
        k.local(1.22 * side, 0, -19.824, 1.225 * side, () => {
          k.post(0, 0, 0, 0.259, 0.049, brass, Fx.chrome, 10);
          k.post(0, 0.023, 0, 0.071, 0.49, onyx, Fx.panel, 8);
          k.oval(0, 0.543, 0, 0.821, 0.223, 0.769, 0xc34743, Fx.paint, 10, 6, 0, 0, 0, 0.471);
          k.oval(0, 0.811, 0.342, 0.786, 0.692, 0.164, 0x9c3843, Fx.paint, 10, 6, 0.138, 0, 0, 0.671);
          k.oval(0, 0.844, 0.297, 0.73, 0.56, 0.135, 0xeb6655, Fx.paint, 10, 6, 0.138, 0, 0, 0.687);
        });
      if (j > 0) {
        k.post(0, 0.817, -20.52, 0.073, 0.189, 0x118384, Fx.glass, 9, 0.045);
        for (const d of [-1, 1]) k.oval(0.052 * d, 1.06, -20.538, 0.154, 0.132, 0.114, 0xff6f5c, Fx.paint, 7, 4);
      }
    });
  k.local(-0.238, 0.819, -20.44, 0, () => {
    k.post(0, 0.001, 0, 0.151, 0.021, 0xffefca, Fx.stone, 28, 0.171);
    k.post(0, 0.022, 0, 0.117, 0.015, 0x88c2c9, Fx.glass, 23, 0.064);
    k.post(0, 0.031, 0, 0.036, 0.092, 0x4685a3, Fx.glass, 17, 0.045);
    k.post(0, 0.098, 0, 0.041, 0.105, 0x14889a, Fx.glass, 20, 0.117);
    k.post(0, 0.196, 0, 0.116, 0.241, 0x22c98d, Fx.glass, 24, 0.141);
    k.post(0, 0.428, 0, 0.143, 0.037, 0xb4fbbf, Fx.chrome, 24, 0.149);
    k.post(0, 0.459, 0, 0.137, 0.012, 0x7bef89, Fx.paint, 24);
    for (let i = 0; i < 24; i++) {
      const a = (TAU * i) / 24,
        h = 0.008 + (i % 6) * 0.041,
        r = 0.119 + h * 0.096;
      k.oval(r * Math.sin(a), 0.211 + h, r * Math.cos(a), 0.011, 0.011, 0.011, 0xf5ffbc, Fx.lamp, 6, 4);
    }
    k.oval(-0.013, 0.507, -0.021, 0.221, 0.217, 0.221, 0xffe398, Fx.paint, 16, 10);
    k.oval(0.028, 0.613, 0.02, 0.071, 0.067, 0.073, 0xeb302b, Fx.lacquer, 10, 7);
    k.rod([0.028, 0.633, 0.023], [0.091, 0.711, 0.015], 0.0046, 0x607829, Fx.paint, 5);
    k.rod([-0.093, 0.439, 0.031], [-0.148, 0.711, 0.019], 0.012, 0xf5475c);
    k.rod([-0.148, 0.711, 0.019], [-0.236, 0.798, 0.037], 0.012, 0xf5475c);
    for (let i = 1; i <= 6; i++)
      k.rod(
        [-0.093 - i * 0.008, 0.439 + i * 0.04, 0.026],
        [-0.096 - i * 0.008, 0.454 + i * 0.04, 0.026],
        0.0128,
        cream,
      );
  });
  k.local(0.223, 0.819, -20.313, 0.288, () => {
    k.post(0, 0.003, 0, 0.194, 0.024, 0xc99d64, Fx.chrome, 26, 0.213);
    k.post(0, 0.022, 0, 0.206, 0.011, cream, Fx.stone, 26);
    for (const [i, c] of [0xde8c51, 0xfaf2df, 0xff6965, 0xfff8dc, 0xefb36b, 0xfff6dc].entries()) {
      k.oval(0, 0.05 + i * 0.032, 0, 0.229, 0.036, 0.153, c, Fx.paint, 16, 6, 0, 0, 0, 0.233);
    }
    for (const dx of [-0.057, 0.032]) {
      k.oval(dx, 0.254, 0.008, 0.078, 0.103, 0.082, 0xec3b2b, Fx.lacquer, 9, 6, -0.06, 0.11, 0.1);
      for (let i = 0; i < 5; i++) {
        const t = (TAU * i) / 5;
        k.oval(
          dx + 0.014 * Math.sin(t),
          0.301,
          0.011 + 0.014 * Math.cos(t),
          0.018,
          0.009,
          0.047,
          0x799f35,
          Fx.paint,
          7,
          4,
          0.127,
          t,
        );
      }
      k.post(dx, 0.3, 0.01, 0.004, 0.018, 0x739440, Fx.paint, 6, 0.002);
      for (let j = 0; j < 7; j++)
        k.oval(dx + Math.sin(j * 4.724) * 0.027, 0.22 + j * 0.009, 0.043, 0.005, 0.006, 0.005, cream, Fx.paint, 5, 3);
    }
    k.box(0.211, 0.019, 0.103, 0.122, 0.024, 0.243, 0x9db4b2);
    k.box(0.22, 0.042, 0.096, 0.018, 0.011, 0.202, alabaster, Fx.chrome);
    for (let n = -1; n <= 1; n++) k.box(0.22 + n * 0.014, 0.044, -0.023, 0.006, 0.008, 0.063, cream, Fx.chrome);
  });
}
function arcade(g: Grounds) {
  const k = g.s.kit;
  const windows: ((t: number) => void)[] = [];
  for (const d of [-1, 1]) {
    const x = 78 * d,
      turn = -Math.PI * 0.5 * d;
    for (const z of [-42, 48]) {
      const update = crownArcade(g.s, g.x + x, g.z + z, d, z < 0);
      if (update) windows.push(update);
      k.local(g.x + x, 0, g.z + z, turn, () => {
        for (let j = 0; j < 4; j++) {
          const side = j % 2 === 0;
          const w = side ? 70.881 : 28.692,
            a = side ? 14.31 : 35.44;
          k.local(0, 0, 0, (j * Math.PI) / 2, () => {
            k.front(0, 13.248, a, w, 16.888, 0x85615a, Fx.window + 23, Math.round(w / 4.655), 4);
            for (let q = 0; q <= Math.round(w / 8.761); q++) {
              const u = (q / Math.round(w / 8.761) - 0.5) * w;
              k.box(u, 12.834, a + 0.31, 0.743, 16.219, 0.779, alabaster, Fx.stone);
              k.box(u, 13.245, a + 0.72, 0.148, 15.117, 0.085, light, Fx.lamp);
            }
          });
        }
        for (const h of [4.96, 20.671, 22.061]) {
          k.box(0, h, 0, 72.934, 1.292, 30.669, alabaster, Fx.stone);
          k.box(0, h + 0.21, 0, 73.173, 0.231, 30.844, brass, Fx.chrome);
        }
        k.box(0, 23.819, 0, 67.947, 3.232, 26.921, onyx, Fx.roof);
        k.box(0, 25.562, 0, 66.537, 0.26, 25.331, 0x354359, Fx.panel);
        for (let j = -2; j <= 2; j++) k.box(j * 12.656, 25.939, 0, 8.794, 1.238, 15.134, 0x396e82, Fx.glass);
      });
    }
    for (let i = 0; i < 10; i++) {
      g.tree(97 * d, -79 + i * 18.473, 8.26, i % 3);
      g.tree(52 * d, -75 + i * 17.801, 10.332 + (i % 3), i % 2 === 0 ? 6 : 0);
      if (i !== 4 && i !== 5) {
        g.seat(53.72 * d, -75 + i * 17.8, Math.PI * 0.5 * d);
        g.planter(52 * d, -75 + i * 17.8, 2.4, 9.46, 0xbcb49c, true);
      }
    }
    for (let i = 0; i < 4; i++) g.post(d * 59, -74 + i * 50.478);
  }
  return windows;
}
function plaza(g: Grounds) {
  g.draw((k) => {
    k.flat(0, 0.002, 20, 203, 232, 0xc7b49c, Fx.tile);
    k.flat(0, 0.013, 90, 24.377, 94, 0x869098, Fx.stone);
    for (const d of [-1, 1]) {
      for (let j = 0; j < 3; j++) {
        const sign = (j + 1) * 0.461;
        k.flat(d * (12.21 + sign), 0.023, 90, 0.291, 94, brass, Fx.chrome);
        k.flat(d * (12.21 + sign), 0.012, -63, 0.301, 52, brass, Fx.chrome);
      }
      for (let j = 0; j < 12; j++) k.flat(d * 6.266, 0.026, 48 + 7.84 * j, 11.293, 0.162, light, Fx.lamp);
      const x = 28.473 * d;
      for (const e of [-1, 1]) {
        k.box(x + 10.714 * e, 0.112, 89, 0.432, 0.246, 68.62, 0x696975, Fx.stone);
        k.box(x, 0.112, 89 + 34.12 * e, 21.692, 0.241, 0.483, 0x696975, Fx.stone);
      }
      k.flat(x, 0.031, 89, 21.16, 67.971, 0x2fabb9, Fx.pool);
      k.post(x, 0.01, 89, 3.675, 1.442, onyx, Fx.panel, 26, 2.572);
      k.post(x, 1.411, 89, 2.927, 0.541, brass, Fx.chrome, 26, 3.327);
      for (let j = 0; j < 3; j++) {
        const r = 4.289 - j * 0.08;
        k.local(x, 6.547, 89, (j * Math.PI) / 3, () => {
          k.ring(0, 0, 0, r, 0.173, light, Fx.chrome, 32);
          k.ring(0, 0, 0, r + 0.14, 0.042, light, Fx.lamp, 32);
        });
      }
      k.oval(x, 6.541, 89, 4.821, 4.839, 4.821, 0xfca64d, Fx.chrome, 24, 14);
      for (let j = 0; j < 8; j++)
        for (const e of [-1, 1]) {
          const p = x + 7.962 * e,
            q = 60.538 + j * 8.144;
          k.post(p, 0.027, q, 0.532, 0.466, cream, Fx.lamp, 10, 0.353);
          k.post(p, 0.485, q, 0.219, 1.661 + 1.29 * Math.sin(j * 0.448), 0x50bcde, Fx.cascade, 9, 0.119);
        }
      g.solid(x, 89, 21.526, 68.419, 0.936);
      g.solid(x, 89, 8.349, 8.349, 10);
      g.lamp(x, 89, 20.26, 0x4cdfff, 1.12);
    }
    k.flat(0, 0.005, -63, 91.751, 38.721, 0x85a63e, Fx.grass);
    k.flat(0, 0.011, -63, 19.29, 66.211, 0xc8c0a8, Fx.stone);
    k.flat(0, 0.02, -61, 95.749, 5.624, 0xd5b486, Fx.stone);
  });
  for (const d of [-1, 1]) {
    g.board(d * 13.457, 129, "crown", 0, 5.768, onyx, 2.652);
    g.board(d * 31.817, 41, "lounge", 0, 5.212, onyx);
    g.post(d * 14.52, 48, onyx);
    for (let j = 0; j < 6; j++) {
      const z = 56 + j * 13.532;
      g.post(15.71 * d, z, onyx);
      g.seat(42.403 * d, z, (-d * Math.PI) / 2);
      g.tree(44.842 * d, z, 8.734, 4);
      g.planter(44.842 * d, z, 2.331, 8.61, onyx, true);
      g.tree((14.187 + (j % 3) * 12) * d, j < 3 ? -73 : -51, 10.728, j % 3);
    }
    for (let j = 0; j < 3; j++) g.seat(d * (14 + 12 * j), -64.97);
    for (const [x, z, angle] of [
      [9, 57, 0.321],
      [10, 58, 3.463],
      [6, 44, 2.3],
      [41, 31, 4.21],
      [36, 49, 0.742],
      [37, 49, -0.328],
      [58, 83, 3.512],
      [8, 113, 0.551],
    ])
      g.guest(x * d, z, angle * d);
  }
}
export function crownCenter(s: Scenery) {
  const g = new Grounds(s, x, z);
  g.draw((k) => spire(k));
  lobby(g);
  s.flush(1724);
  plaza(g);
  const windows = arcade(g);
  g.finish();
  const pool = irisPool(s);
  const garden = roseWalk(s);
  const k = new Kit();
  lounge(k);
  const seats = s.view.mesh(k);
  seats.position.set(x, level, z);
  return (sim: Simulation, t: number) => {
    pool(t);
    garden(t);
    for (const update of windows) update(t);
    seats.visible = sim.trip === "lounge" || (sim.flying && Math.hypot(sim.p.x - x, sim.p.z - z) < 338);
    seats.rotation.y = -loungeAngle(sim.trip === "lounge" ? sim.tripTime : sim.seconds);
  };
}
