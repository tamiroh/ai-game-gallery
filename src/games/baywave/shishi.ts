import * as T from "three";
import { Fx, Kit, type V } from "./kit";
import { lionDance, lionGate } from "./lion-dance";
import type { Scenery } from "./scenery";

const { sin, cos, PI } = Math;
const red = 0xdc2719,
  poppy = 0xf63b21,
  gold = 0xffb326,
  cream = 0xffebbc,
  ink = 0x23162b,
  wine = 0x701529,
  black = 0x140e21;

function stroke(k: Kit, points: V[], r: number, tint: number, end = r, fx = Fx.lacquer, n = 12) {
  const path = new T.CatmullRomCurve3(points.map(([x, y, z]) => new T.Vector3(x, y, z)));
  k.tube(path, (t) => (1 - t) * r + t * end, tint, fx, n, 7);
}
function frill(k: Kit, d: number) {
  for (let i = 0; i < 12; i++) {
    const t = i / 11,
      a = t * 3.277 - 0.11;
    const x = d * 2.825 * sin(a),
      y = 1.513 + 2.057 * cos(a);
    const dx = d * (0.302 + 0.651 * sin(a)),
      dy = 1.111 * cos(a) - 0.392;
    const z = -0.791 + 0.201 * cos(3 * i);
    const p = (u: number): V => [
      x + dx * u + 0.157 * sin(u * 5.76 + i) * d,
      y + dy * u - 0.321 * u * u,
      z + 1.117 * u - 0.683 * u * u,
    ];
    stroke(k, [p(0), p(0.45), p(0.83), p(1.321)], 0.522, i % 3 === 2 ? 0xe9c786 : 0xfff0cb, 0.011, Fx.silk, 10);
    const h = (u: number): V => {
      const [x, y, z] = p(u);
      return [x, y, z + 0.429 - 0.302 * u];
    };
    stroke(k, [h(0.162), h(0.63), h(1.31)], 0.109, cream, 0.004, Fx.ricePaper, 8);
  }
  for (const t of [0, 1, 2]) {
    const x = d * (2.819 + 0.247 * t),
      y = 1.019 - 0.246 * t;
    stroke(
      k,
      [
        [d * 2.233, 1.511, 0.093],
        [x, 1.32, 0.879],
        [x + d * 0.164, y, 0.799],
        [x + d * 0.072, y - 1.375, 0.667],
        [x + d * 0.494, y - 2.249, 0.559],
      ],
      0.32,
      t === 1 ? cream : 0xfff7de,
      0.025,
      Fx.silk,
      14,
    );
  }
}
function crest(k: Kit, d: number) {
  k.oval(d * 2.889, 3.026, 0.201, 2.993, 1.313, 0.874, ink, Fx.lacquer, 16, 10, 0, -d * 0.092, d * 0.717, 0.739);
  k.oval(d * 2.937, 3.107, 0.309, 2.678, 1.113, 0.847, red, Fx.lacquer, 17, 11, 0, -d * 0.092, d * 0.717, 0.799);
  k.oval(d * 2.954, 3.089, 0.582, 2.261, 0.693, 0.455, gold, Fx.chrome, 15, 10, 0, -d * 0.092, d * 0.717);
  k.oval(d * 2.938, 3.046, 0.686, 1.801, 0.391, 0.39, wine, Fx.lacquer, 15, 9, 0, -d * 0.092, d * 0.717);
  k.oval(d * 2.644, 2.591, 0.788, 0.476, 0.347, 0.29, gold, Fx.ricePaper);
  for (let i = 0; i < 2; i++) {
    const dx = 0.071 * i;
    stroke(
      k,
      [
        [d * 0.393, 2.851, 1.735 + dx],
        [d * 1.052, 3.156, 1.693 + dx],
        [d * 1.552, 3.521, 1.251 + dx],
        [d * 2.059, 3.558, 1.074 + dx],
        [d * 2.529, 3.884, 1.152 + dx],
      ],
      i ? 0.102 : 0.254,
      i ? gold : ink,
      i ? 0.014 : 0.046,
      i ? Fx.ricePaper : Fx.lacquer,
    );
  }
}
function eye(k: Kit, d: number) {
  k.local(1.42 * d, 1.792, 1.767, d * 0.219, () => {
    k.oval(0.052 * d, 0.182, -0.174, 2.621, 2.353, 1.774, red, Fx.lacquer, 24, 15);
    for (const [r, z, c, fx] of [
      [1.095, 0.409, ink, Fx.lacquer],
      [0.994, 0.506, gold, Fx.chrome],
      [0.868, 0.622, ink, Fx.lacquer],
      [0.775, 0.691, cream, Fx.ricePaper],
    ]) {
      k.rod([0, 0, z - 0.296], [0, 0, z + 0.113], r, c, fx, 28, r * 0.936);
    }
    k.oval(-0.126 * d, -0.064, 0.791, 1.263, 1.253, 0.577, 0xe78918, Fx.lacquer, 19, 11);
    k.oval(-0.124 * d, -0.073, 0.918, 1.04, 1.073, 0.489, black, Fx.lacquer, 19, 11);
    k.oval(-0.152 * d - 0.168, 0.117, 1.159, 0.243, 0.25, 0.062, 0xfffcbe, Fx.lamp, 11, 6);
    k.oval(-0.152 * d + 0.141, -0.239, 1.142, 0.098, 0.101, 0.058, 0xffeeb9, Fx.lamp);
    stroke(
      k,
      [
        [-0.948 * d, 0.512, 0.852],
        [-0.474 * d, 0.779, 1],
        [0.027 * d, 0.979, 0.893],
        [0.746 * d, 1.081, 0.647],
        [1.33 * d, 1.496, 0.448],
      ],
      0.199,
      ink,
      0.099,
    );
    stroke(
      k,
      [
        [-0.989 * d, 0.474, 0.909],
        [-0.192 * d, 0.941, 1.027],
        [0.611 * d, 1.069, 0.794],
        [1.093 * d, 1.284, 0.741],
        [1.562 * d, 1.876, 0.499],
      ],
      0.06,
      gold,
      0.022,
      Fx.ricePaper,
    );
    stroke(
      k,
      [
        [-0.489 * d, -0.834, 0.721],
        [0.321 * d, -0.923, 0.818],
        [1.017 * d, -0.476, 0.551],
        [1.271 * d, 0.11, 0.416],
        [1.486 * d, 0.322, 0.293],
      ],
      0.083,
      gold,
      0.025,
      Fx.chrome,
    );
  });
}
function muzzle(k: Kit, d: number) {
  k.oval(1.831 * d, 0.439, 1.668, 2.196, 1.676, 1.763, poppy, Fx.lacquer, 20, 12, 0, d * 0.188, d * 0.162, 0.797);
  k.oval(1.129 * d, 0.394, 2.521, 2.696, 0.981, 1.313, ink, Fx.lacquer, 18, 12, 0, d * 0.193, d * 0.098, 0.663);
  k.oval(1.073 * d, 0.411, 2.664, 2.283, 0.803, 1.176, red, Fx.lacquer, 18, 11, 0, d * 0.188, d * 0.117, 0.733);
  stroke(
    k,
    [
      [0.037 * d, 0.073, 3.308],
      [0.574 * d, 0.216, 3.347],
      [1.222 * d, 0.319, 3.286],
      [2.146 * d, 0.399, 2.979],
      [2.581 * d, 0.621, 2.498],
      [2.899 * d, 0.904, 1.777],
    ],
    0.081,
    gold,
    0.05,
    Fx.chrome,
    19,
  );
  stroke(
    k,
    [
      [0.257 * d, 0.696, 3.302],
      [0.751 * d, 0.787, 3.272],
      [1.181 * d, 0.734, 3.179],
      [1.915 * d, 0.769, 2.966],
      [2.163 * d, 0.934, 2.726],
    ],
    0.164,
    ink,
    0.083,
  );
  k.oval(d * 0.473, 1.104, 2.894, 1.509, 1.071, 1.326, poppy, Fx.lacquer, 18, 12, 0, d * 0.189);
  k.oval(d * 0.58, 1.046, 3.461, 0.695, 0.414, 0.263, ink, Fx.lacquer, 14, 9, 0, d * 0.3, d * 0.309);
  stroke(
    k,
    [
      [d * 0.153, 1.092, 3.529],
      [d * 0.388, 1.316, 3.574],
      [d * 0.751, 1.333, 3.477],
      [d * 0.971, 1.122, 3.274],
    ],
    0.063,
    gold,
    0.046,
    Fx.chrome,
  );
  for (let j = 0; j < 5; j++) {
    const u = j * 0.164;
    stroke(
      k,
      [
        [d * 1.288, 0.784 - u * 0.23, 2.978 - u],
        [d * 2.314, 0.923 - u * 0.312, 2.829 - u],
        [d * 2.793, 1.216 - u, 2.278 - u],
        [d * 3.209, 1.662 - u * 1.173, 1.584 - u],
      ],
      0.077,
      j % 2 ? black : ink,
      0.009,
      Fx.lacquer,
      11,
    );
  }
}

function teeth(k: Kit, d: number) {
  for (let i = -4; i <= 4; i++) {
    const x = i * 0.447;
    const z = 2.957 - 0.119 * x * x;
    const y = -0.361 + d * 0.223 + 0.053 * x * x;
    k.oval(x, y, z, 0.415, 0.406, 0.351, gold, Fx.chrome, 11, 8, 0, x * 0.181, 0, 0.452);
    k.oval(x, y + 0.013 * d, z + 0.137, 0.305, 0.275, 0.092, cream, Fx.ricePaper, 8, 5, 0, x * 0.181, 0, 0.551);
  }
}
function head(k: Kit) {
  k.oval(0, 1.513, -0.162, 5.917, 3.857, 4.087, wine, Fx.lacquer, 31, 20, 0, 0, 0, 0.64);
  k.oval(0, 1.821, 0.604, 5.671, 3.296, 3.464, red, Fx.lacquer, 30, 19, 0, 0, 0, 0.587);
  k.oval(0, 1.747, 1.913, 1.627, 2.947, 1.683, poppy, Fx.lacquer, 19, 16);
  k.oval(0, 1.233, 2.933, 1.312, 1.091, 1.202, ink, Fx.lacquer, 19, 12);
  k.oval(0, 0.81, 3.331, 0.736, 0.581, 0.526, black, Fx.lacquer, 16, 9);
  k.oval(0, -0.497, 0.361, 4.932, 1.611, 2.691, black, Fx.rubber, 17, 11, 0, 0, 0, 0.516);
  k.oval(0, 0.218, 2.107, 4.761, 0.643, 1.848, wine, Fx.lacquer, 20, 9, 0, 0, 0, 0.466);
  teeth(k, 1);
  for (const d of [-1, 1]) {
    frill(k, d);
    crest(k, d);
    eye(k, d);
    muzzle(k, d);
    stroke(
      k,
      [
        [2.114 * d, 0.219, 2.613],
        [2.178 * d, 0.086, 2.754],
        [2.251 * d, -0.174, 2.817],
        [d * 2.163, -0.51, 2.938],
      ],
      0.186,
      cream,
      0.013,
      Fx.chrome,
      12,
    );
    k.rod([d * 2.744, -0.038, -0.083], [d * 3.142, -0.038, -0.083], 0.34, gold, Fx.chrome, 13);
  }
  k.ring(0, 2.966, 2.244, 0.568, 0.113, gold, Fx.chrome, 24);
  k.rod([0, 2.966, 1.733], [0, 2.966, 2.247], 0.49, ink, Fx.lacquer, 23);
  for (let i = 0; i < 6; i++)
    k.oval(
      0.241 * sin((i * PI) / 3),
      2.966 + 0.241 * cos((i * PI) / 3),
      2.289,
      0.198,
      0.356,
      0.217,
      gold,
      Fx.ricePaper,
      9,
      6,
      0,
      0,
      (-i * PI) / 3,
    );
  k.oval(0, 2.966, 2.371, 0.281, 0.291, 0.201, red, Fx.lacquer, 11, 6);
  k.post(0, 3.231, 0.224, 0.373, 0.611, ink, Fx.lacquer, 17, 0.297);
  k.post(0, 3.683, 0.224, 0.376, 0.311, gold, Fx.chrome, 17, 0.291);
  k.oval(0, 4.093, 0.224, 0.697, 0.651, 0.692, poppy, Fx.ricePaper, 14, 10);
}
function jaw(k: Kit) {
  k.oval(0, -1.046, 1.484, 4.927, 0.772, 3.406, ink, Fx.lacquer, 21, 11, 0, 0, 0, 0.572);
  k.oval(0, -0.974, 1.613, 4.712, 0.691, 3.366, poppy, Fx.lacquer, 21, 11, 0, 0, 0, 0.584);
  k.oval(0, -0.658, 1.957, 3.881, 0.38, 1.597, wine, Fx.lacquer, 18, 9);
  k.oval(0, -0.491, 2.029, 2.32, 0.224, 1.212, 0xff625c, Fx.lacquer, 14, 7);
  teeth(k, -1);
  for (const d of [-1, 1]) {
    stroke(
      k,
      [
        [0.001 * d, -0.931, 3.339],
        [0.726 * d, -0.939, 3.336],
        [1.553 * d, -0.903, 3.178],
        [2.121 * d, -0.832, 2.813],
        [2.423 * d, -0.747, 2.046],
      ],
      0.089,
      gold,
      0.066,
      Fx.chrome,
    );
    k.rod([2.642 * d, -0.043, 0], [2.229 * d, -1.014, 1.644], 0.381, red, Fx.lacquer, 12, 0.324);
  }
}
export function shishi(s: Scenery) {
  const k = new Kit();
  head(k);
  const lion = s.view.mesh(k);
  jaw(k);
  const mouth = s.view.mesh(k, lion);
  lion.position.set(lionGate.x, lionGate.level, lionGate.z + lionGate.front);
  return (t: number) => {
    lion.visible = lion.position.distanceToSquared(s.view.camera.position) < 573 ** 2;
    if (!lion.visible) return;
    const { jaw, turn, bow, roll } = lionDance(t);
    lion.rotation.set(bow, turn, roll, "YXZ");
    mouth.rotation.x = jaw;
  };
}
