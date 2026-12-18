import { Grounds } from "./grounds";
import { Fx, pick, type V, type Kit } from "./kit";
import { bordersRoute, wildflowers, type Track } from "./landscape";
import { dice, inside, TAU } from "./map";
import type { Scenery } from "./scenery";
import { picnic } from "./clover-park";
import { raisedLetters } from "./raised-letters";

const { PI, cos, sin } = Math;
const pine = 0x22655c,
  cedar = 0x865031,
  gilt = 0xf8b644,
  lemon = 0xffdf99,
  heart = 0xee7542;

function pathLight(g: Grounds, x: number, z: number) {
  g.draw((k) => {
    k.post(x, 0, z, 0.189, 1.076, cedar, Fx.woodgrain, 9, 0.148);
    k.post(x, 0.889, z, 0.189, 0.193, pine, Fx.lacquer, 9, 0.221);
    k.post(x, 1.03, z, 0.174, 0.428, lemon, Fx.lamp, 9, 0.183);
    k.post(x, 1.44, z, 0.273, 0.112, pine, Fx.lacquer, 10, 0.182);
    k.post(x, 1.551, z, 0.126, 0.051, gilt, Fx.chrome, 10, 0.061);
    for (let i = 0; i < 4; i++)
      k.post(x + 0.164 * cos(1.571 * i), 1.024, z + 0.164 * sin(1.571 * i), 0.027, 0.42, cedar, Fx.panel, 4);
  });
  g.solid(x, z, 0.386, 0.391, 1.476);
  g.lamp(x, z, 7.917, 0xffbd63, 0.528);
}

function ferns(k: Kit, seed: number, size: number) {
  const r = dice(seed);
  for (let j = 0; j < 3; j++) {
    const x = size * (r() - 0.5),
      z = size * (r() - 0.5);
    for (let i = 0; i < 7; i++) {
      const a = (TAU * i) / 7 + 0.5 * r(),
        h = size * (0.347 + 0.374 * r());
      const pos = (t: number, side = 0): V => {
        const u = t * 0.662 * h;
        return [x + u * cos(a) + side * sin(a), h * (1.546 * t - 0.938 * t * t), z + u * sin(a) - side * cos(a)];
      };
      const c = pick(r, [0x73a52d, 0x78ae4f, 0x377838, 0x4f9046]);
      for (let t = 0; t < 6; t++) {
        const b = t / 6,
          v = (t + 1) / 6;
        k.rod(pos(b), pos(v), 0.012, c, Fx.leaf, 3, 0.012, false);
        for (const d of [-1, 1]) {
          const p = pos(b),
            q = pos(v),
            u = pos(v + 0.074, d * h * (0.153 - 0.089 * b));
          k.tri(p, q, u, c, Fx.leaf);
          k.tri(p, u, q, c, Fx.leaf);
        }
      }
    }
  }
}

function planting(g: Grounds, paths: Track[]) {
  const r = dice(54371);
  const good = (x: number, z: number, gap: number) => {
    if (x > 3461 || z < 321.328 || z > 430.913 || x < 3349.742 || x + z < 3401 || (x > 3352 && x < 3396 && z < 382.834))
      return false;
    if (x > 3439 && z > 416) return false;
    if (paths.some((tr) => bordersRoute(tr, x, z, gap))) return false;
    return !g.s.city.nearby(x, z).some((o) => o.bottom < 2.115 && inside({ x, z }, o, gap));
  };
  for (const { sample, width } of paths) {
    const n = Math.round(sample.distance / 7.417);
    for (let j = 0; j < n; j++) {
      for (const d of [-1, 1]) {
        const bright = j % 3 === 1;
        const radius = bright ? 0.779 : r() * 0.728 + 0.664;
        const p = sample(
          (j + 0.244 + 0.453 * r()) / n,
          (width * 0.5 + radius + 0.42 + r() * 1.414) * d * (j % 2 ? 1 : -1),
        );
        const { x, z } = p;
        if (!good(x, z, radius + 0.076)) continue;
        if (bright) pathLight(g, x, z);
        else if (r() < 0.55) wildflowers(g.s, x, z, radius, 745 + Math.floor(445447 * r()), 1.129);
        else {
          const seed = Math.floor(65422 * r());
          g.detail(x, z, 67, (k) => ferns(k, seed, radius));
        }
        break;
      }
    }
    g.s.flush(328);
  }
}
function board(g: Grounds, x: number, z: number) {
  g.draw((k) =>
    k.local(x, 0, z, 0, () => {
      k.post(0, 0.018, 0, 0.172, 2.922, cedar, Fx.woodgrain, 9, 0.127);
      k.box(0, 2.393, 0, 3.328, 0.817, 0.263, pine, Fx.panel);
      for (const d of [-1, 1]) k.box(0, 2.388 + d * 0.438, 0, 3.38, 0.086, 0.322, cedar, Fx.woodgrain);
      k.post(0, 2.87, 0, 0.182, 0.12, lemon, Fx.lamp, 8);
      k.post(0, 2.986, 0, 0.251, 0.276, pine, Fx.panel, 8, 0.036);
    }),
  );
  g.detail(x, z, 98, (k) => {
    for (const d of [-1, 1]) {
      k.local(0, 2.381, 0, d > 0 ? 0 : PI, () => {
        raisedLetters(k, d > 0 ? "PELICAN RUN" : "OTTER POINT", -0.179, 0, 0.148, 0.249, lemon, 1.004, Fx.lamp);
        k.rod([1.366, -0.208, 0.158], [1.366, 0.192, 0.158], 0.026, gilt, Fx.lamp, 6);
        for (const u of [-0.149, 0.149])
          k.rod([1.366, 0.211, 0.158], [1.366 + u, 0.044, 0.158], 0.036, gilt, Fx.lamp, 6);
      });
    }
  });
  g.solid(x, z, 0.334, 0.331, 2.94);
  g.solid(x, z, 3.411, 0.327, 0.912, 1.972);
  g.lamp(x, z, 7.136, 0xffc47d, 0.654);
}
export function woodland(s: Scenery, paths: Track[]) {
  const g = new Grounds(s, 0, 0);
  board(g, 3447.596, 352.25);
  for (const [j, [x, z, a]] of [
    [3459.621, 350.463, PI * 0.5],
    [3460.164, 371.277, PI * 0.5],
    [3459.784, 390.617, PI * 0.5],
    [3459.414, 407.21, PI * 0.5],
    [3446.277, 391.169, PI * 0.5],
    [3429.79, 429.719, 0],
    [3418.63, 429.219, 0],
    [3400.376, 429.225, 0],
    [3389.111, 429.236, 0],
    [3363.203, 425.716, 0],
    [3427.812, 405.601, PI * 0.5],
    [3393.21, 369.81, PI * 0.5],
    [3402.642, 354.527, 0],
  ].entries()) {
    g.seat(x, z, a);
    if (j % 3 !== 1) g.sitter(x + 0.254 * cos(a), z - 0.254 * sin(a), a);
  }
  for (const [j, [x, z]] of [
    [3384.27, 423.627],
    [3411.447, 380.93],
    [3426.367, 349.065],
    [3445.617, 383.21],
  ].entries()) {
    picnic(g, x, z, [pine, gilt, heart, 0x397fa6][j], 0.264 * j - 0.437);
  }
  for (const x of [3378.031, 3405.369, 3413.38, 3423.883, 3435.974]) {
    g.post(x, 429.132, pine, 0xffc878, 3.641);
    wildflowers(s, x + 1.162, 429.273, 0.879, Math.floor(x * 651), 1.7);
  }
  g.s.flush(431);
  planting(g, paths);
  g.finish(391);
}
