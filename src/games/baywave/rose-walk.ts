import { bistro } from "./lilac-court";
import { Grounds } from "./grounds";
import { Fx, Kit, tone, type V } from "./kit";
import { TAU, dice, roseCourt } from "./map";
import { type Scenery } from "./scenery";
import { glazing } from "./glasshouse";
import { hangingRose, driftingPetals } from "./rose-lights";
import { RoseVines } from "./rose-vines";

const { PI, sin, cos } = Math;
const fir = 0x15534b,
  ink = 0x193345,
  leaf = 0x32816d,
  honey = 0xffcd75;
const gold = 0xc9914d,
  chalk = 0xffedce,
  bloom = 0xff7081;
const rise = 3.189,
  outer = 6.812,
  span = outer * Math.tan(PI / 8);
const ceiling = 5.914,
  pier = outer / Math.cos(PI / 8);

function column(k: Kit, x: number, z: number) {
  k.post(x, 0.011, z, 0.381, 0.627, 0xe6c69b, Fx.limestone, 8, 0.316);
  k.post(x, 0.593, z, 0.312, 0.183, gold, Fx.bronze, 8);
  k.post(x, 0.756, z, 0.274, 0.219, ink, Fx.paint, 8, 0.149);
  k.post(x, 0.965, z, 0.155, rise - 0.772, fir, Fx.paint, 10, 0.113);
  k.post(x, rise - 0.046, z, 0.137, 0.34, fir, Fx.paint, 8, 0.297);
  k.post(x, rise + 0.284, z, 0.318, 0.071, gold, Fx.chrome, 8);
  for (const h of [0.913, 1.304, rise - 0.096]) {
    k.post(x, h, z, 0.177, 0.067, gold, Fx.chrome, 8);
    k.post(x, h + 0.067, z, 0.164, 0.028, honey, Fx.lamp, 8);
  }
}

function arch(k: Kit, high: number, round: boolean) {
  const height = high - rise;
  const at = (t: number, h: number, z: number): V => [span * cos(PI * t), rise + h * sin(t * PI), z];
  for (let j = 0; j < 24; j++) {
    for (const [r, offset, c, fx] of [
      [0.078, 0, fir, Fx.paint],
      [0.031, 0.128, honey, Fx.lamp],
      [0.039, 0.341, gold, Fx.chrome],
    ]) {
      k.rod(at(j / 24, height + offset, 0), at((j + 1) / 24, height + offset, 0), r, c, fx, 6, r, false);
    }
    if (j % 2 === 0) k.rod(at(j / 24, height, 0), at((j + 1) / 24, height + 0.34, 0), 0.037, leaf, Fx.paint, 5);
    else k.rod(at(j / 24, height + 0.34, 0), at((j + 1) / 24, height, 0), 0.035, leaf, Fx.paint, 5);
  }
  for (const d of [-1, 1]) {
    k.rod([d * span, rise - 0.531, 0], [d * (span - 0.519), rise + 0.931, 0], 0.061, fir, Fx.paint, 6);
    k.ring(d * (span - 0.235), rise + 0.339, 0, 0.182, 0.034, gold, Fx.chrome, 10);
    if (round) {
      k.box(d * span, 4.614, 0, 0.118, 2.592, 0.138, fir, Fx.paint);
      k.box(d * span, 5.488, 0, 0.31, 0.711, 0.324, ink);
      for (let j = 0; j < 4; j++) {
        const a = (2 + j) / 16;
        const x = d * span * cos(PI * a),
          y = rise + (height + 0.38) * sin(PI * a);
        k.box(x, (y + ceiling) / 2, 0, 0.059, ceiling - y, 0.071, leaf);
      }
    }
  }
  k.post(0, high - 0.431, 0, 0.011, 0.372, gold, Fx.chrome, 6);
  k.oval(0, high - 0.48, 0, 0.237, 0.327, 0.241, chalk, Fx.lamp, 10, 6);
  k.post(0, high - 0.403, 0, 0.163, 0.136, gold, Fx.chrome, 10, 0.052);
  k.post(0, high - 0.676, 0, 0.037, 0.086, gold, Fx.chrome, 8, 0.106);
}

function gazebo(vines: RoseVines) {
  const { g } = vines,
    glass = new Kit();
  const shell = (a: number, v: number): V => {
    const h = (v * PI) / 2;
    const r = (pier + 0.337) * cos(h);
    return [r * sin(a), ceiling + 4.276 * sin(h) + 0.286 * sin(h * 2) * cos(a * 8), r * cos(a)];
  };
  for (let j = 0; j < 8; j++) {
    const a = (j * PI) / 4;
    const x = pier * sin(a + PI / 8),
      z = pier * cos(a + PI / 8);
    g.solid(x, z, 0.781, 0.781, 5.91);
    g.draw((k) => {
      column(k, x, z);
      k.local(0, 0, 0, a, () =>
        k.local(0, 0, outer, 0, () => {
          arch(k, ceiling - 0.436, true);
          k.box(0, ceiling, 0, 2 * span + 0.111, 0.292, 0.433, fir);
          k.box(0, ceiling + 0.089, 0.236, 2 * span + 0.184, 0.089, 0.073, gold, Fx.chrome);
          k.box(0, ceiling - 0.11, 0.234, 2 * span + 0.169, 0.047, 0.056, honey, Fx.lamp);
        }),
      );
    });
    if (j % 2 === 1)
      vines.strand(
        (t) => [x + 0.21 * sin(t * TAU * 3), 0.757 + t * 3.763, z + 0.215 * cos(t * TAU * 3)],
        14,
        (j + 1) % 3,
        0.537,
      );
    else g.lamp(x, z, 9.272, honey, 0.41);
  }
  const pt = (j: number, i: number) => shell((j * TAU) / 48, i / 11);
  g.draw((k) => {
    for (let j = 0; j < 48; j++) {
      for (let i = 0; i < 11; i++) {
        const a = pt(j, i),
          b = pt(j + 1, i),
          u = pt(j, i + 1),
          v = pt(j + 1, i + 1);
        if (i > 8 || i === 0 || i === 3) {
          const c = i === 0 ? fir : i > 8 ? bloom : j % 2 === 0 ? 0xe16c79 : 0xffb470;
          const fx = i === 0 ? Fx.bronze : Fx.lamp;
          k.quad(a, b, v, u, c, fx);
          k.quad(u, v, b, a, c, fx);
        } else glass.quad(a, b, v, u, 0xffefe2);
        if (i === 0 || i === 1 || i === 3 || i === 4 || i === 7 || i === 9)
          k.rod(a, b, 0.042, i === 3 ? gold : fir, Fx.paint, 5, 0.042, false);
        const r = j % 6 === 3 ? 0.102 : 0.032;
        k.rod(a, u, r, j % 6 === 3 ? leaf : gold, Fx.chrome, 6, r, false);
      }
      if (j % 6 === 3) k.rod(pt(j, 0), [xAt(j, 0), ceiling - 0.141, xAt(j, 1)], 0.141, fir, Fx.paint, 7);
    }
    k.post(0, 10.037, 0, 0.823, 0.497, fir, Fx.paint, 16, 0.411);
    k.post(0, 10.473, 0, 0.396, 0.272, gold, Fx.chrome, 14, 0.091);
    k.oval(0, 10.856, 0, 0.471, 0.444, 0.471, chalk, Fx.lamp, 10, 7);
  });
  g.solid(0, 0, 13.613, 13.608, 4.346, ceiling);
  glazing(g, glass);
  function xAt(j: number, z: number) {
    return pier * (z ? cos((j * TAU) / 48) : sin((j * TAU) / 48));
  }
}

function trellis(vines: RoseVines, d: number) {
  const g = vines.g,
    high = 4.924;
  for (let j = 1; j <= 3; j++) {
    const z = d * (outer + 0.849 + j * 3.952),
      gap = j === 1 ? 4.801 : 3.952;
    const color = (j + (d === 1 ? 0 : 2)) % 4;
    g.draw((k) => k.local(0, 0, z, 0, () => arch(k, high, false)));
    for (const sign of [-1, 1]) {
      const x = sign * span;
      g.solid(x, z, 0.767, 0.767, 3.726);
      g.draw((k) => {
        column(k, x, z);
        k.box(x, rise + 0.196, z - d * 0.5 * gap, 0.138, 0.114, gap, leaf);
        k.box(x, rise + 0.254, z - d * 0.5 * gap, 0.134, 0.046, gap, honey, Fx.lamp);
        const join = j === 1;
        for (const p of [0.329, 0.781]) {
          const r = span * cos((PI * p) / 2);
          const y = rise + (high - rise) * sin((PI * p) / 2);
          k.rod(
            [sign * r, y, z],
            [sign * r, y + (join ? 0.554 * sin((PI * p) / 2) : 0), z - d * gap],
            0.054,
            fir,
            Fx.paint,
            6,
          );
        }
      });
      vines.strand(
        (t) => [x + 0.238 * sin(t * TAU * 3), 0.771 + t * 2.557, z + 0.228 * cos(t * TAU * 3)],
        10,
        color,
        0.454,
      );
      vines.strand(
        (t) => [x + sign * 0.086 * sin(t * TAU), rise + 0.229 - 0.681 * sin(t * PI), z - d * t * gap],
        12,
        (color + 1) % 4,
        0.537,
      );
    }
    vines.strand(
      (t) => [span * cos(t * PI), rise + 0.159 + (high - rise + 0.14) * sin(t * PI), z + 0.111 * sin(t * TAU * 4)],
      23,
      color,
      0.617,
    );
    if (j % 2 === 1) g.lamp(0, z, 6.341, 0xffce8e, 0.653);
  }
}

function pavement(g: Grounds) {
  const rose = 0xbe395d;
  g.draw((k) => {
    for (let j = 0; j < 4; j++) {
      const end = j % 2 === 1 ? 22.394 : 20.816;
      const l = end - 5.001;
      k.local(0, 0, 0, (j * PI) / 2, () => {
        k.flat(0, 0.017, end - l * 0.5, 6.673, l, 0x8f5b55, Fx.cobble);
        k.flat(0, 0.026, end - l * 0.5, 5.198, l, 0xeabc99, Fx.tile);
        for (const d of [-1, 1]) {
          k.flat(d * 2.214, 0.037, end - l * 0.5, 0.189, l, rose, Fx.marble);
          k.flat(d * 2.012, 0.044, end - l * 0.5, 0.063, l, gold, Fx.chrome);
          for (let i = 0; i < 12; i++) {
            const z = end - 0.516 - i * 1.169;
            k.local(1.719 * d, 0.038, z, PI / 4, () => {
              k.flat(0, 0, 0, 0.271, 0.271, rose, Fx.marble);
              k.flat(0, 0.004, 0, 0.159, 0.159, chalk, Fx.marble);
            });
          }
        }
      });
    }
    k.post(0, -0.063, 0, 7.813, 0.11, fir, Fx.marble, 64);
    k.post(0, -0.032, 0, 7.572, 0.085, 0xe9bf9a, Fx.tile, 64);
    k.post(0, -0.037, 0, 5.379, 0.096, rose, Fx.marble, 64);
    k.post(0, -0.021, 0, 5.098, 0.084, 0x3c6362, Fx.marble, 64);
    for (let j = 0; j < 16; j++)
      k.local(0, 0, 0, (j * PI) / 8, () => {
        const s = j % 2 === 0;
        const r = s ? 4.883 : 3.994;
        k.quad([0, 0.068, r], [0.446, 0.068, 2.263], [0, 0.068, 0.771], [-0.446, 0.068, 2.263], gold, Fx.marble);
        k.quad(
          [0, 0.073, r - 0.233],
          [0.36, 0.073, 2.265],
          [0, 0.073, 0.91],
          [-0.36, 0.073, 2.265],
          s ? bloom : 0xf7dfad,
          Fx.marble,
        );
        k.flat(0, 0.069, 5.248, 0.187, 0.209, honey, Fx.lamp);
        k.flat(0, 0.061, 5.836, 0.047, 0.883, fir, Fx.marble);
        k.flat(0, 0.064, 7.642, 0.174, 0.121, chalk, Fx.lamp);
      });
    k.post(0, 0.036, 0, 1.644, 0.042, gold, Fx.marble, 48);
    k.post(0, 0.041, 0, 1.55, 0.043, rose, Fx.marble, 48);
    for (let j = 0; j < 8; j++)
      k.local(0, 0, 0, (PI * j) / 4, () => {
        k.oval(0, 0.084, 0.786, 0.671, 0.011, 1.213, chalk, Fx.marble, 11, 4, 0, 0.194);
      });
    k.post(0, 0.067, 0, 0.437, 0.027, gold, Fx.lamp, 16);
  });
  const c = g.s.city;
  c.promenade(g.x, 25.378, g.x, 65.11, 4.123, 1.26);
  c.promenade(g.x - 26.191, g.z, g.x + 25.557, g.z, 4.194, 1.26);
}

function beds(vines: RoseVines) {
  const { g } = vines,
    r = dice(412931);
  function planter(x: number, z: number, turn: boolean, kind: number) {
    const l = 8.213,
      w = 2.358;
    g.solid(x, z, turn ? w : l, turn ? l : w, 1.426);
    g.draw((k) =>
      k.local(x, 0, z, turn ? PI / 2 : 0, () => {
        k.box(0, 0.307, 0, l, 0.591, w, 0xb97651, Fx.brick);
        k.box(0, 0.195, 0, l + 0.048, 0.078, w + 0.049, leaf, Fx.paint);
        k.box(0, 0.594, 0, l + 0.154, 0.116, w + 0.169, 0xe1c796, Fx.limestone);
        k.box(0, 0.505, 0, l + 0.053, 0.047, w + 0.058, honey, Fx.lamp);
        k.flat(0, 0.663, 0, l - 0.342, w - 0.376, 0x5a4c2c, Fx.grass);
        for (let i = 0; i < 9; i++) {
          const px = (i - 4) * 0.838;
          k.oval(px, 0.794, 0, 1.624, 1.038, 1.934, tone(0x35723b, 0.846 + 0.261 * r()), Fx.leaf, 8, 5);
        }
        for (const d of [-1, 1]) {
          const x = d * (l * 0.5 - 0.131);
          k.post(x, 0.566, 0, 0.153, 1.137, fir, Fx.lacquer, 8, 0.081);
          k.oval(x, 1.739, 0, 0.352, 0.411, 0.352, chalk, Fx.lamp, 8, 5);
          k.post(x, 1.864, 0, 0.227, 0.137, gold, Fx.chrome, 10, 0.046);
        }
      }),
    );
    for (let i = 0; i < 17; i++)
      for (let j = -1; j <= 1; j++) {
        const u = (i - 8) * 0.428 + r() * 0.271 - 0.129,
          v = j * 0.625 + (r() - 0.5) * 0.37;
        const y = 1.208 - 0.201 * j * j + 0.319 * r();
        const px = x + (turn ? v : u),
          pz = z + (turn ? u : v);
        vines.green(px, y - 0.116, pz, 0.639 + 0.242 * r(), r() * TAU);
        vines.flower(px, y + 0.147, pz, 0.176 + r() * 0.117, r() > 0.864 ? (kind + 1) % 4 : kind, 1.163);
      }
  }
  for (const s of [-1, 1]) {
    trellis(vines, s);
    for (const d of [-1, 1]) {
      const kind = (s > 0 ? 2 : 0) + (d > 0 ? 1 : 0);
      planter(d * 15.354, s * 5.594, false, kind);
      planter(d * 5.812, s * 15.327, true, (kind + 2) % 4);
      const x = 16.965 * d,
        z = 16.729 * s;
      g.tree(x, z, s > 0 ? 8.521 : 7.812, kind === 1 || kind === 2 ? 4 : 6);
      g.planter(x, z, 3.165, 3.291, fir, true);
      g.draw((k) => {
        k.flat(d * 14.466, 0.018, s * 14.673, 8.726, 8.472, 0xc09a82, Fx.cobble);
        k.post(13.695 * d, -0.037, 13.312 * s, 2.596, 0.061, 0x944e51, Fx.marble, 28);
        k.post(13.695 * d, -0.034, 13.312 * s, 2.437, 0.062, 0xf3c4a1, Fx.tile, 28);
      });
      bistro(g, 13.695 * d, 13.312 * s, 32761 + kind * 329);
      g.post(18.281 * d, 11.647 * s, fir, chalk, 4.132);
      g.seat(x - d * 1.249, s * 3.529, s > 0 ? PI : 0);
      if (s * d > 0) g.sitter(x - d * 1.249, s * 3.529, s > 0 ? PI : 0);
    }
    const q = g.s.city;
    q.promenade(g.x - 21.173, g.z + s * 9.211, g.x + 21.647, g.z + s * 9.211, 2.57, 1.28);
    q.promenade(g.x + s * 9.211, g.z - 21.136, g.x + s * 9.211, g.z + 21.927, 2.57, 1.28);
  }
  g.guest(4.946, 4.811, 0.822, 0.065, "camera");
  g.guest(-4.815, -4.348, -2.375, 0.062, "admire");
  g.guest(-4.639, -3.409, -1.937, 0.058);
  g.guest(3.763, -16.271, 1.613, 0.04, "camera");
  g.guest(-11.541, 3.245, -2.71, 0.042, "admire");
}

export function roseWalk(s: Scenery) {
  const g = new Grounds(s, roseCourt.x, roseCourt.z);
  const vines = new RoseVines(g);
  pavement(g);
  gazebo(vines);
  beds(vines);
  vines.finish();
  const lights = hangingRose(g),
    petals = driftingPetals(g);
  g.finish(384);
  return (t: number) => {
    lights(t);
    petals(t);
  };
}
