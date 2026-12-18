import type { Grounds } from "./grounds";
import { Fx, tone, type Kit } from "./kit";
import { container } from "./port";
import { cream, iron } from "./scenery";

const { sin, cos, PI } = Math;
const tire = 0x24273a,
  steel = 0x96a5ae,
  glass = 0x314861,
  orange = 0xff8722;
const livery = [
  [0x237da1, 0xf4a526, 0x994530],
  [0xc23023, 0xffdb9a, 0x246685],
  [0xedb63c, 0x185853, 0x41817e],
  [0xf2e0bb, 0xd83929, 0xc27c33],
];

export function axles(k: Kit, detail: boolean, positions = [-7.063, -5.827, -4.591, 2.083, 3.319, 6.524]) {
  for (const z of positions) {
    if (!detail) k.box(0, 0.509, z, 1.787, 0.272, 0.283, iron);
    for (const d of [-1, 1]) {
      const rear = z !== positions.at(-1),
        w = rear ? 0.593 : 0.398;
      const a = (x: number, r: number, c: number, len: number, fx = Fx.chrome, n = 12) =>
        k.rod([d * x, 0.505, z], [d * (x + len), 0.505, z], r, c, fx, n);
      if (!detail) {
        a(1.221 - w, 0.519, tire, w, Fx.rubber, 16);
        a(1.218, 0.306, steel, 0.014);
        continue;
      }
      if (rear) a(0.907, 0.521, 0x151725, 0.032, Fx.rubber, 16);
      a(1.228, 0.266, iron, 0.019);
      a(1.239, 0.176, steel, 0.098, Fx.chrome, 10);
      a(1.329, 0.095, iron, 0.017, Fx.panel, 10);
      for (let j = 0; j < 6; j++) {
        const t = (j * PI) / 3,
          y = 0.505 + 0.215 * cos(t),
          x = z + 0.215 * sin(t);
        k.rod([1.238 * d, y, x], [1.267 * d, y, x], 0.023, cream, Fx.chrome, 5);
      }
    }
  }
}
function cab(k: Kit, color: number, band: number, id: number) {
  k.box(0, 1.464, 6.341, 2.466, 0.794, 2.787, color, Fx.lacquer);
  k.box(0, 2.404, 6.18, 2.419, 1.241, 2.408, glass, Fx.motorGlass);
  k.box(0, 2.439, 7.36, 2.388, 1.236, 0.51, glass, Fx.motorGlass, -0.179);
  k.box(0, 2.324, 5.346, 2.453, 1.674, 0.747, color, Fx.lacquer);
  k.box(0, 3.157, 6.288, 2.501, 0.357, 2.763, color, Fx.lacquer);
  k.box(0, 3.518, 5.885, 2.427, 0.647, 1.751, color, Fx.lacquer);
  k.box(0, 3.526, 6.81, 2.403, 0.516, 1.09, color, Fx.lacquer, 0.511);
  k.box(0, 3.026, 7.644, 2.542, 0.128, 0.538, tire, Fx.lacquer);
  k.box(0, 0.794, 7.497, 2.526, 0.698, 0.718, color, Fx.lacquer);
  k.box(0, 0.473, 7.661, 2.579, 0.211, 0.559, steel, Fx.chrome);
  k.box(0, 1.033, 7.856, 1.593, 0.951, 0.189, tire, Fx.rubber);
  k.box(0, 1.647, 7.737, 2.332, 0.11, 0.084, band);
  for (let j = 0; j < 5; j++) {
    k.box(0, 0.765 + j * 0.158, 7.959, 1.399 + j * 0.035, 0.064, 0.063, j === 4 ? cream : steel, Fx.chrome);
  }
  k.front(0, 0.633, 8.009, 0.548, 0.228, cream, Fx.plate + id);
  k.box(0, 1.368, 8.016, 0.184, 0.184, 0.064, band, Fx.chrome, 0, 0, PI / 4);
  for (const d of [-1, 1]) {
    k.box(1.211 * d, 2.417, 7.513, 0.117, 1.237, 0.18, color, Fx.lacquer, -0.179);
    k.box(1.222 * d, 2.374, 5.884, 0.056, 1.173, 0.123, tire);
    k.box(1.244 * d, 1.844, 6.375, 0.058, 0.114, 2.654, color);
    k.box(1.247 * d, 1.649, 6.362, 0.067, 0.122, 2.711, band);
    k.box(1.254 * d, 1.51, 6.681, 0.068, 0.077, 2.109, cream);
    k.box(1.251 * d, 1.377, 6.133, 0.084, 0.107, 0.401, iron, Fx.chrome);
    k.box(1.193 * d, 1.117, 6.521, 0.249, 0.141, 1.161, tire);
    for (const u of [-1, 1])
      k.box(1.167 * d, 0.854, 6.521 + 0.628 * u, 0.244, 0.526, 0.113, iron, Fx.rubber, -0.394 * u);
    k.box(0.948 * d, 0.792, 5.301, 0.484, 0.669, 0.866, color, Fx.panel);
    k.box(1.127 * d, 0.82, 7.347, 0.079, 0.507, 0.572, tire);
    for (const y of [0.659, 0.908]) k.box(1.227 * d, y, 7.362, 0.172, 0.061, 0.476, steel, Fx.chrome);
    k.box(1.004 * d, 0.862, 7.867, 0.449, 0.435, 0.089, tire);
    k.box(1.008 * d, 0.963, 7.921, 0.392, 0.158, 0.046, 0xffe3a4, Fx.lamp);
    k.box(1.061 * d, 0.772, 7.918, 0.281, 0.099, 0.038, orange, Fx.lamp);
    k.box(1.203 * d, 2.621, 5.065, 0.193, 2.156, 0.192, color);
    k.box(1.326 * d, 2.174, 4.777, 0.128, 2.78, 0.178, steel, Fx.chrome);
    k.post(1.324 * d, 3.361, 4.779, 0.133, 0.352, steel, Fx.chrome, 8);
  }
}
function mirrors(k: Kit, id: number) {
  for (const d of [-1, 1]) {
    for (const h of [1.953, 2.872]) k.rod([1.141 * d, h, 7.488], [1.558 * d, h, 7.616], 0.031, steel, Fx.chrome, 7);
    k.post(1.539 * d, 1.929, 7.604, 0.039, 0.947, iron);
    for (const [h, y] of [
      [0.496, 2.566],
      [0.234, 2.148],
    ]) {
      k.box(1.516 * d, y, 7.591, 0.271, h, 0.176, tire, Fx.lacquer, 0, -0.26 * d);
      k.box(1.528 * d, y, 7.502, 0.236, h * 0.866, 0.018, 0x8ba5b3, Fx.chrome, 0, -0.26 * d);
    }
    k.rod([d * 0.715, 1.845, 7.761], [d * 0.405, 2.011, 7.723], 0.019, tire, Fx.rubber, 6);
    k.box(0.502 * d, 2.013, 7.713, 0.866, 0.047, 0.045, iron, Fx.rubber, 0, 0, -d * 0.066);
    k.rod([d * 0.836, 3.293, 7.426], [d * 0.842, 3.972, 7.111], 0.009, iron, Fx.wire, 5);
    k.box(1.249 * d, 1.356, 7.153, 0.048, 0.115, 0.334, orange, Fx.lamp);
    k.box(1.259 * d, 1.366, 5.556, 0.072, 0.394, 0.392, cream, Fx.lacquer, 0, 0, 0);
    k.local(1.303 * d, 1.366, 5.556, PI * 0.5 * d, () =>
      k.front(0, 0, 0, 0.355, 0.356, 0xffffff, Fx.decal, 1, 1, 0, 10 + id),
    );
  }
  for (let j = -2; j <= 2; j++)
    k.box(0.482 * j, 3.216, 7.686, 0.184, 0.094, 0.082, j === 0 ? 0x69dfaa : orange, Fx.lamp);
  axles(k, true);
}
function trailer(k: Kit, color: number, tint: number, id: number) {
  k.box(0, 0.993, 4.258, 1.467, 0.193, 5.977, tire);
  k.box(0, 1.193, -1.819, 2.517, 0.197, 12.561, iron, Fx.panel);
  k.box(0, 1.275, -1.819, 2.543, 0.095, 12.529, tone(color, 0.777));
  k.local(0, 1.31, -1.814, PI / 2, () => container(k, tint, id));
  k.box(0, 0.892, -7.962, 2.519, 0.463, 0.226, iron);
  k.box(0, 0.496, -8.022, 2.365, 0.138, 0.214, steel, Fx.chrome);
  k.local(0, 0.829, -8.088, PI, () => k.front(0, 0, 0, 0.532, 0.213, cream, Fx.plate + id));
  for (const d of [-1, 1]) {
    for (const z of [-7.712, -3.911, 1.413, 3.963]) k.box(0.993 * d, 0.755, z, 0.425, 0.756, 0.065, tire, Fx.rubber);
    for (const z of [-3.429, -0.532, 0.861]) k.box(1.007 * d, 0.744, z, 0.078, 0.854, 0.098, iron);
    for (const y of [0.577, 0.827]) k.box(1.164 * d, y, -1.261, 0.124, 0.096, 4.881, steel, Fx.chrome);
    k.rod([d * 0.697, 0.744, 4.207], [d * 0.697, 0.744, 4.942], 0.311, steel, Fx.chrome, 11);
    k.box(0.827 * d, 0.879, -8.079, 0.544, 0.173, 0.122, 0xd62b37, Fx.red);
    k.box(1.144 * d, 0.879, -8.079, 0.135, 0.173, 0.123, orange, Fx.lamp);
    for (let j = -3; j <= 3; j++) {
      const v = -1.821 + j * 1.891;
      k.box(1.273 * d, 1.175, v, 0.05, 0.082, 0.674, cream);
      k.box(1.278 * d, 1.168, v + 0.417, 0.055, 0.114, 0.172, orange, Fx.lamp);
    }
    k.box(1.155 * d, 0.959, -8.091, 0.081, 0.731, 0.09, iron);
    k.box(1.094 * d, 2.151, -8.013, 0.228, 0.292, 0.082, cream, Fx.panel);
  }
  axles(k, false);
}
export function truck(g: Grounds, x: number, z: number, angle: number, id: number, base = 0.023) {
  const [color, band, tint] = livery[id % livery.length];
  const side = Math.abs(sin(angle)) > 0.5;
  g.solid(x, z, side ? 16.165 : 2.601, side ? 2.601 : 16.165, 4.02, base);
  g.draw((k) =>
    k.local(x, base, z, angle, () => {
      cab(k, color, band, id);
      trailer(k, color, tint, id);
    }),
  );
  g.detail(x, z, 104, (k) => k.local(0, base, 0, 0, () => mirrors(k, id)), angle);
}
