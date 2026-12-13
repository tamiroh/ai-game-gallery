import { Kit, Fx, pick, type V } from "./kit";
import { dice, dist, height, lake, lakeRadius, rim, TAU } from "./map";
import { bench, cream, foliage, iron, lantern, shrub, type Scenery } from "./scenery";
import { trail } from "./landscape";
import { notice, pot } from "./architecture";
import { person } from "./citizens";
import { canopy, lattice } from "./timber";

const deck = 43.32,
  level = lake.level;
function wetland(k: Kit, x: number, z: number, seed: number) {
  const r = dice(seed);
  const stem = pick(r, [0x4c8741, 0x719438, 0x89a238]);
  for (let i = 0; i < 32; i++) {
    const a = TAU * r();
    const w = x + Math.sin(a) * r() * 4.732,
      d = z + Math.cos(a) * r() * 4.323;
    const factor = lakeRadius(w, d);
    if (factor > 1.017 || factor < 0.969) continue;
    const h = 0.72 + 1.011 * r();
    const p: V = [w, level - 0.132, d],
      q: V = [w + 0.213, h + level, d + 0.048];
    if (i % 2) {
      k.rod(p, q, 0.022, stem, Fx.leaf, 4);
      k.rod(q, [q[0] + 0.045, q[1] + 0.344, q[2]], 0.052, 0x8f5235, Fx.paint, 6, 0.041);
    }
    for (let j = 0; j < 5; j++) {
      const f = a + j * 2.389;
      const dx = Math.sin(f),
        dz = Math.cos(f);
      const reach = 0.18 + r() * 0.413;
      const A: V = [w - dz * 0.047, level - 0.14, d + dx * 0.047],
        B: V = [w + dz * 0.047, level - 0.14, d - dx * 0.047];
      const C: V = [w + dx * reach, level + h * (0.53 + r() * 0.65), d + dz * reach];
      k.tri(A, B, C, stem, Fx.leaf);
      k.tri(B, A, C, stem, Fx.leaf);
    }
  }
  for (let i = 0; i < 66; i++) {
    const a = TAU * r(),
      rad = 1.5 + r() * 6.14;
    const w = x + Math.sin(a) * rad,
      d = z + Math.cos(a) * rad;
    const factor = lakeRadius(w, d);
    if (factor > 1.001 || factor < 0.947) continue;
    const y = level + 0.044 + 0.02 * r();
    const size = 0.154 + r() * 0.292;
    const c = pick(r, [0x416841, 0x418248, 0x88ad51, 0x55934a]);
    const v = (t: number): V => [w + size * Math.cos(a + t), y + 0.013, d + size * Math.sin(a + t)];
    for (let j = 1; j < 10; j++) k.tri([w, y, d], v(((j + 1) * TAU) / 10), v((j * TAU) / 10), c, Fx.leaf);
    if (r() > 0.184) continue;
    for (let j = 0; j < 11; j++) {
      const b = (j * TAU) / 11;
      k.oval(
        w + 0.109 * Math.sin(b),
        y + 0.11,
        d + 0.109 * Math.cos(b),
        0.137,
        0.063,
        0.278,
        j % 2 ? 0xffabc2 : 0xffeddc,
        Fx.paint,
        7,
        4,
        -0.2 - r() * 0.62,
        b,
        0.018,
      );
    }
    k.post(w, y + 0.04, d, 0.073, 0.114, 0xffc845, Fx.paint, 8, 0.055);
  }
}

function walk(s: Scenery) {
  const k = s.kit;
  for (let i = 0; i < 20; i++) {
    const r = dice(7117 + 4617 * i);
    const sections = 12;
    const path: number[][] = [];
    for (let j = 0; j <= sections; j++) {
      const a = ((i + j / sections) * TAU) / 20;
      const q = rim(a, 1.093 + 0.007 * Math.sin(a * 19.24));
      path.push([q.x, q.z]);
      const p = rim(a, 0.989);
      if (Math.abs(p.x + 37) < 38 && p.z > -1250) continue;
      if (j % 3 === 0 && r() < 0.782) {
        const seed = 214577 * i + 7611 * j;
        s.detail(p.x, p.z, 76, (k) => wetland(k, p.x, p.z, seed));
      }
      if (j % 2 === 0 && r() < 0.749) {
        for (let n = 0; n < 4; n++) {
          const w = 0.922 + r() * 2.419;
          const b = rim(a + 0.013 * r(), 0.986 + r() * 0.044);
          k.oval(
            b.x,
            level - 0.342,
            b.z,
            w * 1.242,
            w,
            w * 1.07,
            pick(r, [0x68636a, 0x85817b, 0x555655, 0x737274]),
            Fx.stone,
            7,
            4,
            0.281 * r(),
            r() * TAU,
            0.34 * r(),
            0.691,
          );
        }
      }
    }
    if (i !== 19) {
      const route = trail(s, path, 3.537, 0xccb292, Fx.sand, 0xc7b49d, 0.021);
      for (let j = 0; j < 3; j++) {
        const p = route((j + 0.238) / 3, 2.264);
        if (dist(p, { x: 154, z: -1203 }) < 19 || (p.x < 30 && p.z > -1201)) continue;
        const { x, y, z } = p;
        k.post(x, y - 0.166, z, 0.119, 2.794, 0x453b3c);
        k.post(x, y + 0.039, z, 0.24, 0.41, 0x777276, Fx.stone, 7, 0.18);
        lantern(k, x, y + 2.57, z, 0xffac57, 0.343);
        k.post(x, y + 3, z, 0.492, 0.313, 0x374554, Fx.paint, 6, 0.051);
        s.city.solid(x, z, 0.362, 0.361, 3.414);
        s.view.lamps.lamp(x, z, 11, 0xffab65, 0.64);
      }
      const p = route(0.576, 2.743);
      if (dist(p, { x: 154, z: -1203 }) > 18 && !(p.x < 5 && p.z > -1202)) {
        bench(k, p.x, p.y, p.z, p.angle + Math.PI * 0.5);
        s.city.solid(p.x, p.z, 2.328, 0.981, 1.052);
      }
    }
    s.flush(358);
  }
}

function store(s: Scenery, x: number, z: number, facing: number, cafe: boolean) {
  const k = s.kit,
    y = height(x, z),
    r = dice(7523 - x * 3511);
  const beams = 0x694136,
    accent = cafe ? 0x54814a : 0x22778f;
  k.local(x, y, z, facing, () => {
    k.box(0, 1.856, -1.504, 14.68, 3.862, 6.211, 0x9a5b3d, Fx.siding);
    k.box(0, 0.012, 2.624, 15.602, 0.086, 4.447, 0xb28461, Fx.deck);
    k.box(0, 2.252, 1.68, 14.391, 2.862, 0.256, beams);
    for (let j = -2; j <= 2; j++) lattice(k, j * 2.766, 1.929, 1.846, 2.62, 2.78, j === -1 || j === 2);
    k.box(0, 3.92, 0, 15.59, 0.313, 9.743, beams);
    canopy(k, 16.428, 10.682, 4.014, 2.881, 0x2b5057);
    k.box(0, 0.587, 3.933, 10.326, 1.143, 0.572, beams);
    k.box(0, 1.163, 3.953, 10.56, 0.147, 0.878, 0xb97c50, Fx.deck);
    for (let i = -8; i <= 8; i++) k.box(i * 0.584, 0.581, 4.234, 0.087, 0.978, 0.042, 0xbf8552);
    for (const q of [-7.347, -5.164, 5.164, 7.347]) {
      k.box(q, 1.927, 4.033, 0.262, 3.996, 0.262, beams);
      k.box(q, 0.182, 4.033, 0.396, 0.37, 0.396, iron);
    }
    for (let i = -3; i <= 3; i++) {
      k.box(i * 1.403, 3.102, 4.313, 1.332, 1.216, 0.048, accent);
      k.front(i * 1.403, 2.625, 4.341, 1.338, 0.034, cream);
    }
    k.box(0, 3.219, 4.518, 7.96, 1.176, 0.152, beams);
    k.front(0, 3.224, 4.601, 7.674, 1.071, 0xffffff, cafe ? Fx.outing + 6 : Fx.outing + 7);
    for (const d of [-1, 1]) {
      k.rod([d * 6.24, 3.919, 4.12], [d * 6.24, 2.874, 4.12], 0.039, iron);
      lantern(k, d * 6.24, 2.764, 4.12, cafe ? 0xf36a39 : 0xffd35c, 0.471);
      k.post(d * 5.894, 0, 5.689, 0.087, 1.564, beams);
      k.box(d * 5.894, 1.132, 5.721, 1.065, 1.623, 0.097, beams);
      notice(k, d * 5.894, 1.132, 5.778, 0.948, 1.511, cafe ? (d === 1 ? 6 : 22) : d === 1 ? 21 : 10);
      pot(k, d * 4.741, 0, 5.21, 1.644, 2207 + d, true);
      k.local(0, 0, 0, (d * Math.PI) / 2, () => {
        lattice(k, 0.117, 1.897, 7.367, 2.426, 2.26, true);
        lattice(k, d * 2.903, 1.897, 7.367, 2.426, 2.26, false);
      });
    }
    k.local(0, 0, 0, Math.PI, () => {
      for (let j = -2; j <= 2; j++) lattice(k, j * 2.614, 2.217, 4.642, 2.428, 1.819, j % 2 !== 0);
    });
    for (let i = -5; i <= 5; i++) k.box(i * 1.396, 3.693, 0.049, 0.184, 0.201, 9.974, beams);
    for (let j = -3; j <= 3; j++) {
      k.post(j * 1.262, 1.234, 4.011, 0.09, cafe ? 0.163 : 0.326, cafe ? cream : 0xee5037, Fx.paint, 9, 0.107);
      if (cafe) k.oval(j * 1.262, 1.416, 4.011, 0.18, 0.162, 0.183, 0x74913f, Fx.leaf, 8, 5);
    }
    k.local(-1.39, 0.037, 3.229, Math.PI, () => person(k, 5317 + x, "serve"));
    k.local(2.932, 0.037, 3.239, Math.PI + 0.153, () => person(k, 159 + z, "serve"));
    k.local(2.62, 0.037, 5.167, 0.31, () => person(k, 915 + x, "stand"));
    if (!cafe) {
      for (const d of [-1, 1]) {
        k.ring(d * 3.72, 0.627, 4.387, 0.412, 0.126, 0xef5137, Fx.paint, 18);
        k.box(d * 3.72, 0.243, 4.39, 0.26, 0.249, 0.263, cream);
        k.box(d * 3.72, 0.986, 4.39, 0.26, 0.249, 0.263, cream);
      }
    }
  });
  const sign = Math.cos(facing);
  s.city.solid(x, z, 14.681, 9.18, 4.227, y);
  for (const d of [-1, 1]) s.city.solid(x + 5.827 * d, z + 5.69 * sign, 1.12, 0.311, 1.92, y);
  s.city.solid(x + 2.62 * sign, z + 5.167 * sign, 0.47, 0.454, 1.673, y);
  s.view.lamps.lamp(x, z + 5 * sign, 19, cafe ? 0xffbb72 : 0x77cbed, 0.82);
  for (let j = 0; j < 3; j++) {
    const px = x + 10.78 + r() * 3.796,
      pz = z + j * 4.181 - 4;
    shrub(k, px, height(px, pz), pz, 3.419, 1.377, 2.732);
  }
  s.flush(293);
}

export function lakeside(s: Scenery) {
  walk(s);
  store(s, -67.712, -1184.391, 0, false);
  store(s, 21.477, -1186.716, Math.PI, true);
  const k = s.kit,
    r = dice(41415);
  for (const side of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      const x = -37 + side * (12.323 + i * 8.74),
        z = -1182.363;
      k.box(x, deck + 0.239, z, 4.237, 0.49, 2.354, 0x73675e, Fx.stone);
      k.box(x, deck + 0.493, z, 4.382, 0.126, 2.404, 0xbd9b82);
      k.flat(x, deck + 0.556, z, 3.98, 2.08, 0x574039);
      shrub(k, x, deck + 0.578, z, 3.951, 0.933, 1.973);
      foliage(
        k,
        x,
        deck + 0.49,
        z,
        7.254 + r() * 3.281,
        1733 * i + 83 * side,
        i === 0,
        side === 1 ? 0xd07028 : 0xc8442d,
      );
      s.city.solid(x, z, 4.392, 2.432, 1.129);
      s.city.solid(x, z, 0.496, 0.497, 7.42);
    }
  }
  for (const [i, [x, z, angle]] of [
    [-30, -1203.41, -0.146],
    [-29, -1203.491, -0.763],
    [-46.37, -1203.349, 0.312],
    [-48.227, -1187, 1.11],
    [-56.881, -1192, -0.236],
    [-56.331, -1193, 2.641],
    [-16.582, -1187.317, -0.872],
    [-15.67, -1187.55, 1.68],
  ].entries()) {
    k.local(x, deck + 0.04, z, angle, () => person(k, 3485 + i * 6781, "stand"));
    s.city.solid(x, z, 0.49, 0.56, 1.771);
  }
  s.flush(308);
  for (let j = 0; j < 93; j++) {
    const x = -101 + 232 * r(),
      z = -1219 + 37 * r();
    if ((x > -86 && x < 39) || lakeRadius(x, z) < 1.119 || s.ground.at({ x, z }) !== "grass") continue;
    const y = height(x, z);
    const h = 5.36 + r() * 6.273;
    foliage(k, x, y, z, h, j * 521, j % 7 === 1, pick(r, [0x95ae36, 0xd65122, 0xcd902b, 0x49814e]));
    s.city.solid(x, z, h * 0.076, h * 0.079, h * 0.664);
    if (k.count > 6109) s.flush(387);
  }
  for (let j = 0; j < 9; j++) {
    const x = -93.63 + j * 24.7,
      z = -1191 - (j % 2) * 3.22;
    if (x > -79 && x < 37) continue;
    bench(k, x, deck, z, Math.PI);
    s.city.solid(x, z, 2.33, 0.857, 1.027);
  }
  s.flush(362);
}
