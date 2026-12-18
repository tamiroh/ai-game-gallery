import { person } from "./citizens";
import { crate } from "./farm-shop";
import { Fx, type Kit } from "./kit";
import { fruitCart } from "./lemon-hill";
import { table } from "./quayside";
import { raisedLetters } from "./raised-letters";
import { cream, wood } from "./scenery";
import type { Shack } from "./surf-shops";
import { register } from "./workshop-floor";

const amber = 0xff8814,
  mint = 0x129182,
  green = 0x285d4b,
  navy = 0x233b4b,
  gold = 0xffb429;
const flavors = [0xf43859, 0xffc630, 0xfb6921, 0xb0dc44, 0xef719d];

export function soda(k: Kit, x: number, y: number, z: number, id: number) {
  const drink = flavors[id];
  k.post(x, y, z, 0.083, 0.284, drink, Fx.lacquer, 12, 0.131);
  k.post(x, y + 0.102, z, 0.106, 0.074, cream, Fx.paint, 12, 0.117);
  k.post(x, y + 0.272, z, 0.138, 0.033, cream, Fx.lacquer, 12);
  k.oval(x, y + 0.31, z, 0.217, 0.122, 0.216, 0xffedbd, Fx.porcelain, 10, 4);
  const tip = x + 0.043 * (id % 2 ? -1 : 1);
  k.rod([x, y + 0.344, z], [tip, y + 0.509, z], 0.012, drink);
  k.rod([tip, y + 0.509, z], [tip + 0.053, y + 0.546, z], 0.012, drink);
  k.rod([x - 0.094, y + 0.337, z + 0.03], [x - 0.094, y + 0.337, z + 0.081], 0.083, amber, Fx.paint, 10);
  k.rod([x - 0.094, y + 0.337, z + 0.08], [x - 0.094, y + 0.337, z + 0.087], 0.07, gold, Fx.paint, 10);
}
function mixer(k: Kit, x: number, drink: number) {
  k.post(x, 1.134, -3.38, 0.238, 0.293, green, Fx.lacquer, 12, 0.18);
  k.post(x, 1.403, -3.38, 0.202, 0.058, navy, Fx.chrome, 12);
  k.post(x, 1.452, -3.38, 0.163, 0.473, 0x95b59b, Fx.glass, 9, 0.214);
  k.post(x, 1.465, -3.38, 0.177, 0.292, drink, Fx.lacquer, 9, 0.202);
  k.post(x, 1.894, -3.38, 0.239, 0.057, navy, Fx.chrome, 10);
  k.post(x, 1.928, -3.38, 0.127, 0.089, cream, Fx.chrome, 10);
  k.box(x + 0.241, 1.691, -3.38, 0.149, 0.262, 0.091, cream);
  for (const side of [-1, 1])
    k.oval(x + 0.067 * side, 1.247, -3.182, 0.069, 0.079, 0.048, side > 0 ? 0xff4734 : cream, Fx.lamp, 7, 3);
}
function menu(k: Kit) {
  k.box(0, 2.366, -6.674, 7.417, 1.626, 0.141, wood, Fx.deck);
  k.box(0, 2.366, -6.571, 7.313, 1.508, 0.082, green);
  for (let i = -2; i <= 2; i++) {
    const x = i * 1.427;
    const c = flavors[i + 2];
    raisedLetters(k, ["BERRY", "LEMON", "MANGO", "MELON", "PEACH"][i + 2], x, 1.987, -6.482, 0.16, cream, 1.242);
    k.rod([x, 2.581, -6.508], [x, 2.581, -6.417], 0.339, cream, Fx.paint, 16);
    k.rod([x, 2.581, -6.419], [x, 2.581, -6.397], 0.296, c, Fx.paint, 16);
    k.oval(x + 0.047, 2.861, -6.364, 0.248, 0.091, 0.076, green, Fx.leaf, 7, 4, 0, 0, 0.412);
    k.oval(x - 0.176, 2.62, -6.349, 0.047, 0.122, 0.034, cream, Fx.lamp, 6, 3, 0, 0, -0.221);
    k.box(x, 1.781, -6.492, 0.742, 0.026, 0.031, gold);
  }
}
export function juiceCounter(s: Shack) {
  s.solid(0, -6.187, 7.943, 1.136, 1.642);
  s.solid(0, -3.389, 5.877, 1.241, 1.647);
  s.draw((k) => {
    k.box(0, 0.594, -6.192, 7.971, 1.12, 1.186, green, Fx.panel);
    k.box(0, 1.159, -6.184, 7.969, 0.112, 1.211, cream, Fx.tile);
    k.box(0, 0.553, -3.377, 5.764, 1.047, 1.174, mint, Fx.siding);
    k.box(0, 1.066, -3.377, 5.914, 0.139, 1.288, wood, Fx.deck);
    k.box(0, 0.946, -2.761, 5.753, 0.077, 0.116, gold, Fx.lamp);
    k.box(0, 0.161, -2.791, 5.771, 0.166, 0.109, green);
  });
  s.detail(62, (k) => {
    for (let i = -2; i <= 2; i++) k.local(i * 1.479, 1.221, -6.174, 0, () => crate(k, [0, 2, 1, 3, 4][i + 2]));
    menu(k);
    mixer(k, -2.411, amber);
    mixer(k, -1.799, 0xee447d);
    k.post(0.02, 1.141, -3.299, 0.551, 0.044, cream, Fx.porcelain, 16);
    for (let i = 0; i < 3; i++) soda(k, -0.277 + 0.31 * i, 1.188, -3.292 + 0.073 * (i % 2), i * 2);
    for (let i = 0; i < 13; i++) k.post(1.24, 1.146 + 0.037 * i, -3.37, 0.086, 0.234, cream, Fx.porcelain, 8, 0.128);
    register(k, 2.269, 1.14, -3.26);
    raisedLetters(k, "SUN SIP", 0, 0.532, -2.706, 0.336, cream, 1.178);
    for (const side of [-1, 1])
      k.local(side * 1.146, 0.053, -4.717, Math.PI + side * 0.138, () => person(k, 904 + side, "serve"));
  });
  for (const side of [-1, 1]) {
    s.solid(side * 1.146, -4.717, 0.61, 0.641, 1.734);
    s.solid(side * 1.833, -1.883, 0.57, 0.54, 1.777);
    s.detail(71, (k) => k.local(side * 1.833, 0.053, -1.883, -side * 0.127, () => person(k, 419 + side, "stand")));
  }
  fruitCart(s.g, 8.331, 0, Math.PI / 2, 8);
  table(s.g, -11.523, -3.657, 0xee6635, 0);
  table(s.g, -11.723, 3.171, 0xe7b637, 0.122, false);
}
