import { Fx, type V, type Kit } from "./kit";
import type { Grounds } from "./grounds";
import { raisedLetters } from "./raised-letters";
import { star } from "./postcard";

const { sin, cos, PI } = Math;
export const tideColors = {
  ink: 0x172e4a,
  mint: 0x76e8bd,
  sea: 0x128c96,
  topaz: 0xffb034,
  ivory: 0xfff5dc,
  fire: 0xf86346,
  shell: 0xff9766,
};
const { ink, mint, sea, topaz, ivory, fire, shell } = tideColors;

function face(k: Kit) {
  const plum = 0x231834,
    coat = 0x924d2b,
    light = 0xd78948,
    cream = 0xffdf9c;
  k.oval(0, 0.313, 0, 2.389, 1.631, 1.283, coat, Fx.lacquer, 20, 15, -0.081);
  k.oval(0, 0.311, 0.246, 1.863, 1.51, 1.279, cream, Fx.lacquer, 20, 15);
  k.oval(-0.076, 1.317, 0, 2.382, 1.783, 1.922, light, Fx.lacquer, 24, 16, 0, -0.025, 0.063, 0.866);
  k.oval(-0.074, 1.133, 0.372, 2.24, 1.479, 1.533, 0xefab60, Fx.lacquer, 24, 16, 0, -0.025, 0.058, 0.889);
  k.oval(-0.052, 1.009, 0.761, 1.886, 1.152, 1.009, cream, Fx.lacquer, 22, 14, 0, -0.025, 0.063);
  k.oval(0, 0.848, 1.206, 0.449, 0.422, 0.254, plum, Fx.paint, 17, 12);
  k.oval(0, 0.769, 1.237, 0.297, 0.226, 0.237, 0xff8177, Fx.lacquer, 12, 7);
  for (const d of [-1, 1]) {
    k.oval(1.036 * d - 0.073, 1.69 + d * 0.093, -0.142, 0.584, 0.586, 0.383, coat, Fx.lacquer, 15, 9);
    k.oval(1.079 * d - 0.073, 1.68 + d * 0.093, -0.022, 0.397, 0.402, 0.236, shell, Fx.lacquer, 14, 8);
    k.oval(0.456 * d - 0.079, 1.449 + d * 0.056, 1.022, 0.323, 0.394, 0.202, plum, Fx.lacquer, 16, 11, 0, d * 0.37);
    k.oval(0.459 * d - 0.138, 1.53 + d * 0.056, 1.103, 0.123, 0.138, 0.068, ivory, Fx.lamp, 10, 7);
    k.oval(0.656 * d - 0.048, 1.075 + d * 0.057, 1.021, 0.343, 0.224, 0.151, 0xff8d67, Fx.lacquer, 12, 8, 0, d * 0.33);
    k.oval(d * 0.203 - 0.019, 1.079, 1.238, 0.592, 0.443, 0.332, ivory, Fx.lacquer, 18, 11, 0.127, d * 0.148);
    k.oval(
      d * 0.537 - 0.062,
      1.787 + d * 0.051,
      0.858,
      0.347,
      0.095,
      0.189,
      cream,
      Fx.lacquer,
      13,
      9,
      0,
      d * 0.314,
      d * 0.252,
    );
    for (let i = -1; i <= 1; i++) {
      const whisker = (v: number): V => [
        d * (0.374 + v * 1.214),
        1.063 + d * 0.046 + i * (0.086 + 0.187 * v) + 0.053 * sin(PI * v),
        1.366 - 0.516 * v * v,
      ];
      for (let j = 0; j < 5; j++) k.rod(whisker(j / 5), whisker((j + 1) / 5), 0.021, ivory, Fx.lamp, 6, 0.018, false);
      k.oval(d * 0.312, 1.096 + 0.076 * i, 1.382 - 0.014 * i * i, 0.046, 0.049, 0.04, coat, Fx.lacquer, 7, 4);
    }
    k.rod([1.028 * d, 0.638, 0.14], [0.614 * d, 0.153, 1.131], 0.35, coat, Fx.lacquer, 12, 0.28);
    k.oval(d * 0.611, 0.152, 1.15, 0.661, 0.601, 0.628, coat, Fx.lacquer, 14, 11);
    for (let j = 0; j < 4; j++) {
      k.oval(
        d * (0.482 + 0.024 * sin(j)),
        -0.105 + j * 0.146,
        1.359,
        0.377,
        0.173,
        0.273,
        0x78391e,
        Fx.lacquer,
        12,
        7,
        0,
        0.362 * d,
      );
    }
  }
  k.oval(-0.036, 1.246, 1.308, 0.459, 0.291, 0.346, plum, Fx.lacquer, 16, 11, 0, 0, 0.104, 0.782);
  k.oval(-0.127, 1.307, 1.445, 0.113, 0.059, 0.044, 0xa0969a, Fx.lacquer, 11, 7);
}
function fan(k: Kit) {
  k.oval(0, 0.304, 1.21, 1.193, 1.06, 0.427, fire, Fx.lacquer, 15, 10);
  for (let j = -4; j <= 4; j++) {
    const a = j * 0.296;
    const u = sin(a),
      v = cos(a);
    const dot = (r: number): V => [r * u, -0.121 + r * v, 1.318 - 0.089 * r];
    k.rod(dot(0.084), dot(0.932), 0.078, j % 2 ? shell : fire, Fx.lacquer, 10, 0.194);
    k.oval(...dot(0.934), 0.394, 0.394, 0.394, j % 2 ? shell : fire, Fx.lacquer, 11, 8);
    k.rod(
      [0.11 * u, -0.121 + 0.11 * v, 1.391],
      [0.975 * u, -0.121 + 0.975 * v, 1.441],
      0.024,
      0xffda75,
      Fx.lamp,
      7,
      0.029,
    );
  }
  k.oval(0, -0.081, 1.387, 0.608, 0.237, 0.332, topaz, Fx.lacquer, 15, 9);
}
function wave(k: Kit, d: number, a: number) {
  const layer = d > 0,
    front = layer ? 0.351 : -0.064,
    c = layer ? mint : sea;
  const swell = (t: number) => {
    const q = layer ? t - 0.162 : t;
    return 0.044 + 0.83 * Math.exp(-((q - 0.714) ** 2) / 0.031) + 0.184 * sin(8 * q);
  };
  k.sheet(
    24,
    4,
    (t, v) => {
      const x = 0.617 + t * 4.215 - 0.061 * v - 0.361 * v * v * swell(t);
      const h = layer ? 0.627 : 1.16;
      return [a * x, 5.74 + v * (0.232 + h * swell(t)), front + 0.184 * sin(PI * v)];
    },
    () => c,
    Fx.lacquer,
  );
  const wavelet = (t: number): V => {
    const a0 = (t - 0.311) * PI * 1.622;
    return [a * ((layer ? 3.942 : 3.087) + 0.402 * cos(a0)), (layer ? 6.472 : 7.02) + 0.259 * sin(a0), front + 0.093];
  };
  for (let j = 0; j <= 13; j++) {
    const p = wavelet(j / 13),
      r = 0.437 - (0.221 * j) / 13;
    k.oval(...p, r, r, r, ivory, Fx.lacquer, 9, 6);
  }
  for (let i = 1; i <= 3; i++) {
    const u = (layer ? 4.061 : 2.073) + 0.248 * i;
    k.oval(
      a * u,
      (layer ? 6.46 : 6.736) + sin(i * 4.371) * 0.262,
      0.223 + 0.071 * d,
      0.314 - 0.052 * i,
      0.386 - 0.066 * i,
      0.313 - 0.052 * i,
      i === 1 ? mint : ivory,
      Fx.lacquer,
      9,
      6,
    );
  }
}
export function otterArch(g: Grounds) {
  const z = -12.491,
    span = 5.433;
  g.draw((k) =>
    k.local(0, 0, z, PI, () => {
      for (const d of [-1, 1]) {
        const u = d * span;
        k.post(u, 0.035, 0, 0.398, 5.638, sea, Fx.lacquer, 12, 0.264);
        k.post(u, 0.045, 0, 0.601, 0.81, ink, Fx.panel, 12, 0.527);
        k.post(u, 0.721, 0, 0.55, 0.234, topaz, Fx.lacquer, 12);
        k.post(u, 1.027, 0, 0.436, 0.123, ivory, Fx.lamp, 10);
        for (let j = 0; j < 5; j++) k.post(u, 1.412 + 0.46 * j, 0, 0.421 - j * 0.012, 0.178, ivory, Fx.lacquer, 10);
        k.rod([u, 3.313, 0], [u - d * 1.417, 4.559, 0], 0.18, sea, Fx.lacquer, 10);
        k.post(u, 5.027, 0, 0.483, 0.277, topaz, Fx.chrome, 12);
        k.oval(u, 5.638, 0, 0.819, 0.918, 0.824, ivory, Fx.lamp, 16, 10);
        k.post(u, 5.941, 0, 0.41, 0.237, ink, Fx.lacquer, 10, 0.163);
        k.post(u, 6.141, 0, 0.092, 0.317, topaz, Fx.chrome, 10, 0.012);
      }
      k.box(0, 4.892, 0, 10.892, 1.641, 0.768, ink, Fx.panel);
      k.box(0, 5.731, 0, 11.327, 0.155, 0.932, sea, Fx.lacquer);
      k.box(0, 4.086, 0, 11.25, 0.133, 0.877, topaz, Fx.lacquer);
      k.box(0, 4.004, 0, 10.576, 0.077, 0.633, ivory, Fx.lamp);
      k.local(0, 5.996, 0, 0, () => {
        face(k);
        k.local(0, -0.337, 0, 0, () => fan(k));
      });
      for (const d of [-1, 1]) for (const a of [-1, 1]) wave(k, d, a);
    }),
  );
  g.detail(0, z, 236, (k) => {
    for (const d of [-1, 1]) {
      k.local(0, 4.888, 0, d === 1 ? 0 : PI, () => {
        raisedLetters(k, "OTTER POINT", 0, 0, 0.408, 0.786, ivory, 1.069, Fx.lamp);
        for (const sign of [-1, 1]) {
          star(k, sign * 4.921, 0.046, 0.424, 0.314, topaz, Fx.lamp, 5);
          for (let i = 0; i < 16; i++)
            k.oval(sign * (0.16 + i * 0.312), 0.668, 0.395, 0.064, 0.064, 0.082, mint, Fx.lamp, 6, 4);
        }
      });
    }
  });
  for (const d of [-1, 1]) {
    g.solid(span * d, z, 1.02, 1.023, 6.322);
    g.lamp(span * d, z, 11.622, 0xffd193, 0.964);
  }
  g.solid(0, z, 11.2, 0.886, 1.846, 3.978);
  g.solid(0, z, 2.567, 2.432, 2.384, 5.759);
}
