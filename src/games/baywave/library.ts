import * as T from "three";
import { pot } from "./architecture";
import { Grounds } from "./grounds";
import { Fx, Kit, type V } from "./kit";
import { books } from "./makers";
import { TAU } from "./map";
import { raisedLetters } from "./raised-letters";
import { type Scenery } from "./scenery";

const paper = 0xffeed3,
  jade = 0x155c5d,
  copper = 0x328b78,
  metal = 0x293850,
  brass = 0xe1a047,
  gold = 0xffc75e;
const wood = 0x843f28,
  oak = 0xc47b45,
  ink = 0x473245,
  brick = 0xbb543e;
const { PI, cos, sin } = Math;

function stacks(k: Kit, seed: number) {
  for (let j = 0; j < 6; j++) {
    const y = 0.191 + j * 0.518;
    k.box(0, y, 0, 4.21, 0.093, 0.572, wood, Fx.woodgrain);
    k.box(0, y, 0.278, 4.206, 0.031, 0.037, brass, Fx.chrome);
    books(k, 0, y + 0.048, 0.062, 31, seed + j);
  }
  k.box(0, 3.304, -0.052, 4.287, 0.343, 0.754, wood, Fx.woodgrain);
  k.box(0, 3.101, 0.277, 4.113, 0.053, 0.12, gold, Fx.lamp);
  k.box(0, 3.312, 0.355, 1.151, 0.229, 0.051, brass, Fx.chrome);
  for (let j = 0; j < (seed % 4) + 1; j++) k.front((j - (seed % 4) * 0.5) * 0.097, 3.309, 0.391, 0.036, 0.141, ink);
  for (const d of [-1, 1]) k.box(d * 2.081, 1.602, 0.027, 0.109, 3.22, 0.586, wood, Fx.woodgrain);
}

function desk(k: Kit, d: number) {
  for (const x of [-2.889, 2.889]) {
    k.box(x, 0.411, 0, 0.147, 0.827, 1.483, wood, Fx.woodgrain);
    k.box(x, 0.122, 0, 0.247, 0.182, 1.688, ink);
  }
  k.box(0, 0.477, 0, 5.891, 0.313, 0.136, wood, Fx.woodgrain);
  k.box(0, 0.886, 0, 6.364, 0.136, 1.793, oak, Fx.woodgrain);
  k.box(0, 0.805, 0, 6.41, 0.051, 1.853, brass, Fx.chrome);
  for (const u of [-2, 0, 2]) {
    k.post(u, 0.947, 0, 0.193, 0.066, brass, Fx.chrome, 10, 0.127);
    k.post(u, 1.013, 0, 0.027, 0.526, brass, Fx.chrome);
    k.box(u, 1.539, 0, 0.734, 0.16, 0.386, jade, Fx.lacquer);
    k.box(u, 1.44, 0, 0.666, 0.065, 0.361, 0xffda84, Fx.lamp);
    k.box(u, 1.642, 0, 0.482, 0.059, 0.256, jade);
    for (const sign of [-1, 1]) {
      const c = sign === d ? jade : ink;
      k.box(u, 0.482, sign * 1.258, 0.667, 0.123, 0.621, c);
      k.box(u, 0.821, sign * 1.527, 0.703, 0.682, 0.099, wood, Fx.woodgrain, -0.107 * sign);
      for (const a of [-1, 1])
        for (const b of [-1, 1]) k.box(u + 0.271 * a, 0.218, sign * (1.256 + b * 0.226), 0.065, 0.443, 0.067, metal);
      if (u * sign === 2) {
        for (let i = 0; i < 3; i++)
          k.box(
            u,
            0.981 + i * 0.078,
            sign * 0.584,
            0.397,
            0.074,
            0.267,
            [jade, brick, brass][i],
            Fx.panel,
            0,
            0.114 * i * sign,
          );
      } else {
        for (const a of [-1, 1]) {
          const p = u + 0.154 * a;
          k.box(p, 0.988, sign * 0.51, 0.312, 0.051, 0.412, c, Fx.paint, 0, 0, 0.064 * a);
          k.box(p, 1.021, sign * 0.51, 0.296, 0.036, 0.391, paper, Fx.paint, 0, 0, 0.064 * a);
          for (let j = -3; j <= 3; j++)
            k.flat(p, 1.052, sign * (0.512 + j * 0.04), j === 3 ? 0.113 : 0.223, 0.011, ink);
        }
      }
    }
  }
}

function reading(g: Grounds) {
  for (const d of [-1, 1])
    for (const row of [-1, 1]) {
      const turn = row > 0 ? PI : 0;
      const z = row * 12.622;
      g.structure(d * 15.083, z, 17.151, 1.308, 8.26);
      for (let j = 0; j < 4; j++) {
        const x = d * (8.781 + 4.224 * j);
        g.detail(x, row * 12.206, 61, (k) => stacks(k, j * 73 + d * 109 + row * 177 + 426), turn);
      }
      const deskX = d * 12.079,
        deskZ = row * 6.417;
      g.solid(deskX, deskZ, 6.663, 3.206, 1.471);
      g.detail(deskX, deskZ, 79, (k) => desk(k, row));
      g.sitter(deskX + 2 * d, deskZ + row * 1.256, turn, 0.552);
      if (d > 0) g.sitter(deskX - 2 * d, deskZ - row * 1.231, turn + PI, 0.553);
      g.lamp(deskX, deskZ, 8.673, 0xffcd8f, 0.754);
      g.lamp(d * 19.647, row * 10.793, 8.721, 0xffb876, 0.618);
      g.detail(d * 21.536, row * 5.395, 77, (k) => pot(k, 0, 0, 0, 2.468, 4327 + row * 384 + d * 127));
      g.solid(d * 21.536, row * 5.395, 1.112, 1.126, 1.511);
      g.seat(d * 20.411, row * 8.884, -d * PI * 0.5);
      g.sitter(d * 20.411, row * 8.884, -d * PI * 0.5, 0.55);
      if (d === row) g.guest(18.614 * d, 10.93 * row, turn + PI + 0.167);
    }
}

function stacksWing(k: Kit, d: number) {
  const x = 15.098 * d;
  for (const a of [0, PI])
    k.local(0, 0, 0, a, () => {
      k.box(x, 3.781, 12.951, 17.735, 7.731, 0.791, brick, Fx.brick);
      k.box(x, 0.509, 13.33, 17.684, 1.037, 0.621, 0x905243, Fx.stone);
      k.box(x, 4.136, 12.57, 17.452, 0.371, 0.443, wood, Fx.woodgrain);
      k.front(x, 3.793, 13.352, 16.847, 5.339, brick, Fx.window + 4, 4, 1);
      k.local(x, 5.341, 12.543, PI, () => k.front(0, 0, 0, 16.732, 2.238, 0x588b91, Fx.artGlass));
      for (let j = -2; j <= 2; j++) {
        const u = x + 4.213 * j;
        k.box(u, 3.971, 13.268, 0.512, 7.768, 0.671, paper, Fx.limestone);
        k.box(u, 5.402, 12.561, 0.146, 2.614, 0.187, brass);
        k.box(u, 6.51, 13.365, 0.754, 0.513, 0.677, brass);
      }
      k.box(x, 6.865, 13.129, 18.04, 0.458, 1.388, paper, Fx.limestone);
      k.box(x, 1.134, 13.339, 17.721, 0.179, 0.743, paper);
      k.box(x, 7.606, 13.327, 18.338, 0.648, 1.714, jade, Fx.panel);
      k.box(x, 7.616, 14.207, 18.347, 0.119, 0.123, gold, Fx.chrome);
      k.box(x, 9.254, 6.933, 18.193, 0.371, 14.799, copper, Fx.roof, 0.217);
      k.box(x, 9.016, 6.933, 18.086, 0.117, 14.268, oak, Fx.woodgrain, 0.217);
      for (let j = -4; j <= 4; j++) {
        k.box(x + j * 2.133, 9.512, 6.973, 0.102, 0.209, 14.734, jade, Fx.chrome, 0.217);
        if (j % 2 === 0) k.box(x + j * 2.133, 8.752, 6.91, 0.233, 0.461, 14.184, wood, Fx.woodgrain, 0.217);
      }
      if (a !== 0) return;
      k.box(x, 7.24, 0, 17.911, 0.843, 1.091, jade, Fx.panel);
      for (const u of [7.221, 15.11, 23.224]) {
        k.box(d * u, 7.544, 0, 0.441, 0.472, 26.154, wood, Fx.woodgrain);
        k.rod([u * d, 7.591, 0], [u * d, 10.746, 0], 0.149, jade);
        k.post(d * u, 5.593, 0, 0.029, 1.427, brass, Fx.chrome);
        k.oval(d * u, 5.52, 0, 0.691, 0.61, 0.69, 0xffcd7a, Fx.lamp, 9, 5);
      }
    });
  k.box(x, 10.858, 0, 18.196, 0.383, 0.601, jade, Fx.panel);
  if (d < 0) return;
  for (const side of [-1, 1])
    k.local(0, 0, 0, (side * PI) / 2, () => {
      const z = 23.656;
      for (const sign of [-1, 1]) {
        const u = 8.756 * sign;
        k.box(u, 3.583, z, 8.177, 7.521, 0.913, brick, Fx.brick);
        k.front(u, 3.571, z + 0.484, 6.997, 4.583, paper, Fx.window + 4, 2, 1);
        k.local(u, 3.571, z - 0.492, PI, () => k.front(0, 0, 0, 6.997, 4.583, 0x568897, Fx.artGlass));
        for (let i = -1; i <= 1; i++) k.box(u + 3.599 * i, 3.787, z, 0.337, 6.735, 1.311, paper, Fx.limestone);
        k.box(u, 7.246, z, 8.663, 0.713, 1.772, jade);
        k.box(u, 6.862, z, 8.572, 0.173, 1.451, brass, Fx.chrome);
        k.box(sign * 4.271, 3.69, z, 0.619, 7.431, 1.256, jade);
        k.box(sign * 4.271, 0.742, z, 0.842, 1.422, 1.451, brick, Fx.brick);
        k.tri([0, 7.481, z], [13.881 * sign, 7.481, z], [0, 10.722, z], brick, Fx.brick);
        k.tri([0, 7.481, z], [0, 10.722, z], [13.881 * sign, 7.481, z], brick, Fx.brick);
      }
      k.box(0, 7.286, z, 8.972, 1.176, 1.572, jade);
      k.box(0, 6.669, z, 9.416, 0.168, 1.733, brass, Fx.chrome);
      k.box(0, 7.204, z + 0.815, 7.92, 0.154, 0.112, 0xffd383, Fx.lamp);
      k.rod([0, 8.862, z], [0, 8.862, z + 0.366], 1.047, paper, Fx.limestone, 18);
      k.rod([0, 8.862, z + 0.345], [0, 8.862, z + 0.463], 0.891, 0x268288, Fx.artGlass, 18);
      for (let j = 0; j < 6; j++) k.box(0, 8.862, z + 0.482, 0.067, 1.763, 0.07, brass, Fx.chrome, 0, 0, (j * PI) / 6);
    });
}

function barrel(k: Kit) {
  const at = (i: number, z: number, pad = 0): V => [
    (7.462 + pad) * cos((PI * i) / 28),
    8.631 + (6.636 + pad) * sin((PI * i) / 28),
    z,
  ];
  for (let j = 0; j < 28; j++) {
    const tint = j % 7 < 2 ? copper : jade;
    k.quad(at(j, 14.231), at(j, -14.231), at(j + 1, -14.231), at(j + 1, 14.231), tint, Fx.roof);
    k.quad(
      at(j, 14.229, -0.137),
      at(j + 1, 14.229, -0.137),
      at(j + 1, -14.229, -0.137),
      at(j, -14.229, -0.137),
      j % 7 < 3 ? oak : wood,
      Fx.woodgrain,
    );
    for (const z of [-14.143, -9.3, -4.62, 0, 4.62, 9.3, 14.143]) {
      const a = at(j, z, -0.076),
        b = at(j + 1, z, -0.076);
      k.rod(a, b, 0.203, z === 0 ? brass : jade, Fx.panel, 6, 0.203, false);
      if (Math.abs(z) > 14) k.rod(at(j, z, 0.166), at(j + 1, z, 0.166), 0.113, brass, Fx.chrome, 6, 0.113, false);
    }
  }
  for (const d of [-1, 1]) {
    k.box(d * 7.371, 8.12, 0, 0.511, 1.296, 28.382, jade);
    k.box(d * 7.021, 8.688, 0, 0.381, 0.239, 28.397, brass);
    k.local(0, 0, 0, d > 0 ? 0 : PI, () => {
      for (let j = 0; j < 28; j++) {
        const p: V = [0, 8.63, 13.433];
        k.tri(p, at(j, 13.433), at(j + 1, 13.433), j % 2 ? 0x2d869e : 0x219b9a, Fx.artGlass);
        k.tri(p, at(j + 1, 13.433), at(j, 13.433), 0x479897, Fx.artGlass);
        if (j % 2 === 0) for (const z of [13.534, 13.286]) k.rod([0, 8.651, z], at(j, z), 0.103, brass, Fx.chrome, 6);
      }
      k.box(0, 7.789, 13.961, 15.227, 2.278, 1.331, jade, Fx.panel);
      for (const y of [6.581, 8.941]) {
        k.box(0, y, 13.913, 15.468, 0.176, 1.671, brass, Fx.chrome);
        k.box(0, y - 0.107, 14.686, 14.949, 0.073, 0.077, 0xffd77e, Fx.lamp);
      }
      k.rod([0, 9.563, 13.521], [0, 9.563, 13.738], 2.569, jade, Fx.panel, 27);
      for (const side of [-1, 1]) {
        k.box(side * 0.912, 10.131, 13.886, 1.758, 1.741, 0.207, brass, Fx.chrome, 0, 0, side * 0.242);
        k.box(side * 0.741, 10.233, 13.986, 1.408, 1.512, 0.119, paper, Fx.paint, 0, 0, side * 0.242);
        const x = 5.81 * side;
        k.box(x, 3.427, 13, 1.039, 6.877, 1.238, brick, Fx.brick);
        k.box(x, 0.671, 13, 1.429, 1.459, 1.727, paper, Fx.limestone);
        k.box(x, 6.165, 13, 1.488, 0.629, 1.847, paper, Fx.limestone);
        k.box(x, 3.693, 13.643, 0.134, 4.893, 0.143, brass, Fx.chrome);
        k.box(x, 4.568, 13.932, 0.523, 1.229, 0.424, 0xffd784, Fx.lamp);
        k.box(x, 5.221, 13.93, 0.623, 0.129, 0.639, ink);
      }
    });
  }
}

function orrery(g: Grounds) {
  const group = new T.Group();
  group.position.set(g.x, 8.778, g.z);
  g.s.view.scene.add(group);
  const m = new Kit();
  m.post(0, 0, 0, 0.086, 6.693, brass, Fx.chrome, 10);
  m.post(0, -1.031, 0, 0.292, 2.093, metal, Fx.bronze, 12);
  m.oval(0, 0, 0, 2.407, 2.417, 2.407, gold, Fx.lamp, 22, 14);
  g.s.view.mesh(m, group);
  const worlds = [0xebb975, 0xe37641, 0x2078af, 0xc85436, 0xf7af7b, 0xe0b17a];
  const axes = worlds.map((color, j) => {
    const pivot = new T.Group();
    group.add(pivot);
    pivot.rotation.z = 0.118 * sin(1.43 * j + 0.1);
    pivot.rotation.x = 0.113 * cos(j * 1.194);
    const a = 1.846 + j * 0.741;
    const p = (i: number): V => [sin((TAU * i) / 48) * a, 0, cos((TAU * i) / 48) * a];
    for (let i = 0; i < 48; i++) m.rod(p(i), p(i + 1), 0.027, brass, Fx.chrome, 5, 0.028, false);
    m.rod([0, 0, 0], [a, 0, 0], 0.052, brass, Fx.chrome);
    const size = [0.324, 0.457, 0.583, 0.373, 1.102, 0.946][j];
    m.oval(a, 0, 0, size, size, size, color, Fx.lacquer, 15, 10);
    if (j === 5) {
      const q = (i: number): V => [
        a + 0.831 * sin((TAU * i) / 28),
        0.197 * cos((TAU * i) / 28),
        0.763 * cos((TAU * i) / 28),
      ];
      for (let i = 0; i < 28; i++) m.rod(q(i), q(i + 1), 0.093, gold, Fx.chrome, 6, 0.093, false);
    }
    if (j === 2) {
      m.oval(a + 0.199, 0.025, 0.028, 0.257, 0.415, 0.373, 0x8cb142, Fx.lacquer, 9, 6);
      m.oval(a - 0.222, -0.052, -0.027, 0.196, 0.353, 0.291, 0x9fbc55, Fx.lacquer, 9, 6);
      m.oval(a + 0.027, 0.083, 0.507, 0.14, 0.14, 0.139, paper);
    }
    g.s.view.mesh(m, pivot);
    return pivot;
  });
  return (t: number) => {
    const p = g.s.view.camera.position;
    group.visible = (p.x - g.x) ** 2 + (p.z - g.z) ** 2 < 131 ** 2;
    if (group.visible) axes.forEach((axis, j) => (axis.rotation.y = j * 3.849 + (t * 0.732) / (1 + j * 0.814)));
  };
}

export function library(s: Scenery) {
  const g = new Grounds(s, 565, -635);
  g.draw((k) => {
    k.flat(0, 0.048, 0, 48.414, 26.962, 0xb27046, Fx.deck);
    k.flat(0, 0.054, 0, 46.776, 6.122, 0x913b32, Fx.silk);
    k.flat(0, 0.061, 0, 7.951, 26.915, 0xa84337, Fx.silk);
    for (const d of [-1, 1]) {
      k.flat(0, 0.067, d * 2.88, 47.491, 0.116, gold);
      k.flat(d * 3.727, 0.073, 0, 0.142, 27.219, gold);
      stacksWing(k, d);
    }
    barrel(k);
    k.post(0, 0.079, 0, 4.682, 0.014, brass, Fx.marble, 48);
    k.post(0, 0.092, 0, 4.526, 0.009, jade, Fx.marble, 48);
    for (let j = 0; j < 24; j++)
      k.local(0, 0.105, 0, (j * TAU) / 24, () => {
        const tip = j % 3 ? 2.756 : 4.231;
        k.tri([0.417, 0, 0.915], [-0.417, 0, 0.915], [0, 0, tip], gold);
      });
    k.post(0, 0.106, 0, 1.171, 0.006, brass, Fx.chrome, 20);
  });
  for (const d of [-1, 1]) {
    g.detail(
      0,
      14.66 * d,
      161,
      (k) => raisedLetters(k, "LIBRARY", 0, 7.806, 0, 1.281, paper, 1.117, Fx.lamp),
      d > 0 ? 0 : PI,
    );
    for (const side of [-1, 1]) {
      g.solid(side * 5.81, 13 * d, 1.429, 1.728, 6.171);
      g.structure(d * 23.659, side * 8.626, 1.026, 9.346, 9.106);
      g.solid(d * 23.659, side * 4.271, 1.337, 0.766, 7.233);
      g.lamp(d * 5.719, side * 14.852, 10.293, 0xffbb75, 0.568);
    }
    g.lamp(17 * d, 0, 10.693, 0xffdf8a, 0.738);
  }
  g.lamp(0, 0, 15.672, 0xffdf83, 0.946);
  g.finish(588);
  reading(g);
  return orrery(g);
}
