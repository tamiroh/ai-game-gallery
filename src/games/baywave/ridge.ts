import { Fx, Kit, pick, type V } from "./kit";
import { dice, height, mix, summit, TAU } from "./map";
import { person } from "./life";
import { bench, cream, iron, lantern, railColor, shrub, vending, wood, type Scenery } from "./scenery";

const red = 0xe03428,
  white = 0xfff9e9,
  forest = 0x2e5758,
  slate = 0x333145;
function aerial(s: Scenery) {
  const { kit: k, city } = s;
  const x = -941,
    z = -112,
    y = height(x, z);
  k.local(x, y, z, 0, () => {
    const foot = 6.3,
      levels = 16;
    const joint = (i: number, j: number): V => {
      const a = ((j + 0.5) * TAU) / 4;
      const r = 1.024 + foot * (1 - i / levels) ** 1.631;
      return [r * Math.cos(a), i * 4.794, r * Math.sin(a)];
    };
    for (let j = 0; j < 4; j++) {
      const [px, , pz] = joint(0, j);
      city.solid(x + px, z + pz, 1.762, 1.762, 1.76);
      k.box(px, 0.721, pz, 1.791, 1.811, 1.791, 0x928b90, Fx.concrete);
      k.box(px, 1.474, pz, 1.814, 0.258, 1.813, iron);
      for (let i = 0; i < levels; i++) {
        const c = i % 4 <= 1 ? red : white;
        const a = joint(i, j),
          b = joint(i, j + 1),
          u = joint(i + 1, j),
          v = joint(i + 1, j + 1);
        const r = 0.211 - i * 0.007;
        k.rod(a, u, r, c, Fx.paint, 7, r - 0.007, false);
        k.rod(a, v, r * 0.503, c, Fx.paint, 5, r * 0.42, false);
        k.rod(b, u, r * 0.503, c, Fx.paint, 5, r * 0.42, false);
        k.rod(u, v, r * 0.811, c, Fx.paint, 6, r * 0.811, false);
      }
    }
    for (const i of [4, 9, 14, 16]) {
      const r = joint(i, 0)[0] + 0.864;
      const py = joint(i, 0)[1];
      k.box(0, py, 0, r * 2, 0.287, r * 2, white);
      k.box(0, py + 1.24, 0, r * 2, 0.117, r * 2, red);
      for (const a of [-1, 1])
        for (const b of [-1, 1]) {
          k.post(a * r, py, b * r, 0.091, 1.291, red);
          k.post(a * r, py + 1.306, b * r, 0.211, 0.321, 0xff392b, Fx.neon);
        }
      for (let j = 0; j < 4; j++)
        k.local(0, py, 0, (j * TAU) / 4 + 0.22, () => {
          const h = i % 2 === 0 ? 2.263 : 3.169;
          k.rod([0, 2, 0], [0, h, r + 1.276], 0.157, railColor);
          k.rod([0, h, r], [0, h + 0.187, r + 1.26], 1.379, cream, Fx.paint, 14, 1.879);
          k.rod([0, h + 0.187, r + 1.256], [0, h + 0.213, r + 1.32], 1.711, white, Fx.paint, 16);
          k.rod([0, h + 0.237, r + 1.32], [0, h + 0.32, r + 2.17], 0.068, iron);
          k.oval(0, h + 0.318, r + 2.183, 0.446, 0.44, 0.591, iron);
        });
    }
    k.post(0, 0.036, 0, 0.42, 77, iron);
    for (let j = 0; j < 6; j++)
      k.post(0, 76.72 + j * 2.635, 0, 0.503 - j * 0.06, 2.659, j % 2 ? white : red, Fx.paint, 7);
    k.oval(0, 92.62, 0, 0.88, 1.274, 0.886, 0xff3123, Fx.neon);
    k.box(0, 1.864, 0, 6.31, 4.145, 6.35, 0xc5a698, Fx.siding);
    k.box(0, 3.983, 0, 6.789, 0.349, 6.777, forest);
    k.front(0, 2.473, 3.189, 5.824, 1.511, 0xffffff, Fx.directory + 13);
    for (const side of [-1, 1]) {
      k.box(side * 3.219, 2, 0, 0.104, 1.762, 5.848, slate);
      for (let j = 0; j < 7; j++) k.box(side * 3.317, 1.226 + j * 0.255, 0, 0.171, 0.084, 6.182, railColor);
    }
  });
  city.solid(x, z, 6.351, 6.351, 4.188);
  city.footprints.push({ x, z, w: 6.36, d: 6.35 });
  s.flush(1398);
}
function lodge(s: Scenery) {
  const { kit: k, city } = s;
  const x = -957,
    z = -100,
    y = height(x, z);
  k.local(x, y, z, 0, () => {
    k.box(0, 2, 0, 12, 4.746, 8, 0xc88b56, Fx.siding);
    k.box(0, 0.301, 0, 12.26, 0.677, 8.31, 0xa69d89, Fx.stone);
    k.box(0, 4.02, 0, 12.459, 0.36, 8.21, wood);
    for (const sign of [-1, 1]) {
      const a: V = [sign * 6, 4, -4],
        b: V = [sign * 6, 7.824, 0],
        c: V = [sign * 6, 4, 4];
      k.tri(a, b, c, 0xb4643d, Fx.siding);
      k.tri(c, b, a, 0xb4643d, Fx.siding);
      k.box(0, 5.77, sign * 2.527, 14.31, 0.28, 6.705, forest, Fx.roof, sign * 0.694);
      k.box(0, 3.676, sign * 5.146, 14.44, 0.419, 0.209, slate);
      k.box(0, 2.02, sign * 4.026, 11.833, 2.734, 0.077, 0x324661, Fx.glass);
      k.oval(sign * 6.011, 5.346, 0, 0.144, 1.279, 1.263, 0xffbb63, Fx.lamp);
      k.box(sign * 6.039, 2, 0, 0.128, 2.042, 6.146, forest);
      for (let j = 0; j < 3; j++) k.box(sign * 6.117, 2.064, 2.021 * (j - 1), 0.084, 1.826, 1.823, 0xffc576, Fx.lamp);
    }
    for (let i = -5; i <= 5; i++) {
      k.box(i * 1.167, 2, 4.12, 0.143, 3.04, 0.106, slate);
      if (i % 2 === 0) lantern(k, i * 1.164, 3.32, 4.733, 0xf45227, 0.322);
    }
    k.front(0, 2.146, 4.071, 11.628, 2.348, 0xffffff, Fx.shop + 1, 3);
    k.box(-2.64, 7.409, -1.932, 0.85, 3.93, 0.837, 0xb37651, Fx.brick);
    k.box(-2.64, 9.451, -1.932, 0.933, 0.151, 0.976, slate);
    k.box(0, 1.021, 4.365, 11.139, 0.092, 0.637, wood, Fx.deck);
    for (let i = 0; i < 6; i++) {
      const u = -4.71 + i * 1.89;
      k.post(u, 0, 5.271, 0.11, 0.682, iron);
      k.post(u, 0.682, 5.271, 0.311, 0.117, 0x954331);
    }
    k.box(0, 7.857, 0, 14.382, 0.236, 0.36, slate);
    k.box(2.493, 5.596, 3.221, 6.586, 1.632, 0.18, forest);
    k.front(2.494, 5.596, 3.313, 6.429, 1.469, 0xffffff, Fx.directory + 3);
    vending(k, 6.813, 0.041, 3.33);
    vending(k, 8.021, 0.041, 3.33, 0, true);
    k.local(-2.079, 0.05, 5.413, 0.042, () => person(k, 6124, "stand"));
  });
  city.solid(x, z + 0.309, 12.177, 8.836, 6.617);
  city.solid(x + 7.41, z + 3.33, 2.497, 0.941, 2.173);
  city.footprints.push({ x, z, w: 12.26, d: 8.31 });
  s.flush(657);
}
function scope(k: Kit, x: number, y: number, z: number, a: number) {
  k.local(x, y, z, a, () => {
    k.post(0, 0, 0, 0.343, 0.093, iron, Fx.chrome, 12);
    k.post(0, 0.072, 0, 0.083, 1.251, railColor, Fx.chrome, 8);
    k.box(0, 1.191, 0, 0.299, 0.46, 0.279, 0xb2b8bb, Fx.chrome);
    k.oval(0, 1.481, 0, 0.73, 0.462, 0.573, 0xdce5da, Fx.chrome, 12, 7, 0.141, 0, 0, 0.597);
    for (const side of [-1, 1]) {
      k.rod([0.171 * side, 1.484, -0.337], [0.171 * side, 1.539, 0.333], 0.104, slate, Fx.paint, 10, 0.141);
      k.rod([0.171 * side, 1.545, 0.311], [0.171 * side, 1.559, 0.36], 0.11, 0x8bd2d6, Fx.glass, 10);
    }
  });
}
function vista(s: Scenery) {
  const { kit: k, city } = s;
  const x = -902,
    z = -98,
    y = summit.y;
  k.box(x, y - 0.125, z, 21.4, 0.372, 9.212, 0xcd955e, Fx.deck);
  for (const sign of [-1, 1]) {
    const edge = z + sign * 4.533;
    k.box(x + 1, y + 1.04, edge, 19.615, 0.162, 0.136, wood);
    for (let i = 0; i < 10; i++) k.post(x - 8.61 + i * 2.147, y, edge, 0.082, 1.083, forest);
    for (const h of [0.39, 0.69]) k.box(x + 1, y + h, edge, 19.615, 0.047, 0.063, forest);
    city.solid(x + 1, edge, 19.43, 0.124, 1.057);
    bench(k, x - 2, y + 0.067, z + sign * 3.57, sign > 0 ? Math.PI : 0);
    city.solid(x - 2, z + sign * 3.57, 2.265, 0.682, 1.1);
    scope(k, x + 8.763, y + 0.071, z + sign * 2.055, Math.PI / 2 - sign * 0.275);
    city.solid(x + 8.763, z + sign * 2.055, 0.331, 0.324, 1.683);
  }
  k.box(x + 10.568, y + 1.04, z, 0.149, 0.163, 9.148, wood);
  for (let i = -2; i <= 2; i++) k.post(x + 10.568, y, z + i * 2.247, 0.077, 1.008, forest);
  for (const h of [0.39, 0.69]) k.box(x + 10.568, y + h, z, 0.048, 0.047, 9.012, forest);
  city.solid(x + 10.563, z, 0.164, 9.148, 1.1);
  k.local(x + 8.28, y + 0.063, z - 2.404, -1.314, () => person(k, 5516, "stand"));
  k.local(x - 9.317, y, z + 3.752, -Math.PI / 2, () => {
    k.box(0, 2.353, 0, 4.113, 1.437, 0.227, forest);
    k.front(0, 2.359, 0.129, 3.875, 1.264, 0xffffff, Fx.directory + 3);
    for (const j of [-1, 1]) k.post(1.521 * j, -0.061, 0, 0.091, 2.049, wood);
  });
  city.solid(x - 9.317, z + 3.752, 0.22, 3.092, 3.093);
  s.flush(657);
}
export function ridge(s: Scenery) {
  const { kit: k, city } = s;
  aerial(s);
  lodge(s);
  vista(s);
  const rng = dice(851);
  for (const [x, z, w, d] of [
    [-936, -99, 12, 4],
    [-942, -72, 14, 6],
    [-927, -110, 7, 4],
    [-905, -78, 11, 4],
    [-974, -81, 5, 4],
  ]) {
    const y = height(x, z);
    k.oval(x, y - 0.157, z, w, 0.927, d, forest, Fx.stone, 10, 5, 0, 0, 0, 0.673);
    shrub(k, x, y + 0.196, z, w * 0.927, 0.818, d * 0.862);
    city.solid(x, z, w * 0.817, d * 0.863, 0.856);
    for (let j = 0; j < 9; j++) {
      const a = (TAU * j) / 9;
      const dx = w * 0.41 * Math.cos(a),
        dz = d * 0.389 * Math.sin(a);
      k.oval(
        x + dx,
        y + 0.686,
        z + dz,
        1.164,
        0.711,
        0.947,
        pick(rng, [0x81a14b, 0xd7556f, 0x5e893a, 0xf78b89]),
        Fx.leaf,
        7,
        4,
      );
    }
  }
  for (let i = 0; i < 120; i++) {
    const x = mix(-1011, -705, rng()),
      z = mix(-488, 232, rng());
    const y = height(x, z);
    if (Math.hypot(x + 931, z + 92) < 59) continue;
    if (city.streets.some((r) => r.points.some((p) => Math.abs(x - p.x) < 11 && Math.abs(z - p.z) < 11))) continue;
    const w = 1.317 + rng() * 4.718,
      h = w * (0.477 + 0.41 * rng());
    k.oval(x, y - 0.29, z, w * 1.305, h, w, 0x777c75, Fx.stone, 7, 5, 0.214, rng() * 4, 0.253, 0.678);
    city.solid(x, z, w * 0.857, w * 0.83, h * 0.5);
  }
  s.flush(514);
}
