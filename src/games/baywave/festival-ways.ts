import type { Scenery } from "./scenery";
import { Fx } from "./kit";
import { walkway } from "./landscape";
import { bandstand, TAU, type Point } from "./map";

const sand = 0xd6a266,
  brick = 0xb96747,
  stone = 0xb4987d;
export function festivalPath(s: Scenery, x: number, z: number, u: number, v: number, width: number) {
  const length = Math.hypot(u - x, v - z);
  const steps = Math.max(2, Math.ceil(length / 1.339));
  const points = Array.from({ length: steps + 1 }, (_, i) => ({
    x: x + ((u - x) * i) / steps,
    z: z + ((v - z) * i) / steps,
  }));
  s.city.promenades.push({ points, length, width, major: false });
}
export function festivalLoop(s: Scenery, at: Point, rx: number, rz: number, width: number) {
  const steps = Math.ceil(TAU * Math.max(rx, rz));
  const points = Array.from({ length: steps + 1 }, (_, i) => ({
    x: at.x + rx * Math.sin((TAU * i) / steps),
    z: at.z + rz * Math.cos((TAU * i) / steps),
  }));
  let length = 0;
  for (let j = 1; j <= steps; j++) length += Math.hypot(points[j].x - points[j - 1].x, points[j].z - points[j - 1].z);
  s.city.promenades.push({ points, length, width, major: false });
}
function row(
  s: Scenery,
  x: number,
  z: number,
  u: number,
  v: number,
  w: number,
  y: number,
  material = Fx.tile,
  c = stone,
) {
  const k = s.kit;
  const width = u - x,
    depth = v - z;
  k.local((x + u) * 0.5, 0, (z + v) * 0.5, width ? Math.PI / 2 : 0, () => {
    const d = width || depth;
    const inset = w > 5 ? 0.293 : 0.181;
    k.flat(0, y, 0, w, d, c, material);
    for (const sign of [-1, 1]) {
      k.flat(sign * (w * 0.5 - inset * 0.5), y + 0.003, 0, inset, d, sand, Fx.cobble);
      k.flat(sign * (w * 0.5 - inset - 0.066), y + 0.006, 0, 0.082, d, brick, Fx.marking);
    }
  });
}
export function festivalWays(s: Scenery) {
  const wide = 6.724;
  for (const z of [1304, 1388]) {
    const start = z === 1304 ? -30.499 : 7.012;
    row(s, start, z, 109.478, z, 5.817, 0.017);
    row(s, 140.474, z, 284, z, 5.817, 0.017);
    festivalPath(s, start, z, 111, z, 3.188);
    festivalPath(s, 111, z, 145.879, z, 2.219);
    festivalPath(s, 145.879, z, 284, z, 3.188);
    for (const u of [115.412, 134.588]) {
      row(s, u - 3.105, z, u + 3.107, z, 3.517, 0.059, Fx.tile, 0xb49282);
    }
  }
  for (const [x, u] of [
    [-30.49, 33.368],
    [84.632, 109.411],
    [140.414, 187.811],
    [238.189, 284],
  ]) {
    row(s, x, 1349, u, 1349, 8.431, 0.017, Fx.cobble, 0xc68c5d);
  }
  festivalPath(s, -35.88, 1349, 52.42, 1349, 3.331);
  festivalPath(s, 65.58, 1349, 183.7, 1349, 3.331);
  festivalPath(s, 242.3, 1349, 286.667, 1349, 3.331);
  for (const x of [7, 111, 161, 265]) {
    row(s, x, 1288, x, 1398, 4.964, x === 111 ? 0.048 : 0.029);
    festivalPath(s, x, 1286.071, x, 1398, 2.413);
  }
  row(s, 59, 1288, 59, 1323.331, wide, 0.029);
  row(s, 59, 1374.669, 59, 1398, wide, 0.029);
  festivalPath(s, 59, 1285.688, 59, 1342.42, 3.114);
  festivalPath(s, 59, 1355.58, 59, 1398, 3.114);
  festivalLoop(s, bandstand, 20.514, 20.514, 2.143);
  row(s, 213, 1288, 213, 1332.31, wide, 0.029);
  row(s, 213, 1365.69, 213, 1398, wide, 0.029);
  festivalPath(s, 213, 1285.721, 213, 1325.41, 3.114);
  festivalPath(s, 213, 1372.59, 213, 1398, 3.114);
  festivalPath(s, 125, 1285.874, 125, 1421, 4.174);
  for (const u of [121.187, 128.813]) festivalPath(s, u, 1288, u, 1409, 1.67);
  walkway(
    s,
    [
      [-42, 1379.979],
      [-27.931, 1381.114],
      [-17.023, 1379.413],
      [-12.334, 1366.041],
      [-13.687, 1349],
      [-13.043, 1330.11],
      [-10.061, 1319.417],
      [-11.217, 1304],
    ],
    3.376,
    Fx.stone,
    0xa79790,
    0.047,
  );
  walkway(
    s,
    [
      [161, 1327.69],
      [169.415, 1324.413],
      [181.03, 1322.25],
      [196.515, 1321.313],
      [213, 1323.891],
      [231.352, 1321.804],
      [245.244, 1322.601],
      [257.11, 1324.656],
      [265, 1327.844],
    ],
    3.197,
    Fx.cobble,
    sand,
    0.049,
  );
  walkway(
    s,
    [
      [7, 1349],
      [15.711, 1343.643],
      [24.23, 1338.12],
      [32.811, 1331.38],
      [42.717, 1324.552],
      [59, 1319.047],
      [74.64, 1323.057],
      [82.51, 1334.474],
      [95.964, 1349],
    ],
    3.237,
    Fx.cobble,
    sand,
    0.043,
  );
  walkway(
    s,
    [
      [7, 1349],
      [15.64, 1354.751],
      [24.054, 1356.061],
      [38.367, 1369.71],
      [50.513, 1378.983],
      [59, 1380.152],
      [70.62, 1374.883],
      [81.163, 1368.612],
      [98.435, 1349],
    ],
    3.127,
    Fx.cobble,
    sand,
    0.053,
  );
  s.flush(431);
}
