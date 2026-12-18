import { pot } from "./architecture";
import { Grounds } from "./grounds";
import { Fx, type Kit, type V } from "./kit";
import { books } from "./makers";
import { table } from "./quayside";
import { raisedLetters } from "./raised-letters";
import { cream, iron } from "./scenery";
import { cup, espresso } from "./tram-cafe";
import { register } from "./workshop-floor";

const { PI, sin, cos } = Math;
const brass = 0xf4aa39,
  teak = 0x854529,
  red = 0xe53e22,
  sky = 0x078d9e,
  green = 0x0f6757,
  ink = 0x19385c,
  light = 0xffdf89;
function pendant(k: Kit, x: number, z: number, y: number, c: number) {
  k.rod([x, 8.571, z], [x, y + 0.074, z], 0.029, iron, Fx.chrome, 6);
  k.post(x, y, z, 0.443, 0.382, c, Fx.lacquer, 12, 0.122);
  k.post(x, y - 0.073, z, 0.476, 0.129, brass, Fx.chrome, 12);
  k.oval(x, y - 0.121, z, 0.747, 0.236, 0.75, light, Fx.lamp, 11, 6);
}
function counter(k: Kit) {
  k.box(0, 1.253, -1.583, 6.669, 2.487, 0.17, teak, Fx.woodgrain);
  k.local(2.632, 0, -0.013, 0, () => espresso(k));
  k.box(0, 1.051, 1.07, 6.743, 0.211, 1.312, teak, Fx.woodgrain);
  k.box(0, 0.491, 1.049, 6.557, 0.936, 1.178, green, Fx.panel);
  k.box(0, 0.913, 1.736, 6.775, 0.119, 0.063, brass, Fx.chrome);
  for (let i = -10; i <= 10; i++) k.box(i * 0.311, 0.507, 1.671, 0.054, 0.794, 0.102, teak, Fx.woodgrain);
  register(k, 2.381, 1.157, 1.097);
  for (const d of [-1, 1]) {
    k.box(3.159 * d, 2.096, -1.227, 0.151, 4.189, 0.159, ink);
    k.box(3.191 * d, 3.396, 0.087, 0.147, 0.158, 3.238, ink);
    k.box(0, 3.179, d * 1.576, 6.939, 0.86, 0.216, green, Fx.lacquer);
    k.box(0, 2.768, d * 1.581, 6.985, 0.084, 0.317, brass, Fx.chrome);
    k.local(0, 3.168, d * 1.727, d < 0 ? PI : 0, () =>
      raisedLetters(k, "SKIPPER CAFE", 0, 0, 0, 0.437, cream, 1.114, Fx.lamp),
    );
    for (let i = 0; i < 10; i++) {
      const v = (0.19 + 0.272 * i) * d;
      const c = [0xcc3736, sky, 0x466332, brass][i % 4];
      k.post(v, 2.421, -1.147, 0.098, 0.208, c, Fx.porcelain, 8, 0.107);
      k.post(v, 2.625, -1.147, 0.123, 0.042, cream, Fx.chrome, 9);
    }
  }
  k.box(0, 2.371, -1.151, 6.916, 0.099, 0.673, green, Fx.woodgrain);
  for (let i = 0; i < 4; i++) {
    const x = -2.539 + i * 1.089;
    k.post(x, 1.154, 1.182, 0.327, 0.035, cream, Fx.porcelain, 14);
    k.post(x, 1.183, 1.185, 0.216, 0.141, i % 2 ? 0x894837 : 0xf6a93f, Fx.washi, 10);
    k.post(x, 1.309, 1.181, 0.223, 0.043, cream, Fx.porcelain, 12);
    for (let j = 0; j < 4; j++)
      k.oval(
        x + 0.117 * sin((j * PI) / 2),
        1.376,
        1.18 + 0.117 * cos((j * PI) / 2),
        0.117,
        0.107,
        0.124,
        i % 2 ? red : green,
        Fx.paint,
        8,
        4,
      );
    cup(k, x + 0.432, 1.158, 1.179);
  }
}
function cafe(g: Grounds) {
  g.detail(-15.25, 6.683, 99, counter, PI / 2);
  g.solid(-16.362, 6.683, 1.119, 6.584, 2.494);
  g.solid(-14.146, 6.683, 1.292, 6.672, 1.245);
  g.guest(-15.171, 6.554, -PI / 2);
  g.guest(-12.951, 4.883, PI / 2);
  g.lamp(-14.371, 6.681, 9.278, 0xffb269, 0.591);
  for (const d of [-1, 1]) {
    for (const u of [-9.766, -4.889]) {
      const z = 6.632 + d * 1.653;
      table(g, u, z, u < -8 ? green : ink, 0, false);
      if (u < -8 || d > 0) g.sitter(u + 0.974, z, -PI / 2, 0.547);
      if ((u < -8 && d < 0) || (u > -8 && d > 0)) g.sitter(u - 0.974, z, PI / 2, 0.547);
      g.draw((k) => pendant(k, u, z, 3.187, u < -8 ? sky : red));
    }
  }
  g.guest(-11.571, 9.688, -1.738);
  g.lamp(-6.573, 6.317, 8.893, 0xffc683, 0.619);
}
function knots(k: Kit) {
  k.box(0, 1.773, 0, 6.683, 3.374, 0.214, green, Fx.panel);
  k.box(0, 3.732, 0.211, 6.815, 0.706, 0.271, ink);
  raisedLetters(k, "SAILING SCHOOL", 0, 3.772, 0.384, 0.317, cream, 1.21, Fx.lamp);
  for (const d of [-1, 1]) {
    k.box(0, 1.795 + 1.636 * d, 0.141, 6.834, 0.149, 0.256, teak, Fx.woodgrain);
    k.box(d * 3.283, 1.763, 0.143, 0.186, 3.433, 0.253, teak, Fx.woodgrain);
  }
  for (let j = 0; j < 4; j++) {
    const a = (j - 1.5) * 1.483;
    const line = (u: number): V => {
      const t = u * PI * 2;
      if (j === 0) return [a + 0.453 * sin(t), 2.303 + 0.616 * sin(t * 2), 0.246 + 0.086 * cos(t)];
      if (j === 1)
        return [
          a + 0.184 * (sin(t) + 1.933 * sin(2 * t)),
          2.37 + 0.219 * (cos(t) - 1.94 * cos(2 * t)),
          0.331 - 0.115 * sin(3 * t),
        ];
      if (j === 2)
        return [
          a + 0.177 * (1.978 + cos(2 * t)) * sin(3 * t),
          2.37 + 0.217 * (1.944 + cos(2 * t)) * cos(3 * t),
          0.33 + 0.147 * sin(2 * t),
        ];
      return [
        a + 0.178 * (1.86 + cos(2 * t)) * sin(5 * t),
        2.359 + 0.196 * (2.21 + cos(2 * t)) * cos(5 * t),
        0.328 - 0.136 * sin(2 * t),
      ];
    };
    k.sheet(
      128,
      9,
      (u, v) => {
        const [x, y, z] = line(u),
          lo = line(u - 0.0007),
          hi = line(u + 0.0007);
        const dx = hi[0] - lo[0],
          dy = hi[1] - lo[1],
          dz = hi[2] - lo[2],
          r = Math.hypot(dx, dy);
        const length = Math.hypot(dx, dy, dz),
          a = 2 * PI * v;
        const radius = (j % 2 ? 0.052 : 0.044) + 0.0024 * sin(3 * a + PI * 72 * u);
        const along = (radius * cos(a)) / r,
          across = (radius * sin(a)) / length;
        return [x + dy * along - (dx * dz * across) / r, y - dx * along - (dy * dz * across) / r, z + r * across];
      },
      () => (j % 2 ? cream : brass),
      Fx.wicker,
      2,
    );
    k.box(a, 1.466, 0.119, 0.719, 0.123, 0.091, cream, Fx.washi);
    k.box(a, 1.454, 0.173, 0.536, 0.054, 0.045, teak);
  }
  k.box(0, 0.63, 0.263, 6.469, 1.212, 0.508, teak, Fx.woodgrain);
  for (const d of [-1, 1]) {
    k.box(d * 1.616, 0.68, 0.517, 2.981, 0.944, 0.101, ink);
    for (const y of [0.26, 0.714]) books(k, d * 1.608, y, 0.613, 21, d * 117 + y * 613);
    k.box(1.632 * d, 0.696, 0.631, 3.173, 0.05, 0.321, teak);
  }
}
function chart(k: Kit, d: number) {
  const paper = 0xffdd9f;
  k.box(0, 0.856, 0, 3.741, 0.191, 1.747, teak, Fx.woodgrain);
  for (const p of [-1, 1])
    for (const q of [-1, 1]) {
      k.box(p * 1.646, 0.423, 0.632 * q, 0.133, 0.846, 0.144, green);
      k.box(p * 1.641, 0.094, 0.632 * q, 0.176, 0.159, 0.191, brass, Fx.chrome);
    }
  k.flat(0, 0.962, 0, 2.628, 1.365, paper, Fx.washi);
  k.flat(0, 0.969, 0, 2.553, 1.253, 0x51aba9);
  for (let i = -5; i <= 5; i++) k.flat(i * 0.235, 0.974, 0, 0.009, 1.224, green);
  for (let j = -2; j <= 2; j++) k.flat(0, 0.975, j * 0.242, 2.538, 0.009, green);
  for (let j = 0; j < 9; j++) {
    const a = j * 0.731 + d;
    k.oval(
      0.86 * sin(a),
      0.987,
      0.417 * cos(a),
      0.174 + 0.276 * sin(j) ** 2,
      0.017,
      0.136 + 0.101 * sin(5 * a),
      paper,
      Fx.paint,
      9,
      4,
      0,
      0.63 * j,
    );
  }
  const p = (a: number): V => [-1.154 + 0.373 * a, 1.006, 0.267 * sin(a * 2.45 + d)];
  for (let j = 0; j < 6; j++) {
    k.rod(p(j), p(j + 1), 0.011, red, Fx.paint, 6);
    k.post(p(j)[0], 0.98, p(j)[2], 0.039, 0.074, brass, Fx.chrome, 8);
  }
  k.box(0.893, 1.037, 0.427, 1.119, 0.028, 0.129, teak, Fx.woodgrain, 0, 0.33);
  for (let j = 0; j < 3; j++)
    k.rod([-1.67, 0.999, 0.359 + j * 0.074], [-1.224, 0.999, 0.286 + j * 0.075], 0.016, [ink, green, red][j]);
  k.rod([1.554, 1.014, -0.638], [1.554, 1.014, 0.628], 0.074, paper, Fx.washi, 12);
  for (const a of [-1, 1]) k.rod([1.554, 1.017, 0.379 * a], [1.554, 1.017, 0.417 * a], 0.082, red, Fx.paint, 12);
}
function academy(g: Grounds) {
  g.solid(16.287, 6.741, 1.016, 6.841, 3.996);
  g.detail(16.69, 6.741, 108, knots, -PI / 2);
  for (const d of [-1, 1]) {
    const u = 9.252 + d * 2.94;
    g.detail(u, 5.763, 96, (k) => chart(k, d));
    g.solid(u, 5.763, 3.723, 1.764, 0.977);
    g.guest(u + d * 0.693, 4.438, PI + 0.213 * d);
    if (d === 1) g.guest(u - 0.463, 4.334, 2.849);
    g.draw((k) => pendant(k, u, 5.762, 3.63, sky));
    g.seat(u, 9.361, PI);
    g.sitter(u + 0.277, 9.361, PI);
    g.lamp(u, 6.334, 9.581, 0xffcf82, 0.532);
  }
  g.guest(14.721, 8.063, -1.298);
}
export function clubhouse(g: Grounds) {
  const room = new Grounds(g.s, g.x, g.z, 0.091);
  cafe(room);
  academy(room);
  for (const [x, z] of [
    [-16.234, -3.846],
    [-4.093, -9.691],
    [4.32, -9.729],
    [16.461, -4.824],
    [3.589, 9.729],
    [-9.687, 9.96],
  ]) {
    room.detail(x, z, 88, (k) => pot(k, 0, 0, 0, 1.619, x * 1294, true));
    room.solid(x, z, 0.758, 0.758, 1.769);
  }
  for (const side of [-1, 1]) {
    for (const x of [8.293, 15.66]) {
      const u = x * side;
      room.detail(u, 15.213, 86, (k) => {
        for (const d of [-1, 1]) cup(k, d * 0.546, 1.039, 0);
      });
      room.sitter(u + 1.214 * side, 15.213, -PI * 0.5 * side, 0.64);
      if (x < 10) room.sitter(u - 1.214 * side, 15.213, PI * 0.5 * side, 0.64);
      for (const d of [-1, 1]) {
        room.solid(u + 1.213 * d, 15.217, 0.533, 0.583, 0.657);
        room.solid(u, 15.213 + 1.214 * d, 0.568, 0.588, 0.662);
      }
    }
  }
  room.guest(5.728, -7.964, -PI / 2);
  room.guest(12.16, -2.876, 0.154);
}
