import { rocketStation } from "./rocket-station";
import { cometHall } from "./comet-hall";
import { circleShelter } from "./circle-air";
import { pierSign } from "./flying-fish";
import { Grounds } from "./grounds";
import { Fx, type V } from "./kit";
import { walkway, wildflowers } from "./landscape";
import { palm, type Scenery } from "./scenery";

const sand = 0xe7b881,
  turquoise = 0x168e95,
  melon = 0xd06241,
  blue = 0x17558d,
  cream = 0xffe6b0,
  night = 0x163453,
  brass = 0xec9c31;
const { PI, sin, cos } = Math;
const quay = 49,
  road = 3382.17;
function avenue(g: Grounds) {
  const s = g.s;
  const tint = 0xdb965c;
  const center = 3423.327;
  g.draw((k) => {
    const p = (i: number, d: number): V => {
      const z = i - 8.5;
      return [d ? 3484.581 : road + 0.056 + 0.137 * z + 0.007 * z * z, 0.031, quay + z];
    };
    for (let i = 0; i < 17; i++) k.quad(p(i + 1, 0), p(i + 1, 1), p(i, 1), p(i, 0), sand, Fx.tile);
    for (const d of [-1, 1]) {
      for (const [z, w, c] of [
        [8.374, 0.257, blue],
        [8.153, 0.143, cream],
        [7.917, 0.327, turquoise],
        [4.118, 0.093, brass],
        [3.776, 0.052, brass],
      ]) {
        k.flat(center, 0.046, quay + z * d, 78.628, w, c, Fx.porcelain);
      }
    }
  });
  walkway(
    s,
    [
      [road + 0.282, quay],
      [3404, quay],
      [3445, quay],
      [3483.69, quay],
    ],
    6.312,
    Fx.cobble,
    tint,
    0.064,
  );
  g.detail(center, quay, 132, (k) => {
    for (let i = -32; i <= 32; i++) {
      const x = i * 1.176;
      for (const d of [-1, 1]) {
        if (d === 1 && x > 27.87 && x < 34.726) continue;
        k.local(x, 0.049, d * 5.786, PI / 4, () => {
          k.flat(0, 0, 0, 0.659, 0.659, i % 3 ? turquoise : blue, Fx.porcelain);
          k.flat(0, 0.003, 0, 0.313, 0.313, i % 3 ? cream : brass, Fx.porcelain);
        });
      }
    }
    for (const x of [-32.281, 32.281])
      for (let i = -6; i <= 6; i++) {
        for (let j = 0; j < 2; j++) {
          k.flat(x + 0.436 * j, 0.071, i * 0.437, 0.435, 0.435, (i + j) % 2 ? night : cream, Fx.porcelain);
        }
      }
  });
}
export function pierPalm(g: Grounds, x: number, z: number, i: number) {
  const size = 9.4 + 1.64 * cos(i * 811) + 1.12 * sin(i);
  const seed = 21247 + Math.floor(Math.abs(1583 * z + x * 93));
  g.solid(x, z, 0.632, 0.632, size);
  g.draw((k) => {
    k.post(x, 0.011, z, 1.074, 0.068, brass, Fx.chrome, 16);
    k.post(x, 0.076, z, 0.989, 0.019, 0x795144, Fx.stone, 16);
  });
  g.detail(x, z, 241, (k) => {
    palm(k, 0, 0, size, seed, 0);
    for (let j = 0; j < 9; j++) k.local(0, 0.1, 0, (j * PI) / 9, () => k.flat(0, 0, 0, 0.049, 1.84, night, Fx.panel));
  });
}
function avenueSeats(g: Grounds) {
  for (const d of [-1, 1]) {
    const z = quay + d * 7.681;
    for (const [i, x] of [3387.347, 3405.052, 3418.436, 3432.171, 3446.49, 3461.128].entries()) {
      pierPalm(g, x, z, i * 4 + d);
      if (i === 0) continue;
      const m = x - 6.261;
      if (i !== 2 && i !== 5 && !(i === 3 && d > 0)) {
        const a = d > 0 ? PI : 0;
        g.seat(m, z, a);
        if (i === 1 || d < 0) g.sitter(m + 0.342 * d, z, a);
        g.planter(m, z + d * 1.296, 6.17, 1.634, blue, true);
        g.post(m - 2.157, z, night, 0xffce86, 4.792);
      }
      g.lamp(x, z, 12.242, 0xffc778, 0.471);
    }
  }
}
function airPath(s: Scenery) {
  const g = new Grounds(s, 0, 0);
  const line = (points: number[][], tint: number, w: number, y: number) => walkway(s, points, w, Fx.cobble, tint, y);
  line(
    [
      [3454.339, quay + 2.93],
      [3455.314, 76.933],
      [3453.621, 109.213],
      [3452.69, 132.352],
      [3447.373, 163.17],
      [3446.113, 174.177],
    ],
    turquoise,
    4.673,
    0.052,
  );
  line(
    [
      [3415.364, 174.177],
      [3444, 174.177],
      [3470.882, 174.177],
    ],
    melon,
    5.338,
    0.067,
  );
  line(
    [
      [3450.235, 184.746],
      [3455.329, 179.047],
      [3456.276, 174.177],
    ],
    0x86b6bd,
    3.306,
    0.059,
  );
  line(
    [
      [3442.364, 182.379],
      [3442.364, 178.75],
      [3442.364, 174.177],
    ],
    0x86b6bd,
    3.419,
    0.059,
  );
  line(
    [
      [3453.828, 192],
      [3461.831, 192],
      [3471, 192],
    ],
    0x86b6bd,
    3.748,
    0.061,
  );
  for (const d of [-1, 1]) {
    for (const x of [3421.22, 3433.984, 3460.771]) {
      if (d > 0 && x > 3460) continue;
      g.post(x, 174.177 + d * 4.246, night, 0xffd99e, 4.327);
    }
  }
  for (const x of [3422.134, 3427.812]) {
    g.seat(x, 180.491);
    g.planter(x, 179.648, 4.211, 0.981, blue, true);
  }
  g.sitter(3422.448, 180.611);
  for (const x of [3461.979, 3458.27]) {
    g.seat(x, 196.552, PI);
    g.planter(x, 197.673, 3.547, 1.372, night, true);
  }
  g.guest(3458.431, 187.821, 1.862, 0.027, "camera");
  g.finish(529);
}
function circuitGardens(s: Scenery) {
  const g = new Grounds(s, 0, 0);
  for (const [i, [x, z]] of [
    [3416.336, 66.979],
    [3442.402, 65.239],
    [3419.711, 137.416],
    [3442.403, 138.721],
    [3459.972, 83.624],
    [3458.751, 125.141],
    [3456.396, 154.121],
  ].entries()) {
    pierPalm(g, x, z, i + 162);
    g.lamp(x, z, 13.214, 0xffc976, 0.494);
  }
  for (const [x, z, a] of [
    [3423.578, 64.397, PI * 0.5],
    [3433.64, 64.454, -PI * 0.5],
    [3424.231, 138.651, PI * 0.5],
    [3434.896, 138.874, -PI * 0.5],
    [3459.871, 90.814, -PI * 0.5],
    [3458.915, 116.741, -PI * 0.5],
    [3454.879, 160.986, -PI * 0.5],
  ]) {
    g.seat(x, z, a);
    if (x > 3440 || z > 138) g.sitter(x, z + 0.263, a);
    const d = a > 0 ? 1 : -1;
    g.planter(x - d * 1.219, z, 1.337, 4.352, blue, true);
    s.kit.flat(x + d * 1.078, 0.022, z, 4.441, 4.778, 0xd8a76f, Fx.tile);
  }
  for (const [x, z] of [
    [3413.127, 64.412],
    [3418.433, 65.932],
    [3445.197, 64.238],
    [3448.012, 67.193],
    [3417.819, 141.196],
    [3415.819, 137.816],
    [3440.076, 135.143],
    [3444.732, 138.085],
    [3456.979, 145.141],
    [3459.813, 73.593],
  ]) {
    wildflowers(s, x, z, 1.962, Math.floor(x + z * 97), 0.601);
  }
  for (const d of [-1, 1]) {
    for (const x of [3424.566, 3433.928]) g.post(x, 101.663 + d * 34.417, night, 0xffcd86, 4.123);
    g.planter(3449.31, 101.663 + d * 9.273, 1.269, 6.107, blue, true);
    g.post(3449.523, 101.663 + d * 4.721, night, 0xffbc69, 4.431);
  }
  g.planter(3417.672, 152.389, 4.671, 1.471, night, true);
  g.finish(714);
}
export function circuitPier(s: Scenery) {
  const g = new Grounds(s, 0, 0);
  avenue(g);
  avenueSeats(g);
  pierSign(g, 3439.67, quay);
  g.finish(831);
  airPath(s);
  circleShelter(s);
  circuitGardens(s);
  rocketStation(s);
  return cometHall(s);
}
