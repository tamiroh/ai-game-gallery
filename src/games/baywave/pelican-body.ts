import { Fx, type Kit, tone, type V } from "./kit";
import { colors } from "./pelican-rail";
import { star } from "./postcard";

const { cream, white, teal, navy, ink, coral, gold, copper, lemon, silver } = colors;
const { PI, sin, cos, abs } = Math;

export function beak(k: Kit, c: number) {
  k.oval(0, 0.961, -1.078, 1.274, 0.785, 0.734, white, Fx.lacquer, 20, 11, -0.207, 0, 0, 0.841);
  k.oval(0, 0.834, -1.42, 0.869, 0.444, 0.678, 0xf67f1d, Fx.lacquer, 18, 9, -0.163, 0, 0, 0.805);
  k.oval(0, 0.947, -1.472, 0.878, 0.069, 0.653, 0xa23721, Fx.lacquer, 16, 6, -0.136, 0, 0, 0.666);
  k.oval(0, 0.989, -1.488, 0.926, 0.152, 0.666, gold, Fx.lacquer, 20, 8, -0.115, 0, 0, 0.69);
  k.oval(0, 0.943, -1.801, 0.176, 0.126, 0.105, 0xf87520, Fx.lacquer, 10, 6, -0.451);
  for (const d of [-1, 1]) {
    k.oval(0.398 * d, 1.116, -1.336, 0.234, 0.286, 0.081, cream, Fx.lacquer, 11, 7, -0.327, -d * 0.496);
    k.oval(0.399 * d, 1.114, -1.357, 0.147, 0.211, 0.077, ink, Fx.lacquer, 11, 7, -0.281, -d * 0.496);
    k.oval(0.401 * d, 1.144, -1.403, 0.041, 0.054, 0.023, white, Fx.lamp, 9, 5);
    k.oval(0.554 * d, 0.998, -1.243, 0.119, 0.071, 0.153, 0xfd9065, Fx.lacquer, 8, 5, 0, -0.477 * d);
    k.oval(0.241 * d, 1.042, -1.539, 0.061, 0.018, 0.111, copper, Fx.lacquer, 8, 4, -0.115, 0.156 * d);
  }
  k.oval(0, 1.303, -1.047, 0.66, 0.057, 0.588, navy, Fx.lacquer, 14, 5, -0.039);
  k.post(0, 1.293, -0.979, 0.275, 0.105, c, Fx.lacquer, 14, 0.243);
  k.oval(0, 1.372, -0.936, 0.534, 0.161, 0.536, c, Fx.lacquer, 12, 6, -0.112);
  k.oval(0, 1.328, -1.243, 0.157, 0.16, 0.055, gold, Fx.chrome, 12, 6);
  k.local(0, 1.329, -1.277, PI, () => star(k, 0, 0, 0, 0.063, white, Fx.lamp, 5));
}
function tail(k: Kit) {
  for (let i = -2; i <= 2; i++) {
    const d = abs(i);
    k.oval(
      0.169 * i,
      1.123 - d * 0.044,
      0.954,
      0.313,
      0.173,
      0.638 - d * 0.077,
      d === 1 ? cream : white,
      Fx.lacquer,
      9,
      5,
      -0.512 + i * i * 0.044,
      0.29 * i,
    );
  }
  k.oval(0, 0.877, 1.089, 0.858, 0.263, 0.113, navy, Fx.lacquer, 14, 6, 0, 0, 0, 0.551);
  for (let i = -2; i <= 2; i++) star(k, 0.137 * i, 0.877, 1.154, 0.078 - abs(i) * 0.014, lemon, Fx.lamp, 5);
  for (const d of [-1, 1]) {
    k.oval(0.582 * d, 0.761, 1.037, 0.241, 0.26, 0.127, copper, Fx.chrome, 12, 7, 0, d * 0.323);
    k.oval(0.597 * d, 0.764, 1.064, 0.184, 0.198, 0.149, coral, Fx.neon, 12, 7, 0, d * 0.323);
  }
}
function feather(k: Kit, d: number) {
  k.oval(0.911 * d, 0.864, -0.007, 0.141, 0.339, 1.261, white, Fx.lacquer, 14, 7, -0.143);
  for (let i = 0; i < 3; i++) {
    k.oval(
      0.957 * d,
      1.007 - 0.137 * i,
      0.312 - 0.111 * i,
      0.097,
      0.153,
      1.129 - 0.106 * i,
      i === 1 ? cream : white,
      Fx.lacquer,
      11,
      5,
      -0.272 + 0.099 * i,
    );
  }
  k.local(0.966 * d, 0.861, -0.441, (PI / 2) * d, () => {
    k.rod([0, 0, -0.066], [0, 0, 0.041], 0.206, copper, Fx.chrome, 14);
    k.rod([0, 0, 0.039], [0, 0, 0.059], 0.175, navy, Fx.lacquer, 14);
    star(k, 0, 0, 0.066, 0.146, lemon, Fx.lamp, 5);
  });
}

function shell(k: Kit, c: number) {
  const power = (n: number) => Math.sign(n) * abs(n) ** 0.438;
  const outline = (u: number, r: number): V => {
    const a = u * PI * 2;
    return [r * 0.944 * power(sin(a)), 0, r * 1.126 * power(cos(a))];
  };
  const form = (u: number, r: number, y: number): V => {
    const p = outline(u, r);
    p[1] = y + Math.max(0, y - 0.77) * (0.371 * p[2] * p[2] - 0.043 * p[2]);
    return p;
  };
  const pieces = [
    [0.745, 0.32, navy],
    [0.937, 0.41, navy],
    [0.989, 0.541, c],
    [1, 0.592, gold],
    [1, 0.636, cream],
    [1, 0.753, c],
    [0.991, 0.921, c],
    [0.977, 1.031, c],
    [0.947, 1.088, cream],
    [0.895, 1.089, white],
    [0.877, 1.036, tone(c, 0.586)],
    [0.821, 0.606, navy],
    [0.681, 0.491, navy],
  ];
  for (let i = 1; i < pieces.length; i++) {
    const [r, y, col] = pieces[i],
      [r0, y0] = pieces[i - 1];
    k.sheet(
      32,
      1,
      (u, v) => form(u, v ? r : r0, v ? y : y0),
      () => col,
      col === gold ? Fx.chrome : Fx.lacquer,
      1,
    );
  }
  k.oval(0, 0.426, 0, 1.607, 0.121, 1.874, navy, Fx.rubber, 10, 5, 0, 0, 0, 0.277);
  for (const d of [-1, 1]) {
    feather(k, d);
    k.box(0.782 * d, 0.519, 0, 0.037, 0.037, 1.621, cream, Fx.lamp);
  }
}

function seat(k: Kit, c: number) {
  k.oval(0, 0.653, 0.258, 0.743, 0.452, 0.724, ink, Fx.rubber, 10, 5, 0, 0, 0, 0.391);
  k.oval(0, 0.907, 0.148, 0.755, 0.145, 0.695, navy, Fx.rubber, 12, 6, -0.062, 0, 0, 0.47);
  k.oval(0, 1.292, 0.418, 0.725, 1.046, 0.273, c, Fx.lacquer, 13, 8, 0.093, 0, 0, 0.511);
  k.oval(0, 1.344, 0.349, 0.655, 0.871, 0.193, navy, Fx.rubber, 12, 7, 0.092, 0, 0, 0.473);
  k.oval(0, 1.802, 0.446, 0.506, 0.419, 0.217, ink, Fx.rubber, 12, 7, 0, 0, 0, 0.577);
  k.oval(0, 1.846, 0.494, 0.501, 0.137, 0.182, cream, Fx.paint, 11, 5, 0.08, 0, 0, 0.455);
  for (const d of [-1, 1]) {
    k.oval(d * 0.319, 1.299, 0.332, 0.117, 0.872, 0.373, ink, Fx.rubber, 9, 6, 0.147, 0, 0, 0.57);
    k.rod([d * 0.269, 1.011, 0.299], [d * 0.267, 1.176, -0.349], 0.049, silver, Fx.chrome, 8);
    k.rod([d * 0.267, 1.173, -0.344], [d * 0.22, 1.358, -0.328], 0.031, copper, Fx.chrome, 8);
    k.rod([d * 0.167, 1.372, -0.324], [d * 0.281, 1.372, -0.324], 0.043, navy, Fx.rubber, 9);
  }
  k.oval(0, 1.191, -0.215, 0.691, 0.177, 0.279, ink, Fx.rubber, 12, 7, 0, 0, 0, 0.651);
  k.rod([-0.214, 1.369, -0.318], [0.214, 1.369, -0.318], 0.035, silver, Fx.chrome, 10);
  k.oval(0, 1.195, -0.328, 0.674, 0.148, 0.116, c, Fx.lacquer, 12, 6, 0, 0, 0, 0.58);
}
export function coach(k: Kit, c: number, lead: boolean, last: boolean) {
  shell(k, c);
  for (const d of [-1, 1]) {
    k.local(0.441 * d, 0, 0, 0, () => seat(k, c === gold ? teal : c));
    if (d > 0 ? !last : !lead) k.oval(0, 0.431, 0.907 * d, 0.312, 0.283, 0.504, silver, Fx.chrome, 10, 6);
  }
  if (lead) k.local(0, -0.108, 0, 0, () => beak(k, c));
  if (last) tail(k);
}
