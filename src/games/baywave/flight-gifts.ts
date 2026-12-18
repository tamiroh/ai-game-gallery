import type { Scenery } from "./scenery";
import { Grounds } from "./grounds";
import { type Kit, Fx } from "./kit";
import { cap } from "./baseball";
import { jersey } from "./team-shop";
import { star } from "./postcard";
import { raisedLetters } from "./raised-letters";
import { person } from "./citizens";
import { colors } from "./pelican-rail";
import { flightShop } from "./coast-walk";

const { navy, deep, white, teal, copper, cream, gold, lemon, coral, red, ink } = colors;
const { PI } = Math;
const { x, z } = flightShop;
const shades = [coral, 0x308fc5, teal, gold, 0xea5d85, navy];
const wood = 0xc58052;
function cabin(k: Kit) {
  k.flat(0, 0.066, 1.165, 11.821, 10.416, 0xe5b474, Fx.tile);
  k.box(0, 0.036, 0, 9.872, 0.107, 6.075, 0xc48651, Fx.deck);
  k.box(0, 1.801, -2.892, 9.818, 3.586, 0.249, navy, Fx.siding);
  k.box(0, 1.703, -2.726, 9.349, 3.316, 0.088, wood, Fx.deck);
  k.box(0, 3.493, 0.628, 10.998, 0.288, 8.471, deep, Fx.siding);
  k.box(0, 3.614, 0.628, 11.183, 0.131, 8.715, gold, Fx.chrome);
  k.box(0, 3.859, 0.628, 11.047, 0.442, 8.59, teal, Fx.lacquer);
  k.box(0, 4.061, 0.634, 11.236, 0.122, 8.741, cream, Fx.lacquer);
  k.box(0, 4.189, 0.646, 10.931, 0.237, 8.564, red, Fx.lacquer);
  k.box(0, 4.328, 0.626, 10.444, 0.139, 8.022, coral, Fx.lacquer);
  for (let j = -3; j <= 3; j++) {
    k.box(j * 1.353, 3.329, 0.411, 0.123, 0.159, 7.634, gold, Fx.chrome);
    k.box(j * 1.353, 3.246, 0.442, 0.072, 0.036, 7.579, cream, Fx.lamp);
  }
  for (const d of [-1, 1]) {
    k.box(d * 4.824, 1.752, -0.074, 0.246, 3.496, 5.732, teal, Fx.siding);
    k.box(d * 4.661, 1.501, 0.021, 0.114, 2.959, 5.326, navy, Fx.panel);
    k.box(d * 4.806, 1.18, 2.864, 0.427, 2.39, 0.369, teal, Fx.panel);
    k.box(d * 4.812, 1.93, 2.876, 0.487, 3.163, 0.454, navy, Fx.panel);
    for (let i = 0; i < 3; i++) k.box(d * 4.811, 0.392 + i * 1.321, 2.876, 0.492, 0.121, 0.496, gold, Fx.chrome);
    k.local(d * 4.958, 0, -0.116, (d * PI) / 2, () => {
      k.box(0, 0.819, 0, 5.652, 1.184, 0.049, deep, Fx.panel);
      k.box(0, 2.217, 0.026, 3.981, 1.593, 0.181, cream, Fx.lacquer);
      k.box(0, 2.223, 0.086, 3.897, 1.41, 0.142, coral, Fx.lacquer);
      raisedLetters(k, "PELICAN", 0, 2.418, 0.171, 0.399, white, 1.181, Fx.paint);
      raisedLetters(k, "RUN", 0, 1.892, 0.171, 0.355, lemon, 1.12, Fx.lamp);
      for (const f of [-1, 1]) star(k, f * 1.211, 1.914, 0.173, 0.263, cream, Fx.lamp, 5);
    });
    k.local(0, 3.854, 0.641 + 4.236 * d, d > 0 ? 0 : PI, () => {
      k.oval(0, 0, 0.027, 8.784, 1.421, 0.378, lemon, Fx.chrome, 18, 8, 0, 0, 0, 0.339);
      k.oval(0, 0, 0.087, 8.469, 1.291, 0.401, navy, Fx.lacquer, 18, 8, 0, 0, 0, 0.303);
      raisedLetters(k, "FLIGHT GIFTS", 0, 0, 0.318, 0.561, white, 0.945, Fx.lamp);
      for (const f of [-1, 1]) star(k, f * 3.639, 0.021, 0.291, 0.373, gold, Fx.lamp, 5);
    });
  }
  for (let j = -9; j <= 9; j++) {
    k.oval(j * 0.561, 3.063, 4.749, 0.542, 0.814, 0.151, j % 2 ? cream : coral, Fx.silk, 8, 6, 0, 0, 0, 0.316);
    k.rod([j * 0.561, 3.086, 4.717], [j * 0.561, 3.193, 4.212], 0.053, navy);
  }
  k.local(0, 5.247, 0.412, PI * 0.823, () => k.scale(6.715, () => cap(k, coral)));
  k.local(0, 0, -3.039, PI, () => {
    k.box(-1.726, 1.422, 0, 1.548, 2.789, 0.127, deep, Fx.lacquer);
    k.box(-1.726, 1.401, 0.034, 1.329, 2.532, 0.154, wood, Fx.woodgrain);
    k.box(-1.72, 1.861, 0.089, 0.886, 0.891, 0.112, copper, Fx.chrome);
    k.front(-1.72, 1.882, 0.17, 0.79, 0.752, 0x6a9fa7, Fx.glass);
    k.box(-1.289, 1.113, 0.139, 0.263, 0.088, 0.102, gold, Fx.chrome);
    k.box(1.237, 1.586, 0.063, 3.216, 2.388, 0.168, teal, Fx.lacquer);
    k.rod([1.221, 1.626, 0.117], [1.221, 1.626, 0.283], 1.012, navy, Fx.lacquer, 18);
    star(k, 1.221, 1.626, 0.301, 0.871, lemon, Fx.lamp, 5);
  });
}

function toy(k: Kit, tint: number) {
  k.oval(0, 0.161, -0.001, 0.324, 0.334, 0.331, cream, Fx.paint, 10, 6);
  k.oval(0, 0.327, 0.061, 0.377, 0.339, 0.314, white, Fx.paint, 12, 7);
  k.oval(0, 0.338, 0.214, 0.239, 0.071, 0.219, gold, Fx.lacquer, 10, 5);
  k.oval(0, 0.307, 0.212, 0.201, 0.079, 0.207, 0xfd853b, Fx.paint, 8, 5);
  k.post(0, 0.227, 0.037, 0.157, 0.049, tint, Fx.paint, 10);
  for (const d of [-1, 1]) {
    k.oval(d * 0.099, 0.378, 0.181, 0.046, 0.058, 0.048, ink, Fx.lacquer, 7, 4);
    k.oval(d * 0.081, 0.031, 0.142, 0.101, 0.059, 0.222, coral, Fx.lacquer, 9, 5);
    k.oval(d * 0.146, 0.163, 0, 0.102, 0.18, 0.263, white, Fx.paint, 8, 6, -0.477);
  }
  k.oval(0, 0.465, 0.038, 0.283, 0.133, 0.291, tint, Fx.paint, 9, 5);
  k.oval(0, 0.448, 0.192, 0.201, 0.038, 0.149, navy, Fx.paint, 8, 5);
}
function stock(k: Kit) {
  k.box(0, 0.527, -1.367, 9.465, 1.066, 2.636, deep, Fx.siding);
  k.box(0, 0.642, -0.027, 9.439, 0.673, 0.161, teal, Fx.lacquer);
  k.box(0, 1.069, -0.392, 9.661, 0.16, 1.094, wood, Fx.deck);
  k.box(0, 0.987, 0.105, 9.367, 0.076, 0.136, gold, Fx.chrome);
  k.box(0, 0.234, 0.094, 9.433, 0.067, 0.098, cream, Fx.lamp);
  k.box(0, 0.619, 0.127, 4.216, 0.578, 0.155, navy, Fx.lacquer);
  raisedLetters(k, "PELICAN RUN", 0, 0.623, 0.216, 0.291, white, 1.08, Fx.chrome);
  for (const d of [-1, 1]) {
    star(k, d * 3.139, 0.584, 0.093, 0.274, gold, Fx.lamp, 5);
    for (let j = 0; j < 2; j++) {
      k.box(3.153 * d, 1.544 + j * 0.641, -2.249, 2.774, 0.066, 0.749, cream, Fx.deck);
    }
  }
}
function souvenir(k: Kit) {
  k.local(0.373, 0.089, -1.512, PI + 0.387, () => person(k, 53409, "stand", false, "agent"));
  k.box(-0.491, 1.268, -0.381, 0.786, 0.233, 0.517, navy, Fx.lacquer);
  k.box(-0.498, 1.458, -0.47, 0.684, 0.287, 0.328, cream, Fx.paint, -0.231);
  k.front(-0.497, 1.471, -0.257, 0.548, 0.169, 0x549897, Fx.lamp);
  k.box(-0.491, 1.258, -0.124, 0.733, 0.052, 0.018, gold, Fx.chrome);
  k.rod([-4.161, 2.951, -2.032], [4.162, 2.951, -2.032], 0.034, copper, Fx.chrome, 8);
  for (let j = -1; j <= 1; j++) {
    k.local(j * 1.023, 2.489, -1.974, 0, () => jersey(k, shades[j + 1], j + 3, true));
  }
  for (const d of [-1, 1]) {
    k.local(d * 4.423, 0, 1.326, -PI * 0.5 * d, () => {
      for (let j = 0; j < 4; j++) {
        k.box(0, 0.481 + j * 0.671, 0, 2.637, 0.101, 0.667, cream, Fx.deck);
        k.box(0, 0.473 + j * 0.671, 0.311, 2.637, 0.063, 0.089, gold, Fx.chrome);
      }
      for (let j = -1; j <= 1; j++) {
        const c = (j + d + 6) % 6;
        for (let n = 0; n < 4; n++)
          k.box(j * 0.829, 0.572 + n * 0.091, 0.036, 0.534, 0.089, 0.419, shades[(c + n) % 6], Fx.silk, 0, 0.083 * n);
        k.local(j * 0.823, 1.214, 0.086, -0.136, () => toy(k, shades[c]));
        k.local(j * 0.833, 2.034, 0.059, PI + 0.224, () => cap(k, shades[(c + 2) % 6]));
      }
      raisedLetters(k, "PIER GOODS", 0, 2.858, -0.129, 0.221, cream, 0.959, Fx.lamp);
    });
    for (let j = 0; j < 4; j++) {
      const c = (1 + j + d) % 6;
      k.local(d * (1.274 + j * 0.611), 1.161, -0.184, 0.123 * d, () => toy(k, shades[c]));
      k.local(d * (2.171 + j * 0.638), 2.389, -2.259, PI + 0.188 * d, () => cap(k, shades[c]));
      for (let n = 0; n < 4; n++)
        k.box(d * (2.17 + j * 0.638), 1.61 + n * 0.096, -2.23, 0.5, 0.093, 0.47, shades[(c + n) % 6], Fx.silk);
    }
  }
}

export function flightGifts(s: Scenery) {
  const g = new Grounds(s, x, z);
  g.draw((k) =>
    k.local(0, 0, 0, -PI / 2, () => {
      cabin(k);
      stock(k);
    }),
  );
  g.solid(1.389, 0, 3.024, 9.785, 3.489);
  for (const d of [-1, 1]) {
    g.solid(-1.42, d * 4.538, 3.061, 0.993, 3.467);
    g.lamp(-0.811, d * 2.987, 7.216, 0xffb365, 0.515);
  }
  g.solid(-0.623, 0, 8.316, 10.49, 1.023, 3.267);
  g.detail(0, 0, 66, souvenir, -PI / 2);
  g.guest(-1.407, 2.28, -1.817, 0.096);
  g.guest(-2.771, 2.876, -0.97, 0.099, "camera");
  g.finish(628);
}
