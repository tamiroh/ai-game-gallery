import { Fx, type Kit, type V } from "./kit";
import { Grounds } from "./grounds";
import type { Scenery } from "./scenery";
import { rocket } from "./coast-walk";
import { walkway } from "./landscape";
import { raisedLetters } from "./raised-letters";
import { paint } from "./comet-floor";
import { star } from "./postcard";
import { pipe } from "./wind-up";
import { numberPlate } from "./speedway";

const { x, z, span, half, angle } = rocket;
const { PI, sin, cos } = Math;
const { cream, navy, brass, silver, red, gold, ink, vermilion } = paint;
const emerald = 0x16898a,
  warm = 0xffd384,
  tar = 0x897d75;
function at(u: number, v: number): [number, number] {
  return [x + cos(angle) * u + sin(angle) * v, z + cos(angle) * v - sin(angle) * u];
}
function plaza(s: Scenery) {
  const ground = (t: number, d: number): V => {
    const left = 3384.466 + t * 0.294 + 0.00387 * t * t;
    const right = 3411.648 - t * 0.046;
    return [d ? right : left, 0.024, 60.219 + t];
  };
  for (let i = 0; i < 37; i++) {
    s.kit.quad(ground(i, 0), ground(i + 1, 0), ground(i + 1, 1), ground(i, 1), 0xc29a79, Fx.tile);
  }
  for (const d of [-1, 1]) {
    const u = 4.238 * d;
    const begin = d < 0 ? [3391.178, 54.373] : [3410.971, 54.373];
    const inRoad = d < 0 ? [3391.171, 61.138] : [3409.382, 60.112];
    const outRoad = d < 0 ? [3403.272, 94.296] : [3408.195, 94.895];
    const end = [3406.538 + d * 2.031, 101.574];
    const pts = [
      begin,
      inRoad,
      at(u + (d > 0 ? 1.374 : 0), -7.927),
      at(u + (d > 0 ? 0.317 : 0), -3.919),
      at(u, 0),
      at(u, 8.242),
      outRoad,
      end,
    ];
    walkway(s, pts, 4.457, Fx.stone, tar, d < 0 ? 0.042 : 0.047);
  }
  s.kit.local(x, 0, z, angle, () => {
    for (const d of [-1, 1]) {
      for (let j = 0; j < 12; j++) s.kit.flat(4.241 * d, 0.057, (j - 5.5) * 1.124, 0.123, 0.621, cream, Fx.marking);
      for (const v of [-6.919, 6.919]) {
        s.kit.flat(4.232 * d, 0.057, v, 3.192, 0.143, gold, Fx.marking);
      }
    }
  });
}
function island(k: Kit, h: number, t: number, r: number, mid: number, c: number, fx: Fx) {
  k.box(0, h + t * 0.5, 0, 2 * r, t, mid * 2, c, fx);
  for (const d of [-1, 1]) {
    const v = (n: number, y: number): V => {
      const a = (PI * n) / 24;
      return [r * cos(a), y, d * (mid + sin(a) * r)];
    };
    for (let i = 0; i < 24; i++) {
      const p = i + (d > 0 ? 0 : 1),
        q = i + (d > 0 ? 1 : 0);
      k.tri([0, h + t, d * mid], v(q, h + t), v(p, h + t), c, fx);
      k.tri([0, h, d * mid], v(p, h), v(q, h), c, fx);
      k.quad(v(p, h), v(p, h + t), v(q, h + t), v(q, h), c, fx);
    }
  }
}

function canopy(k: Kit) {
  island(k, 0.017, 0.194, 1.356, 4.786, navy, Fx.lacquer);
  island(k, 0.198, 0.081, 1.324, 4.786, cream, Fx.stone);
  island(k, 5.197, 0.164, span - 0.278, half, navy, Fx.lacquer);
  island(k, 5.363, 0.568, span, half, red, Fx.lacquer);
  island(k, 5.489, 0.089, span + 0.02, half, warm, Fx.lamp);
  island(k, 5.882, 0.253, span + 0.119, half, cream, Fx.lacquer);
  island(k, 6.137, 0.089, span + 0.085, half, brass, Fx.chrome);
  island(k, 6.226, 0.164, span - 0.79, half, emerald, Fx.lacquer);
  for (const d of [-1, 1]) {
    k.post(0, 0.271, d * 2.001, 0.243, 4.968, navy, Fx.lacquer, 14, 0.326);
    k.post(0, 0.279, d * 2.001, 0.384, 1.251, emerald, Fx.lacquer, 16, 0.279);
    k.post(0, 1.43, d * 2.001, 0.334, 0.176, brass, Fx.chrome, 16);
    for (const dir of [-1, 1]) {
      k.rod([0, 3.877, d * 2.001], [3.079 * dir, 5.273, d * 2.001], 0.107, brass, Fx.chrome, 8);
    }
    for (const q of [-2, -1, 0, 1, 2]) k.box(3.718 * d, 5.152, q * 2.236, 0.559, 0.13, 1.669, cream, Fx.lamp);
    k.box(0, 2.716, d * 2.001, 0.898, 0.979, 0.523, red, Fx.lacquer);
  }
}
function nozzle(k: Kit, d: number) {
  pipe(
    k,
    [
      [0.473 * d, 2.34, 0.067],
      [0.929 * d, 2.184, 0.132],
      [1.026 * d, 1.316, 0.171],
      [0.843 * d, 0.413, 0.136],
      [0.621 * d, 0.461, 0.294],
      [0.666 * d, 1.186, 0.267],
    ],
    0.046,
    0.046,
    ink,
    Fx.rubber,
    24,
    8,
  );
  k.rod([0.667 * d, 1.174, 0.262], [0.687 * d, 1.502, 0.394], 0.086, navy, Fx.rubber, 8);
  k.rod([0.683 * d, 1.426, 0.364], [0.477 * d, 1.699, 0.229], 0.061, silver, Fx.chrome, 8);
  k.box(0.688 * d, 1.351, 0.287, 0.107, 0.336, 0.222, red, Fx.lacquer, 0.402, 0, 0.046 * d);
  k.box(0.69 * d, 1.41, 0.461, 0.052, 0.219, 0.051, silver, Fx.chrome, 0.271);
  k.rod([0.431 * d, 2.349, 0.051], [0.611 * d, 2.331, 0.087], 0.088, brass, Fx.chrome, 8);
}

function pump(k: Kit, c: number, number: number) {
  k.oval(0, 0.361, 0, 1.257, 0.224, 1.021, navy, Fx.lacquer, 13, 8, 0, 0, 0, 0.399);
  k.oval(0, 1.376, 0, 1.113, 2.066, 0.883, c, Fx.lacquer, 16, 10, 0, 0, 0, 0.336);
  k.oval(0, 2.117, 0, 1.19, 1.398, 0.955, c, Fx.lacquer, 18, 10, 0, 0, 0, 0.619);
  k.oval(0, 2.199, 0, 1.244, 1.245, 0.968, cream, Fx.lacquer, 18, 10, 0, 0, 0, 0.422);
  for (const y of [0.627, 1.675]) k.oval(0, y, 0, 1.191, 0.096, 0.91, brass, Fx.chrome, 14, 7, 0, 0, 0, 0.316);
  k.post(0, 2.735, 0, 0.223, 0.328, brass, Fx.chrome, 12);
  k.rod([0, 3.344, -0.14], [0, 3.344, 0.14], 0.461, c, Fx.lacquer, 25);
  for (const d of [-1, 1]) {
    k.local(0, 0, 0, d > 0 ? 0 : PI, () => {
      nozzle(k, -1);
      k.rod([0, 3.344, 0.127], [0, 3.344, 0.192], 0.407, cream, Fx.lamp, 23);
      star(k, 0, 3.344, 0.206, 0.341, c, Fx.lacquer, 5);
      k.box(0, 2.217, 0.443, 0.913, 0.619, 0.124, brass, Fx.chrome);
      k.box(0, 2.217, 0.493, 0.841, 0.576, 0.058, ink, Fx.lacquer);
      numberPlate(k, number, 0, 2.279, 0.531, 0.256, cream, Fx.lamp);
      raisedLetters(k, "OCTANE", 0, 2.046, 0.531, 0.073, cream, 1.285, Fx.lamp);
      k.box(0, 1.278, 0.436, 0.807, 0.391, 0.07, navy, Fx.paint);
      raisedLetters(k, "JET", 0, 1.288, 0.482, 0.176, gold, 1.188, Fx.chrome);
      for (let i = 0; i < 5; i++) k.box(0, 0.781 + i * 0.052, 0.447, 0.737, 0.026, 0.046, silver, Fx.chrome);
    });
  }
}

function rocketSign(k: Kit) {
  for (const d of [-1, 1]) {
    k.box(d * 1.724, 7.141, 0, 0.214, 1.741, 0.379, navy, Fx.chrome);
    k.box(d * 1.724, 7.141, d * 0.196, 0.064, 1.741, 0.042, gold, Fx.lamp);
  }
  k.box(0, 7.384, 0, 4.013, 1.874, 0.462, navy, Fx.lacquer);
  for (const d of [-1, 1]) {
    k.box(0, 7.274, d * 0.245, 4.021, 0.131, 0.069, gold, Fx.lamp);
    k.local(0, 5.751, 6.24 * d, d > 0 ? 0 : PI, () => {
      k.box(0, 0, 0, 7.671, 1.412, 0.628, navy, Fx.lacquer);
      for (const q of [-1, 1]) {
        k.box(0, q * 0.692, 0, 7.766, 0.096, 0.671, brass, Fx.chrome);
        for (let i = 0; i < 3; i++)
          k.box(
            (3.958 + i * 0.211) * q,
            -0.451 + i * 0.436,
            0.077,
            1.116 + i * 0.391,
            0.199,
            0.34,
            i === 1 ? cream : red,
            Fx.lamp,
          );
      }
      raisedLetters(k, "ROCKET", 0, 0, 0.338, 0.89, cream, 1.321, Fx.lamp);
    });
  }
  k.rod([0, 10.313, -0.31], [0, 10.313, 0.31], 2.231, emerald, Fx.lacquer, 37);
  for (const d of [-1, 1]) {
    k.ring(0, 10.313, 0.32 * d, 2.164, 0.113, cream, Fx.lamp, 36);
    k.local(0, 10.313, d * 0.324, d > 0 ? 0 : PI, () => {
      for (const [u, v, r] of [
        [-1.395, 0.573, 0.264],
        [1.156, -0.821, 0.291],
        [1.398, -0.268, 0.117],
        [-0.659, 1.396, 0.131],
      ])
        star(k, u, v, 0.026, r, gold, Fx.lamp);
      k.local(0, 0, 0.488, PI / 2, () =>
        k.pitch(0, -0.717, () => {
          k.oval(0, 0, 0, 1.147, 1.319, 3.628, cream, Fx.lacquer, 18, 9);
          k.rod([0, 0, 1.041], [0, 0, 2.016], 0.567, vermilion, Fx.lacquer, 15, 0.013);
          k.rod([-0.457, 0, 0.37], [-0.646, 0, 0.37], 0.319, navy, Fx.lacquer, 18);
          k.rod([-0.613, 0, 0.37], [-0.672, 0, 0.37], 0.247, 0x79d4eb, Fx.lamp, 18);
          for (const s of [-1, 1]) {
            k.tri([0, s * 0.476, -0.391], [0, s * 1.083, -1.639], [0, s * 0.286, -1.353], red, Fx.lacquer);
          }
          k.rod([0, 0, -1.167], [0, 0, -1.526], 0.459, navy, Fx.chrome, 12, 0.571);
          k.rod([0, 0, -1.495], [0, 0, -2.617], 0.418, vermilion, Fx.lamp, 12, 0.012);
          k.rod([0, 0, -1.506], [0, 0, -2.252], 0.316, gold, Fx.lamp, 12, 0.08);
        }),
      );
    });
  }
}
export function rocketStation(s: Scenery) {
  const g = new Grounds(s, x, z);
  plaza(s);
  g.draw((k) => k.local(0, 0, 0, angle, () => canopy(k)));
  g.detail(0, 0, 325, rocketSign, angle - PI * 0.5);
  g.detail(
    0,
    0,
    148,
    (k) => {
      service(k);
      for (const d of [-1, 1]) {
        k.local(0, 0, d * 3.818, PI * 0.5, () => pump(k, d > 0 ? red : emerald, d > 0 ? 98 : 93));
        for (const b of [-1, 1]) {
          const x = 0.784 * b;
          k.post(x, 0.282, d * 5.156, 0.137, 0.914, brass, Fx.chrome, 9);
          k.post(x, 0.751, d * 5.156, 0.151, 0.266, navy, Fx.lacquer, 9);
          k.oval(x, 1.204, d * 5.156, 0.267, 0.258, 0.276, gold, Fx.lamp);
          k.local(0, 2.716, d * 2.001, PI * 0.5 * b, () =>
            numberPlate(k, d > 0 ? 2 : 1, 0, 0, 0.46, 0.461, cream, Fx.lamp),
          );
        }
      }
    },
    angle,
  );
  for (let i = -7; i <= 7; i++) {
    const atZ = i * 0.781;
    const r = Math.abs(i) > 6 ? 1.096 : 1.331;
    for (const d of [-1, 1]) {
      const [u, v] = at(d * r * 0.48, atZ);
      g.solid(u - x, v - z, r * 1.176, 1.183, Math.abs(i) < 2 ? 1.938 : 3.871);
    }
  }
  g.solid(0, 0, 12.511, 15.117, 1.37, 5.121);
  g.solid(0, 0, 4.278, 8.879, 6.127, 6.28);
  g.lamp(0, 0, 16.388, 0xffc983, 0.76);
  g.finish(923);
}

function service(k: Kit) {
  k.box(0, 0.532, 0.479, 1.217, 0.431, 1.073, navy, Fx.lacquer);
  k.box(0, 1.011, 0.479, 1.323, 0.846, 1.264, red, Fx.lacquer);
  k.box(0, 1.442, 0.479, 1.45, 0.078, 1.373, silver, Fx.chrome);
  for (const d of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      const h = 0.72 + 0.183 * i;
      k.box(d * 0.664, h, 0.478, 0.058, 0.155, 1.15, navy, Fx.lacquer);
      k.box(d * 0.719, h, 0.478, 0.082, 0.056, 0.914, silver, Fx.chrome);
    }
    for (const e of [-1, 1]) {
      k.rod([d * 0.448, 0.396, 0.479 + e * 0.402], [d * 0.611, 0.396, 0.479 + e * 0.402], 0.134, ink, Fx.rubber, 11);
      k.rod([d * 0.573, 0.396, 0.479 + e * 0.402], [d * 0.643, 0.396, 0.479 + e * 0.402], 0.069, brass, Fx.chrome, 9);
    }
    k.post(0.365 * d, 1.466, 0.862, 0.159, 0.402, emerald, Fx.lacquer, 12);
    k.post(0.365 * d, 1.562, 0.862, 0.165, 0.209, cream, Fx.chrome, 12);
    k.post(0.365 * d, 1.863, 0.862, 0.164, 0.046, brass, Fx.chrome, 12);
  }
  k.box(0.203, 1.526, 0.163, 0.498, 0.164, 0.428, navy, Fx.washi, 0, 0.173);
  for (let j = 0; j < 3; j++) {
    const h = 0.441 + j * 0.328;
    k.post(0, h - 0.165, -0.812, 0.571, 0.319, ink, Fx.rubber, 19);
    k.post(0, h - 0.162, -0.812, 0.475, 0.324, navy, Fx.lacquer, 19);
    if (j === 2) k.post(0, h + 0.141, -0.812, 0.367, 0.02, 0x101021, Fx.rubber, 18);
    k.local(0, h, -0.812, j * 0.491, () => {
      for (let i = 0; i < 22; i++) {
        const a = (PI * i) / 11;
        k.box(sin(a) * 0.571, 0, cos(a) * 0.571, 0.142, 0.241, 0.037, 0x332e37, Fx.rubber, 0, a, 0.233);
      }
    });
  }
}
