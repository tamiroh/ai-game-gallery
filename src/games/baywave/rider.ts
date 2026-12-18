import * as T from "three";
import { nearLoop } from "./coral-path";
import { Kit, Fx, type V } from "./kit";
import { clamp, mix, ridingLevel, floorAt, TAU, type Point } from "./map";
import type { View } from "./renderer";
import { surfaces } from "./light";
import { waterScooter } from "./marinas";
import { Instruments } from "./instruments";
import { swell, waterLevel } from "./water";

const orange = 0xff521f,
  bright = 0xff7432,
  canvas = 0xffefd1;
const mint = 0x28c8b1,
  jade = 0x15908a,
  trim = 0x97e6cf;
const leather = 0x622f38,
  steel = 0xa2abb6,
  rubber = 0x272235,
  ink = 0x20223b,
  hair = 0x402235;
const denim = 0x384569,
  skin = 0xffb678;
function wheel(k: Kit, z: number) {
  const axis = (a: number, b: number, r: number, c: number, fx = Fx.paint) =>
    k.rod([a, 0.248, z], [b, 0.248, z], r, c, fx, 22);
  axis(-0.064, 0.064, 0.25, rubber, Fx.rubber);
  axis(-0.072, 0.072, 0.232, 0x302c3c);
  axis(-0.074, 0.074, 0.201, canvas);
  axis(-0.075, 0.075, 0.183, steel, Fx.chrome);
  axis(-0.076, 0.076, 0.152, ink);
  axis(-0.081, 0.081, 0.086, steel, Fx.chrome);
  for (let side of [-1, 1]) {
    k.local(0, 0.248, z, (side * Math.PI) / 2, () => {
      for (let j = 0; j < 8; j++) {
        const t = (TAU * j) / 8;
        k.rod([0, 0, 0.079], [0.157 * Math.cos(t), 0.157 * Math.sin(t), 0.079], 0.016, steel, Fx.chrome, 6, 0.018);
      }
    });
  }
}
function scooter(k: Kit) {
  k.oval(0, 0.301, 0.395, 0.432, 0.277, 1.023, 0x48405a, Fx.paint, 15, 8, 0, 0, 0, 0.737);
  k.oval(0, 0.276, -0.022, 0.531, 0.101, 1.168, mint, Fx.white, 20, 8, 0, 0, 0, 0.389);
  k.oval(0, 0.332, -0.028, 0.522, 0.035, 1.106, ink, Fx.rubber, 20, 8, 0, 0, 0, 0.38);
  k.oval(0, 0.569, 0.114, 0.438, 0.524, 0.416, mint, Fx.white, 20, 9, -0.148, 0, 0, 0.57);
  k.oval(0, 0.568, 0.486, 0.584, 0.516, 0.973, mint, Fx.white, 24, 14, -0.123, 0, 0, 0.72);
  k.oval(0, 0.639, 0.487, 0.591, 0.263, 0.987, trim, Fx.white, 24, 10, -0.109, 0, 0, 0.72);
  k.oval(0, 0.709, 0.488, 0.531, 0.193, 0.916, mint, Fx.white, 20, 10, -0.117, 0, 0, 0.62);
  k.oval(0, 0.817, 0.282, 0.524, 0.172, 1.011, leather, Fx.paint, 22, 12, -0.062, 0, 0, 0.627);
  k.oval(0, 0.785, 0.296, 0.522, 0.091, 1.01, canvas, Fx.paint, 22, 8, -0.063, 0, 0, 0.57);
  k.oval(0, 0.834, 0.284, 0.529, 0.143, 1.027, leather, Fx.paint, 24, 10, -0.067, 0, 0, 0.61);
  k.oval(0, 0.876, 0.535, 0.511, 0.134, 0.536, 0x82413e, Fx.paint, 18, 8, -0.034, 0, 0, 0.61);
  for (const side of [-1, 1]) {
    const dx = side * 0.101;
    k.rod([dx, 0.263, -0.639], [dx, 0.698, -0.529], 0.032, steel, Fx.chrome, 8);
    k.rod([dx, 0.545, -0.596], [dx, 0.847, -0.469], 0.045, jade, Fx.white, 9);
    k.rod([side * 0.194, 0.618, 0.748], [side * 0.237, 0.951, 0.747], 0.017, steel, Fx.chrome, 7);
    k.rod([side * 0.237, 0.951, 0.747], [side * 0.166, 0.954, 0.888], 0.018, steel, Fx.chrome, 7);
    k.rod([side * 0.283, 0.603, 0.427], [side * 0.274, 0.627, 0.783], 0.016, canvas, Fx.white, 7);
    k.box(side * 0.279, 0.534, 0.561, 0.025, 0.087, 0.211, jade, Fx.paint, -0.165);
    for (let j = 0; j < 4; j++)
      k.box(side * 0.292, 0.534, 0.498 + j * 0.042, 0.018, 0.072, 0.025, steel, Fx.chrome, -0.08, 0, 0.12);
    k.rod([side * 0.234, 0.693, 0.861], [side * 0.26, 0.693, 0.938], 0.049, steel, Fx.chrome, 9);
    k.oval(side * 0.261, 0.693, 0.939, 0.126, 0.088, 0.086, 0xff7e1b, Fx.lamp, 12, 6);
    k.rod([side * 0.244, 0.347, -0.397], [side * 0.236, 0.948, -0.508], 0.014, canvas, Fx.white, 8, 0.018);
  }
  k.rod([-0.166, 0.954, 0.888], [0.166, 0.954, 0.888], 0.018, steel, Fx.chrome, 8);
  k.rod([0.201, 0.232, 0.46], [0.219, 0.258, 0.976], 0.067, steel, Fx.chrome, 12);
  k.rod([0.217, 0.258, 0.974], [0.219, 0.259, 0.986], 0.048, rubber, Fx.rubber, 10);
  k.oval(0, 0.39, -0.663, 0.286, 0.257, 0.602, mint, Fx.white, 16, 8, 0, 0, 0, 0.751);
  k.oval(0, 0.677, -0.49, 0.561, 0.786, 0.188, mint, Fx.white, 22, 12, -0.131, 0, 0, 0.682);
  k.oval(0, 0.678, -0.571, 0.222, 0.701, 0.111, trim, Fx.white, 16, 9, -0.134, 0, 0, 0.638);
  for (let i = 0; i < 4; i++) k.box(0, 0.574 + i * 0.04, -0.631 - i * 0.006, 0.126, 0.016, 0.016, jade);
  k.oval(0, 0.912, -0.618, 0.092, 0.104, 0.097, orange, Fx.white, 12, 6);
  k.post(0, 0.968, -0.508, 0.088, 0.203, jade);
  k.oval(0, 0.629, 0.969, 0.294, 0.209, 0.136, ink, Fx.paint, 16, 8, 0, 0, 0, 0.67);
  k.oval(0, 0.636, 1.015, 0.23, 0.127, 0.071, 0xff2e20, Fx.neon, 16, 8, 0, 0, 0, 0.729);
  k.box(0, 0.461, 0.94, 0.293, 0.171, 0.039, rubber, Fx.rubber, 0.14);
  k.front(0, 0.463, 0.975, 0.26, 0.123, 0xffffff, Fx.poster + 9);
}
function handlebar(k: Kit) {
  k.rod([-0.316, 1.135, -0.481], [0.316, 1.135, -0.481], 0.041, steel, Fx.chrome, 10);
  k.oval(0, 1.154, -0.521, 0.484, 0.223, 0.279, mint, Fx.white, 19, 11, -0.1, 0, 0, 0.673);
  k.rod([0, 1.176, -0.602], [0, 1.176, -0.724], 0.133, steel, Fx.chrome, 20);
  k.rod([0, 1.176, -0.724], [0, 1.176, -0.731], 0.11, 0xffefb5, Fx.lamp, 20);
  k.oval(0, 1.186, -0.406, 0.189, 0.127, 0.062, steel, Fx.chrome, 12, 6, -0.57);
  k.oval(0, 1.187, -0.391, 0.142, 0.101, 0.053, 0xfff0a5, Fx.lamp, 12, 6, -0.57);
  for (const side of [-1, 1]) {
    k.rod([side * 0.262, 1.135, -0.481], [side * 0.397, 1.136, -0.464], 0.028, rubber, Fx.rubber, 9);
    k.rod([side * 0.209, 1.132, -0.533], [side * 0.34, 1.392, -0.554], 0.012, steel, Fx.chrome, 6);
    k.rod([side * 0.34, 1.392, -0.554], [side * 0.411, 1.413, -0.573], 0.012, steel, Fx.chrome, 6);
    k.oval(side * 0.419, 1.438, -0.573, 0.19, 0.138, 0.071, steel, Fx.chrome, 14, 8, -0.118, side * -0.154);
    k.oval(side * 0.419, 1.436, -0.555, 0.169, 0.117, 0.041, 0x82abba, Fx.glass, 14, 8, -0.118, side * -0.154);
  }
}
export function serviceScooter(k: Kit) {
  wheel(k, -0.65);
  wheel(k, 0.64);
  scooter(k);
  handlebar(k);
}
function bag(k: Kit) {
  k.oval(0, 0.269, 0.204, 0.369, 0.431, 0.191, 0x1d3046, Fx.paint, 18, 10, 0.06, 0, 0, 0.536);
  k.oval(0, 0.286, 0.219, 0.359, 0.395, 0.21, 0x21486a, Fx.paint, 18, 10, 0.06, 0, 0, 0.476);
  k.oval(0, 0.136, 0.316, 0.311, 0.153, 0.072, 0x323a56, Fx.paint, 16, 8, 0.074, 0, 0, 0.475);
  k.oval(0, 0.417, 0.282, 0.364, 0.146, 0.117, 0x386184, Fx.paint, 16, 8, 0.174, 0, 0, 0.494);
  k.front(0, 0.409, 0.351, 0.201, 0.082, 0xffffff, Fx.sign + 24);
  k.box(0, 0.19, 0.354, 0.26, 0.013, 0.014, 0xfba64a);
  k.box(-0.089, 0.17, 0.366, 0.019, 0.048, 0.015, 0xfab64a);
  k.rod([-0.059, 0.479, 0.202], [-0.059, 0.517, 0.178], 0.014, ink);
  k.rod([0.059, 0.479, 0.202], [0.059, 0.517, 0.178], 0.014, ink);
  k.rod([-0.059, 0.517, 0.178], [0.059, 0.517, 0.178], 0.014, ink);
  for (const side of [-1, 1]) {
    k.rod([side * 0.129, 0.458, 0.236], [side * 0.162, 0.509, -0.012], 0.032, ink, Fx.paint, 8);
    k.rod([side * 0.162, 0.507, -0.012], [side * 0.152, 0.367, -0.136], 0.03, ink, Fx.paint, 8);
    k.rod([side * 0.152, 0.367, -0.136], [side * 0.191, 0.117, 0.038], 0.026, ink, Fx.paint, 8);
    k.rod([side * 0.191, 0.117, 0.038], [side * 0.116, 0.102, 0.224], 0.025, ink, Fx.paint, 8);
    k.box(side * 0.127, 0.31, 0.332, 0.031, 0.112, 0.031, 0xc67739);
    k.box(side * 0.127, 0.299, 0.353, 0.039, 0.043, 0.021, 0xfca045);
  }
  k.rod([0.181, 0.188, 0.235], [0.209, 0.097, 0.268], 0.007, canvas);
  k.oval(0.217, 0.084, 0.275, 0.074, 0.077, 0.069, 0xffc438, Fx.white, 9, 6);
  k.oval(0.217, 0.084, 0.304, 0.024, 0.025, 0.024, 0xff6348, Fx.white, 7, 4);
}
export function head(k: Kit, helmet: boolean) {
  k.post(0, -0.185, 0.006, 0.082, 0.164, skin);
  k.oval(0, 0.005, 0.019, 0.375, 0.386, 0.363, hair, Fx.paint, 18, 11);
  k.oval(0, -0.013, -0.069, 0.296, 0.324, 0.301, skin, Fx.paint, 20, 13, 0.042, 0, 0, 0.824);
  for (const side of [-1, 1]) {
    k.oval(side * 0.149, -0.047, -0.065, 0.067, 0.091, 0.077, skin);
    k.oval(side * 0.063, -0.024, -0.21, 0.026, 0.051, 0.021, ink, Fx.paint, 10, 8);
    k.oval(side * 0.062, -0.015, -0.219, 0.012, 0.012, 0.012, canvas);
    k.oval(side * 0.087, -0.058, -0.196, 0.049, 0.018, 0.016, 0xf78456, Fx.paint, 7, 5, 0, -0.38 * side);
    k.oval(side * 0.062, 0.018, -0.216, 0.054, 0.013, 0.013, hair, Fx.paint, 8, 4, 0, 0, side * 0.045);
    k.oval(side * 0.147, 0.006, -0.121, 0.057, 0.199, 0.091, hair, Fx.paint, 10, 7, -0.175);
    k.oval(side * 0.107, 0.086, -0.148, 0.113, 0.164, 0.091, hair, Fx.paint, 11, 7, -0.385, 0, side * 0.492);
  }
  k.oval(0, 0.092, -0.16, 0.161, 0.109, 0.118, hair, Fx.paint, 11, 7, -0.128, 0, -0.4);
  k.oval(0, -0.052, -0.214, 0.024, 0.021, 0.025, 0xf89e63);
  k.oval(0, -0.102, -0.195, 0.052, 0.013, 0.013, 0x933844);
  for (let i = -3; i <= 3; i++) {
    k.oval(
      0.054 * i,
      -0.087,
      0.138 - 0.011 * i * i,
      0.102,
      0.211 - 0.004 * i * i,
      0.132,
      hair,
      Fx.paint,
      9,
      6,
      0.416,
      0,
      i * 0.08,
    );
  }
  if (helmet) {
    k.oval(0, 0.129, 0.024, 0.516, 0.415, 0.513, canvas, Fx.white, 32, 20, 0.24, 0, 0, 0.859);
    k.oval(0, 0.139, 0.032, 0.521, 0.283, 0.524, mint, Fx.white, 32, 16, 0.153, 0, 0, 0.543);
    k.oval(0, 0.189, 0.029, 0.498, 0.352, 0.508, canvas, Fx.white, 32, 18, 0.193, 0, 0, 0.883);
    k.oval(0, 0.109, -0.201, 0.457, 0.061, 0.29, mint, Fx.white, 22, 9, 0.108);
    k.oval(0, 0.091, -0.208, 0.451, 0.041, 0.281, ink, Fx.white, 22, 8, 0.108);
    for (const side of [-1, 1]) {
      k.oval(side * 0.193, -0.006, 0.006, 0.083, 0.211, 0.215, canvas, Fx.white, 14, 9);
      k.rod([side * 0.219, 0.036, -0.021], [side * 0.251, 0.036, -0.021], 0.054, ink, Fx.paint, 13);
      k.rod([side * 0.252, 0.036, -0.021], [side * 0.257, 0.036, -0.021], 0.036, orange, Fx.white, 13);
      k.rod([side * 0.167, -0.057, -0.072], [side * 0.071, -0.157, -0.146], 0.014, ink);
    }
    k.oval(0, 0.074, 0.299, 0.163, 0.091, 0.016, orange, Fx.white, 20, 9, 0, 0, 0, 0.75);
    k.box(0, 0.074, 0.309, 0.107, 0.016, 0.01, canvas);
  } else {
    k.oval(0, 0.095, 0.005, 0.404, 0.301, 0.434, hair, Fx.paint, 18, 10, 0.242);
    k.oval(0, 0.116, -0.185, 0.384, 0.069, 0.162, orange, Fx.white, 15, 8, 0.08);
    k.oval(0, 0.171, 0.026, 0.441, 0.238, 0.432, orange, Fx.paint, 17, 9, 0, 0, 0, 0.7);
    k.front(0, 0.203, 0.246, 0.122, 0.051, canvas);
    for (const side of [-1, 1]) {
      k.oval(side * 0.191, -0.003, -0.011, 0.069, 0.161, 0.156, ink, Fx.paint, 12, 7);
      k.oval(side * 0.223, -0.004, -0.011, 0.044, 0.127, 0.123, mint, Fx.white, 12, 7);
    }
  }
}
export function body(k: Kit) {
  k.oval(0, 0.018, 0, 0.378, 0.244, 0.298, denim, Fx.paint, 16, 10, 0, 0, 0, 0.723);
  k.oval(0, 0.256, 0, 0.435, 0.518, 0.36, orange, Fx.paint, 17, 12, 0, 0, 0, 0.713);
  k.oval(0, 0.075, 0.007, 0.433, 0.13, 0.36, 0xe23a23, Fx.paint, 16, 9, 0, 0, 0, 0.72);
  k.oval(0, 0.489, 0, 0.447, 0.129, 0.376, 0xb83229, Fx.paint, 16, 9);
  k.oval(0, 0.514, 0.01, 0.449, 0.14, 0.381, bright, Fx.paint, 16, 9, -0.126);
  k.box(0, 0.267, -0.179, 0.024, 0.389, 0.013, canvas);
  k.oval(-0.101, 0.345, -0.163, 0.066, 0.071, 0.048, canvas);
  bag(k);
}
export function arm(k: Kit, side: number, ride: boolean) {
  const elbow: V = [side * 0.061, -0.244, ride ? -0.106 : 0.012];
  const wrist: V = ride ? [side * 0.114, -0.165, -0.382] : [side * 0.038, -0.498, -0.07];
  k.oval(0, 0, 0, 0.181, 0.193, 0.191, orange, Fx.paint, 13, 9);
  k.rod([0, 0, 0], elbow, 0.091, orange, Fx.paint, 12, 0.085);
  k.oval(...elbow, 0.167, 0.176, 0.173, bright, Fx.paint, 11, 8);
  k.rod(elbow, wrist, 0.088, bright, Fx.paint, 12, 0.063);
  k.rod(
    [side * 0.023, -0.087, ride ? -0.038 : 0.004],
    [side * 0.035, -0.129, ride ? -0.055 : 0.006],
    0.091,
    canvas,
    Fx.paint,
    12,
  );
  const between = (t: number): V => [
    mix(elbow[0], wrist[0], t),
    mix(elbow[1], wrist[1], t),
    mix(elbow[2], wrist[2], t),
  ];
  k.rod(between(0.846), wrist, 0.067, 0xc93b2b, Fx.paint, 10);
  k.oval(...wrist, 0.123, 0.111, 0.131, ride ? ink : skin, Fx.paint, 10, 7);
}
function shoe(k: Kit, side: number) {
  k.oval(0, 0.051, -0.047, 0.154, 0.129, 0.276, canvas, Fx.paint, 13, 8, 0.073, 0, 0, 0.625);
  k.oval(0, 0.005, -0.052, 0.16, 0.066, 0.29, 0xfff7ed, Fx.paint, 14, 7, 0, 0, 0, 0.493);
  k.oval(0, 0.081, 0.014, 0.155, 0.141, 0.159, mint, Fx.paint, 12, 8, 0, 0, 0, 0.628);
  k.box(0, 0.091, 0.092, 0.093, 0.044, 0.023, orange);
  k.box(side * 0.081, 0.059, -0.057, 0.011, 0.022, 0.104, orange, Fx.paint, 0.26);
}
export function upperLeg(k: Kit) {
  k.rod([0, 0.012, 0], [0, -0.413, 0], 0.111, denim, Fx.paint, 12, 0.083);
  k.oval(0, -0.417, 0, 0.157, 0.155, 0.156, denim);
}

export function lowerLeg(k: Kit, side: number) {
  k.rod([0, 0, 0], [0, -0.349, 0], 0.084, denim, Fx.paint, 12, 0.069);
  k.rod([0, -0.305, 0], [0, -0.352, 0], 0.077, 0x5b6885, Fx.paint, 12);
  k.local(0, -0.405, 0, 0, () => shoe(k, side));
}

function legs(k: Kit, side: number) {
  const hip: V = [0.112 * side, 0.913, 0.08],
    knee: V = [0.194 * side, 0.704, -0.253];
  const heel: V = [side * 0.18, 0.413, -0.103];
  k.rod(hip, knee, 0.111, denim, Fx.paint, 12, 0.082);
  k.oval(...knee, 0.166, 0.174, 0.173, denim, Fx.paint, 12, 8);
  k.rod(knee, heel, 0.087, denim, Fx.paint, 12, 0.067);
  k.local(side * 0.191, 0.366, -0.098, side * -0.083, () => shoe(k, side));
}
export function coasterRider(k: Kit) {
  k.local(0, 1.072, 0.137, 0, () => body(k));
  for (const d of [-1, 1]) {
    const knee: V = [d * 0.129, 1.027, -0.267];
    const foot: V = [d * 0.135, 0.526, -0.358];
    k.rod([d * 0.116, 1.068, 0.147], knee, 0.109, denim, Fx.paint, 12, 0.089);
    k.oval(...knee, 0.177, 0.178, 0.184, denim, Fx.paint, 12, 8);
    k.rod(knee, foot, 0.087, denim, Fx.paint, 10, 0.065);
    k.local(...foot, -0.087 * d, () => shoe(k, d));
    const shoulder: V = [d * 0.191, 1.513, 0.123];
    const elbow: V = [d * 0.282, 1.296, -0.017];
    const wrist: V = [d * 0.222, 1.383, -0.264];
    k.oval(...shoulder, 0.183, 0.193, 0.191, orange, Fx.paint, 13, 9);
    k.rod(shoulder, elbow, 0.091, orange, Fx.paint, 11, 0.084);
    k.rod([d * 0.221, 1.441, 0.076], [d * 0.236, 1.404, 0.052], 0.09, canvas, Fx.paint, 11);
    k.oval(...elbow, 0.17, 0.177, 0.173, bright, Fx.paint, 11, 8);
    k.rod(elbow, wrist, 0.087, bright, Fx.paint, 12, 0.063);
    k.rod([d * 0.231, 1.369, -0.221], wrist, 0.073, 0xc73b29, Fx.paint, 10, 0.065);
    k.oval(0.22 * d, 1.383, -0.313, 0.135, 0.131, 0.165, ink, Fx.rubber, 14, 9, 0, 0, 0, 0.711);
    for (let i = 0; i < 4; i++)
      k.oval(d * (0.176 + 0.029 * i), 1.369, -0.379, 0.034, 0.101 - 0.007 * i, 0.058, rubber, Fx.rubber, 8, 6, -0.172);
    k.oval(0.162 * d, 1.352, -0.302, 0.067, 0.089, 0.091, ink, Fx.rubber, 10, 7);
    k.oval(0.215 * d, 1.444, -0.303, 0.069, 0.017, 0.05, mint, Fx.paint, 9, 5);
  }
}
export function harness(k: Kit, headVisible: boolean) {
  if (headVisible) head(k, true);
  else {
    body(k);
    k.oval(0, -0.049, 0.012, 0.537, 0.291, 0.473, ink, Fx.paint, 17, 10, 0.177, 0, 0, 0.679);
    k.oval(0, 0.141, 0.261, 0.522, 0.736, 0.291, ink, Fx.paint, 17, 10, -0.22, 0, 0, 0.716);
    k.oval(0, 0.115, 0.377, 0.361, 0.426, 0.118, mint, Fx.paint, 12, 8, -0.219, 0, 0, 0.671);
    for (const side of [-1, 1]) {
      const d = side * 0.121;
      const knee: V = [d * 1.33, -0.058, -0.451],
        ankle: V = [d * 1.58, -0.427, -0.628];
      k.rod([d, 0, 0], knee, 0.127, denim, Fx.paint, 12, 0.111);
      k.oval(...knee, 0.217, 0.223, 0.227, denim, Fx.paint, 13, 7);
      k.rod(knee, ankle, 0.109, denim, Fx.paint, 12, 0.071);
      k.local(ankle[0], ankle[1] - 0.087, ankle[2], -side * 0.19, () => shoe(k, side));
      const elbow: V = [d * 2.914, 0.337, -0.161],
        hand: V = [d * 3.374, 0.537, -0.357];
      k.oval(d * 1.79, 0.414, 0, 0.181, 0.181, 0.191, orange, Fx.paint, 12, 8);
      k.rod([d * 1.79, 0.414, 0], elbow, 0.092, orange, Fx.paint, 12, 0.091);
      k.oval(...elbow, 0.173, 0.181, 0.197, orange, Fx.paint, 12, 8);
      k.rod(elbow, hand, 0.087, bright, Fx.paint, 11, 0.066);
      k.oval(...hand, 0.149, 0.161, 0.177, ink, Fx.paint, 12, 8);
      k.rod([d * 1.48, 0.045, -0.128], [d, 0.446, -0.163], 0.031, ink, Fx.paint, 7);
      k.rod([d, 0.446, -0.163], [d, 0.521, 0.084], 0.034, ink, Fx.paint, 7);
      k.rod([d * 1.61, 0.036, -0.108], [d * 3.37, 0.557, -0.353], 0.023, ink, Fx.paint, 7);
      k.rod([d * 3.37, 0.557, -0.353], [d * 3.48, 0.635, -0.288], 0.021, orange, Fx.chrome, 7);
      k.rod([d * 3.37, 0.557, -0.353], [d * 3.62, 0.5, -0.458], 0.026, mint, Fx.paint, 7);
    }
    k.rod([-0.234, 0.196, -0.171], [0.234, 0.196, -0.171], 0.028, ink, Fx.paint, 8);
    k.box(0, 0.196, -0.188, 0.132, 0.078, 0.069, mint);
  }
}
export class Rider {
  root = new T.Group();
  vehicle = new T.Group();
  walker = new T.Group();
  private motors = new T.Group();
  private grips = new T.Group();
  private instruments: Instruments;
  private camera: T.PerspectiveCamera;
  private bike = new T.Group();
  private jet: T.Mesh;
  private wheels: T.Mesh[] = [];
  private torsos: T.Group[] = [];
  private faces: T.Mesh[] = [];
  private arms: T.Mesh[] = [];
  private thighs: T.Group[] = [];
  private shins: T.Group[] = [];
  private handlebar: T.Mesh;
  private brake: T.Mesh;
  private dash: T.Group;
  constructor(view: View) {
    this.camera = view.camera;
    const material = surfaces(view.light, true);
    const attach = (k: Kit, parent: T.Object3D) => {
      const mesh = k.mesh(material);
      parent.add(mesh);
      return mesh;
    };
    view.scene.add(this.root, this.vehicle);
    this.vehicle.add(this.motors);
    this.root.add(this.walker);
    const k = new Kit();
    for (const z of [-0.65, 0.64]) {
      k.local(0, -0.248, 0, 0, () => wheel(k, 0));
      const tire = attach(k, this.bike);
      tire.position.set(0, 0.248, z);
      this.wheels.push(tire);
    }
    scooter(k);
    attach(k, this.bike);
    this.motors.add(this.bike);
    this.grips.position.set(0, 1.135, -0.481);
    this.motors.add(this.grips);
    k.local(0, -1.135, 0.481, 0, () => handlebar(k));
    this.handlebar = attach(k, this.grips);
    this.instruments = new Instruments(view, material);
    this.grips.add(this.instruments.root);
    waterScooter(k);
    this.jet = attach(k, this.motors);
    k.oval(0, 0.637, 1.035, 0.247, 0.154, 0.064, 0xff4931, Fx.neon, 14, 8);
    this.brake = attach(k, this.bike);
    this.dash = new T.Group();
    this.motors.add(this.dash);
    for (let i = 0; i < 2; i++) {
      const ride = i === 0,
        parent = ride ? this.dash : this.walker;
      const torso = new T.Group();
      this.torsos.push(torso);
      parent.add(torso);
      body(k);
      attach(k, torso);
      head(k, ride);
      const face = attach(k, torso);
      face.position.set(0, 0.697, -0.021);
      this.faces.push(face);
      for (const side of [-1, 1]) {
        arm(k, side, ride);
        const armMesh = attach(k, torso);
        armMesh.position.set(side * 0.212, 0.421, -0.011);
        if (ride) {
          legs(k, side);
          attach(k, parent);
        } else {
          this.arms.push(armMesh);
          const thigh = new T.Group(),
            shin = new T.Group();
          thigh.add(shin);
          this.walker.add(thigh);
          this.thighs.push(thigh);
          this.shins.push(shin);
          thigh.position.set(0.107 * side, 0.866, 0);
          shin.position.set(0, -0.414, 0);
          upperLeg(k);
          attach(k, thigh);
          lowerLeg(k, side);
          attach(k, shin);
        }
      }
    }
  }
  pedal(p: Point, y: number, yaw: number, spin: number, steer: number, rock: number) {
    this.bike.visible = this.jet.visible = this.grips.visible = false;
    this.dash.visible = true;
    this.vehicle.position.set(p.x - 0.316 * Math.cos(yaw), y - 0.153, p.z - 0.316 * Math.sin(yaw));
    this.vehicle.rotation.set(0.024 * Math.sin(rock), -yaw, 0, "YXZ");
    this.motors.rotation.z = 0.021 * Math.cos(rock);
    this.torsos[0].position.set(0, 0.911 + 0.022 * Math.sin(spin * 2), 0.092);
    this.torsos[0].rotation.x = -0.151 + 0.073 * Math.sin(spin * 2);
    this.faces[0].rotation.set(0.138 - 0.041 * Math.cos(spin), -0.365 * steer, 0.06 * steer);
  }
  dispose() {
    this.instruments.dispose();
  }
  place(
    p: Point,
    yaw: number,
    ride: boolean,
    speed: number,
    turn: number,
    phase: number,
    t: number,
    braking: boolean,
    first = false,
    spin = 0,
    afloat = false,
    parked?: Point & { yaw: number },
    down = 0,
  ) {
    const y = afloat
      ? waterLevel + 0.137 + Math.sin(t * 2.367) * 0.057 + swell(p.x, p.z, t)
      : ridingLevel(p) + 0.041 + floorAt(p);
    this.grips.visible = true;
    this.jet.visible = afloat;
    this.handlebar.visible = !afloat;
    this.instruments.update(ride && first, speed, afloat);
    this.grips.scale.x = first ? clamp(this.camera.aspect * 1.596, 0.561, 1) : 1;
    this.grips.rotation.y = afloat ? 0 : -turn * mix(first ? 0.176 : 0.322, 0.079, clamp(speed / 13));
    this.bike.visible = !afloat && (ride || !!parked);
    const walkSpeed = clamp(speed / 5.8);
    const oscillate = Math.sin(t * 2.17);
    this.root.position.set(p.x, y, p.z);
    this.root.rotation.y = -yaw;
    this.walker.visible = !ride && !first;
    this.dash.visible = ride && !first;
    if (ride || parked) {
      const point = ride ? p : parked!;
      const angle = ride ? yaw : parked!.yaw;
      this.vehicle.position.set(point.x, ride ? y : ridingLevel(point) + 0.041 + floorAt(point), point.z);
      this.vehicle.rotation.set(0, -angle, 0, "YXZ");
      const x = Math.sin(angle) * 0.689,
        z = -Math.cos(angle) * 0.689;
      const front = ridingLevel(point, point.x + x, point.z + z),
        rear = ridingLevel(point, point.x - x, point.z - z);
      this.vehicle.rotation.x = Math.atan2(front - rear, 1.378);
      if (nearLoop(point.x, point.z) && front > 0 && rear > 0) this.vehicle.position.y = 0.014 + (front + rear) * 0.5;
    }
    if (ride) {
      this.motors.rotation.z = -turn * 0.39 * clamp(Math.abs(speed) / 7);
      if (afloat) {
        this.vehicle.rotation.x = 0.047 + 0.066 * clamp(speed / 18) + 0.025 * Math.sin(t * (speed > 7 ? 5.483 : 2.391));
        const dx = Math.sin(yaw),
          dz = -Math.cos(yaw);
        const pitch = swell(p.x + dx, p.z + dz, t) - swell(p.x - dx, p.z - dz, t);
        const roll = swell(p.x - dz, p.z + dx, t) - swell(p.x + dz, p.z - dx, t);
        this.vehicle.rotation.x += pitch * 0.41;
        this.motors.rotation.z = this.motors.rotation.z * 0.68 + 0.031 * Math.sin(t * 1.27) + roll * 0.44;
      }
      this.wheels[0].rotation.set(spin, -turn * mix(0.44, 0.087, clamp(speed / 13)), 0, "YXZ");
      this.wheels[1].rotation.x = spin;
      this.torsos[0].position.set(0, 0.914 + oscillate * 0.005, 0.088);
      this.torsos[0].rotation.x = -0.157 - 0.054 * clamp(speed / 16);
      this.faces[0].rotation.set(0.125 + 0.033 * oscillate, -turn * 0.28, turn * 0.097);
      this.brake.visible = braking;
    } else {
      this.motors.rotation.z = 0.064;
      this.brake.visible = false;
      const f = clamp(speed) * (1 - down);
      const lift = Math.sin(phase * 2 - 0.46) * 0.032 * f;
      const seat = mix(0.866 + lift, 0.147, down);
      const decline = down ? Math.atan((ridingLevel(p) - ridingLevel(p, p.x, p.z + 0.762)) / 0.762) : 0;
      this.torsos[1].position.set(0, seat + 0.01 + 0.007 * oscillate, 0);
      this.torsos[1].rotation.set(
        mix(-0.207 * walkSpeed, 0.134, down),
        Math.sin(phase) * 0.124 * f,
        Math.sin(phase) * 0.043 * f,
      );
      this.faces[1].rotation.set(
        mix(0.154 * walkSpeed, -0.248, down),
        0.11 * Math.sin(t) * (0.9 - 0.724 * walkSpeed),
        0,
      );
      for (let i = 0; i < 2; i++) {
        const a = phase + i * Math.PI;
        const stride = Math.sin(a) * (0.518 + 0.288 * walkSpeed) * f;
        this.arms[i].rotation.set(mix(-stride * 0.826 + 0.129, 0.793, down), 0, (i ? 1 : -1) * 0.463 * down);
        this.thighs[i].position.y = seat;
        let thigh = stride + 0.152 * f + down * (1.679 - decline);
        let shin = -Math.max(0, Math.cos(a)) * f * (0.657 + 0.598 * walkSpeed) - 0.067 - 0.236 * down;
        if (down > 0) {
          const upper = 0.414,
            lower = 0.405;
          const reach = upper * Math.sin(thigh) + lower * Math.sin(thigh + shin);
          const drop = upper * Math.cos(thigh) + lower * Math.cos(thigh + shin);
          const floor = ridingLevel(p, p.x, p.z - reach * Math.cos(yaw)) - ridingLevel(p);
          const room = seat - floor - 0.076 - 0.058 * Math.max(0, Math.sin(thigh + shin));
          if (drop > room) {
            const bend = -Math.acos(
              clamp((reach * reach + room * room - upper * upper - lower * lower) / (2 * upper * lower), -1, 1),
            );
            const weight = clamp(down * 5);
            thigh = mix(
              thigh,
              Math.atan2(reach, room) - Math.atan2(lower * Math.sin(bend), upper + lower * Math.cos(bend)),
              weight,
            );
            shin = mix(shin, bend, weight);
          }
        }
        this.thighs[i].rotation.x = thigh;
        this.shins[i].rotation.x = shin;
      }
    }
  }
}
