import { Fx, type Kit, type V } from "./kit";
import { paint } from "./comet-floor";
import { headlamp, wireWheel } from "./red-kestrel";
import { pipe } from "./wind-up";
import { numberPlate } from "./speedway";

const { PI, sin, cos } = Math;
const { silver, ink, cream, brass, gold, red } = paint;
const moss = 0x116364,
  fern = 0x208275,
  lime = 0x7bdab6,
  leather = 0x914b28,
  umber = 0x672e1e;
const axle = 0.469,
  step = 1.092;
function mudguard(k: Kit, x: number, z: number, first: number, last: number, w: number) {
  k.sheet(
    24,
    10,
    (u, v) => {
      const a = first + (last - first) * u,
        b = PI * v;
      const r = 0.548 + 0.09 * sin(b);
      return [x + 0.5 * w * cos(b), axle + r * cos(a), z + r * sin(a)];
    },
    (_, v) => (v === 0.5 ? cream : moss),
    Fx.lacquer,
  );
  for (const s of [-1, 1]) {
    const edge = (i: number): V => {
      const a = first + ((last - first) * i) / 24;
      return [x + w * 0.5 * s, axle + 0.556 * cos(a), z + 0.556 * sin(a)];
    };
    for (let j = 0; j < 24; j++) k.rod(edge(j), edge(j + 1), 0.015, brass, Fx.chrome, 5, undefined, false);
    for (const i of [3, 21]) k.rod([x + s * 0.142, axle, z], edge(i), 0.021, silver, Fx.chrome, 6);
  }
}
function springs(k: Kit, x: number, z: number) {
  for (const s of [-1, 1]) {
    k.local(x + s * 0.188, axle, z, 0, () =>
      k.pitch(0, -0.349, () => {
        k.post(0, 0, 0, 0.042, 0.721, silver, Fx.chrome, 8);
        for (let i = 0; i <= 8; i++) k.post(0, 0.121 + 0.047 * i, 0, 0.077, 0.027, brass, Fx.chrome, 9);
        k.post(0, 0.518, 0, 0.074, 0.127, ink, Fx.lacquer, 9);
      }),
    );
  }
}
function chassis(k: Kit) {
  for (const d of [-1, 1]) k.local(0, axle, step * d, PI * 0.5, () => wireWheel(k, axle, moss));
  mudguard(k, 0, -step, -1.03, 1.271, 0.316);
  mudguard(k, 0, step, -1.526, 1.784, 0.351);
  springs(k, 0, step);
  for (const s of [-1, 1]) {
    k.rod([s * 0.158, axle, -step], [s * 0.158, 1.684, -0.66], 0.049, silver, Fx.chrome, 11);
    k.rod([s * 0.158, axle, -step], [s * 0.158, 0.901, -0.94], 0.078, moss, Fx.lacquer, 12);
    k.rod([s * 0.158, 0.861, -0.963], [s * 0.158, 0.917, -0.938], 0.082, brass, Fx.chrome, 11);
    const u = s * 0.132;
    pipe(
      k,
      [
        [u, 1.446, -0.711],
        [u, 0.981, -0.517],
        [u, 0.457, -0.369],
        [u, 0.36, 0.121],
        [u, 0.433, 0.501],
        [u, axle, step],
      ],
      0.043,
      0.041,
      moss,
      Fx.lacquer,
      15,
      7,
    );
    k.rod([u, 0.434, 0.319], [u, 1.113, 0.327], 0.042, moss, Fx.lacquer, 7);
    k.rod([u, 1.132, 0.281], [u, axle, step], 0.042, moss, Fx.lacquer, 7);
    k.box(s * 0.261, 0.417, -0.012, 0.255, 0.061, 0.202, ink, Fx.rubber);
  }
  k.rod([-0.17, 1.178, -0.839], [0.17, 1.178, -0.839], 0.072, moss, Fx.lacquer, 8);
  k.rod([-0.219, 1.647, -0.69], [0.219, 1.647, -0.69], 0.069, brass, Fx.chrome, 8);
  k.rod([0, 1.372, -0.746], [0, 1.138, 0.403], 0.113, ink, Fx.lacquer, 10);
  k.oval(0, 1.232, -0.224, 0.652, 0.539, 0.978, fern, Fx.lacquer, 20, 11, 0.192, 0, 0, 0.816);
  for (const d of [-1, 1]) {
    k.oval(0.289 * d, 1.245, -0.239, 0.139, 0.349, 0.641, cream, Fx.lacquer, 16, 8, 0.236, 0, 0, 0.819);
    k.oval(0.299 * d, 1.241, -0.253, 0.142, 0.259, 0.528, moss, Fx.lacquer, 16, 8, 0.243, 0, 0, 0.854);
    k.local(0.374 * d, 1.233, -0.277, d * PI * 0.5, () => numberPlate(k, 61, 0, 0, 0, 0.151, gold, Fx.chrome));
  }
  k.post(0, 1.467, -0.321, 0.101, 0.069, brass, Fx.chrome, 14);
  k.oval(0, 1.175, 0.456, 0.599, 0.213, 0.757, leather, Fx.lacquer, 16, 9, -0.134, 0, 0, 0.582);
  for (let i = 0; i < 8; i++) {
    k.oval(0, 1.216 + i * 0.014, 0.224 + i * 0.074, 0.583, 0.121, 0.079, leather, Fx.lacquer, 10, 6);
  }
}

function gauges(k: Kit) {
  k.local(0, 1.419, -0.977, 0, () => headlamp(k, 0.214));
  pipe(
    k,
    [
      [-0.689, 1.635, -0.371],
      [-0.401, 1.681, -0.528],
      [-0.213, 1.671, -0.686],
      [0.211, 1.671, -0.686],
      [0.419, 1.681, -0.528],
      [0.689, 1.635, -0.371],
    ],
    0.028,
    0.028,
    silver,
  );
  for (const d of [-1, 1]) {
    k.rod([d * 0.804, 1.601, -0.313], [d * 0.514, 1.665, -0.491], 0.049, ink, Fx.rubber, 9);
    k.rod([d * 0.479, 1.662, -0.481], [d * 0.754, 1.597, -0.492], 0.019, brass, Fx.chrome, 6);
    k.rod([d * 0.486, 1.681, -0.526], [d * 0.619, 1.927, -0.559], 0.022, silver, Fx.chrome);
    k.oval(d * 0.624, 1.96, -0.494, 0.245, 0.234, 0.113, brass, Fx.chrome, 12, 8, -0.01, -0.312 * d);
    k.oval(d * 0.612, 1.963, -0.463, 0.204, 0.193, 0.073, 0x8fb4be, Fx.motorGlass, 12, 8, -0.011, -0.311 * d);
    k.rod([d * 0.146, 1.362, -0.859], [d * 0.312, 1.366, -0.867], 0.021, brass, Fx.chrome, 8);
    k.oval(d * 0.317, 1.397, -0.881, 0.147, 0.148, 0.171, gold, Fx.lamp, 10, 6);
    pipe(
      k,
      [
        [d * 0.458, 1.671, -0.531],
        [d * 0.301, 1.476, -0.782],
        [d * 0.284, 0.847, -0.738],
        [d * 0.198, 0.619, -0.342],
      ],
      0.015,
      0.016,
      ink,
      Fx.rubber,
    );
  }
  k.oval(0, 0.717, 1.652, 0.283, 0.166, 0.139, red, Fx.lamp);
  k.box(0, 0.522, 1.644, 0.361, 0.214, 0.071, ink, Fx.paint);
  numberPlate(k, 1961, 0, 0.521, 1.685, 0.099, cream);
}
function engine(k: Kit) {
  k.rod([-0.241, 0.612, 0], [0.287, 0.612, 0], 0.231, ink, Fx.rubber, 18);
  for (const d of [-1, 1]) {
    k.local(0, 0.562, 0, 0, () =>
      k.pitch(0, d * 0.526, () => {
        k.post(0.049 * d, 0.113, 0, 0.142, 0.431, 0x455071, Fx.chrome, 12);
        for (let j = 0; j < 8; j++) k.post(0.049 * d, 0.185 + j * 0.043, 0, 0.179, 0.018, silver, Fx.chrome, 10);
        k.box(0.049 * d, 0.525, 0, 0.403, 0.159, 0.276, brass, Fx.chrome);
      }),
    );
    k.rod([0.239 * d, 0.611, 0], [0.308 * d, 0.611, 0], 0.193, silver, Fx.chrome, 17);
    k.rod([0.31 * d, 0.611, 0], [0.327 * d, 0.611, 0], 0.116, brass, Fx.chrome, 17);
    const x = d * 0.357;
    pipe(
      k,
      [
        [x * 0.44, 0.933, d * 0.12],
        [x, 0.94, -0.073],
        [x, 0.681, -0.346],
        [x, 0.359, -0.219],
        [x, 0.304, 0.596],
      ],
      0.052,
      0.048,
      silver,
    );
    k.rod([x, 0.294, 0.457], [x, 0.399, 1.441], 0.093, brass, Fx.chrome, 11, 0.118);
    k.rod([x, 0.396, 1.334], [x, 0.407, 1.551], 0.123, silver, Fx.chrome, 12);
    k.rod([x, 0.405, 1.552], [x, 0.405, 1.565], 0.081, ink, Fx.rubber, 11);
  }
}

function pannier(k: Kit, x: number, y: number, z: number) {
  k.oval(x, y, z, 0.754, 0.494, 0.503, umber, Fx.lacquer, 16, 8, 0, 0, 0, 0.318);
  k.oval(x, y + 0.114, z, 0.771, 0.303, 0.527, leather, Fx.lacquer, 16, 8, 0, 0, 0, 0.351);
  for (const s of [-1, 1]) {
    k.box(x + s * 0.219, y, z, 0.078, 0.497, 0.529, umber, Fx.lacquer);
    k.box(x + s * 0.218, y + 0.04, z + 0.277, 0.108, 0.114, 0.037, brass, Fx.chrome);
    k.box(x + s * 0.218, y + 0.04, z + 0.301, 0.067, 0.066, 0.019, leather);
    k.post(x + s * 0.132, y + 0.213, z, 0.028, 0.13, brass, Fx.chrome, 6);
  }
  k.rod([x - 0.151, y + 0.326, z], [x + 0.151, y + 0.326, z], 0.035, umber, Fx.lacquer, 7);
}
const shield = (u: number, v: number): V => {
  const a = u * 2 - 1;
  return [a * (0.402 - 0.045 * v), 1.082 + 0.415 * v - 0.093 * a ** 4, -0.289 + 0.123 * v + 0.16 * a * a];
};
function sidecar(k: Kit) {
  k.oval(0, 0.665, 0.129, 1.107, 0.721, 2.759, moss, Fx.lacquer, 24, 11, -0.061, 0, 0, 0.717);
  k.oval(0, 0.791, -0.524, 1.106, 0.751, 1.838, fern, Fx.lacquer, 24, 11, -0.114, 0, 0, 0.984);
  k.oval(0, 0.793, -0.536, 0.241, 0.772, 1.844, cream, Fx.lacquer, 20, 9, -0.11, 0, 0, 0.693);
  k.oval(0, 0.952, 0.358, 0.803, 0.267, 1.186, ink, Fx.rubber, 18, 9, 0, 0, 0, 0.723);
  k.oval(0, 1.012, 0.348, 0.734, 0.19, 0.733, leather, Fx.lacquer, 16, 9, 0, 0, 0, 0.51);
  k.oval(0, 1.213, 0.686, 0.793, 0.672, 0.178, leather, Fx.lacquer, 16, 9, 0.237, 0, 0, 0.487);
  for (let i = -3; i <= 3; i++)
    k.oval(i * 0.103, 1.232, 0.632, 0.106, 0.566, 0.157, umber, Fx.lacquer, 8, 6, 0.254, 0, 0, 0.633);
  for (const d of [-1, 1]) {
    k.oval(d * 0.445, 1.01, 0.262, 0.142, 0.227, 1.454, fern, Fx.lacquer, 12, 7, 0.041, 0, 0, 0.596);
    pipe(
      k,
      [
        [0.117 * d, 0.742, -1.427],
        [0.458 * d, 0.811, -0.881],
        [d * 0.541, 0.806, 0.348],
        [d * 0.393, 0.776, 1.342],
      ],
      0.024,
      0.024,
      gold,
    );
    k.rod([0.353 * d, 0.858, 0.889], [0.361 * d, 1.124, 1.357], 0.029, brass, Fx.chrome, 8);
    k.rod([d * 0.326, 0.713, -1.109], [d * 0.294, 0.935, -1.214], 0.033, brass, Fx.chrome, 8);
    k.oval(d * 0.285, 0.968, -1.244, 0.176, 0.183, 0.218, brass, Fx.chrome, 12, 7);
    k.oval(d * 0.285, 0.969, -1.304, 0.126, 0.134, 0.166, 0xffb440, Fx.lamp, 11, 6);
  }
  k.local(-0.823, axle, 0.461, -PI * 0.5, () => wireWheel(k, axle, fern));
  k.rod([-0.847, axle, 0.461], [1.411, axle, 0.461], 0.113, ink, Fx.lacquer, 10);
  mudguard(k, -0.823, 0.461, -1.407, 1.617, 0.349);
  springs(k, -0.823, 0.461);
  k.rod([-0.578, 1.018, 0.139], [-0.275, 0.663, 0.317], 0.042, silver, Fx.chrome, 8);
  k.rod([-0.988, 1.009, 0.161], [-0.317, 0.731, 0.319], 0.041, silver, Fx.chrome, 8);
  for (let i = 0; i < 12; i++) {
    for (const v of [0, 1])
      k.rod(shield(i / 12, v), shield((i + 1) / 12, v), 0.019, silver, Fx.chrome, 6, undefined, false);
  }
  for (const u of [0, 1]) k.rod(shield(u, 0), shield(u, 1), 0.029, brass, Fx.chrome, 7);
  k.box(0, 1.082, 1.169, 0.829, 0.07, 0.614, brass, Fx.chrome);
  pannier(k, 0, 1.373, 1.161);
}
export function owl(k: Kit) {
  k.local(0.861, 0, 0, 0, () => {
    chassis(k);
    gauges(k);
    engine(k);
    k.box(0, 1.142, 1.069, 0.834, 0.075, 0.527, silver, Fx.chrome);
    pannier(k, 0, 1.43, 1.074);
  });
  k.local(-0.58, 0, 0, 0, () => sidecar(k));
  k.rod([-0.323, 0.424, -0.463], [0.834, 0.481, -0.277], 0.062, ink, Fx.chrome, 9);
  k.rod([-0.324, 0.454, 0.934], [0.831, 0.469, 0.716], 0.063, ink, Fx.chrome, 9);
}
export function owlShield(k: Kit) {
  k.local(-0.58, 0, 0, 0, () => k.sheet(14, 3, shield, () => lime, Fx.glass, 1));
}
