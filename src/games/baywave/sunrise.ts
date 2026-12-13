const { abs, hypot, max, min } = Math;
const blend = (a: number, b: number, u: number) => a + (b - a) * max(0, min(1, u));
function ramp(a: number, b: number, t: number) {
  const v = max(0, min(1, (t - a) / (b - a)));
  return v * v * (3 - 2 * v);
}
export const takeoff = { x: 3038, z: -775, y: 107.45 };
export const mountainInn = { x: 3090, z: -1140, y: 62.76 };
export const sanctuary = { x: 3060, z: -960, y: 102.73 };
export const basin = { x: 2915, z: -872, y: 18.436, rx: 26.41, rz: 28.682 };
export const approach = 19.257;
export const inclineZ = -913.5;
export const footStation = { x: 2882, z: inclineZ + 5.22, y: approach };
export const hillStation = { x: 3020, z: inclineZ - 5.22, y: sanctuary.y };
export const stationRun = hillStation.x - footStation.x;
export const stationSlope = (hillStation.y - footStation.y) / stationRun;
export const inclineHeight = (x: number) => footStation.y + 0.284 + stationSlope * (x - footStation.x);
export function bowBridge(x: number) {
  return approach + 0.122 + 2.331 * Math.sin(Math.PI * max(0, min(1, (x - 2884) / 27.382)));
}
export function waterWalk(x: number, z: number) {
  if (
    (abs(z - basin.z) <= 2.621 && x >= 2884 && x <= 2911.39) ||
    (abs(z - basin.z) < 6.579 && x >= 2911.383 && x <= 2922.601)
  )
    return bowBridge(x);
}
export const villages = [
  [2842, -1100, 33, 61, 1.09],
  [2902, -1100, 25, 43, 9.174],
  [2851, -1014, 38, 19, 1.42],
  [2849, -716, 33, 43, 1.516],
  [2851, -599, 36, 51, 1.773],
  [2923, -566, 32, 38, 14.92],
  [2944, -480, 69, 29, 5.27],
  [3084, -463, 46, 25, 4.31],
  [3343, -543, 51, 69, 14.45],
  [3262, -725, 23, 30, 61.77],
  [3023, -1160, 36, 15, 47.1],
];
function landing(x: number, z: number, base: number) {
  if (z < -1090) {
    const d = max(abs(x - mountainInn.x) - 36, abs(z - mountainInn.z) - 21);
    return blend(base, mountainInn.y, ramp(18, 0, d));
  }
  if (z < -893) {
    const d = max(abs(x - sanctuary.x) - 73, abs(z - sanctuary.z) - 45);
    return blend(base, sanctuary.y, ramp(21, 0, d));
  }
  if (z < -708) {
    const d = max(abs(x - takeoff.x) - 15, abs(z - takeoff.z) - 21);
    return blend(base, takeoff.y, ramp(26, 0, d));
  }
  return base;
}
export function springHeight(x: number) {
  if (x > 2968) return 84.273 + max(0, x - 2968) * 0.139;
  if (x > 2952) return blend(39.813, 84.273, ramp(2952, 2968, x));
  if (x > 2945) return 39.274 + 0.077 * (x - 2945);
  return blend(basin.y - 0.431, 39.274, ramp(2938, 2945, x));
}
export function ravine(x: number, z: number) {
  const u = (x - basin.x) / basin.rx,
    v = (z - basin.z) / basin.rz;
  const rim = hypot(u, v);
  const lake = basin.y + blend(-0.66, 0.821, ramp(0.932, 1.09, rim));
  const slab = springHeight(x) - 0.271;
  const reach = max(abs(z - basin.z) - 13.6, x - 2998);
  return {
    level: blend(lake, slab, ramp(2929, 2940, x)),
    amount: max(ramp(2.023, 1.114, rim), ramp(22, 0, reach) * ramp(2929, 2942, x)),
  };
}
export function rise(x: number, z: number, h: number) {
  if (x > 3420 || z > -362) return h;
  let y = landing(x, z, h);
  if (x > 2848 && x < 3026 && z < -810 && z > -934) {
    const { level, amount } = ravine(x, z);
    y = blend(y, level, amount);
  }
  for (const [px, pz, w, d, level] of villages) {
    const edge = max(abs(x - px) - w, abs(z - pz) - d);
    if (edge < 16) y = blend(y, level, ramp(16, 0, edge));
  }
  if (x >= 2856 && x <= 2888 && abs(z + 1100) < 13) {
    const h = blend(villages[0][4], villages[1][4], (x - 2858) / 28);
    y = blend(y, h, ramp(13, 6.1, abs(z + 1100)));
  }
  if (x > 2871 && x < 2909 && z > -613 && z < -551) {
    const h = blend(villages[4][4], villages[5][4], (z + 597) / 29);
    const weight = ramp(2871, 2880, x) * ramp(2909, 2898, x) * ramp(-613, -602, z) * ramp(-551, -561, z);
    y = blend(y, h, weight);
  }
  if (x > 2809 && x < 2875 && abs(z + 480) < 11) y = blend(y, 5.27 * ramp(2818, 2867, x), ramp(11, 6, abs(z + 480)));
  if (z > -946 && z < -841 && x >= 2817 && x < 3047) {
    const apron = max(abs(z + 889) - 22, abs(x - 2880) - 6);
    if (apron < 14) y = blend(y, approach, ramp(14, 0, apron) * ramp(2890, 2886, x));
    const lane = abs(z - basin.z);
    if (lane < 17 && x < 2875) y = blend(y, approach * ramp(2821, 2873, x), ramp(17, 5, lane));
    const terrace = max(abs(z + 911) - 8, abs(x - 2880) - 11);
    if (terrace < 12) y = blend(y, approach, ramp(12, 0, terrace));
    const valley = abs(z - inclineZ);
    if (x > 2864 && x < 3039 && valley < 19) {
      const weight = ramp(2864, 2874, x) * ramp(3039, 3030, x);
      const depth = 1.816 + 12.229 * ramp(2887, 2919, x) * ramp(2968, 2934, x);
      const grade = inclineHeight(x) - depth;
      const ground = blend(min(y, grade), grade, ramp(15, 7, abs(y - grade)));
      const h = blend(ground, sanctuary.y, ramp(4.91, 2.173, valley) * ramp(3024, 3028, x));
      const width = blend(4.19, 7.19, ramp(2893, 2914, x) * ramp(3009, 2983, x));
      y = blend(y, h, ramp(17, width, valley) * weight);
      if (x < 2892 && z >= -911.2)
        y = blend(y, approach, ramp(2892, 2888.5, x) * ramp(-911.2, -910, z) * ramp(2864, 2870, x));
      if (x > 3010 && z <= -915.8)
        y = blend(y, sanctuary.y, ramp(3010, 3014, x) * ramp(-915.8, -917, z) * ramp(3039, 3031, x));
    }
  }
  if (x >= 2892 && x < 3022 && z > -915 && z < -880) {
    const open = ramp(2892, 2908, x) * ramp(3022, 3004, x) * ramp(-915, -907, z) * ramp(-880, -896, z);
    const limit = Math.max(19.13, inclineHeight(x) - 3.283 - 0.672 * (z - inclineZ));
    y = blend(y, min(y, limit), open);
  }
  return y;
}
export function footpath(x: number, z: number, y: number, d: number) {
  if (x > 2860 && x < 2898 && z > -912 && z < -864) {
    const edge = max(abs(x - 2881) - 6, abs(z + 888) - 22);
    y = blend(y, approach, ramp(3, 0, edge));
  }
  if (x > 3004 && x < 3035 && z <= -916 && z >= -936) {
    const edge = max(abs(x - 3020) - 8, abs(z + 923) - 8);
    y = blend(y, sanctuary.y, ramp(5, 0, edge));
  }
  const width = ramp(8.391, 3.114, abs(z + 775));
  if (width && x >= 3052 && x <= 3080) {
    const h = blend(takeoff.y, 85.993, (x - 3053) / 24.331);
    return blend(y, h, width * ramp(7.251, 11.5, d));
  }
  if (x >= 3133 && x <= 3188 && abs(z + 960) < 11) {
    const h = blend(sanctuary.y, 84.62, (x - 3134) / 48.69);
    return blend(y, h, ramp(14, 7.29, abs(z + 960)) * ramp(7, 11.5, d));
  }
  if (x > 3111 && x < 3136 && z > -1121 && z < -1080) {
    const level = blend(mountainInn.y, 61.1, (z + 1118) / 30.4);
    return blend(y, level, ramp(11, 5, abs(x - 3124)) * ramp(7, 11.5, d));
  }
  return y;
}
export function forestGap(x: number, z: number) {
  if ((abs(z - inclineZ) < 12 && x > 2865 && x < 3034) || (abs(x - 3124) < 9 && z > -1126 && z < -1070)) return true;
  if (z < -1096 && abs(x - mountainInn.x) < 45 && abs(z - mountainInn.z) < 41) return true;
  if ((x > 2976 && x < 3144 && z >= -1017 && z < -906) || (abs(z + 960) < 14 && x >= 3144 && x < 3196)) return true;
  if ((x > 2861 && x < 3007 && abs(z - basin.z) < 43) || (x >= 2816 && x < 2877 && abs(z - basin.z) < 9)) return true;
  if ((abs(x - takeoff.x) < 27 && abs(z - takeoff.z) < 31) || (abs(z + 775) < 14 && x >= 3052 && x < 3089)) return true;
  if (x < 3030 && x > 2971 && abs(z + 775) < 27) return true;
  for (const [px, pz, w, h] of villages) if (abs(x - px) < w + 6 && abs(z - pz) < h + 6) return true;
  return false;
}
