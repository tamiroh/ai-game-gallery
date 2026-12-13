import { southSlope, terraces } from "./pearl-rise";
import { rise, footpath } from "./sunrise";
import { CatmullRomCurve3, Vector3 } from "three";
type Pair = [number, number];
export const scenicRoads: Pair[][] = [
  [
    [2800, -1178],
    [2929, -1198],
    [3096, -1210],
    [3192, -1132],
    [3221, -991],
    [3338, -892],
    [3349, -737],
    [3291, -589],
    [3210, -532],
    [3164, -436],
    [3073, -372],
    [2911, -413],
    [2800, -413],
  ],
  [
    [2800, -804],
    [2911, -771],
    [2984, -668],
    [3086, -565],
    [3147, -581],
    [3161, -661],
    [3086, -777],
    [3119, -854],
    [3192, -939],
    [3164, -1038],
    [3047, -1087],
    [2911, -951],
    [2800, -928],
  ],
  [
    [2800, -292],
    [2914, -312],
    [2962, -285],
    [3022, -271],
    [3226, -296],
    [3353, -250],
    [3414, -102],
    [3377, 42],
    [3407, 136],
    [3393, 295],
    [3242, 404],
    [3017, 397],
    [2908, 360],
    [2800, 321],
  ],
  [
    [2800, 455],
    [2945, 488],
    [3164, 510],
    [3255, 492],
    [3306, 546],
    [3317, 747],
    [3257, 875],
    [3282, 941],
    [3196, 961],
    [3111, 1053],
    [3108, 1190],
    [3078, 1301],
    [2969, 1318],
    [2800, 1262],
  ],
  [
    [2800, 715],
    [2924, 751],
    [3018, 728],
    [3132, 645],
    [3226, 632],
    [3246, 691],
    [3171, 798],
    [3084, 831],
    [3017, 906],
    [3012, 1013],
    [3048, 1124],
    [2994, 1174],
    [2874, 1114],
    [2800, 1124],
  ],
];
const profile = [
  [0, 7, 22, 38, 54, 65, 66, 52, 38, 31, 27, 16, 7, 0.33, 0, 0, 0, 0],
  [0, 10, 24, 33, 42, 55, 72, 89, 97, 85, 68, 50, 32, 15, 1, 0],
  [],
  [0, 3, 9, 14, 22, 32, 48, 64, 72, 72, 68, 58, 53, 43, 28, 13, 5, 0, 0],
  [0, 11, 26, 42, 57, 67, 67, 58, 51, 44, 43, 36, 23, 7, 0],
];
const cache = new WeakMap<Pair[], { x: number; z: number }[]>();
export function scenicCurve(path: Pair[]) {
  const found = cache.get(path);
  if (found) return found;
  const curve = new CatmullRomCurve3(path.map(([x, z]) => new Vector3(x, 0, z)));
  const points = curve.getSpacedPoints(Math.ceil(curve.getLength() / 2.6)).map(({ x, z }) => ({ x, z }));
  cache.set(path, points);
  return points;
}
const clamp = (x: number) => Math.min(1, Math.max(0, x));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
function ease(a: number, b: number, n: number) {
  const t = clamp((n - a) / (b - a));
  return t * t * (3 - 2 * t);
}
function contour(x: number, z: number) {
  if (z < 0) {
    const q = Math.hypot((x - 3117) * 0.92, (z + 883) * 0.613);
    const ledge = 25 * ease(407, 103, q) + 83 * ease(265, 52, q);
    const crag =
      6 * Math.sin(x * 0.043 + z * 0.014) + 9 * Math.sin(x * 0.017 + z * 0.017) + 3 * Math.sin(z * 0.056 - x * 0.022);
    const crest = 8 + ledge + crag;
    return Math.max(0, crest) * ease(2816, 2994, x) * ease(-364, -634, z);
  }
  const ripple = Math.cos(x * 0.018 + z * 0.023) * 5.123 + 4.123 * Math.sin(z * 0.033 - x * 0.019);
  const terraces = 21 * ease(2816, 2922, x) + 29 * ease(2964, 3052, x) + 26 * ease(3097, 3216, x);
  return (terraces + ease(2921, 3078, x) * ripple) * ease(444, 650, z) * ease(1376, 1218, z);
}
function level(steps: number[], at: number, length: number) {
  let sum = 0;
  const last = Math.floor((length - 112) / 100),
    radius = 13 + 28 * ease(40, 153, Math.min(at, length - at));
  for (let i = -9; i <= 9; i++) {
    const distance = at + (i * radius) / 9;
    if (distance < 100) sum += steps[1] * clamp((distance - 32) / 68);
    else if (distance >= last * 100) sum += steps[last] * clamp((length - distance - 32) / (length - last * 100 - 32));
    else {
      const t = distance * 0.01,
        a = Math.floor(t);
      sum += mix(steps[a], steps[a + 1], t - a);
    }
  }
  return sum / 19;
}
const left = 2816,
  step = 2,
  cols = 337,
  rows = 467;
function landscape(south: boolean) {
  const base = south ? 444 : -1296,
    top = base + step * (rows - 1);
  const size = rows * cols;
  const depth = new Float32Array(size),
    roads = new Float32Array(size);
  roads.fill(4096);
  for (const id of south ? [3, 4] : [0, 1]) {
    const points = scenicCurve(scenicRoads[id]);
    let length = 0;
    for (let i = 1; i < points.length; i++)
      length += Math.hypot(points[i].x - points[i - 1].x, points[i].z - points[i - 1].z);
    const interval = length / (points.length - 1);
    let prior = 0;
    const radius = 42;
    for (let n = 0; n < points.length - 1; n++) {
      const a = points[n],
        b = points[n + 1];
      const next = level(profile[id], (n + 1) * interval, length);
      const ix = Math.floor((a.x - left) / step),
        iz = Math.floor((a.z - base) / step);
      const dx = b.x - a.x,
        dz = b.z - a.z,
        scale = 1 / (dx * dx + dz * dz);
      const x1 = Math.max(0, ix - radius / step),
        x2 = Math.min(cols - 1, ix + radius / step);
      const z1 = Math.max(0, iz - radius / step),
        z2 = Math.min(rows - 1, iz + radius / step);
      for (let j = z1; j <= z2; j++) {
        const v = base + j * step - a.z;
        for (let i = x1; i <= x2; i++) {
          const u = left + i * step - a.x;
          const key = j * cols + i;
          const t = clamp((u * dx + v * dz) * scale);
          const d = (u - dx * t) ** 2 + (v - dz * t) ** 2;
          if (d >= roads[key]) continue;
          roads[key] = d;
          depth[key] = mix(prior, next, t);
        }
      }
      prior = next;
    }
  }
  for (let j = 0; j < rows; j++)
    for (let i = 0; i < cols; i++) {
      const x = i * step + left,
        z = j * step + base,
        key = j * cols + i;
      const raw = contour(x, z);
      const natural = south ? southSlope(x, z, raw) : rise(x, z, raw);
      const dist = (roads[key] = Math.sqrt(roads[key]));
      const value = mix(depth[key], natural, ease(8, 38, dist));
      depth[key] = (south ? terraces(x, z, value, dist, natural) : footpath(x, z, value, dist)) * ease(2816, 2820, x);
    }
  function sample(src: Float32Array, x: number, z: number) {
    const dx = Math.min(cols - 1, (x - left) / step),
      dz = (Math.min(top, Math.max(base, z)) - base) / step;
    const i = Math.max(0, Math.min(cols - 2, Math.floor(dx))),
      j = Math.min(rows - 2, Math.floor(dz));
    const u = dx - i,
      v = dz - j,
      n = i + j * cols;
    return mix(mix(src[n], src[n + 1], u), mix(src[n + cols], src[n + cols + 1], u), v);
  }
  return {
    height: (x: number, z: number) => sample(depth, x, z),
    distance: (x: number, z: number) => sample(roads, x, z),
  };
}
let north: ReturnType<typeof landscape> | undefined, south: ReturnType<typeof landscape> | undefined;
function region(z: number) {
  return z < 0 ? (north ??= landscape(false)) : (south ??= landscape(true));
}
export function hillDistance(x: number, z: number) {
  return region(z).distance(x, z);
}
export function hillHeight(x: number, z: number) {
  return region(z).height(x, z);
}
