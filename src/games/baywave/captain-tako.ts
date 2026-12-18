import * as T from "three";
import type { Grounds } from "./grounds";
import { Fx, Kit, type V } from "./kit";
import { TAU, smooth } from "./map";

const { PI, sin, cos } = Math;
const red = 0xe63728,
  coral = 0xfe5437,
  ruby = 0xb82525,
  white = 0xffedd4,
  warm = 0xffbd56;
const navy = 0x163459,
  gloss = 0x2d1831,
  gold = 0xe9a138,
  sky = 0x16b8cb;
function cap(k: Kit) {
  k.post(0, 0, 0, 0.932, 0.319, navy, Fx.satin, 28, 0.981);
  k.post(0, 0.036, 0, 0.945, 0.064, gold, Fx.chrome, 28);
  k.post(0, 0.291, 0, 0.981, 0.38, white, Fx.paint, 28, 1.265);
  k.oval(0, 0.646, 0, 2.599, 0.392, 2.57, white, Fx.paint, 26, 10);
  k.oval(0, 0.091, 0.864, 1.839, 0.129, 1.31, navy, Fx.lacquer, 18, 7, 0.112);
  k.rod([0, 0.37, 1.037], [0, 0.37, 1.247], 0.351, navy, Fx.paint, 22);
  k.ring(0, 0.37, 1.254, 0.321, 0.031, gold, Fx.chrome);
  k.ring(0, 0.522, 1.269, 0.063, 0.024, gold, Fx.chrome, 12);
  k.post(0, 0.169, 1.268, 0.033, 0.303, gold, Fx.chrome);
  k.rod([-0.168, 0.419, 1.268], [0.168, 0.419, 1.268], 0.029, gold, Fx.chrome);
  for (const d of [-1, 1]) {
    k.rod([0, 0.177, 1.267], [d * 0.181, 0.274, 1.267], 0.027, gold, Fx.chrome);
    k.rod([d * 0.163, 0.254, 1.267], [d * 0.204, 0.326, 1.268], 0.067, gold, Fx.chrome, 6, 0.012);
  }
}
function head(k: Kit) {
  k.oval(0, 0.512, 0, 3.271, 3.049, 3.023, red, Fx.lacquer, 26, 19, 0, 0, 0, 0.923);
  k.oval(0, -0.36, 0, 3.087, 1.943, 2.934, red, Fx.lacquer, 24, 16);
  k.oval(0, -0.913, 0.093, 2.747, 0.801, 2.789, coral, Fx.lacquer, 20, 12);
  k.rod([0, -0.188, 1.268], [0, -0.198, 1.947], 0.339, coral, Fx.lacquer, 22, 0.417);
  k.rod([0, -0.197, 1.914], [0, -0.197, 1.978], 0.294, ruby, Fx.paint, 20, 0.293);
  k.rod([0, -0.197, 1.978], [0, -0.197, 1.989], 0.201, gloss, Fx.paint, 19);
  k.sheet(
    32,
    11,
    (u, v) => {
      const a = TAU * u,
        b = TAU * v,
        r = 0.358 + 0.101 * cos(b);
      return [r * cos(a), r * sin(a) - 0.197, 1.932 + 0.101 * sin(b)];
    },
    () => 0xff7952,
    Fx.lacquer,
    1,
  );
  for (const d of [-1, 1]) {
    k.oval(d * 1.046, -0.186, 1.083, 0.603, 0.247, 0.161, 0xff907c, Fx.washi, 12, 6, 0, 0.69 * d);
    for (let j = 0; j < 3; j++) {
      const a = 0.562 + 0.138 * j;
      k.oval(
        d * 1.573 * sin(a),
        -0.18 + 0.041 * (j % 2),
        1.586 * cos(a),
        0.065,
        0.121,
        0.031,
        white,
        Fx.washi,
        7,
        5,
        0,
        a * d,
        -0.456,
      );
    }
    k.oval(d * 0.732, 1.001, 1.238, 0.449, 0.111, 0.11, gloss, Fx.paint, 10, 4, 0, 0.467 * d, 0.311 * d);
    k.oval(d * 1.158, 0.921, 0.968, 0.231, 0.419, 0.103, coral, Fx.lacquer, 10, 6, 0.317, 0.797 * d, 0.173 * d);
  }
  k.local(0.009, 1.683, -0.084, -0.097, () => cap(k));
}
function eyes(k: Kit) {
  for (const d of [-1, 1]) {
    k.oval(d * 0.654, 0, 1.396, 0.657, 0.744, 0.264, white, Fx.washi, 16, 10, 0, 0.344 * d);
    k.oval(d * 0.602, 0, 1.521, 0.402, 0.572, 0.177, gloss, Fx.lacquer, 14, 9, 0, 0.34 * d);
    k.oval(d * 0.594 - 0.067, 0.102, 1.607, 0.126, 0.137, 0.073, white, Fx.lamp, 8, 5);
    k.oval(d * 0.617 + 0.067, -0.111, 1.604, 0.055, 0.069, 0.055, white, Fx.lamp, 7, 4);
  }
}
function suction(k: Kit, points: V[], size: number, back = false) {
  const path = new T.CatmullRomCurve3(points.map((p) => new T.Vector3(...p)));
  const radius = (u: number) => size * (1 - 0.813 * u ** 1.262);
  k.tube(path, radius, red, Fx.lacquer, 36, 12);
  k.oval(...points[points.length - 1], size * 0.391, size * 0.387, size * 0.379, coral, Fx.lacquer, 8, 6);
  const side = new T.Vector3(0, -0.277, back ? -1 : 1);
  for (let j = 0; j < 14; j++) {
    const t = 0.113 + 0.073 * j - 0.00127 * j * j;
    const p = path.getPointAt(t),
      v = path.getTangentAt(t);
    const cross = side.clone().addScaledVector(v, -side.dot(v)).normalize();
    const w = cross.clone().cross(v).normalize();
    const n = 0.113 + 0.049 * sin(15 * t);
    const r = radius(t);
    for (const d of [-1, 1]) {
      const a = p.clone().addScaledVector(w, d * 0.349 * r);
      const pt = (l: number): V =>
        a
          .clone()
          .addScaledVector(cross, l * r)
          .toArray();
      k.rod(pt(0.706), pt(1 + n), 0.31 * r, 0xff9a73, Fx.washi, 8, 0.323 * r);
      k.rod(pt(1 + n), pt(1.046 + n), 0.241 * r, white, Fx.lacquer, 8, 0.246 * r);
      k.rod(pt(1.045 + n), pt(1.067 + n), 0.163 * r, 0xcd552d, Fx.paint, 8, 0.171 * r);
    }
  }
}
function snack(k: Kit) {
  k.post(0, -0.476, 0, 0.067, 2.091, 0xbb7042, Fx.woodgrain, 10);
  for (let j = 0; j < 2; j++) {
    const y = 0.657 + j * 0.766;
    k.oval(0, y, 0, 0.827, 0.832, 0.829, warm, Fx.paint, 16, 11);
    k.oval(0, y + 0.179, 0, 0.773, 0.531, 0.784, 0x843525, Fx.lacquer, 16, 8);
    for (let i = -2; i <= 2; i++) {
      const x = i * 0.133;
      const p = (u: number): V => [
        x + 0.036 * sin(u * PI * 2 + i),
        y + 0.246 + 0.199 * sin(u * PI) - 0.711 * x * x,
        0.399 * (2 * u - 1) * (1 - 2.39 * x * x),
      ];
      for (let l = 0; l < 7; l++) k.rod(p(l / 7), p((l + 1) / 7), 0.027, white, Fx.washi, 5);
    }
    for (let i = 0; i < 13; i++) {
      const a = i * 2.731 + j;
      const r = 0.191 + 0.16 * sin(a * 1.213);
      k.box(
        r * sin(a),
        y + 0.463 - 0.879 * r * r,
        r * cos(a),
        0.046,
        0.084,
        0.093,
        i % 3 ? 0x44843e : 0xffcf75,
        Fx.paint,
        0,
        a,
        a * 3.143,
      );
    }
  }
}
function pennant(k: Kit) {
  k.post(0, -0.562, 0, 0.068, 2.749, gold, Fx.chrome, 9);
  k.oval(0, 2.174, 0, 0.246, 0.323, 0.247, warm, Fx.lamp, 10, 6);
  const sail = (u: number, v: number): V => [
    -2.08 * u,
    0.634 + 1.386 * v + 0.183 * sin(u * 7.731) * u,
    0.296 * sin(u * 7.731),
  ];
  for (let j = 0; j < 3; j++) {
    k.sheet(
      20,
      2,
      (u, s) => sail(u, (s + j) / 3),
      () => (j === 1 ? sky : navy),
      Fx.washi,
    );
  }
  const stripe = (t: number, c: number, r: number) => {
    for (let i = 0; i < 19; i++) k.rod(sail(i / 19, t), sail((i + 1) / 19, t), r, c, Fx.washi, 5);
  };
  stripe(0.064, white, 0.027);
  stripe(0.927, white, 0.027);
  const fish = (t: number, u: number, v: number): V => {
    const a = TAU * t;
    const b = sail(0.514 + u * 0.232 * sin(a), 0.51 + v * 0.174 * cos(a));
    b[2] += 0.063;
    return b;
  };
  for (let i = 0; i < 18; i++) {
    k.rod(fish(i / 18, 1, 1), fish((i + 1) / 18, 1, 1), 0.043, white, Fx.lamp, 6);
  }
  k.oval(...fish(0.75, 0.526, 0), 0.16, 0.154, 0.15, warm, Fx.lamp, 8, 5);
  for (const d of [-1, 1]) {
    k.rod(
      fish(0.25, 1, 0),
      fish(0.25, 1.739, 0).map((v, i) => (i === 1 ? v + d * 0.199 : v)) as V,
      0.049,
      white,
      Fx.lamp,
      6,
    );
  }
}
function limb(k: Kit, d: number, n: number) {
  const p = (x: number, y: number, z: number): V => [d * x, y, z];
  switch (n) {
    case 0:
      suction(
        k,
        [
          [0, 0, 0],
          p(1.18, -0.026, 0.042),
          p(2.029, 0.473, 0.095),
          p(2.208, 0.941, 0.06),
          p(1.956, 1.103, -0.126),
          p(1.674, 1.112, 0.17),
          p(1.91, 0.968, 0.483),
          p(2.155, 0.928, 0.319),
        ],
        0.388,
      );
      k.local(d * 1.967, 1.061, 0.176, 0, () => (d > 0 ? snack(k) : pennant(k)));
      break;
    case 1:
      suction(
        k,
        [
          [0, 0, 0],
          p(0.644, -0.312, 0.667),
          p(1.321, -0.638, 1.025),
          p(1.837, -0.385, 1.186),
          p(1.774, 0.024, 1.144),
          p(1.482, 0.056, 1.097),
          p(1.448, -0.17, 1.116),
        ],
        0.327,
      );
      break;
    case 2:
      suction(
        k,
        [
          [0, 0, 0],
          p(0.197, -0.31, 0.479),
          p(0.221, -0.609, 0.964),
          p(0.124, -0.658, 1.426),
          p(-0.133, -0.381, 1.483),
          p(-0.226, -0.272, 1.302),
        ],
        0.274,
      );
      break;
    case 3:
      suction(
        k,
        [
          [0, 0, 0],
          p(0.571, -0.367, -0.792),
          p(1.374, -0.594, -1.511),
          p(2.276, -0.353, -1.872),
          p(2.587, 0.318, -1.743),
          p(2.242, 0.581, -1.715),
          p(1.973, 0.371, -1.754),
          p(2.102, 0.193, -1.829),
        ],
        0.362,
        true,
      );
  }
}
export function captain(g: Grounds, x: number, z: number) {
  const k = new Kit(),
    view = g.s.view;
  head(k);
  const root = view.mesh(k);
  root.position.set(g.x + x, 6.127, g.z + z);
  root.name = "Captain Tako";
  eyes(k);
  const blink = view.mesh(k, root);
  blink.position.y = 0.372;
  blink.name = "Sailor eyes";
  const joints: V[] = [
    [1.217, -0.286, 0.004],
    [0.957, -0.767, 0.817],
    [0.446, -0.888, 1.019],
    [0.674, -0.526, -0.897],
  ];
  const arms = [-1, 1].flatMap((d) =>
    joints.map(([u, y, v], i) => {
      limb(k, d, i);
      const arm = view.mesh(k, root);
      arm.position.set(u * d, y, v);
      arm.name = "Tako arm";
      return { d, i, arm };
    }),
  );
  return (t: number) => {
    root.visible = view.camera.position.distanceToSquared(root.position) < 261 ** 2;
    if (!root.visible) return;
    const phase = (TAU * t) / 8;
    root.rotation.set(0.13 + 0.037 * cos(phase * 3), PI * 0.5 + 0.219 * sin(phase), 0.047 * sin(phase * 2), "YXZ");
    const pulse = t % 4;
    blink.scale.y = 1 - 0.964 * smooth(0.113, 0.02, Math.abs(pulse - 1.741));
    for (const { d, i, arm } of arms) {
      const wave = phase * 4 + i * 1.753 + d * 1.172;
      const reach = i === 0 ? 0.147 : 0.114;
      arm.rotation.set(
        0.053 * cos(wave),
        0.042 * sin(wave + i),
        d * (i === 0 ? 0.156 : 0) + d * reach * sin(wave),
        "ZYX",
      );
    }
  };
}
