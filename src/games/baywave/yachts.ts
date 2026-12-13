import * as T from "three";
import { Fx, Kit, type V, tone } from "./kit";
import { person } from "./citizens";
import { type Scenery } from "./scenery";

const chalk = 0xfff5d9,
  hullWhite = 0xe7e1d6,
  navy = 0x16324a,
  walnut = 0xb76b32,
  glass = 0x427189;
const ironGrey = 0x546577;
const nickel = 0xb2c0c6,
  brass = 0xd29a44,
  charcoal = 0x292e3b,
  teak = 0xc48c58;
const { sin, PI } = Math;
function shear(u: number, v: number, side: number): V {
  const stern = 1 - u;
  const width = 1.842 * Math.pow(1 - u ** 3.68, 0.876) * (1 - 0.367 * stern ** 3.3);
  const flare = 0.865 + 0.135 * v - 0.586 * (1 - v) ** 5;
  const rocker = 1.422 * u ** 4 + 0.18 * stern ** 5;
  const depth = -1.414 + rocker;
  const edge = 1.007 + 0.293 * u ** 3 + 0.137 * stern ** 4;
  return [11.919 * u - 5.958 - 1.283 * (1 - v) * u ** 3.38, depth + (edge - depth) * v, side * width * flare];
}
function hull(k: Kit, c: number) {
  const points = 32;
  const end = (p: V, dy: number): V => [p[0], p[1] + dy, p[2]];
  for (const side of [-1, 1]) {
    k.sheet(
      points,
      8,
      (u, v) => shear(side === 1 ? u : 1 - u, 0.738 * v, side),
      (_, v) => (v < 0.469 ? 0x64252b : c),
      Fx.paint,
      1,
    );
    for (let i = 0; i < points; i++) {
      const a = side > 0 ? i / points : (points - i) / points,
        b = a + side / points;
      const strip = (start: number, finish: number, col: number, fx = Fx.paint) => {
        k.quad(shear(a, start, side), shear(b, start, side), shear(b, finish, side), shear(a, finish, side), col, fx);
      };
      strip(0.738, 0.783, chalk);
      strip(0.783, 0.93, c);
      strip(0.93, 0.96, brass, Fx.chrome);
      strip(0.96, 1, hullWhite);
      const u = shear(a, 1, side),
        v = shear(b, 1, side);
      k.rod(u, v, 0.054, chalk, Fx.chrome, 6, 0.054, false);
      if (i % 2 === 0) k.rod(u, end(u, 0.642), 0.019, nickel, Fx.chrome, 5);
      for (const d of [0.32, 0.641])
        k.rod(end(u, d), end(v, d), d > 0.42 ? 0.021 : 0.012, nickel, Fx.chrome, 5, d > 0.42 ? 0.021 : 0.012, false);
    }
    for (let i = 0; i < 5; i++) {
      const [x, y, z] = shear(0.201 + i * 0.119, 0.853, side);
      k.oval(x, y, z, 0.72, 0.186, 0.112, charcoal, Fx.paint, 10, 5, 0, side * (i - 1.69) * 0.108, 0, 0.576);
      k.oval(
        x,
        y,
        z + side * 0.037,
        0.621,
        0.125,
        0.087,
        glass,
        Fx.glass,
        10,
        5,
        0,
        side * (i - 1.69) * 0.108,
        0,
        0.653,
      );
    }
  }
  k.sheet(
    points,
    6,
    (u, v) => {
      const a = shear(u, 1, 1);
      a[2] *= 1 - 2 * v;
      return a;
    },
    (_, v) => (v > 0.182 && v < 0.82 ? teak : chalk),
    Fx.deck,
    1,
  );
  for (let i = 0; i < 8; i++) {
    const a = i / 8,
      b = (i + 1) / 8;
    k.quad(shear(0, a, -1), shear(0, a, 1), shear(0, b, 1), shear(0, b, -1), i === 7 ? chalk : c);
  }
  k.box(-5.979, 0.931, 0, 0.192, 0.087, 2.489, walnut, Fx.panel);
  k.box(-5.885, 1.124, 0, 0.23, 0.137, 2.471, chalk);
  k.rod([-5.944, 1.723, -1.149], [-5.944, 1.723, 1.148], 0.024, nickel, Fx.chrome, 5);
  for (const side of [-1, 1]) {
    k.box(-5.831, 1.32, 0.997 * side, 0.187, 0.139, 0.243, side === 1 ? 0x39d49b : 0xf34b47, Fx.lamp);
    k.post(-4.426, 1.071, side * 1.308, 0.069, 0.207, charcoal, Fx.chrome, 6);
    k.post(-4.426, 1.222, side * 1.308, 0.097, 0.041, nickel, Fx.chrome, 8);
  }
}
function bridge(k: Kit, c: number, rig: boolean) {
  const length = rig ? 4.62 : 5.49,
    h = rig ? 0.798 : 1.283;
  k.oval(-0.376, 1.239, 0, length + 0.769, 0.67, 2.847, chalk, Fx.paint, 18, 6, 0, 0, 0, 0.38);
  k.oval(-0.479, 1.39 + h * 0.417, 0, length, h, 2.61, glass, Fx.glass, 16, 8, 0, 0, 0, 0.417);
  k.oval(-0.579, 1.371 + h * 0.862, 0, length, 0.202, 2.671, hullWhite, Fx.paint, 17, 6, 0, 0, 0, 0.418);
  for (let j = 0; j < 4; j++) {
    const a = (j - 1.5) * length * 0.246;
    for (const side of [-1, 1]) {
      const z = (1.277 - 0.076 * Math.abs(j - 1.5)) * side;
      k.rod([a - 0.43, 1.426, z], [a * 0.817 - 0.493, 1.312 + h * 0.916, z], 0.043, chalk, Fx.chrome, 6);
    }
  }
  k.oval(-0.613, 1.492 + h * 0.902, 0, 1.157, 0.119, 1.121, navy, Fx.paint, 9, 5, 0, 0, 0, 0.276);
  for (const s of [-1, 1]) {
    k.oval(-4.359, 1.376, s * 0.912, 1.614, 0.54, 0.464, hullWhite, Fx.paint, 8, 5, 0, 0, 0, 0.423);
    k.box(-4.319, 1.626, s * 0.966, 1.457, 0.13, 0.556, teak, Fx.panel);
  }
  k.post(-3.613, 1.059, 0.12, 0.087, 0.812, nickel, Fx.chrome, 8);
  k.box(-3.627, 1.857, 0.128, 0.233, 0.149, 0.641, navy);
  if (!rig) {
    k.oval(-3.91, 3.182, 0, 2.882, 0.166, 2.764, c, Fx.paint, 16, 7, 0, 0, 0, 0.474);
    for (const s of [-1, 1]) k.rod([-5.092, 1.194, s * 1.186], [-4.821, 3.191, s * 1.21], 0.043, nickel, Fx.chrome, 6);
    k.post(-1.409, 2.523, 0, 0.059, 1.873, chalk, Fx.panel);
    k.oval(-1.409, 4.297, 0, 0.225, 0.253, 0.221, 0xffcb59, Fx.lamp, 9, 5);
    k.post(-1.409, 2.962, 0, 0.387, 0.327, nickel, Fx.chrome, 12);
    k.rod([-5.38, 1.086, 0.38], [-5.78, 2.243, 0.381], 0.037, nickel, Fx.chrome, 7);
    k.quad([-5.767, 2.187, 0.381], [-6.793, 2.087, 0.381], [-6.661, 1.629, 0.381], [-5.639, 1.731, 0.381], c, Fx.flag);
    k.quad([-5.639, 1.731, 0.381], [-6.661, 1.629, 0.381], [-6.793, 2.087, 0.381], [-5.767, 2.187, 0.381], c, Fx.flag);
  }
}
function mast(k: Kit, c: number, stowed: boolean) {
  k.post(0.32, 1.86, 0, 0.094, 11.881, hullWhite, Fx.chrome, 8, 0.057);
  k.rod([0.32, 3.142, 0], [-5.374, 3.021, 0], 0.085, hullWhite, Fx.chrome, 7);
  k.rod([0.32, 8.229, -1.53], [0.32, 8.229, 1.53], 0.037, nickel, Fx.chrome, 6);
  k.post(0.319, 13.711, 0, 0.083, 0.171, 0xffd576, Fx.lamp);
  k.rod([0.32, 13.72, 0], [5.867, 1.601, 0], 0.017, ironGrey, Fx.wire, 4);
  k.rod([0.32, 13.72, 0], [-5.833, 1.64, 0], 0.017, ironGrey, Fx.wire, 4);
  for (const s of [-1, 1]) {
    k.rod([0.32, 13.721, 0], [0.32, 8.23, s * 1.531], 0.014, nickel, Fx.wire, 4);
    k.rod([0.32, 8.237, s * 1.53], [0.57, 1.223, s * 1.671], 0.014, nickel, Fx.wire, 4);
    if (stowed) {
      for (let j = 0; j < 3; j++) {
        const x = (j - 1) * 2.354;
        k.rod([x, 1.662, 1.644 * s], [x, 0.942, 1.936 * s], 0.024, nickel, Fx.paint);
        k.oval(x, 0.68, s * 1.894, 0.349, 0.905, 0.31, j % 2 ? navy : chalk, Fx.paint, 8, 5);
      }
    }
    const main = s < 0;
    const cloth = (u: number, v: number): V => {
      const foot = main ? 0.121 + u * 5.377 : 0.416 + u * 5.12;
      const h = main ? 3.251 + u * 0.361 : 2.184 + u;
      const curve = sin(u * PI) * (main ? 1.121 : 0.916) * (1 - v);
      return [0.32 + s * (foot * (1 - v) + 0.06 * v), h * (1 - v) + v * (main ? 13.314 : 11.829), curve - 0.045 * s];
    };
    if (!stowed) {
      k.sheet(
        17,
        16,
        cloth,
        (u, v) =>
          u < 0.036 || u > 0.964 || v < 0.052
            ? navy
            : v > 0.818 || (v > 0.551 && v < 0.697)
              ? c
              : v > 0.741 && v < 0.815
                ? tone(c, 1.153)
                : chalk,
        Fx.paint,
      );
      for (let j = 0; j < 5; j++) {
        const y = 0.153 * j + 0.069;
        for (let i = 0; i < 14; i++)
          k.rod(cloth(i / 14, y), cloth((i + 1) / 14, y), 0.018, tone(chalk, 0.871), Fx.paint, 4, 0.018, false);
      }
    }
  }
  if (stowed) {
    k.oval(-2.379, 3.314, 0, 5.618, 0.485, 0.586, c, Fx.paint, 13, 6, 0, 0, 0.057, 0.776);
    for (let j = 0; j < 4; j++)
      k.rod(
        [-0.788 - j * 1.207, 3.383 - j * 0.062, 0],
        [-0.844 - j * 1.207, 3.383 - j * 0.062, 0],
        0.302,
        chalk,
        Fx.paint,
        9,
      );
  }
  k.tri([0.32, 13.119, 0], [-1.573, 12.516, 0], [0.32, 12.093, 0], c, Fx.flag);
  k.tri([0.32, 12.093, 0], [-1.573, 12.516, 0], [0.32, 13.119, 0], c, Fx.flag);
}
export function boatShape(k: Kit, c: number, rig: boolean, stowed = false) {
  hull(k, c);
  bridge(k, c, rig);
  if (rig) mast(k, c, stowed);
}
export function boatyard(s: Scenery) {
  const cache = new Map<number, T.BufferGeometry>();
  const sailors = new Map<number, T.BufferGeometry>();
  const k = new Kit();
  const build = (library: Map<number, T.BufferGeometry>, key: number, make: () => void) => {
    if (!library.has(key)) {
      make();
      library.set(key, k.build());
    }
    const mesh = new T.Mesh(library.get(key), s.view.material);
    mesh.layers.enable(1);
    return mesh;
  };
  return (hue: number, rig: boolean, length: number, id: number, moored = false) => {
    const key = hue * 4 + (rig ? 1 : 0) + (moored ? 2 : 0);
    const craft = build(cache, key, () => boatShape(k, hue, rig, moored));
    craft.scale.setScalar(length / 12);
    s.view.scene.add(craft);
    if (!moored) {
      const captain = build(sailors, id % 6, () => person(k, 843 + 671 * (id % 6), "stand"));
      captain.position.set(-4.119, 1.09, 0);
      captain.rotation.y = -PI * 0.5;
      captain.scale.setScalar(Math.min(1.093, 12 / length));
      craft.add(captain);
    }
    return craft;
  };
}
