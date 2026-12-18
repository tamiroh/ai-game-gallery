import { Grounds } from "./grounds";
import { Fx, type Kit } from "./kit";
import { cap, leatherBall, mitt, slugger } from "./baseball";
import { teamStore } from "./map";
import { cream, iron, type Scenery } from "./scenery";
import { raisedLetters } from "./raised-letters";
import { person } from "./citizens";

const navy = 0x233b5a,
  blue = 0x21669d,
  red = 0xd43f32,
  sea = 0x197a76,
  gold = 0xf3ba45,
  bone = 0xfff3dc;
const shades = [blue, red, sea, navy];
const mats = [0xdb8349, 0xbb5a2a, 0x613620];
const yaw = Math.PI * 0.5;
export function jersey(k: Kit, c: number, n: number, numbered: boolean) {
  const trim = c === bone ? navy : bone;
  k.box(0, 0, 0, 0.533, 0.687, 0.091, c);
  k.box(0, -0.288, 0.001, 0.535, 0.032, 0.101, trim);
  k.box(0, 0.284, -0.044, 0.713, 0.04, 0.056, iron, Fx.chrome);
  k.rod([0, 0.274, -0.041], [0, 0.462, -0.061], 0.016, iron, Fx.chrome, 7);
  for (const d of [-1, 1]) {
    k.box(0.333 * d, 0.147, 0, 0.173, 0.26, 0.088, c, Fx.paint, 0, 0, d * 0.561);
    k.box(0.385 * d, 0.067, 0, 0.177, 0.032, 0.091, trim, Fx.paint, 0, 0, d * 0.561);
    k.rod([0.113 * d, 0.339, 0.056], [0, 0.235, 0.056], 0.021, trim, Fx.paint, 7);
  }
  if (numbered) {
    const bits = [0b0110000, 0b1101101, 0b1111001, 0b0110011, 0b1011011, 0b1011111, 0b1110000, 0b1111111, 0b1111011][
      n % 9
    ];
    for (let i = 0; i < 7; i++) {
      if (((bits >> (6 - i)) & 1) === 0) continue;
      const x = i === 1 || i === 2 ? 0.064 : i === 4 || i === 5 ? -0.064 : 0;
      const y = i === 6 ? 0 : i === 0 ? 0.122 : i === 3 ? -0.122 : i === 1 || i === 5 ? 0.061 : -0.061;
      k.box(x, y - 0.029, 0.05, x ? 0.037 : 0.145, x ? 0.121 : 0.035, 0.021, trim);
    }
  } else {
    k.box(0, -0.027, 0.048, 0.017, 0.608, 0.021, trim);
    k.box(-0.121, 0.121, 0.056, 0.099, 0.077, 0.018, trim);
    k.box(-0.121, 0.121, 0.071, 0.027, 0.06, 0.014, c);
    for (let i = 0; i < 4; i++) k.oval(0, 0.176 - 0.124 * i, 0.057, 0.027, 0.027, 0.023, c, Fx.paint, 6, 4);
  }
}
function fixture(k: Kit, bay: number) {
  for (const d of [-1, 1]) {
    k.box(d * 1.741, 1.5, 0, 0.112, 3.01, 0.781, navy);
    k.box(0, 1.497 + d * 1.427, 0, 3.463, 0.14, 0.709, bone);
    k.box(0, 1.521 + d * 1.362, 0.331, 3.401, 0.051, 0.067, 0xffd596, Fx.lamp);
  }
  k.box(0, 1.499, -0.302, 3.461, 2.829, 0.089, 0xb87745, Fx.deck);
  k.front(0, 2.591, -0.246, 1.973, 0.502, bone, Fx.island + 14);
  for (const y of [0.421, 1.448, 2.289]) k.box(0, y, 0, 3.491, 0.075, 0.734, cream);
  for (let i = -1; i <= 1; i++) {
    const x = i * 1.021;
    k.local(x, 1.822, 0.056, 0, () => jersey(k, shades[(bay + i + 5) % 4], bay * 3 + i + 2, true));
    k.local(x, 0.924, 0.056, 0, () => jersey(k, i === 0 ? bone : shades[(bay + i + 4) % 4], 1, false));
  }
}
function island(k: Kit, bay: number) {
  k.box(0, 0.414, 0, 3.729, 0.717, 1.424, bay % 2 ? sea : blue, Fx.panel);
  k.box(0, 0.085, 0, 3.832, 0.081, 1.521, iron);
  k.box(0, 0.805, 0, 3.852, 0.096, 1.552, 0xc99461, Fx.deck);
  k.box(0, 1.091, 0, 3.717, 0.497, 0.416, bone);
  k.box(0, 1.373, 0, 3.871, 0.073, 0.724, bone);
  for (const d of [-1, 1])
    k.local(0, 0.411, d * 0.724, d === 1 ? 0 : Math.PI, () => k.front(0, 0, 0, 1.355, 0.503, bone, Fx.island + 14));
  for (let i = -2; i <= 2; i++) {
    const x = i * 0.706;
    const j = bay * 3 + i + 6;
    k.local(x, 1.499, -0.04, 0.247, () => cap(k, shades[j % 4]));
    for (const d of [-1, 1]) {
      k.local(x, 0.887, 0.457 * d, d === 1 ? 0 : Math.PI, () => {
        if (bay % 2 === 1) {
          k.local(0, 0.119, 0.017, -0.271, () => mitt(k, mats[j % 3]));
        } else {
          for (let n = 0; n < 3; n++)
            k.box(0.004 * n, n * 0.068, 0, 0.507, 0.068, 0.371, shades[(j + n) % 4], Fx.paint, 0, 0.027 * n);
          k.box(0.011, 0.173, 0.038, 0.274, 0.006, 0.039, cream);
          k.box(0.118, 0.173, -0.09, 0.087, 0.006, 0.061, gold);
        }
      });
    }
  }
}
function till(k: Kit) {
  k.box(0, 0.553, 0, 4.594, 1.046, 1.318, sea, Fx.panel);
  k.box(0, 1.114, 0, 4.754, 0.134, 1.477, 0xda9756, Fx.deck);
  for (const d of [-1, 1]) k.box(0, 0.529 + 0.349 * d, 0.664, 4.592, 0.043, 0.032, gold);
  k.front(0, 0.547, 0.668, 1.494, 0.633, bone, Fx.island + 14);
  k.box(0.149, 1.306, 0.096, 0.729, 0.233, 0.491, iron);
  k.box(0.149, 1.542, 0.041, 0.713, 0.301, 0.25, navy);
  k.front(0.142, 1.549, 0.171, 0.578, 0.186, 0x76ecec, Fx.spectrum);
  k.box(-0.441, 1.238, 0.439, 0.324, 0.121, 0.243, navy);
  for (const d of [-1, 1]) {
    k.local(d * 1.741, 1.289, 0.058, d * 0.514, () => cap(k, shades[d + 1]));
    k.box(1.136 * d, 1.212, 0, 0.368, 0.071, 0.274, cream);
    leatherBall(k, 1.136 * d, 1.351, 0, 0.118, true);
  }
  k.local(-0.804, 0.049, -1.345, Math.PI, () => person(k, 73837, "stand"));
}
function bats(k: Kit, n: number) {
  k.box(0, 0.492, 0, 2.511, 0.871, 0.981, red, Fx.panel);
  k.front(0, 0.454, 0.492, 1.37, 0.551, bone, Fx.island + 14);
  k.box(0, 0.924, 0, 2.639, 0.092, 1.066, cream);
  for (let j = -2; j <= 2; j++) {
    k.local(0.448 * j, 1.054, -0.182, 0, () =>
      k.pitch(0, -0.163, () => slugger(k, j % 2 ? 0xeeb572 : 0x873924, navy, n === 0 ? gold : bone)),
    );
    leatherBall(k, 0.448 * j, 1.084, 0.274, 0.106);
  }
  for (const d of [-1, 1]) k.box(1.171 * d, 1.29, -0.168, 0.067, 0.72, 0.083, iron);
  k.box(0, 1.517, -0.249, 2.502, 0.082, 0.151, blue);
}
export function teamShop(s: Scenery) {
  const g = new Grounds(s, teamStore.x, teamStore.z);
  const solid = (x: number, z: number, w: number, d: number, h: number) => g.solid(z, -x, d, w, h);
  g.draw((k) =>
    k.local(0, 0, 0, yaw, () => {
      k.flat(0, 0.046, 0, 22.409, 12.395, 0xe1c8a4, Fx.tile);
      k.flat(0, 0.056, 5.609, 22.452, 1.372, navy, Fx.cobble);
      k.box(0, 2.118, -6.083, 22.471, 4.23, 0.319, 0xb04c37, Fx.brick);
      solid(0, -6.083, 22.471, 0.319, 6.181);
      k.box(0, 4.241, 0, 22.718, 0.504, 12.694, navy, Fx.panel);
      k.box(0, 5.067, 0, 22.916, 1.355, 12.889, red, Fx.panel);
      k.box(0, 5.547, 0, 23.144, 0.137, 13.068, cream);
      k.box(0, 5.803, 0, 23.277, 0.128, 13.132, blue);
      k.box(0, 6.099, 0, 19.114, 0.626, 9.667, navy, Fx.panel);
      k.box(0, 6.425, 0, 18.892, 0.146, 9.379, 0xc5bdb1, Fx.roof);
      for (const d of [-1, 1]) {
        k.local(0, 0, 6.479 * d, d > 0 ? 0 : Math.PI, () => {
          k.box(0, 5.137, 0.062, 12.417, 2.068, 0.275, navy);
          k.box(0, 5.14, 0.197, 12.15, 1.877, 0.183, sea);
          k.box(0, 5.14, 0.28, 11.971, 1.726, 0.111, navy);
          for (const a of [-1, 1]) {
            k.box(a * 8.833, 5.017, 0.051, 4.912, 0.137, 0.076, bone);
            k.box(0, 5.142 + 0.893 * a, 0.339, 12.211, 0.083, 0.061, gold, Fx.lamp);
            k.box(a * 5.99, 5.142, 0.339, 0.076, 1.716, 0.061, gold, Fx.lamp);
          }
          raisedLetters(k, "BREAKERS", 0, 5.127, 0.39, 1.093, bone, 1.117, Fx.lamp);
        });
        k.local(11.143 * d, 0, 0, yaw * d, () => {
          for (const u of [-1, 1]) {
            k.box(u * 4.289, 2.014, 0, 3.694, 4.097, 0.198, 0xbc5634, Fx.brick);
            k.box(u * 4.289, 2.194, 0.139, 3.315, 2.763, 0.113, navy);
            k.front(u * 4.289, 2.284, 0.212, 3.143, 1.701, cream, Fx.island + (u > 0 ? 14 : 12));
            solid(11.143 * d, u * 4.289, 0.259, 3.694, 4.213);
          }
          k.box(0, 3.704, 0.251, 6.14, 0.384, 0.987, blue);
          k.box(0, 3.523, 0.731, 6.153, 0.081, 0.081, cream, Fx.lamp);
          raisedLetters(k, "TEAM STORE", 0, 4.946, 0.833, 0.682, cream, 0.985, Fx.lamp);
        });
        k.box(0, 3.902, 3.216 * d, 20.421, 0.107, 0.268, cream, Fx.lamp);
        k.box(5.179 * d, 3.887, 0, 0.249, 0.099, 10.971, cream, Fx.lamp);
      }
      for (const x of [-10.981, -6.643, 6.643, 10.981]) {
        k.box(x, 2.146, 6.021, 0.372, 4.309, 0.382, navy);
        k.box(x, 0.399, 6.021, 0.548, 0.787, 0.553, sea);
        solid(x, 6.021, 0.472, 0.472, 4.316);
      }
      for (let i = -14; i <= 14; i++) {
        const c = i % 2 ? cream : blue;
        k.box(i * 0.787, 3.773, 6.791, 0.787, 0.121, 1.742, c, Fx.paint, 0.212);
        k.box(i * 0.787, 3.447, 7.616, 0.787, 0.329, 0.093, c);
      }
      k.box(0, 3.549, 7.442, 22.744, 0.099, 0.108, cream, Fx.lamp);
      k.box(0, 0.517, -3.057, 4.593, 0.954, 1.313, sea, Fx.panel);
      k.box(0, 0.082, 2.6, 3.067, 0.051, 4.692, red, Fx.rubber);
      for (const d of [-1, 1]) k.flat(d * 1.391, 0.115, 2.609, 0.087, 4.658, cream);
      k.box(0, 3.378, -5.722, 6.714, 0.95, 0.153, navy);
      raisedLetters(k, "HIBIKI BASEBALL", 0, 3.371, -5.59, 0.406, cream, 0.939, Fx.lamp);
      for (const i of [-1, 1]) {
        k.box(6.334 * i, 3.227, -5.764, 4.121, 0.647, 0.138, navy);
        k.front(6.334 * i, 3.236, -5.684, 3.744, 0.529, cream, Fx.island + 14);
        k.local(i * 5.836, 0, -1.84, 0, () => k.box(0, 0.396, 0, 3.687, 0.659, 1.401, blue));
      }
    }),
  );
  solid(0, -3.057, 4.687, 1.427, 1.527);
  solid(-0.804, -4.402, 0.578, 0.553, 1.783);
  for (const d of [-1, 1]) {
    for (const [i, x] of [4.817, 8.392].entries()) {
      solid(d * x, -5.436, 3.549, 0.79, 3.082);
      g.detail(-5.436, -d * x, 67, (k) => fixture(k, i + d + 1), yaw);
    }
    solid(d * 5.836, -1.84, 3.859, 1.549, 1.688);
    g.detail(-1.84, -d * 5.836, 63, (k) => island(k, (1 + d) * 0.5), yaw);
    solid(8.834 * d, 4.143, 2.604, 1.043, 1.831);
    g.detail(4.143, -8.834 * d, 76, (k) => bats(k, (1 + d) * 0.5), yaw);
    g.lamp(0.352, -5.859 * d, 10.226, 0xffb968, 0.548);
    g.lamp(6.578, -8.192 * d, 9.562, 0xffdca5, 0.742);
  }
  g.detail(-3.057, 0, 74, till, yaw);
  g.detail(
    -5.773,
    0,
    87,
    (k) => {
      for (const i of [-2, -1, 1, 2])
        k.local(i * 1.165, 1.782, 0, 0, () => {
          k.box(0, 0, 0, 1.08, 1.48, 0.109, gold);
          k.box(0, 0, 0.059, 1.018, 1.416, 0.072, navy);
          k.local(0, 0.084, 0.169, 0, () => jersey(k, i < 0 ? bone : red, 4 + i, true));
          k.front(0, -0.499, 0.114, 0.793, 0.208, cream, Fx.island + 14);
        });
    },
    yaw,
  );
  g.guest(-3.587, -7.178, -1.747, 0.051);
  g.guest(-3.559, 6.353, -1.437, 0.053);
  g.lamp(-2.327, 0, 10.442, 0xffdd9c, 0.638);
  g.finish(564);
}
