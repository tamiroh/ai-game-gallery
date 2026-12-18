import { Grove } from "./cedars";
import { Grounds } from "./grounds";
import { Fx, type Kit } from "./kit";
import { bordersRoute, type Track } from "./landscape";
import { dice, TAU, type Point } from "./map";
import { cream, railColor, type Scenery } from "./scenery";

const { sin, cos, PI } = Math,
  teal = 0x1a6173,
  coral = 0xeb6035,
  gold = 0xffb03a;
function pennant(k: Kit, j: number) {
  const c = j % 2 === 0 ? teal : coral;
  k.box(0.569, 4.976, 0, 1.37, 0.079, 0.077, railColor, Fx.chrome);
  k.box(0.627, 3.966, 0, 0.997, 1.939, 0.052, c, Fx.panel);
  for (const d of [-1, 1]) {
    k.local(0.627, 4, d * 0.042, d === 1 ? 0 : PI, () => {
      k.oval(0, 0.293, 0, 0.704, 0.704, 0.047, d === 1 ? gold : cream, Fx.white, 10, 4);
      k.box(-0.016, 0.227, 0.051, 0.711, 0.089, 0.056, teal, Fx.paint, 0, 0, 0.315);
      k.box(-0.182, 0.423, 0.058, 0.348, 0.091, 0.061, teal, Fx.paint, 0, 0, -0.614);
      k.box(0.056, 0.019, 0.062, 0.362, 0.089, 0.056, teal, Fx.paint, 0, 0, 1.163);
      k.box(0.023, -0.566, 0.002, 0.604, 0.084, 0.034, cream);
      k.box(0.023, -0.726, 0.002, 0.424, 0.063, 0.034, gold);
    });
  }
}
function lights(g: Grounds, x: number, z: number, index: number, coast: boolean, angle: number) {
  const col = coast ? teal : 0x384f66,
    bulb = coast ? 0xffce80 : 0xffdfaa;
  const h = coast ? 5.543 : 4.321;
  g.post(x, z, col, bulb, h);
  if (coast && index % 2 === 0) g.detail(x, z, 163, (k) => pennant(k, index / 2), angle);
}
function settee(g: Grounds, x: number, z: number, a: number, i: number) {
  const grass = 0x557242;
  g.draw((k) =>
    k.local(x, 0, z, a, () => {
      k.flat(0, 0.044, 0, 3.837, 2.492, 0xb68356, Fx.deck);
      for (const d of [-1, 1]) {
        k.box(d * 1.584, 0.284, 0, 0.58, 0.561, 1.467, cream, Fx.stone);
        k.box(d * 1.582, 0.687, 0, 0.457, 0.387, 1.352, grass, Fx.leaf);
      }
    }),
  );
  g.seat(x, z, a);
  if (i % 3 > 0) g.sitter(x + cos(a) * 0.431, z - sin(a) * 0.431, a);
  for (const d of [-1, 1]) {
    const u = x + cos(a) * d * 1.574,
      v = z - sin(a) * d * 1.574;
    g.solid(u, v, 0.681, 1.187, 1.04);
  }
  g.detail(
    x,
    z,
    76,
    (k) => {
      for (const d of [-1, 1])
        for (let j = -2; j <= 2; j++) {
          const u = d * 1.566 + 0.083 * sin(j * 13),
            v = j * 0.256;
          k.oval(u, 0.943 + 0.076 * cos(j), v, 0.271, 0.234, 0.274, j % 2 === 0 ? gold : coral, Fx.white, 7, 4);
        }
    },
    a,
  );
}
export function runwayGrove(s: Scenery, paths: Track[], shore: Track, east: Track, south: Track) {
  const g = new Grounds(s, 0, 0),
    grove = new Grove(s);
  const r = dice(926442);
  const grass = (x: number, z: number) => s.ground.at({ x, z }) === "grass";
  const clear = (x: number, z: number, gap: number) => {
    if (x < 700.8 || x > 1049 || z < -775 || z > 117 || (x > 1024 && z > 49)) return false;
    if ((x > 868 && x < 966 && z > -690 && z < 4) || (x > 950 && x < 1004 && z < -5 && z > -693)) return false;
    if ((x > 809 && x < 858 && z > -636 && z < -565) || (x > 836 && x < 935 && z > -1 && z < 37)) return false;
    if ((x > 899 && x < 956 && z > -684 && z < 27) || (x > 871 && x < 923 && z > -677 && z < -653)) return false;
    if ((x > 1003 && x < 1018 && z > -209 && z < -135) || (x > 1018 && z > -197 && z < -162)) return false;
    if (!grass(x, z) || s.city.occupied({ x, z, w: 0.267, d: 0.269 }, gap)) return false;
    if (gap > 1 && (!grass(x - gap, z) || !grass(x + gap, z) || !grass(x, z - gap) || !grass(x, z + gap))) return false;
    return !paths.some((t) => bordersRoute(t, x, z, gap));
  };
  const flowers = (p: Point, n: number) => {
    const a = r() * TAU;
    for (let i = 0; i < n; i++) {
      const t = a + 2.414 * i;
      const x = p.x + cos(t) * 1.473,
        z = p.z + sin(t) * 1.482;
      if (grass(x, z)) grove.plant(x, z, 0.872 + r() * 0.762, i % 4 === 0 ? 9 : 10, t, 0.89 + r() * 0.227, false);
    }
  };
  for (const path of paths) {
    const coast = path === shore,
      main = path === east || path === south;
    const { sample, width } = path;
    const n = Math.round(sample.distance / (coast ? 17.511 : 19.748));
    for (let i = 0; i < n; i++) {
      const u = (i + 0.379) / n;
      const d = coast ? 1 : i % 2 === 0 ? 1 : -1;
      const post = sample(u, d * (width * 0.5 + 1.066));
      if (clear(post.x, post.z, 0.486)) lights(g, post.x, post.z, i, coast || main, post.angle);
      const side = coast ? 1 : -d;
      if (i % 3 === 1 || (coast && i % 4 === 0)) {
        const q = sample((i + 0.812) / n, side * (width * 0.5 + 2.452));
        if (clear(q.x, q.z, 1.998)) settee(g, q.x, q.z, q.angle - (side * PI) / 2, i);
      }
      if (i % 3 === 0) s.flush(357);
    }
    s.flush(418);
  }
  for (const path of paths) {
    const coast = path === shore;
    const { sample, width } = path;
    const n = Math.round(sample.distance / (coast ? 9.663 : 11.713));
    for (let i = 0; i < n; i++) {
      for (const dir of coast ? [1] : [-1, 1]) {
        if (!coast && r() < 0.212) continue;
        const p = sample((i + 0.153 + r() * 0.68) / n, dir * (width * 0.5 + 3.427 + r() * 1.193));
        if (!clear(p.x, p.z, 2.141)) continue;
        const mode = coast ? [1, 6, 2, 1, 6, 2, 3] : path === east ? [6, 4, 4, 6] : [2, 0, 1, 2, 6, 5, 1];
        const id = mode[Math.floor(r() * mode.length)];
        if (g.tree(p.x, p.z, 5.59 + 3.571 * r(), id) && r() < 0.819) flowers(p, 5);
      }
    }
  }
  for (const [x, z, w, d, count] of [
    [712, -772, 332, 63, 257],
    [758, -699, 112, 149, 112],
    [993, -698, 52, 710, 284],
    [757, -31, 278, 69, 136],
  ]) {
    for (let i = 0; i < count; i++) {
      const a = x + w * r(),
        b = z + d * r();
      if (!clear(a, b, 1.883)) continue;
      if (i % 4 === 1) grove.plant(a, b, 5.326 + r() * 4.856, r() > 0.5 ? 2 : 0, TAU * r(), 0.79 + r() * 0.366);
      else if (i % 4 === 0) grove.plant(a, b, 1.061 + r() * 0.671, 6 + (i % 3), TAU * r(), 1.081);
      else flowers({ x: a, z: b }, 5);
    }
  }
  g.finish(422);
  grove.finish();
}
