type Corner = [number, number, number, number];
const north: Corner[] = [
  [2820, -1280, 2820, -1280],
  [2880, -1280, 2880, -1294],
  [2950, -1280, 2950, -1298],
  [3006, -1280, 3010, -1322],
  [3096, -1280, 3095, -1309],
  [3153, -1280, 3158, -1318],
  [3200, -1280, 3208, -1310],
  [3254, -1280, 3260, -1301],
  [3264, -1280, 3289, -1296],
  [3264, -1233, 3314, -1222],
  [3264, -1182, 3303, -1182],
  [3264, -1120, 3325, -1124],
  [3264, -1080, 3293, -1077],
  [3264, -1024, 3287, -1062],
  [3324, -1024, 3326, -1048],
  [3382, -1024, 3381, -1057],
  [3416, -1024, 3434, -1036],
  [3416, -981, 3453, -984],
  [3416, -910, 3439, -903],
  [3416, -834, 3458, -835],
  [3416, -773, 3442, -772],
  [3416, -697, 3457, -691],
  [3416, -582, 3437, -580],
  [3416, -517, 3462, -510],
  [3416, -477, 3432, -470],
  [3416, -373, 3428, -373],
  [3416, -340, 3416, -340],
];
const south: Corner[] = [
  [3360, 442, 3360, 442],
  [3360, 497, 3378, 497],
  [3360, 567, 3402, 574],
  [3360, 658, 3381, 656],
  [3360, 730, 3418, 741],
  [3360, 808, 3393, 807],
  [3360, 850, 3407, 852],
  [3360, 905, 3382, 905],
  [3360, 956, 3412, 953],
  [3360, 995, 3404, 995],
  [3360, 1016, 3384, 1041],
  [3318, 1016, 3313, 1079],
  [3270, 1016, 3268, 1055],
  [3210, 1016, 3231, 1070],
  [3168, 1016, 3208, 1054],
  [3168, 1081, 3194, 1094],
  [3168, 1136, 3220, 1146],
  [3168, 1194, 3193, 1196],
  [3168, 1243, 3207, 1246],
  [3168, 1303, 3186, 1304],
  [3168, 1360, 3182, 1360],
  [3168, 1376, 3176, 1381],
  [3152, 1376, 3152, 1376],
];
const { ceil, min, max, hypot, cos, sin, round } = Math;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
function sample(profile: Corner[]) {
  const points: Corner[] = [];
  for (let j = 1; j < profile.length; j++) {
    const a = profile[j - 1],
      b = profile[j];
    const n = ceil(max(hypot(b[0] - a[0], b[1] - a[1]), hypot(b[2] - a[2], b[3] - a[3])) / 2.294);
    for (let i = 0; i < n; i++) {
      const x = lerp(a[0], b[0], i / n),
        z = lerp(a[1], b[1], i / n);
      const dx = lerp(a[2], b[2], i / n) - x,
        dz = lerp(a[3], b[3], i / n) - z;
      const s = points.length * 2.364;
      const rough =
        1 + 0.098 * cos(0.361 * s) + 0.056 * sin(0.731 * s) + 0.111 * sin(0.116 * s) + 0.027 * sin(4.427 * s);
      points.push([x, z, x + dx * rough, z + dz * rough]);
    }
  }
  points.push(profile[profile.length - 1]);
  return points;
}
export const bluffs = [sample(north), sample(south)];
export const shoals = { x: 2768, z: -1392, w: 384, d: 1440 };
function sandbar() {
  const { w, d } = shoals;
  const map = new Uint8Array(w * d).fill(255);
  for (const edge of bluffs)
    for (let i = 1; i < edge.length; i++) {
      const [x, z, a, b] = edge[i - 1],
        [u, v, c, e] = edge[i];
      const n = ceil(max(hypot(u - x, v - z), hypot(c - a, e - b)));
      for (let j = 0; j <= n; j++) {
        const px = lerp(x, u, j / n),
          pz = lerp(z, v, j / n);
        const dx = lerp(a, c, j / n) - px,
          dz = lerp(b, e, j / n) - pz;
        const steps = ceil(hypot(dx, dz)) + 1;
        for (let q = 0; q <= steps; q++) {
          const m = round((px + (dx * q) / steps - shoals.x) * 0.5),
            h = round((pz + (dz * q) / steps - shoals.z) * 0.5);
          map[m + h * w] = 0;
        }
      }
    }
  for (let i = w + 1; i < map.length - w - 1; i++)
    map[i] = min(map[i], map[i - w] + 16, map[i - 1] + 16, map[i - w + 1] + 23, map[i - w - 1] + 23);
  for (let i = map.length - w - 2; i > w; i--)
    map[i] = min(map[i], map[i + w] + 16, map[i + 1] + 16, map[i + w - 1] + 23, map[i + w + 1] + 23);
  return map;
}
export const shallows = sandbar();
export function shelteredRocks(x: number, z: number) {
  if (
    x < shoals.x ||
    x >= shoals.x + shoals.w * 2 - 2 ||
    z < shoals.z ||
    z >= shoals.z + shoals.d * 2 - 2 ||
    (z > -310 && z < 420)
  )
    return false;
  const u = (x - shoals.x) * 0.5,
    v = (z - shoals.z) * 0.5;
  const a = Math.floor(u),
    b = Math.floor(v),
    j = a + b * shoals.w,
    k = j + shoals.w;
  const d = lerp(lerp(shallows[j], shallows[j + 1], u - a), lerp(shallows[k], shallows[k + 1], u - a), v - b);
  return d < 44;
}
