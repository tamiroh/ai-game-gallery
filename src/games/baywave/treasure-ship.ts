import { Grounds } from "./grounds";
import { Fx, type Kit, type V } from "./kit";
import { TAU } from "./map";
import { raisedLetters } from "./raised-letters";
import { lantern, type Scenery } from "./scenery";

const { PI, cos, sin } = Math;
const indigo = 0x182c55,
  scarlet = 0xdb2525,
  golden = 0xffb31e,
  butter = 0xffe795,
  dark = 0x282238,
  sea = 0x087579;
const cedar = 0xab562e,
  white = 0xfff4d2;
const half = 7.575;
export function floatWagon(k: Kit, span: number, depth: number, color: number) {
  k.box(0, 0.152, 0, span + 1.361, 0.247, depth + 1.391, indigo, Fx.woodgrain);
  k.box(0, 0.32, 0, span + 1.123, 0.107, depth + 1.127, golden, Fx.chrome);
  k.box(0, 0.409, 0, span + 1.044, 0.116, depth + 1.071, cedar, Fx.woodgrain);
  k.box(0, 0.864, 0, span - 0.426, 0.917, depth - 0.851, dark, Fx.deck);
  k.box(0, 1.127, 0, span, 0.317, depth, color, Fx.woodgrain);
  k.box(0, 1.337, 0, span + 0.321, 0.113, depth + 0.368, indigo, Fx.lacquer);
  for (const d of [-1, 1]) {
    for (const u of [-0.317, 0, 0.317]) {
      const x = span * u;
      k.rod(
        [x, 1.036, d * (depth * 0.5 - 0.171)],
        [x, 1.036, d * (depth * 0.5 + 0.259)],
        0.582,
        indigo,
        Fx.lacquer,
        16,
      );
      k.rod(
        [x, 1.036, d * (depth * 0.5 + 0.253)],
        [x, 1.036, d * (depth * 0.5 + 0.279)],
        0.463,
        cedar,
        Fx.woodgrain,
        16,
      );
      k.rod([x, 1.036, d * (depth * 0.5 + 0.276)], [x, 1.036, d * (depth * 0.5 + 0.412)], 0.134, golden, Fx.chrome, 12);
      for (let j = 0; j < 4; j++)
        k.box(x, 1.036, d * (depth * 0.5 + 0.291), 0.854, 0.047, 0.029, golden, Fx.chrome, 0, 0, (j * PI) / 4);
    }
    k.box(0, 1.534, d * (depth * 0.5 - 0.127), span + 0.351, 0.298, 0.218, golden, Fx.lacquer);
    k.box(d * span * 0.5, 1.54, 0, 0.248, 0.295, depth + 0.145, golden, Fx.lacquer);
    for (let j = -3; j <= 3; j++) {
      const x = j * span * 0.143;
      k.box(x, 1.726, d * (depth * 0.5 - 0.031), 0.473, 0.467, 0.227, indigo, Fx.lacquer, 0, 0, 0.785);
      k.box(x, 1.73, d * (depth * 0.5 + 0.104), 0.29, 0.29, 0.061, butter, Fx.ricePaper, 0, 0, 0.785);
    }
  }
}
function prow(k: Kit) {
  k.local(6.365, 4.746, 0, 0, () => {
    k.oval(0.339, 0.504, 0, 1.739, 2.383, 1.554, golden, Fx.lacquer, 14, 8, 0, 0, -0.436);
    k.oval(1.021, 1.358, 0, 2.047, 1.559, 1.699, scarlet, Fx.ricePaper, 14, 9, 0, 0, 0.161);
    k.oval(1.892, 1.162, 0, 1.733, 0.781, 0.955, butter, Fx.lacquer, 13, 6, 0, 0, -0.158);
    k.oval(1.659, 0.968, 0, 1.693, 0.557, 0.971, golden, Fx.lacquer, 13, 6, 0, 0, -0.184);
    for (const d of [-1, 1]) {
      k.oval(1.283, 1.511, d * 0.754, 0.678, 0.623, 0.222, white, Fx.ricePaper, 11, 7, 0, 0, -0.118);
      k.oval(1.391, 1.5, d * 0.834, 0.371, 0.439, 0.172, dark, Fx.lacquer, 9, 6);
      k.oval(1.423, 1.596, d * 0.917, 0.107, 0.118, 0.044, white, Fx.lamp, 7, 4);
      k.oval(0.992, 1.889, d * 0.637, 1.239, 0.235, 0.32, golden, Fx.lacquer, 11, 6, 0, 0, -0.288);
      for (let i = 0; i < 4; i++) {
        k.oval(
          -0.697 - i * 0.163,
          0.26 + i * 0.243,
          d * 0.696,
          2.677,
          0.412,
          0.382,
          i % 2 ? indigo : sea,
          Fx.lacquer,
          12,
          6,
          0,
          0,
          -0.339 - i * 0.084,
        );
        k.oval(
          -0.846 - i * 0.16,
          0.269 + i * 0.224,
          d * 0.847,
          1.992,
          0.151,
          0.169,
          butter,
          Fx.ricePaper,
          11,
          5,
          0,
          0,
          -0.357 - i * 0.086,
        );
      }
    }
    for (let i = 0; i < 3; i++)
      k.oval(
        0.117 + i * 0.277,
        2.047 + i * 0.095,
        0,
        0.519,
        1.816 - 0.291 * i,
        0.354,
        i === 1 ? golden : scarlet,
        Fx.ricePaper,
        9,
        6,
        0,
        0,
        1.024 - 0.327 * i,
      );
  });
}
function ship(k: Kit) {
  floatWagon(k, 13.843, 4.663, scarlet);
  const width = (q: number) => (2.436 - 0.366 * q) * (1 - 0.839 * q * q * q * q);
  const edge = (u: number, v: number, d: number): V => {
    const q = u * 2 - 1;
    return [
      q * (half - 1.622 * (1 - v)),
      1.501 + v * (2.416 + 1.187 * q * q * q * q),
      d * width(q) * (0.547 + v * 0.453),
    ];
  };
  for (const d of [-1, 1]) {
    k.sheet(
      32,
      6,
      (u, v) => edge(u, v, d),
      (_, v) => (v < 0.415 ? sea : indigo),
      Fx.woodgrain,
    );
    for (const v of [0.381, 0.814, 0.983]) {
      for (let i = 0; i < 24; i++) {
        k.rod(
          edge(i / 24, v, d),
          edge((i + 1) / 24, v, d),
          v === 0.983 ? 0.133 : 0.073,
          v === 0.983 ? scarlet : golden,
          Fx.lacquer,
          7,
          undefined,
          false,
        );
      }
    }
    for (let j = -4; j <= 4; j++) {
      const pos = edge(0.5 + j * 0.087, 0.988, d);
      k.local(...pos, 0, () => {
        k.post(0, 0, 0, 0.083, 0.887, scarlet, Fx.lacquer);
        k.oval(0, 0.877, 0, 0.29, 0.278, 0.291, golden, Fx.chrome, 8, 5);
        if (j % 2 === 0) lantern(k, 0, 0.162, 0.368 * d, j % 4 === 0 ? 0xff923b : 0xff4f34, 0.374);
      });
      if (j < 4) {
        const next = edge(0.5 + (j + 1) * 0.087, 0.988, d);
        for (const h of [0.432, 0.716]) {
          k.rod(
            [pos[0], pos[1] + h, pos[2]],
            [next[0], next[1] + h, next[2]],
            0.067,
            h < 0.5 ? golden : scarlet,
            Fx.lacquer,
            6,
          );
        }
      }
    }
    for (const j of [-3, -2, -1, 0, 1, 2, 3]) {
      const p = edge(0.5 + j * 0.109, 0.59, d);
      k.rod([p[0], p[1], p[2]], [p[0], p[1], p[2] + 0.242 * d], 0.323, golden, Fx.chrome, 12);
      k.rod(
        [p[0], p[1], p[2] + 0.242 * d],
        [p[0], p[1], p[2] + 0.267 * d],
        0.249,
        j % 2 ? scarlet : butter,
        Fx.ricePaper,
        10,
      );
    }
    k.rod([d * 5.796, 1.511, 0], [d * 7.823, 5.311, 0], 0.416, scarlet, Fx.lacquer, 10, 0.524);
  }
  k.sheet(
    32,
    2,
    (u, v) => edge(u, 1, 2 * v - 1),
    () => cedar,
    Fx.deck,
  );
  k.box(-2.839, 4.75, 0, 3.414, 1.897, 3.43, scarlet, Fx.lacquer);
  for (const d of [-1, 1]) {
    k.box(-2.831, 4.858, 1.73 * d, 3.055, 1.136, 0.09, butter, Fx.ricePaper);
    for (let i = -4; i <= 4; i++) k.box(-2.831 + i * 0.338, 4.857, d * 1.809, 0.067, 1.226, 0.057, indigo);
    k.box(-2.831, 4.927, d * 1.805, 3.127, 0.084, 0.065, indigo);
    k.box(-2.873, 5.87, d * 1.12, 4.297, 0.198, 2.451, indigo, Fx.pantile, 0.281 * d);
    k.box(-2.879, 5.527, d * 2.25, 4.331, 0.147, 0.21, golden, Fx.chrome);
    k.rod([-6.493, 4.547, d * 0.931], [-7.367, 7.894, d * 0.93], 0.074, cedar, Fx.woodgrain);
    for (let i = 0; i < 3; i++)
      lantern(k, -7.261 + 0.178 * i, 7.522 - 0.77 * i, 0.931 * d, i % 2 ? 0xffc156 : 0xfc4a36, 0.258);
  }
  k.box(-2.864, 6.253, 0, 4.552, 0.214, 0.383, golden, Fx.chrome);
  prow(k);
}

function sail(k: Kit) {
  const mast = 0.432;
  k.post(mast, 3.864, 0, 0.204, 11.979, cedar, Fx.woodgrain, 10, 0.107);
  k.post(mast, 15.747, 0, 0.193, 0.352, scarlet, Fx.lacquer);
  k.oval(mast, 16.304, 0, 0.519, 0.574, 0.52, golden, Fx.chrome, 12, 7);
  for (const side of [-1, 1]) {
    k.rod([mast, 14.823, 0.019], [6.419 * side, 4.595, 0.287], 0.037, butter, Fx.woodgrain, 6);
    k.rod([mast, 13.123, 0], [4.227 * side, 4.471, side * 2.231], 0.039, indigo, Fx.woodgrain, 5);
  }
  const at = (u: number, v: number, n = 0): V => [
    mast + (u - 0.5) * (10.527 - 1.781 * v),
    6.936 + 7.752 * v + 0.196 * cos(u * TAU),
    0.327 + sin(PI * v) * (1.671 - 0.427 * (u - 0.5) ** 2) + 0.126 * sin(6 * PI * v) + n,
  ];
  k.sheet(
    29,
    32,
    (u, v) => at(u, v),
    (u) => (u < 0.054 || u > 0.946 ? scarlet : white),
    Fx.ricePaper,
  );
  for (let j = 0; j <= 6; j++) {
    const t = j / 6;
    for (let i = 0; i < 14; i++) {
      const u = (i - 0.5) / 13;
      k.rod(
        at(u, t, -0.172),
        at(u + 1 / 13, t, -0.172),
        j % 6 === 0 ? 0.109 : 0.061,
        cedar,
        Fx.woodgrain,
        7,
        undefined,
        false,
      );
    }
  }
  for (const d of [-1, 1]) {
    const edge = d === -1 ? 0 : 1;
    for (let j = 0; j < 24; j++)
      k.rod(at(edge, j / 24), at(edge, (j + 1) / 24), 0.052, indigo, Fx.paint, 6, 0.052, false);
    const sun = (a: number, r: number) => at(0.5 + 0.258 * cos(a) * r, 0.51 + 0.316 * sin(a) * r, 0.058 * d);
    for (let i = 0; i < 36; i++) {
      const a = (TAU * i) / 36,
        b = (TAU * (i + 1)) / 36;
      for (let m = 0; m < 9; m++) {
        const u = m / 9,
          v = (m + 1) / 9;
        const p = sun(a, u),
          q = sun(a, v),
          h = sun(b, v),
          j = sun(b, u);
        if (!m) {
          if (d > 0) k.tri(p, q, h, scarlet, Fx.ricePaper);
          else k.tri(h, q, p, scarlet, Fx.ricePaper);
        } else {
          if (d > 0) k.quad(p, q, h, j, scarlet, Fx.ricePaper);
          else k.quad(j, h, q, p, scarlet, Fx.ricePaper);
        }
      }
      if (i % 2 === 0) {
        const p = sun(a, 1.103),
          q = sun(a + 0.153, 1.103),
          v = sun(a + 0.076, 1.426);
        k.tri(q, p, v, golden, Fx.lacquer);
        k.tri(v, p, q, golden, Fx.lacquer);
      }
    }
    k.sheet(
      22,
      4,
      (u, v) => at(u, 0.218 - 0.071 * sin(PI * v) + 0.056 * sin(8.61 * u + v), 0.103 * d),
      () => indigo,
      Fx.ricePaper,
    );
    k.sheet(
      25,
      6,
      (u, v) => at(u, 0.163 - 0.071 * v + 0.051 * sin(9.416 * u + v + 0.757), 0.121 * d),
      () => sea,
      Fx.ricePaper,
    );
  }
  k.sheet(
    16,
    4,
    (u, v) => [mast - 4.577 * u, 15.893 - (1.156 - 0.649 * u) * v, 0.231 * u * sin(9.784 * u)],
    (u) => (u < 0.651 ? scarlet : golden),
    Fx.flag,
  );
}
export function treasureShip(s: Scenery) {
  const g = new Grounds(s, 5.071, 1413.536);
  g.draw((k) => {
    ship(k);
    sail(k);
    k.box(0, 1.517, 3.023, 6.282, 1.044, 0.177, scarlet, Fx.lacquer);
    k.box(0, 1.534, 3.137, 6.082, 0.877, 0.079, indigo, Fx.lacquer);
  });
  g.solid(0, 0.173, 15.297, 6.011, 4.641);
  g.detail(0, 0, 54, (k) => raisedLetters(k, "TREASURE SHIP", 0, 1.529, 3.201, 0.447, butter, 0.926, Fx.ricePaper));
  g.lamp(0, 2.531, 12.319, 0xffb430, 1.187);
  g.lamp(1.627, -2.271, 9.467, butter, 0.689);
  for (const d of [-1, 1]) {
    g.guest(d * 5.311, 4.217, d * 0.654, 0.032, "admire");
    g.seat(9.104 * d, -0.027, (d * PI) / 2);
  }
  g.guest(1.641, 4.866, 0.376, 0.033, "camera");
  g.finish(592);
}
