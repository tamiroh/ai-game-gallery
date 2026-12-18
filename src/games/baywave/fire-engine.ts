import { axles } from "./container-truck";
import type { Grounds } from "./grounds";
import { Fx, type Kit } from "./kit";
import { raisedLetters } from "./raised-letters";
import { cream, iron } from "./scenery";
import { TAU } from "./map";

const { PI, cos, sin } = Math;
const red = 0xe21e12,
  shade = 0x991c17,
  glass = 0x203c57,
  black = 0x202437,
  silver = 0xb0b6b3,
  yellow = 0xffcd33,
  orange = 0xff8625;
function cab(k: Kit, id: number) {
  k.box(0, 1.374, 3.432, 2.482, 0.706, 3.267, red, Fx.lacquer);
  k.box(0, 1.677, 3.42, 2.504, 0.179, 3.329, cream, Fx.lacquer);
  k.box(0, 2.313, 3.369, 2.437, 1.179, 3.047, glass, Fx.motorGlass);
  k.box(0, 2.329, 4.854, 2.456, 1.222, 0.272, glass, Fx.motorGlass, -0.113);
  k.box(0, 2.933, 3.344, 2.498, 0.266, 3.279, red, Fx.lacquer);
  k.box(0, 2.83, 3.803, 2.528, 0.072, 2.498, black, Fx.rubber);
  k.box(0, 3.096, 4.348, 2.066, 0.117, 0.518, black, Fx.chrome);
  k.box(0, 3.174, 4.398, 0.944, 0.163, 0.398, cream, Fx.lacquer);
  k.box(0, 0.777, 4.873, 2.497, 0.553, 0.472, red, Fx.lacquer);
  k.box(0, 0.553, 5.038, 2.552, 0.176, 0.371, silver, Fx.chrome);
  k.box(0, 1.103, 5.094, 1.428, 0.957, 0.121, black, Fx.rubber);
  k.box(0, 1.461, 5.146, 1.412, 0.271, 0.091, shade, Fx.lacquer);
  raisedLetters(k, "HIBIKI", 0, 1.459, 5.205, 0.173, cream, 1.144);
  k.front(0, 0.773, 5.204, 0.522, 0.24, cream, Fx.plate + id);
  for (let j = 0; j < 5; j++) k.box(0, 0.687 + 0.131 * j, 5.164, 1.346, 0.049, 0.041, silver, Fx.chrome);
  k.box(0, 2.313, 5.006, 0.063, 1.149, 0.054, black, Fx.rubber, -0.113);
  for (let j = 0; j < 8; j++) {
    const a = (TAU * j) / 8;
    k.box(0.089 * cos(a), 1.173 + 0.089 * sin(a), 5.209, 0.061, 0.133, 0.042, yellow, Fx.chrome, 0, 0, a - PI / 2);
  }
  k.oval(0, 1.174, 5.213, 0.136, 0.135, 0.062, orange, Fx.lamp, 10, 5);
  for (const d of [-1, 1]) {
    k.box(0.803 * d, 3.212, 4.384, 0.676, 0.234, 0.493, 0xff2012, Fx.neon);
    for (let j = 0; j < 4; j++) k.box((0.567 + 0.158 * j) * d, 3.213, 4.647, 0.081, 0.119, 0.044, 0xff4a2d, Fx.lamp);
    k.box(1.178 * d, 2.297, 4.913, 0.139, 1.129, 0.139, red, Fx.lacquer, -0.117);
    k.box(1.193 * d, 2.314, 3.348, 0.097, 1.137, 0.194, red, Fx.lacquer);
    k.box(1.192 * d, 2.319, 1.878, 0.148, 1.358, 0.226, red, Fx.lacquer);
    k.box(1.22 * d, 1.363, 3.348, 0.076, 0.698, 0.043, shade);
    k.box(1.155 * d, 0.891, 2.428, 0.148, 0.389, 1.304, shade, Fx.panel);
    k.box(1.181 * d, 0.628, 2.443, 0.201, 0.092, 1.472, silver, Fx.chrome);
    k.box(1.143 * d, 0.851, 3.321, 0.203, 0.746, 0.113, black, Fx.rubber, 0.369);
    k.box(1.142 * d, 0.857, 4.572, 0.212, 0.736, 0.141, black, Fx.rubber, -0.389);
    k.local(1.257 * d, 1.329, 4.067, (PI * d) / 2, () => {
      raisedLetters(k, "FIRE", 0, 0, 0.021, 0.182, cream, 1.137, Fx.lamp);
    });
    for (const v of [2.026, 3.532]) {
      k.box(1.243 * d, 1.515, v, 0.061, 0.062, 0.226, black, Fx.chrome);
      k.box(1.283 * d, 1.531, v, 0.036, 0.037, 0.232, silver, Fx.chrome);
    }
    k.box(1.261 * d, 1.339, 2.661, 0.039, 0.338, 0.317, shade, Fx.lacquer, 0, 0, 0);
    k.local(d * 1.286, 1.337, 2.657, (d * PI) / 2, () =>
      raisedLetters(k, String(id), 0, 0, 0, 0.224, cream, 1, Fx.lamp),
    );
    k.box(0.967 * d, 1.063, 5.111, 0.474, 0.743, 0.116, black, Fx.panel);
    for (const h of [0.854, 1.097]) k.box(0.966 * d, h, 5.176, 0.387, 0.181, 0.051, 0xffedb2, Fx.lamp);
    k.box(0.966 * d, 1.326, 5.175, 0.386, 0.119, 0.059, orange, Fx.lamp);
    k.box(1.01 * d, 1.67, 5.109, 0.433, 0.156, 0.072, red, Fx.red);
  }
}

function pump(k: Kit) {
  k.box(0, 1.488, 0.486, 2.523, 1.536, 2.052, red, Fx.lacquer);
  k.box(0, 2.248, 0.486, 2.551, 0.132, 2.068, silver, Fx.chrome);
  for (const d of [-1, 1])
    k.local(1.271 * d, 1.493, 0.483, PI * 0.5 * d, () => {
      k.box(0, 0, 0, 1.832, 1.202, 0.116, iron, Fx.panel);
      k.box(0, 0.259, 0.042, 1.744, 0.613, 0.073, black, Fx.chrome);
      for (let i = -2; i <= 2; i++) {
        const x = i * 0.321;
        k.rod([x, 0.321, 0.083], [x, 0.321, 0.123], 0.146, silver, Fx.chrome, 12);
        k.rod([x, 0.321, 0.119], [x, 0.321, 0.138], 0.121, cream, Fx.paint, 12);
        k.rod([x, 0.321, 0.146], [x + 0.087 * sin(i), 0.321 + 0.087 * cos(i), 0.149], 0.011, red, Fx.paint, 5);
        k.box(x, 0.074, 0.097, 0.197, 0.072, 0.05, i % 2 ? 0x16eebd : yellow, Fx.lamp);
      }
      for (const j of [-1, 0, 1]) {
        const x = 0.566 * j;
        k.rod([x, -0.291, 0.038], [x, -0.291, 0.174], 0.19, silver, Fx.chrome, 11);
        k.rod([x, -0.291, 0.173], [x, -0.291, 0.218], 0.167, j ? red : yellow, Fx.lacquer, 12);
        k.box(x, -0.291, 0.232, 0.221, 0.07, 0.059, cream, Fx.chrome, 0, 0, j * 0.542);
        k.box(x, -0.55, 0.078, 0.377, 0.046, 0.056, cream);
      }
    });
}
function shutters(k: Kit, ladder: boolean) {
  const h = ladder ? 1.966 : 2.988;
  k.box(0, (h + 1.054) / 2, -2.748, 2.482, h - 1.054, 4.573, red, Fx.lacquer);
  k.box(0, h, -2.689, 2.531, 0.122, 4.811, silver, Fx.chrome);
  k.box(0, 1.216, -2.763, 2.514, 0.125, 4.621, cream, Fx.chrome);
  k.box(0, 0.875, -5.047, 2.466, 0.439, 0.23, red, Fx.lacquer);
  k.box(0, 0.572, -5.054, 2.526, 0.176, 0.367, silver, Fx.chrome);
  k.local(0, 0, -5.078, PI, () => {
    k.box(0, 1.528, 0, 2.316, 0.773, 0.136, red, Fx.lacquer);
    raisedLetters(k, "RESCUE", 0, 1.538, 0.102, 0.267, cream, 1.171, Fx.lamp);
    k.front(0, 0.837, 0.103, 0.487, 0.234, cream, Fx.plate + (ladder ? 5 : 2));
    if (!ladder) {
      k.box(0, 2.342, 0, 2.086, 0.842, 0.102, black, Fx.panel);
      for (let j = -3; j <= 3; j++) {
        const z = 0.251 * j;
        k.rod([z, 2.331, 0.06], [z, 2.331, 0.208], 0.117, orange, Fx.lacquer, 10);
        k.rod([z, 2.331, 0.196], [z, 2.331, 0.213], 0.067, iron, Fx.rubber, 9);
      }
    }
  });
  for (const d of [-1, 1]) {
    k.box(1.14 * d, 0.673, -4.502, 0.37, 0.817, 1.014, red, Fx.lacquer);
    k.box(1.124 * d, 0.638, -1.039, 0.37, 0.882, 1.039, red, Fx.lacquer);
    k.box(1.148 * d, 0.811, -2.756, 0.246, 0.576, 0.112, black, Fx.rubber);
    for (const u of [-1, 1])
      k.box(0.913 * d + 0.112 * u, 0.881, -5.178, 0.162, 0.21, 0.066, u === 1 ? red : orange, Fx.lamp);
    for (let i = -1; i <= 1; i++) {
      const z = -2.753 + 1.435 * i;
      k.box(1.246 * d, (h + 1.192) / 2, z, 0.053, h - 1.397, 1.292, silver, Fx.panel);
      for (let j = 1.439; j < h - 0.083; j += 0.113) k.box(d * 1.266, j, z, 0.045, 0.026, 1.314, iron, Fx.chrome);
      k.box(d * 1.292, 1.398, z, 0.11, 0.096, 0.562, black, Fx.chrome);
    }
    if (!ladder) {
      k.box(1.06 * d, 3.123, -2.721, 0.08, 0.121, 4.766, iron, Fx.chrome);
      for (const n of [-1, 1]) {
        const z = -2.694 + 2.081 * n;
        k.box(1.188 * d, 2.149, z, 0.261, 1.927, 0.083, silver, Fx.chrome);
        k.box(1.143 * d, 3.234, z, 0.33, 0.34, 0.23, red, Fx.neon);
      }
    }
  }
}

function mirrors(k: Kit) {
  for (const d of [-1, 1]) {
    for (const h of [2.062, 2.716]) k.rod([1.111 * d, h, 4.876], [1.491 * d, h, 5.069], 0.024, silver, Fx.chrome, 6);
    k.post(d * 1.497, 2.043, 5.051, 0.047, 0.726, black, Fx.rubber, 8);
    k.box(1.537 * d, 2.414, 5.06, 0.228, 0.624, 0.141, black, Fx.panel, 0, -0.284 * d);
    k.box(1.542 * d, 2.417, 4.988, 0.189, 0.529, 0.052, silver, Fx.chrome, 0, -0.284 * d);
    k.rod([d * 0.733, 1.776, 5.102], [d * 0.243, 1.936, 5.066], 0.019, black, Fx.rubber, 6);
    k.box(d * 0.602, 1.931, 5.07, 0.944, 0.036, 0.034, black, Fx.rubber, 0, 0, -d * 0.079);
    k.rod([1.284 * d, 1.274, 1.632], [1.286 * d, 2.117, 1.628], 0.044, silver, Fx.chrome, 8);
  }
}
function stabilize(k: Kit) {
  for (const z of [-4.547, -0.977]) {
    k.box(0, 0.726, z, 6.874, 0.389, 0.551, iron, Fx.panel);
    for (const d of [-1, 1]) {
      k.box(2.408 * d, 0.736, z, 2.19, 0.295, 0.578, red, Fx.lacquer);
      for (let i = 0; i < 5; i++)
        k.box(d * (1.671 + i * 0.333), 0.739, z, 0.166, 0.311, 0.611, cream, Fx.lacquer, 0, 0, 0.312);
      k.box(d * 3.414, 0.097, z, 0.958, 0.137, 0.932, black, Fx.rubber);
      k.post(d * 3.414, 0.169, z, 0.161, 1.333, silver, Fx.chrome, 11);
      k.post(d * 3.414, 0.551, z, 0.227, 1.054, red, Fx.lacquer, 11);
      k.post(d * 3.414, 1.441, z, 0.251, 0.189, yellow, Fx.lamp, 11);
      k.post(d * 3.414, 1.628, z, 0.207, 0.095, iron, Fx.chrome, 11);
    }
  }
}
export function engine(g: Grounds, x: number, z: number, ladder: boolean) {
  const id = ladder ? 5 : 2;
  const wheels = [-3.363, -2.137, 3.953];
  g.draw((k) =>
    k.local(x, 0.028, z, 0, () => {
      k.box(0, 0.846, 0, 1.911, 0.493, 9.936, iron, Fx.panel);
      cab(k, id);
      axles(k, false, wheels);
      shutters(k, ladder);
      pump(k);
      if (ladder) stabilize(k);
    }),
  );
  g.detail(x, z, 109, (k) =>
    k.local(0, 0.028, 0, 0, () => {
      mirrors(k);
      axles(k, true, wheels);
    }),
  );
  g.solid(x, z, 2.719, 10.493, ladder ? 2.189 : 3.372);
  g.solid(x, z + 3.505, 2.662, 3.294, 1.298, 2.152);
  if (ladder)
    for (const u of [-4.547, -0.977]) for (const d of [-1, 1]) g.solid(x + 2.624 * d, z + u, 2.535, 0.913, 1.75);
  g.lamp(x, z + 5.353, 7.557, 0xffc76b, 0.512);
}
