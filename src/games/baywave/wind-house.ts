import type { Grounds } from "./grounds";
import { Fx, type Kit, type V } from "./kit";
import { raisedLetters } from "./raised-letters";
import { windClub } from "./coast-walk";
import { trim } from "./foil-kit";
import { lifering } from "./portside";

export const deckColors = {
  ...trim,
  honey: 0xe5914f,
  cedar: 0xb76137,
  lagoon: 0x0b838b,
  teal: 0x075770,
  foam: 0xe9f8d3,
  indigo: 0x23479c,
};
const { white, foam, teal, honey, cedar, lemon, lagoon, ink, coral, steel } = deckColors;
const { sin, PI } = Math;
const { x, z, half: w, depth: d } = windClub;
const a = w + 1.053,
  b = d + 1.078;

function roof(u: number, v: number, h = 0): V {
  const x = u / a,
    z = v / b;
  const lift = 2.638 * x * x + 0.672 * z * z + 0.326 * x * z;
  return [u * (1 - 0.051 * (1 - z * z)), 4.776 + lift + h, v * (1 - 0.077 * (1 - x * x))];
}
function canopy(g: Grounds) {
  g.draw((k) => {
    for (let j = 0; j < 16; j++) {
      const part = (u: number) => a * ((j + u) / 8 - 1);
      const c = j % 2 === 0 ? foam : j % 4 === 1 ? lagoon : teal;
      k.sheet(
        3,
        11,
        (u, v) => roof(part(u), b * (1 - v * 2)),
        () => c,
        Fx.silk,
      );
      for (const sign of [-1, 1]) {
        const edge = b * sign;
        k.sheet(
          3,
          1,
          (u, v) => roof(part(u), edge, -v * 0.189),
          () => coral,
          Fx.satin,
        );
        k.sheet(
          3,
          1,
          (u, v) => roof(part(u), edge, -0.184 - 0.164 * v),
          () => (j % 2 ? lemon : white),
          Fx.satin,
        );
        k.rod(roof(part(0), edge, -0.311), roof(part(1), edge, -0.311), 0.038, lemon, Fx.lamp, 6);
      }
    }
    for (let j = -8; j <= 8; j++) {
      const u = (a * j) / 8;
      for (let i = -4; i < 4; i++) {
        const p = (s: number) => roof(u, (b * s) / 4, -0.102);
        const brace = !(j % 4);
        k.rod(p(i), p(i + 1), brace ? 0.104 : 0.037, brace ? cedar : steel, brace ? Fx.woodgrain : Fx.chrome, 7);
      }
    }
    for (const sign of [-1, 1]) {
      const z = d * sign;
      for (const side of [-1, 1]) {
        const x = w * side;
        const tip = roof(a * side, b * sign, 0.548);
        k.rod([x, 0.032, z], tip, 0.169, teal, Fx.lacquer, 10, 0.123);
        k.rod([x, 0.028, z], [x, 2.21, z], 0.233, teal, Fx.lacquer, 10, 0.174);
        for (const y of [0.241, 0.553, 1.128, 1.672, 1.81]) {
          k.post(
            x + 0.117 * y * side,
            y,
            z + 0.113 * y * sign,
            0.234 - 0.019 * y,
            0.083,
            y > 1.3 ? coral : white,
            Fx.lacquer,
            10,
          );
        }
        k.oval(...tip, 0.376, 0.374, 0.372, lemon, Fx.lamp, 8, 5);
        k.rod(
          [x + 0.291 * side, 2.561, z + 0.283 * sign],
          roof(a * side * 0.632, b * sign, -0.017),
          0.112,
          honey,
          Fx.woodgrain,
        );
        k.rod([x + 0.291 * side, 2.561, z + 0.283 * sign], roof(a * side, 0, -0.107), 0.088, honey, Fx.woodgrain);
        k.rod([x + 0.291 * side, 3.382, z + 0.283 * sign], [0, 3.382, z + 0.183 * sign], 0.094, cedar, Fx.woodgrain);
        k.rod(
          [x + 0.291 * side, 3.487, z + 0.283 * sign],
          [x + 0.291 * side, 3.487, 0.001],
          0.097,
          cedar,
          Fx.woodgrain,
        );
      }
    }
  });
  for (const side of [-1, 1])
    for (const sign of [-1, 1]) {
      g.solid(w * side, d * sign, 0.521, 0.531, 7.341);
      g.lamp((w - 0.834) * side, (d - 0.792) * sign, 9.441, 0xffcb7c, 0.694);
    }
  g.solid(0, 0, a * 1.953, b * 1.92, 3.687, 4.717);
}
export function windmark(k: Kit, x: number, y: number, z: number, h: number) {
  const p = (u: number, v: number, w = 0): V => [x + h * u, y + h * v, z + h * w];
  k.rod(p(0, 0, -0.087), p(0, 0), 0.966 * h, ink, Fx.lacquer, 30);
  k.rod(p(0, 0, -0.007), p(0, 0, 0.034), 0.871 * h, lemon, Fx.lamp, 30);
  k.ring(x, y, z, 0.943 * h, 0.034 * h, white, Fx.lamp, 32);
  for (const [x0, y0, x1, y1, x2, y2, c] of [
    [-0.544, -0.207, -0.327, 0.278, 0.556, 0.513, ink],
    [-0.544, -0.207, 0.556, 0.513, 0.195, -0.133, lagoon],
    [-0.231, 0.238, -0.136, 0.537, 0.476, 0.563, white],
    [-0.571, -0.252, 0.613, -0.148, 0.267, -0.329, ink],
  ]) {
    const a = p(x0, y0, 0.053),
      b = p(x1, y1, 0.053),
      q = p(x2, y2, 0.053);
    k.tri(a, b, q, c, Fx.satin);
    k.tri(a, q, b, c, Fx.satin);
  }
  for (let j = 0; j < 12; j++) {
    const wave = (i: number) => p(-0.52 + 0.086 * i, -0.463 + 0.046 * sin(i * 0.87), 0.063);
    k.rod(wave(j), wave(j + 1), 0.038 * h, teal, Fx.lacquer, 6);
  }
}
function plaque(k: Kit, name: string) {
  k.box(0, 0, 0, 10.176, 1.391, 0.253, ink, Fx.panel);
  for (const d of [-1, 1]) {
    k.box(0, d * 0.727, 0.061, 10.267, 0.079, 0.249, honey, Fx.woodgrain);
    k.box(0, d * 0.642, 0.139, 9.624, 0.037, 0.042, lemon, Fx.lamp);
    windmark(k, d * 5.156, 0, 0.165, 0.842);
    for (const u of [3.641, 4.582]) k.post(u * d, 0.714, -0.136, 0.025, 1.004, ink, Fx.chrome);
    for (let i = 0; i < 3; i++)
      k.box((3.517 + 0.227 * i) * d, 0, 0.132, 0.143, 0.684, 0.051, i % 2 ? white : coral, Fx.satin, 0, 0, -0.243 * d);
  }
  raisedLetters(k, name, 0, 0.125, 0.162, 0.754, white, 1.113, Fx.lamp);
  raisedLetters(k, "HIBIKI   FOIL CLUB", 0, -0.438, 0.162, 0.188, lemon, 1.332, Fx.lamp);
}
function signs(g: Grounds) {
  for (const sign of [-1, 1]) {
    g.draw((k) => k.local(0, 4.174, 5.911 * sign, sign < 0 ? PI : 0, () => plaque(k, "WINDWARD")));
    g.solid(0, 5.911 * sign, 11.81, 0.407, 1.748, 3.308);
  }
  for (const s of [-1, 1]) {
    g.detail(
      9.878 * s,
      0.011,
      116,
      (k) => {
        k.box(0, 4.216, 0, 6.341, 1.076, 0.113, teal, Fx.panel);
        k.box(0, 4.763, 0, 6.539, 0.087, 0.207, coral, Fx.lacquer);
        k.box(0, 3.681, 0, 6.539, 0.087, 0.207, lemon, Fx.lamp);
        raisedLetters(k, "FOIL CLUB", 0, 4.2, 0.074, 0.698, white, 0.952, Fx.lamp);
        for (const d of [-1, 1]) k.post(2.673 * d, 3.668, 0, 0.041, 3.874, ink, Fx.chrome);
      },
      s * PI * 0.5,
    );
  }
}
function walls(g: Grounds) {
  g.draw((k) => {
    k.flat(0, 0.028, 0, 23.817, 15.687, 0xb18561, Fx.tile);
    k.flat(0, 0.067, 0, 20.558, 11.617, 0xd49654, Fx.deck);
    for (let i = -10; i <= 10; i++) k.flat(i, 0.071, 0, 0.021, 11.612, cedar, Fx.woodgrain);
    k.flat(0, 0.082, 0, 3.113, 11.628, teal, Fx.rubber);
    for (const side of [-1, 1]) {
      k.flat(side * 1.365, 0.087, 0, 0.082, 11.641, lemon, Fx.lamp);
      const x = side * 5.706;
      k.local(x, 0, -d, 0, () => {
        k.box(0, 1.705, 0, 7.484, 3.329, 0.246, teal, Fx.siding);
        k.box(0, 1.128, 0.13, 7.493, 2.012, 0.057, lagoon, Fx.panel);
        k.box(0, 2.183, 0.105, 7.504, 0.093, 0.187, lemon, Fx.lamp);
        for (let j = -3; j <= 3; j++) k.box(j * 1.041, 1.177, 0.198, 0.083, 2.081, 0.082, teal, Fx.siding);
        for (const d of [-1, 1]) k.box(3.636 * d, 1.826, 0, 0.207, 3.437, 0.428, honey, Fx.woodgrain);
        k.box(0, 3.422, 0.061, 7.543, 0.196, 0.389, honey, Fx.woodgrain);
        k.box(0, 0.243, 0.003, 7.501, 0.346, 0.487, cedar, Fx.woodgrain);
      });
      k.local(x, 0, -d - 0.151, PI, () => {
        k.box(0, 1.766, 0, 6.831, 2.712, 0.141, 0xffba55, Fx.panel);
        for (let j = 0; j < 8; j++) {
          k.box(-3.051 + j * 0.872, 1.728, 0.089, 0.367, 2.779, 0.068, j % 2 ? white : coral, Fx.siding, 0, 0, -0.127);
        }
        k.box(0, 1.769, 0.17, 5.761, 1.476, 0.119, ink, Fx.panel);
        raisedLetters(k, side > 0 ? "WINDWARD" : "BOARD LAB", 0, 1.74, 0.261, 0.566, foam, 1.115, Fx.lamp);
      });
      k.local(w * side, 0, -3.476, -side * PI * 0.5, () => {
        k.box(0, 1.813, 0, 3.601, 3.364, 0.272, teal, Fx.siding);
        for (const j of [1, 2, 3, 4, 5]) k.box(0, 0.473 * j, 0.136, 3.549, 0.038, 0.091, honey, Fx.woodgrain);
        k.box(1.87 * side, 1.863, 0, 0.164, 3.236, 0.354, honey, Fx.woodgrain);
        k.box(0, 3.458, 0, 3.799, 0.228, 0.407, honey, Fx.woodgrain);
      });
    }
  });
  for (const sign of [-1, 1]) {
    g.solid(sign * 5.706, -d, 7.478, 0.829, 3.468);
    g.solid(w * sign, -3.476, 0.417, 3.631, 3.47);
    for (const side of [-1, 1]) {
      g.detail(
        (w + 0.126) * sign,
        (d + 0.429) * side,
        117,
        (k) => lifering(k, 0, 1.292, 0.071, 0.418),
        side > 0 ? 0 : PI,
      );
    }
  }
  g.s.city.footprints.push({ x, z, w: 2 * w, d: 2 * d });
}
export function foilHouse(g: Grounds) {
  canopy(g);
  walls(g);
  signs(g);
  g.lamp(0, 1, 12.178, 0xffd09b, 0.428);
}
