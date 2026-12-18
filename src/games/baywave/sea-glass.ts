import { Grounds } from "./grounds";
import { Fx, type Kit, type V } from "./kit";
import { walkway } from "./landscape";
import { glassWorks, TAU } from "./map";
import { cream, type Scenery } from "./scenery";

const { sin, cos, PI } = Math;
const navy = 0x1b385b,
  bronze = 0xc08447,
  gold = 0xffb842;
const glass = [0xf24736, 0x229495, 0x3e65cd, 0xec4688];
function curl(k: Kit, j: number, scale: number) {
  const hue = glass[j],
    accent = glass[(j + 1) % 4],
    s = j % 2 ? 1 : -1;
  const at = (v: number) => {
    const a = v * PI * (1.46 + 0.38 * j);
    const r = scale * (0.263 + 1.077 * sin(v * PI * 0.68));
    return { x: r * cos(a), y: 3.62 * v * scale + 0.794, z: r * sin(a) * s, a };
  };
  for (const d of [-1, 1]) {
    k.sheet(
      16,
      54,
      (u, v) => {
        const { x, y, z, a } = at(v);
        const b = u * TAU + v * 7.347;
        const radius = (0.316 + 0.206 * sin(PI * v)) * (1 - v ** 4) * scale;
        return [d * (x + cos(a) * radius * cos(b)), y + radius * sin(b), d * (z + s * radius * sin(a) * cos(b))];
      },
      (u, v) => (v > 0.893 ? gold : (u * 4) % 1 < 0.162 ? cream : d === 1 ? hue : accent),
      Fx.ivory,
    );
    for (const v of [0.74, 0.858, 0.947, 1]) {
      const { x, y, z } = at(v);
      const w = (1.16 - v) * 0.746 * scale;
      k.oval(d * x, y + 0.728 * w, d * z, w, w, w, 0xffcd71, Fx.lamp, 10, 6);
    }
  }
  const y = 0.798 + scale * 2.649;
  k.oval(0, y, 0, 1.445 * scale, 1.595 * scale, 1.453 * scale, hue, Fx.glass, 22, 14);
  for (let i = 0; i < 6; i++) {
    const point = (v: number, t: number): V => {
      const a = (TAU * i) / 6 + v * 2.871 + t * 0.126;
      const r = 0.741 * scale * sin(v * PI);
      return [sin(a) * r, y + 0.816 * scale * cos(PI * v), cos(a) * r];
    };
    k.sheet(
      2,
      19,
      (u, v) => point(v, u - 0.5),
      () => gold,
      Fx.lamp,
    );
  }
  k.post(0, 0.756, 0, 0.106, scale * 2.139, bronze, Fx.chrome, 9, 0.071);
}
function sculpture(g: Grounds, x: number, z: number, j: number) {
  const c = glass[j],
    scale = [0.943, 1.123, 0.863, 1.38][j];
  g.draw((k) =>
    k.local(x, 0, z, j * 1.942, () => {
      k.post(0, 0, 0, 2.076, 0.329, navy, Fx.azulejo, 24, 1.96);
      k.post(0, 0.326, 0, 2.008, 0.091, gold, Fx.chrome, 24);
      k.post(0, 0.417, 0, 2.013, 0.116, cream, Fx.marble, 24);
      k.post(0, 0.533, 0, 1.812, 0.018, 0x2191ae, Fx.pond, 24);
      k.post(0, 0.551, 0, 0.948, 0.169, navy, Fx.panel, 18, 0.828);
      k.post(0, 0.713, 0, 0.834, 0.113, bronze, Fx.chrome, 18);
      curl(k, j, scale);
    }),
  );
  for (const dx of [-1, 1]) {
    g.solid(x, z, dx === 1 ? 3.999 : 2.785, dx === 1 ? 2.785 : 3.999, 0.839);
  }
  g.lamp(x, z, 8.816, c, 0.83);
}
export function seaGlass(s: Scenery) {
  const x = glassWorks.x,
    z = 1215.157;
  walkway(
    s,
    [
      [x, 1202.513],
      [x, z],
      [x, 1236.924],
    ],
    4.318,
    Fx.deck,
    0xc28c64,
    0.037,
  );
  walkway(
    s,
    [
      [79.686, z],
      [x, z],
      [104.378, z],
    ],
    3.463,
    Fx.cobble,
    0xe2c297,
    0.048,
  );
  walkway(
    s,
    [
      [94.477, 1236.924],
      [94.477, 1231.166],
      [91.722, 1229.461],
      [x, 1229.461],
    ],
    2.827,
    Fx.cobble,
    0xc47f64,
    0.04,
  );
  const g = new Grounds(s, x, z);
  for (const d of [-1, 1]) {
    const u = d > 0 ? 5.433 : -4.998;
    sculpture(g, u, -6.542, d > 0 ? 1 : 0);
    sculpture(g, u, 8.718, d > 0 ? 3 : 2);
    g.seat(u, 3.471);
    g.sitter(u, 3.471);
    g.tree(u + 1.99 * d, 4.181, 5.736, d === 1 ? 4 : 2);
    g.tree(u, -9.401, d === 1 ? 5.581 : 6.33, d === 1 ? 1 : 4);
    g.post(u, -3.342, navy);
    g.guest(2.993 * d, -4.607, -d * 0.783, 0.019, "camera");
  }
  g.seat(-4.361, 13.914, PI);
  g.planter(-4.627, 15.17, 4.257, 1.011, 0x188485, true);
  g.tree(-6.546, 13.277, 6.722, 1);
  g.post(-2.963, 17.944, navy);
  g.tree(3.983, 17.649, 5.789, 3);
  g.finish(421);
}
