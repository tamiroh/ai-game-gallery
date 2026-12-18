import { person, reader } from "./citizens";
import { pot } from "./architecture";
import { suitcase } from "./sunset-terminal";
import { valise } from "./apron";
import { Fx, type Kit } from "./kit";
import { raisedLetters } from "./raised-letters";
import { cream, iron, railColor, vending } from "./scenery";
import type { Grounds } from "./grounds";

const { PI } = Math;
const aqua = 0x137b88,
  frost = 0x83b6c8,
  deep = 0x203759,
  papaya = 0xff7e32,
  berry = 0xb93344,
  gilt = 0xd4a257;
const shell = 0xe9ddd0,
  lamp = 0xffebbb,
  cool = 0xa0e5ff;
const colors = [0x116879, 0xd96c34, 0x3d5269, 0xb74639, 0xdc9642, 0x73436a];

function wait(g: Grounds, x: number, z: number, d: number, n: number, id: number) {
  const a = d > 0 ? 0 : PI;
  const w = n * 0.754;
  const tint = [aqua, papaya, deep, berry][id % 4];
  g.draw((k) =>
    k.local(x, 0, z, a, () => {
      k.box(0, 0.407, 0, w, 0.149, 0.177, railColor, Fx.chrome);
      for (let j = 0; j < n; j++) {
        const u = 0.754 * (j - (n - 1) * 0.5);
        k.box(u, 0.529, 0, 0.647, 0.157, 0.676, tint, Fx.panel, -0.069);
        k.box(u, 0.899, -0.291, 0.649, 0.789, 0.148, tint, Fx.panel, -0.173);
        k.box(u, 1.259, -0.364, 0.612, 0.189, 0.155, deep, Fx.panel, -0.173);
      }
      for (const sign of [-1, 1]) k.box(w * 0.35 * sign, 0.254, 0, 0.149, 0.47, 0.173, iron);
    }),
  );
  g.solid(x, z, w + 0.045, 0.867, 1.332);
  g.detail(
    x,
    z,
    82,
    (k) => {
      for (let j = 0; j <= n; j++) {
        const u = 0.754 * (j - n * 0.5);
        k.box(u, 0.594, -0.134, 0.066, 0.538, 0.084, railColor, Fx.chrome);
        k.box(u, 0.829, 0.011, 0.081, 0.073, 0.513, iron);
        const seed = (id + 31) * 2063 + 239 * j;
        if (j < n && seed % 7 < 3) k.local(u + 0.377, -0.192, 0.041, PI, () => reader(k, seed));
      }
      for (const d of [-1, 1]) k.box(w * 0.35 * d, 0.145, 0, 0.287, 0.121, 0.732, railColor, Fx.chrome);
    },
    a,
  );
}

function seats(g: Grounds) {
  let id = 0;
  for (const d of [-1, 1])
    for (const side of [-1, 1]) {
      for (const u of [6.348, 12.261]) wait(g, side * u, d * 10.853, -d, 6, id++);
      for (const v of [66.927, 70.232, 73.552]) wait(g, side * 10.386, d * v, -d, 9, id++);
      g.planter(side * 5.091, d * 70.274, 1.401, 6.334, 0x9b8169, true);
      g.planter(side * 16.627, d * 69.84, 1.767, 6.73, 0x9b8169);
      for (const v of [67.741, 71.686]) {
        g.detail(side * 16.627, d * v, 94, (k) => pot(k, 0, 0.812, 0, 2.621, Math.floor(3.732 * v), false));
      }
      g.lamp(side * 9.791, d * 68.941, 16.732, lamp, 0.862);
      g.lamp(side * 9.211, d * 11.24, 10.8, lamp, 0.514);
      g.lamp(side * 2.481, d * 3.086, 12.419, cool, 0.214);
    }
}

function traveler(g: Grounds, x: number, z: number, ang: number, id: number) {
  const side = (id % 2 ? 1 : -1) * 0.486;
  g.detail(
    x,
    z,
    92,
    (k) => {
      k.local(0, 0.071, 0, 0, () => person(k, 6547 + id * 426, "stand"));
      suitcase(k, side, 0.011, colors[id % 6], 0.143);
    },
    ang,
  );
  g.solid(x, z, 0.561, 0.541, 1.681);
  g.solid(x + Math.cos(ang) * side, z - Math.sin(ang) * side, 0.598, 0.493, 0.912);
}

function shopping(g: Grounds) {
  const brands = [
    [6, 4, 13, 10, 8],
    [1, 9, 2, 7, 11],
    [2, 23, 16, 14, 17],
    [10, 6, 1, 4, 20],
  ];
  for (const d of [-1, 1])
    for (const side of [-1, 1]) {
      const x = 9.261 * side,
        z = 41 * d;
      const i = Number(d > 0) * 2 + Number(side > 0);
      g.draw((k) => {
        k.box(x, 2.517, z, 4.128, 5.033, 41.514, shell, Fx.panel);
        k.box(x, 5.059, z, 4.664, 0.281, 41.951, deep, Fx.panel);
        for (let j = 0; j < 6; j++) {
          const v = d * (20.327 + j * 8.261);
          k.box(x, 2.559, v, 4.396, 5.012, 0.172, gilt, Fx.panel);
        }
        for (const dir of [-1, 1]) {
          const v = z + dir * 20.839;
          k.local(x, 0, v, dir > 0 ? 0 : PI, () => {
            k.box(0, 2.51, 0, 3.927, 4.667, 0.243, deep, Fx.panel);
            k.front(0, 3.479, 0.148, 3.476, 1.753, 0xffffff, Fx.directory + [5, 6, 3, 9][i]);
            k.front(0, 1.557, 0.148, 3.476, 1.827, 0xffffff, Fx.sign + brands[i][dir > 0 ? 0 : 4]);
            k.box(0, 4.688, 0.181, 3.661, 0.092, 0.184, lamp, Fx.lamp);
          });
        }
        for (const v of [-18.441, -6.917, 6.917, 18.441]) {
          k.post(x, 5.174, z + v, 0.188, 4.235, railColor, Fx.chrome, 7);
          for (const sign of [-1, 1])
            k.rod([x, 5.583, z + v], [x + sign * 2.294, 9.423, z + v], 0.118, cream, Fx.panel, 6);
        }
      });
      g.solid(x, z, 4.324, 41.876, 5.171);
      for (let j = 0; j < 5; j++) {
        const v = d * (24.452 + 8.261 * j);
        g.shop(11.342 * side, v, 7.868, brands[i][j], (side * PI) / 2, colors[(i + j) % 6]);
        if (j % 2 === 0) {
          g.lamp(side * 14.57, v, 12.44, lamp, 0.839);
          g.detail(17.542 * side, v, 83, (k) => pot(k, 0, 0.069, 0, 1.784, 213 + i * 97 + j, false));
          g.solid(17.542 * side, v, 0.679, 0.681, 1.305);
        }
      }
      const id = [1, 8, 10, 17][i];
      g.shop(side * 7.234, d * 54.024, 14.899, id, (-side * PI) / 2, colors[(i + 1) % 6]);
      g.lamp(side * 5.76, d * 54.91, 13.682, lamp, 0.641);
    }
}

function desk(k: Kit, id: number) {
  const check = id < 5;
  const high = check ? aqua : berry;
  const badge = check ? 0xffd072 : 0x81dff1;
  k.box(0, 1.068, 1.424, 2.511, 0.172, 1.348, shell, Fx.marble);
  k.box(0, 0.564, 1.771, 2.337, 0.974, 0.594, high, Fx.panel);
  k.box(0, 0.154, 1.804, 2.356, 0.152, 0.62, iron, Fx.chrome);
  k.box(0, 0.92, 2.055, 2.321, 0.056, 0.072, badge, Fx.lamp);
  k.box(0.819, 1.344, 1.379, 0.112, 0.378, 0.127, iron);
  k.box(0.819, 1.512, 1.368, 0.602, 0.439, 0.108, deep, Fx.panel, -0.147);
  k.front(0.819, 1.488, 1.44, 0.354, 0.117, 0xffffff, Fx.directory + 12);
  k.box(0.574, 1.167, 1.043, 0.421, 0.061, 0.221, iron, Fx.panel);
  k.box(-0.83, 1.277, 1.73, 0.297, 0.276, 0.507, deep);
  k.box(-0.829, 1.316, 1.982, 0.251, 0.056, 0.068, cool, Fx.lamp);
  k.box(0.139, 1.167, 1.911, 0.328, 0.046, 0.221, cream, Fx.paint, 0, 0.137);
  k.local(0.142, 0.064, 0.635, PI, () => person(k, 53837 + id * 9949, "stand", false, "agent"));
  if (check) {
    k.box(-1.744, 0.302, 1.193, 0.927, 0.508, 2.369, railColor, Fx.panel);
    k.box(-1.744, 0.569, 1.174, 0.756, 0.061, 2.281, iron, Fx.rubber);
    for (let j = 0; j < 18; j++) k.box(-1.744, 0.61, 0.162 + j * 0.12, 0.721, 0.018, 0.069, railColor, Fx.chrome);
    if (id !== 2) valise(k, -1.744, 0.629, 0.937, id);
    k.box(-1.744, 0.33, 2.365, 0.734, 0.099, 0.097, 0x79ffa7, Fx.lamp);
  }
}

function counters(g: Grounds) {
  for (const d of [-1, 1]) {
    const check = d < 0;
    const v = d * 33.19;
    const n = check ? 5 : 3;
    const sign = check ? aqua : berry;
    g.draw((k) => {
      k.box(-7.098, 2.041, v, 0.367, 3.973, 25.261, sign, Fx.siding);
      k.box(-5.99, 4.502, v, 3.654, 0.976, 25.919, deep, Fx.panel);
      k.box(-5.938, 3.99, v, 3.556, 0.089, 25.649, lamp, Fx.lamp);
      k.box(-4.106, 4.954, v, 0.187, 0.198, 25.878, sign, Fx.panel);
      for (let i = 0; i < n; i++) {
        const z = v + (i - (n - 1) / 2) * 4.836;
        k.local(-7.006, 0, z, PI / 2, () => {
          k.box(0, 2.858, 0.176, 3.414, 1.436, 0.268, deep, Fx.panel);
          k.front(0, 2.861, 0.337, 3.269, 1.283, 0xffffff, Fx.directory + (check ? 12 : 15));
          k.box(0, 1.871, 0.133, 3.726, 0.095, 0.21, gilt, Fx.chrome);
          for (const q of [-1, 1]) k.post(q * 1.996, 0.048, 0.172, 0.083, 3.946, railColor, Fx.chrome, 7);
        });
      }
    });
    g.detail(
      -4.038,
      v,
      136,
      (k) => {
        raisedLetters(k, check ? "CHECK IN" : "BAGGAGE SERVICE", 0, 4.454, 0, 0.558, lamp, 1.22, Fx.lamp);
        for (const side of [-1, 1]) {
          k.box(side * 9.932, 4.482, -0.087, 4.772, 0.849, 0.217, sign);
          raisedLetters(k, check ? "SEABIRD" : "SKYPORT", side * 9.929, 4.474, 0.073, 0.356, cream, 1.178, Fx.lamp);
        }
      },
      PI / 2,
    );
    for (let i = 0; i < n; i++) {
      const z = v + (i - (n - 1) / 2) * 4.836,
        id = i + (check ? 0 : 5);
      g.detail(-7.006, z, 117, (k) => desk(k, id), PI / 2);
      g.solid(-5.977, z, 2.271, 2.56, 1.712);
      if (check) g.solid(-5.792, z + 1.741, 2.389, 1.017, 0.751);
      g.lamp(-3.721, z, 8.891, lamp, 0.399);
      if (check ? i % 2 === 0 : i === 1) traveler(g, -3.954, z + 0.117, PI / 2 - 0.136, id);
    }
    if (!check)
      for (const side of [-1, 1]) {
        g.detail(-6.516, v + side * 10.272, 82, (k) => vending(k, 0, 0.068, 0, PI / 2, side > 0));
        g.solid(-6.516, v + side * 10.272, 0.951, 1.417, 2.041);
      }
  }
}

function kiosks(g: Grounds) {
  g.draw((k) => {
    k.box(7.054, 2.406, -33.261, 0.375, 4.832, 25.057, deep, Fx.panel);
    k.box(6.57, 4.627, -33.25, 1.373, 0.783, 25.14, aqua, Fx.panel);
    k.box(6.473, 4.184, -33.25, 1.311, 0.094, 25.14, cool, Fx.lamp);
    for (const z of [-39.424, -27.051]) {
      k.local(6.724, 2.641, z, -PI / 2, () => {
        k.box(0, 0, 0, 10.284, 2.232, 0.384, iron);
        k.front(0, 0.127, 0.217, 9.883, 1.793, 0xffffff, Fx.directory + 12);
      });
    }
  });
  g.detail(
    5.833,
    -33.25,
    115,
    (k) => raisedLetters(k, "BOARDING PASS", 0, 4.634, 0.036, 0.468, lamp, 1.278, Fx.lamp),
    -PI / 2,
  );
  for (let j = 0; j < 8; j++) {
    const z = -42.382 + j * 2.583 + (j < 4 ? 0 : 0.439);
    g.solid(5.339, z, 1.109, 1.141, 2.093);
    g.detail(
      5.339,
      z,
      91,
      (k) => {
        k.box(0, 0.202, 0, 1.018, 0.322, 0.966, iron);
        k.box(0, 0.874, 0, 0.818, 1.301, 0.759, j % 2 ? aqua : frost, Fx.panel);
        k.box(0, 1.631, 0.051, 0.998, 0.988, 0.412, deep, Fx.panel, -0.221);
        k.box(0, 1.693, 0.253, 0.896, 0.682, 0.063, cool, Fx.lamp, -0.221);
        k.box(0, 1.893, 0.246, 0.858, 0.155, 0.052, aqua, Fx.panel, -0.221);
        for (let i = 0; i < 3; i++)
          k.box(-0.064, 1.719 - i * 0.114, 0.297 + i * 0.026, 0.612 - i * 0.087, 0.041, 0.026, deep, Fx.panel, -0.221);
        k.box(0, 1.032, 0.258, 0.996, 0.137, 0.589, shell, Fx.marble);
        k.box(-0.14, 0.867, 0.381, 0.416, 0.108, 0.054, iron);
        k.box(0.123, 1.127, 0.416, 0.274, 0.077, 0.178, iron);
        k.box(0.129, 1.165, 0.416, 0.095, 0.032, 0.06, 0x6affd6, Fx.lamp);
      },
      -PI / 2,
    );
    if (j % 3 === 0) traveler(g, 4.156, z - 0.081, -PI / 2 + 0.11, 21 + j);
    if (j % 2 === 1) g.lamp(4.772, z, 10.391, cool, 0.426);
  }
}

export function concourse(g: Grounds) {
  seats(g);
  shopping(g);
  counters(g);
  kiosks(g);
  for (const side of [-1, 1]) {
    g.detail(16.817 * side, 9.688, 99, (k) => vending(k, 0, 0.068, 0, side > 0 ? -PI * 0.5 : PI * 0.5, side < 0));
    g.solid(16.817 * side, 9.688, 0.979, 1.314, 2.055);
    for (const d of [-1, 1]) {
      g.detail(15.231 * side, 10.654 * d, 91, (k) => pot(k, 0, 0.069, 0, 2.099, 237 + side * 3 + d, false));
      g.solid(15.231 * side, 10.654 * d, 0.786, 0.788, 1.494);
    }
  }
  for (const [i, [x, z, a]] of [
    [-12.461, 6.734, -0.211],
    [-11.087, 6.138, 1.794],
    [9.172, -5.228, 1.711],
    [5.817, 12.534, 0.002],
    [-16.13, -8.536, 2.112],
    [6.872, -16.538, 1.971],
    [14.142, -22.891, 1.612],
    [-13.973, -42.711, -1.655],
    [-5.811, 63.726, 2.671],
    [12.96, 38.052, -1.61],
    [-13.72, 32.516, -1.111],
  ].entries()) {
    traveler(g, x, z, a, 74 + i);
  }
  g.finish(579);
}
