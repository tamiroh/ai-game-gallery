import { cover } from "./book-art";
import type { Grounds } from "./grounds";
import { Fx, type Kit, type V } from "./kit";
import { flyer, pot } from "./architecture";
import { books } from "./makers";
import { register } from "./workshop-floor";
import { person } from "./citizens";
import { star } from "./postcard";
import { raisedLetters } from "./raised-letters";
import { usedBooks } from "./square-sites";
const { sin, cos, PI } = Math;
const jade = 0x086360,
  patina = 0x268e78,
  algae = 0x153a42;
const white = 0xffedc7,
  mustard = 0xf4b448,
  red = 0xb63741,
  rose = 0xd35c5c,
  blue = 0x334786;
const oak = 0x8c4829,
  ink = 0x24213d,
  chocolate = 0x572d2d;
const yaw = PI / 2,
  stall = 4.872,
  root = 2.058;
const names = ["POETRY", "FICTION", "TRAVEL", "ART"];
const colors = [red, blue, patina, rose];
function badge(k: Kit) {
  k.rod([0, 0, -0.113], [0, 0, 0.126], 1.093, algae, Fx.lacquer, 29);
  k.ring(0, 0, 0.126, 1.052, 0.056, mustard, Fx.chrome, 34);
  k.rod([0, 0, 0.132], [0, 0, 0.147], 0.921, patina, Fx.washi, 29);
  k.oval(0, 0.184, 0.154, 1.289, 1.237, 0.37, ink, Fx.washi, 18, 10);
  for (const d of [-1, 1]) {
    k.rod([0.419 * d, 0.58, 0.214], [0.706 * d, 0.787, 0.153], 0.191, ink, Fx.washi, 8, 0.017);
    k.oval(0.284 * d, 0.244, 0.315, 0.557, 0.687, 0.231, white, Fx.lamp, 13, 8, 0, 0, d * 0.153);
    k.oval(0.253 * d, 0.223, 0.413, 0.299, 0.398, 0.117, ink, Fx.lacquer, 12, 7);
    k.oval(0.251 * d - 0.041, 0.274, 0.474, 0.104, 0.094, 0.062, white, Fx.lamp, 8, 5);
    const a: V = [0, -0.302, 0.411],
      b: V = [0.647 * d, -0.107, 0.441];
    k.quad(a, b, [b[0], b[1] - 0.473, 0.425], [0, -0.721, 0.411], red);
    k.quad([0, -0.721, 0.416], [b[0], b[1] - 0.473, 0.433], b, a, red);
    k.rod([0, -0.294, 0.411], [0.657 * d, -0.112, 0.441], 0.047, white, Fx.lamp);
  }
  k.rod([0, 0.123, 0.39], [0, -0.136, 0.47], 0.109, mustard, Fx.chrome, 7, 0.011);
  star(k, 0.273, -0.421, 0.469, 0.131, mustard, Fx.lamp, 5);
}
function awnings(k: Kit) {
  const half = 8.091,
    depth = 5.354;
  const arch = (t: number): V => [0, 3.691 + 1.728 * cos(t), depth * sin(t)];
  k.sheet(
    1,
    24,
    (u, v) => {
      const [, y, z] = arch((v - 0.5) * PI);
      return [half * (u * 2 - 1), y, z];
    },
    (_, v) => (Math.abs(v - 0.5) < 0.081 ? algae : jade),
    Fx.roof,
  );
  for (const d of [-1, 1]) {
    const end = d * half;
    const truss = (angle: number): V => {
      const [, y, z] = arch(angle);
      return [end, y, z];
    };
    for (let j = -10; j < 10; j++) {
      const a = truss((PI * j) / 20),
        b = truss((PI * (j + 1)) / 20);
      k.rod(a, b, 0.081, algae, Fx.lacquer, 6);
      if (j % 2 === 0) k.rod([end, 3.696, 0], a, 0.048, mustard, Fx.chrome, 7);
    }
    k.box(end, 3.653, 0, 0.181, 0.214, 2 * depth, algae);
    k.box(0, 3.655, d * depth, 2 * half, 0.211, 0.226, algae);
    k.box(0, 3.572, d * depth, 2 * half, 0.064, 0.244, mustard, Fx.chrome);
    for (const side of [-1, 1]) {
      for (const x of [2.287, 7.457]) {
        const u = x * side,
          v = d * 4.667;
        k.post(u, 0.031, v, 0.154, 3.659, jade, Fx.lacquer, 9, 0.119);
        k.post(u, 0.031, v, 0.218, 0.677, algae, Fx.lacquer, 8);
        k.post(u, 0.624, v, 0.224, 0.063, mustard, Fx.chrome, 8);
        k.post(u, 3.331, v, 0.167, 0.311, mustard, Fx.chrome, 9, 0.211);
        k.rod([u, 2.851, v], [u, 3.656, v - 1.19 * d], 0.059, jade, Fx.lacquer, 7);
      }
    }
    k.local(0, 0, 0, d > 0 ? 0 : PI, () => {
      k.box(0, 4.407, 4.981, 12.873, 1.133, 0.247, algae, Fx.lacquer);
      k.box(0, 4.391, 5.111, 12.719, 0.987, 0.034, mustard, Fx.chrome);
      k.box(0, 4.391, 5.14, 12.611, 0.918, 0.043, jade, Fx.lacquer);
      for (let j = 0; j < 32; j++) {
        const tint = j % 2 ? white : patina;
        const x = (j - 15.5) * 0.496;
        k.box(x, 3.347, 5.392, 0.497, 0.126, 1.353, tint, Fx.washi, 0.43);
        k.box(x, 2.947, 6.011, 0.496, 0.256, 0.064, tint, Fx.washi);
        k.oval(x, 2.823, 6.011, 0.498, 0.289, 0.066, tint, Fx.washi, 12, 5, 0, 0, 0, 0.741);
      }
    });
  }
  for (let i = -3; i <= 3; i++) {
    const x = i * 2.426;
    for (let j = -8; j < 8; j++) {
      const [, a, b] = arch((j * PI) / 16),
        [, c, d] = arch(((j + 1) * PI) / 16);
      k.rod([x, a, b], [x, c, d], 0.071, patina, Fx.lacquer, 6);
    }
  }
  k.box(0, 5.48, 0, 16.316, 0.209, 0.439, algae, Fx.panel);
  k.box(0, 5.576, 0, 16.325, 0.042, 0.452, mustard, Fx.chrome);
  for (const f of [-1, 1]) {
    k.post(f * 8.087, 5.43, 0, 0.142, 0.47, algae, Fx.lacquer, 7, 0.079);
    k.oval(f * 8.087, 5.897, 0, 0.301, 0.355, 0.301, mustard, Fx.lamp, 10, 6);
  }
}
function signage(k: Kit) {
  for (const d of [-1, 1])
    k.local(0, 0, 0, d < 0 ? PI : 0, () => {
      raisedLetters(k, "NIGHT OWL", -3.669, 4.39, 5.187, 0.507, white, 1.058, Fx.lamp);
      raisedLetters(k, "BOOKS", 3.579, 4.39, 5.187, 0.529, white, 1.204, Fx.lamp);
      k.local(0, 4.791, 5.294, 0, () => badge(k));
      for (const a of [-1, 1]) {
        star(k, 3.612 + 1.924 * a, 4.398, 5.191, 0.229, mustard, Fx.lamp);
        const x = stall * a;
        for (const z of d > 0 ? [0, 2.224] : [2.224]) {
          k.box(x, 3.587, z, 3.781, 0.073, 0.279, white, Fx.lamp);
        }
        if (d < 0) continue;
        k.post(1.294 * a, 3.08, 0, 0.034, 1.93, algae, Fx.chrome);
        k.oval(1.294 * a, 3.077, 0, 0.383, 0.651, 0.383, 0xffd585, Fx.lamp, 10, 7);
        k.post(1.294 * a, 3.291, 0, 0.282, 0.144, chocolate, Fx.lacquer, 8, 0.104);
      }
    });
}

function bookcase(k: Kit, c: number) {
  k.box(0, 1.536, 0.034, 4.74, 3.039, 0.161, chocolate, Fx.woodgrain);
  for (let j = 0; j < 6; j++) k.box(0, 0.181 + j * 0.461, 0.302, 4.645, 0.041, 0.459, oak, Fx.woodgrain);
  for (const x of [-2.317, 0, 2.317]) {
    k.box(x, 1.546, 0.261, 0.093, 3.081, 0.561, oak, Fx.woodgrain);
  }
  k.box(0, 2.818, 0.462, 4.713, 0.618, 0.213, c, Fx.panel);
  k.box(0, 2.511, 0.469, 4.814, 0.067, 0.266, mustard, Fx.chrome);
  k.box(0, 3.128, 0.469, 4.814, 0.066, 0.266, mustard, Fx.chrome);
  k.box(0, 0.449, 2.465, 4.661, 0.87, 0.878, c, Fx.panel);
  k.box(0, 0.147, 2.493, 4.684, 0.174, 0.893, chocolate, Fx.woodgrain);
  k.box(0, 0.853, 2.511, 4.692, 0.103, 0.912, oak, Fx.woodgrain);
}
function covers(k: Kit, i: number) {
  const color = colors[i];
  for (let j = -2; j <= 2; j++) {
    const x = j * 0.776;
    if (i === 0 && j === -2) {
      register(k, x, 0.906, 2.611);
      continue;
    }
    const n = i * 5 + j + 2;
    const tint = [color, ink, algae, chocolate][n % 4];
    const w = 0.463 + 0.058 * (n % 3),
      h = 0.657 + 0.039 * (n % 4);
    k.local(x, 0.917 + 0.5 * h, 2.633, 0, () =>
      k.pitch(0, -0.238, () => {
        k.box(0, 0, 0, w, h, 0.109, tint, Fx.washi);
        k.box(0.021, 0, 0.006, w - 0.031, h - 0.032, 0.076, white, Fx.washi);
        k.box(-w * 0.453, 0, 0.061, 0.041, h, 0.014, mustard, Fx.chrome);
        k.local(0.024, 0, 0.069, 0, () => cover(k, n, w - 0.101, h - 0.066));
      }),
    );
    k.box(x, 0.934, 2.792, w + 0.132, 0.066, 0.107, oak, Fx.woodgrain);
    k.front(x, 0.961, 2.852, 0.227, 0.107, white, Fx.washi);
    k.front(x, 0.963, 2.857, 0.113, 0.028, red, Fx.washi);
  }
  for (const f of [-1, 1]) {
    k.box(f * 1.797, 0.542, 2.943, 0.153, 0.418, 0.047, mustard, Fx.chrome);
    star(k, f * 1.396, 0.547, 2.944, 0.143, white, Fx.chrome, 5);
    star(k, f * 1.686, 2.826, 0.589, 0.148, mustard, Fx.lamp, 4);
  }
  raisedLetters(k, names[i], 0, 2.805, 0.586, 0.281, white, 1.166, Fx.lamp);
  raisedLetters(k, "USED BOOKS", 0, 0.546, 2.953, 0.184, white, 1.063, Fx.chrome);
  k.local((i % 2 ? -1 : 1) * 1.143, 0.038, 1.291, PI, () => person(k, 733 + i * 53, "serve"));
}
function returns(k: Kit, i: number) {
  k.box(0, 1.428, -0.137, 4.711, 2.691, 0.102, algae, Fx.panel);
  k.box(0, 1.427, -0.199, 4.571, 2.571, 0.031, oak, Fx.woodgrain);
  for (let j = -1; j <= 1; j++) {
    const x = j * 1.311;
    k.box(x, 1.537, -0.237, 1.142, 1.744, 0.079, chocolate, Fx.woodgrain);
    k.local(x, 1.54, -0.28, PI, () => {
      k.front(0, 0, 0, 1.08, 1.638, white, Fx.washi);
      flyer(k, 0, 0, 0.018, 0.924, 1.42, 21 - (3 * i + j));
      k.front(0, -0.961, 0, 0.716, 0.148, chocolate, Fx.washi);
      k.front(0, -0.963, 0.012, 0.445, 0.042, mustard, Fx.chrome);
    });
  }
}
export function usedBookMarket(g: Grounds) {
  const x = usedBooks.x - g.x,
    z = usedBooks.z - g.z;
  g.draw((k) =>
    k.local(x, 0, z, yaw, () => {
      k.flat(0, 0.023, 0, 16.04, 10.878, algae, Fx.tile);
      k.flat(0, 0.029, 0, 15.752, 10.57, 0xbc8252, Fx.deck);
      k.flat(0, 0.036, 0, 3.593, 10.134, red, Fx.wicker);
      for (const side of [-1, 1]) {
        k.flat(1.603 * side, 0.042, 0, 0.083, 10.141, mustard, Fx.wicker);
        k.flat(1.48 * side, 0.043, 0, 0.047, 10.141, white, Fx.wicker);
      }
      awnings(k);
    }),
  );
  g.detail(x, z, 149, signage, yaw);
  for (let i = 0; i < 4; i++) {
    const d = i < 2 ? 1 : -1,
      f = i % 2 ? 1 : -1;
    const u = x + root * d,
      v = z - stall * f;
    const a = d * yaw;
    g.draw((k) => k.local(u, 0, v, a, () => bookcase(k, colors[i])));
    g.detail(
      u,
      v,
      116,
      (k) => {
        covers(k, i);
        returns(k, i);
      },
      a,
    );
    g.detail(
      u,
      v,
      53,
      (k) => {
        for (let j = 0; j < 5; j++)
          for (const side of [-1, 1]) {
            books(k, 1.147 * side, 0.207 + 0.461 * j, 0.332, 17, 671 + i * 621 + j * 43 + side);
          }
      },
      a,
    );
    for (const value of [2.287, 7.457]) g.solid(x + d * 4.667, z - value * f, 0.411, 0.414, 3.58);
    g.solid(u + 0.154 * d, v, 0.836, 4.751, 3.176);
    g.solid(u + 2.489 * d, v, 0.917, 4.715, 1.673);
    g.solid(u + 1.291 * d, v - 1.143 * d * (i % 2 ? -1 : 1), 0.574, 0.572, 1.763);
    g.lamp(u + 1.634 * d, v, 8.017, 0xffcd7d, 0.581);
    const p = x + 5.483 * d,
      b = z + 7.517 * f;
    g.detail(p, b, 96, (k) => pot(k, 0, 0, 0, 0.959, 816 + i * 38, true));
    g.solid(p, b, 0.794, 0.824, 1.218);
  }
  g.lamp(x, z, 7.67, 0xffb361, 0.402);
}
