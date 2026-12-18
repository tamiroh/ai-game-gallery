import { taiko } from "./dance";
import { type Kit, Fx, type V } from "./kit";
import type { Grounds } from "./grounds";
import { person } from "./citizens";
import { cream, iron, lantern } from "./scenery";
import { TAU } from "./map";
import { raisedLetters } from "./raised-letters";
import { strings } from "./quayside";

const { cos, sin, PI } = Math;
const gold = 0xf39b2e,
  cedar = 0xb57542,
  lacquer = 0xb12823,
  teal = 0x144b51,
  ink = 0x2b2037,
  light = 0xffb179;
const colors = [0xff562e, 0xfeb329, 0xffebe2, 0xf34271, 0x578fb4];
function bamboo(k: Kit, filled: boolean) {
  const path = (t: number, a: number): V => {
    const r = 0.634 - 0.247 * cos(t * TAU);
    return [r * cos(a), 0.061 + 2.259 * t, r * sin(a)];
  };
  if (filled)
    k.sheet(
      24,
      14,
      (u, v) => path(v, u * TAU),
      (_, v) => (v < 0.25 || v > 0.73 ? teal : 0xff5843),
      Fx.ricePaper,
    );
  for (let i = 0; i < 14; i++) {
    for (let j = 0; j < 14; j++) {
      const a = (i * TAU) / 14;
      k.rod(path(j / 14, a), path((j + 1) / 14, a), 0.018, filled ? ink : cedar, Fx.woodgrain, 5, 0.018, false);
    }
  }
  for (let j = 0; j <= 8; j++) {
    for (let i = 0; i < 20; i++)
      k.rod(
        path(j / 8, (i * TAU) / 20),
        path(j / 8, ((i + 1) * TAU) / 20),
        0.024,
        filled ? ink : gold,
        Fx.woodgrain,
        5,
        0.024,
        false,
      );
  }
  for (const y of [0, 2.299]) k.post(0, y, 0, 0.459, 0.118, ink, Fx.lacquer, 12);
}
function painter(k: Kit, n: number) {
  k.box(0, 0.847, 0, 6.127, 0.19, 1.881, cedar, Fx.woodgrain);
  for (const d of [-1, 1]) {
    for (const j of [-1, 1]) k.box(2.819 * d, 0.414, 0.754 * j, 0.197, 0.792, 0.21, teal);
    k.box(0, 0.429, 0.723 * d, 5.833, 0.141, 0.091, lacquer);
  }
  for (let j = 0; j < 5; j++) {
    const x = j * 0.404 - 2.616;
    k.post(x, 0.946, 0.57, 0.151, 0.197, ink, Fx.porcelain, 10, 0.189);
    k.post(x, 1.131, 0.57, 0.174, 0.028, colors[j], Fx.lacquer, 10);
    k.rod([x, 0.996, -0.151], [x + 0.216, 1.01, -0.644], 0.021, cedar, Fx.woodgrain, 6);
    k.rod([x + 0.211, 1.003, -0.632], [x + 0.294, 1.004, -0.796], 0.044, colors[j], Fx.paint, 6, 0.003);
    k.post(-2.517 + 0.31 * j, 0.947, -0.022, 0.127, 0.453 + 0.038 * j, colors[4 - j], Fx.washi, 8);
  }
  k.flat(0.372, 0.981, 0.091, 1.683, 1.419, cream, Fx.washi);
  k.post(0.439, 0.985, 0.04, 0.457, 0.014, lacquer, Fx.paint, 19);
  for (let i = 0; i < 8; i++)
    k.local(0.433, 0.997, 0.047, (TAU * i) / 8, () => k.flat(0.267, 0.004, 0.024, 0.319, 0.054, gold));
  k.local(1.969, 0.947, -0.071, 0, () => {
    lantern(k, 0, 0.621, 0, n === 1 ? 0xf43a1b : 0xf8be3b, 0.474);
    for (let j = -2; j <= 2; j++) k.post(0, 0.614 + j * 0.136, 0, 0.487 - j * j * 0.01, 0.031, lacquer, Fx.panel, 13);
  });
  k.local(0.098, 0.046, -1.337, PI, () => person(k, n === 1 ? 2677 : 4233, "serve"));
  k.rod([0.281, 1.203, -0.872], [0.457, 1.003, -0.143], 0.027, ink, Fx.paint, 6);
}
export function paperShop(g: Grounds) {
  const x = -12.679,
    z = -14.173;
  g.draw((k) => {
    k.flat(x, 0.026, z, 15.253, 18.827, 0xa86d3c, Fx.deck);
    for (const d of [-1, 1]) {
      k.box(x - 5.872, 2.096, z + 7.861 * d, 0.256, 4.154, 0.254, lacquer, Fx.lacquer);
      k.box(x - 5.836, 0.591, z + 7.86 * d, 0.361, 1.223, 0.369, teal);
      k.box(x - 4.751, 0.299, z + d * 4.521, 2.531, 0.519, 7.693, teal, Fx.woodgrain);
      k.box(x - 4.748, 0.589, z + d * 4.521, 2.681, 0.119, 7.744, cedar, Fx.woodgrain);
      k.box(x + 5.619, 2.943, z + d * 7.803, 0.186, 5.941, 0.224, teal);
      k.box(x + 5.619, 0.599, z + d * 7.803, 0.361, 1.229, 0.382, lacquer);
      g.solid(x - 4.758, z + d * 4.521, 2.714, 7.751, 3.919);
      g.solid(x + 5.619, z + d * 7.803, 0.381, 0.391, 5.975);
    }
    k.box(x - 5.898, 4.127, z, 0.277, 0.226, 16.174, teal);
    k.box(x + 5.631, 5.908, z, 0.263, 0.316, 16.056, lacquer);
    k.local(x + 5.67, 5.341, z, PI / 2, () => {
      k.box(0, 0, 0, 9.547, 1.289, 0.227, teal, Fx.panel);
      raisedLetters(k, "PAPER LIGHTS", 0, 0, 0.153, 0.546, cream, 1.126, Fx.lamp);
    });
  });
  for (const d of [-1, 1]) {
    const u = x + 2.014,
      v = z + d * 4.028;
    g.detail(u, v, 137, (k) => painter(k, d), PI / 2);
    g.solid(u, v, 1.924, 6.181, 1.269);
    g.solid(u - 1.337, v - 0.097, 0.588, 0.583, 1.789);
    g.lamp(u, v, 8.613, light, 0.711);
    for (let j = -1; j <= 1; j++) {
      const t = z + d * 4.521 + j * 2.427;
      g.detail(x - 4.721, t, 97, (k) => k.local(0, 0.657, 0, 0, () => bamboo(k, d === 1 && j !== 1)));
    }
    g.detail(x, z + 6.441 * d, 127, (k) =>
      strings(k, { x: -5.876, z: 0 }, { x: 5.627, z: 0 }, 4.075, 0.591, d > 0 ? 0xfa4147 : gold),
    );
  }
  g.guest(x + 4.346, z + 4.021, 1.571, 0.051);
  g.guest(x - 2.366, z - 1.973, 1.641, 0.043, "admire");
}
function bigDrum(k: Kit, r: number) {
  const y = r + 0.711,
    z = 0.719 * r;
  k.rod([0, y, -z], [0, y, 0], 0.943 * r, lacquer, Fx.lacquer, 24, r * 1.044);
  k.rod([0, y, 0], [0, y, z], 1.044 * r, lacquer, Fx.lacquer, 24, 0.943 * r);
  for (const d of [-1, 1]) {
    k.rod([0, y, z * d], [0, y, d * (z + 0.093)], 0.946 * r, ink, Fx.panel, 24);
    k.rod([0, y, d * (z + 0.084)], [0, y, d * (z + 0.142)], 0.919 * r, 0xefce93, Fx.lacquer, 24);
    k.ring(0, y, d * (z + 0.137), 0.831 * r, 0.021, ink, Fx.lacquer, 24);
    k.ring(0, y, d * (z + 0.149), 0.53 * r, 0.036, lacquer, Fx.lacquer, 24);
    k.box(0.686 * r * d, 0.572, 0, 0.271, 1.172, 1.492 * r, teal);
    k.box(0.686 * r * d, 0.171, 0, 0.396, 0.21, 1.66 * r, gold);
    k.box(0, 0.876, d * 0.486 * r, 1.846 * r, 0.216, 0.219, ink);
    for (let j = 0; j < 3; j++) {
      const a = (TAU * j) / 3;
      k.oval(
        r * 0.258 * cos(a),
        y + 0.258 * r * sin(a),
        d * (z + 0.147),
        r * 0.388,
        r * 0.388,
        0.048,
        lacquer,
        Fx.lacquer,
        10,
        5,
      );
      const curve = (t: number): V => [
        r * (0.258 + 0.183 * t) * cos(a + t * 1.337),
        y + r * (0.258 + 0.183 * t) * sin(a + t * 1.337),
        d * (z + 0.158),
      ];
      for (let i = 0; i < 7; i++)
        k.rod(
          curve(i / 7),
          curve((i + 1) / 7),
          (0.182 - 0.024 * i) * r,
          lacquer,
          Fx.lacquer,
          7,
          (0.159 - 0.024 * i) * r,
          false,
        );
    }
    for (let i = 0; i < 22; i++) {
      const a = (TAU * i) / 22;
      k.oval(0.881 * r * sin(a), y + r * 0.881 * cos(a), d * (z + 0.161), 0.081, 0.081, 0.086, iron, Fx.chrome, 7, 4);
      k.rod(
        [0.922 * r * sin(a), y + 0.922 * r * cos(a), d * z],
        [1.049 * r * sin(a + 0.111), y + 1.049 * r * cos(a + 0.111), 0],
        0.027,
        gold,
        Fx.wicker,
        6,
      );
    }
  }
}
export function drumLoft(g: Grounds) {
  const x = 12.168,
    z = 14.726;
  g.draw((k) => {
    k.flat(x, 0.029, z, 15.164, 17.018, 0xa66539, Fx.deck);
    for (const n of [-1, 1]) {
      const u = x + 6.138 * n;
      for (const d of [-1, 1]) {
        k.box(u, 3.976, z + d * 7.134, 0.373, 7.868, 0.377, lacquer, Fx.lacquer);
        k.box(u, 0.673, z + d * 7.134, 0.496, 1.226, 0.518, teal);
        k.box(u, 7.527, z + d * 7.134, 0.623, 0.182, 0.631, gold, Fx.chrome);
        g.solid(u, z + d * 7.134, 0.487, 0.522, 7.996);
      }
      k.box(u, 7.719, z, 0.451, 0.342, 15.159, ink);
      k.box(x, 7.914, z + n * 7.134, 13.698, 0.259, 0.329, lacquer);
      for (let j = -4; j <= 4; j++) {
        const a = x + j * 1.244,
          h = 5.684 + 0.387 * (j % 2 === 0 ? 1 : 0);
        k.post(a, h, z + n * 7.137, 0.041, 7.791 - h, ink, Fx.wire, 4);
        lantern(k, a, h, z + n * 7.137, colors[(4 + j) % 5], 0.547);
      }
      for (let j = -3; j <= 3; j++) {
        const v = z + j * 1.768;
        k.post(u, 5.079, v, 0.021, 2.624, ink, Fx.wire, 4);
        lantern(k, u, 5.219, v, n > 0 ? 0xef3c18 : 0xb93819, 0.641);
      }
      g.lamp(u, z, 13.53, light, 0.713);
    }
  });
  for (let j = -1; j <= 1; j++) {
    const r = j === 0 ? 2.266 : 1.181,
      u = x + j * 4.419;
    g.detail(u, z + 1.857, 177, (k) => bigDrum(k, r));
    g.solid(u, z + 1.857, 2.032 * r, 1.623 * r + 0.23, r * 2 + 0.793);
    for (const n of [-1, 1]) {
      const v = z + 5.092 * n;
      g.detail(u, v, 96, (k) => k.local(0, 0.027, 0, 0, () => taiko(k)));
      g.solid(u, v, 1.041, 1.063, 1.066);
    }
  }
  g.guest(x - 2.616, z - 5.359, PI, 0.038, "camera");
  g.guest(x + 1.361, z - 2.289, 3.432, 0.052, "admire");
}
