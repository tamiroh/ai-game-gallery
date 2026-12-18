import { Fx, type Kit } from "./kit";
import { raisedLetters } from "./raised-letters";
import { star } from "./postcard";

export const workshop = {
  ebony: 0x21151d,
  oak: 0x98442b,
  walnut: 0x562625,
  umber: 0x3d1923,
  gold: 0xcf8833,
  light: 0xffca65,
  ivory: 0xfff1ca,
  rose: 0xae2637,
  pine: 0x184339,
  fern: 0x16715b,
  glass: 0x41c59d,
  apricot: 0xff9d64,
};
const { ebony, oak, walnut, umber, gold, light, ivory, rose, pine, fern, glass } = workshop;
export const tracker = 1.747;
export const margin = 0.319;
export const keyboard = 1.039;
export const pivot = 0.101;
const { PI } = Math;
function legs(k: Kit) {
  k.box(0, 0.47, -0.177, 2.304, 0.799, 0.443, oak, Fx.woodgrain);
  k.box(0, 0.463, 0.064, 2.066, 0.6, 0.089, walnut, Fx.woodgrain);
  k.box(0, 0.469, 0.105, 2.013, 0.547, 0.033, gold, Fx.chrome);
  k.box(0, 0.472, 0.132, 1.958, 0.489, 0.044, pine, Fx.lacquer);
  k.box(0, 0.096, -0.082, 2.422, 0.122, 0.667, walnut, Fx.woodgrain);
  k.box(0, 0.157, 0.151, 2.292, 0.045, 0.249, light, Fx.chrome);
  for (let j = -1; j <= 1; j++) {
    k.box(j * 0.137, 0.139, 0.268, 0.048, 0.047, 0.34, gold, Fx.chrome, 0.317);
    k.oval(j * 0.137, 0.113, 0.429, 0.074, 0.038, 0.16, light, Fx.chrome, 10, 6, 0.143);
  }
  k.ring(0, 0.468, 0.157, 0.203, 0.015, gold, Fx.chrome, 24);
  star(k, 0, 0.467, 0.161, 0.159, light, Fx.chrome, 6);
  for (const d of [-1, 1]) {
    for (let i = -1; i <= 1; i++)
      k.box(
        d * 0.581,
        0.468 + i * 0.099,
        0.158,
        0.613 - 0.184 * Math.abs(i),
        0.029,
        0.037,
        i ? gold : ivory,
        Fx.chrome,
      );
    k.box(d * 1.191, 0.492, -0.157, 0.126, 0.79, 0.417, walnut, Fx.panel);
    k.box(d * 1.193, 0.109, 0.057, 0.234, 0.144, 1.001, oak, Fx.woodgrain);
    k.box(d * 1.196, 0.169, 0.054, 0.241, 0.046, 0.995, gold, Fx.chrome);
    k.post(1.191 * d, 0.157, 0.427, 0.072, 0.748, oak, Fx.woodgrain, 10, 0.096);
    for (const y of [0.219, 0.269, 0.733, 0.802]) k.post(1.191 * d, y, 0.427, 0.118, 0.054, gold, Fx.chrome, 12);
  }
}
function keys(k: Kit) {
  k.box(0, 0.886, 0.069, 2.622, 0.121, 0.983, oak, Fx.woodgrain);
  k.box(0, 0.932, 0.074, 2.657, 0.046, 1.032, gold, Fx.chrome);
  k.box(0, 0.966, 0.213, 2.639, 0.034, 0.741, ebony, Fx.lacquer);
  k.box(0, 1.112, 0.089, 2.17, 0.065, 0.046, rose, Fx.satin);
  k.box(0, 1.148, 0.101, 2.483, 0.028, 0.068, light, Fx.chrome);
  for (const d of [-1, 1]) {
    k.box(d * 1.2, 1.069, 0.252, 0.245, 0.181, 0.627, walnut, Fx.woodgrain);
    k.box(d * 1.2, 1.124, 0.259, 0.251, 0.028, 0.629, gold, Fx.chrome);
    k.oval(d * 1.197, 1.163, 0.41, 0.166, 0.024, 0.17, gold, Fx.chrome, 12, 6);
  }
}
export function walnutCase(k: Kit) {
  legs(k);
  keys(k);
  k.box(0, 1.633, -0.192, 2.494, 1.322, 0.506, walnut, Fx.woodgrain);
  k.box(0, 1.627, 0.067, 2.231, 1.069, 0.032, umber, Fx.woodgrain);
  k.box(0, 1.242, 0.097, 1.969, 0.144, 0.044, ebony, Fx.lacquer);
  raisedLetters(k, "SECOND WIND", 0, 1.245, 0.124, 0.074, light, 1.214);
  k.box(0, tracker, 0.104, 1.756, 0.887, 0.057, gold, Fx.chrome);
  k.box(0, tracker, 0.142, 1.706, 0.861, 0.052, ebony, Fx.lacquer);
  k.front(0, tracker, 0.179, 1.461, margin * 2 + 0.052, 0xf5dcb4, Fx.washi);
  for (const d of [-1, 1]) {
    k.box(d * 0.729, tracker, 0.181, 0.025, margin * 2 + 0.024, 0.003, rose, Fx.satin);
    k.box(d * 0.708, tracker, 0.181, 0.006, margin * 2 + 0.024, 0.003, gold, Fx.chrome);
    k.box(d * 1.164, 1.646, 0.127, 0.169, 1.056, 0.188, oak, Fx.woodgrain);
    k.post(d * 1.171, 1.192, 0.209, 0.063, 1.023, walnut, Fx.woodgrain, 10);
    for (const y of [1.203, 1.259, 2.08, 2.136]) k.post(d * 1.171, y, 0.2, 0.097, 0.046, gold, Fx.chrome, 11);
    k.box(d * 0.968, 1.743, 0.13, 0.19, 0.753, 0.074, fern, Fx.lacquer);
    k.rod([d * 0.966, 1.585, 0.107], [d * 0.966, 1.752, 0.399], 0.027, gold, Fx.chrome, 8);
    k.post(d * 0.966, 1.69, 0.389, 0.071, 0.187, gold, Fx.chrome, 8, 0.026);
    k.oval(d * 0.966, 1.944, 0.389, 0.149, 0.272, 0.153, ivory, Fx.lamp, 11, 7);
    k.post(d * 0.966, 1.934, 0.389, 0.088, 0.153, glass, Fx.lacquer, 12, 0.184);
    k.post(d * 0.966, 2.07, 0.389, 0.187, 0.021, light, Fx.chrome, 12);
    k.box(d * 0.779, tracker, 0.177, 0.068, 0.686, 0.022, oak, Fx.woodgrain);
    k.rod([d * 0.786, tracker, 0.174], [d * 0.786, tracker, 0.242], 0.051, gold, Fx.chrome, 10);
  }
  k.front(0, tracker, 0.196, 1.534, 0.009, rose, Fx.lamp);
  for (const y of [2.207, 2.284]) k.box(0, y, -0.071, 2.669, 0.045, 0.772, gold, Fx.chrome);
  k.box(0, 2.249, -0.066, 2.571, 0.066, 0.719, oak, Fx.woodgrain);
  k.box(0, 2.331, -0.071, 2.726, 0.079, 0.792, walnut, Fx.woodgrain);
  k.oval(0, 2.316, -0.07, 1.299, 0.593, 0.521, oak, Fx.woodgrain, 19, 10);
  k.oval(0, 2.32, 0.117, 0.959, 0.507, 0.269, gold, Fx.chrome, 18, 9);
  k.oval(0, 2.301, 0.181, 0.829, 0.464, 0.217, pine, Fx.lacquer, 18, 8);
  star(k, 0, 2.41, 0.291, 0.112, light, Fx.lamp, 5);
  for (const d of [-1, 1])
    k.box(0.743 * d, 2.404, -0.064, 0.671, 0.132, 0.381, oak, Fx.woodgrain, 0, 0, -d * PI * 0.056);
}
