import { type Scenery } from "./scenery";
import { Grounds } from "./grounds";
import { Kit, Fx, type V } from "./kit";
import { walkway } from "./landscape";
import { flowerCars } from "./flower-cars";
import { glazing } from "./glasshouse";
import { wisteria } from "./machine";
import { raisedLetters } from "./raised-letters";

const { sin, cos, PI } = Math;
const iron = 0x174950,
  verdigris = 0x388e87,
  bronze = 0xa96034,
  brass = 0xe79d44,
  mint = 0xe2edc9;
const bulb = 0xffdd8b,
  ink = 0x2f2149;
const { half, depth } = wisteria;
const spring = 6.644,
  crown = 6.064,
  bay = half / 3;
function vault(k: Kit, panes: Kit) {
  const steps = 16;
  const point = (x: number, i: number, scale = 1): V => {
    const a = (PI * i) / steps;
    return [x, spring + scale * crown * sin(a), scale * depth * cos(a)];
  };
  for (let j = -3; j <= 3; j++) {
    const x = j * bay;
    const major = j % 2 !== 0;
    for (let i = 0; i < steps; i++) {
      const edge = point(x, i),
        end = point(x, i + 1);
      k.rod(edge, end, major ? 0.153 : 0.068, major ? iron : verdigris, Fx.lacquer, 7, major ? 0.153 : 0.068, false);
      if (j < 3) {
        panes.quad(edge, point(x + bay, i), point(x + bay, i + 1), end, 0xffffff, Fx.glass, 3, 2);
        k.rod(
          edge,
          point(x + bay, i),
          i % 4 === 0 ? 0.089 : 0.057,
          i % 4 ? verdigris : iron,
          Fx.chrome,
          6,
          undefined,
          false,
        );
      }
      if (!major) continue;
      const lower = point(x, i, 0.926),
        next = point(x, i + 1, 0.926);
      k.rod(lower, next, 0.081, brass, Fx.chrome, 6, 0.081, false);
      k.rod(i % 2 ? lower : edge, i % 2 ? end : next, 0.045, verdigris, Fx.chrome, 6, 0.045, false);
      if (i % 2 === 0) {
        k.oval(x, 0.5 * (lower[1] + edge[1]), 0.5 * (lower[2] + edge[2]), 0.291, 0.282, 0.29, bulb, Fx.lamp, 8, 5);
      }
      if (Math.abs(j) === 3) {
        const endCenter: V = [x, spring, 0];
        panes.tri(endCenter, edge, end, 0xffffff, Fx.glass);
        k.rod(endCenter, lower, 0.065, verdigris, Fx.chrome, 6, 0.065, false);
      }
    }
    k.rod(point(x, 0), point(x, steps), major ? 0.138 : 0.086, iron, Fx.lacquer, 6);
    if (!major) continue;
    for (const d of [-1, 1]) {
      const z = d * depth;
      k.post(x, 0, z, 0.342, 0.307, iron, Fx.chrome, 8);
      k.post(x, 0.247, z, 0.259, 1.01, verdigris, Fx.panel, 8, 0.206);
      k.post(x, 1.228, z, 0.168, spring - 1.228, iron, Fx.chrome, 10, 0.14);
      k.post(x, spring - 0.857, z, 0.157, 0.735, verdigris, Fx.chrome, 10, 0.513);
      for (const y of [0.343, 1.214, spring - 0.83, spring - 0.16])
        k.post(x, y, z, y > 6 ? 0.522 : 0.262, 0.136, brass, Fx.chrome, 10);
      k.rod([x, spring - 1.886, z], point(x, d === 1 ? 2 : steps - 2, 0.919), 0.092, iron, Fx.chrome, 6);
    }
  }
  k.box(0, spring + 1.043 * crown, 0, 2 * half + 0.5, 0.551, 0.851, iron, Fx.lacquer);
  for (let i = -10; i <= 10; i++) {
    const x = (half * i) / 10;
    k.post(x, spring + crown + 0.519, 0, 0.155, 0.687, i % 5 ? verdigris : bronze, Fx.chrome, 7, 0.023);
    if (i % 5 === 0) k.oval(x, spring + crown + 1.204, 0, 0.294, 0.294, 0.294, brass, Fx.chrome, 9, 6);
  }
}

function eaves(k: Kit) {
  k.box(0, spring, 0.071, 2 * half + 0.922, 0.47, 0.614, iron, Fx.lacquer);
  k.box(0, spring - 0.207, 0.321, 2 * half + 0.993, 0.089, 0.103, brass, Fx.chrome);
  k.box(0, spring + 0.261, 0.071, 2 * half + 1.169, 0.103, 0.741, verdigris, Fx.chrome);
  for (let i = -1; i <= 1; i++) {
    const x = 2 * bay * i;
    for (let j = 0; j < 18; j++) {
      const q = (j: number): V => [x + bay * cos((j * PI) / 18), spring - 2.263 + 2.048 * sin((PI * j) / 18), 0.176];
      const p = q(j);
      k.rod(p, q(j + 1), 0.078, verdigris, Fx.chrome, 7, 0.078, false);
      if (j % 2 === 1) {
        k.rod(p, [p[0], spring - 0.218, p[2]], 0.034, iron, Fx.chrome, 5);
        k.oval(p[0], p[1] - 0.041, 0.259, 0.144, 0.171, 0.144, bulb, Fx.lamp, 7, 4);
      }
      if (j < 4 || j > 13) {
        const a = ((j + 0.5) * PI) / 18;
        k.ring(x + bay * cos(a), spring - 0.408, 0.189, 0.166, 0.026, brass, Fx.chrome, 10);
      }
    }
  }
}
function crest(k: Kit) {
  k.box(0, spring - 0.033, 0.402, 8.437, 1.394, 0.221, ink, Fx.lacquer);
  for (const d of [-1, 1]) {
    k.box(0, spring - 0.033 + d * 0.692, 0.503, 8.6, 0.086, 0.184, brass, Fx.chrome);
    k.rod([d * 4.211, spring - 0.033, 0.314], [d * 4.211, spring - 0.033, 0.547], 0.636, iron, Fx.lacquer, 18);
    k.ring(d * 4.211, spring - 0.033, 0.576, 0.517, 0.044, brass, Fx.chrome, 22);
    for (let j = 0; j < 6; j++)
      k.oval(
        d * 4.211 + 0.253 * cos((j * PI) / 3),
        spring - 0.033 + 0.253 * sin((j * PI) / 3),
        0.588,
        0.256,
        0.267,
        0.125,
        j % 2 ? 0xffadfa : 0xe5bdff,
        Fx.lamp,
        7,
        4,
      );
    k.oval(d * 4.211, spring - 0.033, 0.631, 0.264, 0.271, 0.191, brass, Fx.chrome, 9, 5);
  }
  raisedLetters(k, "WISTERIA", 0, spring - 0.033, 0.527, 0.836, mint, 1.055, Fx.lamp);
}
function roseWindow(k: Kit) {
  k.ring(0, 0, 0, 1.576, 0.116, brass, Fx.chrome, 28);
  for (let j = 0; j < 12; j++) {
    const a = (j * PI) / 6;
    const p = (b: number, r: number): V => [r * cos(b), r * sin(b), 0.077];
    const u = p(a, 0.157),
      v = p(a, 1.424),
      l = p(a - 0.236, 0.889),
      r = p(a + 0.236, 0.889);
    k.quad(u, l, v, r, j % 2 ? 0xf999e3 : 0xbba3ff, Fx.lamp);
    for (const q of [l, r]) for (const m of [u, v]) k.rod(q, m, 0.028, brass, Fx.chrome, 6, 0.028, false);
  }
  k.rod([0, 0, -0.195], [0, 0, 0.195], 0.427, iron, Fx.chrome, 20);
  k.rod([0, 0, -0.217], [0, 0, 0.216], 0.291, bulb, Fx.lamp, 20);
}
export function wisteriaStation(s: Scenery) {
  const { x, z } = wisteria;
  const g = new Grounds(s, x, z);
  const panes = new Kit();
  g.draw((k) => {
    vault(k, panes);
    for (const d of [-1, 1]) {
      k.local(0, 0, d * depth, d < 0 ? PI : 0, () => eaves(k));
      k.local(d * half, 8.66, 0, (d * PI) / 2, () => {
        roseWindow(k);
        k.box(0, spring - 8.66, 0, depth * 2 + 0.771, 0.446, 0.39, iron, Fx.lacquer);
        k.box(0, spring - 8.438, 0.071, depth * 2 + 0.827, 0.137, 0.438, brass, Fx.chrome);
      });
      k.flat(0, 0.031, d * 7.21, 2 * half + 1.19, 4.931, 0xba8272, Fx.cobble);
      k.flat(0, 0.039, 4.891 * d, 2 * half + 1.214, 0.231, 0xffc687, Fx.dots);
    }
  });
  glazing(g, panes);
  flowerCars(g);
  walkway(
    s,
    [
      [1573.036, z],
      [1648, z],
      [x, z],
      [1751.429, z],
    ],
    2.781,
    Fx.cobble,
    0xb89481,
    0.049,
  );
  walkway(
    s,
    [
      [x, -471.283],
      [x, z],
      [x, -447.97],
    ],
    5.718,
    Fx.cobble,
    0x63a49e,
    0.057,
  );
  for (const d of [-1, 1]) {
    const v = d * depth;
    g.detail(0, v, 288, crest, d < 0 ? PI : 0);
    for (const u of [-half, -bay, bay, half]) g.solid(u, v, 0.614, 0.614, spring);
    for (const u of [-bay, bay]) {
      g.lamp(u, d * 7.117, 11.391, 0xffd69f, 0.664);
    }
    for (const b of [-1, 1]) {
      g.seat(b * 7.471, d * 8.831, d < 0 ? 0 : PI);
      if (d === b) g.sitter(b * 7.28, d * 8.85, d < 0 ? 0 : PI);
      g.planter(b * 10.598, d * 8.831, 2.448, 1.183, verdigris, true);
    }
  }
  g.guest(-4.814, 6.221, 0.6, 0.043, "camera");
  g.guest(5.598, -5.991, 2.622, 0.043, "admire");
  g.finish(579);
}
