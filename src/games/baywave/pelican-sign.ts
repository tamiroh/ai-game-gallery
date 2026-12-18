import { Fx, type Kit, tone } from "./kit";
import { star } from "./postcard";
import { raisedLetters } from "./raised-letters";
import { colors } from "./pelican-rail";
import { beak } from "./pelican-body";

const { white, cream, gold, lemon, teal, lagoon, navy, coral, copper, deep } = colors;
const { PI } = Math;

export function pelicanWing(k: Kit, d: number) {
  k.oval(d * 0.697, 0.089, 0.071, 1.517, 0.316, 1.127, white, Fx.lacquer, 13, 7, 0.057, d * 0.012, d * 0.141);
  k.oval(d * 1.172, 0.128, 0.077, 1.111, 0.251, 0.842, white, Fx.lacquer, 12, 6, 0.074, -d * 0.089, d * 0.029);
  for (let i = 0; i < 6; i++) {
    const n = i / 5;
    const x = d * (1.577 - 0.526 * n),
      z = -0.221 + 0.94 * n;
    k.oval(
      x,
      0.173 + n * 0.037,
      z,
      1.356 - 0.403 * n,
      0.166,
      0.348,
      i < 3 ? navy : deep,
      Fx.lacquer,
      11,
      5,
      0.094,
      -d * (0.113 + 0.867 * n),
      d * (0.217 + 0.096 * n),
    );
    k.oval(
      x * 0.796,
      0.21 + n * 0.026,
      z - 0.087,
      1.258 - 0.469 * n,
      0.203,
      0.367,
      i % 2 ? cream : white,
      Fx.lacquer,
      11,
      6,
      0.089,
      -d * (0.141 + 0.929 * n),
      d * 0.241,
    );
  }
}

export function mascot(k: Kit, c: number, flight = true) {
  k.oval(0, 0.519, 0.147, 1.284, 1.151, 1.93, white, Fx.lacquer, 18, 11, 0.285);
  k.oval(0, 0.751, -0.453, 1.003, 1.224, 1.016, white, Fx.lacquer, 16, 11, -0.374);
  k.oval(0, 0.894, -0.673, 1.107, 0.407, 0.873, c, Fx.lacquer, 14, 6, -0.333);
  for (const d of [-1, 1]) {
    k.oval(d * 0.341, 0.307, 0.877, 0.322, 0.146, 0.644, coral, Fx.lacquer, 10, 5, 0.084, 0.121 * d);
    k.oval(d * 0.224, 0.588, 0.988, 0.377, 0.166, 1.134, navy, Fx.lacquer, 11, 6, -0.186, 0.249 * d);
    k.oval(d * 0.167, 0.674, 1.032, 0.429, 0.183, 1.146, white, Fx.lacquer, 11, 6, -0.221, 0.191 * d);
    if (flight) k.local(0.371 * d, 0.693, -0.218, 0, () => pelicanWing(k, d));
  }
  k.oval(0, 0.68, -0.971, 0.326, 0.323, 0.108, copper, Fx.chrome, 12, 7);
  k.local(0, 0.684, -1.029, PI, () => star(k, 0, 0, 0, 0.118, lemon, Fx.lamp, 5));
  k.local(0, 0.227, 0, 0, () => beak(k, c));
}
export function crest(k: Kit) {
  k.oval(0, 0, 0, 14.331, 2.249, 0.593, coral, Fx.lacquer, 26, 12, 0, 0, 0, 0.343);
  k.oval(0, 0, 0.162, 14.146, 2.096, 0.584, gold, Fx.chrome, 26, 12, 0, 0, 0, 0.341);
  k.oval(0, 0, 0.256, 13.941, 1.913, 0.511, navy, Fx.lacquer, 26, 12, 0, 0, 0, 0.327);
  for (const d of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      const c = [teal, lagoon, cream][i],
        w = 3.272 + i * 0.516;
      const y = -0.362 + 0.411 * i,
        x = d * (7.617 + 0.173 * i);
      k.oval(x, y, 0, w, 0.417, 0.434, tone(c, 0.714), Fx.lacquer, 12, 6, 0, 0, d * 0.037, 0.451);
      k.oval(x, y, 0.071, w - 0.147, 0.316, 0.476, c, Fx.lacquer, 12, 6, 0, 0, d * 0.037, 0.476);
    }
    k.rod([5.846 * d, 0, 0.323], [5.846 * d, 0, 0.557], 0.726, coral, Fx.lacquer, 19);
    k.ring(5.846 * d, 0, 0.552, 0.68, 0.053, gold, Fx.chrome, 19);
    star(k, 5.846 * d, 0, 0.592, 0.552, lemon, Fx.lamp, 5);
  }
  raisedLetters(k, "PELICAN RUN", 0, 0.024, 0.532, 0.952, white, 0.947, Fx.lamp);
  for (let i = -8; i <= 8; i++) {
    for (const d of [-1, 1]) k.oval(i * 0.574, d * 0.813, 0.468, 0.101, 0.104, 0.082, lemon, Fx.lamp, 7, 4);
  }
}
