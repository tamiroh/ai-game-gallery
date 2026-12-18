import type { Grounds } from "./grounds";
import { Fx, type Kit, type V } from "./kit";
import { TAU } from "./map";
import { raisedLetters } from "./raised-letters";

const { cos, sin, PI } = Math;
const red = 0xd64234,
  blue = 0x3052a7,
  white = 0xf4e7bd,
  navy = 0x303b55,
  sun = 0xfdb53d,
  orange = 0xf6782b;

function medallion(k: Kit) {
  for (const [r, h, c] of [
    [3.824, 0.034, navy],
    [3.707, 0.04, white],
    [3.612, 0.045, red],
    [3.426, 0.052, navy],
    [2.809, 0.06, sun],
    [2.657, 0.067, navy],
  ]) {
    k.post(0, 0.022, 0, r, h - 0.022, c, Fx.tile, 56);
  }
  for (let j = 0; j < 28; j++) {
    k.local(0, 0, 0, (j * TAU) / 28, () => {
      k.local(0, 0, 3.106, PI / 4, () => k.flat(0, 0.074, 0, 0.272, 0.272, j % 2 ? sun : white, Fx.tile));
    });
  }
  const ray = (i: number): V => {
    const r = i % 2 ? 1.314 : i % 4 ? 1.936 : 2.621;
    return [r * sin((i * PI) / 6), 0.075, r * cos((i * PI) / 6)];
  };
  for (let j = 0; j < 12; j++) k.tri([0, 0.075, 0], ray(j), ray(j + 1), j % 2 ? sun : white, Fx.tile);
  k.post(0, 0.064, 0, 1.014, 0.016, red, Fx.track, 32);
  k.post(0, 0.072, 0, 0.876, 0.014, orange, Fx.track, 32);
  for (const d of [-1, 1]) {
    k.flat(0, 0.091, 0, d > 0 ? 1.789 : 0.066, d > 0 ? 0.066 : 1.789, navy, Fx.paint);
    const p = (i: number): V => {
      const a = (i * PI) / 14;
      return [d * (0.203 + 0.321 * sin(a)), 0.096, 0.863 * cos(a)];
    };
    for (let i = 0; i < 14; i++) k.rod(p(i), p(i + 1), 0.033, navy, Fx.satin, 5);
  }
}

function lanes(k: Kit) {
  for (const d of [-1, 1]) {
    const color = d < 0 ? red : blue;
    k.flat(d * 5.943, 0.022, 0, 8.494, 5.862, navy, Fx.stone);
    k.flat(d * 5.943, 0.026, 0, 8.494, 5.534, color, Fx.tile);
    k.flat(d * 5.943, 0.031, 0, 8.494, 4.58, white, Fx.tile);
    k.flat(d * 5.943, 0.036, 0, 8.494, 4.273, 0xc7936b, Fx.deck);
    for (const f of [-1, 1]) {
      for (let j = 0; j < 8; j++) {
        k.flat(d * (3.299 + j * 0.861), 0.04, f * 2.534, 0.447, 0.137, white, Fx.tile);
      }
      k.flat(f * 1.157, 0.049, d * 6.238, 0.129, 4.66, f < 0 ? red : blue, Fx.track);
    }
    k.flat(0, 0.046, d * 6.236, 2.381, 4.664, navy, Fx.track);
    for (let i = 0; i < 4; i++) {
      const v = d * (4.288 + i * 1.159);
      for (const h of [-1, 1]) {
        k.local(h * 0.313, 0.052, v, -h * d * 0.478, () =>
          k.flat(0, 0, 0, 0.808, 0.194, i % 2 ? white : sun, Fx.track),
        );
      }
    }
  }
  medallion(k);
}

function cooler(k: Kit) {
  k.box(0, 0.317, 0, 1.262, 0.571, 0.771, blue, Fx.panel);
  k.box(0, 0.616, 0, 1.32, 0.121, 0.833, white, Fx.porcelain);
  k.box(0, 0.105, 0, 1.293, 0.092, 0.808, navy, Fx.panel);
  k.box(0, 0.696, 0, 1.161, 0.038, 0.753, 0x73bec3, Fx.rubber);
  raisedLetters(k, "PEARL", 0, 0.336, 0.408, 0.151, white, 1.073);
  for (const d of [-1, 1]) {
    k.box(d * 0.687, 0.421, 0, 0.147, 0.099, 0.361, navy, Fx.rubber);
    for (const f of [-1, 1]) {
      const x = 0.338 * d + 0.093 * f,
        z = d * f * 0.199;
      k.post(x, 0.723, z, 0.106, 0.243, d === f ? orange : blue, Fx.lacquer, 9);
      k.post(x, 0.841, z, 0.113, 0.062, white, Fx.paint, 9);
      k.post(x, 0.963, z, 0.105, 0.08, white, Fx.paint, 9, 0.051);
      k.post(x, 1.04, z, 0.046, 0.064, navy, Fx.rubber, 8);
    }
  }
}

export function pearlPlaza(g: Grounds) {
  g.draw((k) => k.local(0, 0, -28.664, 0, () => lanes(k)));
  g.detail(-15.951, -16.13, 78, cooler);
  g.solid(-15.951, -16.13, 1.364, 0.779, 1.091);
  g.tree(-20.802, -36.294, 5.877, 2);
  g.tree(-19.775, -15.712, 7.673, 0);
  g.tree(19.982, -35.571, 7.722, 5);
  g.tree(21.689, -16.116, 7.681, 2);
  g.planter(-18.141, -15.816, 1.374, 3.731, blue, true);
  g.planter(19.556, -15.991, 1.27, 4.32, red, true);
  g.planter(12.447, -36.515, 7.639, 1.622, navy, true);
  g.seat(10.674, -35.126);
  g.seat(14.226, -35.126);
  g.sitter(14.444, -35.13);
  g.post(-20.547, -21.861, navy, 0xffb373, 4.327);
  g.post(20.334, -22.274, navy, 0xbffcfc, 4.707);
  g.post(17.359, -36.091, navy, 0xa8dfff, 4.719);
  g.guest(-8.422, -24.056, 1.913, 0.024);
  g.guest(9.742, -23.123, -1.193, 0.027, "camera");
  g.guest(9.552, -33.177, -2.366, 0.03, "admire");
  g.guest(-4.651, -34.373, 2.024, 0.02);
}
