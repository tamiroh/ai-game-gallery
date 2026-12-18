import { CatmullRomCurve3, Vector3 } from "three";
import { person } from "./citizens";
import type { Grounds } from "./grounds";
import { Kit, Fx, type V } from "./kit";
import { raisedLetters } from "./raised-letters";
import { serviceScooter } from "./rider";
import { TAU, smooth } from "./map";
import { pit, hoistTimes } from "./square-sites";

const { PI, sin, cos } = Math;
const blue = 0x0c596b,
  sea = 0x16abac,
  white = 0xfff2cf,
  ink = 0x132842;
const red = 0xe43b32,
  orange = 0xff7724,
  lemon = 0xffcb49,
  steel = 0xadccdc;
const yaw = -PI / 2,
  lift = 1.826,
  center = 1.045;
const tire = 0x272534;
const hose = (points: V[]) => new CatmullRomCurve3(points.map((p) => new Vector3(...p)));
function shelter(k: Kit) {
  k.flat(0, 0.024, 0, 9.1, 6.527, blue, Fx.tile);
  k.flat(0, 0.03, 0, 8.857, 6.272, 0xe4d4b2, Fx.tile);
  k.box(0, 1.691, -1.893, 8.162, 3.382, 0.326, sea, Fx.panel);
  for (const d of [-1, 1]) {
    k.box(d * 3.981, 1.691, -1.613, 0.211, 3.382, 0.786, red);
    k.post(d * 4.063, 0.013, 2.469, 0.143, 3.374, blue, Fx.paint);
    k.post(d * 4.063, 0.034, 2.469, 0.226, 0.524, red, Fx.lacquer);
    k.post(d * 4.063, 2.778, 2.469, 0.157, 0.629, lemon, Fx.chrome, 8, 0.289);
  }
  for (const [h, w, d, b, c, fx] of [
    [3.407, 9.376, 6.592, 0.268, blue, Fx.panel],
    [3.556, 9.532, 6.745, 0.135, lemon, Fx.lamp],
    [3.791, 9.566, 6.777, 0.461, red, Fx.lacquer],
    [3.995, 9.476, 6.641, 0.093, white, Fx.lamp],
    [4.142, 9.442, 6.625, 0.306, white, Fx.panel],
    [4.263, 9.254, 6.44, 0.101, steel, Fx.chrome],
  ])
    k.oval(0, h, 0, w, b, d, c, fx, 32, 6, 0, 0, 0, 0.216);
  for (const d of [-1, 1]) {
    for (const t of [-1, 1]) {
      k.box(d * 1.994, 3.257, t * 1.324, 2.466, 0.063, 0.287, white, Fx.lamp);
    }
    k.box(0, 3.817, d * 3.387, 5.114, 0.782, 0.16, ink);
    for (let j = 0; j < 3; j++)
      k.oval(d * 4.801, 3.803, (j - 1) * 0.743, 0.062, 0.263, 0.436, white, Fx.lamp, 8, 6, 0, 0, 0, 0.421);
  }
  k.box(-2, 0.517, 1.124, 3.479, 0.982, 0.91, red, Fx.panel);
  k.box(-2, 0.232, 1.13, 3.497, 0.187, 0.923, white);
  k.box(-2, 0.544, 1.13, 3.506, 0.406, 0.934, sea);
  k.box(-2, 1.052, 1.11, 3.66, 0.104, 1.041, blue, Fx.lacquer);
  k.box(lift, 0.087, center, 2.909, 0.115, 1.403, ink, Fx.rubber);
  k.post(lift, 0.131, center, 0.257, 0.215, sea, Fx.panel);
  k.box(0, 4.828, 0, 2.26, 1.16, 0.412, red, Fx.lacquer);
  for (const d of [-1, 1]) {
    for (let j = 0; j < 3; j++) {
      k.oval(
        d * (2.444 + j * 0.261),
        5.116 + j * 0.496,
        0,
        2.148 + j * 0.481,
        0.566,
        0.477,
        j === 1 ? orange : lemon,
        Fx.lacquer,
        18,
        7,
        0,
        0,
        d * 0.254,
        0.707,
      );
      k.oval(
        d * (2.565 + j * 0.261),
        5.154 + j * 0.496,
        0.189,
        1.661 + j * 0.481,
        0.102,
        0.15,
        white,
        Fx.lamp,
        14,
        5,
        0,
        0,
        d * 0.254,
      );
    }
  }
}
function tireSign(k: Kit) {
  k.sheet(
    42,
    18,
    (u, v) => {
      const t = u * TAU,
        a = v * TAU,
        r = 1.485 + 0.318 * cos(a);
      return [r * cos(t), r * sin(t), 0.393 * sin(a)];
    },
    () => tire,
    Fx.rubber,
    1,
  );
  for (const d of [-1, 1])
    k.local(0, 0, 0, d > 0 ? 0 : PI, () => {
      k.ring(0, 0, 0.332, 1.371, 0.069, white, Fx.lamp, 44);
      k.ring(0, 0, 0.16, 1.181, 0.082, steel, Fx.chrome, 36);
      k.rod([0, 0, 0], [0, 0, 0.327], 0.444, red, Fx.lacquer, 19, 0.331);
      k.oval(0, 0, 0.315, 0.47, 0.47, 0.224, lemon, Fx.chrome, 13, 7);
      for (let i = 0; i < 6; i++) {
        const t = (i * PI) / 3;
        k.rod([0, 0, 0.127], [1.204 * cos(t), 1.204 * sin(t), 0.132], 0.158, sea, Fx.lacquer, 8, 0.091);
        k.rod(
          [0.419 * cos(t), 0.419 * sin(t), 0.281],
          [1.158 * cos(t), 1.158 * sin(t), 0.229],
          0.041,
          lemon,
          Fx.lamp,
          6,
        );
      }
      for (let j = 0; j < 32; j++) {
        const t = (j * PI) / 16;
        k.box(cos(t) * 1.785, sin(t) * 1.785, 0.121, 0.091, 0.16, 0.278, tire, Fx.rubber, 0.407, 0, t);
      }
    });
}
function frame(k: Kit) {
  k.post(0, -0.161, 0, 0.23, 0.143, steel, Fx.chrome);
  k.box(0, -0.065, 0, 2.683, 0.13, 1.035, blue, Fx.panel);
  k.box(0, 0.002, 0, 2.571, 0.024, 0.851, ink, Fx.rubber);
  for (const d of [-1, 1]) {
    for (let j = -6; j <= 6; j++)
      k.box(0.187 * j, -0.056, d * 0.514, 0.098, 0.127, 0.034, lemon, Fx.paint, 0, 0, -0.226);
    for (const side of [-1, 1]) k.box(d * 0.648, 0.068, 0.144 * side, 0.298, 0.113, 0.062, steel, Fx.chrome);
  }
  k.local(0, 0.016, 0, -PI / 2, () => serviceScooter(k));
}

function station(k: Kit) {
  for (const d of [-1, 1]) {
    k.local(0, 0, 0, d > 0 ? 0 : PI, () => {
      for (let j = 0; j < 3; j++)
        for (const sign of [-1, 1]) {
          k.box((2.732 + 0.288 * j) * sign, 3.83, 3.386, 0.144, 0.307, 0.043, white, Fx.lamp, 0, 0, -0.347);
        }
      raisedLetters(k, "TIRE LAB", 0, 3.826, 3.488, 0.467, white, 1.172, Fx.lamp);
    });
    k.box(d * 1.948, 1.882, -1.693, 3.444, 1.881, 0.211, ink, Fx.panel);
    k.box(d * 1.948, 1.873, -1.544, 3.277, 1.682, 0.091, 0x265269, Fx.panel);
    k.box(d * 1.948, 0.535, -1.293, 3.557, 1.025, 0.788, red, Fx.panel);
    k.box(d * 1.948, 1.047, -1.249, 3.682, 0.078, 0.931, steel, Fx.chrome);
    for (let j = 0; j < 4; j++) {
      k.front(d * 1.948, 0.261 + j * 0.202, -0.892, 3.371, 0.155, 0xad2b2b);
      k.box(d * 1.948, 0.289 + j * 0.202, -0.861, 0.362, 0.04, 0.059, steel, Fx.chrome);
    }
    for (let j = 0; j < 3; j++) {
      const x = d * (0.823 + j * 0.772);
      for (let i = 0; i < 2; i++) {
        const h = 1.727 + 0.178 * i;
        k.post(x, 1.092, -1.027 - i * 0.241, 0.137, h - 1.09, j % 2 ? orange : sea, Fx.lacquer);
        k.post(x, h, -1.027 - i * 0.241, 0.136, 0.095, white, Fx.chrome, 8, 0.068);
        k.post(x, h + 0.09, -1.027 - i * 0.241, 0.061, 0.109, blue);
        k.post(x, 1.213, -1.027 - i * 0.241, 0.14, 0.164, white, Fx.washi);
      }
    }
    for (let j = 0; j < 9; j++) {
      const x = d * (0.661 + j * 0.322),
        y = 2.437 - 0.04 * (j % 2);
      k.post(x, y - 0.388 - 0.012 * j, -1.389, 0.038, 0.385 + 0.016 * j, steel, Fx.chrome, 8);
      k.ring(x, y, -1.387, 0.078, 0.033, steel, Fx.chrome, 9);
      k.rod([x, y - 0.433, -1.391], [x, y - 0.252, -1.391], 0.056, j % 2 ? lemon : red, Fx.lacquer);
    }
  }
  k.local(-2.012, 0.031, -0.157, PI, () => person(k, 791, "serve", false, "crew"));
  k.local(1.248, 0.031, -0.263, 3.415, () => person(k, 831, "serve", false, "crew"));
  k.box(-3.151, 1.254, 1.231, 0.536, 0.3, 0.407, white, Fx.lacquer);
  k.box(-3.151, 1.451, 1.15, 0.523, 0.176, 0.184, ink, Fx.panel);
  k.front(-3.151, 1.463, 1.248, 0.387, 0.081, limeDisplay, Fx.lamp);
  raisedLetters(k, "SERVICE", -1.968, 0.541, 1.615, 0.274, white, 1.13, Fx.lamp);
}
const limeDisplay = 0x83ffe1;
function cylinder(k: Kit) {
  k.oval(0, 0.238, 0, 1.16, 0.417, 0.917, blue, Fx.panel, 16, 7, 0, 0, 0, 0.486);
  k.oval(0, 0.862, 0, 0.97, 1.382, 0.707, red, Fx.lacquer, 16, 9, 0, 0, 0, 0.329);
  k.oval(0, 1.515, 0, 1.147, 1.071, 0.718, white, Fx.lacquer, 18, 10, 0, 0, 0, 0.432);
  k.rod([0, 1.604, 0.31], [0, 1.604, 0.406], 0.352, steel, Fx.chrome, 27);
  k.rod([0, 1.604, 0.406], [0, 1.604, 0.423], 0.31, ink, Fx.panel, 27);
  for (let i = -7; i <= 7; i++) {
    const t = i * 0.313;
    k.rod(
      [sin(t) * 0.237, 1.604 + cos(t) * 0.237, 0.429],
      [sin(t) * 0.285, 1.604 + cos(t) * 0.285, 0.429],
      0.008,
      i >= 5 ? orange : white,
      Fx.lamp,
      6,
    );
  }
  k.box(0, 0.892, 0.358, 0.772, 0.449, 0.082, blue, Fx.lacquer);
  raisedLetters(k, "AIR", 0, 0.897, 0.416, 0.201, white, 1.13, Fx.lamp);
  k.post(0, 1.977, 0, 0.129, 0.133, steel, Fx.chrome);
  k.oval(0, 2.178, 0, 0.411, 0.317, 0.411, lemon, Fx.lamp, 12, 7);
  k.tube(
    hose([
      [0.49, 1.746, 0.028],
      [0.735, 1.582, 0.016],
      [0.818, 0.871, 0.017],
      [0.679, 0.269, 0.139],
      [0.539, 0.432, 0.469],
      [0.571, 1.131, 0.361],
    ]),
    () => 0.036,
    tire,
    Fx.rubber,
    19,
    7,
  );
  k.rod([0.571, 1.131, 0.361], [0.481, 1.362, 0.289], 0.072, steel, Fx.chrome, 8);
  k.rod([0.481, 1.362, 0.289], [0.431, 1.496, 0.186], 0.032, tire, Fx.rubber, 8);
}
function pumps(k: Kit) {
  k.box(0, 1.788, 0.041, 7.416, 2.227, 0.103, blue, Fx.panel);
  k.box(0, 2.425, 0.137, 6.901, 0.674, 0.094, red, Fx.lacquer);
  raisedLetters(k, "AIR AND OIL", 0, 2.427, 0.206, 0.361, white, 1.132, Fx.lamp);
  for (let i = -1; i <= 1; i++) {
    k.local(i * 2.416, 0.029, 0.714, 0, () => cylinder(k));
    const x = i * 2.416;
    k.rod(
      [x, 1.632, 1.157],
      [x + 0.189 * sin(i * 2 + 0.53), 1.632 + 0.189 * cos(i * 2 + 0.53), 1.159],
      0.017,
      orange,
      Fx.lamp,
      7,
    );
  }
}
export function tireLab(g: Grounds) {
  const x = pit.x - g.x,
    z = pit.z - g.z;
  g.draw((k) => k.local(x, 0, z, yaw, () => shelter(k)));
  g.detail(x, z, 133, station, yaw);
  g.detail(x + 2.068, z, 114, pumps, -yaw);
  g.solid(x + 1.461, z, 1.294, 8.162, 3.346);
  g.solid(x - 1.124, z - 2, 0.943, 3.498, 1.061);
  g.solid(x - center, z + lift, 1.417, 2.937, 1.673);
  for (const d of [-1, 1]) {
    g.solid(x - 2.469, z + 4.063 * d, 0.401, 0.401, 3.447);
    g.lamp(x - 1.037, z + d * 2.121, 7.628, 0xffdc94, 0.747);
  }
  g.solid(x + 0.163, z - 2.012, 0.516, 0.55, 1.729);
  g.solid(x + 0.251, z + 1.248, 0.533, 0.55, 1.721);
  for (let i = -1; i <= 1; i++) g.solid(x + 2.842, z + 2.416 * i, 0.917, 1.418, 2.244);
  g.lamp(x + 3.455, z, 8.516, 0xa5ffe7, 0.684);
  const view = g.s.view,
    k = new Kit();
  tireSign(k);
  const wheel = view.mesh(k);
  wheel.name = "Tire Lab";
  wheel.position.set(pit.x, 6.023, pit.z);
  frame(k);
  const table = view.mesh(k);
  table.name = "Service lift";
  table.rotation.y = yaw;
  table.position.set(pit.x - center, 0.621, pit.z + lift);
  k.post(0, 0, 0, 0.197, 1, steel, Fx.chrome, 12);
  const piston = view.mesh(k);
  piston.position.set(table.position.x, 0.294, table.position.z);
  const [up, high, down, low] = hoistTimes;
  return (t: number) => {
    const distance = view.camera.position.distanceToSquared(wheel.position);
    wheel.visible = distance < 329 ** 2;
    if (!wheel.visible) {
      piston.visible = table.visible = false;
      return;
    }
    wheel.rotation.set(0, yaw, 0.821 * t, "YXZ");
    table.visible = piston.visible = distance < 125 ** 2;
    const phase = t % 16,
      rise = smooth(up, high, phase) - smooth(down, low, phase);
    table.position.y = 0.387 + 0.578 * rise;
    piston.scale.y = table.position.y - 0.317;
  };
}
