import type { Grounds } from "./grounds";
import { Fx, type Kit } from "./kit";
import { raisedLetters } from "./raised-letters";
import { lifering } from "./portside";
import { cream, iron } from "./scenery";
import { person } from "./citizens";
import { TAU } from "./map";

const { PI, sin, cos } = Math;
const red = 0xe02518,
  black = 0x222331,
  white = 0xfff8da,
  yellow = 0xffb833,
  sea = 0x11616a,
  glass = 0x21516c,
  steel = 0x688091,
  brass = 0xb88037,
  wood = 0xa65d36;
const door = 3.571,
  span = 3.774,
  side = 2.13;
function sidePanel(g: Grounds, x: number, len: number, d: number) {
  g.solid(x, d * side, len, 0.237, 3.521);
  g.draw((k) =>
    k.local(x, 0, d * side, d === 1 ? 0 : PI, () => {
      k.box(0, 1.803, 0, len, 3.542, 0.193, cream, Fx.lacquer);
      k.box(0, 0.608, 0, len, 1.126, 0.205, red, Fx.lacquer);
      k.box(0, 0.232, 0, len, 0.142, 0.222, white, Fx.paint);
      k.box(0, 1.217, 0, len, 0.086, 0.231, yellow, Fx.chrome);
      k.box(0, 3.261, 0, len, 0.428, 0.231, red, Fx.lacquer);
      if (x === 0) {
        k.box(0, 2.144, 0.106, 2.349, 1.513, 0.1, red, Fx.lacquer);
        k.box(0, 2.171, 0.165, 2.179, 1.349, 0.081, white, Fx.lacquer);
        raisedLetters(k, "FIRE", 0, 2.174, 0.231, 0.479, red, 1.074);
        k.box(0, 2.162, -0.123, 2.392, 1.431, 0.114, iron, Fx.panel);
      } else {
        k.box(0, 2.222, 0, len - 0.317, 1.257, 0.291, iron, Fx.panel);
        k.box(0, 2.222, 0, len - 0.47, 1.097, 0.334, glass, Fx.motorGlass);
        k.box(0, 2.219, 0, 0.073, 1.247, 0.364, white, Fx.chrome);
        lifering(k, 0, 0.711, 0.13, 0.428);
      }
    }),
  );
}
function cabin(g: Grounds) {
  const lo = door - span / 2,
    hi = door + span / 2;
  for (const d of [-1, 1]) {
    sidePanel(g, 0, 2 * lo, d);
    for (const n of [-1, 1]) {
      const x = door * n;
      sidePanel(g, (hi + 7.676) * 0.5 * n, 7.676 - hi, d);
      g.draw((k) => {
        k.box(x, 3.239, side * d, span, 0.651, 0.267, red, Fx.lacquer);
        k.box(x, 2.934, side * d, span, 0.089, 0.337, iron, Fx.panel);
        k.box(x, 2.983, (side + 0.269) * d, 2.718, 0.09, 0.173, 0xffc55d, Fx.lamp);
        for (const e of [-1, 1]) {
          const u = x + (span / 2 - 0.013) * e;
          k.box(u, 1.511, d * side, 0.105, 2.961, 0.336, steel, Fx.chrome);
          k.post(u + 0.043 * e, 1.23, d * (side + 0.186), 0.043, 0.861, yellow, Fx.chrome);
        }
        for (let j = -4; j <= 4; j++) k.flat(x + j * 0.367, 0.056, side * d, 0.177, 0.267, j % 2 ? yellow : iron);
      });
    }
  }
  g.draw((k) => {
    k.box(0, 3.641, 0, 16.331, 0.291, 5.581, red, Fx.lacquer);
    k.box(0, 3.806, 0, 16.362, 0.126, 5.586, white, Fx.lacquer);
    k.flat(0, 0.051, 0, 15.421, 4.327, 0x906750, Fx.deck);
    for (const n of [-1, 1]) {
      k.box(0, 3.452, 1.794 * n, 15.41, 0.131, 0.241, white, Fx.lamp);
      k.box(0, 3.451, 2.701 * n, 16.18, 0.14, 0.09, yellow, Fx.chrome);
    }
  });
  g.solid(0, 0, 16.284, 5.526, 0.399, 3.489);
  g.solid(-7.699, 0, 0.261, 4.422, 3.523);
}
function helmet(k: Kit, x: number, y: number, c: number) {
  k.oval(x, y + 0.093, 0, 0.442, 0.376, 0.463, c, Fx.lacquer, 14, 8, 0, 0, 0, 0.821);
  k.oval(x, y + 0.041, -0.021, 0.597, 0.085, 0.637, c, Fx.lacquer, 14, 7);
  k.oval(x, y + 0.172, 0, 0.089, 0.257, 0.426, c, Fx.lacquer, 12, 6);
  k.box(x, y + 0.193, 0.234, 0.163, 0.15, 0.032, iron, Fx.chrome);
  k.box(x, y + 0.191, 0.252, 0.091, 0.104, 0.026, gold, Fx.chrome, 0, 0, 0.785);
}
function aft(k: Kit) {
  k.box(0, 1.79, 0, 4.312, 3.544, 0.239, white, Fx.paint);
  k.box(0, 1.1, 0, 4.344, 2.102, 0.254, red, Fx.lacquer);
  k.box(0, 3.221, 0, 4.329, 0.571, 0.277, red, Fx.lacquer);
  k.box(0, 2.483, -0.117, 3.217, 0.654, 0.082, black, Fx.panel);
  k.local(0, 2.481, -0.167, PI, () => {
    raisedLetters(k, "PORT", -0.997, 0, 0.023, 0.247, cream, 1.09, Fx.lamp);
    raisedLetters(k, "5", 1.026, 0, 0.023, 0.332, yellow, 1, Fx.lamp);
  });
  for (const d of [-1, 1]) {
    const u = d * 1.723;
    k.post(u, 0.677, -0.228, 0.072, 2.773, steel, Fx.chrome, 8);
    k.post(u, 0.751, -0.22, 0.109, 0.171, yellow, Fx.chrome, 7);
    lifering(k, 0.978 * d, 1.28, -0.186, 0.497);
  }
  for (let j = -4; j <= 4; j++) k.box(0, 1.89 + j * 0.339, -0.221, 0.694, 0.058, 0.218, steel, Fx.chrome);
  for (const d of [-1, 1]) k.post(0.32 * d, 0.196, -0.223, 0.067, 3.331, cream, Fx.lacquer);
}
const gold = 0xffc64d;
function lockers(k: Kit) {
  k.box(0, 1.622, 0.259, 3.847, 2.985, 0.206, sea, Fx.panel);
  for (let i = 0; i <= 4; i++) k.box((i - 2) * 0.903, 1.631, 0.535, 0.073, 2.886, 0.671, steel, Fx.chrome);
  for (const y of [0.178, 0.623, 2.489, 3.099]) k.box(0, y, 0.611, 3.691, 0.079, 0.637, white, Fx.panel);
  k.box(0, 3.171, 0.736, 3.728, 0.053, 0.219, cream, Fx.lamp);
  for (let i = 0; i < 4; i++) {
    const u = (i - 1.5) * 0.903;
    k.local(u, 0, 0.615, 0, () => {
      const c = i === 0 ? red : i === 2 ? cream : yellow;
      helmet(k, 0, 2.618, c);
      for (const n of [-1, 1]) {
        k.post(0.156 * n, 0.223, 0, 0.127, 0.321, black, Fx.rubber, 9, 0.111);
        k.post(0.156 * n, 0.396, 0, 0.127, 0.074, yellow, Fx.chrome, 8);
        k.oval(0.156 * n, 0.284, 0.096, 0.256, 0.134, 0.424, black, Fx.rubber, 9, 6);
      }
      if (i % 2) {
        for (const n of [-1, 1]) {
          const x = n * 0.183;
          k.post(x, 0.739, 0, 0.172, 1.116, 0xf7ae2a, Fx.lacquer, 12);
          k.oval(x, 1.838, 0, 0.355, 0.357, 0.355, yellow, Fx.lacquer, 12, 7);
          for (const y of [0.736, 1.067, 1.618]) k.post(x, y, 0, 0.18, 0.136, black, Fx.rubber, 9);
          k.post(x, 1.971, 0, 0.084, 0.227, steel, Fx.chrome, 7);
          k.rod([x - 0.066, 2.133, 0], [x + 0.074, 2.133, 0], 0.062, red, Fx.lacquer, 7);
        }
      } else {
        k.box(0, 1.749, 0, 0.461, 1.198, 0.283, black, Fx.panel);
        for (const d of [-1, 1]) {
          k.box(0.314 * d, 1.941, 0.011, 0.149, 0.862, 0.269, black, Fx.panel, 0, 0, d * 0.12);
          k.box(0.326 * d, 1.733, 0.019, 0.174, 0.137, 0.278, yellow, Fx.lamp, 0, 0, d * 0.12);
        }
        for (const y of [1.303, 1.968]) k.box(0, y, 0.011, 0.473, 0.128, 0.294, yellow, Fx.lamp);
        k.box(0, 1.731, 0.147, 0.053, 1.174, 0.035, steel, Fx.chrome);
      }
    });
  }
}
function prow(k: Kit) {
  k.box(0, 0.704, 0, 4.323, 1.338, 0.217, red, Fx.lacquer);
  k.box(0, 1.336, 0, 4.332, 0.189, 0.321, white, Fx.lacquer);
  k.box(0, 3.311, 0, 4.271, 0.461, 0.287, red, Fx.lacquer);
  k.box(0, 3.092, 0, 4.329, 0.171, 0.603, white);
  k.box(0, 3.066, -0.147, 3.756, 0.104, 0.227, 0xffdb85, Fx.lamp);
  for (const d of [-1, 1]) {
    k.box(2.051 * d, 2.213, 0, 0.217, 1.819, 0.233, white);
    k.box(0.911 * d, 2.213, 0, 0.133, 1.812, 0.183, white);
    for (let i = 0; i < 3; i++) k.box(1.521 * d, 0.826 + 0.126 * i, -0.114, 0.812, 0.071, 0.084, black);
    k.box(1.613 * d, 1.287, -0.144, 0.36, 0.144, 0.069, 0xffd933, Fx.lamp);
  }
}
function helm(k: Kit) {
  k.box(0, 0.703, 0.539, 3.973, 1.328, 0.933, sea, Fx.panel);
  k.box(0, 1.271, 0.574, 4.071, 0.206, 1.057, iron, Fx.panel);
  for (const d of [-1, 1]) {
    const x = d * 1.181;
    k.local(x, 1.61, 0.523, 0, () => {
      k.box(0, 0, 0, 1.001, 0.753, 0.266, black, Fx.panel, -0.212);
      k.pitch(0, -0.212, () => {
        k.front(0, 0, 0.143, 0.899, 0.656, 0x042831);
        if (d === 1) {
          for (const r of [0.104, 0.192, 0.284]) k.ring(0, 0, 0.157, r, 0.007, 0x26e8a1, Fx.lamp, 18);
          k.box(0, 0, 0.161, 0.612, 0.008, 0.019, 0x72c090, Fx.lamp);
          k.box(0, 0, 0.169, 0.008, 0.634, 0.013, 0x83d18b, Fx.lamp);
          k.rod([0, 0, 0.18], [0.162, 0.214, 0.18], 0.011, cream, Fx.neon, 4);
          for (const u of [-0.132, 0.184])
            k.oval(u, 0.081 - 0.543 * u, 0.178, 0.039, 0.039, 0.037, gold, Fx.lamp, 6, 4);
        } else {
          for (let i = -5; i <= 5; i++) {
            const h = 0.065 + 0.357 * (0.5 + 0.5 * sin(1.93 * i));
            k.box(i * 0.068, -0.24 + h / 2, 0.166, 0.044, h, 0.021, i % 3 ? 0x50e9db : 0xffaa28, Fx.lamp);
          }
        }
      });
    });
    for (let i = -2; i <= 2; i++) k.post(x + 0.157 * i, 1.351, 0.951, 0.047, 0.071, i % 2 ? red : 0x29c332, Fx.lamp, 6);
    k.rod([1.825 * d, 1.294, 1.061], [1.825 * d, 1.621, 1.172], 0.036, steel, Fx.chrome, 6);
    k.oval(1.825 * d, 1.641, 1.183, 0.144, 0.128, 0.145, red, Fx.lacquer, 8, 5);
  }
  k.rod([0, 1.287, 0.673], [0, 1.266, 1.443], 0.139, steel, Fx.chrome, 9);
  k.ring(0, 1.269, 1.37, 0.418, 0.043, wood, Fx.woodgrain, 21);
  for (let i = 0; i < 8; i++) {
    const a = (TAU * i) / 8;
    k.rod([0, 1.269, 1.371], [0.511 * sin(a), 1.269 + 0.511 * cos(a), 1.371], 0.029, brass, Fx.chrome, 7);
    k.oval(0.501 * sin(a), 1.269 + 0.501 * cos(a), 1.371, 0.081, 0.081, 0.082, wood, Fx.lacquer, 7, 4);
  }
  k.oval(0, 1.27, 1.453, 0.199, 0.201, 0.044, yellow, Fx.chrome, 11, 6);
}
function chart(k: Kit) {
  k.box(0, 2.137, 0.223, 2.241, 1.341, 0.119, 0x408698, Fx.glass);
  k.box(0, 2.642, 0.303, 2.003, 0.288, 0.066, 0xe2cc7f, Fx.sand);
  k.box(-0.203, 2.503, 0.331, 0.163, 0.329, 0.061, 0xe2cc7f, Fx.sand);
  k.box(-0.323, 1.902, 0.312, 1.112, 0.418, 0.071, 0xf7dc8a, Fx.sand);
  k.box(-0.633, 2.234, 0.343, 0.044, 0.278, 0.052, cream);
  for (let j = -4; j <= 4; j++) {
    k.box(0, 2.123 + j * 0.146, 0.378, 2.124, 0.011, 0.024, 0x8ccfd4);
    k.box(j * 0.219, 2.177, 0.381, 0.012, 1.17, 0.026, 0x8ccfd4);
  }
  for (let i = 0; i < 8; i++)
    k.box(0.871 - 0.171 * i, 2.186 + 0.071 * sin(0.57 * i), 0.413, 0.087, 0.027, 0.022, red, Fx.lacquer);
  for (const d of [-1, 1]) k.oval(0.14 + d * 0.77, 2.179, 0.438, 0.09, 0.093, 0.096, red, Fx.lacquer, 7, 5);
  k.box(0, 1.161, 0.338, 2.436, 0.186, 0.683, wood, Fx.deck);
  k.local(0.641, 1.347, 0.347, -0.619, () => helmet(k, 0, 0, white));
  k.box(-0.446, 1.315, 0.361, 0.817, 0.088, 0.463, 0x1a6843, Fx.panel, 0, -0.161);
  k.box(-0.449, 1.323, 0.36, 0.824, 0.033, 0.468, cream, Fx.paint, 0, -0.161);
}
export function bridgeRoom(g: Grounds) {
  cabin(g);
  g.draw((k) => {
    k.local(-7.699, 0, 0, PI / 2, () => aft(k));
    k.local(7.699, 0, 0, -PI / 2, () => prow(k));
  });
  g.detail(-7.699, 0, 107, lockers, PI / 2);
  g.detail(7.699, 0, 132, helm, -PI / 2);
  g.detail(0, -side, 117, chart);
  g.detail(
    0,
    side,
    83,
    (k) => {
      for (const v of [-1, 1]) {
        k.post(1.015 * v, 0.061, 0.514, 0.171, 0.87, red, Fx.lacquer, 11);
        k.post(1.015 * v, 0.854, 0.519, 0.154, 0.176, red, Fx.lacquer, 8, 0.061);
        k.post(1.015 * v, 0.902, 0.513, 0.062, 0.234, black, Fx.chrome, 8);
        k.post(1.016 * v, 0.547, 0.516, 0.174, 0.239, white, Fx.lacquer, 9);
        k.box(1.015 * v, 1.131, 0.517, 0.257, 0.053, 0.073, yellow);
        k.box(0.493 * v, 2.111, 0.193, 0.811, 1.197, 0.081, red, Fx.lacquer);
        lifering(k, 0.493 * v, 2.123, 0.277, 0.351);
      }
    },
    PI,
  );
  g.detail(-5.912, 0.947, 84, (k) => k.local(0, 0.054, 0, 1.847, () => person(k, 57312, "stand", false, "crew")));
  g.solid(-5.912, 0.947, 0.578, 0.573, 1.941);
  g.solid(-7.021, 0, 0.981, 3.837, 3.244);
  g.solid(7.086, 0, 1.498, 4.369, 1.958);
  g.solid(7.693, 0, 0.283, 4.433, 3.629);
  g.solid(0, -side + 0.446, 2.448, 0.531, 1.326);
  for (const d of [-1, 1]) g.solid(d * 1.019, side - 0.49, 0.373, 0.395, 1.22);
  for (const x of [0, -5.288, 5.341]) g.lamp(x, 0, 7.681, 0xffda98, 0.362);
}
