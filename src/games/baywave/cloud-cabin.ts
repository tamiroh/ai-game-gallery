import type { Grounds } from "./grounds";
import { Fx, type Kit, type V } from "./kit";
import { TAU } from "./map";
import { raisedLetters } from "./raised-letters";
import { cream, iron, railColor } from "./scenery";

const { PI, cos, sin } = Math;
const blue = 0x195580,
  mint = 0x0a8b84,
  rose = 0xb2443f,
  linen = 0xfce2ad;
const gold = 0xeaa44c,
  walnut = 0x7e3f2d,
  navy = 0x192942,
  black = 0x151828,
  bulb = 0xffcd7a;
const pitch = 8.263 / 4.5;

function seat(k: Kit, tone: number, pilot = false) {
  k.box(0, 0.381, 0, 0.798, 0.534, 0.812, iron, Fx.chrome);
  k.box(0, 0.672, -0.013, 1.074, 0.234, 1.007, tone, Fx.rubber);
  k.box(0, 1.136, 0.412, 1.034, 1.054, 0.214, tone, Fx.rubber, 0.123);
  k.oval(0, 1.704, 0.471, 0.972, 0.366, 0.266, tone, Fx.rubber, 9, 6, 0, 0, 0, 0.512);
  k.box(0, 1.67, 0.451, 0.644, 0.427, 0.354, pilot ? walnut : linen, Fx.paint, 0.105);
  for (const side of [-1, 1]) {
    k.box(0.54 * side, 0.771, 0.014, 0.117, 0.401, 0.856, railColor, Fx.chrome);
    k.box(0.54 * side, 1.009, -0.014, 0.148, 0.101, 0.941, pilot ? black : walnut, Fx.woodgrain);
    k.box(0.321 * side, 1.158, 0.288, 0.102, 0.714, 0.083, tone, Fx.silk, 0.127);
  }
  k.box(0, 0.869, 0.539, 0.736, 0.281, 0.094, navy, Fx.silk, 0.086);
  if (pilot) return;
  k.box(-0.178, 0.991, 0.552, 0.341, 0.298, 0.047, gold, Fx.panel, 0.092, 0, 0.083);
  k.box(0.133, 0.937, 0.579, 0.345, 0.204, 0.027, cream, Fx.paint, 0.09, 0, -0.193);
  k.box(0, 0.862, 0.594, 0.777, 0.151, 0.081, tone, Fx.silk);
  k.box(0, 1.319, 0.611, 0.791, 0.346, 0.087, linen, Fx.paint, 0.132);
  k.box(0, 1.511, 0.673, 0.167, 0.061, 0.046, gold, Fx.chrome);
}
function rows(g: Grounds) {
  for (const d of [-1, 1]) {
    const z = d * 2.338;
    g.solid(0, z, 15.786, 1.291, 1.975);
    for (let i = -4; i <= 4; i++) {
      const x = i * pitch;
      const color = (i + 4) % 3 === 1 ? mint : blue;
      if ((i + d * 3 + 8) % 4 === 2) g.sitter(x - 0.08, z, -PI / 2, 0.772);
      g.detail(x, z, 113, (k) => seat(k, color), PI / 2);
      g.detail(
        x,
        2.616 * d,
        113,
        (k) => {
          k.box(0, 3.081, 0, 1.817, 0.184, 0.437, walnut, Fx.woodgrain);
          k.box(0, 3.277, 0.361, 1.806, 0.066, 1.182, linen, Fx.panel);
          k.box(0, 3.307, -0.289, 1.819, 0.171, 0.146, gold, Fx.chrome);
          k.box(0, 3.373, -0.423, 1.791, 0.714, 0.189, cream, Fx.white, 0.327);
          k.box(0, 3.248, -0.569, 0.311, 0.067, 0.071, iron, Fx.paint, 0.334);
          k.box(0, 3.136, -0.706, 1.673, 0.116, 0.423, blue);
          k.oval(-0.491, 3.028, -0.693, 0.234, 0.124, 0.241, i % 4 ? bulb : cream, Fx.lamp, 8, 5);
          for (const j of [0, 0.254]) k.post(j, 3.046, -0.686, 0.092, 0.061, black, Fx.chrome, 8);
          for (const end of [-1, 1]) {
            k.box(end * 0.786, 1.692, 0.416, 0.093, 2.312, 0.081, walnut, Fx.paint);
            k.box(
              end * 0.759,
              1.811,
              0.242,
              0.163,
              1.719,
              0.181,
              i % 3 === 0 ? rose : mint,
              Fx.silk,
              0,
              0,
              end * 0.024,
            );
            k.box(end * 0.751, 1.517, 0.233, 0.205, 0.143, 0.212, gold, Fx.silk);
          }
          k.box(0, 0.979, 0.39, 1.823, 0.076, 0.302, walnut, Fx.woodgrain);
        },
        d === 1 ? 0 : PI,
      );
    }
    g.draw((k) => {
      k.box(0, 3.849, d * 1.623, 16.569, 0.657, 0.71, linen, Fx.paint, d * 0.483);
      k.box(0, 3.467, d * 1.432, 16.571, 0.057, 0.118, bulb, Fx.lamp);
      k.box(0, 3.748, d * 1.487, 16.589, 0.066, 0.448, walnut, Fx.woodgrain);
      k.box(0, 0.313, d * 2.966, 16.531, 0.192, 0.112, railColor, Fx.chrome);
      k.box(0, 0.899, d * 3.078, 16.518, 0.103, 0.259, gold, Fx.chrome);
      for (let j = -5; j <= 5; j++) {
        const x = j * 2.337;
        k.box(x, 4.419, d * 0.474, 2.281, 0.23, 0.634, walnut, Fx.woodgrain);
        k.box(x, 4.294, d * 0.478, 2.106, 0.088, 0.446, bulb, Fx.lamp);
      }
    });
  }
  g.draw((k) => {
    k.box(-1.237, 4.564, 0, 28.023, 0.109, 1.804, cream, Fx.paint);
    k.box(-1.237, 4.437, 0, 28.023, 0.111, 0.178, iron, Fx.panel);
    for (let j = -4; j <= 4; j++) {
      const x = j * pitch;
      for (const a of [-1, 1]) k.flat(x, 0.091, a * 1.405, 0.679, 0.081, linen);
    }
  });
}
function aft(g: Grounds) {
  g.draw((k) =>
    k.local(12.769, 0, 0, -PI / 2, () => {
      k.rod([0, 1.552, -0.189], [0, 1.552, 0.018], 3.286, blue, Fx.white, 36);
      k.rod([0, 1.552, 0.022], [0, 1.552, 0.071], 2.817, gold, Fx.chrome, 36);
      k.rod([0, 1.552, 0.07], [0, 1.552, 0.099], 2.751, navy, Fx.paint, 36);
      k.oval(0, 3.468, 0.139, 0.894, 0.872, 0.061, gold, Fx.lacquer, 18, 6);
      k.oval(0, 3.468, 0.184, 0.753, 0.731, 0.061, rose, Fx.lacquer, 18, 6);
      raisedLetters(k, "H", 0, 3.469, 0.269, 0.463, cream);
      raisedLetters(k, "CLOUDLINER", 0, 2.497, 0.158, 0.429, linen, 1.041, Fx.lamp);
      k.box(0, 2.091, 0.129, 4.873, 0.068, 0.154, gold, Fx.chrome);
      k.front(0, 1.652, 0.144, 4.341, 0.692, 0xffffff, Fx.directory + 12);
      for (const d of [-1, 1]) {
        k.box(0.916 * d, 0.619, 0.327, 1.793, 1.121, 0.516, walnut, Fx.woodgrain);
        k.box(0.916 * d, 1.157, 0.374, 1.812, 0.087, 0.609, linen, Fx.lacquer);
        for (let i = 0; i < 3; i++) {
          k.box(0.916 * d, 0.344 + i * 0.31, 0.593, 1.667, 0.274, 0.06, rose, Fx.panel);
          k.box(0.916 * d, 0.366 + i * 0.31, 0.646, 0.396, 0.047, 0.052, gold, Fx.chrome);
        }
      }
    }),
  );
  g.lamp(10.922, 0, 10.439, 0xffb77a, 0.637);
}

function instrument(k: Kit, x: number, y: number, r: number, seed: number) {
  const disk = (radius: number, z: number, c: number, mat: Fx) => {
    k.rod([x, y, z - 0.063], [x, y, z], radius, c, mat, 20);
  };
  disk(r + 0.029, 0.467, railColor, Fx.chrome);
  disk(r, 0.484, black, Fx.paint);
  const p = (j: number, f: number, z: number): V => [
    x + r * f * sin((j * TAU) / 16),
    y + r * f * cos((j * TAU) / 16),
    z,
  ];
  for (let j = -6; j <= 6; j++) {
    k.rod(p(j, 0.71, 0.493), p(j, 0.857, 0.493), j % 2 ? 0.006 : 0.012, j >= 5 ? rose : cream, Fx.lamp, 4);
  }
  k.rod(p(0, 0, 0.504), p(4.561 * sin(seed * 13), 0.637, 0.504), 0.016, gold, Fx.lamp, 6, 0.009);
  disk(0.031, 0.513, cream, Fx.porcelain);
}
function consolePanel(k: Kit) {
  k.box(0, 0.586, 0, 4.661, 1.127, 0.748, navy, Fx.panel);
  k.box(0, 1.181, 0, 4.782, 0.867, 0.874, iron, Fx.paint);
  k.box(0, 1.603, 0.073, 4.854, 0.127, 1.047, black, Fx.rubber);
  k.box(0, 1.534, 0.432, 4.804, 0.081, 0.094, railColor, Fx.chrome);
  k.box(0, 0.728, 0.513, 4.916, 0.103, 0.953, navy, Fx.panel);
  for (const d of [-1, 1]) {
    for (const i of [0, 1, 2, 3]) {
      instrument(k, d * (0.817 + i * 0.414), 1.27, 0.159, i + d);
      instrument(k, d * (0.818 + i * 0.411), 0.941, 0.097, i + d * 4);
      for (const j of [-1, 1]) {
        const x = d * (0.808 + i * 0.398 + j * 0.093);
        k.post(x, 0.801, 0.83, 0.061, 0.076, j < 0 ? rose : cream, Fx.lacquer, 7);
        k.box(x, 0.878, 0.708, 0.041, 0.129, 0.045, railColor, Fx.chrome, 0.284);
      }
    }
    const a = d * 1.346;
    k.rod([a, 0.152, 1.303], [a, 0.971, 1.028], 0.073, iron, Fx.chrome, 9);
    k.rod([a, 0.971, 1.028], [a, 1.11, 1.314], 0.081, black, Fx.rubber, 8);
    for (const j of [-1, 1]) {
      k.rod([a, 1.11, 1.314], [a + 0.296 * j, 1.089, 1.312], 0.051, iron, Fx.chrome, 7);
      k.rod([a + 0.296 * j, 1.089, 1.312], [a + 0.366 * j, 1.325, 1.29], 0.063, black, Fx.rubber, 8);
      k.oval(a + 0.366 * j, 1.327, 1.291, 0.103, 0.086, 0.096, rose, Fx.lacquer, 8, 5);
    }
    k.oval(a, 1.104, 1.319, 0.238, 0.231, 0.113, blue, Fx.chrome, 10, 6);
    k.oval(a, 1.103, 1.376, 0.153, 0.173, 0.051, gold, Fx.lacquer, 8, 5);
  }
  k.box(0, 1.112, 0.456, 1.156, 0.617, 0.054, black, Fx.paint);
  k.box(0, 1.162, 0.489, 1.068, 0.462, 0.061, 0x267465, Fx.glass);
  for (let i = -3; i <= 3; i++) {
    k.box(i * 0.132, 1.18, 0.529, 0.009, 0.362, 0.014, 0x62cd89, Fx.neon);
    if (i % 2) k.box(i * 0.126, 1.169 + 0.084 * cos(i), 0.549, 0.087, 0.058, 0.026, gold, Fx.neon);
  }
  for (let i = -1; i <= 1; i++) k.box(0, 1.18 + i * 0.126, 0.528, 1.014, 0.008, 0.013, 0x69d292, Fx.neon);
  k.box(0, 0.741, 1.039, 1.116, 0.244, 0.391, iron, Fx.chrome);
  for (const i of [-3, -1, 1, 3]) {
    const x = i * 0.133;
    k.rod([x, 0.812, 1.033], [x, 1.206 - 0.063 * i, 1.139 + 0.029 * i], 0.024, railColor, Fx.chrome, 6);
    k.oval(x, 1.206 - 0.063 * i, 1.139 + 0.029 * i, 0.148, 0.137, 0.169, i < 0 ? rose : gold, Fx.lacquer, 9, 6);
  }
  k.box(0, 3.129, 0.778, 1.971, 0.214, 2.431, iron, Fx.chrome, 0.194);
  k.box(0, 3.337, 1.952, 1.989, 0.229, 0.148, blue, Fx.panel);
  for (let i = -5; i <= 5; i++)
    for (let j = 0; j < 3; j++) {
      k.box(
        i * 0.161,
        3.177 - j * 0.061,
        1.893 - j * 0.34,
        0.089,
        0.153,
        0.091,
        i === 0 ? rose : j === 0 && i % 2 ? bulb : navy,
        Fx.lamp,
      );
    }
}
function pilots(g: Grounds) {
  g.solid(-16.538, 0, 1.589, 4.632, 1.553);
  g.detail(-17.536, 0, 115, consolePanel, PI / 2);
  g.draw((k) => {
    k.flat(-15.741, 0.078, 0, 4.566, 4.941, 0x573740, Fx.rubber);
    for (const d of [-1, 1]) {
      k.post(-15.201, 0.012, 2.516 * d, 0.129, 3.632, linen, Fx.paint, 8);
      k.rod([-14.329, 3.342, 1.013 * d], [-13.231, 3.342, d * 1.013], 0.109, bulb, Fx.lamp);
    }
  });
  for (const d of [-1, 1]) {
    g.solid(-15.01, d * 1.463, 1.198, 1.199, 2.038);
    g.detail(-15.019, d * 1.465, 98, (k) => seat(k, rose, true), PI / 2);
  }
  g.lamp(-14.689, 0, 9.82, 0xffddb3, 0.587);
}
export function cloudCabin(g: Grounds) {
  rows(g);
  aft(g);
  pilots(g);
}
