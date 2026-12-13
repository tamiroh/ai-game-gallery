import { pasture } from "./grazing";
import { links } from "./links";
import { flourMill } from "./grist";
const { abs, min, max } = Math;
const clamp = (t: number) => max(0, min(1, t));
const interpolate = (a: number, b: number, t: number) => a + (b - a) * clamp(t);
function smooth(a: number, b: number, n: number) {
  const u = clamp((n - a) / (b - a));
  return u * u * (3 - 2 * u);
}
function block(x: number, z: number, left: number, top: number, right: number, bottom: number, range = 16) {
  return smooth(range, 0, max(left - x, x - right, top - z, z - bottom));
}
export const pearlSquare = { x: 3196, y: 69.431, z: 892 };
export const seaHotel = { x: 3326, y: 76.324, z: 949 };
export const bluePool = { x: 3326, y: seaHotel.y + 0.392, z: 1003.54, width: 37.42, depth: 24.791 };
function pearlVillage(x: number, z: number, base: number) {
  const low = 52.437,
    mid = 60.311;
  let y = interpolate(low, mid, (x - 3088) / 20);
  y = interpolate(y, pearlSquare.y, (x - 3146) / 23);
  y = interpolate(y, 71.57, (x - 3236) / 16);
  const lower = 45.163;
  const ramp = clamp((z - 912) / (0.307 * max(0, min(27, x - 3081)) + 18.26));
  const down = interpolate(y, lower, ramp);
  y = interpolate(down, y, smooth(3138, 3184, x));
  const outer = block(x, z, 3040, 838, 3240, 938, 16);
  const plaza = block(x, z, 3028, 942, 3138, 1016, 16);
  let ground = interpolate(base, y, max(outer, plaza));
  const east = block(x, z, 3284, 800, 3372, 1019, 18);
  const south = block(x, z, 3200, 978, 3326, 1019, 22);
  ground = interpolate(ground, seaHotel.y, max(east, south));
  return ground;
}
export const orchardHouse = { x: 2921.75, z: 643, y: 19.523 };
export const hillTowers = [
  { ...flourMill, scale: 1, angle: 0, cloth: 0xd33e24 },
  { x: 3084, z: 576, y: 38.223, scale: 0.789, angle: 0.381, cloth: 0x0f597d },
  { x: 3231, z: 552, y: 44.737, scale: 0.721, angle: -0.141, cloth: 0x24796c },
  { x: 3274, z: 590, y: 55.814, scale: 0.921, angle: -0.411, cloth: 0xcc4526 },
  { x: 3031, z: 615, y: 43.137, scale: 0.61, angle: 0.931, cloth: 0x3c7398 },
];
function groveTier(x: number, z: number, raw: number) {
  const floor = interpolate(9.432, orchardHouse.y, (z - 551) / 33);
  const low = interpolate(floor, 32.314, (x - 2971) / 36);
  const high = interpolate(low, 43.137, (x - 3007) / 14);
  let land = interpolate(raw, high, block(x, z, 2895, 521, 3054, 688, 27));
  land = interpolate(land, raw, smooth(2981, 3021, x) * smooth(594, 532, z));
  land = interpolate(land, raw, smooth(2970, 3015, x) * smooth(656, 702, z));
  land = interpolate(land, orchardHouse.y, block(x, z, 2895, 682, 2978, 716, 19));
  land = interpolate(land, flourMill.y, block(x, z, 3119, 548, 3204, 605, 32));
  for (let j = 1; j < hillTowers.length; j++) {
    const m = hillTowers[j];
    const r = j === 1 ? 18 : 15;
    land = interpolate(land, m.y, block(x, z, m.x - r, m.z - r, m.x + r, m.z + r, 23));
  }
  const main = smooth(12, 4, abs(z - 643));
  const approach = interpolate(0, orchardHouse.y, clamp((x - 2820) / 75) ** 1.42);
  const route = interpolate(orchardHouse.y, 43.137, (x - 2970) / 52);
  land = interpolate(
    land,
    x < 2895 && x >= 2820 ? approach : route,
    main * smooth(2819, 2826, x) * smooth(3043, 3030, x),
  );
  land = interpolate(
    land,
    interpolate(11.822, 41.784, (z - 514) / 73),
    smooth(14, 3.98, abs(x - 3053)) * smooth(510, 517, z) * smooth(601, 587, z),
  );
  land = interpolate(
    land,
    interpolate(38.223, 49.864, (x - 3100) / 27),
    smooth(13, 4, abs(z - 590)) * smooth(3070, 3078, x) * smooth(3137, 3121, x),
  );
  land = interpolate(
    land,
    interpolate(49.867, 55.924, (x - 3204) / 49),
    smooth(16, 6, abs(z - 590)) * smooth(3191, 3207, x) * smooth(3269, 3255, x),
  );
  land = interpolate(
    land,
    interpolate(49.867, 56.93, (z - 602) / 24),
    smooth(12, 4.48, abs(x - 3164)) * smooth(587, 599, z) * smooth(634, 627, z),
  );
  const ridge = 55.84 - 4.39 * clamp((x - 3272) / 41) + 0.382 * max(0, z - 620);
  land = interpolate(land, ridge, block(x, z, 3254, 599, 3306, 632, 26));
  return land;
}
function downs(x: number, z: number, raw: number) {
  const farm = block(x, z, 3031, 739, 3104, 803, 23);
  let valley = interpolate(raw, pasture.y, farm);
  const field = block(x, z, 3100, 679, 3215, 782, 23);
  const terraces = interpolate(pasture.y, 50.864, (x - 3104) / 18);
  const next = interpolate(terraces, 58.663, (x - 3134) / 18);
  const upper = interpolate(next, 67.381, (x - 3163) / 15);
  valley = interpolate(valley, upper, field);
  const walk = interpolate(40.901, pasture.y, (z - 700) / 26);
  valley = interpolate(valley, walk, smooth(14, 5.317, abs(x - 3070)) * smooth(687, 701, z) * smooth(741, 731, z));
  const rise = interpolate(pasture.y, 53.591, (z - 800) / 25);
  valley = interpolate(valley, rise, smooth(12.079, 4.77, abs(x - 3070)) * smooth(795, 800, z) * smooth(840, 826, z));
  const march = interpolate(50.864, 56.941, (z - 783) / 25);
  valley = interpolate(valley, march, smooth(13, 5, abs(x - 3122)) * smooth(775, 784, z) * smooth(818, 808, z));
  const access = interpolate(57.677, 67.381, (z - 641) / 39);
  valley = interpolate(valley, access, smooth(14, 5, abs(x - 3180)) * smooth(636, 642, z) * smooth(692, 681, z));
  const coast = block(x, z, 3265, 665, 3298, 758, 16);
  const grade = interpolate(67.657, 73.768, (z - 696) / 35);
  valley = interpolate(valley, grade, coast);
  return valley;
}
function portTown(x: number, z: number, raw: number) {
  const foot = interpolate(0, 5.935, (x - 2884) / 39);
  const avenue = interpolate(
    interpolate(interpolate(foot, 9.734, (x - 2933) / 36), 15.974, (x - 2988) / 46),
    23.124,
    (x - 3046) / 34,
  );
  const shore = interpolate(0, avenue, (1352 - z) / (20 + 18 * smooth(3049, 3099, x)));
  const low = interpolate(
    interpolate(interpolate(0, 7.2, (x - 2826) / 31), 12.732, (x - 2879) / 31),
    16.379,
    (x - 2942) / 25,
  );
  const mid = interpolate(interpolate(low, 21.86, (x - 2985) / 29), 29.214, (x - 3036) / 29);
  const upper = interpolate(mid, 32.514, (x - 3117) / 21);
  const high = interpolate(
    interpolate(interpolate(upper, 18.322, (x - 2858) / 32), 25.212, (x - 2954) / 33),
    37.284,
    (x - 3010) / 34,
  );
  const first = interpolate(high, upper, (z - 1232) / 31);
  const avenueZ = 1271 + 19.729 * smooth(2860, 2993, x);
  const second = interpolate(first, shore, (z - avenueZ) / 24);
  return interpolate(raw, second, smooth(1182, 1218, z));
}
export function southSlope(x: number, z: number, raw: number) {
  if (z > 1182) return portTown(x, z, raw);
  if (z > 475 && z < 747 && x < 3320) raw = groveTier(x, z, raw);
  if (x > 3000 && z > 623 && z < 848 && x < 3320) raw = downs(x, z, raw);
  if (x > 2819 && x < 3005 && z > 748 && z < 1080) {
    const shelf = block(x, z, 2889, 796, 2988, 1044, 15);
    let hill = interpolate(raw, links.y, shelf);
    if (x < 2894) {
      const rise = interpolate(0, links.y, clamp((x - 2823) / 66) ** 1.37);
      hill = interpolate(hill, rise, smooth(19, 5, abs(z - 858)) * smooth(2894, 2887, x));
      const ramp = interpolate(9.842, links.y, (x - 2856) / 33);
      hill = interpolate(hill, ramp, smooth(16, 5, abs(z - 974)) * smooth(2838, 2858, x));
    }
    if (x > 2961 && abs(z - 974) < 14) {
      const ramp = interpolate(links.y, 43.824, (x - 2962) / 37.216);
      hill = interpolate(hill, ramp, smooth(12.61, 5.25, abs(z - 974)));
    }
    return hill;
  }
  if (x > 3004 && z >= 782 && z < 1046) return pearlVillage(x, z, raw);
  return raw;
}
export function terraces(x: number, z: number, y: number, distance: number, grade: number) {
  let street = 1;
  if (x >= 3004 && z > 789 && z < 1044) {
    street = max(
      block(x, z, 3034, 838, 3240, 924),
      block(x, z, 3026, 938, 3138, 1015),
      block(x, z, 3280, 800, 3367, 1016),
      block(x, z, 3200, 978, 3350, 1016),
    );
    street *= smooth(8.62, 17.5, distance);
  } else street = 0;
  if (z > 483 && z < 763 && x > 2847 && x < 3320) {
    const orchards = block(x, z, 2880, 511, 3054, 706, 21);
    const field = max(block(x, z, 3114, 548, 3213, 609, 17), block(x, z, 3251, 580, 3303, 619, 21));
    street = max(orchards, field) * smooth(8.62, 21.1, distance);
    if (abs(x - 3164) < 13 && z >= 594 && z < 632)
      street = max(street, smooth(13, 5, abs(x - 3164)) * smooth(8.62, 14.8, distance));
  }
  if (z > 764 && z < 1077 && x > 2850 && x < 3005) {
    street = max(street, block(x, z, 2889, 796, 2988, 1044, 16) * smooth(8.62, 17.15, distance));
  }
  if (x >= 3000 && x < 3321 && z > 632 && z < 838) {
    const field = block(x, z, 3031, 739, 3104, 803, 19);
    const grove = block(x, z, 3100, 679, 3212, 782, 16);
    const coast = block(x, z, 3265, 665, 3298, 758, 16);
    const streetFloor = max(field, grove, coast) * smooth(8.881, 18.237, distance);
    street = max(street, streetFloor);
  }
  if (z > 1182) street = smooth(1182, 1214, z) * smooth(8.724, 18.92, distance);
  let paved = interpolate(y, grade, street);
  if (x > 2962 && x < 3003 && abs(z - 974) < 11) {
    paved = interpolate(paved, grade, smooth(10.331, 5.73, abs(z - 974)) * smooth(8.37, 11.81, distance));
  }
  if (z > 960 && z < 986 && x > 3134 && x < 3222) {
    const lane = smooth(12, 5, abs(z - 974)) * smooth(8.317, 11.56, distance);
    const west = interpolate(45.163, 60.317, (x - 3138) / 19.58);
    const east = interpolate(62.488, seaHotel.y, (x - 3198) / 17.162);
    paved = interpolate(paved, x < 3177 ? west : east, lane * smooth(3134, 3139, x) * smooth(3222, 3214, x));
  }
  if (x > 3072 && x < 3104 && z > 795 && z < 821) {
    const pad = block(x, z, 3078, 801, 3098, 810, 6);
    const barn = interpolate(pasture.y, 46.514, (z - 799) / 5);
    paved = interpolate(paved, barn, pad * smooth(8.434, 12.17, distance));
  }
  if (x > 3007 && x < 3042 && z > 725 && z < 789) {
    const pad = block(x, z, 3018, 736, 3027, 768, 10);
    const way = interpolate(31.036, 40.55, (z - 737) / 25);
    const ramp = interpolate(way, pasture.y, (x - 3025) / 10);
    paved = interpolate(paved, ramp, pad * smooth(7.73, 12.11, distance));
  }
  if (x > 3290 && x < 3320 && abs(z - 691) < 14) {
    const slope = interpolate(67.657, 61.391, (x - 3296) / 18);
    paved = interpolate(
      paved,
      slope,
      smooth(3290, 3297, x) * smooth(12.137, 5, abs(z - 691)) * smooth(7.926, 11.479, distance),
    );
  }
  return paved;
}
export const pearlGates = [
  [2826, 1271, 17],
  [2872, 1289, 16],
  [2924, 1308, 15],
  [2970, 1318, 14],
  [3034, 1318, 14],
  [3087, 1290, 15],
  [3046, 1129, 16],
  [3110, 1178, 16],
  [3105, 1221, 17],
  [3104, 1081, 14],
  [2971, 1169, 16],
  [2886, 1117, 16],
  [3070, 691, 14],
  [3180, 630, 16],
  [3208, 764, 17],
  [3248, 691, 14],
  [3319, 691, 14],
  [3180, 791, 16],
  [3015, 764, 19],
  [2947, 490, 15],
  [2947, 750, 16],
  [3052, 503, 14],
  [3101, 663, 15],
  [3164, 634, 17],
  [3206, 499, 15],
  [3255, 690, 14],
  [3317, 617, 15],
  [3022, 727, 15],
  [2870, 741, 12],
  [3024, 892, 14],
  [3260, 892, 17],
  [3070, 841, 14],
  [3122, 817, 13],
  [3200, 960, 14],
  [3250, 951, 15],
  [3009, 974, 14],
  [3177, 974, 23],
  [3258, 871, 13],
  [3269, 839, 16],
];
