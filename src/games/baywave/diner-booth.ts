import { person } from "./citizens";
import { burger } from "./food-trucks";
import type { Grounds } from "./grounds";
import { type Kit, Fx } from "./kit";
import { diner } from "./soda-sites";
import { sodaTints, maraschino } from "./soft-serve";

const { PI, sin, cos } = Math;
const { pearl, mint, berry, soda, deep, melon, gold, cherry, steel, cranberry } = sodaTints;

export function malt(k: Kit, flavor = berry) {
  k.post(0, 0, 0, 0.116, 0.024, steel, Fx.chrome, 13, 0.091);
  k.post(0, 0.017, 0, 0.049, 0.122, mint, Fx.porcelain, 11, 0.039);
  k.post(0, 0.103, 0, 0.067, 0.294, flavor, Fx.porcelain, 13, 0.136);
  k.post(0, 0.346, 0, 0.13, 0.032, pearl, Fx.paint, 13, 0.139);
  k.post(0, 0.381, 0, 0.141, 0.037, steel, Fx.chrome, 13);
  for (let i = 0; i < 9; i++) {
    const a = i * 2.11,
      r = 0.083 * (1 - i / 10);
    k.oval(r * cos(a), 0.426 + 0.013 * i, r * sin(a), 0.136, 0.112, 0.135, pearl, Fx.porcelain, 8, 5);
  }
  maraschino(k, 0.017, 0.578, 0.026, 0.061);
  for (let j = 0; j < 9; j++) {
    const tip = (q: number): [number, number, number] => [-0.079 - q * 0.015, 0.393 + 0.043 * q, -0.029];
    k.rod(tip(j), tip(j + 1), 0.0134, j % 2 ? cherry : pearl, Fx.paint, 7, 0.0146, false);
  }
}
export function fries(k: Kit) {
  k.box(0, 0.096, 0, 0.252, 0.191, 0.123, cranberry);
  for (const d of [-1, 1]) k.box(0.132 * d, 0.109, 0, 0.042, 0.228, 0.124, cherry, Fx.lacquer, 0, 0, -0.154 * d);
  for (let i = 0; i < 11; i++) {
    const x = i * 0.026 - 0.132;
    k.box(
      x,
      0.232 + 0.048 * cos(2.46 * i),
      0.034 * sin(i * 11),
      0.036,
      0.173,
      0.044,
      i % 3 ? gold : 0xffd466,
      Fx.washi,
      0.153 * cos(i * 12),
      0,
      -2.011 * x,
    );
  }
  for (const d of [-1, 1]) {
    k.local(0, 0, d * 0.052, d < 0 ? PI : 0, () => {
      k.box(0, 0.083, 0, 0.312, 0.163, 0.029, cherry, Fx.lacquer);
      for (let j = -2; j <= 2; j++) k.box(0.061 * j, 0.081, 0.017, 0.034, 0.16, 0.016, pearl);
      k.rod([0, 0.092, 0.018], [0, 0.092, 0.039], 0.057, cranberry, Fx.paint, 10);
      k.box(0, 0.094, 0.042, 0.043, 0.047, 0.016, gold, Fx.chrome, 0, 0, 0.782);
    });
  }
}
export function lunch(k: Kit) {
  k.post(0, 0, 0, 0.246, 0.032, deep, Fx.porcelain, 18, 0.283);
  k.post(0, 0.029, 0, 0.283, 0.018, pearl, Fx.porcelain, 18);
  k.local(0, 0.048, 0, 0, () => burger(k));
}
function condiments(k: Kit) {
  k.box(0, 0.023, 0, 0.621, 0.048, 0.241, steel, Fx.chrome);
  for (const side of [-1, 1]) {
    const x = 0.212 * side,
      c = side > 0 ? cherry : gold;
    k.post(x, 0.047, 0, 0.077, 0.221, c, Fx.lacquer, 10);
    k.post(x, 0.268, 0, 0.079, 0.063, c, Fx.lacquer, 10, 0.047);
    k.post(x, 0.322, 0, 0.049, 0.032, pearl, Fx.porcelain, 10);
    k.post(x, 0.348, 0, 0.022, 0.077, c, Fx.lacquer, 8, 0.007);
    k.post(x, 0.113, 0, 0.079, 0.099, pearl, Fx.paint, 10);
    k.rod([x, 0.169, -0.074], [x, 0.169, -0.093], 0.032, c, Fx.paint, 8);
  }
  k.box(0, 0.176, 0, 0.194, 0.256, 0.176, soda, Fx.lacquer);
  for (const d of [-1, 1]) {
    k.box(0, 0.201, d * 0.093, 0.138, 0.158, 0.033, steel, Fx.chrome);
    k.box(0, 0.201, d * 0.103, 0.074, 0.114, 0.033, pearl, Fx.paint, -0.128 * d);
  }
}
function bench(k: Kit) {
  k.box(0, 0.243, 0, 2.577, 0.391, 0.775, deep, Fx.panel);
  k.box(0, 0.394, 0, 2.629, 0.087, 0.824, steel, Fx.chrome);
  k.box(0, 0.497, 0, 2.645, 0.169, 0.805, cherry, Fx.lacquer);
  k.box(0, 0.815, 0.367, 2.687, 0.927, 0.217, cranberry, Fx.lacquer, 0.123);
  k.rod([-1.343, 1.279, 0.429], [1.343, 1.279, 0.429], 0.119, cherry, Fx.lacquer, 12);
  k.rod([-1.353, 1.271, 0.322], [1.353, 1.271, 0.322], 0.018, pearl, Fx.lacquer, 6);
  k.rod([-1.313, 0.489, -0.385], [1.313, 0.489, -0.385], 0.096, cherry, Fx.lacquer, 9);
  for (let j = -6; j <= 6; j++) {
    const tint = Math.abs(j) % 5 < 2 ? pearl : cherry;
    k.oval(0.202 * j, 0.91, 0.243, 0.243, 0.738, 0.192, tint, Fx.lacquer, 9, 8, 0.139, 0, 0, 0.516);
  }
  for (const sign of [-1, 1]) {
    const x = sign * 1.311;
    k.rod([x, 0.382, 0.263], [x, 1.287, 0.402], 0.059, steel, Fx.chrome, 9);
    k.rod([x, 0.426, -0.404], [x, 0.426, 0.381], 0.049, steel, Fx.chrome, 8);
  }
}
function booth(k: Kit, side: number) {
  k.box(0, 0.81, 0, 1.142, 0.117, 2.391, steel, Fx.chrome);
  k.box(0, 0.879, 0, 1.158, 0.046, 2.392, mint, Fx.porcelain);
  k.box(0, 0.901, 0, 1.041, 0.009, 2.308, pearl, Fx.porcelain);
  for (const sign of [-1, 1]) {
    const y = 0.908;
    k.post(0, 0.052, sign * 0.743, 0.267, 0.063, deep, Fx.rubber, 12);
    k.post(0, 0.111, sign * 0.743, 0.084, 0.66, steel, Fx.chrome, 10);
    k.local(sign * 1.074, 0, 0, (sign * PI) / 2, () => bench(k));
    k.local(sign * 1.017, -0.208, -0.429, (sign * PI) / 2, () => person(k, 79126 + sign * 577 + side * 1214, "seated"));
    k.local(sign * 0.276, y, -0.421, sign * 0.471, () => lunch(k));
    k.local(sign * 0.261, y, 0, sign * 0.153, () => fries(k));
    k.local(sign * 0.286, y, -0.919, sign * 1.261, () => malt(k, sign * side > 0 ? melon : berry));
  }
  k.local(0, 0.907, 1.001, 0, () => condiments(k));
  if (side < 0) {
    k.local(-1.012, -0.208, 0.532, -PI / 2, () => person(k, 381, "seated"));
    k.local(-0.261, 0.907, 0.514, 0.481, () => malt(k, 0x9e5026));
    k.local(0.255, 0.906, 0.527, 0.378, () => fries(k));
  }
  k.post(0, 2.806, 0, 0.025, 0.776, deep, Fx.chrome, 9);
  k.post(0, 2.337, 0, 0.461, 0.554, cherry, Fx.lacquer, 20, 0.104);
  k.post(0, 2.311, 0, 0.464, 0.062, pearl, Fx.lamp, 20);
  k.oval(0, 2.337, 0, 0.438, 0.271, 0.435, gold, Fx.lamp, 12, 6);
}
export function boothSeats(g: Grounds) {
  const a = diner.x - g.x - 3.815;
  for (const side of [-1, 1]) {
    const b = side * 4.966;
    g.detail(a, b, 113, (k) => booth(k, side), -PI / 2);
    g.solid(a, b, 2.716, 3.247, 1.383);
  }
}
