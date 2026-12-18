import { Grounds } from "./grounds";
import { Fx, type Kit, type V } from "./kit";
import { festivalGuest } from "./dance";
import { TAU, bandstand } from "./map";
import { cream, type Scenery } from "./scenery";
import { raisedLetters } from "./raised-letters";

const { sin, cos, PI } = Math;
const red = 0xb62921,
  golden = 0xfba845,
  ink = 0x242038,
  pine = 0x145357;
function sash(k: Kit) {
  k.box(0, 0.228, 4.039, 8.087, 0.311, 0.146, ink, Fx.lacquer);
  k.box(0, 0.396, 4.062, 8.096, 0.069, 0.178, golden, Fx.chrome);
  k.box(0, 3.299, 4.073, 8.14, 0.318, 0.201, pine, Fx.woodgrain);
  k.box(0, 3.179, 4.153, 8.251, 0.055, 0.172, 0xffc15b, Fx.lamp);
  k.rod([0, 1.771, 4.027], [0, 1.771, 4.172], 1.245, ink, Fx.lacquer, 32);
  k.ring(0, 1.771, 4.171, 1.167, 0.052, golden, Fx.chrome, 32);
  k.rod([0, 1.771, 4.15], [0, 1.771, 4.198], 1.062, red, Fx.lacquer, 28);
  const point = (a: number, r: number): V => [r * sin(a), 1.771 + r * cos(a), 4.21];
  for (let j = 0; j < 12; j++) {
    const a = (j * TAU) / 12;
    k.quad(
      point(a, 0.224),
      point(a + 0.227, 0.681),
      point(a, 0.985),
      point(a - 0.227, 0.681),
      j % 2 ? cream : golden,
      Fx.washi,
    );
  }
  k.rod([0, 1.771, 4.21], [0, 1.771, 4.232], 0.251, golden, Fx.chrome, 14);
  k.box(0, 4.131, 4.361, 8.92, 0.056, 0.057, golden, Fx.chrome);
  for (const d of [-1, 1]) {
    k.box(d * 3.972, 1.748, 4.016, 0.298, 3.359, 0.312, ink, Fx.woodgrain);
    for (const y of [0.562, 2.914]) k.box(d * 3.972, y, 4.016, 0.352, 0.136, 0.351, golden, Fx.chrome);
    for (let i = 0; i < 9; i++) {
      const a = i * 0.273;
      k.box(
        d * (1.713 + a * 0.894),
        1.636 + 0.288 * cos((i * PI) / 4),
        4.056,
        0.237,
        0.237,
        0.042,
        i % 2 ? golden : pine,
        Fx.paint,
        0,
        0,
        PI / 4,
      );
    }
  }
}
function eaves(k: Kit) {
  k.box(0, 8.126, 5.427, 11.084, 0.181, 0.318, ink, Fx.lacquer);
  k.box(0, 8.276, 5.559, 10.946, 0.075, 0.123, golden, Fx.chrome);
  k.box(0, 8.042, 5.621, 5.839, 0.881, 0.196, pine, Fx.lacquer);
  for (const d of [-1, 1]) {
    k.box(0, 8.046 + d * 0.412, 5.734, 5.921, 0.086, 0.106, red, Fx.lacquer);
    k.box(0, 8.046 + d * 0.37, 5.749, 5.918, 0.037, 0.102, golden, Fx.chrome);
    k.rod([d * 3.952, 6.345, 4.036], [d * 2.479, 8.148, 4.083], 0.161, red, Fx.woodgrain, 8);
    k.box(d * 3.991, 6.037, 3.992, 0.644, 0.216, 0.645, pine, Fx.lacquer);
    k.box(d * 3.991, 7.724, 3.991, 0.831, 0.188, 0.881, pine, Fx.lacquer);
    k.box(d * 3.991, 7.926, 3.991, 1.036, 0.229, 1.037, golden, Fx.chrome);
    k.box(d * 4.062, 8.411, 5.465, 2.863, 0.215, 0.237, ink, Fx.lacquer, 0, 0, d * 0.097);
  }
  raisedLetters(k, "BON ODORI", 0, 8.05, 5.757, 0.533, cream, 1.051, Fx.ricePaper);
  for (let i = -8; i <= 8; i++) {
    const dx = i * 0.599;
    k.box(dx, 8.362, 4.724, 0.131, 0.104, 1.643, red, Fx.woodgrain);
    if (i % 2 === 0) k.box(dx, 8.423, 5.47, 0.202, 0.219, 0.193, golden, Fx.chrome);
  }
  k.rod([5.495, 8.527, 5.495], [0.465, 11.831, 0.465], 0.094, golden, Fx.chrome, 7);
}
function danceFloor(k: Kit) {
  const p = (a: number, r: number, y = 0.036): V => [r * sin(a), y, r * cos(a)];
  for (let j = 0; j < 128; j++) {
    const a = (TAU * j) / 128,
      b = (TAU * (j + 1)) / 128;
    const band = (r: number, R: number, c: number, f = Fx.tile, y = 0.034) => {
      k.quad(p(a, r, y), p(a, R, y), p(b, R, y), p(b, r, y), c, f);
    };
    band(7.46, 17.911, 0xc57f56, Fx.deck);
    band(11.426, 12.421, red, Fx.cobble, 0.043);
    band(11.591, 12.249, pine, Fx.porcelain, 0.049);
    for (const r of [7.616, 11.291, 12.466, 17.626, 18.756, 22.44, 26.594])
      band(r, r + 0.081, cream, Fx.marking, 0.062);
    if (j % 2 === 0) {
      const t = a + TAU / 128;
      k.quad(
        p(t, 11.64, 0.066),
        p(t - 0.022, 11.911, 0.066),
        p(t, 12.194, 0.066),
        p(t + 0.022, 11.911, 0.066),
        golden,
        Fx.marking,
      );
      const f = (a: number, r: number) => p(a, r, 0.061);
      k.quad(f(t, 4.251), f(t - 0.046, 6.338), f(t, 6.942), f(t + 0.046, 6.338), j % 4 ? red : cream, Fx.marking);
    }
    if (j % 4 === 0)
      k.quad(p(a, 23.879), p(a - 0.058, 25.273), p(a, 26.4), p(a + 0.058, 25.273), j % 8 ? pine : 0xd95f42, Fx.cobble);
  }
}
export function yagura(s: Scenery) {
  const { x, z } = bandstand,
    g = new Grounds(s, x, z);
  g.draw((k) => {
    danceFloor(k);
    k.box(0, 8.053, 0, 8.128, 0.092, 8.128, 0x8b3b2e, Fx.woodgrain);
    for (let i = 0; i < 4; i++)
      k.local(0, 0, 0, (i * PI) / 2, () => {
        sash(k);
        eaves(k);
        k.box(0, 3.599, 4.373, 8.842, 0.136, 0.369, red, Fx.lacquer);
      });
  });
  for (let i = 0; i < 12; i++) {
    const angle = (TAU * (i + 0.5)) / 12,
      dx = sin(angle),
      dz = cos(angle);
    const u = 23.413 * dx,
      v = 23.413 * dz;
    g.detail(
      u,
      v,
      91,
      (k) => {
        k.post(0, 0.697, 0, 0.209, 0.211, golden, Fx.chrome);
        k.post(0, 1.171, 0, 0.158, 1.393, pine, Fx.lacquer);
        for (const y of [1.23, 2.479, 4.447, 5.993]) k.post(0, y, 0, 0.176, 0.097, golden, Fx.chrome);
        k.box(0, 4.378, 0, 1.651, 0.097, 0.134, red, Fx.woodgrain);
        for (const d of [-1, 1]) {
          k.box(d * 0.542, 3.611, 0, 0.824, 1.393, 0.091, d === 1 ? red : pine, Fx.washi);
          k.box(d * 0.542, 3.109, 0, 0.813, 0.093, 0.121, cream, Fx.washi);
          k.rod([d * 0.542, 3.747, 0.065], [d * 0.542, 3.747, -0.063], 0.268, cream, Fx.washi, 15);
          k.rod([d * 0.542, 3.747, 0.071], [d * 0.542, 3.747, -0.069], 0.139, golden, Fx.washi, 9);
        }
      },
      angle,
    );
    if (i % 3 === 1 || i === 5) continue;
    const a = angle + (i % 3 ? -0.131 : 0.131),
      r = 24.711;
    const fx = r * sin(a),
      fz = r * cos(a);
    g.detail(fx, fz, 95, (k) => k.local(0, 0.041, 0, 0, () => festivalGuest(k, (i + 1) % 4)), a);
    g.solid(fx, fz, 0.552, 0.574, 1.903);
    const b = angle + (i % 3 ? -0.185 : 0.185);
    g.guest(25.416 * sin(b), 25.416 * cos(b), b + (i % 3 ? 0.245 : -0.184), 0.039, i % 2 ? "camera" : "admire");
  }
  g.finish(283);
}
