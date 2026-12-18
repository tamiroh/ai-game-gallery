import { Fx, Kit, pick, tone, type V } from "./kit";
import { dice, height, shoreline, TAU } from "./map";
import { person } from "./life";
import { cream, iron, lantern, palm, railColor, vending, wood, type Scenery } from "./scenery";

const white = 0xfffcdf,
  red = 0xf74348,
  teal = 0x0c8595,
  navy = 0x20425e,
  gold = 0xffb530;
const colors = [0xff5d51, 0x1badaf, 0xfabb38, 0xf56786, 0x32bb87, 0x4186d2];
export function parasol(k: Kit, c: number, h = 2.53, r = 1.526) {
  k.post(0, -0.092, 0, 0.048, h, iron, Fx.paint, 6);
  const n = 12;
  const canopy = (j: number, t: number): V => [
    Math.sin((TAU * j) / n) * r * t,
    h - 0.429 * t ** 1.7,
    Math.cos((TAU * j) / n) * r * t,
  ];
  for (let j = 0; j < n; j++) {
    const col = j % 2 === 0 ? c : white;
    const a = canopy(j, 1),
      b = canopy(j + 1, 1),
      tip = canopy(j, 0);
    const d: V = [a[0], a[1] - 0.16, a[2]],
      e: V = [b[0], b[1] - 0.16, b[2]];
    k.tri(tip, a, b, col);
    k.tri(tip, b, a, tone(col, 0.878));
    k.quad(a, d, e, b, col);
    k.quad(b, e, d, a, col);
    if (j % 2 === 0) k.rod([0, h - 0.616, 0], canopy(j, 0.748), 0.021, railColor, Fx.paint, 4, 0.015, false);
  }
  k.post(0, h - 0.057, 0, 0.066, 0.153, white);
}
export function pennant(k: Kit, x: number, y: number, z: number, c: number, scale = 1) {
  k.post(x, y, z, 0.049 * scale, 3.573 * scale, iron, Fx.paint, 5);
  k.oval(x, y + 3.593 * scale, z, 0.143 * scale, 0.138 * scale, 0.138 * scale, gold, Fx.lamp, 6, 4);
  const edge = (t: number, d: number): V => [x + scale * t * 1.62, y + scale * (3.045 + d * (0.432 - t * 0.165)), z];
  const n = 7;
  for (let i = 0; i < n; i++) {
    const a = edge(i / n, -1),
      b = edge((i + 1) / n, -1),
      u = edge(i / n, 1),
      v = edge((i + 1) / n, 1);
    const color = i === 2 ? white : c;
    k.quad(a, b, v, u, color, Fx.flag, 1 / n, 1, i / n);
    k.quad(u, v, b, a, color, Fx.flag, 1 / n, 1, i / n);
  }
}
export function boards(k: Kit, x: number, y: number, z: number) {
  for (let j = 0; j < 4; j++) {
    const c = colors[j];
    const h = 2.23 + j * 0.18;
    const px = x + j * 0.644;
    k.oval(px, y + h * 0.417, z, 0.614, h, 0.142, c, Fx.paint, 9, 9, 0.3, 0, 0.085, 0.842);
    k.oval(px, y + h * 0.417, z - 0.062, 0.163, h * 0.939, 0.063, white, Fx.paint, 8, 6, 0.3, 0, 0.085, 0.779);
  }
  k.box(x + 0.935, y + 0.513, z - 0.297, 2.81, 0.083, 0.074, wood);
  for (const p of [-0.413, 2.283]) k.post(x + p, y - 0.076, z - 0.296, 0.064, 0.717, iron);
}
function beachClub(s: Scenery, x: number, z: number, c: number) {
  const { city, kit: k } = s;
  const base = height(x, z);
  k.local(x, base, z, 0, () => {
    k.box(0, -0.142, 0, 19.146, 0.37, 12.944, 0xc28d61, Fx.deck);
    k.box(-2.861, 1.648, 0, 10.261, 3.171, 6.841, c, Fx.siding);
    for (let j = -2; j <= 2; j++) {
      const a = j * 2.238;
      for (let side of [-1, 1]) k.post(a - 3, 0.024, 4.745 * side, 0.131, 3.678, wood, Fx.paint, 6);
    }
    for (const side of [-1, 1]) {
      k.local(-2.835, 0, 0, side > 0 ? 0 : Math.PI, () => {
        k.box(0, 1.93, 3.547, 9.072, 1.673, 0.381, navy);
        k.front(0, 1.92, 3.743, 9.03, 1.657, 0xffffff, Fx.shop + 7, 3);
        k.box(0, 1.093, 3.774, 9.52, 0.169, 0.86, white);
        for (let i = -3; i <= 3; i++) {
          k.post(i * 1.259, 0, 4.566, 0.063, 0.732, iron);
          k.post(i * 1.259, 0.732, 4.566, 0.316, 0.118, gold, Fx.paint, 9);
          lantern(k, i * 1.233, 3.12, 4.473, i % 2 === 0 ? 0xff5b43 : 0xffd062, 0.24);
        }
        k.box(0, 4.523, 2.624, 12.457, 0.283, 5.591, wood, Fx.deck, 0.381);
        for (let i = -7; i <= 7; i++) {
          k.box(i * 0.831, 4.646, 2.68, 0.831, 0.13, 5.684, i % 2 === 0 ? c : white, Fx.paint, 0.381);
          k.box(i * 0.831, 3.471, 5.261, 0.83, 0.382, 0.104, i % 2 === 0 ? c : white);
        }
        k.box(0, 5.585, 3.774, 7.287, 1.976, 0.288, navy);
        k.front(0, 5.588, 3.93, 7.148, 1.858, 0xffffff, Fx.directory + 5);
        k.box(0, 4.602, 3.971, 7.252, 0.092, 0.124, 0xffd787, Fx.lamp);
      });
    }
    k.box(2.378, 1.86, 0.591, 0.129, 1.612, 4.223, navy);
    k.local(2.451, 1.872, 0.589, Math.PI / 2, () => k.front(0, 0, 0, 4.185, 1.593, 0xffffff, Fx.shop));
    k.box(2.596, 1.026, 0.583, 0.601, 0.119, 4.658, white);
    k.local(3.31, 0.049, 0.7, Math.PI / 2, () => person(k, 6237, "serve"));
    boards(k, 4.137, 0.036, -4.872);
    pennant(k, 7.552, 0, 4.843, c, 1.625);
    vending(k, 2.928, 0.041, 3.381, Math.PI / 2, true);
    for (const u of [-0.82, 2.889]) {
      k.local(7.144, 0.043, u, 0, () => {
        parasol(k, u > 0 ? red : teal);
        k.post(0, 0.961, 0, 1.096, 0.094, wood, Fx.deck, 14);
        k.post(0, 0.046, 0, 0.168, 0.917, iron);
      });
    }
  });
  for (const side of [-1, 1]) s.view.lamps.lamp(x - 2.835, z + side * 4.51, 11, 0xff9c58, 0.937);
  city.solid(x - 2.864, z, 10.637, 7.693, 5.829);
  city.footprints.push({ x: x - 2.864, z, w: 12.468, d: 10.492 });
  city.solid(x + 5.165, z - 4.869, 2.76, 0.579, 2.749);
  for (const u of [-0.82, 2.889]) city.solid(x + 7.144, z + u, 1.812, 1.803, 1.036);
  s.flush(479);
}
function guardhouse(s: Scenery, x: number, z: number) {
  const { kit: k, city } = s;
  k.local(x, height(x, z), z, 0, () => {
    for (let i of [-1, 1]) {
      for (let j of [-1, 1]) {
        k.post(i * 1.975, -0.526, j * 1.614, 0.14, 3.74, white, Fx.paint, 6);
        k.rod([i * 1.975, 0.61, j * 1.614], [-i * 1.975, 3.1, j * 1.614], 0.096, wood);
      }
      k.box(0, 4.521, i * 1.657, 3.224, 1.134, 0.14, 0x214a70, Fx.glass);
      k.box(i * 1.79, 4.521, 0, 0.137, 1.149, 3.026, 0x366a7b, Fx.glass);
      k.box(i * 2.364, 3.664, 0, 0.071, 0.103, 5.317, white);
      for (let j = -2; j <= 2; j++) k.post(i * 2.364, 2.916, j * 1.296, 0.042, 0.796, white);
      k.box(0, 3.68, i * 2.64, 4.773, 0.119, 0.082, white);
      k.box(0, 3.66, i * 2.69, 1.021, 0.901, 0.041, white);
      k.box(0, 3.668, i * 2.717, 0.262, 0.71, 0.044, red);
      k.box(0, 3.668, i * 2.719, 0.711, 0.262, 0.044, red);
    }
    k.box(0, 2.919, 0, 5.251, 0.304, 5.463, red);
    k.box(0, 4.125, 0, 3.52, 2.398, 3.281, red, Fx.siding);
    k.box(0, 5.47, 0, 4.456, 0.319, 4.477, white);
    k.box(0, 5.731, 0, 4.729, 0.163, 4.71, red);
    pennant(k, 0, 5.783, 0, teal, 1.149);
    for (const side of [-1, 1]) k.rod([side * 0.531, -0.182, -4.969], [side * 0.531, 3.094, -2.573], 0.079, white);
    for (let i = 0; i < 9; i++) k.box(0, i * 0.356, -4.743 + i * 0.25, 1.149, 0.069, 0.248, wood);
    boards(k, 2.789, -0.046, -1.625);
  });
  city.solid(x, z, 4.318, 3.584, 5.832);
  city.solid(x, z - 3.373, 1.21, 3.19, 2.812);
  city.solid(x + 3.857, z - 1.671, 2.807, 0.89, 2.327);
  city.footprints.push({ x, z, w: 4.561, d: 4.563 });
}
function players(s: Scenery) {
  const { kit: k, city } = s;
  const x = -482,
    z = 657;
  s.view.lamps.lamp(x, z + 1.91, 14.62, 0xffae54, 0.898);
  for (let i = 0; i < 6; i++) {
    const a = (i - 2.5) * 0.739;
    const px = x + Math.sin(a) * 3.813,
      pz = z + Math.cos(a) * 3.813;
    k.local(px, 0, pz, a, () => {
      person(k, 3359 * i + 67, "drums");
      const c = colors[i];
      k.post(0, 0.001, -0.525, 0.257, 0.935, c, Fx.paint, 11, 0.338);
      k.post(0, 0.932, -0.525, 0.342, 0.054, white, Fx.paint, 11);
      for (const y of [0.153, 0.619, 0.866]) k.post(0, y, -0.525, 0.28 + y * 0.084, 0.058, wood, Fx.paint, 11);
      for (let n = 0; n < 8; n++) {
        const a = (TAU * n) / 8,
          b = a + 0.326;
        k.rod(
          [0.289 * Math.cos(a), 0.201, -0.525 + 0.294 * Math.sin(a)],
          [0.34 * Math.cos(b), 0.869, -0.525 + 0.34 * Math.sin(b)],
          0.014,
          cream,
          Fx.paint,
          4,
          0.014,
          false,
        );
      }
    });
    city.solid(px, pz, 0.738, 0.981, 1.66);
  }
  for (const side of [-1, 1]) {
    k.post(x + side * 5.53, 0, z + 1.783, 0.073, 3.937, wood);
    k.post(x + side * 5.53, 3.631, z + 1.783, 0.17, 0.38, 0xff8c31, Fx.neon);
  }
  const at = (t: number): V => [x + (t - 0.5) * 11.06, 3.907 - 3.94 * t * (1 - t), z + 1.783];
  for (let j = 0; j < 15; j++) {
    k.rod(at(j / 15), at((j + 1) / 15), 0.018, navy, Fx.wire, 4, 0.018, false);
    const [px, py, pz] = at((j + 0.5) / 15);
    lantern(k, px, py - 0.141, pz, j % 2 ? 0xffbb35 : 0xf8573e, 0.181);
  }
  s.flush(327);
}
export function chairs(k: Kit, c: number) {
  for (const side of [-1, 1]) {
    k.local(side * 1.22, 0, 0.283, side * 0.117, () => {
      for (const x of [-0.343, 0.343]) {
        k.rod([x, 0.194, 1.023], [x, 0.237, -0.414], 0.038, cream, Fx.paint, 5);
        k.rod([x, 0.237, -0.414], [x, 0.791, -1.062], 0.039, cream, Fx.paint, 5);
        for (const m of [-1, 1]) k.rod([x, 0.237, m * 0.653], [x, -0.147, m * 0.524], 0.034, wood, Fx.paint, 5);
      }
      k.box(0, 0.221, 0.309, 0.682, 0.055, 1.456, c);
      k.box(0, 0.514, -0.739, 0.682, 0.048, 0.851, c, Fx.paint, 0.708);
      k.box(0, 0.722, -0.913, 0.643, 0.104, 0.254, white, Fx.paint, 0.708);
    });
  }
}
function court(s: Scenery, x: number, z: number) {
  const { kit: k, city } = s;
  for (const side of [-1, 1]) {
    k.post(x, 0, z + side * 5, 0.085, 2.629, gold);
    k.flat(x, -0.031, z + side * 5, 17, 0.091, white);
    k.flat(x + 8.5 * side, -0.031, z, 0.088, 10, white);
    city.solid(x, z + side * 5, 0.227, 0.229, 2.58);
    k.local(x + side * 5.09, 0, z - 2.231 * side, side * 1.891, () => person(k, 734 + 31 * side, "stand"));
  }
  city.solid(x, z, 0.101, 10, 2.5);
  for (let j = 0; j <= 6; j++) k.box(x, 1.473 + j * 0.18, z, 0.018, j === 6 ? 0.109 : 0.019, 10, white);
  for (let j = 0; j <= 50; j++) k.box(x, 2, z - 5 + j * 0.2, 0.019, 1.054, 0.018, white);
  k.oval(x - 4, 0.168, z - 0.826, 0.334, 0.334, 0.334, gold);
  k.post(x - 4, 0.108, z - 0.826, 0.171, 0.085, white);
}
export function beach(s: Scenery) {
  const { kit: k, city } = s;
  const rng = dice(1582);
  beachClub(s, -506, 649, teal);
  beachClub(s, -681, 648, red);
  beachClub(s, -351, 651, 0x198e73);
  guardhouse(s, -452, 664);
  guardhouse(s, -731, 664);
  court(s, -547, 659);
  court(s, -633, 658);
  s.flush(423);
  players(s);
  for (let j = 0; j < 36; j++) {
    const x = -790.6 + j * 14.814;
    if (Math.abs(x + 478) < 6.3) continue;
    const z = 636.938 + rng() * 2.55;
    palm(k, x, z, 5.893 + rng() * 5.653, j * 274);
    city.solid(x, z, 0.576, 0.564, 6.71);
    if (j % 2 === 0) pennant(k, x + 3.547, 0, z + 0.187, pick(rng, colors), 1.216);
    if (j % 5 === 4) s.flush(453);
  }
  s.flush(453);
  for (let i = 0; i < 8; i++) {
    const start = -786 + i * 63;
    const chairsHere: { x: number; y: number; z: number; angle: number; c: number }[] = [];
    for (let j = 0; j < 6; j++) {
      const x = start + 10.43 * j + 3.11 * rng(),
        z = 668 + 7.981 * rng();
      if (Math.abs(x + 452) < 5.352 || Math.abs(x + 731) < 5.526 || Math.abs(x + 563) < 12.829) continue;
      const y = height(x, z);
      const angle = (rng() - 0.5) * 0.83;
      const c = pick(rng, colors);
      k.local(x, y, z, angle, () => parasol(k, c, 2.271 + rng() * 0.44, 1.579 + rng() * 0.27));
      city.solid(x, z, 0.155, 0.155, 2.284);
      chairsHere.push({ x, y, z, angle, c });
      const towelX = x + 3.717,
        towelZ = z - 5.184;
      if (towelZ < 667 && Math.abs(towelX + 563) > 8)
        k.flat(towelX, height(towelX, towelZ) + 0.004, towelZ, 1.072, 1.957, pick(rng, colors));
    }
    s.flush(421);
    s.detail(start + 32, 662, 121, (k) => {
      for (const [index, t] of chairsHere.entries()) {
        k.local(t.x, t.y, t.z, t.angle, () => chairs(k, t.c));
        if (index % 2 === 1) {
          const x = t.x + 3.061,
            z = t.z + 3.179;
          k.local(x, height(x, z), z, 2.52 + i, () => person(k, 396 + i * 843 + index, "stand"));
        }
      }
    });
  }
  for (let i = 0; i < 47; i++) {
    const x = -748 + 427 * rng(),
      z = shoreline(x) - 2.85 + rng() * 4.3;
    const r = 0.053 + 0.061 * rng();
    if (Math.abs(x + 563) < 8.21) continue;
    k.oval(
      x,
      height(x, z) - 0.033,
      z,
      2.37 * r,
      r * 1.272,
      1.731 * r,
      pick(rng, [0xe4cdac, 0xb49476, 0xb0735a]),
      Fx.stone,
      6,
      3,
    );
  }
  s.flush(206);
}
