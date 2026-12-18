import { Fx, type Kit } from "./kit";
import { TAU } from "./map";
import type { Grounds } from "./grounds";
import { raisedLetters } from "./raised-letters";
import { lantern, roof, strings } from "./jade";
import { bambooCluster } from "./bamboo";
import { person } from "./citizens";
import { basket, steamer } from "./dim-sum";
import type { Vapour } from "./steam";

const { PI, cos, sin } = Math;
const cherry = 0xba2d26,
  garnet = 0x941f2c,
  cedar = 0x742b26,
  tea = 0x216150,
  river = 0x173d52;
const dark = 0x392638,
  gold = 0xe7a73f,
  ivory = 0xffecbd,
  honey = 0xffb453,
  paper = 0xff4931;
const half = 4.513;

function gate(k: Kit) {
  for (const d of [-1, 1]) {
    const x = d * half;
    k.post(x, 0.031, 0, 0.563, 0.139, dark, Fx.marble, 8);
    k.post(x, 0.141, 0, 0.511, 0.656, river, Fx.marble, 8, 0.382);
    k.post(x, 0.793, 0, 0.348, 4.691, cherry, Fx.lacquer, 12, 0.286);
    for (const y of [0.716, 1.034, 3.881, 4.254, 4.592]) {
      k.post(x, y, 0, y < 2 ? 0.421 : 0.354, 0.113, gold, Fx.chrome, 12);
    }
    k.rod([x, 3.486, 0], [x - d * 1.324, 4.827, 0], 0.126, tea, Fx.woodgrain, 8);
    k.box(x, 4.688, 0, 1.466, 0.32, 0.917, cedar, Fx.woodgrain);
    k.box(x, 4.891, 0, 1.233, 0.157, 1.374, gold, Fx.chrome);
    k.box(x, 5.029, 0, 1.173, 0.413, 0.791, garnet, Fx.panel);
    for (const e of [-1, 1]) {
      k.post(x, 4.021, e * 0.62, 0.034, 0.891, dark, Fx.wire, 5);
      lantern(k, x, 3.538, e * 0.62, 0.493, paper);
    }
  }
  k.box(0, 5.181, 0, 10.121, 0.656, 0.671, tea, Fx.woodgrain);
  k.box(0, 4.773, 0, 11.431, 0.213, 0.836, cherry, Fx.lacquer);
  k.box(0, 5.491, 0, 10.297, 0.184, 0.828, garnet, Fx.woodgrain);
  k.local(0, 5.898, 0, 0, () => roof(k, 12.033, 2.743, 1.152, tea, 1.167));
  for (const a of [0, PI])
    k.local(0, 5.103, 0.41 * cos(a), a, () => {
      k.box(0, 0, 0, 6.437, 1.238, 0.172, cedar, Fx.woodgrain);
      k.box(0, 0, 0.087, 6.26, 1.121, 0.104, river, Fx.lacquer);
      for (const d of [-1, 1]) {
        k.box(d * 3.11, 0, 0.166, 0.058, 1.166, 0.057, gold, Fx.chrome);
        k.box(0, d * 0.561, 0.166, 6.257, 0.058, 0.057, gold, Fx.chrome);
        k.box(d * 2.719, 0, 0.171, 0.428, 0.428, 0.059, cherry, Fx.lacquer, 0, 0, PI * 0.25);
        k.oval(d * 2.719, 0, 0.232, 0.237, 0.234, 0.092, honey, Fx.lamp, 8, 5);
        k.oval(d * 3.814, 0, 0.021, 0.381, 0.366, 0.142, honey, Fx.lamp, 9, 6);
      }
      raisedLetters(k, "BAO COURT", 0, 0, 0.177, 0.577, ivory, 0.947, Fx.lamp);
    });
  k.box(0, 4.629, 0, 7.092, 0.069, 0.272, honey, Fx.lamp);
}

function paving(k: Kit) {
  for (const d of [-1, 1]) {
    const length = d < 0 ? 8.467 : 3.403;
    const x = d * (1.61 + length * 0.5);
    k.flat(x, 0.023, -21.763, length, 4.864, 0xae6f59, Fx.brick);
    k.flat(x, 0.03, -21.763, length, 4.431, 0xe8b678, Fx.tile);
    k.flat(x, 0.035, -21.763, length, 3.914, 0xc78767, Fx.cobble);
    for (let j = -4; j <= 4; j++) {
      const z = -21.76 + j * 2.32;
      k.flat(d * 2.171, 0.041, z, 0.872, 0.872, 0x2e5e5f, Fx.tile);
      k.local(d * 2.171, 0.047, z, PI / 4, () => {
        k.flat(0, 0, 0, 0.551, 0.551, 0xf2ce82, Fx.tile);
        k.flat(0, 0.007, 0, 0.336, 0.336, 0xa0382d, Fx.tile);
      });
    }
  }
}

function bambooPot(g: Grounds, x: number, z: number, h: number) {
  g.detail(x, z, 119, (k) => {
    k.post(0, 0, 0, 0.774, 0.246, dark, Fx.marble, 12);
    k.post(0, 0.181, 0, 0.612, 0.721, tea, Fx.porcelain, 12, 0.789);
    k.post(0, 0.846, 0, 0.83, 0.163, gold, Fx.chrome, 12);
    k.post(0, 0.921, 0, 0.817, 0.103, cherry, Fx.lacquer, 12);
    k.post(0, 0.999, 0, 0.74, 0.038, cedar, Fx.grass, 12);
    for (let j = 0; j < 12; j++) {
      const a = (j * PI) / 6;
      k.local(0.706 * sin(a), 0.553, 0.706 * cos(a), a, () => {
        k.box(0, 0, 0, 0.212, 0.212, 0.083, gold, Fx.lacquer, -0.176, 0, PI / 4);
      });
    }
    bambooCluster(k, 0, 0.998, 0, Math.round(x * 739 - z * 151), 0.468, h, 5);
  });
  g.solid(x, z, 1.419, 1.411, h + 0.841);
}

function cart(k: Kit) {
  k.box(0, 0.617, 0, 3.146, 0.654, 1.121, garnet, Fx.woodgrain);
  k.box(0, 0.902, 0, 3.259, 0.079, 1.251, gold, Fx.chrome);
  k.box(0, 0.979, 0, 3.304, 0.108, 1.249, cedar, Fx.woodgrain);
  k.box(0, 0.643, 0.573, 2.872, 0.433, 0.059, tea, Fx.lacquer);
  raisedLetters(k, "BUNS", 0, 0.645, 0.602, 0.32, ivory, 1.3, Fx.lamp);
  for (const d of [-1, 1]) {
    k.rod([-1.33, 0.414, d * 0.467], [1.33, 0.414, d * 0.467], 0.07, river, Fx.chrome);
    for (const f of [-1, 1]) {
      k.ring(0.956 * d, 0.427, 0.617 * f, 0.365, 0.048, dark, Fx.paint, 20);
      k.ring(0.956 * d, 0.427, 0.622 * f, 0.318, 0.021, gold, Fx.chrome, 16);
      for (let i = 0; i < 8; i++) {
        const a = (TAU * i) / 8;
        k.rod(
          [0.956 * d, 0.427, 0.619 * f],
          [0.956 * d + 0.34 * sin(a), 0.427 + 0.34 * cos(a), 0.619 * f],
          0.019,
          gold,
          Fx.chrome,
          6,
        );
      }
      k.oval(0.956 * d, 0.427, 0.627 * f, 0.142, 0.142, 0.186, gold, Fx.chrome, 9, 6);
    }
    k.post(d * 1.492, 0.989, 0, 0.064, 1.749, river, Fx.woodgrain, 8);
    k.box(0, 2.534, d * 0.532, 3.927, 0.063, 1.237, cherry, Fx.satin, d * 0.277);
    k.box(0, 2.289, d * 1.079, 3.962, 0.239, 0.051, cherry, Fx.satin);
    k.box(0, 2.207, d * 1.079, 3.972, 0.059, 0.073, gold, Fx.chrome);
    for (let i = -3; i <= 3; i++) k.box(i * 0.571, 2.351, d * 1.108, 0.081, 0.153, 0.081, gold, Fx.satin);
    k.post(d * 1.593, 2.122, 0.626, 0.023, 0.426, river, Fx.wire, 6);
    lantern(k, 1.593 * d, 1.963, 0.626, 0.217, honey);
  }
  k.box(0, 2.71, 0, 4.107, 0.082, 0.114, gold, Fx.chrome);
  k.box(0, 2.297, -0.781, 2.321, 0.056, 0.043, honey, Fx.lamp);
  for (let j = -2; j <= 2; j++) {
    const x = j * 0.572;
    k.local(x, 1.029, 0.271, 0, () => basket(k, 0.251, (2 + j) % 4));
    if (j === 0) continue;
    const count = j < 0 ? 2 : 3;
    for (let i = 0; i < count; i++) {
      k.local(x, 1.031 + 0.139 * i, -0.26, 0, () => steamer(k, 0.248, 0.133));
    }
  }
  k.local(0.134, 0.028, -0.918, PI - 0.071, () => person(k, 875144, "stand"));
}

export function baoLane(g: Grounds, steam: Vapour) {
  g.draw((k) => paving(k));
  for (const z of [-30.651, -12.911]) {
    g.draw((k) => k.local(0, 0, z, 0, () => gate(k)));
    for (const d of [-1, 1]) {
      g.solid(d * half, z, 0.978, 0.978, 5.707);
      g.lamp(d * half, z, 8.351, 0xff9451, 0.516);
    }
    g.lamp(0, z, 8.563, honey, 0.356);
  }
  for (const d of [-1, 1]) {
    const z = -21.726 + d * 5.777;
    g.draw((k) => k.local(-1.792, 0, z, 0, () => strings(k, 14.631, 4.314, 0.485, 10, d + 1)));
    g.lamp(-1.46, z, 7.453, 0xff7941, 0.407);
    bambooPot(g, -7.674, z, 3.311);
    bambooPot(g, 13.059, -21.68 + d * 8.781, 4.288);
    g.planter(-14.675, -21.671 + d * 8.216, 5.884, 1.393, river, true);
    g.seat(-14.734, -21.671 + d * 7.043, d < 0 ? 0 : PI);
  }
  g.sitter(-14.373, -28.714);
  g.guest(-8.612, -24.52, 1.889, 0.041, "admire");
  g.guest(-8.791, -18.974, 1.339);
  g.guest(-7.347, -19.678, 1.07, 0.044, "camera");
  g.guest(4.293, -25.131, -0.848);
  g.guest(5.1, -24.053, 2.474);
  g.tree(-20.253, -29.033, 6.451, 4);
  g.tree(-20.843, -13.627, 5.616, 3);
  const a = -19.428,
    b = -21.852;
  g.detail(a, b, 113, cart, -PI / 2);
  g.solid(a, b, 1.264, 3.316, 2.618);
  g.solid(a + 0.939, b + 0.134, 0.54, 0.61, 1.732);
  g.lamp(a - 0.581, b, 6.511, 0xffc871, 0.558);
  steam.add(g.x + a - 0.237, 1.384, g.z + b, 0.436, 11, 0.823, 0.477);
  g.guest(a - 1.436, b - 0.397, -1.616);
  g.guest(a - 1.547, b + 0.686, -1.282);
}
