import { parasol } from "./beach";
import { person } from "./citizens";
import { discPark } from "./disc-run";
import { discPlayers, flyingDisc } from "./flying-disc";
import { Grounds } from "./grounds";
import { Fx, type Kit, tone, type V } from "./kit";
import { walkway } from "./landscape";
import { TAU } from "./map";
import { raisedLetters } from "./raised-letters";
import { type Scenery } from "./scenery";

const { PI, sin, cos } = Math;
const grass = 0x7eb73f,
  dark = 0x12685d,
  teal = 0x138e85,
  gold = 0xffba21,
  chili = 0xf6582b,
  white = 0xfff8d9,
  oak = 0xb6672a;
const rx = 22.49,
  rz = 9.33;

const walks: [number, number[][]][] = [
  [
    4.913,
    [
      [2809.282, 421.31],
      [2833.614, 422.81],
      [2851.322, 430.163],
      [2869.831, 433.231],
      [2893.472, 433.31],
      [2915.389, 432.95],
      [2932.386, 436.624],
      [2944.151, 443.23],
    ],
  ],
  [
    4.516,
    [
      [2809.211, 368.23],
      [2826.03, 367.027],
      [2844.713, 375.66],
      [2860.891, 391.584],
      [2874.31, 400.226],
      [2894.32, 400.264],
      [2916.915, 399.71],
      [2922.216, 404.001],
      [2922.441, 420.382],
      [2919.23, 433.036],
    ],
  ],
  [
    3.916,
    [
      [2864.572, 432.619],
      [2867.027, 422.62],
      [2866.617, 407.68],
      [2870.19, 399.424],
    ],
  ],
  [
    3.807,
    [
      [2824.652, 367.127],
      [2822.874, 386.661],
      [2818.256, 399.361],
      [2822.347, 421.817],
    ],
  ],
  [
    3.813,
    [
      [2840.564, 424.534],
      [2846.175, 408.64],
      [2838.125, 392.718],
      [2843.84, 377.199],
    ],
  ],
  [
    4.09,
    [
      [2809.174, 386.484],
      [2822.73, 386.717],
      [2836.661, 387.46],
      [2847.515, 392.487],
      [2855.159, 403.062],
      [2866.842, 407.39],
    ],
  ],
  [
    4.04,
    [
      [2893.492, 359.841],
      [2890.24, 378.054],
      [2892.713, 388.827],
      [2893.451, 400.144],
    ],
  ],
  [
    3.48,
    [
      [2873.188, 400.386],
      [2868.724, 387.157],
      [2869.243, 368.432],
      [2863.674, 349.627],
    ],
  ],
  [
    4.08,
    [
      [2918.266, 400.202],
      [2915.41, 388.697],
      [2922.86, 370.312],
    ],
  ],
  [
    3.94,
    [
      [2877.974, 433.011],
      [2869.516, 444.682],
      [2860.14, 453.361],
      [2854.572, 462.879],
    ],
  ],
  [
    3.73,
    [
      [2896.013, 433.164],
      [2895.321, 446.891],
      [2897.982, 461.211],
      [2903.33, 474.063],
    ],
  ],
  [
    3.811,
    [
      [2943.691, 443.167],
      [2951.733, 431.426],
      [2931.173, 414.64],
      [2922.166, 413.266],
    ],
  ],
  [
    3.516,
    [
      [2834.283, 422.689],
      [2835.037, 436.604],
      [2830.131, 456.921],
    ],
  ],
];

export function pawBadge(k: Kit, x: number, y: number, z: number, r: number, color: number, fx = Fx.paint) {
  k.oval(x, y - 0.238 * r, z, 1.066 * r, 0.831 * r, 0.261 * r, color, fx, 14, 8);
  for (const d of [-1, 1]) {
    k.oval(x + d * r * 0.226, y + r * 0.441, z, 0.378 * r, 0.511 * r, 0.261 * r, color, fx, 10, 7, 0, 0, -d * 0.193);
    k.oval(x + d * r * 0.626, y + r * 0.164, z, 0.316 * r, 0.454 * r, 0.243 * r, color, fx, 10, 7, 0, 0, -d * 0.354);
  }
}

function bone(k: Kit, word: string) {
  k.box(0, 0, 0, 7.833, 1.627, 0.568, white, Fx.lacquer);
  k.box(0, 0, -0.044, 7.683, 1.793, 0.436, gold, Fx.lacquer);
  for (const d of [-1, 1]) {
    for (const e of [-1, 1]) {
      k.oval(d * 3.796, 0.628 * e, 0, 1.845, 1.648, 0.81, white, Fx.lacquer, 17, 10);
      k.oval(d * 3.806, 0.664 * e, -0.039, 2.033, 1.852, 0.582, gold, Fx.lacquer, 17, 10);
    }
  }
  for (const angle of [0, PI]) {
    k.local(0, 0, 0, angle, () => {
      raisedLetters(k, word, 0, 0, 0.312, 0.667, dark, 0.733, Fx.paint);
      for (const d of [-1, 1]) pawBadge(k, d * 3.878, 0.026, 0.411, 0.574, chili, Fx.lacquer);
    });
  }
}

function club(g: Grounds) {
  const z = -11.355;
  g.draw((k) => {
    for (const d of [-1, 1]) {
      const x = d * 3.258;
      k.post(x, 0.01, z, 0.179, 4.469, dark, Fx.lacquer, 11);
      k.post(x, 0.011, z, 0.327, 0.313, oak, Fx.deck, 11);
      k.post(x, 0.274, z, 0.289, 0.225, gold, Fx.chrome, 11, 0.189);
      k.rod([x, 2.046, z], [x * 0.61, 3.386, z], 0.086, teal, Fx.lacquer, 8);
      k.box(x, 0.664, z + 0.167, 0.322, 0.091, 0.031, white, Fx.lamp);
      g.solid(x, z, 0.43, 0.43, 4.416);
    }
    k.local(0, 4.153, z, 0, () => bone(k, "PAWPRINT PARK"));
    k.box(0, 3.182, z, 5.419, 0.479, 0.229, dark, Fx.lacquer);
    raisedLetters(k, "FLYING DISC", 0, 3.179, z + 0.134, 0.331, gold, 0.893, Fx.lamp);
    for (let i = -4; i <= 4; i++) k.oval(i * 0.529, 5.067, z, 0.111, 0.189, 0.122, i % 2 ? gold : chili, Fx.lamp, 7, 5);
  });
  g.solid(0, z, 8.657, 0.61, 2.804, 2.825);
  g.lamp(0, z, 8.626, 0xffda76, 0.542);
}

function field(g: Grounds) {
  g.draw((k) => {
    for (let i = 0; i < 16; i++) {
      k.flat(rx * ((i + 0.5) / 8 - 1), 0.044, 0, rx / 8 + 0.001, 2 * rz, tone(grass, i % 2 ? 0.972 : 1.087), Fx.grass);
    }
    for (const d of [-1, 1]) {
      k.flat(0, 0.049, d * 7.23, 40.532, 0.109, white, Fx.marking);
      k.flat(d * 20.212, 0.049, 0, 0.109, 14.512, white, Fx.marking);
      for (let i = -4; i <= 4; i++) {
        k.flat(4.038 * i, 0.051, d * 6.864, 0.119, i ? 0.827 : 1.14, white, Fx.marking);
        if (i === 0) continue;
        k.post(i * 4.038, 0.044, d * 8.346, 0.194, 0.078, i % 2 ? chili : gold, Fx.lacquer, 9, 0.177);
        k.post(i * 4.038, 0.119, d * 8.346, 0.154, 0.217, i % 2 ? chili : gold, Fx.lacquer, 10, 0.067);
        k.post(i * 4.038, 0.215, d * 8.346, 0.119, 0.068, white, Fx.white, 9, 0.092);
      }
      for (let i = 0; i < 23; i++) k.flat(d * 17.19, 0.051, (i - 11) * 0.591, 0.097, 0.317, white, Fx.marking);
    }
    const mark = (i: number, r: number): V => [sin((i * TAU) / 46) * r, 0.051, cos((i * TAU) / 46) * r];
    for (let j = 0; j < 46; j++)
      k.quad(mark(j, 2.686), mark(j, 2.794), mark(j + 1, 2.794), mark(j + 1, 2.686), white, Fx.marking);
    k.pitch(0.052, -PI / 2, () => pawBadge(k, 0, 0.052, 0, 1.209, white, Fx.marking));
  });
  g.solid(0, 0, rx * 2, rz * 2, 1.046);
  for (const d of [-1, 1]) {
    const side = (x: number, z: number, r: number, n: number, a: number) => {
      g.draw((k) =>
        k.local(x, 0, z, a, () => {
          for (let i = 0; i < n; i++) {
            const u = ((i / n) * 2 - 1) * r;
            k.box(u, 0.396, 0, 0.127, 0.829, 0.138, dark, Fx.deck);
            k.box(u, 0.818, 0, 0.179, 0.087, 0.183, i % 3 === 1 ? gold : white, Fx.lamp);
          }
          for (const y of [0.257, 0.671]) k.box(0, y, 0, 2 * r, 0.091, 0.091, y > 0.34 ? teal : oak, Fx.deck);
        }),
      );
      g.detail(
        x,
        z,
        80,
        (k) => {
          for (let j = 0; j < n * 6; j++) {
            if (j % 6 === 0) continue;
            k.box((j / n / 3 - 1) * r, 0.421, 0, 0.036, 0.488, 0.043, j % 3 === 0 ? gold : teal);
          }
        },
        a,
      );
    };
    side(0, d * rz, rx, 18, d === 1 ? 0 : PI);
    side(d * rx, 0, rz, 8, (-d * PI) / 2);
    for (const e of [-1, 1]) {
      const x = d * (rx - 0.378),
        z = e * (rz - 0.379);
      g.draw((k) => {
        k.post(x, 0.023, z, 0.126, 5.118, dark, Fx.lacquer, 8, 0.081);
        k.box(x, 5.097, z, 1.681, 0.531, 0.228, dark, Fx.panel);
        for (let j = -2; j <= 2; j++)
          k.oval(x + 0.304 * j, 5.097, z - 0.124 * e, 0.261, 0.392, 0.112, white, Fx.lamp, 7, 5);
        k.box(x, 3.991, z, 0.964, 0.997, 0.121, e > 0 ? chili : teal, Fx.lacquer);
        pawBadge(k, x, 3.972, z + 0.077, 0.476, white, Fx.white);
      });
      g.lamp(x, z, 13.431, 0xffe39e, 0.698);
      g.solid(x, z, 0.332, 0.332, 5.219);
    }
    g.lamp(0, 4.473 * d, 14.842, 0xffda9f, 0.477);
  }
}

function fans(g: Grounds) {
  for (const d of [-1, 1]) {
    const x = d * 10.936,
      z = 11.792;
    g.draw((k) => {
      k.box(x, 0.117, z, 6.683, 0.234, 2.129, dark, Fx.deck);
      for (const b of [0, 1]) {
        const y = 0.305 + 0.296 * b;
        k.box(x, y, z + b * 0.798 - 0.347, 6.683, 0.185 + b * 0.312, 1.025, oak, Fx.deck);
        k.box(x, y + 0.078 + b * 0.148, z + b * 0.798 - 0.347, 6.692, 0.091, 1.042, 0xf0b665, Fx.woodgrain);
        for (let j = -3; j <= 3; j++)
          k.box(
            x + j * 0.877,
            y + 0.25 + b * 0.16,
            z + b * 0.798 - 0.413,
            0.715,
            0.239,
            0.652,
            (j + b) % 2 ? chili : gold,
            Fx.rubber,
          );
      }
      for (const h of [-1, 1]) {
        const u = x + h * 3.235;
        k.post(u, 0.113, z + 0.912, 0.075, 1.156, dark, Fx.lacquer, 9);
        k.rod([u, 1.268, z + 0.912], [u, 0.734, z - 0.912], 0.052, teal, Fx.lacquer, 8);
      }
    });
    g.solid(x, z, 6.724, 2.141, 1.418);
    g.detail(x, z, 91, (k) => {
      for (const [row, j] of [
        [0, -2],
        [0, -1],
        [1, 0],
        [1, 1],
        [0, 3],
        [1, -3],
      ]) {
        const seed = 46251 + (j + 2) * 67 + row * 451 + d * 472;
        k.local(j * 0.877, 0.55 * row - 0.13, 0.798 * row - 0.406, 0.118 * d, () => person(k, seed, "seated"));
      }
    });
    const a = 13.47 * d;
    g.seat(a, -11.313);
    g.sitter(a + 0.431 * d, -11.313);
    g.guest(a - 1.953 * d, -11.238, PI - d * 0.449, 0.036, "camera");
    g.guest(a - 2.961 * d, -11.772, PI - d * 0.175, 0.036, "admire");
    g.draw((k) => k.local(a, -0.082, -11.806, 0, () => parasol(k, d > 0 ? chili : teal, 3.215, 2.073)));
    g.solid(a, -11.806, 0.209, 0.209, 3.118);
    g.planter(18.72 * d, 11.399, 4.64, 1.22, dark, true);
  }
  g.detail(-15.77, 0.456, 74, (k) => {
    k.box(0, 0.278, 0, 0.962, 0.451, 0.624, teal, Fx.lacquer);
    k.box(0, 0.551, 0, 0.999, 0.139, 0.664, white, Fx.lacquer);
    for (let j = 0; j < 4; j++) k.local(0.143, 0.641 + j * 0.055, 0.107, 0, () => flyingDisc(k));
    k.post(-0.254, 0.621, 0.041, 0.094, 0.347, chili, Fx.lacquer, 11);
    k.post(-0.254, 0.965, 0.041, 0.071, 0.073, white, Fx.paint, 9);
    k.post(0, 0.074, 0.667, 0.239, 0.121, chili, Fx.lacquer, 14, 0.191);
    k.post(0, 0.191, 0.667, 0.136, 0.012, 0x42bbde, Fx.glass, 14);
  });
}

export function pawprint(s: Scenery) {
  const g = new Grounds(s, discPark.x, discPark.z);
  for (const [i, [width, points]] of walks.entries())
    walkway(s, points, width, i % 4 ? Fx.stone : Fx.cobble, i < 2 ? 0xe6c388 : 0xd6a46f, 0.072 - i * 0.003);
  g.s.flush(524);
  field(g);
  fans(g);
  club(g);
  g.finish(534);
  return discPlayers(s);
}
