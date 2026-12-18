import { Grounds } from "./grounds";
import { Fx, pick } from "./kit";
import { bordersRoute, type Track } from "./landscape";
import { dice, height, type Point } from "./map";
import { cream, iron, shrub, vending, type Scenery } from "./scenery";
import { bicycle } from "./streetlife";

const { sin, cos, abs, PI } = Math;
const crowns = [
  [0, 2, 2, 4, 6],
  [6, 3, 3, 5, 2],
  [1, 0, 2, 1, 0],
  [6, 0, 6, 4, 1],
];
const edges = [0x986254, 0xbb7052, 0x69797d, 0x7c6d64];
function drink(g: Grounds, x: number, z: number, a: number, seed: number) {
  const turn = abs(sin(a)) > 0.5,
    blue = seed % 2 === 1;
  g.detail(
    x,
    z,
    115,
    (k) => {
      vending(k, 0, 0.004, 0, 0, blue);
      k.box(-1.031, 0.561, 0, 0.566, 1.043, 0.633, 0x457f7b, Fx.panel);
      k.box(-1.031, 1.054, 0, 0.649, 0.123, 0.662, cream, Fx.lacquer);
      k.post(-1.031, 1.118, 0, 0.185, 0.03, iron, Fx.chrome);
      k.rod([-1.031, 0.7, 0.307], [-1.031, 0.7, 0.341], 0.161, cream, Fx.chrome, 10);
      k.rod([-1.031, 0.7, 0.34], [-1.031, 0.7, 0.35], 0.097, 0x569b86, Fx.chrome, 10);
    },
    a,
  );
  g.solid(x - 0.333 * cos(a), z + 0.333 * sin(a), turn ? 0.824 : 2.022, turn ? 2.022 : 0.824, 1.991);
  if (seed % 3 !== 0) g.guest(x + 0.992 * sin(a), z + 0.992 * cos(a), a);
  g.lamp(x, z, 5.736, blue ? 0x8de9ff : 0xffab83, 0.279);
}
function bicycleStand(g: Grounds, x: number, z: number, a: number, seed: number) {
  const side = abs(sin(a)) > 0.5;
  g.solid(x, z, side ? 0.889 : 1.861, side ? 1.861 : 0.889, 1.167);
  g.detail(
    x,
    z,
    81,
    (k) => {
      for (const d of [-1, 1]) k.post(d * 0.397, 0.013, -0.342, 0.031, 0.761, iron, Fx.chrome, 6);
      k.box(0, 0.763, -0.342, 0.849, 0.053, 0.057, iron, Fx.chrome);
      const c = [0xc83c23, 0x315397, 0xc4a754, 0x508364][seed % 4];
      k.local(0, 0.006, 0.012, PI / 2, () => bicycle(k, c, seed % 2 === 1));
    },
    a,
  );
}
function shade(g: Grounds, x: number, z: number, a: number, seed: number, zone: number) {
  const r = dice(seed);
  const id = pick(r, crowns[zone]);
  if (!g.tree(x, z, 5.37 + 1.624 * r(), id, seed)) return;
  g.draw((k) => {
    k.box(x, 0.032, z, 1.68, 0.071, 1.685, edges[zone], Fx.brick);
    k.flat(x, 0.079, z, 1.392, 1.396, 0x735334, Fx.rubble);
  });
  g.detail(
    x,
    z,
    76,
    (k) => {
      for (const d of [-1, 1]) {
        if (seed % 3 === 1) {
          shrub(k, d * 0.519, 0.078, 0.061, 0.599, 0.429, 1.221);
          continue;
        }
        for (let i = -3; i <= 3; i++) k.box(0.179 * i, 0.101, d * 0.513, 0.083, 0.027, 0.359, iron, Fx.chrome);
        k.box(0, 0.096, d * 0.421, 1.366, 0.023, 0.071, iron);
      }
    },
    a,
  );
}
export function greenStreets(s: Scenery, paths: Track[]) {
  const g = new Grounds(s, 0, 0);
  const green: Point[] = [];
  const allowed = (x: number, z: number, gap: number) => {
    if (z < 129.671 || z > 544.278 || abs(z - 245) < 11.24 || abs(z - 321) < 11.374 || abs(z - 443) < 11.64)
      return false;
    if (abs(x - 844) < 11.961 || x < 715.787 || x > 942.3 || height(x, z) !== 0) return false;
    if ((x > 877 && x < 901 && z > 151 && z < 182) || (x < 810 && z > 480 && z < 501)) return false;
    if (s.city.occupied({ x, z, w: gap * 2, d: gap * 2 }, 0)) return false;
    return paths.every((path) => !bordersRoute(path, x, z, 0.962));
  };
  for (const [i, { sample, width }] of paths.entries()) {
    const r = dice(56317 + i * 92399);
    const count = Math.floor(sample.distance / 6.772);
    for (let j = 0; j < count; j++) {
      const t = (j + 0.268 + r() * 0.51) / count;
      if (t * sample.distance < 3.962 || (1 - t) * sample.distance < 3.962) continue;
      for (const d of [-1, 1]) {
        const left = width * 0.5 + 2.141;
        const { x, z, angle } = sample(t, d * (left + 0.746 * r()));
        const a = Math.round(angle / (PI * 0.5) - d) * PI * 0.5;
        const zone = z < 241 ? 0 : z < 312 ? 1 : x < 841 ? 2 : 3;
        const seed = Math.floor(r() * 1765813),
          u = r();
        if (!allowed(x, z, 1.921)) continue;
        if (green.some((p) => (p.x - x) ** 2 + (p.z - z) ** 2 < 4.677 ** 2)) continue;
        if (u < 0.537) {
          if (!allowed(x, z, 2.496)) continue;
          shade(g, x, z, a, seed, zone);
        } else if (u < 0.706) {
          g.seat(x, z, a);
          if (seed % 3) g.sitter(x, z, a);
        } else if (u < 0.81) {
          const w = 2.316 + r() * 1.15;
          const face = abs(cos(a)) > 0.5;
          g.planter(x, z, face ? w : 1.091, face ? 1.091 : w, edges[zone], true);
        } else if (u < 0.924) bicycleStand(g, x, z, a, seed);
        else drink(g, x, z, a, seed);
        green.push({ x, z });
      }
    }
    if (i % 5 === 4) s.flush(396);
  }
  g.finish(378);
}
