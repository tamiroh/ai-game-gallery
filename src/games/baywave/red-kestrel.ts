import { Fx, type Kit, type V } from "./kit";
import { paint } from "./comet-floor";
import { pipe } from "./wind-up";
import { star } from "./postcard";
import { numberPlate } from "./speedway";

const { PI, cos, sin } = Math;
const tau = PI * 2;
const { brass, silver, ink, cream, navy } = paint;
const crimson = 0xc71026,
  scarlet = 0xe82127,
  oxide = 0x901322;
const leather = 0x824126,
  seat = 0x6b2431;
export function wireWheel(k: Kit, r: number, tint: number) {
  k.scale(r, () => {
    k.sheet(
      36,
      14,
      (u, v) => {
        const a = u * tau,
          b = v * tau,
          q = 0.843 + 0.159 * cos(b);
        return [cos(a) * q, sin(a) * q, 0.218 * sin(b)];
      },
      () => 0x242333,
      Fx.rubber,
      1,
    );
    k.ring(0, 0, 0, 0.713, 0.078, tint, Fx.lacquer, 36);
    for (const d of [-1, 1]) {
      k.ring(0, 0, 0.153 * d, 0.753, 0.037, silver, Fx.chrome, 32);
      k.ring(0, 0, 0.217 * d, 0.854, 0.019, cream, Fx.paint, 32);
      for (let i = 0; i < 18; i++) {
        const a = (PI * (i + d * 0.25)) / 9;
        const b = a + d * 0.476;
        k.rod(
          [0.18 * cos(a), 0.18 * sin(a), d * 0.186],
          [0.718 * cos(b), 0.718 * sin(b), 0.053 * d],
          0.013,
          silver,
          Fx.chrome,
          5,
          undefined,
          false,
        );
      }
    }
    k.rod([0, 0, -0.211], [0, 0, 0.208], 0.213, tint, Fx.lacquer, 18);
    k.rod([0, 0, 0.194], [0, 0, 0.249], 0.19, brass, Fx.chrome, 18);
    k.rod([0, 0, 0.239], [0, 0, 0.31], 0.121, silver, Fx.chrome, 6);
    k.rod([-0.071, -0.261, 0.236], [0.063, 0.266, 0.236], 0.047, silver, Fx.chrome, 7);
  });
}
export function headlamp(k: Kit, r: number) {
  k.scale(r, () => {
    k.oval(0, 0, 0.326, 1.979, 1.979, 2.381, brass, Fx.chrome, 17, 9);
    k.rod([0, 0, -0.462], [0, 0, -0.096], 1, silver, Fx.chrome, 22);
    k.rod([0, 0, -0.586], [0, 0, -0.458], 0.913, brass, Fx.chrome, 22);
    k.oval(0, 0, -0.538, 1.643, 1.643, 0.639, 0xffd88d, Fx.lamp, 18, 9);
    for (let i = -3; i <= 3; i++) {
      const x = 0.214 * i;
      const y = Math.sqrt(0.774 * 0.774 - x * x);
      k.rod([x, y, -0.679], [x, -y, -0.679], 0.026, 0xe9ca9b, Fx.chrome, 5);
    }
  });
}

function front(k: Kit) {
  const nose = (u: number, v: number, t = 0.001): V => {
    const a = v * tau;
    const c = cos(a),
      s = sin(a);
    const rx = (0.52 + 0.144 * u + t) * Math.sign(s) * Math.abs(s) ** 0.618;
    const y = 0.947 + (0.547 + 0.117 * u + t) * Math.sign(c) * Math.abs(c) ** 0.637;
    return [rx, y, u * 2.098 - 2.173];
  };
  k.sheet(14, 32, nose, (_, v) => (Math.abs(sin(v * tau)) < 0.145 ? cream : scarlet), Fx.lacquer, 1);
  for (const u of [0.224, 0.811]) {
    k.sheet(
      3,
      28,
      (a, b) => nose(u + 0.036 * a, b, 0.012),
      () => leather,
      Fx.lacquer,
      1,
    );
    for (const d of [-1, 1]) {
      const [x, y, z] = nose(u + 0.017, 0.25 * d, 0.033);
      k.box(x, y, z, 0.038, 0.182, 0.111, brass, Fx.chrome, 0, d * 0.049);
      k.box(x + 0.017 * d, y, z, 0.037, 0.134, 0.056, leather, Fx.paint);
    }
  }
  k.oval(0, 0.948, -2.134, 1.114, 1.183, 0.322, brass, Fx.chrome, 22, 12, 0, 0, 0, 0.631);
  k.oval(0, 0.944, -2.174, 1.009, 1.107, 0.281, silver, Fx.chrome, 22, 12, 0, 0, 0, 0.58);
  k.oval(0, 0.948, -2.219, 0.923, 1.026, 0.268, ink, Fx.rubber, 22, 12, 0, 0, 0, 0.667);
  for (let i = -7; i <= 7; i++) {
    const x = i * 0.056,
      h = 0.472 * (1 - (i / 7.872) ** 4) ** 0.53;
    k.rod([x, 0.932 - h, -2.343], [x, 0.932 + h, -2.343], 0.012, silver, Fx.chrome, 6);
  }
  k.rod([0, 1.379, -2.335], [0, 1.379, -2.371], 0.13, crimson, Fx.lacquer, 18);
  k.local(0, 1.379, -2.373, PI, () => star(k, 0, 0, 0, 0.097, cream, Fx.chrome, 5));
  k.post(0, 1.489, -2.086, 0.087, 0.129, brass, Fx.chrome, 16);
  k.oval(0, 1.619, -2.088, 0.17, 0.062, 0.166, silver, Fx.chrome, 12, 5);
  for (const d of [-1, 1]) {
    k.local(0.789 * d, 1.22, -1.967, 0, () => headlamp(k, 0.209));
    k.rod([0.343 * d, 0.992, -2.139], [0.812 * d, 0.994, -1.94], 0.032, brass, Fx.chrome, 7);
    k.rod([0.432 * d, 0.402, -2.151], [0.789 * d, 1.159, -1.931], 0.037, silver, Fx.chrome, 7);
    for (let j = 0; j < 13; j++) {
      const u = 0.288 + j * 0.039;
      const [a, b, c] = nose(u, 0.213 * d, 0.003);
      k.oval(a, b, c, 0.088, 0.443, 0.053, oxide, Fx.lacquer, 7, 5, -0.061, 0.032 * d, -0.134 * d, 0.419);
      k.oval(
        a + 0.01 * d,
        b,
        c - 0.021,
        0.076,
        0.498,
        0.061,
        crimson,
        Fx.lacquer,
        7,
        5,
        -0.061,
        0.115 * d,
        -0.134 * d,
        0.441,
      );
    }
  }
}
function undercarriage(k: Kit) {
  k.box(0, 0.433, 0, 1.164, 0.231, 3.94, oxide, Fx.lacquer);
  k.box(0, 0.569, 0.818, 1.482, 0.298, 2.712, crimson, Fx.lacquer);
  for (const z of [-1.542, 1.512]) {
    k.rod([-1.129, 0.541, z], [1.129, 0.541, z], 0.149, navy, Fx.chrome, 12);
    for (const d of [-1, 1]) {
      k.local(1.071 * d, 0.554, z, (d * PI) / 2, () => wireWheel(k, 0.554, crimson));
      for (let i = -1; i <= 1; i++) {
        const h = 0.417 + i * 0.04;
        pipe(
          k,
          [
            [0.746 * d, h + 0.139, z - 0.58],
            [0.766 * d, h, z],
            [0.746 * d, h + 0.139, z + 0.58],
          ],
          0.027,
          0.027,
          i ? silver : ink,
          Fx.chrome,
          8,
          6,
        );
      }
      k.rod([0.518 * d, 0.384, z - 0.686], [0.863 * d, 0.583, z], 0.045, brass, Fx.chrome, 7);
      k.rod([0.418 * d, 0.351, z + 0.694], [1.009 * d, 0.542, z], 0.054, silver, Fx.chrome, 7);
    }
  }
  for (const d of [-1, 1]) {
    k.box(d * 0.597, 0.433, -0.195, 0.171, 0.151, 4.533, crimson, Fx.lacquer);
    k.rod([d * 0.832, 0.467, -2.524], [d * 0.587, 0.448, -2.247], 0.069, brass, Fx.chrome, 7);
    for (let j = 0; j < 4; j++) {
      const z = -1.279 + j * 0.317;
      pipe(
        k,
        [
          [d * 0.447, 0.809, z],
          [0.736 * d, 0.811, z],
          [0.817 * d, 0.591, z + 0.207],
          [0.834 * d, 0.483, z + 0.733],
        ],
        0.056,
        0.061,
        silver,
        Fx.chrome,
        11,
        7,
      );
    }
    k.rod([0.833 * d, 0.494, -0.641], [0.833 * d, 0.494, 1.021], 0.087, brass, Fx.chrome, 11);
    k.rod([0.833 * d, 0.494, 0.943], [0.833 * d, 0.494, 2.297], 0.078, silver, Fx.chrome, 11);
    k.rod([0.833 * d, 0.494, 2.294], [0.833 * d, 0.494, 2.305], 0.057, ink, Fx.rubber, 11);
  }
  k.rod([-0.937, 0.47, -2.553], [0.937, 0.47, -2.553], 0.057, silver, Fx.chrome, 10);
  k.box(0, 0.454, -2.566, 0.844, 0.219, 0.107, navy, Fx.lacquer);
  k.local(0, 0.454, -2.626, PI, () => numberPlate(k, 1931, 0, 0, 0, 0.164, cream));
}
function seatback(k: Kit) {
  k.oval(0, 0.864, 1.576, 1.493, 0.974, 1.893, crimson, Fx.lacquer, 22, 12, 0.213, 0, 0, 0.763);
  k.oval(0, 0.868, 1.584, 0.228, 0.992, 1.891, cream, Fx.lacquer, 14, 11, 0.213, 0, 0, 0.675);
  k.oval(0, 0.703, 0.611, 1.093, 0.396, 1.067, leather, Fx.lacquer, 17, 8, 0.077, 0, 0, 0.454);
  k.oval(0, 1.127, 0.997, 1.074, 0.907, 0.249, seat, Fx.lacquer, 17, 8, 0.265, 0, 0, 0.564);
  for (let i = -4; i <= 4; i++) {
    k.oval(0.107 * i, 1.163, 0.893, 0.131, 0.773, 0.157, leather, Fx.lacquer, 10, 7, 0.26, 0, 0, 0.523);
    k.oval(0.107 * i, 0.891, 0.611, 0.129, 0.089, 0.614, leather, Fx.lacquer, 8, 7, 0.077, 0, 0, 0.538);
  }
  for (const d of [-1, 1]) {
    k.oval(0.616 * d, 0.881, 0.487, 0.281, 0.692, 1.533, scarlet, Fx.lacquer, 14, 8, 0, 0, 0, 0.427);
    k.rod([0.728 * d, 0.945, 0.474], [0.773 * d, 0.945, 0.474], 0.366, cream, Fx.porcelain, 24);
    k.local(0.779 * d, 0.945, 0.474, PI * 0.5 * d, () => numberPlate(k, 3, 0, 0, 0, 0.485, ink));
    pipe(
      k,
      [
        [0.559 * d, 1.312, -0.171],
        [0.612 * d, 1.223, 0.358],
        [0.608 * d, 1.288, 0.839],
        [0.479 * d, 1.371, 1.217],
      ],
      0.034,
      0.042,
      brass,
    );
    k.rod([0.516 * d, 1.331, -0.178], [0.798 * d, 1.517, -0.198], 0.024, brass, Fx.chrome, 7);
    k.oval(0.839 * d, 1.552, -0.207, 0.249, 0.165, 0.116, brass, Fx.chrome, 11, 7);
    k.oval(0.839 * d, 1.551, -0.168, 0.198, 0.133, 0.067, 0x9fc1da, Fx.motorGlass, 11, 7);
    k.rod([0.387 * d, 0.627, 2.196], [0.531 * d, 0.633, 2.442], 0.083, brass, Fx.chrome, 10);
    k.oval(0.531 * d, 0.633, 2.442, 0.168, 0.169, 0.139, 0xff4723, Fx.lamp, 11, 6);
  }
  k.local(0, 0.879, 2.418, 0, () => k.pitch(0, -0.421, () => wireWheel(k, 0.536, scarlet)));
}

function gauges(k: Kit) {
  k.oval(0, 1.074, -0.069, 1.244, 0.876, 0.11, leather, Fx.woodgrain, 18, 12, 0, 0, 0, 0.651);
  for (let i = -2; i <= 2; i++) {
    const x = i * 0.203,
      r = i === 0 ? 0.122 : 0.077;
    k.rod([x, 1.328, -0.062], [x, 1.328, 0.024], r, brass, Fx.chrome, 14);
    k.rod([x, 1.328, 0.018], [x, 1.328, 0.033], r * 0.874, cream, Fx.porcelain, 14);
    k.rod(
      [x, 1.328, 0.037],
      [x + r * 0.719 * cos(i + 1), 1.328 + r * 0.719 * sin(i + 1), 0.037],
      0.009,
      ink,
      Fx.paint,
      5,
    );
  }
  k.rod([0, 1, -0.122], [0, 1.366, 0.293], 0.053, silver, Fx.chrome, 9);
  k.local(0, 1.366, 0.293, 0, () =>
    k.pitch(0, -0.728, () => {
      k.ring(0, 0, 0, 0.293, 0.031, leather, Fx.woodgrain, 24);
      for (let j = 0; j < 4; j++) {
        const t = j * PI * 0.5 + 0.544;
        k.rod([0, 0, 0], [0.286 * sin(t), 0.286 * cos(t), 0], 0.022, silver, Fx.chrome, 7);
      }
      k.rod([0, 0, -0.049], [0, 0, 0.05], 0.081, brass, Fx.chrome, 14);
    }),
  );
  k.post(0.47, 0.744, 0.353, 0.032, 0.344, brass, Fx.chrome, 7);
  k.oval(0.47, 1.096, 0.353, 0.129, 0.117, 0.129, ink, Fx.lacquer);
}
const pane = (u: number, v: number): V => {
  const d = u * 2 - 1;
  return [0.539 * d, 1.464 + 0.427 * v - 0.148 * d ** 4, -0.247 + 0.164 * d * d + 0.164 * v];
};
export function windshield(k: Kit) {
  k.sheet(16, 3, pane, () => silver, Fx.glass, 1);
}
export function kestrel(k: Kit) {
  undercarriage(k);
  front(k);
  seatback(k);
  gauges(k);
  for (let i = 0; i <= 16; i++) {
    const u = i / 16;
    if (i % 8 === 0) k.rod(pane(u, 0), pane(u, 1), 0.022, brass, Fx.chrome, 7);
    if (i < 16)
      for (const v of [0, 1]) k.rod(pane(u, v), pane(u + 0.0625, v), 0.018, silver, Fx.chrome, 7, undefined, false);
  }
}
