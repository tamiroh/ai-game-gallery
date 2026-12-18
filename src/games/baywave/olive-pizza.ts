import { pot } from "./architecture";
import { hip } from "./breakers";
import { person } from "./citizens";
import { Grounds } from "./grounds";
import { Fx, type Kit, type V } from "./kit";
import { pizzeria } from "./map";
import { pizza, oven, carafe } from "./pizza";
import { pizzaiolo } from "./pizzaiolo";
import { raisedLetters } from "./raised-letters";
import { cream, iron, wood, type Scenery } from "./scenery";
import { badge } from "./signs";
import { Vapour } from "./steam";
import { trattoria } from "./trattoria";
import { stripes } from "./stucco";

const { PI, sin, cos } = Math;
const olive = 0x14724b,
  dark = 0x154433,
  tile = 0xcb442b,
  mint = 0x198559;
const butter = 0xf9c774,
  chalk = 0xffe1ae,
  wine = 0xa32226,
  brass = 0xd69935;
const light = 0xffd686;
const postX = 8.142,
  postZ = 4.061;

function vault(k: Kit, span: number) {
  const sample = (j: number, side: number, offset = 0): V => {
    const a = (PI * j) / 18;
    return [cos(a) * (span * 0.5 + offset), 2.694 + sin(a) * (1.317 + offset), side];
  };
  for (let j = 0; j < 18; j++) {
    for (const d of [-1, 1]) {
      const a = sample(j, 0.162 * d),
        b = sample(j + 1, 0.162 * d);
      const u: V = [a[0], 4.222, a[2]],
        v: V = [b[0], 4.222, b[2]];
      if (d > 0) k.quad(b, a, u, v, chalk, Fx.limewash);
      else k.quad(a, b, v, u, chalk, Fx.limewash);
      const l = sample(j, 0.179 * d, 0.093),
        r = sample(j + 1, 0.179 * d, 0.093);
      k.rod(l, r, 0.077, j === 8 || j === 9 ? butter : tile, Fx.stone, 6, 0.077, false);
    }
    k.quad(sample(j, -0.162), sample(j, 0.162), sample(j + 1, 0.162), sample(j + 1, -0.162), cream, Fx.cutStone);
  }
}

function loggia(g: Grounds) {
  g.draw((k) => {
    k.flat(0, 0.026, 0, 17.926, 9.814, 0xb55a38, Fx.cobble);
    k.flat(0, 0.041, 0, 16.195, 8.22, 0xe0aa6a, Fx.tile);
    for (let j = -1; j <= 1; j++) {
      const x = (postX * j * 2) / 3;
      for (const d of [-1, 1]) k.local(x, 0, d * postZ, 0, () => vault(k, (postX * 2) / 3));
    }
    for (const d of [-1, 1]) {
      k.local(d * postX, 0, 0, PI * 0.5, () => vault(k, postZ * 2));
      k.box(0, 4.514, postZ * d, 16.683, 0.841, 0.457, chalk, Fx.limewash);
      k.box(postX * d, 4.514, 0, 0.462, 0.841, 8.477, chalk, Fx.limewash);
      k.box(0, 4.18, postZ * d, 16.743, 0.161, 0.643, olive, Fx.panel);
      k.box(postX * d, 4.18, 0, 0.643, 0.161, 8.771, olive, Fx.panel);
      for (const i of [-3, -1, 1, 3]) {
        const x = (postX * i) / 3,
          z = d * postZ;
        k.post(x, 0.024, z, 0.227, 4.846, cream, Fx.limewash, 10, 0.187);
        k.post(x, 0.018, z, 0.324, 0.806, tile, Fx.azulejo, 10, 0.302);
        k.post(x, 0.679, z, 0.314, 0.152, olive, Fx.lacquer, 10);
        k.post(x, 2.471, z, 0.231, 0.286, butter, Fx.stone, 9, 0.363);
        k.post(x, 2.691, z, 0.377, 0.087, dark, Fx.lacquer);
        k.box(x, 3.756, z, 0.467, 2.137, 0.468, chalk, Fx.cutStone);
        k.box(x, 4.281, z, 0.616, 0.745, 0.552, olive, Fx.panel);
      }
      k.local(0, 0, 0, d > 0 ? 0 : PI, () => {
        k.box(0, 4.612, 4.628, 6.682, 0.513, 0.783, dark);
        k.box(0, 4.557, 4.965, 7.067, 1.228, 0.216, dark, Fx.panel);
        for (const a of [-1, 1]) {
          k.box(0, 4.557 + a * 0.538, 5.093, 7.141, 0.104, 0.132, brass, Fx.chrome);
          k.box(3.467 * a, 4.557, 5.116, 0.138, 1.048, 0.132, brass, Fx.chrome);
        }
        k.box(0, 4.106, 5.106, 6.543, 0.045, 0.064, light, Fx.lamp);
      });
      k.local(0, 0, 0, d * PI * 0.5, () => {
        k.box(0, 4.511, 8.444, 4.019, 1.18, 0.272, brass, Fx.chrome);
        badge(k, 0, 4.508, 8.584, 3.892, 1.061, "olive");
      });
    }
    k.box(0, 4.887, 0, 17.646, 0.273, 9.453, olive, Fx.panel);
    k.box(0, 4.727, 0, 16.023, 0.101, 7.853, 0xe89d4e, Fx.woodgrain);
    hip(k, 17.907, 9.644, 5.126, 1.672, tile);
  });
  for (const d of [-1, 1]) {
    for (const i of [-3, -1, 1, 3]) g.solid((postX * i) / 3, postZ * d, 0.593, 0.591, 4.877);
    g.lamp(5.328 * d, 3.694, 8.584, light, 0.427);
    g.lamp(5.322 * d, -3.899, 8.197, light, 0.379);
    g.lamp(8.532 * d, 0, 8.299, light, 0.47);
  }
  g.solid(0, 0, 16.784, 8.743, 1.433, 3.644);
  g.detail(0, 0, 135, (k) => {
    for (const d of [-1, 1]) {
      k.local(0, 0, 0, d > 0 ? 0 : PI, () => {
        raisedLetters(k, "OLIVE PIZZA", 0, 4.556, 5.152, 0.548, cream, 1.057, Fx.lamp);
        for (const i of [-1, 1]) {
          k.local(5.422 * i, 0, 0, 0, () => stripes(k, 4.973, 4.177, 4.28, d > 0 ? tile : olive, 1.534));
          k.local(5.423 * i, 0, 4.414, 0, () => {
            for (let j = 0; j < 3; j++)
              k.oval(
                (j - 1) * 0.442,
                4.503,
                0.032,
                0.371,
                0.201,
                0.224,
                j === 1 ? olive : mint,
                Fx.lacquer,
                8,
                5,
                0,
                0,
                j === 1 ? -0.21 : 0.391,
              );
          });
          k.rod([3.03 * i, 2.928, 4.251], [3.03 * i, 3.699, 5.727], 0.022, brass, Fx.chrome, 6);
        }
      });
    }
    for (let j = -5; j <= 5; j++) {
      const x = j * 1.46;
      k.box(x, 4.633, 0, 0.147, 0.227, 8.162, wood, Fx.deck);
      if (j % 2 === 0) {
        for (const side of [-1, 1]) k.box(x, 4.511, 2.389 * side, 0.092, 0.098, 2.293, light, Fx.lamp);
      }
    }
  });
}

function tomato(k: Kit, x: number, y: number, z: number, ripe = true) {
  k.oval(x, y, z, 0.163, 0.154, 0.173, ripe ? 0xf34521 : 0xe6b724, Fx.lacquer, 8, 5);
  k.oval(x, y + 0.086, z, 0.063, 0.047, 0.074, olive, Fx.leaf, 6, 3);
}
function dresser(k: Kit) {
  k.box(0, 0.483, 0, 3.715, 0.913, 0.678, olive, Fx.siding);
  k.box(0, 0.981, 0, 3.823, 0.146, 0.751, wood, Fx.deck);
  for (let i = 0; i < 2; i++) {
    const y = 1.66 + 0.544 * i;
    k.box(0, y, -0.12, 3.524, 0.072, 0.469, wood, Fx.woodgrain);
    for (let j = -5; j <= 5; j++) {
      const x = j * 0.282;
      const c = [tile, olive, wine, 0xb97336, mint][(j + 7 + i * 2) % 5];
      if ((j + i) % 2 === 0) carafe(k, x, y + 0.034, -0.042, c);
      else {
        k.post(x, y + 0.035, -0.038, 0.113, 0.214, cream, Fx.porcelain, 9);
        k.post(x, y + 0.091, -0.038, 0.114, 0.087, c, Fx.panel, 9);
        k.post(x, y + 0.241, -0.038, 0.125, 0.069, c, Fx.chrome, 9);
      }
    }
  }
  for (let j = -2; j <= 2; j++) {
    const x = j * 0.529;
    if (j === 0 || j === 2) {
      pot(k, x, 1.054, 0, 0.525, j + 63);
    } else {
      k.box(x, 1.124, 0, 0.511, 0.15, 0.484, 0xaf6534, Fx.wicker);
      for (let i = 0; i < 5; i++)
        tomato(k, x + 0.094 * cos(i * 1.561), i === 4 ? 1.363 : 1.232, 0.079 * sin(i * 1.561), j !== 1);
    }
  }
}
function counter(g: Grounds, steam: Vapour) {
  g.draw((k) => {
    k.box(0, 0.948, -2.534, 10.449, 1.887, 0.244, olive, Fx.azulejo);
    k.box(0, 2.284, -2.534, 10.449, 1.173, 0.263, cream, Fx.limewash);
    k.box(0, 2.861, -2.534, 10.603, 0.178, 0.483, dark, Fx.paint);
    k.box(0, 0.558, 0.831, 10.514, 1.041, 0.766, olive, Fx.azulejo);
    k.box(0, 1.05, 0.835, 10.747, 0.156, 0.922, 0xc78445, Fx.deck);
    k.box(0, 0.903, 1.26, 10.527, 0.09, 0.042, brass, Fx.chrome);
    for (const d of [-1, 1]) {
      k.box(5.068 * d, 0.526, -0.854, 0.402, 0.984, 3.349, olive, Fx.azulejo);
      k.box(5.065 * d, 1.047, -0.834, 0.53, 0.139, 3.466, wood, Fx.woodgrain);
      k.box(d * 4.924, 1.84, -2.537, 0.197, 3.614, 0.344, olive, Fx.panel);
      k.box(d * 4.924, 3.931, -2.537, 0.126, 1.292, 0.216, cream, Fx.limewash);
      k.local(d * 2.958, 0, -2.718, PI, () => {
        k.box(0, 1.529, 0, 2.691, 1.742, 0.239, olive, Fx.panel);
        k.front(0, 1.471, 0.126, 2.423, 1.409, 0x254333, Fx.shutter);
        k.box(0, 2.426, 0.056, 2.821, 0.153, 0.387, tile, Fx.brick);
        k.box(0, 0.747, 0.113, 2.836, 0.187, 0.397, cream, Fx.cutStone);
      });
    }
    k.box(0, 1.812, -2.763, 3.271, 1.481, 0.135, wood, Fx.deck);
    k.local(0, 0, -2.832, PI, () => badge(k, 0, 1.814, 0.039, 3.147, 1.353, "olive"));
  });
  g.solid(0, -0.76, 10.481, 4.173, 1.236);
  g.solid(0, -2.537, 10.48, 0.642, 2.902);
  oven(g, 0.085, -1.481, steam);
  g.detail(0, 0, 81, (k) => {
    for (const d of [-1, 1]) {
      k.local(d * 2.958, 0, -2.921, PI, () => {
        for (let j = -2; j <= 2; j++) {
          pot(k, j * 0.503, 0.845, -0.013, 0.825 + 0.14 * sin(j * 2.933), 12 + j + d, j % 2 === 0);
        }
        for (const a of [-1, 1]) k.post(1.21 * a, 0.838, -0.014, 0.071, 1.541, wood, Fx.woodgrain);
      });
      k.local(d * 3.19, 0, -1.959, 0, () => dresser(k));
      pot(k, d * 4.684, 1.131, 0.818, 1.141, 486 + d);
      k.rod([4.964 * d, 1.119, 0.636], [4.964 * d, 3.855, 0.636], 0.033, brass, Fx.chrome);
      k.rod([4.964 * d, 3.788, 0.632], [4.964 * d, 4.721, 0.632], 0.031, iron, Fx.paint);
      k.oval(d * 4.964, 2.781, 0.636, 0.419, 0.516, 0.417, light, Fx.lamp, 10, 5);
      k.post(d * 4.964, 2.913, 0.636, 0.239, 0.21, olive, Fx.lacquer, 10, 0.073);
      k.box(d * 4.214, 1.197, 0.758, 0.471, 0.146, 0.477, 0xc37930, Fx.wicker);
      for (let j = 0; j < 7; j++)
        tomato(
          k,
          d * 4.214 + 0.121 * cos(j * 1.239),
          j > 4 ? 1.439 : 1.324,
          0.758 + 0.111 * sin(j * 1.239),
          j % 3 !== 2,
        );
      for (let i = 0; i < 3; i++)
        carafe(k, 3.422 * d + i * 0.162, 1.132, 0.757, i === 0 ? tile : i === 1 ? olive : wine);
    }
    for (let i = 0; i < 4; i++) pizza(k, i * 0.757 - 0.944, 1.129, 0.924, i % 3);
    k.box(2.453, 1.168, 0.782, 1.218, 0.073, 0.671, wood, Fx.woodgrain);
    for (let i = 0; i < 6; i++)
      k.oval(2.133 + (i % 3) * 0.331, 1.285, 0.637 + 0.241 * (i % 2), 0.284, 0.161, 0.243, cream, Fx.paint, 9, 6);
    k.rod([-2.923, 1.203, 0.89], [-2.458, 1.204, 0.92], 0.074, wood, Fx.woodgrain);
    k.rod([-3.109, 1.203, 0.876], [-2.274, 1.204, 0.931], 0.024, cream, Fx.lacquer);
    k.local(2.237, 0.071, -0.375, PI - 0.079, () => person(k, 28225, "serve"));
    k.local(-3.531, 0.071, -0.948, 0.437, () => person(k, 19874, "serve"));
  });
  for (let i = 0; i < 4; i++) steam.add(g.x + i * 0.757 - 0.944, 1.243, g.z + 0.924, 0.213, 8);
  g.lamp(0, 0.457, 7.322, light, 0.296);
}

export function olivePizza(s: Scenery) {
  const { x, z } = pizzeria;
  const g = new Grounds(s, x, z);
  const steam = new Vapour();
  loggia(g);
  counter(g, steam);
  const toss = pizzaiolo(g, -1.895, -0.242);
  g.finish(546);
  steam.finish(s);
  trattoria(s);
  return toss;
}
