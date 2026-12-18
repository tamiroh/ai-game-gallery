import { Grounds } from "./grounds";
import { Fx, type Kit } from "./kit";
import { rail, stops, dice } from "./map";
import { iron, cream, bench, vending, type Scenery } from "./scenery";
import { numberPlate } from "./speedway";
import { badge } from "./signs";
import { person, reader } from "./citizens";

const white = 0xfff6de,
  steel = 0x98b2b7,
  gold = 0xffb43b,
  dark = 0x172f43,
  silver = 0xc1c7c3;
const liveries = [
  [0x156474, 0xed6653],
  [0x285448, 0x8ec954],
  [0x1b4276, 0xf8a938],
  [0x304e75, 0x39cdc7],
];
const billboard = [26, 36, 27, 37];
const neighbors = [16, 1, 19, 0];

function roundel(k: Kit, x: number, y: number, z: number, tint: number, id: number, r = 1) {
  k.local(x, y, z, 0, () => {
    k.rod([0, 0, 0], [0, 0, 0.077], 0.704 * r, white, Fx.paint, 20);
    k.rod([0, 0, 0.074], [0, 0, 0.101], 0.621 * r, dark, Fx.paint, 20);
    k.rod([0, 0, 0.098], [0, 0, 0.136], 0.561 * r, tint, Fx.lamp, 20);
    numberPlate(k, 0, -0.205 * r, 0, 0.151, 0.551 * r, dark);
    numberPlate(k, id + 1, 0.205 * r, 0, 0.151, 0.551 * r, dark);
  });
}

function elevator(k: Kit, id: number, ink: number, tint: number) {
  k.box(0, 1.381, 0.045, 2.187, 2.752, 0.106, ink);
  k.box(0, 1.241, 0.119, 1.739, 2.473, 0.128, iron);
  for (const d of [-1, 1]) {
    k.box(0.395 * d, 1.184, 0.187, 0.773, 2.313, 0.061, silver, Fx.chrome);
    k.box(0.394 * d, 1.476, 0.219, 0.256, 0.781, 0.042, ink);
    k.front(0.394 * d, 1.476, 0.248, 0.209, 0.713, 0x31626b, Fx.glass);
    k.rod([d * 0.103, 2.558, 0.124], [d * 0.038, 2.641, 0.124], 0.019, tint, Fx.neon, 5);
    k.box(d * 0.932, 2.497, 0.101, 0.148, 4.986, 0.116, steel, Fx.chrome);
  }
  k.front(0, 2.559, 0.102, 0.658, 0.237, dark);
  k.front(-0.367, 2.565, 0.108, 0.174, 0.038, 0x54eac7, Fx.neon);
  k.box(-1.037, 1.4, 0.151, 0.167, 0.391, 0.069, iron);
  k.rod([-1.043, 1.457, 0.183], [-1.043, 1.457, 0.203], 0.049, 0x85ffea, Fx.neon, 10);
  k.box(0, 2.827, 0.389, 2.235, 0.142, 1.161, ink);
  k.box(0, 2.749, 0.822, 1.86, 0.031, 0.132, white, Fx.lamp);
  k.box(0, 2.856, 0.951, 2.132, 0.07, 0.061, tint, Fx.lamp);
  roundel(k, 0, 3.791, 0.071, tint, id);
}
function timetable(k: Kit, id: number) {
  k.box(0, 2.138, 0.048, 2.828, 1.956, 0.11, dark);
  k.front(0, 2.138, 0.109, 2.716, 1.813, 0xfaf1db, Fx.lamp);
  k.front(0, 2.772, 0.122, 2.696, 0.498, white, Fx.sign + billboard[id]);
  k.front(0, 2.16, 0.132, 2.21, 0.054, 0x168684);
  for (let j = 0; j < 4; j++) {
    const x = (j - 1.5) * 0.721;
    k.rod([x, 2.16, 0.136], [x, 2.16, 0.144], id === j ? 0.139 : 0.091, liveries[j][0], Fx.paint, 12);
    k.rod([x, 2.16, 0.144], [x, 2.16, 0.153], id === j ? 0.095 : 0.049, liveries[j][1], Fx.paint, 12);
    for (let n = 0; n < 3; n++)
      k.front(x, 1.844 - 0.127 * n, 0.125, 0.472 - 0.106 * (n === 1 ? 1 : 0), 0.034, n === 0 ? dark : steel);
  }
  for (let h = 0; h < 6; h++) k.front(-0.983 + h * 0.393, 1.392, 0.125, 0.343, 0.168, liveries[(id + h) % 4][1]);
}

function machine(k: Kit, ink: number) {
  k.box(0, 1.047, 0.124, 1.571, 2.11, 0.308, ink, Fx.panel);
  k.box(0, 1.553, 0.288, 1.434, 0.858, 0.081, dark);
  k.front(0, 1.562, 0.341, 1.237, 0.71, 0x59bfd8, Fx.lamp);
  k.front(0, 1.779, 0.35, 1.151, 0.146, cream);
  for (let j = -1; j <= 1; j++)
    for (let h = 0; h < 2; h++)
      k.front(j * 0.381, 1.371 + h * 0.194, 0.355, 0.333, 0.147, h === 0 ? 0x235383 : j === 1 ? gold : cream);
  k.box(0, 0.733, 0.354, 1.549, 0.672, 0.493, silver);
  k.box(0.461, 0.888, 0.611, 0.344, 0.235, 0.051, dark);
  k.front(0.461, 0.9, 0.642, 0.247, 0.037, 0x6dffce, Fx.lamp);
  k.front(-0.254, 0.834, 0.608, 0.63, 0.152, dark);
  k.box(-0.251, 0.747, 0.627, 0.759, 0.034, 0.229, iron);
  k.box(0, 0.373, 0.115, 1.427, 0.738, 0.421, dark);
  k.box(0, 2.176, 0.343, 1.667, 0.202, 0.82, silver);
  k.box(0, 2.053, 0.633, 1.528, 0.026, 0.062, 0xffefba, Fx.lamp);
}

function fareGate(k: Kit, ink: number, tint: number) {
  k.box(0, 0.486, 0, 0.511, 0.946, 1.716, dark);
  k.box(0, 0.969, 0, 0.589, 0.408, 1.814, steel, Fx.chrome);
  k.box(0, 1.19, 0, 0.598, 0.115, 1.837, ink);
  k.box(0, 0.634, 0, 0.537, 0.181, 1.746, tint);
  for (const d of [-1, 1])
    k.local(0, 0, 0, d < 0 ? Math.PI : 0, () => {
      k.box(0, 1.25, 0.542, 0.431, 0.066, 0.434, iron);
      k.post(0, 1.279, 0.542, 0.152, 0.013, 0x6ff8dc, Fx.neon, 12);
      k.box(0, 0.967, 0.932, 0.49, 0.286, 0.083, dark);
      for (const a of [-1, 1]) k.rod([0.113 * a, 0.923, 0.984], [0, 1.032, 0.984], 0.025, 0x6fffaa, Fx.neon, 5);
    });
}
function concourse(g: Grounds, id: number, ink: number, tint: number) {
  const sign = Fx.sign + billboard[id];
  g.draw((k) => {
    k.box(0, 7.432, -1.164, 42.81, 0.984, 9.649, 0xaba6a2, Fx.concrete);
    k.box(0, 6.758, -1.429, 26.32, 0.537, 8.811, ink);
    k.box(0, 6.36, -1.803, 15.522, 0.336, 9.926, cream);
    k.box(0, 5.746, -1.811, 14.511, 0.986, 8.811, ink, Fx.panel);
    for (const d of [-1, 1]) {
      const x = 9.116 * d;
      k.box(x, 3.591, -2.536, 2.313, 7.188, 5.321, cream, Fx.tile);
      k.box(x, 0.441, -2.536, 2.337, 0.878, 5.362, ink);
      k.box(x, 5.09, -2.536, 2.411, 0.392, 5.425, tint);
      k.box(x, 6.313, -2.536, 2.751, 0.891, 6.091, ink);
      k.box(d * 5.781, 2.73, 0.092, 0.381, 5.449, 0.389, ink);
      k.box(d * 5.781, 0.532, 0.092, 0.441, 1.063, 0.45, dark);
      k.box(d * 5.781, 1.414, 0.092, 0.451, 0.184, 0.468, tint);
      k.rod([d * 5.78, 3.764, 0.093], [d * 4.357, 5.337, 0.093], 0.152, ink, Fx.paint, 6);
      k.rod([x, 4.313, -2.87], [x + d * 3.371, 6.834, -2.87], 0.231, steel, Fx.chrome, 6);
      k.box(0, 6.774, d === 1 ? 3.242 : -5.845, 43.417, 0.649, 0.355, ink);
      k.box(0, 6.888, d === 1 ? 3.411 : -6.028, 43.441, 0.123, 0.093, tint, Fx.lamp);
      k.local(0, 5.876, d === 1 ? 3.366 : -6.043, d === 1 ? 0 : Math.PI, () => {
        k.box(0, 0, 0, 14.82, 1.89, 0.283, dark);
        k.front(0, 0, 0.162, 8.619, 1.68, 0xffffff, sign);
        k.box(0, 0.996, 0.054, 15.007, 0.142, 0.748, steel);
        k.box(0, -0.946, 0.077, 14.81, 0.103, 0.532, tint, Fx.lamp);
        roundel(k, -5.57, 0, 0.222, tint, id);
        roundel(k, 5.57, 0, 0.222, tint, id);
      });
      k.local(x, 0, 0.141, 0, () => {
        k.box(0, 2.158, 0.083, 1.92, 2.691, 0.133, dark);
        k.front(0, 2.158, 0.163, 1.826, 2.582, 0xffffff, Fx.poster + 18 + id);
      });
      k.local(x, 0, -5.178, Math.PI, () => elevator(k, id, ink, tint));
      k.local(x - d * 1.15, 0, -1.742, (-d * Math.PI) / 2, () => timetable(k, id));
      k.local(x + d * 1.15, 0, -2.129, (d * Math.PI) / 2, () => {
        machine(k, ink);
        badge(k, 0, 3.09, 0.094, 3.253, 1.104, "tickets");
      });
      for (const a of [-1, 1]) {
        k.box(x + a * 1.158, 2.774, -5.201, 0.092, 5.556, 0.122, steel);
        k.box(x + a * 1.158, 2.774, 0.129, 0.092, 5.556, 0.122, steel);
      }
      k.box(0, 5.09, -1.254 + 1.612 * d, 10.988, 0.109, 0.208, 0xfff2c3, Fx.lamp);
    }
  });
  g.detail(0, -2, 132, (k) => {
    for (let i = -10; i <= 10; i++) k.box(i * 1.973, 6.849, 0.5, 0.093, 0.206, 8.682, i % 5 ? steel : ink);
    for (const side of [-1, 1]) {
      k.box(0, 6.594, 1.31 + side * 1.12, 39.18, 0.098, 0.127, 0xfff1cc, Fx.lamp);
      for (let i = -7; i <= 7; i++) k.box(i * 1.513, 6.523, 1.14 + side * 3.72, 0.492, 0.106, 0.21, white, Fx.lamp);
    }
  });
  for (const d of [-1, 1]) {
    const x = 9.116 * d;
    g.solid(x, -2.536, 2.463, 5.662, 7.5);
    g.solid(x + d * 1.36, -2.129, 0.498, 1.55, 2.164);
    g.solid(d * 5.781, 0.092, 0.458, 0.483, 5.38);
    for (const span of [3.048, 4.29]) {
      g.detail(d * span, -0.833, 139, (k) => fareGate(k, ink, tint));
      g.solid(d * span, -0.833, 0.595, 1.914, 1.267);
    }
    g.detail(d * 3.663, -3.491, 144, (k) => {
      k.flat(0, 0.049, 0.839, 0.319, 3.778, 0xffc344, Fx.guides);
      k.flat(0, 0.052, -1.053, 1.133, 0.371, 0xffd751, Fx.dots);
      k.flat(0, 0.049, -1.528, 1.582, 0.343, white, Fx.dots);
    });
    g.lamp(7 * d, -2.745, 9.792, 0xffe2ad, 0.71);
  }
  g.lamp(0, -0.676, 8.946, 0xd8ffe9, 0.744);
}

function platform(g: Grounds, id: number, ink: number, tint: number) {
  const face = Fx.sign + billboard[id];
  const r = dice(id * 17 + 1621);
  g.draw((k) => {
    k.box(0, 8.298, -4.181, 44.38, 1.036, 4.61, white, Fx.tile);
    k.box(0, 8.288, -6.454, 44.403, 0.364, 0.173, ink);
    k.box(0, 8.611, -6.449, 44.416, 0.21, 0.19, tint);
    k.box(0, 8.839, -2.366, 44.233, 0.058, 0.398, gold, Fx.dots);
    k.box(0, 10.059, -6.25, 44.184, 2.494, 0.24, 0x528f9a, Fx.glass);
    k.box(0, 9.19, -6.242, 44.418, 0.736, 0.29, ink);
    k.box(0, 11.274, -6.242, 44.521, 0.121, 0.317, tint, Fx.lamp);
    k.box(0, 12.894, -6.261, 44.544, 0.324, 0.372, ink);
    k.box(0, 13.537, -4.148, 45.064, 0.392, 5.864, ink, Fx.panel);
    k.box(0, 13.749, -4.061, 44.498, 0.231, 3.417, steel, Fx.roof);
    k.box(0, 13.531, -1.194, 45.113, 0.129, 0.117, tint, Fx.lamp);
    k.box(0, 13.531, -7.077, 45.113, 0.129, 0.117, tint, Fx.lamp);
    k.box(0, 13.128, -4.821, 43.994, 0.122, 0.319, 0xffefd2, Fx.lamp);
    for (let j = -4; j <= 4; j++) {
      const x = j * 5.338;
      k.box(x, 10.99, -5.836, 0.203, 4.551, 0.223, ink);
      k.box(x, 13.252, -4.197, 0.18, 0.258, 5.647, steel);
      k.rod([x, 11.947, -5.893], [x, 13.308, -2.514], 0.102, steel, Fx.chrome, 6);
      k.box(x, 10.274, -6.286, 0.151, 3.16, 0.392, steel);
      k.box(x, 13.877, -4.147, 0.167, 0.107, 5.511, steel);
      if (Math.abs(j) % 2 === 0) {
        k.local(x, 0, -5.693, 0, () => {
          k.box(0, 10.267, 0.035, id === 0 ? 1.38 : 1.565, 2.138, 0.16, dark);
          k.front(0, 10.267, 0.144, 1.281, 2.037, 0xffffff, Fx.poster + ((12 + j + 3 * id) % 18));
        });
      }
    }
    for (const d of [-1, 1]) {
      k.box(21.967 * d, 9.413, -4.181, 0.077, 0.099, 4.429, steel);
      k.box(21.967 * d, 9.952, -4.181, 0.091, 0.089, 4.429, steel);
      for (let j = 0; j < 5; j++) k.box(21.967 * d, 9.398, -2.055 - j, 0.082, 1.177, 0.091, steel);
      const sx = d * 13.358;
      k.box(sx, 10.874, -6.327, 4.941, 1.948, 0.511, ink);
      k.front(sx, 10.874, -6.062, 4.731, 1.784, 0xffffff, face);
      k.local(sx, 10.874, -6.614, Math.PI, () => k.front(0, 0, 0, 4.716, 1.764, 0xffffff, face));
      k.box(d * 8.951, 10.37, -5.622, 2.411, 3.126, 0.946, cream, Fx.tile);
      k.local(d * 8.951, 8.818, -5.167, 0, () => elevator(k, id, ink, tint));
      k.local(d * 8.951, 10.549, -6.421, Math.PI, () => roundel(k, 0, 0, 0, tint, id, 1.114));
      k.box(6.155 * d, 12.031, -3.589, 4.693, 1.187, 0.127, dark);
      k.front(6.155 * d, 12.019, -3.516, 4.518, 1.027, 0xffffff, face);
      k.local(6.155 * d, 12.019, -3.666, Math.PI, () => k.front(0, 0, 0, 4.518, 1.027, 0xffffff, face));
      for (const a of [-1, 1]) k.box(6.155 * d + a * 1.684, 12.936, -3.589, 0.058, 1.019, 0.092, dark);
      for (let j = 0; j < 3; j++) {
        const x = d * [3.813, 8.447, 16.073][j];
        k.flat(x, 8.841, -2.878, 1.321, 0.237, white);
        for (const u of [-1, 1]) k.flat(x + u * 0.634, 8.846, -2.878, 0.077, 0.237, tint);
      }
    }
  });
  g.detail(0, -4.638, 149, (k) => {
    const y = 8.824;
    for (const d of [-1, 1]) {
      bench(k, d * 5.993, y, -0.417);
      bench(k, d * 14.39, y, -0.712);
      vending(k, d * 19.453, y, -0.81, 0, d < 0);
      for (const x of [d * 5.771, d * 14.514]) {
        k.local(x, y - 0.261, x * d > 10 ? -0.702 : -0.394, Math.PI, () => reader(k, Math.floor(r() * 1e7)));
      }
      for (const x of [d * 2.407, d * 4.638, d * 8.036, d * 11.84, d * 16.572]) {
        const z = r() * 0.723 + 0.322,
          u = x + d * (r() - 0.5) * 0.712;
        k.local(u, y, z, Math.PI + (r() - 0.5) * 1.533, () => person(k, Math.floor(r() * 1e7), "stand"));
        if (r() < 0.69) {
          k.box(u + 0.504 * d, y + 0.322, z, 0.34, 0.584, 0.478, r() > 0.5 ? tint : iron, Fx.panel);
          k.box(u + 0.504 * d, y + 0.671, z, 0.051, 0.142, 0.233, dark);
        }
      }
      for (let j = 0; j < 6; j++) {
        const u = d * (j * 3.411 + 2.097);
        k.box(u, 13.948, 0.377, 0.069, 0.059, 4.747, white);
      }
    }
    k.local(0, 10.573, -1.92, Math.PI, () => badge(k, 0, 0, 0, 5.295, 1.206, "tickets"));
  });
}

export function skyStation(s: Scenery, id: number) {
  const g = new Grounds(s, stops[id], rail);
  const [ink, tint] = liveries[id];
  concourse(g, id, ink, tint);
  platform(g, id, ink, tint);
  for (const d of [-1, 1]) {
    const x = d * 14.51;
    g.detail(x, -4.893, 108, (k) => {
      k.box(0, 1.254, 0, 4.325, 2.611, 1.095, ink, Fx.panel);
      for (let i = -1; i <= 1; i++) vending(k, i * 1.363, 0.047, 0.224, 0, (i + id) % 2 === 0);
      k.box(0, 2.639, 0, 4.634, 0.174, 1.788, white);
      k.box(0, 2.549, 0.793, 4.379, 0.144, 0.16, tint, Fx.lamp);
      k.front(0, 2.237, 0.561, 3.357, 0.427, 0xffffff, Fx.sign + neighbors[id]);
      k.local(0, 1.621, -0.57, Math.PI, () => k.front(0, 0, 0, 3.974, 1.734, 0xffffff, Fx.sign + neighbors[id]));
    });
    g.solid(x, -4.893, 4.373, 1.224, 2.782);
    g.guest(d * 15.528, -3.468, d * 0.166);
    g.guest(d * 12.083, -1.938, (d * Math.PI) / 2);
    g.lamp(x, -3.193, 5.161, 0xffd7a3, 0.72);
  }
  g.finish(574);
}
