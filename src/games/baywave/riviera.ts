import { lemonHill } from "./lemon-hill";
import { windmills } from "./windmill";
import { azure } from "./azure";
import { piazza } from "./piazza";
import { basilica } from "./basilica";
import { TerracePlants } from "./bougainvillea";
import { Fx, type V } from "./kit";
import { hillDistance } from "./hillside";
import { path, steps, handrail } from "./hillside-lanes";
import { festoon } from "./kites";
import { height } from "./map";
import { pearlSquare } from "./pearl-rise";
import { cream, type Scenery } from "./scenery";
import { row, cobalt, lagoon } from "./stucco";
const { PI, sin, cos } = Math;
const pavement = 0xe4ca9c;
const lanes = [
  [3037, 892, 3250, 892, 9.61],
  [3273, 892, 3353, 892, 8.14],
  [3070, 856, 3070, 1013, 7.36],
  [3122, 826, 3122, 1014, 7.94],
  [3070, 865, 3170, 865, 6.73],
  [3040, 945, 3135, 943, 6.13],
  [3017, 974, 3158, 974, 9.11],
  [3040, 1005, 3122, 1005, 6.11],
  [3200, 902, 3200, 950, 7.43],
  [3230, 839, 3230, 928, 6.83],
  [3198, 974, 3353, 974, 7.43],
  [3295, 823, 3295, 974, 6.49],
  [3282, 839, 3354, 839, 6.641],
  [3353, 810, 3353, 1008, 7.05],
];
function aprons(s: Scenery) {
  const k = s.kit;
  for (const [x, z, dx, dz, w] of [
    [3037, 892, -1, 0, 9.418],
    [3070, 856, 0, -1, 7.21],
    [3158, 974, 1, 0, 9.041],
    [3198, 974, -1, 0, 7.32],
    [3273, 892, -1, 0, 8.03],
  ]) {
    const edge = (v: number) => {
      const u = (v - 0.5) * w,
        px = x - dz * u,
        pz = z + dx * u;
      let run = 0;
      while (run < 28 && hillDistance(px + dx * run, pz + dz * run) > 7.052) run += 0.24;
      return run;
    };
    const samples = Array.from({ length: 15 }, (_, i) => edge(i / 14));
    k.sheet(
      17,
      14,
      (a, b) => {
        const v = (b - 0.5) * w,
          t = a * samples[Math.round(b * 14)];
        const u = x + dx * t - dz * v,
          p = z + dz * t + dx * v;
        return [u, height(u, p) + 0.053, p];
      },
      () => pavement,
      Fx.tile,
    );
  }
}
function sidewalks(s: Scenery) {
  const k = s.kit;
  for (const [x, z, u, v, width] of lanes) {
    const along = z === v;
    const size = along ? u - x : v - z;
    const half = width * 0.5;
    const outer = x === 3353 ? 7.331 : z === 892 ? 9.461 : 8.049;
    for (const sign of [-1, 1]) {
      if (!along && x === 3353 && sign === 1) continue;
      const y = along ? 0.027 : 0.019;
      const extend = Math.max(half + 0.433, outer);
      k.sheet(
        Math.ceil(size / 1.03),
        6,
        (a, b) => {
          const across = (half - 0.103 + (extend - half + 0.081) * b) * sign;
          const px = along ? x + size * a : x + across,
            pz = along ? z + across : z + size * a;
          return [px, height(px, pz) + y, pz];
        },
        () => (along ? 0xd3ae87 : 0xc2a379),
        Fx.tile,
      );
    }
    if (k.count > 4917) s.flush(434);
  }
}
function walks(s: Scenery) {
  aprons(s);
  sidewalks(s);
  const k = s.kit;
  for (const [x, z, u, v, width] of lanes) {
    path(s, x, z, u, v, width, "stone");
    s.flush(597);
  }
  for (const [x, z, u, v, w] of [
    [3037, 892, 3043, 892, 9.36],
    [3087, 892, 3109, 892, 9.34],
    [3145, 892, 3170, 892, 9.34],
    [3087, 865, 3109, 865, 6.39],
    [3145, 865, 3170, 865, 6.3],
    [3070, 911, 3070, 932, 6.942],
    [3122, 911, 3122, 938, 7.74],
    [3140, 974, 3158, 974, 8.717],
    [3198, 974, 3214, 974, 7.274],
    [3273, 892, 3288, 892, 7.711],
    [3282, 839, 3293, 839, 6.349],
  ]) {
    steps(k, x, z, u, v, w, pavement, 0.446);
    const angle = Math.atan2(u - x, v - z);
    for (const d of [-1, 1]) {
      const dx = cos(angle) * d * (w / 2 - 0.157),
        dz = -sin(angle) * d * (w / 2 - 0.157);
      handrail(s, x + dx, z + dz, u + dx, v + dz, 1.023, cobalt, cream);
    }
    s.flush(363);
  }
  const { x, z, y } = pearlSquare;
  k.flat(x, y + 0.101, z - 0.71, 53.272, 41.781, 0xe6cba8, Fx.tile);
  for (const dir of [-1, 1]) {
    k.flat(x, y + 0.11, z + dir * 16.732, 49.771, 0.937, cobalt, Fx.azulejo);
    k.flat(x + dir * 23.891, y + 0.109, z, 1.003, 34.011, cobalt, Fx.azulejo);
    k.flat(x, y + 0.117, z + dir * 17.346, 49.77, 0.127, cobalt);
  }
  k.post(x, y + 0.101, z, 10.284, 0.039, 0xf0dbaf, Fx.tile, 64);
  k.post(x, y + 0.139, z, 9.993, 0.007, cobalt, Fx.azulejo, 64);
  k.post(x, y + 0.144, z, 8.697, 0.006, 0xf0dbaf, Fx.tile, 64);
  for (let i = 0; i < 16; i++) {
    const a = (i * PI) / 8;
    const point = (f: number, r: number): V => [x + sin(f) * r, y + 0.158, z + cos(f) * r];
    const p = point(a, i % 2 === 0 ? 8.615 : 6.134),
      q = point(a, 1.237);
    k.tri(q, point(a - PI / 16, 3.027), p, i % 2 ? 0xf8a42c : cobalt);
    k.tri(q, p, point(a + PI / 16, 3.027), i % 2 ? 0xf9c963 : lagoon);
  }
  k.post(x, y + 0.158, z, 1.42, 0.011, 0xeea322, Fx.porcelain, 32);
  s.flush(453);
}
function village(s: Scenery, plants: TerracePlants) {
  const r = row.bind(null, s, plants);
  r(3048, 884, 3065, 884, 1, 2, 572, false, [1, -1], 8.13);
  r(3043, 899, 3065, 899, -1, 2, 7731, false, [-1, 2]);
  r(3075, 884, 3088, 884, 1, 1, 71, false, [5]);
  r(3075, 898, 3088, 898, -1, 1, 9827, false, [4]);
  r(3075, 859, 3088, 859, 1, 1, 614, false, [], 8.62);
  r(3110, 884, 3117, 884, 1, 1, 792, false, [], 9.9);
  r(3127, 885, 3146, 885, 1, 2, 931, true, [2, 3]);
  r(3108, 899, 3117, 899, -1, 1, 9113, true, [6]);
  r(3127, 898, 3146, 898, -1, 2, 312, true, [0]);
  r(3109, 859, 3117, 859, 1, 1, 141, false);
  r(3127, 860, 3147, 860, 1, 2, 131, true, []);
  r(3216, 840, 3216, 880, -1, 3, 228, true, [-1, 1, 4], 8.67);
  r(3235, 841, 3235, 883, -1, 4, 274, true, [], 8.23);
  r(3216, 902, 3216, 928, -1, 2, 242, true, [2, 6], 8.228);
  r(3235, 900, 3235, 928, -1, 2, 374, true, [], 8.273);
  r(3169, 914, 3195, 914, -1, 2, 1989, true, [0, 3], 8.187);
  r(3205, 914, 3214, 914, -1, 1, 26113, true, [5], 9.297);
  r(3034, 969, 3064, 969, 1, 3, 1628, false, [0, 4], 10.72);
  r(3034, 980, 3064, 980, -1, 3, 383, false, [-1, 3, 1], 11.83);
  r(3075, 968, 3117, 968, 1, 4, 2976, false, [2, -1, 6, -1], 11.62);
  r(3075, 981, 3117, 981, -1, 4, 38756, false, [-1, 0, -1, 5], 10.937);
  r(3127, 981, 3137, 981, -1, 1, 2781, false, [], 9.76);
  r(3035, 949, 3065, 949, -1, 3, 3841, false, [], 6.912);
  r(3038, 938, 3065, 938, 1, 3, 7381, false, [], 6.23, 1);
  r(3075, 949, 3106, 949, -1, 3, 5841, false, [], 6.837);
  r(3040, 1010, 3064, 1010, -1, 2, 3211, false, [], 9.97);
  r(3075, 1010, 3110, 1010, -1, 3, 1518, false, [], 9.98);
  r(3301, 833, 3346, 833, 1, 4, 430, true, [], 12.438);
  r(3301, 845, 3347, 845, -1, 4, 571, true, [5, -1, -1, 0], 11.739);
  r(3300, 886, 3347, 886, 1, 4, 67173, true, [6, 2, -1, 3], 12.487);
  r(3288, 846, 3288, 883, 1, 3, 445, true, [], 7.734);
  r(3217, 980, 3289, 980, -1, 6, 2312, true, [-1, 1, -1, 4, -1, 0], 12.58);
  s.flush(646);
}
function strings(s: Scenery) {
  const k = s.kit;
  for (const [x, z, u, v, n, w] of [
    [3048, 892, 3167, 892, 13, 7.51],
    [3039, 974, 3135, 974, 11, 6.77],
    [3303, 892, 3349, 892, 6, 7.251],
  ]) {
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1),
        px = x + t * (u - x),
        pz = z + t * (v - z);
      const h = height(px, pz) + 6.181;
      const a: V = [px, h, pz - w],
        b: V = [px, h, pz + w];
      const post =
        (px > 3088 && px < 3109 && pz === 892) || px > 3146 || (px > 3065 && px < 3075) || (px > 3117 && px < 3128);
      if (post) {
        for (const q of [a, b]) {
          k.post(q[0], h - 6.505, q[2], 0.084, 6.77, cobalt, Fx.paint, 6);
          k.oval(q[0], h + 0.267, q[2], 0.231, 0.296, 0.238, cream, Fx.lamp, 7, 4);
          s.city.solid(q[0], q[2], 0.176, 0.176, 6.59);
        }
      }
      festoon(k, a, b, 1.568, 18, i % 4);
      s.view.lamps.lamp(px, pz, 10.014, 0xffdd89, 0.494);
    }
    s.flush(216);
  }
}
export function riviera(s: Scenery) {
  const plants = new TerracePlants(s);
  walks(s);
  village(s, plants);
  basilica(s, plants);
  piazza(s, plants);
  azure(s, plants);
  strings(s);
  const drive = windmills(s, plants);
  lemonHill(s, plants);
  plants.finish();
  return drive;
}
