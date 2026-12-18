import { hillHeight, scenicRoads } from "./hillside";
import { bridgeHeight } from "./canal";
import type { Region } from "./map";

const block = (left: number, north: number, right: number, south: number): Region => ({
  x: (left + right) / 2,
  z: (north + south) / 2,
  w: right - left,
  d: south - north,
});
export const strait = [
  { name: "North Causeway", z: -804, start: 651, left: 700, right: 1472, top: 13.65, ramp: 124 },
  { name: "Swan Bridge", z: 321, start: 952, left: 1026, right: 1472, top: 23.79, ramp: 155 },
  { name: "Aurora Bridge", z: 1124, start: 653, left: 706, right: 1472, top: 35.273, ramp: 223 },
];
export const supportPositions = [
  [783, 849, 915, 981, 1047, 1113, 1245, 1311, 1377, 1443],
  [1071, 1117, 1381, 1427],
  [776, 849, 922, 1256, 1329, 1402],
];
export const river = { left: 2128, right: 2196, north: -1280, south: 1376 };
export const canals = [-804, -413, -55, 321, 715, 1124];
export function riverPass(x: number, z: number) {
  if (x < 2114 || x > 2210 || (x > 2128 && x < 2196)) return undefined;
  return canals.find((q) => Math.abs(z - q) < 11.33);
}
export function onPromenade(p: { x: number; z: number; under?: boolean }, x: number, z: number) {
  const line = riverPass(x, z);
  return line !== undefined && (p.under || Math.abs(p.z - line) > 9.01);
}
export const westBank = block(1472, river.north, river.left, river.south);
export const eastBank = block(river.right, river.north, 2944, river.south);
export const foothills = [
  block(2944, -1280, 3264, -1024),
  block(2944, -1024, 3416, -340),
  block(2944, -340, 3488, 442),
  block(2944, 442, 3360, 1016),
  block(2944, 1016, 3168, 1376),
];
export const eastLand = [westBank, eastBank, ...foothills];
export const eastCrossings = [
  ...strait.map((q) => block(q.left, q.z - 10, q.right, q.z + 10)),
  ...canals.map((z) => block(river.left, z - 9, river.right, z + 9)),
];
export const eastShore = [...eastLand, ...eastCrossings];
export const westStreets = [1536, 1648, 1760, 1872, 1984, 2080];
export const eastStreets = [2244, 2352, 2464, 2576, 2688, 2800];
export const streetLines = [
  -1178, -1050, -928, -804, -683, -548, -413, -292, -179, -55, 72, 197, 321, 455, 586, 715, 850, 986, 1124, 1262,
];
export const isEastBridge = (x: number, z: number) =>
  strait.some((b) => Math.abs(b.z - z) < 12 && x > b.left && x < b.right) ||
  (x > river.left && x < river.right && canals.some((q) => Math.abs(q - z) < 10));
export function eastDistrict(x: number, z: number) {
  if (x < 1472) {
    if (z < -236) return Math.abs(z + 804) < 15 ? "North Causeway" : "North Strait";
    return Math.abs(z - 321) < 14 ? "Swan Bridge" : Math.abs(z - 1124) < 15 ? "Aurora Bridge" : "Hibiki Sound";
  }
  if (z < river.north || z > river.south) return "Sapphire Sea";
  if (x > 2865 && x < 2925 && z > 398 && z < 438) return "Pawprint Park";
  if (x > 3423 && x < 3489 && z > 408 && z < 458) return "Otter Point";
  if (x > 3354 && x < 3397.49 && z > 331 && z < 381.19) return "Firefly Camp";
  if (x > 3000 && x < 3085 && Math.abs(z + 775) < 38) return "Sunrise Point";
  if (x >= 2984 && x < 3133 && z < -915 && z > -1009) return "Cloud Temple";
  if (x > 2863 && x < 3001 && z > -922 && z < -824) return "Mizu Falls";
  if (x > 2812 && x <= 2943 && z < -445 && z > -1175)
    return z < -925 ? "Maple Hill" : z > -774 ? "Juniper Vale" : "Cascade Lane";
  if (x > 2817 && z > 1208) return z >= 1337 ? "Porto Alba" : x > 3032 ? "Alba Heights" : "Old Alba";
  if (x > 2820 && x < 3004 && z >= 493 && z < 744) return "Lemon Hill";
  if (x > 2879 && x < 2998 && z >= 782 && z < 1052) return "Pearl Links";
  if (x > 3012 && x < 3224 && z > 643 && z < 812) return x < 3111 ? "Clover Downs" : "Vine Hill";
  if (x > 3249 && x < 3320 && z > 642 && z < 761) return "Santa Rosa";
  if (x >= 3004 && x < 3313 && z > 521 && z < 633) return "Windmill Ridge";
  if (x > 3000 && z >= 796 && z < 1034)
    return x > 3278 || (x > 3175 && z > 959) ? "Pearl Terrace" : x < 3100 && z > 860 ? "Citrus Street" : "Riviera";
  if (x > 2875 || (x > 2811 && z > -243 && z < 289)) {
    if (z < -457) return "Sunrise Heights";
    if (z < 439) return "Coast Circuit";
    return "Pearl Cliffs";
  }
  if (x > 2080 && x < 2244) return z > 832 ? "Tide Market" : z < -501 ? "River Park" : "Canal Street";
  if (x < 2128) {
    if (z < -862) return x < 1652 ? "Castle Quay" : "Castle Park";
    if (z < -394) return x < 1538 ? "North Pier" : x < 1760 ? "The Foundry" : "Bricktown";
    if (z < 195) return x < 1648 ? "Sailfront" : x < 1958 ? "Crown Center" : "Riverside";
    if (z < 750) return x < 1699 ? "Swan Landing" : x < 1993 ? "Chinatown" : "Jade Gate";
    if (z < 1077) return x < 1699 ? "Docklands" : "Little Jazz";
    return "Golden Coast";
  }
  if (z > 1272 && x > 2500) return "Breakers Beach";
  if (z < -828) return "East College";
  if (z < -328) return x < 2540 ? "Glass Gardens" : "Holly Lane";
  if (z < 265) return x < 2681 ? "East Station" : "Hummingbird";
  if (z < 865) return x < 2419 ? "Opera Quay" : "Skyline Park";
  return x < 2493 ? "Mariner Square" : "Pearl Heights";
}
function cubic(a: number, b: number, n: number) {
  const t = Math.max(0, Math.min(1, (n - a) / (b - a)));
  return t * t * (3 - 2 * t);
}
export const strand = { left: 2514, right: 2812, front: 1328, edge: 1368.8 };
export function breakers(x: number) {
  return strand.edge + 1.717 * Math.sin(x * 0.048) + 0.714 * Math.sin(x * 0.115) + 0.562 * Math.cos(x * 0.249);
}
function tide(x: number, z: number) {
  const reach = cubic(strand.left, strand.left + 23, x) * cubic(strand.right, strand.right - 22, x);
  const u = z - (breakers(x) - strand.edge) * cubic(1338, 1363, z);
  return (
    -reach *
    (1.894 * cubic(1337, 1375, u) +
      0.247 * cubic(1360, 1378, u) +
      0.021 * Math.sin(x * 0.11 + z * 0.41) * cubic(1337, 1359, z))
  );
}
export function eastHeight(x: number, z: number) {
  if (x < 1472) {
    for (const q of strait) {
      if (x < q.left || Math.abs(z - q.z) > 11) continue;
      return q.top * cubic(q.left, q.left + q.ramp, x) * cubic(q.right, q.right - q.ramp, x);
    }
    return 0;
  }
  if (x > 2090 && x < 2234) {
    for (const line of canals) {
      if (Math.abs(z - line) > 9.03) continue;
      const d = Math.abs(x - 2162);
      return 5.38 * cubic(72, 33, d);
    }
    return 0;
  }
  if (x > 1770 && x < 1974 && z < -943 && z > -1163) return bridgeHeight(x, z);
  if (x < 2816) return z > 1337 && x > strand.left && x < strand.right ? tide(x, z) : 0;
  return z < -364 || z > 444 ? hillHeight(x, z) : 0;
}

export const civicSites = {
  castle: [1760, -1178, 1984, -928],
  college: [2352, -1178, 2576, -928],
  glasshouse: [2352, -683, 2576, -413],
  foundry: [1536, -683, 1760, -413],
  crown: [1648, -179, 1872, 72],
  eastStation: [2464, -179, 2688, 72],
  jade: [1760, 321, 1984, 586],
  opera: [2244, 455, 2464, 715],
  skyline: [2464, 455, 2688, 715],
  court: [2352, 850, 2576, 1124],
};
export const inCivicSite = (x: number, z: number) =>
  Object.values(civicSites).some(([a, b, c, d]) => x > a && x < c && z > b && z < d);
export function eastRoads(
  road: (path: [number, number][], zone?: undefined, major?: boolean, curved?: boolean) => void,
) {
  const line = (x: number, z: number, u: number, v: number, major: boolean) => {
    if (!inCivicSite((x + u) * 0.5, (z + v) * 0.5))
      road(
        [
          [x, z],
          [u, v],
        ],
        undefined,
        major,
      );
  };
  for (const q of strait) line(q.start, q.z, 1536, q.z, true);
  for (const z of canals) line(2080, z, 2244, z, true);
  for (const xs of [westStreets, eastStreets]) {
    for (let j = 0; j < streetLines.length; j++) {
      const z = streetLines[j];
      for (let i = 0; i < xs.length; i++) {
        const x = xs[i];
        if (i > 0) line(xs[i - 1], z, x, z, canals.includes(z));
        if (j > 0) line(x, streetLines[j - 1], x, z, i === 0 || i === 3 || i === xs.length - 1);
      }
    }
  }
  const bend = (points: [number, number][]) => road(points, undefined, false, true);
  for (const path of scenicRoads) bend(path);
}
