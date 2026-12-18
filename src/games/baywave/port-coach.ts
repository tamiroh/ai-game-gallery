import type { Grounds } from "./grounds";
import { Fx, type Kit } from "./kit";
import { raisedLetters } from "./raised-letters";
import { cream, iron } from "./scenery";
import { person } from "./citizens";
import { flyer } from "./architecture";

const { PI, sin, cos } = Math;
const red = 0x9f2526,
  creamLacquer = 0xffe9b9,
  teal = 0x104b49,
  amber = 0xd89039,
  dark = 0x212b3b,
  cedar = 0x803920,
  peach = 0xffb471;
const x = 12.016,
  z = -14.449;
function canopy(k: Kit) {
  for (let i = -6; i <= 6; i++) {
    const a = i * 0.111;
    k.box(4.14 * sin(a), 4.14 * cos(a) - 0.229, 0, 0.472, 0.141, 16.747, dark, Fx.roof, 0, 0, -a);
    k.box(4.036 * sin(a), 4.036 * cos(a) - 0.229, 0, 0.459, 0.133, 16.452, creamLacquer, Fx.woodgrain, 0, 0, -a);
    for (const d of [-1, 1]) {
      k.box(4.112 * sin(a), 4.112 * cos(a) - 0.229, d * 8.307, 0.462, 0.214, 0.167, amber, Fx.chrome, 0, 0, -a);
    }
  }
  k.box(0, 3.913, 0, 2.531, 0.483, 14.819, teal, Fx.panel);
  k.box(0, 4.169, 0, 2.864, 0.141, 14.996, dark, Fx.panel);
  for (let j = -2; j <= 2; j++) {
    const v = j * 3.211;
    k.post(0, 3.411, v, 0.084, 0.336, amber, Fx.chrome, 7);
    k.post(0, 3.297, v, 0.364, 0.27, amber, Fx.chrome, 13, 0.143);
    k.oval(0, 3.272, v, 0.556, 0.355, 0.554, 0xffd89e, Fx.lamp, 10, 7);
    for (const n of [-1, 1]) k.box(1.277 * n, 3.963, v, 0.276, 0.259, 2.687, 0x264261, Fx.glass);
  }
}
function portal(k: Kit) {
  for (const n of [-1, 1]) {
    k.box(1.844 * n, 1.564, 0, 1.273, 3.169, 0.226, red, Fx.lacquer);
    k.box(1.841 * n, 1.919, 0, 1.287, 1.321, 0.26, creamLacquer);
    k.box(1.843 * n, 1.966, 0, 0.89, 1.081, 0.297, teal);
    k.box(1.841 * n, 1.966, 0, 0.771, 0.944, 0.334, 0x224972, Fx.glass);
    k.box(1.19 * n, 1.446, 0, 0.123, 2.968, 0.299, amber, Fx.chrome);
    k.rod([1.842 * n, 0.698, 0.117], [1.842 * n, 0.698, 0.344], 0.253, dark, Fx.panel, 12);
    k.oval(1.842 * n, 0.698, 0.353, 0.387, 0.388, 0.114, 0xf22f19, Fx.lamp, 11, 6);
  }
  k.box(0, 3.044, 0, 4.128, 0.762, 0.231, red);
  k.box(0, 3.463, 0, 2.938, 0.396, 0.227, red);
  k.box(0, 3.687, 0, 1.984, 0.229, 0.213, red);
  k.box(0, 3.091, 0.167, 3.997, 0.794, 0.139, teal, Fx.panel);
  raisedLetters(k, "HIBIKI", 0, 3.088, 0.272, 0.519, cream, 1.166, Fx.lamp);
  k.box(0, 2.617, 0, 2.517, 0.141, 0.331, amber, Fx.chrome);
}
function wall(k: Kit) {
  for (const d of [-1, 1]) {
    const a = 4.854 * d;
    k.box(a, 0.648, 0, 6.518, 1.272, 0.196, red, Fx.lacquer);
    k.box(a, 2.866, 0, 6.528, 0.722, 0.196, red, Fx.lacquer);
    k.box(a, 1.888, 0, 6.526, 1.628, 0.261, creamLacquer);
    for (const h of [0.146, 1.052]) k.box(a, h, 0.04, 6.512, 0.094, 0.205, amber, Fx.chrome);
    for (let j = -1; j <= 1; j++) {
      const u = a + j * 2.032;
      for (const n of [-1, 1]) {
        k.box(u, 1.906, 0.134 * n, 1.872, 1.39, 0.097, teal, Fx.lacquer);
        k.box(u, 1.912, 0.188 * n, 1.748, 1.239, 0.041, n > 0 ? 0x225081 : 0x5d9da4, Fx.glass);
        k.box(u, 2.185, n * 0.21, 1.795, 0.072, 0.073, amber, Fx.chrome);
      }
    }
    k.box(a, 0.641, 0.139, 3.191, 0.651, 0.141, teal, Fx.lacquer);
    raisedLetters(k, d < 0 ? "PORT" : "LINE", a, 0.632, 0.253, 0.396, creamLacquer, 1.023);
    k.box(1.634 * d, 1.569, 0, 0.133, 3.131, 0.359, teal, Fx.lacquer);
    k.box(1.503 * d, 1.328, -0.013, 0.084, 2.651, 0.156, amber, Fx.chrome);
  }
  k.box(0, 2.977, 0, 3.379, 0.662, 0.221, red, Fx.lacquer);
  k.box(0, 2.692, 0, 3.153, 0.156, 0.374, amber, Fx.chrome);
  k.box(0, 2.936, 0.248, 2.13, 0.411, 0.411, teal);
  raisedLetters(k, "LOCAL", 0, 2.931, 0.467, 0.271, cream, 1.153, Fx.lamp);
}
function seats(k: Kit, id: number) {
  k.box(0, 0.232, 0, 5.921, 0.378, 0.674, cedar, Fx.woodgrain);
  k.box(0, 0.482, 0.052, 6.018, 0.176, 0.738, teal, Fx.lacquer);
  k.box(0, 0.857, -0.291, 6.041, 0.743, 0.152, teal, Fx.lacquer, -0.09);
  k.box(0, 1.183, -0.249, 6.057, 0.069, 0.223, cedar, Fx.woodgrain);
  k.box(0, 2.633, 0.022, 6.159, 0.117, 0.683, cedar, Fx.woodgrain);
  k.box(0, 2.771, 0.381, 6.164, 0.059, 0.068, amber, Fx.chrome);
  k.rod([-3.109, 2.964, 0.556], [3.109, 2.964, 0.556], 0.033, amber, Fx.chrome, 7);
  for (let j = -3; j <= 3; j++) {
    const u = 0.974 * j;
    k.box(u, 0.578, 0.084, 0.881, 0.029, 0.615, j % 2 ? 0xc03c2a : 0xbc3029, Fx.lacquer);
    k.post(u, 2.583, 0.556, 0.018, 0.411, cream, Fx.wicker, 6);
    k.ring(u, 2.482, 0.556, 0.119, 0.022, cream, Fx.porcelain, 12);
    if ((j + id + 7) % 5 === 0) {
      k.local(u, -0.184, 0.061, PI, () => person(k, 36281 + j * 17 + id * 101, "seated"));
    }
    if ((j + id + 5) % 3 === 0) {
      k.box(u, 2.879, -0.024, 0.834, 0.403, 0.431, j % 2 ? cedar : greenCase, Fx.wicker);
      k.box(u, 3.093, -0.051, 0.266, 0.086, 0.083, amber, Fx.chrome);
      for (const n of [-1, 1]) k.box(u + 0.26 * n, 2.881, -0.021, 0.074, 0.429, 0.458, iron, Fx.lacquer);
    } else flyer(k, u, 2.947, -0.354, 0.347, 0.461, (j + id * 4 + 5) % 24);
  }
  for (const d of [-1, 1]) {
    k.post(d * 3.009, 0.071, 0.393, 0.041, 2.872, amber, Fx.chrome, 7);
    k.rod([d * 3.009, 2.966, 0.556], [d * 3.009, 2.966, -0.241], 0.036, amber, Fx.chrome, 7);
    k.box(d * 3.007, 0.819, 0.052, 0.064, 0.136, 0.746, cedar, Fx.woodgrain);
  }
}
const greenCase = 0x337772;
export function portCoach(g: Grounds) {
  g.draw((k) =>
    k.local(x, 0, z, 0, () => {
      canopy(k);
      k.flat(0, 0.057, 0, 4.997, 16.377, 0xac6c3c, Fx.deck);
      for (const n of [-1, 1]) {
        k.local(0, 0, n * 8.052, n > 0 ? 0 : PI, () => portal(k));
        k.local(n * 2.431, 0, 0, (n * PI) / 2, () => wall(k));
        k.flat(n * 0.981, 0.061, 0, 0.033, 16.136, amber);
        for (const d of [-1, 1]) {
          k.box(n * 2.643, 0.129, d * 4.812, 0.131, 0.212, 6.481, iron);
          k.box(1.821 * d, 0.12, n * 8.209, 1.304, 0.211, 0.141, iron);
        }
      }
    }),
  );
  for (const n of [-1, 1]) {
    for (const d of [-1, 1]) {
      const v = z + 4.863 * d;
      g.solid(x + n * 2.397, v, 0.523, 6.586, 3.371);
      g.solid(x + 1.834 * n, z + d * 8.1, 1.341, 0.457, 3.289);
      g.solid(x + n * 1.738, v, 0.917, 6.104, 1.406);
      g.detail(x + n * 1.804, v, 96, (k) => seats(k, n + 2 * d + 3), (-n * PI) / 2);
    }
    g.lamp(x, z + n * 4.331, 8.338, peach, 0.816);
  }
  g.lamp(x, z, 8.684, 0xffdf96, 0.72);
}
