import * as T from "three";
import { pot } from "./architecture";
import { person } from "./citizens";
import type { Grounds } from "./grounds";
import { Fx, Kit, type V } from "./kit";
import { raisedLetters } from "./raised-letters";
import { cream, iron, lantern } from "./scenery";
import { Vapour } from "./steam";
import { register } from "./workshop-floor";

const { PI, sin, cos } = Math;
const red = 0xe53e21,
  tomato = 0xff5831,
  navy = 0x163852,
  pepper = 0x953438,
  orange = 0xff962e,
  blue = 0x09648a,
  bone = 0xffe9b1,
  leaf = 0x6c8a26,
  teak = 0xa4552f;
const x = 578.971,
  z = 159.481,
  face = -PI / 2;
function shell(k: Kit) {
  k.oval(0, 0, 0, 4.245, 2.572, 2.144, red, Fx.lacquer, 20, 10);
  k.oval(0, -0.391, 0.721, 3.312, 1.526, 0.849, tomato, Fx.lacquer, 16, 8);
  k.oval(0, -0.749, 0.779, 2.479, 0.894, 0.739, orange, Fx.lacquer, 14, 7);
  for (const d of [-1, 1]) {
    const p = 0.731 * d;
    k.rod([p, 0.354, 0.433], [p * 1.157, 1.331, 0.677], 0.187, red, Fx.lacquer, 9);
    k.oval(p * 1.157, 1.307, 0.69, 0.896, 0.96, 0.823, bone, Fx.paint, 13, 8);
    k.oval(p * 1.017, 1.336, 1.012, 0.419, 0.573, 0.34, navy, Fx.lacquer, 10, 6);
    k.oval(p * 1.017 + 0.065, 1.414, 1.156, 0.112, 0.149, 0.089, cream, Fx.lamp, 8, 4);
    for (let i = 0; i < 3; i++) {
      const a: V = [1.436 * d, -0.316 - i * 0.206, 0.118],
        b: V = [(3.574 - 0.608 * i) * d, -0.181 - 0.445 * i, -0.013],
        c: V = [(4.298 - 0.686 * i) * d, -0.864 - 0.393 * i, 0.143];
      k.rod(a, b, 0.289 - i * 0.041, red, Fx.lacquer, 10, 0.184 - i * 0.018);
      k.oval(...b, 0.435, 0.436, 0.413, tomato, Fx.lacquer, 9, 6);
      k.rod(b, c, 0.213 - i * 0.022, tomato, Fx.lacquer, 10, 0.077);
      k.oval(
        d * (1.047 + 0.199 * i),
        -0.26 + 0.071 * i,
        1.027 - i * 0.068,
        0.122,
        0.151,
        0.143,
        orange,
        Fx.paint,
        7,
        4,
      );
    }
    k.rod([d * 0.744, -0.087, 1.049], [d * 0.333, -0.357, 1.166], 0.063, pepper, Fx.paint, 7);
    k.rod([d * 0.333, -0.357, 1.166], [0, -0.397, 1.172], 0.063, pepper, Fx.paint, 7);
  }
}
function pincer(k: Kit, d: number) {
  k.rod([0, 0, 0], [1.31 * d, 0.427, 0.112], 0.261, red, Fx.lacquer, 10, 0.163);
  k.oval(1.287 * d, 0.481, 0.087, 0.578, 0.591, 0.529, tomato, Fx.lacquer, 10, 7);
  k.rod([1.219 * d, 0.467, 0.079], [1.932 * d, 0.976, 0.115], 0.218, orange, Fx.lacquer, 10, 0.302);
  k.oval(2.011 * d, 1.046, 0.17, 1.409, 1.169, 0.893, red, Fx.lacquer, 13, 8);
  k.oval(2.481 * d, 1.466, 0.141, 0.801, 1.441, 0.643, tomato, Fx.lacquer, 11, 8, 0, 0, -d * 0.213);
  k.rod([2.517 * d, 1.928, 0.166], [2.083 * d, 2.582, 0.157], 0.318, tomato, Fx.lacquer, 10, 0.033);
  k.oval(1.462 * d, 1.427, 0.139, 0.62, 1.071, 0.639, tomato, Fx.lacquer, 11, 7, 0, 0, 0.342 * d);
  k.rod([1.286 * d, 1.793, 0.143], [1.643 * d, 2.312, 0.136], 0.257, tomato, Fx.lacquer, 10, 0.031);
}
function sign(g: Grounds) {
  const k = new Kit(),
    root = new T.Group();
  root.position.set(g.x + x - 1.744, 6.642, g.z + z);
  root.rotation.y = face;
  shell(k);
  root.add(k.mesh(g.s.view.material));
  const arms = [-1, 1].map((d) => {
    pincer(k, d);
    const arm = k.mesh(g.s.view.material);
    root.add(arm);
    arm.position.set(d * 1.593, 0.232, 0.052);
    return arm;
  });
  g.s.view.scene.add(root);
  for (const side of [-1, 0, 1]) g.s.airspace.reserve(root.position.x, root.position.z + side * 4.108, 10.273);
  return (time: number) => {
    root.visible = root.position.distanceToSquared(g.s.view.camera.position) < 359 ** 2;
    if (!root.visible) return;
    const cycle = sin(time * 1.003);
    for (let i = 0; i < 2; i++) arms[i].rotation.z = 0.177 * cycle + 0.069 * sin(2.006 * time + 3.142 * i);
  };
}
function shop(k: Kit) {
  k.box(0, 0.594, 0, 12.67, 1.167, 4.739, red, Fx.siding);
  k.box(0, 0.141, 0, 12.843, 0.267, 4.866, navy, Fx.panel);
  k.box(0, 3.537, -2.236, 12.64, 1.182, 0.246, blue, Fx.siding);
  for (const side of [-1, 1]) k.box(side * 3.901, 2.055, -2.236, 4.842, 1.808, 0.246, blue, Fx.siding);
  k.box(0, 1.165, 2.077, 12.781, 0.167, 1.418, teak, Fx.woodgrain);
  k.box(0, 1.066, 2.723, 12.914, 0.091, 0.113, cream);
  k.box(0, 1.188, -1.603, 12.311, 0.192, 0.956, teak, Fx.woodgrain);
  k.box(0, 3.721, 0, 13.349, 0.247, 5.341, navy, Fx.panel);
  k.box(0, 3.996, 0, 13.113, 0.366, 5.148, red, Fx.panel);
  for (const d of [-1, 1]) {
    for (let i = 0; i < 8; i++)
      k.box(0, 4.088 + i * 0.097, (2.564 - 0.346 * i) * d, 13.496, 0.178, 0.432, blue, Fx.panel, 0.229 * d);
    k.box(d * 3.212, 5.164, 0.649, 0.201, 2.813, 0.268, iron);
    k.rod([d * 3.215, 4.471, 0.689], [d * 0.793, 6.391, 1.776], 0.093, iron, Fx.chrome, 7);
    k.box(d * 6.113, 2.512, 0, 0.37, 2.876, 4.659, red, Fx.siding);
    k.local(d * 6.336, 0, 0, (d * PI) / 2, () => {
      k.box(0, 2.066, 0, 2.412, 1.718, 0.111, navy, Fx.panel);
      k.box(0, 2.083, 0.072, 2.122, 1.477, 0.072, 0x4d7795, Fx.glass);
      k.box(0, 2.111, 0.126, 2.243, 0.092, 0.086, cream);
      for (const t of [-0.79, 0, 0.79]) k.box(t, 2.111, 0.136, 0.101, 1.518, 0.074, bone);
    });
    for (let j = -2; j <= 2; j++)
      if (j !== 0 || d === 1) k.box(2.966 * j, 2.083, d * 2.198, 0.198, 3.268, 0.217, teak, Fx.woodgrain);
    k.local(0, 4.119, 2.548 * d, d === 1 ? 0 : PI, () => {
      k.box(0, 0, 0, 10.456, 1.303, 0.365, navy, Fx.panel);
      k.box(0, -0.616, 0.127, 10.527, 0.078, 0.243, orange, Fx.chrome);
      raisedLetters(k, "CRAB SHACK", 0, 0.038, 0.241, 0.768, bone, 1.188, Fx.lamp);
      for (const m of [-1, 1]) {
        k.box(m * 4.757, 0, 0.231, 0.446, 0.446, 0.139, red, Fx.lamp, 0, 0, PI / 4);
        k.box(m * 4.757, 0, 0.304, 0.201, 0.201, 0.141, cream, Fx.lamp, 0, 0, PI / 4);
      }
    });
  }
  for (let j = -12; j <= 12; j++) {
    const c = j % 2 ? bone : tomato;
    k.box(j * 0.508, 3.246, 2.986, 0.509, 0.093, 1.821, c, Fx.paint, 0.183);
    k.box(j * 0.508, 2.947, 3.831, 0.506, 0.382, 0.093, c);
    k.oval(j * 0.508, 2.801, 3.841, 0.51, 0.241, 0.086, c, Fx.paint, 9, 4);
  }
  for (let j = -2; j <= 2; j++) {
    const x = 2.968 * j;
    k.box(x, 0.631, 2.406, 0.18, 1.078, 0.147, navy, Fx.panel);
    k.rod([x, 2.997, 2.275], [x, 3.054, 3.832], 0.039, iron, Fx.chrome, 6);
    lantern(k, x, 2.458, 2.717, 0xffc36e, 0.213);
  }
  k.box(0, 3.11, 2.449, 12.109, 0.059, 0.174, 0xffdc8b, Fx.lamp);
  k.local(0, 0, -2.369, PI, () => {
    k.box(0, 1.185, 0.052, 3.519, 0.208, 0.973, teak, Fx.woodgrain);
    k.box(0, 1.223, 0.539, 3.517, 0.06, 0.061, cream);
    for (const d of [-1, 1]) {
      k.box(d * 1.512, 1.982, 0.022, 0.189, 2.027, 0.27, bone);
      k.box(d * 3.736, 2.07, 0.04, 3.479, 1.936, 0.123, navy, Fx.panel);
      k.box(d * 3.738, 1.142, 0.167, 3.597, 0.113, 0.389, teak, Fx.woodgrain);
      k.box(d * 5.981, 1.939, 0.044, 0.223, 3.338, 0.197, navy, Fx.panel);
      k.box(d * 5.791, 2.866, 0.153, 0.064, 1.342, 0.113, cream);
      lantern(k, d * 5.781, 2.368, 0.254, orange, 0.199);
    }
    k.box(0, 3.061, 1.054, 3.557, 0.527, 0.113, red);
    raisedLetters(k, "TAKE OUT", 0, 3.063, 1.153, 0.306, bone, 1.204, Fx.lamp);
    k.box(0, 3.183, 0.56, 3.646, 0.063, 1.04, bone);
    for (let j = -4; j <= 4; j++) {
      const c = j % 2 ? bone : tomato;
      k.box(j * 0.407, 2.919, 0.53, 0.409, 0.078, 1.118, c, Fx.paint, 0.179);
      k.box(j * 0.407, 2.751, 1.065, 0.409, 0.216, 0.069, c);
    }
  });
}
function crab(k: Kit) {
  k.oval(0, 0, 0, 0.439, 0.266, 0.334, red, Fx.lacquer, 10, 6);
  for (const d of [-1, 1]) {
    for (let j = -1; j <= 1; j++) {
      const v = 0.139 * j;
      k.rod([d * 0.135, 0, v], [d * 0.281, 0.026, v * 1.413], 0.031, tomato, Fx.paint, 6);
      k.rod([d * 0.281, 0.026, v * 1.413], [d * 0.357, -0.074, v * 1.633], 0.038, orange, Fx.paint, 6, 0.014);
    }
    k.oval(d * 0.129, 0.029, 0.219, 0.179, 0.133, 0.251, red, Fx.paint, 8, 5, 0, 0.441 * d);
  }
}
function soup(k: Kit) {
  k.post(0, 0, 0, 0.198, 0.137, bone, Fx.porcelain, 14, 0.27);
  k.post(0, 0.123, 0, 0.281, 0.037, blue, Fx.chrome, 16);
  k.post(0, 0.158, 0, 0.257, 0.016, 0xd38139, Fx.paint, 14);
  for (let j = 0; j < 6; j++) {
    const x = 0.133 * sin(1.046 * j),
      z = 0.126 * cos(1.046 * j);
    k.oval(x, 0.172, z, 0.123, 0.086, 0.093, [leaf, red, cream][j % 3], Fx.paint, 7, 4, 0, 0.72 * j);
  }
  k.rod([-0.133, 0.169, 0], [-0.361, 0.311, 0.041], 0.021, teak, Fx.paint, 5);
}
function menu(k: Kit) {
  for (const d of [-1, 1]) {
    k.local(d * 3.736, 2.079, 0, 0, () => {
      for (const side of [-1, 1]) {
        k.box(side * 1.629, 0.022, 0.111, 0.064, 1.74, 0.042, orange);
        k.box(0, side * 0.848, 0.119, 3.3, 0.056, 0.047, bone);
      }
      raisedLetters(k, d === 1 ? "FRESH CRAB" : "LIME SODA", 0, 0.534, 0.121, 0.219, cream, 1.176);
      k.box(0, 0.331, 0.122, 2.782, 0.029, 0.037, red);
      if (d > 0) {
        k.oval(0, -0.264, 0.147, 1.248, 0.803, 0.163, red, Fx.lacquer, 13, 7);
        for (const e of [-1, 1]) {
          k.rod([e * 0.411, -0.211, 0.186], [e * 0.946, -0.061, 0.192], 0.057, tomato);
          k.oval(e * 1.014, -0.032, 0.181, 0.462, 0.418, 0.157, red);
          k.oval(e * 0.248, 0.058, 0.184, 0.178, 0.192, 0.124, cream);
          k.oval(e * 0.237, 0.073, 0.256, 0.086, 0.118, 0.04, navy);
          for (let j = 0; j < 3; j++)
            k.rod(
              [e * (0.556 - 0.119 * j), -0.339 - 0.096 * j, 0.193],
              [e * (0.978 - 0.133 * j), -0.461 - 0.117 * j, 0.198],
              0.048,
              orange,
            );
        }
      } else {
        k.oval(0, -0.223, 0.182, 0.971, 0.953, 0.117, leaf, Fx.paint, 15, 8);
        for (let i = 0; i < 8; i++) {
          const a = i * PI * 0.25;
          k.rod([0, -0.223, 0.231], [0.422 * sin(a), -0.223 + 0.422 * cos(a), 0.243], 0.021, bone, Fx.paint, 5);
        }
        k.ring(0, -0.223, 0.214, 0.452, 0.039, bone, Fx.paint, 17);
        for (const m of [-1, 1])
          for (let j = 0; j < 5; j++)
            k.oval(m * (0.752 + 0.089 * j), -0.317 + 0.211 * sin(j * 1.319 + m), 0.168, 0.113, 0.101, 0.053, bone);
      }
    });
    pot(k, d * 5.081, 1.206, 0.144, 0.771, 51721 + 786 * d, true);
  }
  k.local(0.411, 0.09, -1.42, PI, () => person(k, 591847, "serve"));
  for (let i = 0; i < 3; i++) {
    k.box(-1.049, 1.371 + i * 0.179, 0.101, 0.554, 0.187, 0.419, bone, Fx.washi);
    k.box(-1.05, 1.429 + i * 0.179, 0.104, 0.579, 0.042, 0.433, red, Fx.washi);
  }
  k.local(0.894, 1.289, 0.048, 0.217, () => soup(k));
}
function kitchen(k: Kit) {
  k.local(0, 0, -2.369, PI, () => menu(k));
  for (const i of [-1, 1]) {
    k.box(i * 3.811, 2.383, -1.896, 4.338, 1.049, 0.11, navy, Fx.panel);
    raisedLetters(k, i < 0 ? "CATCH OF THE DAY" : "CRAB AND LIME", i * 3.811, 2.421, -1.806, 0.188, cream, 1.165);
    k.box(i * 3.811, 2.144, -1.79, 3.846, 0.032, 0.059, bone);
    k.box(i * 3.811, 1.883, -1.792, 4.147, 0.112, 0.649, teak, Fx.woodgrain);
    for (let j = 0; j < 9; j++) {
      const x = i * (1.998 + 0.417 * j);
      const c = [leaf, tomato, blue, pepper, orange][j % 5];
      k.post(x, 1.284, -1.609, 0.123, 0.316, c, Fx.lacquer, 9);
      k.post(x, 1.513, -1.609, 0.113, 0.11, c, Fx.lacquer, 8, 0.054);
      k.post(x, 1.609, -1.609, 0.058, 0.072, cream, Fx.chrome, 7);
      k.post(x, 1.341, -1.609, 0.132, 0.124, cream, Fx.paint, 9);
    }
    k.local(i * 3.94, 0.158, 0.872, PI, () => person(k, 354922 + i * 7981, "serve"));
    k.oval(i * 3.94, 1.976, 0.872, 0.434, 0.251, 0.441, bone, Fx.paint, 10, 7, 0, 0, 0, 0.421);
    k.post(i * 3.94, 1.884, 0.872, 0.208, 0.093, red, Fx.washi, 12);
  }
  k.box(-2.039, 1.294, 2.022, 1.672, 0.193, 1.103, navy, Fx.chrome);
  for (let i = -4; i <= 4; i++) {
    k.box(-2.03 + 0.16 * i, 1.397, 2.04, 0.052, 0.043, 1.074, iron, Fx.chrome);
    k.box(-1.951 + 0.16 * i, 1.38, 2.043, 0.031, 0.019, 0.941, 0xff6627, Fx.lamp);
  }
  for (let i = 0; i < 2; i++)
    for (const v of [-1, 1]) k.local(-2.043 + 0.381 * v, 1.512, 1.784 + 0.532 * i, v * 0.088, () => crab(k));
  for (const u of [-4.671, 1.711]) {
    k.post(u, 1.253, 2.134, 0.393, 0.519, iron, Fx.chrome, 16);
    k.post(u, 1.772, 2.134, 0.418, 0.049, bone, Fx.chrome, 16);
    k.post(u, 1.816, 2.134, 0.382, 0.025, 0xb96122, Fx.paint, 16);
    for (const d of [-1, 1]) k.box(u + d * 0.448, 1.662, 2.134, 0.172, 0.057, 0.093, navy, Fx.panel);
    k.rod([u + 0.081, 1.79, 2.136], [u + 0.442, 2.149, 2.213], 0.027, teak, Fx.woodgrain, 6);
  }
  for (const u of [-5.527, -3.677, -0.685, 0.439, 3.768]) {
    k.local(u, 1.251, 2.258, 0.283 * u, () => soup(k));
  }
  register(k, 5.156, 1.265, 2.042);
}
export function crabShack(g: Grounds) {
  const steam = new Vapour();
  g.solid(x, z, 4.972, 12.794, 4.258);
  g.draw((k) => k.local(x, 0, z, face, () => shop(k)));
  g.solid(x + 2.608, z, 0.579, 3.488, 1.235);
  g.lamp(x + 2.837, z, 8.476, 0xffca65, 0.531);
  g.detail(x, z, 118, kitchen, face);
  for (const u of [-4.664, 1.707]) steam.add(x - 2.121, 1.826, z + u, 0.33, 12, 0.29, 0.27);
  for (const i of [-1, 0, 1]) g.lamp(x - 3.119, z + i * 4.737, 8.719, 0xffb65d, 0.644);
  for (const [u, v] of [
    [-5.421, 3.68],
    [-4.884, 4.759],
    [-3.716, 4.923],
    [-0.618, 3.476],
    [3.871, 4.171],
    [5.392, 3.766],
  ])
    g.guest(x - v, z + u, face + 0.19 * sin(v));
  steam.finish(g.s);
  return sign(g);
}
