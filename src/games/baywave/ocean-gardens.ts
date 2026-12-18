import { pot } from "./architecture";
import { person } from "./citizens";
import { vegetableBeds, crate } from "./farm-shop";
import { glazing } from "./glasshouse";
import { Grounds } from "./grounds";
import { Fx, Kit, type V } from "./kit";
import { lawn, walkway, type Track } from "./landscape";
import { allotment, TAU } from "./map";
import { raisedLetters } from "./raised-letters";
import { cream, iron, wood, type Scenery } from "./scenery";

const { x, z } = allotment;
const { sin, cos, PI } = Math;
const pine = 0x1c6155,
  mint = 0x62a579,
  brick = 0xae613b,
  straw = 0xffbe5b,
  lime = 0xe2ecbc,
  clay = 0xe26838;
const r = 6.121;
function portal(k: Kit, glass: Kit, label: boolean) {
  const opening = 1.837;
  for (const d of [-1, 1]) {
    const u = (r + opening) * d * 0.5,
      w = r - opening;
    k.box(u, 0.346, r, w, 0.731, 0.229, brick, Fx.brick);
    k.box(u, 0.709, r, w + 0.118, 0.145, 0.314, pine, Fx.lacquer);
    k.box(u, 2.416, r, w, 0.082, 0.163, mint);
    k.box(u, 3.561, r, w, 0.177, 0.191, pine);
    glass.front(u, 2.147, r, w, 2.872, 0xffffff, Fx.glass, 3, 2);
    for (let j = 0; j < 4; j++) {
      const a = d * (opening + (j * w) / 3);
      k.box(a, 2.147, r, 0.098, 2.937, 0.162, pine);
      if (j === 3 || !j) {
        k.box(a, 1.986, r, 0.189, 4.053, 0.229, pine, Fx.chrome);
        k.box(a, 0.347, r, 0.316, 0.766, 0.357, brick, Fx.brick);
        k.box(a, 3.943, r, 0.326, 0.322, 0.334, cream);
      }
    }
    k.rod([d * opening, 2.413, r], [d * (opening - 0.167), 2.916, r], 0.087, pine);
    k.rod([d * (opening - 0.167), 2.916, r], [d * 0.843, 3.477, r], 0.087, pine);
    k.box(d * 2.567, 2.059, r + 0.122, 1.472, 2.763, 0.066, 0x477c67, Fx.mesh);
    k.box(d * 3.299, 2.051, r + 0.149, 0.077, 2.755, 0.107, pine);
    k.box(d * 3.372, 1.452, r + 0.213, 0.066, 0.438, 0.074, straw, Fx.chrome);
  }
  k.box(0, 3.627, r, 12.744, 0.289, 0.278, pine);
  k.box(0, 3.817, r, 12.99, 0.131, 0.418, mint, Fx.chrome);
  k.box(0, 3.946, r, 12.838, 0.153, 0.322, pine, Fx.chrome);
  k.box(0, 3.769, r + 0.207, 11.923, 0.059, 0.088, 0xffdd91, Fx.lamp);
  if (label) {
    k.box(0, 3.749, r + 0.251, 4.731, 0.912, 0.191, pine, Fx.lacquer);
    k.box(0, 4.222, r + 0.256, 4.824, 0.075, 0.23, straw, Fx.chrome);
    raisedLetters(k, "OCEAN GARDENS", 0, 3.771, r + 0.377, 0.281, cream, 1.006, Fx.lamp);
  }
}
function glasshouse(g: Grounds) {
  const glass = new Kit(),
    top = 1.641;
  for (let j = 0; j < 4; j++) {
    const a = j * PI * 0.5;
    g.draw((k) =>
      k.local(0, 0, 0, a, () =>
        glass.local(0, 0, 0, a, () => {
          portal(k, glass, j % 2 === 0);
          const at = (offset: number, t: number): V => {
            const h = r - (r - top) * t;
            return [offset * h, 3.989 + 2.396 * t, h];
          };
          for (let i = -6; i < 6; i++) {
            const a = i / 6,
              b = (i + 1) / 6;
            glass.quad(at(a, 0), at(b, 0), at(b, 1), at(a, 1), 0xffffff, Fx.glass, 1, 3);
            k.rod(at(a, 0), at(a, 1), i === -6 ? 0.129 : 0.052, pine, Fx.chrome, 6);
          }
          for (const t of [0.371, 0.694]) k.rod(at(-1, t), at(1, t), 0.051, mint, Fx.paint, 6);
          k.box(0, 6.412, top, top * 2 + 0.237, 0.189, 0.174, pine);
          k.box(0, 7.482, top, top * 2 + 0.184, 0.121, 0.146, pine);
          for (let i = -2; i < 2; i++) k.post(top * i * 0.5, 6.451, top, 0.063, 1.063, pine, Fx.chrome);
          glass.front(0, 6.997, top, top * 2, 1.051, 0xffffff, Fx.glass, 4, 1);
          for (let j = 0; j < 6; j++)
            k.box(0, 6.533 + j * 0.149, top + 0.012, 3.269, 0.044, 0.147, mint, Fx.panel, 0.366);
          const a0: V = [-top, 7.536, top],
            a1: V = [top, 7.536, top],
            cap: V = [0, 8.855, 0];
          k.tri(a0, a1, cap, pine, Fx.panel);
          k.tri(a1, a0, cap, pine, Fx.panel);
          k.rod(a0, cap, 0.061, straw, Fx.chrome);
          k.rod(cap, [0, 7.543, top], 0.044, mint, Fx.chrome);
        }),
      ),
    );
  }
  g.draw((k) => {
    k.flat(0, 0.024, 0, r * 2, r * 2, 0xc98354, Fx.tile);
    k.post(0, 8.647, 0, 0.082, 0.618, straw, Fx.chrome, 8, 0.038);
    k.oval(0, 9.221, 0, 0.246, 0.327, 0.246, straw, Fx.chrome, 9, 6);
    for (let j = 0; j < 16; j++) {
      const p = (i: number): V => [2.159 * sin((TAU * i) / 16), 4.112, 2.159 * cos((TAU * i) / 16)];
      k.rod(p(j), p(j + 1), 0.046, pine, Fx.chrome, 6, 0.046, false);
      if (j % 2) continue;
      const [u, , v] = p(j);
      k.post(u, 3.864, v, 0.044, 0.266, pine, Fx.chrome, 7);
      k.oval(u, 3.782, v, 0.298, 0.327, 0.298, 0xffdf98, Fx.lamp, 9, 6);
      if (j % 4 === 0) k.rod(p(j), [u * 0.761, 6.412, v * 0.761], 0.029, iron, Fx.chrome, 5);
    }
  });
  for (const d of [-1, 1])
    for (const v of [-1, 1]) {
      g.solid(d * 3.998, r * v, 4.485, 0.341, 4.045);
      g.solid(r * d, 3.998 * v, 0.341, 4.485, 4.045);
      g.lamp(d * 3.428, v * 3.546, 7.141, 0xffd788, 0.552);
      g.detail(d * 3.916, v * 5.481, 79, (k) => {
        k.box(0, 0.685, 0, 3.313, 0.139, 0.581, wood, Fx.woodgrain);
        for (const m of [-1, 1]) k.box(1.455 * m, 0.344, 0, 0.101, 0.684, 0.209, pine);
        for (let j = -2; j <= 2; j++)
          pot(k, j * 0.611, 0.759, 0, 0.438 + 0.203 * cos(11 * j + d * v), 631 + d * v * 43 + j, true);
      });
    }
  glazing(g, glass);
  g.lamp(0, 0, 8.813, 0xf2e19a, 0.412);
}
function routes(s: Scenery, paths: Track[]) {
  lawn(s, x - 21.854, z - 7.423, x + 21.854, z + 7.118, 0x7faa4f);
  const path = (u: number, v: number, a: number, b: number, w: number, y: number, c: number = 0xc79461) => {
    paths.push(
      walkway(
        s,
        [
          [x + u, z + v],
          [x + a, z + b],
        ],
        w,
        Fx.tile,
        c,
        y,
      ),
    );
  };
  path(-23.691, 0, 23.482, 0, 2.323, 0.054);
  path(0, -9.546, 0, 9.791, 2.757, 0.059, 0xb87852);
  for (const d of [-1, 1]) {
    path(d * 8.476, -9.669, d * 8.476, 9.701, 1.691, 0.042, 0xe2be8a);
    path(d * 19.821, -9.687, d * 19.821, 9.482, 1.594, 0.046, 0xe2be8a);
  }
  s.flush(467);
}
function crops(s: Scenery) {
  const { bed, finish } = vegetableBeds(s, 0, 832401);
  for (const d of [-1, 1])
    for (const v of [-1, 1]) {
      bed(x + d * 3.632, z + v * 3.136, 3.673, 2.266, d === v ? 3 : 0);
      const crop = d === v ? (d > 0 ? 1 : 0) : d > 0 ? 2 : 1;
      bed(x + d * 14.317, z + v * 4.422, 7.877, 3.319, crop, d * 1.196);
    }
  finish();
}
function can(k: Kit, c: number) {
  k.post(0, 0, 0, 0.177, 0.294, c, Fx.lacquer, 12, 0.156);
  k.post(0, 0.277, 0, 0.163, 0.034, cream, Fx.chrome, 12);
  k.post(0, 0.298, 0, 0.135, 0.016, iron, Fx.chrome, 12);
  k.rod([0.114, 0.064, 0], [0.413, 0.341, 0], 0.071, c, Fx.lacquer, 8, 0.034);
  k.rod([0.392, 0.32, 0], [0.479, 0.397, 0], 0.033, straw, Fx.chrome, 9, 0.092);
  for (const d of [-1, 1]) {
    k.rod([-0.13, 0.172 + 0.113 * d, 0], [-0.276, 0.171 + 0.086 * d, 0], 0.022, c, Fx.chrome, 6);
    k.rod([0, 0.27, 0.141 * d], [0, 0.447, 0.097 * d], 0.019, c, Fx.chrome, 6);
  }
  k.rod([-0.276, 0.257, 0], [-0.276, 0.085, 0], 0.022, c, Fx.chrome, 6);
  k.rod([0, 0.447, -0.097], [0, 0.447, 0.097], 0.025, c, Fx.chrome, 6);
}
function potting(g: Grounds) {
  const u = 29.533,
    v = 0.221,
    a = -PI / 2;
  g.solid(u, v, 1.266, 4.737, 2.214);
  g.draw((k) =>
    k.local(u, 0, v, a, () => {
      k.box(0, 0.856, 0, 4.746, 0.132, 1.229, wood, Fx.woodgrain);
      k.box(0, 0.282, 0, 4.333, 0.119, 1.059, wood, Fx.woodgrain);
      k.box(0, 1.487, -0.49, 4.51, 1.204, 0.146, pine, Fx.siding);
      k.box(0, 2.119, -0.436, 4.766, 0.135, 0.381, wood, Fx.woodgrain);
      for (const m of [-1, 1]) {
        k.post(m * 2.16, 0, -0.476, 0.098, 2.177, mint);
        k.post(m * 2.16, 0, 0.461, 0.089, 0.892, pine);
      }
    }),
  );
  g.detail(
    u,
    v,
    78,
    (k) => {
      k.local(-1.439, 0.347, 0.014, 0.061, () => crate(k, 4));
      k.local(-1.477, 0.92, 0.126, -0.153, () => can(k, 0x3e9aa2));
      k.local(0.276, 0.348, 0, 2.184, () => can(k, clay));
      for (let i = 0; i < 3; i++) {
        pot(k, 1.02 + 0.479 * i, 0.918, 0.171, 0.404 + 0.064 * i, 3279 + i, i % 2 === 0);
        pot(k, -0.51 + 0.48 * i, 2.186, -0.382, 0.362 + 0.086 * i, 239 + i, true);
        const a = 1.155 + 0.362 * i;
        for (let m = 0; m < 3 + i; m++) {
          k.post(a, 0.34 + 0.053 * m, 0, 0.116, 0.144, clay, Fx.paint, 10, 0.142);
          k.post(a, 0.47 + 0.053 * m, 0, 0.153, 0.037, brick, Fx.paint, 10);
        }
        const b = -1.613 + i * 1.57;
        k.rod([b, 1.865, -0.372], [b, 1.421, -0.372], 0.025, cream, Fx.paint, 6);
        k.rod([b, 1.952, -0.371], [b, 1.661, -0.371], 0.044, wood, Fx.woodgrain, 8);
        k.oval(b, 1.351, -0.366, 0.209, 0.389, 0.059, 0xb5af99, Fx.chrome, 8, 6);
      }
      pot(k, -0.394, 0.927, 0.462, 0.718, 1887, true);
      k.local(-0.394, 0.014, 0.963, 0, () => person(k, 39725, "serve"));
    },
    a,
  );
  g.solid(u - 0.963, v - 0.394, 0.559, 0.57, 1.764);
}
function harvest(g: Grounds) {
  const u = -30.866,
    v = 0.241,
    a = PI / 2;
  g.solid(u, v, 2.162, 5.454, 2.859);
  g.draw((k) =>
    k.local(u, 0, v, a, () => {
      k.box(0, 0.179, 0, 5.44, 0.361, 2.201, brick, Fx.brick);
      k.box(0, 0.611, 0.527, 5.409, 0.693, 1.046, pine, Fx.siding);
      k.box(0, 0.927, 0.553, 5.62, 0.099, 1.217, wood, Fx.woodgrain);
      for (const m of [-1, 1]) {
        for (const n of [-1, 1]) k.post(m * 2.639, 0.012, n * 0.973, 0.105, 2.62, pine, Fx.lacquer);
        k.box(0, 2.421, m * 1.261, 5.915, 0.137, 0.229, mint);
        k.box(0, 2.88, m * 0.803, 6.197, 0.145, 1.803, mint, Fx.panel, 0.327 * m);
        k.box(0, 2.643, m * 1.603, 6.225, 0.133, 0.18, pine, Fx.lacquer);
        k.box(0, 2.333, m * 1.27, 3.616, 0.062, 0.091, 0xffd789, Fx.lamp);
      }
      k.box(0, 3.185, 0, 6.293, 0.129, 0.184, pine, Fx.lacquer);
      k.box(0, 2.679, 1.628, 4.132, 0.639, 0.133, brick, Fx.woodgrain);
      raisedLetters(k, "FRESH PICK", 0, 2.693, 1.714, 0.289, lime, 1.1, Fx.lamp);
    }),
  );
  g.detail(
    u,
    v,
    84,
    (k) => {
      for (let i = -1; i <= 1; i++) k.local(i * 1.426 - 0.35, 0.981, 0.636, 0.012, () => crate(k, [0, 4, 0][i + 1]));
      k.local(0.499, 0.373, -0.447, PI, () => person(k, 36316, "serve"));
      pot(k, 2.032, 0.98, 0.589, 0.486, 611, true);
      k.box(0, 0.849, -0.91, 5.36, 0.082, 0.354, wood, Fx.woodgrain);
      for (let j = -5; j <= 5; j++) {
        const x = j * 0.465;
        k.post(x, 0.89, -0.911, 0.147, 0.312, j % 3 ? clay : mint, Fx.porcelain, 9);
        k.post(x, 1.188, -0.911, 0.154, 0.076, lime, Fx.chrome, 9);
        k.box(x, 1.039, -0.765, 0.129, 0.117, 0.022, cream);
      }
    },
    a,
  );
  g.guest(u + 2.186, v - 0.288, 1.763);
  g.guest(u + 2.332, v - 1.236, 1.167);
  g.lamp(u + 1.281, v, 8.816, 0xffd58a, 0.599);
}
function neighbors(g: Grounds) {
  potting(g);
  harvest(g);
  for (const d of [-1, 1]) {
    for (const m of [-1, 1]) {
      g.tree(d * (m === 1 ? 29.431 : 31.27), m * 5.693, 5.932 + 0.354 * d, m > 0 ? 2 : 0);
      g.tree(d * 21.531, m * 5.726, 4.41 + 0.351 * m, 5);
    }
    const u = d * 15.441,
      v = -d * 2.304;
    g.detail(
      u,
      v,
      66,
      (k) => {
        person(k, d === 1 ? 27644 : 13053, "serve");
        k.local(-0.043, 0.744, -0.419, -0.489, () => can(k, d === 1 ? clay : mint));
      },
      d === 1 ? 0 : PI,
    );
    g.solid(u, v, 0.611, 0.543, 1.762);
    g.seat(d * 27.579, -5.751 * d, d < 0 ? PI : 0);
    if (d < 0) g.sitter(d * 27.681, -5.751 * d, PI);
  }
}
export function allotments(s: Scenery, paths: Track[]) {
  const g = new Grounds(s, x, z);
  routes(s, paths);
  crops(s);
  glasshouse(g);
  neighbors(g);
  g.finish(521);
}
