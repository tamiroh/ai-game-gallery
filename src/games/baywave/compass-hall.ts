import { type Grounds } from "./grounds";
import { Fx, type Kit, type V } from "./kit";
import { TAU, dice } from "./map";
import { raisedLetters } from "./raised-letters";
import { suitcase } from "./sunset-terminal";
import { person } from "./citizens";
import { pot } from "./architecture";

const { sin, cos, PI } = Math;
const ink = 0x152a42,
  ocean = 0x1c516e,
  teal = 0x237a7c,
  red = 0xe45836,
  blue = 0x4b97bb;
const brass = 0xdb9141,
  cream = 0xffe7c2,
  lemon = 0xffc85a,
  wood = 0x8f3e25,
  walnut = 0x552531;
const bags = [red, ink, teal, lemon, blue, walnut, walnut, red];

function rose(k: Kit) {
  const y = 0.052;
  const point = (a: number, r: number): V => [sin(a) * r, y, cos(a) * r];
  const loop = (n: number, inner: number, outer: number, color: (j: number) => number, fx = Fx.marble) => {
    for (let i = 0; i < n; i++) {
      const a = (i * TAU) / n,
        b = ((i + 1) * TAU) / n;
      k.quad(point(a, inner), point(a, outer), point(b, outer), point(b, inner), color(i), fx);
    }
  };
  loop(128, 8.835, 9.179, () => ink);
  loop(128, 8.701, 8.835, () => brass, Fx.chrome);
  loop(128, 8.071, 8.701, (j) => (j % 8 === 0 ? brass : j % 2 ? cream : ocean));
  loop(128, 7.976, 8.071, () => lemon, Fx.lamp);
  loop(128, 7.176, 7.976, (j) => (j % 8 === 0 ? teal : ocean));
  loop(128, 6.958, 7.176, () => brass, Fx.chrome);
  loop(128, 0.788, 6.958, () => ink);
  for (let i = 0; i < 16; i++) {
    const a = (i * PI) / 8,
      r = i % 2 === 0 ? 6.817 : 4.843;
    const tip: V = [sin(a) * r, 0.058, cos(a) * r];
    const focus: V = [0, 0.058, 0];
    const corner = (d: number): V => [sin(a + (d * PI) / 16) * 2.141, 0.058, cos(a + (d * PI) / 16) * 2.141];
    k.tri(focus, corner(-1), tip, i === 8 ? 0xbe3441 : i % 2 === 0 ? brass : teal, Fx.marble);
    k.tri(focus, tip, corner(1), i === 8 ? red : i % 2 === 0 ? cream : blue, Fx.marble);
    k.local(0, 0.068, 0, a, () => {
      if (i % 4 === 0)
        k.local(0, 0, 7.571, PI, () =>
          k.pitch(0, -PI / 2, () => raisedLetters(k, "SENW"[i / 4], 0, 0, 0, 0.542, cream, 1, Fx.lamp)),
        );
      else k.flat(0, 0, 7.571, 0.076, 0.642, brass, Fx.chrome);
      for (let j = 1; j < 4; j++) {
        const x = j / 4;
        k.local(0, 0, 0, (-x * PI) / 8, () => k.flat(0, 0, 7.684, 0.053, 0.448, cream, Fx.marble));
      }
      k.flat(0, 0, 8.998, 0.093, 0.194, cream, Fx.lamp);
    });
  }
  k.post(0, -0.071, 0, 1.217, 0.134, brass, Fx.chrome, 32);
  k.post(0, -0.037, 0, 1.148, 0.103, teal, Fx.marble, 32);
  k.post(0, 0.004, 0, 0.837, 0.067, cream, Fx.marble, 32);
  k.post(0, 0.011, 0, 0.578, 0.065, red, Fx.lamp, 16);
}

function paths(g: Grounds) {
  g.draw((k) => {
    k.flat(0, 0.024, 0, 44.891, 52.792, 0xe0ba90, Fx.tile);
    k.flat(0, 0.029, 0, 49.361, 6.873, 0xf5d8ae, Fx.marble);
    for (const d of [-1, 1]) {
      k.flat(d * 7.88, 0.033, 5.262, 6.792, 70.637, 0xdec8a4, Fx.tile);
      k.flat(0, 0.034, d > 0 ? 19.417 : -16.272, 51.259, 4.666, 0xf1d7ad, Fx.tile);
      k.flat(d * 21.887, 0.025, 0, 0.318, 52.561, ocean, Fx.marble);
      k.flat(d * 21.551, 0.028, 0, 0.168, 52.463, brass, Fx.chrome);
      k.flat(0, 0.032, d * 25.761, 43.603, 0.392, teal, Fx.marble);
      for (const e of [-1, 1]) {
        k.flat(d * 7.88 + e * 2.476, 0.038, 23.967, 0.351, 33.117, ocean, Fx.marble);
        k.flat(d * 7.88 + e * 2.166, 0.039, 23.97, 0.092, 33.111, brass, Fx.chrome);
        k.flat(d * 23.301, 0.039, e * 2.743, d > 0 ? 28.73 : 28.13, 0.214, ink, Fx.marble);
      }
      k.flat(21.817 * d, 0.04, 2.365, d > 0 ? 27.451 : 26.431, 0.327, 0xffc14c, Fx.dots);
      k.flat(7.88 * d, 0.041, 25.33, 0.366, 31.127, 0xffc14c, Fx.dots);
      for (let i = 0; i < 12; i++) k.flat(2.14 * d, 0.031, 10.678 + i * 1.564, 0.917, 0.632, 0xaf714e, Fx.marble);
    }
    rose(k);
  });
  const c = g.s.city;
  c.promenade(g.x - 28.132, g.z, g.x + 73.277, g.z, 4.327, 1.269);
  for (const d of [-1, 1]) {
    c.promenade(g.x + 7.88 * d, g.z - 24.421, g.x + 7.88 * d, g.z + 47.594, 4.213, 1.271);
    c.promenade(
      g.x - 27.71,
      g.z + (d > 0 ? 19.417 : -16.272),
      g.x + (d > 0 ? 24.121 : 92.419),
      g.z + (d > 0 ? 19.417 : -16.272),
      3.818,
      1.274,
    );
    g.lamp(0, d * 5.923, 12.461, 0xffb875, 0.876);
    g.lamp(d * 6.911, 0, 10.657, 0xffd686, 0.584);
  }
  c.promenade(g.x - 14.141, g.z - 24.421, g.x + 89.612, g.z - 24.421, 3.724, 1.275);
  c.promenade(g.x + 22.416, g.z - 24.421, g.x + 22.416, g.z + 48.218, 4.171, 1.274);
}

function gaslight(k: Kit, x: number, h: number) {
  k.post(x, 0.057, 0, 0.258, 0.491, ink, Fx.lacquer, 10, 0.162);
  k.post(x, 0.497, 0, 0.111, h - 0.533, teal, Fx.lacquer, 8, 0.065);
  k.post(x, h - 0.466, 0, 0.095, 0.261, brass, Fx.chrome, 12, 0.161);
  for (const d of [-1, 1]) {
    const u = 0.526 * d + x;
    k.rod([x, h - 0.584, 0], [u, h - 0.133, 0], 0.043, ink, Fx.paint, 6);
    k.post(u, h - 0.173, 0, 0.136, 0.17, brass, Fx.chrome, 10, 0.247);
    k.oval(u, h + 0.167, 0, 0.547, 0.621, 0.543, cream, Fx.lamp, 11, 9);
    k.post(u, h + 0.389, 0, 0.179, 0.19, brass, Fx.chrome, 10, 0.039);
    k.ring(x + d * 0.234, h - 0.16, 0, 0.146, 0.029, brass, Fx.chrome, 12);
  }
  k.box(x, h - 0.117, 0, 1.131, 0.064, 0.121, teal);
  k.oval(x, h + 0.219, 0, 0.316, 0.637, 0.313, lemon, Fx.lamp, 12, 7);
}

function wait(k: Kit, x: number) {
  k.local(x, 0, 0, 0, () => {
    k.box(0, 0.436, 0, 2.817, 0.138, 1.512, ink);
    for (let j = -1; j <= 1; j++) {
      k.box(j * 1.14, 0.339, 0, 0.124, 0.597, 1.186, ink);
      k.box(j * 1.14, 0.14, 0, 0.213, 0.231, 1.31, teal);
    }
    for (const d of [-1, 1]) {
      k.box(0, 0.469, 0.741 * d, 2.838, 0.059, 0.061, brass, Fx.chrome);
      for (let j = 0; j < 5; j++) {
        k.box(0, 0.536, d * (0.192 + 0.141 * j), 2.812, 0.079, 0.134, j % 2 ? wood : walnut, Fx.woodgrain);
        k.box(
          0,
          0.719 + j * 0.143,
          d * (0.135 - 0.013 * j),
          2.826,
          0.131,
          0.118,
          j % 2 ? wood : walnut,
          Fx.woodgrain,
          -0.086 * d,
        );
      }
    }
    k.box(0, 1.389, 0, 2.851, 0.128, 0.321, brass, Fx.chrome);
    for (let j = 0; j < 3; j++) {
      const u = (j - 1) * 1.13;
      k.box(u, 0.757, 0, 0.079, 1.386, 0.217, teal, Fx.lacquer);
      for (const d of [-1, 1]) k.rod([u, 0.328, 0.572 * d], [u, 0.499, 0.173 * d], 0.046, brass, Fx.chrome, 6);
    }
  });
}

function waitingIsland(g: Grounds, x: number, z: number, seed: number) {
  const random = dice(seed);
  g.draw((k) =>
    k.local(x, 0, z, 0, () => {
      k.flat(0, 0.033, 0, 9.26, 4.671, brass, Fx.chrome);
      k.flat(0, 0.041, 0, 9.138, 4.549, teal, Fx.marble);
      k.flat(0, 0.046, 0, 8.684, 4.126, 0xd5b686, Fx.tile);
      for (const i of [-1, 1]) {
        gaslight(k, 3.712 * i, 3.637);
        wait(k, i * 1.459);
      }
    }),
  );
  g.solid(x, z, 8.013, 1.566, 1.342);
  g.lamp(x, z, 10.14, 0xffdfa4, 0.692);
  const crowd = Array.from({ length: 12 }, (_, j) => ({
    pos: ((j % 6) - 2.5) * 0.955,
    dir: j < 6 ? 1 : -1,
    seed: Math.floor(random() * 315241),
    seated: random() > 0.58,
    bag: random() > 0.413,
    angle: (random() - 0.5) * 0.674,
  }));
  for (const p of crowd) if (p.seated && p.bag) g.solid(x + p.pos + 0.268, z + p.dir * 1.417, 0.653, 0.587, 0.94);
  g.detail(x, z, 95, (k) => {
    for (const p of crowd)
      if (p.seated) {
        const yaw = p.dir === 1 ? PI : 0;
        k.local(p.pos, -0.221, p.dir * 0.41, yaw, () => person(k, p.seed, "seated"));
        if (p.bag) suitcase(k, p.pos + 0.268, p.dir * 1.417, bags[p.seed % 8], p.angle + yaw);
      }
    for (let i = -3; i <= 3; i++) {
      const x = i * 0.961;
      k.box(x, 0.841, 0, 0.081, 0.626, 1.169, ink, Fx.panel);
      k.box(x, 0.881, 0, 0.137, 0.089, 1.317, teal, Fx.lacquer);
      k.box(x, 0.932, 0, 0.118, 0.033, 1.136, brass, Fx.chrome);
    }
  });
}
export function compassHall(g: Grounds) {
  paths(g);
  for (const d of [-1, 1]) {
    const x = 59 + d * 16.948;
    waitingIsland(g, x, -11.647, 32732 + 531 * d);
    g.planter(x + 9.01 * d, -11.647, 5.621, 1.667, ocean, true);
    g.post(x + 5.346 * d, -11.681, ink, cream, 4.953);
    g.guest(x - 2.677 * d, -7.921, -d * 1.435);
    g.guest(x - 3.75 * d, -7.637, d * 1.373);
    g.guest(59 + d * 2.436, -10.517, d * 0.651);
    g.guest(59 - d * 2.354, -13.721, -d * 2.116);
    g.lamp(x, -4.647, 14.911, 0xffde9a, 0.657);
  }
  g.draw((k) => {
    k.flat(55.195, 0.026, -16.272, 76.831, 4.532, 0xebc99d, Fx.tile);
    k.flat(39.652, 0.022, -24.42, 106.747, 4.536, 0xf3d4ab, Fx.tile);
    for (const d of [-1, 1]) {
      k.flat(55.195, 0.038, -16.272 + d * 1.897, 76.83, 0.234, ocean, Fx.marble);
      k.flat(39.652, 0.041, -24.42 + d * 1.822, 106.713, 0.176, teal, Fx.marble);
    }
  });
  for (const d of [-1, 1]) {
    for (const e of [-1, 1]) {
      waitingIsland(g, d * 15.671, e * 9.146, 135838 + d * 8634 + e * 6717);
      const x = d * 18.936,
        z = e * 12.623;
      g.solid(x, z, 1.212, 1.187, 1.94);
      g.detail(x, z, 153, (k) => pot(k, 0, 0.024, 0, 2.397, 38551 + 7115 * e + 43 * d, true));
    }
    const x = d * 4.772,
      z = d * 9.386;
    g.guest(x, z, d > 0 ? 0.412 : -2.64, 0.055, "camera");
    g.guest(x - d * 1.372, z + d * 0.641, d > 0 ? 0.278 : -2.73, 0.034, "admire");
    g.guest(-d * 3.233, d * 13.072, d > 0 ? -0.264 : 2.861, 0.046, "admire");
    g.guest(d * 11.379, d * 5.617, 1.611 * d, 0.043);
    g.guest(d * 10.611, d * 5.042, -1.994 * d, 0.04);
  }
}
