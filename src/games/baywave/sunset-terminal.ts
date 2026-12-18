import { Grounds } from "./grounds";
import { Fx, type Kit } from "./kit";
import { TAU } from "./map";
import { cream, vending, type Scenery } from "./scenery";
import { badge } from "./signs";

const { PI } = Math;
const navy = 0x222e52,
  ice = 0xaef0e8,
  red = 0xee5834,
  bronze = 0xe8ad54,
  light = 0xffd992,
  glass = 0x2d7290;
function controlTower(g: Grounds) {
  g.draw((k) => {
    k.post(0, -0.201, 0, 3.214, 6.39, cream, Fx.panel, 16);
    k.post(0, 5.93, 0, 3.264, 2.45, navy, Fx.panel, 16, 2.48);
    k.post(0, 7.77, 0, 3.046, 0.26, red, Fx.paint, 16);
    k.post(0, 8.009, 0, 2.922, 1.071, cream, Fx.tile, 16, 4.639);
    k.post(0, 9.042, 0, 4.796, 0.196, navy, Fx.paint, 16);
    k.post(0, 9.267, 0, 4.771, 0.126, ice, Fx.lamp, 16);
    k.post(0, 9.42, 0, 4.5, 0.437, red, Fx.panel, 16, 3.626);
    k.post(0, 9.83, 0, 3.624, 2.98, glass, Fx.glass, 16, 4.416);
    k.post(0, 12.73, 0, 4.82, 0.368, cream, Fx.paint, 16);
    k.post(0, 13.001, 0, 4.853, 0.174, navy, Fx.paint, 16);
    k.post(0, 13.163, 0, 4.725, 0.17, red, Fx.paint, 16);
    k.post(0, 13.318, 0, 2.83, 0.209, cream, Fx.roof, 16, 2.676);
    for (let i = 0; i < 16; i++) {
      const a = (i * TAU) / 16;
      k.local(0, 0, 0, a, () => {
        k.rod([0, 9.779, 3.662], [0, 12.833, 4.497], 0.084, cream, Fx.paint, 5);
        if (i % 2 === 0) {
          k.post(0, 13.193, 4.496, 0.046, 0.36, navy, Fx.paint, 6);
          k.oval(0, 13.533, 4.496, 0.213, 0.231, 0.211, 0xff3925, Fx.neon, 6, 4);
        }
        k.box(0, 3.446, 3.174, 0.117, 4.681, 0.144, red);
      });
    }
    for (const d of [1, -1]) {
      const x = d * 1.467;
      k.post(x, 13.447, -0.591, 0.127, 3.817, navy, Fx.chrome, 6, 0.056);
      k.post(x, 17.171, -0.591, 0.081, 0.439, red, Fx.neon, 6);
    }
    k.post(0, 13.385, 0.745, 0.577, 1.68, navy, Fx.paint, 12, 0.47);
    k.post(0, 14.914, 0.745, 0.61, 0.739, light, Fx.lamp, 12);
    k.post(0, 15.593, 0.745, 0.693, 0.177, red, Fx.paint, 12, 0.313);
  });
  g.structure(0, 0, 6.35, 6.351, 13.378);
  g.lamp(0, 0, 13.552, light, 0.32);
}
export function suitcase(k: Kit, x: number, z: number, c: number, a: number) {
  k.local(x, 0.042, z, a, () => {
    k.box(0, 0.454, 0, 0.561, 0.691, 0.336, c, Fx.paint);
    k.box(0, 0.471, 0, 0.201, 0.678, 0.371, navy, Fx.paint);
    for (const d of [-1, 1]) {
      k.post(0.136 * d, 0.778, -0.124, 0.019, 0.421, 0xbecad7, Fx.chrome, 5);
      k.box(0.177 * d, 0.449, 0, 0.04, 0.706, 0.387, bronze, Fx.chrome);
      for (const j of [-1, 1]) k.oval(0.173 * d, 0.094, j * 0.117, 0.089, 0.127, 0.126, navy, Fx.rubber, 6, 4);
    }
    k.box(0, 1.194, -0.124, 0.337, 0.054, 0.087, navy);
    k.box(0.223, 0.674, 0.193, 0.097, 0.155, 0.04, cream, Fx.paint, 0, 0, -0.231);
  });
}

function capsule(k: Kit, x: number, y: number, z: number, r: number, d: number, h: number, c: number, fx = Fx.paint) {
  k.box(x, y + h * 0.5, z, r * 2, h, d, c, fx);
  for (const sign of [-1, 1]) k.post(x, y + 0.003, z + sign * d * 0.5, r, h - 0.007, c, fx, 24);
}
function departures(g: Grounds) {
  g.draw((k) => {
    k.flat(0, 0.042, 0, 18.02, 27.64, 0xa98568, Fx.tile);
    for (const d of [-1, 1]) {
      k.flat(8.61 * d, 0.05, 0, 0.254, 27.057, cream, Fx.marking);
      k.flat(0, 0.05, 13.536 * d, 17.453, 0.258, cream, Fx.marking);
    }
    for (const [rise, r, h, color] of [
      [5.223, 7.166, 0.214, navy],
      [5.416, 7.531, 0.159, light],
      [5.55, 7.57, 0.668, cream],
      [6.181, 7.671, 0.248, red],
      [6.449, 7.594, 0.167, navy],
      [6.584, 6.971, 0.236, cream],
    ]) {
      capsule(k, 0, rise, 0, r, 12, h, color);
    }
    for (const d of [-1, 1]) {
      const pos = d * 6.541;
      k.local(pos, 6.746, 0.641, (d * PI) / 2, () => {
        k.box(0, 1.537, 0, 7.93, 3.426, 0.359, navy);
        badge(k, 0, 1.537, 0.184, 7.638, 3.142, "fly");
        for (const sign of [-1, 1]) {
          for (let j = 0; j < 3; j++) {
            const v = sign * (4.174 + (0.88 - 0.18 * j));
            k.box(v, 1.991 - j * 0.497, 0, 2.341 - 0.384 * j, 0.233, 0.264, red);
            k.box(v, 1.988 - j * 0.497, 0.14, 2.272 - 0.384 * j, 0.092, 0.057, light, Fx.lamp);
          }
          k.rod([sign * 3.747, 0.014, -2.774], [sign * 3.747, 2.676, -0.171], 0.077, navy, Fx.paint, 6);
        }
      });
      for (const side of [-1, 1]) {
        const x = d * 4.583,
          z = side * 8.188;
        k.post(x, 0, z, 0.259, 5.377, red, Fx.paint, 12, 0.236);
        k.post(x, 0, z, 0.399, 0.817, navy, Fx.panel, 12, 0.311);
        k.post(x, 0.814, z, 0.317, 0.093, bronze, Fx.chrome, 12);
        k.post(x, 4.521, z, 0.258, 0.763, cream, Fx.paint, 12, 0.819);
        k.box(d * 3.851, 5.209, side * 4.82, 0.281, 0.106, 6.87, light, Fx.lamp);
      }
    }
    for (let i = 0; i < 15; i++) {
      k.box(0, 5.156, (i - 7) * 1.458, 9.08, 0.177, 0.113, 0xa8673d, Fx.deck);
    }
  });
  for (const d of [-1, 1]) {
    for (const v of [-1, 1]) g.solid(d * 4.583, v * 8.188, 0.671, 0.672, 5.336);
    g.lamp(2.166, d * 5.744, 10.3, light, 0.657);
    g.seat(1.246, 5.915 * d, PI / 2);
    g.sitter(1.246, 5.915 * d, PI / 2);
    g.draw((k) => k.box(0.614, 0.664, d * 5.914, 0.311, 1.27, 2.551, navy, Fx.panel));
    g.solid(0.59, d * 5.914, 0.342, 2.552, 1.367);
  }
}

function concourse(g: Grounds) {
  g.draw((k) => {
    k.box(-5.046, 2.61, 1.442, 3.652, 5.329, 12.152, navy, Fx.panel);
    k.local(-3.203, 0, 1.233, PI / 2, () => {
      k.front(0, 2.41, 0, 11.257, 4.552, 0x6bada7, Fx.glass);
      for (let j = -4; j <= 4; j++) k.box(j * 1.243, 2.452, 0.046, 0.081, 4.9, 0.115, bronze, Fx.chrome);
      k.box(0, 4.544, 0.313, 11.621, 0.92, 0.754, cream);
      k.box(0, 4.061, 0.614, 11.167, 0.064, 0.173, light, Fx.lamp);
      for (const d of [-1, 1]) {
        k.box(d * 1.737, 2.978, 0.13, 3.366, 1.681, 0.139, navy);
        badge(k, d * 1.737, 2.978, 0.203, 3.239, 1.55, d < 0 ? "west" : "fly");
      }
      k.box(0, 0.567, 2.049, 6.517, 1.119, 0.772, red, Fx.panel);
      k.box(0, 1.149, 2.049, 6.687, 0.166, 0.901, cream);
      k.box(0, 0.308, 2.442, 6.417, 0.257, 0.034, navy);
      k.box(0, 0.891, 2.446, 6.437, 0.053, 0.04, light, Fx.lamp);
      for (const u of [-2.316, 1.973]) {
        k.box(u, 1.472, 2.103, 0.089, 0.517, 0.206, navy);
        k.box(u, 1.718, 2.102, 0.714, 0.486, 0.117, navy);
        k.box(u, 1.743, 2.04, 0.664, 0.413, 0.024, ice, Fx.lamp);
      }
    });
    vending(k, -2.62, 0, -3.694, PI / 2, true);
    vending(k, -2.62, 0, 6.022, PI / 2);
  });
  g.structure(-5.046, 1.442, 3.651, 12.151, 5.23);
  g.shop(-6.884, 1.497, 11.87, 2, -PI / 2, 0x205e5f);
  g.solid(-1.154, 1.233, 0.904, 6.692, 1.24);
  for (const z of [-3.694, 6.022]) g.solid(-2.62, z, 0.99, 1.221, 2.18);
  g.guest(-2.048, 0.365, -PI / 2);
  g.guest(0.111, 2.372, PI / 2);
  g.detail(0, 0, 64, (k) => {
    suitcase(k, 1.246, 7.486, red, 0.173);
    suitcase(k, 0.263, 2.912, bronze, -0.282);
    suitcase(k, 1.238, -4.337, 0x64a7ad, -0.402);
  });
  g.solid(0.234, 2.916, 0.512, 0.387, 0.974);
  for (const side of [-1, 1]) g.solid(1.232, 1.574 + side * 5.911, 0.56, 0.377, 0.918);
  g.guest(5.129, -4.064, -1.851);
  g.guest(6.31, -4.642, 0.991);
  g.planter(-2.077, 11.547, 5.726, 1.315, cream, true);
  g.planter(-2.421, -11.884, 4.744, 1.266, cream, true);
}

export function sunsetTerminal(s: Scenery) {
  const x = -176.347,
    z = 359.492;
  const g = new Grounds(s, x, z);
  departures(g);
  controlTower(new Grounds(s, x - 4.947, z - 8.017));
  concourse(g);
  const yard = new Grounds(s, -130, 360);
  yard.draw((k) => {
    for (const side of [-1, 1]) {
      const x = side * 12.756;
      k.flat(x, 0.038, 0, 0.186, 20.768, cream, Fx.marking);
      k.flat(x - side * 0.347, 0.038, 0, 0.133, 20.768, bronze, Fx.marking);
      for (let j = 0; j < 6; j++) {
        const z = side * 11.334,
          u = (j - 2.5) * 4.196;
        k.flat(u, 0.032, z, 3.058, 0.234, bronze, Fx.marking);
      }
    }
  });
  for (const z of [-6.303, 6.596]) {
    yard.post(-14.351, z, navy, light, 3.079);
    yard.post(11.183, z, navy, ice, 1.447);
  }
  for (const x of [-200.02, -192.392]) {
    for (const side of [-1, 1]) {
      g.planter(x - g.x, side * 8.289, 5.819, 2.554, navy, true);
      g.seat(x - g.x, side * 6.458, side > 0 ? PI : 0);
      g.post(x - g.x + 3.322, side * 8.296, navy, light, 4.274);
    }
  }
  s.city.promenade(-212.643, z, -187.841, z, 3.5);
  g.finish(592);
}
