import type { Grounds } from "./grounds";
import { type Kit, Fx, type V } from "./kit";
import { TAU } from "./map";
import { raisedLetters } from "./raised-letters";
import { person } from "./citizens";
import { Vapour } from "./steam";
import { prepareCounter } from "./festival-food";
import { Menu } from "./summer-menu";
import { register } from "./workshop-floor";
import { captain } from "./captain-tako";

const { PI, sin, cos } = Math;
const navy = 0x103363,
  blue = 0x137091,
  aqua = 0x30ada9,
  cream = 0xffe5ad;
const red = 0xe23d25,
  orange = 0xec752c,
  amber = 0xffbf47,
  cedar = 0xa35631;
const rust = 0x843d30,
  steel = 0x415260;
const length = 14.686,
  angle = PI / 2;
const x = -11.435,
  z = -0.731;
function hull(u: number, v: number, side: number): V {
  const t = 2 * u - 1;
  const turn = Math.max(0, (t - 0.446) / 0.554);
  const width = 2.57 - 0.241 * t * t - 1.983 * turn ** 1.642;
  return [
    length * (0.5 * t) + (0.522 + 0.249 * t) * (v - 1) * t,
    0.186 + (0.931 + 0.647 * turn ** 2 + 0.124 * t * t) * v,
    side * width * (0.523 + 0.477 * Math.pow(v, 0.391)),
  ];
}
function boat(k: Kit) {
  const n = 31;
  const colors = [red, cream, navy, blue, amber];
  const edge = [0, 0.318, 0.448, 0.784, 0.939, 1];
  for (const d of [-1, 1]) {
    for (let j = 0; j < 5; j++) {
      const start = edge[j],
        end = edge[j + 1];
      k.sheet(
        n,
        2,
        (u, v) => hull(u, start + v * (end - start), d),
        () => colors[j],
        j === 4 ? Fx.chrome : Fx.lacquer,
        2,
        12,
        1,
      );
    }
    for (let i = 0; i < n; i++)
      k.rod(hull(i / n, 1, d), hull((i + 1) / n, 1, d), 0.068, cedar, Fx.woodgrain, 7, 0.071, false);
    for (let i = 0; i < 6; i++) {
      const a = hull(0.087 + i * 0.135, 0.533, d);
      const b = hull(0.087 + i * 0.135, 1, d);
      k.rod([b[0], b[1], b[2]], [a[0], a[1], a[2] + d * 0.227], 0.031, cream, Fx.wicker, 6);
      k.ring(a[0], a[1], a[2] + d * 0.209, 0.321, 0.107, i % 2 ? orange : steel, i % 2 ? Fx.lacquer : Fx.rubber, 15);
      if (i % 2 === 1)
        for (let l = 0; l < 4; l++) {
          const p = (t: number): V => [a[0] + 0.324 * sin(t), a[1] + 0.324 * cos(t), a[2] + d * 0.209];
          k.rod(p((l * PI) / 2 - 0.196), p((l * PI) / 2 + 0.196), 0.113, cream, Fx.paint, 9);
        }
    }
  }
  const deck = (a: number, b: number, c: number, d: number) => {
    k.sheet(
      Math.ceil(n * (b - a)),
      2,
      (u, v) => hull(a + u * (b - a), 1, c + v * (d - c)),
      () => 0xbc7951,
      Fx.deck,
      2,
      19 * (b - a),
      2 * (d - c),
    );
  };
  deck(0, 0.216, -1, 1);
  deck(0.784, 1, -1, 1);
  deck(0.216, 0.784, -1, -0.475);
  deck(0.216, 0.784, 0.716, 1);
  k.box(0, 0.311, 0, 8.524, 0.153, 3.848, cedar, Fx.deck);
  for (const d of [-1, 1]) k.box(4.146 * d, 0.811, 0.316, 0.207, 0.771, 3.193, blue, Fx.woodgrain);
  k.sheet(
    n,
    1,
    (u, v) => hull(u, 0, 2 * v - 1),
    () => rust,
    Fx.paint,
    2,
  );
  for (const end of [0, 1]) {
    k.sheet(
      6,
      3,
      (a, b) => hull(end, b, 2 * a - 1),
      () => (end ? blue : navy),
      Fx.panel,
    );
    k.rod(hull(end, 1, -1), hull(end, 1, 1), 0.078, cream, Fx.chrome, 8);
  }
  for (const u of [-5.923, -2.621, 1.286, 4.793]) {
    k.box(u, 0.173, 0, 0.553, 0.301, 4.841, cedar, Fx.woodgrain);
    for (const d of [-1, 1]) {
      k.box(u, 0.151, d * 2.524, 0.624, 0.241, 0.702, steel, Fx.panel);
      k.box(u, 0.367, d * 2.247, 0.478, 0.769, 0.328, cedar, Fx.woodgrain, -d * 0.632);
    }
  }
  for (const d of [-1, 1]) {
    k.post(-6.931, 1.252, d * 1.973, 0.069, 1.086, cream, Fx.paint, 7);
    for (const y of [1.916, 2.218]) k.rod([-6.931, y, d * 1.973], [-6.931, y, 0], 0.034, cream, Fx.paint, 7);
    k.post(5.727, 1.307, d * 1.877, 0.061, 1.438, navy, Fx.paint, 7);
    k.rod([5.727, 2.692, d * 1.877], [7.381, 2.931, 0], 0.052, cream, Fx.chrome, 8);
    k.oval(5.727, 2.74, d * 1.873, 0.217, 0.336, 0.208, d === 1 ? red : aqua, Fx.lamp, 9, 6);
  }
  k.post(7.36, 1.703, 0, 0.081, 1.264, cream, Fx.paint, 8);
}
function cabin(k: Kit) {
  k.box(0, 2.04, -1.243, 8.611, 2.116, 0.374, navy, Fx.panel);
  k.box(0, 2.317, -1.448, 8.297, 1.127, 0.173, blue, Fx.panel);
  for (const d of [-1, 1]) {
    for (const s of [-1, 1]) {
      k.post(d * 4.251, 1.053, s * 1.839, 0.111, 2.223, navy, Fx.paint, 8);
      k.post(d * 4.251, 1.197, s * 1.839, 0.129, 0.156, amber, Fx.lacquer, 9);
      k.rod([d * 4.251, 2.379, s * 1.846], [d * 3.639, 3.124, s * 1.846], 0.057, blue, Fx.paint, 6);
    }
    k.box(d * 4.106, 1.607, -0.974, 0.183, 0.942, 1.019, cream, Fx.panel);
    k.box(0, 3.211, d * 2.462, 9.709, 0.332, 0.132, cream, Fx.lacquer);
  }
  k.box(0, 3.116, 0, 9.547, 0.263, 4.874, blue, Fx.panel);
  k.box(0, 3.291, 0, 9.837, 0.197, 5.142, red, Fx.roof);
  k.box(0, 3.428, 0.102, 6.167, 0.224, 4.216, navy, Fx.panel);
  k.post(0, 3.466, 0.112, 1.412, 1.231, blue, Fx.panel, 20, 0.864);
  k.post(0, 4.627, 0.112, 1.044, 0.218, amber, Fx.lacquer, 20, 1.251);
  k.post(0, 4.11, 0.112, 1.21, 0.131, cream, Fx.lamp, 20, 1.153);
  for (const d of [-1, 1]) {
    k.local(0, 0, 0, d > 0 ? 0 : PI, () => {
      k.box(0, 3.339, 2.598, 7.524, 0.938, 0.237, navy, Fx.panel);
      for (const f of [-1, 1]) {
        k.box(0, 3.339 + f * 0.452, 2.684, 7.591, 0.081, 0.161, amber, Fx.lacquer);
        k.oval(f * 3.481, 3.341, 2.773, 0.198, 0.193, 0.059, cream, Fx.lamp);
      }
      raisedLetters(k, d > 0 ? "CAPTAIN TAKO" : "TAKOYAKI", 0, 3.351, 2.775, 0.468, cream, 1.085, Fx.lamp);
    });
  }
}
export function takoBoat(g: Grounds) {
  const steam = new Vapour();
  g.draw((k) =>
    k.local(x, 0, z, angle, () => {
      boat(k);
      cabin(k);
    }),
  );
  g.detail(
    x,
    z,
    101,
    (k) => {
      meals(k);
      fittings(k);
    },
    angle,
  );
  steam.add(g.x + x + 2.249, 1.603, g.z + z, 0.347, 45, 0.639, 3.814);
  const smoke = steam.finish(g.s);
  const mascot = captain(g, x + 0.119, z);
  g.solid(x, z + 0.65, 5.159, 12.161, 3.331);
  g.solid(x + 2.794, z, 0.422, 8.209, 1.405);
  g.solid(x, z - 6.369, 3.004, 1.754, 2.742);
  g.solid(x, z + 7.074, 4.557, 0.68, 2.03);
  g.lamp(x + 3.098, z, 11.79, 0xffcb8d, 0.621);
  g.lamp(x - 3.126, z + 1.742, 10.5, 0xa5e7f0, 0.44);
  return (t: number) => {
    mascot(t);
    smoke.visible =
      (g.s.view.camera.position.x - g.x - x) ** 2 + (g.s.view.camera.position.z - g.z - z) ** 2 < 116 ** 2;
  };
}
function marker(k: Kit, c: number) {
  k.post(0, -0.41, 0, 0.147, 0.806, navy, Fx.paint, 9);
  k.oval(0, 0, 0, 0.534, 0.753, 0.533, c, Fx.washi, 14, 9, 0, 0, 0, 0.756);
  for (const y of [-0.278, -0.219, 0, 0.218, 0.276]) {
    k.post(0, y, 0, 0.273 - 0.883 * y * y, 0.036, y ? cream : amber, Fx.lamp, 13);
  }
}
function meals(k: Kit) {
  k.box(0, 0.934, 2.227, 8.161, 0.681, 0.996, blue, Fx.panel);
  k.box(0, 1.223, 2.176, 8.188, 0.153, 1.177, cedar, Fx.woodgrain);
  k.box(0, 1.266, 2.751, 8.287, 0.109, 0.128, amber, Fx.lacquer);
  k.local(0, 0.226, 1.473, 0, () => prepareCounter(k, Menu.Tako));
  register(k, -3.247, 1.305, 2.134);
  for (const d of [-1, 1]) {
    k.box(d * 3.002, 1.792, -0.969, 1.781, 0.869, 0.113, cream, Fx.woodgrain);
    k.box(d * 3.002, 1.773, -0.901, 1.647, 0.721, 0.047, blue, Fx.lacquer);
    raisedLetters(k, d > 0 ? "6 PCS" : "SAUCE", d * 3.002, 1.787, -0.841, 0.191, cream, 1.168, Fx.lamp);
    k.local(3.893 * d, 2.331, 2.341, 0, () => marker(k, red));
    k.post(3.893 * d, 2.723, 2.341, 0.029, 0.31, amber, Fx.chrome, 5);
  }
  k.box(0, 1.514, -0.812, 3.858, 0.108, 0.498, cedar, Fx.woodgrain);
  for (let j = 0; j < 9; j++) {
    const x = (j - 4) * 0.382;
    k.post(x, 1.571, -0.741, 0.099, 0.243, j % 2 ? cream : red, Fx.lacquer, 10);
    k.post(x, 1.811, -0.741, 0.089, 0.127, amber, Fx.chrome, 9, 0.034);
    k.post(x, 1.614, -0.741, 0.112, 0.094, blue, Fx.paint, 9);
  }
  k.box(0, 2.887, 0.938, 6.216, 0.061, 0.182, cream, Fx.lamp);
  for (let i = 0; i < 11; i++) {
    const u = (i - 5) * 0.675;
    const b = 2.382 + 0.067 * sin(i * 2.236);
    k.box(u, b + 0.28, 1.992, 0.636, 0.539, 0.071, i % 2 ? red : navy, Fx.silk, -0.114);
    k.ring(u, b + 0.271, 2.052, 0.149, 0.027, cream, Fx.washi, 12);
    k.oval(u, b + 0.282, 2.067, 0.136, 0.126, 0.062, amber, Fx.lamp, 8, 5);
  }
  k.local(-0.664, 0.389, 0.973, PI - 0.062, () => person(k, 8781, "serve"));
  k.local(-2.513, 0.389, 1.127, PI + 0.117, () => person(k, 779, "serve"));
  k.local(1.612, 0.389, 0.772, PI + 0.313, () => person(k, 11846, "serve"));
  for (let i = 0; i < 2; i++) {
    const u = 3.011 + sin(i * 1.731) * 0.051,
      v = 1.951 + i * 0.496;
    k.local(u, 1.313, v, 0.043 * i, () => {
      k.box(0, 0.021, 0, 0.813, 0.034, 0.447, cream, Fx.woodgrain);
      for (let j = 0; j < 6; j++) {
        const x = ((j % 3) - 1) * 0.207,
          z = j < 3 ? -0.103 : 0.103;
        k.oval(x, 0.114, z, 0.194, 0.17, 0.198, 0xca6632, Fx.paint, 10, 7);
        k.oval(x, 0.159, z, 0.181, 0.092, 0.178, 0x8a2d1e, Fx.lacquer, 10, 6);
        for (let m = -1; m <= 1; m++) {
          k.rod(
            [x - 0.068, 0.197, z + m * 0.036 - 0.031],
            [x + 0.059, 0.214, z + m * 0.036 + 0.034],
            0.012,
            cream,
            Fx.washi,
            5,
          );
        }
        k.box(x - 0.017, 0.223, z + 0.013, 0.047, 0.022, 0.044, 0x549e4d, Fx.leaf);
      }
      for (const d of [-1, 1]) {
        k.box(0.393 * d, 0.082, 0, 0.138, 0.037, 0.446, cream, Fx.woodgrain, 0, 0, d * 0.744);
        k.box(0, 0.075, 0.217 * d, 0.796, 0.032, 0.114, cream, Fx.woodgrain, -d * 1.116);
      }
    });
  }
}
function hatch(k: Kit, x: number) {
  k.rod([x, 2.181, 1.508], [x, 2.181, 1.653], 0.56, navy, Fx.paint, 22);
  k.rod([x, 2.181, 1.637], [x, 2.181, 1.672], 0.413, 0x0a586d, Fx.glass, 22);
  k.ring(x, 2.181, 1.672, 0.459, 0.064, amber, Fx.chrome, 21);
  for (let j = 0; j < 8; j++) {
    const a = (TAU * j) / 8;
    k.oval(x + 0.471 * cos(a), 2.181 + 0.471 * sin(a), 1.736, 0.066, 0.066, 0.047, cream, Fx.lamp, 7, 4);
  }
}
function wave(k: Kit) {
  const wave = (u: number, v: number): V => [
    4.481 * (u - 0.5),
    1.737 + 0.099 * v + 0.1 * sin(27 * u) + 0.127 * sin(8 * u),
    1.825,
  ];
  for (let j = 0; j < 4; j++) {
    k.sheet(
      44,
      1,
      (u, v) => wave(u, j + v),
      () => (j % 2 ? blue : j === 2 ? aqua : cream),
      Fx.washi,
      1,
    );
  }
  for (let i = 0; i < 6; i++) {
    const y = 2.466 + 0.143 * sin(i * 1.543),
      x = -1.734 + i * 0.473;
    k.local(x, y, 1.794, -0.086, () => {
      k.oval(0, 0, 0, 0.379, 0.129, 0.107, i % 2 ? amber : cream, Fx.chrome, 9, 5, 0, 0, 0.417);
      k.oval(0.11, 0.063, 0.049, 0.038, 0.038, 0.028, navy, Fx.paint, 6, 4);
      for (const d of [-1, 1])
        k.oval(
          -0.176,
          -0.071,
          0.01,
          0.167,
          0.07,
          0.054,
          i % 2 ? amber : cream,
          Fx.chrome,
          7,
          4,
          0,
          0,
          0.417 + 0.493 * d,
        );
    });
  }
}
function fittings(k: Kit) {
  k.local(0, 0, 0, PI, () => {
    k.box(0, 2.137, 1.588, 4.714, 1.503, 0.126, navy, Fx.panel);
    k.box(0, 2.137, 1.666, 4.568, 1.389, 0.081, blue, Fx.lacquer);
    k.rod([1.224, 2.133, 1.703], [1.224, 2.133, 1.762], 0.591, 0xff6848, Fx.washi, 24);
    for (let i = 0; i < 12; i++) {
      const a = (i * PI) / 10;
      const p = (f: number): V => [1.224 + f * cos(a), 2.133 + f * sin(a), 1.774];
      k.rod(p(0.416), p(0.591), 0.022, amber, Fx.chrome, 6);
    }
    wave(k);
    for (const d of [-1, 1]) {
      hatch(k, 3.313 * d);
      k.box(0, 2.139 + 0.708 * d, 1.815, 4.64, 0.077, 0.102, amber, Fx.chrome);
      k.local(2.583 * d, 2.437, 1.871, 0, () => marker(k, aqua));
      k.post(2.583 * d, 2.833, 1.871, 0.027, 0.219, amber, Fx.chrome, 5);
      k.box(2.312 * d, 2.133, 1.816, 0.076, 1.465, 0.107, amber, Fx.chrome);
      k.post(d * 3.812, 1.152, 2.297, 0.089, 0.581, navy, Fx.paint, 8);
      k.box(0, 1.394 + d * 0.209, 2.315, 7.698, 0.068, 0.072, cream, Fx.paint);
    }
  });
  for (const d of [-1, 1]) {
    const x = d * 5.422;
    const h = d > 0 ? 1.351 : 1.217;
    k.post(x, h - 0.137, -0.105, 0.461, 0.177, navy, Fx.panel, 12);
    k.post(x, h, -0.105, 0.252, 0.527, steel, Fx.chrome, 9);
    k.rod([x - 0.434, h + 0.429, -0.105], [x + 0.434, h + 0.429, -0.105], 0.081, navy, Fx.chrome, 9);
    for (let j = 0; j < 4; j++) {
      const p = (i: number): V => [
        x + 0.341 * cos((i * PI) / 8),
        h + 0.062 + j * 0.083,
        -0.105 + 0.353 * sin((i * PI) / 8),
      ];
      for (let i = 0; i < 16; i++) k.rod(p(i), p(i + 1), 0.049, cream, Fx.wicker, 6, 0.049, false);
    }
    k.box(x, 1.525, -1.096, 1.01, 0.566, 0.648, cedar, Fx.deck);
    k.box(x, 1.833, -1.093, 1.083, 0.097, 0.702, rust, Fx.woodgrain);
    for (const f of [-1, 1]) {
      k.box(x + 0.379 * f, 1.534, -1.09, 0.062, 0.645, 0.677, amber, Fx.chrome);
    }
  }
}
