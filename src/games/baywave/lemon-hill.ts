import { aqueduct } from "./aqueduct";
import { type TerracePlants } from "./bougainvillea";
import { Fx, type Kit, tone, type V } from "./kit";
import { Grounds } from "./grounds";
import { onPath, path, steps, handrail } from "./hillside-lanes";
import { harvest } from "./harvest";
import { hillDistance } from "./hillside";
import { height, inside, dice, TAU } from "./map";
import { orchardHouse } from "./pearl-rise";
import { flourMill } from "./grist";
import { cask, sack } from "./milling";
import { patio } from "./piazza";
import { kiosk, strings } from "./quayside";
import { cream, iron, type Scenery } from "./scenery";
import { badge } from "./signs";
import { lagoon, clay, snow, row } from "./stucco";
import { person } from "./citizens";

const { PI, sin, cos, abs, min } = Math;
const honey = 0xffba1d,
  brown = 0x8d4b22,
  oak = 0xb77342,
  mint = 0x107464,
  warm = 0xffc572;
const lemon = 0xffd825,
  orange = 0xff7d0f,
  scarlet = 0xe74d34;
const { x: via, y: base, z: way } = orchardHouse;
const corso = 2946.75;
function walkways(s: Scenery) {
  for (const [x, z, u, v, w] of [
    [2821, way, 3053, way, 7.517],
    [corso, 496, corso, 742, 7.93],
    [via, 541, via, 701, 5.691],
    [2863, 541, 2977, 541, 5.341],
    [2867, 585, 2971, 585, 5.78],
    [2867, 541, 2867, 639, 5.341],
    [2867, way, 2867, 730, 5.896],
    [2868, 704, 2967, 704, 5.371],
    [3053, 514, 3053, 644, 6.157],
    [3022, way, 3022, 715, 5.698],
    [3053, 590, 3254, 590, 6.748],
    [3254, 590, 3254, 614, 5.976],
    [3254, 614, 3311, 614, 6.968],
    [3099, 590, 3099, 652, 6.733],
    [3164, 577, 3164, 626, 8.154],
    [3145, 569, 3145, 590, 5.6],
    [3206, 510, 3206, 590, 5.648],
    [3053, 633, 3099, 633, 5.573],
    [3231, 558, 3231, 590, 5.892],
    [3274, 596.173, 3274, 614, 6.439],
    [3084, 581.379, 3084, 590, 4.956],
    [3031, 620, 3031, 643, 5.276],
  ]) {
    const main = x === corso || (z === way && x === 2821);
    path(s, x, z, u, v, w, main ? "lane" : "stone");
    if (s.kit.count > 5147) s.flush(489);
  }
  for (const [x, z, u, v, w] of [
    [via, 551, via, 580, 5.631],
    [2867, 588.477, 2867, 598, 5.213],
    [3053, 521, 3053, 578, 6.036],
    [3164, 603, 3164, 625, 7.897],
    [3206, 515, 3206, 548, 5.632],
    [3102.746, 590, 3119, 590, 6.59],
    [3231, 568, 3231, 586, 5.592],
    [3022, 665, 3022, 714, 5.621],
  ]) {
    steps(s.kit, x, z, u, v, w, 0xe4bf93, 0.509);
    const a = Math.atan2(u - x, v - z);
    for (const d of [-1, 1]) {
      const dx = cos(a) * d * (w / 2 - 0.171),
        dz = -sin(a) * d * (w / 2 - 0.171);
      handrail(s, x + dx, z + dz, u + dx, v + dz, 0.94, mint, cream);
    }
    s.flush(341);
  }
  const k = s.kit;
  for (const [x, z, u, v, gap] of [
    [corso, 505, corso, 731, 6.372],
    [2847, way, 3019, way, 6.531],
    [3082, 590, 3246, 590, 5.6],
    [3262, 614, 3306, 614, 5.888],
  ]) {
    const along = z === v;
    const count = Math.ceil((along ? u - x : v - z) / 27.344);
    for (let j = 0; j < count; j++) {
      const px = along ? x + ((u - x) * j) / count : x + gap * (j % 2 === 0 ? 1 : -1);
      const pz = along ? z + gap * (j % 2 === 0 ? 1 : -1) : z + ((v - z) * j) / count;
      if (onPath(s, px, pz, 1.117) || hillDistance(px, pz) < 11.622) continue;
      if (
        (px > 2891 && px < 2943 && pz > 604 && pz < 682) ||
        (pz > 575 && pz < 610 && px > 3112 && px < 3214) ||
        abs(pz - 603) < 5
      )
        continue;
      const y = height(px, pz);
      k.post(px, y - 0.279, pz, 0.093, 4.683, mint, Fx.paint, 6, 0.069);
      k.post(px, y, pz, 0.213, 0.611, iron, Fx.paint, 7, 0.169);
      k.oval(px, y + 4.436, pz, 0.559, 0.7, 0.559, warm, Fx.lamp, 9, 6);
      k.post(px, y + 4.676, pz, 0.414, 0.233, mint, Fx.paint, 8, 0.042);
      s.city.solid(px, pz, 0.33, 0.33, 4.842);
      s.view.lamps.lamp(px, pz, 11.385, warm, 0.587);
    }
    s.flush(324);
  }
}
function boxFruit(k: Kit, x: number, y: number, z: number, c: number, index: number) {
  k.local(x, y, z, 0, () => {
    k.box(0, 0.039, 0, 1.061, 0.101, 0.841, brown, Fx.woodgrain);
    for (const s of [-1, 1]) {
      for (const d of [-1, 1]) k.box(0.496 * d, 0.18, 0.393 * s, 0.064, 0.363, 0.076, oak, Fx.woodgrain);
      for (const p of [0.113, 0.255]) {
        k.box(0, p, 0.43 * s, 1.066, 0.103, 0.059, oak, Fx.woodgrain);
        k.box(0.517 * s, p, 0, 0.057, 0.103, 0.812, oak, Fx.woodgrain);
      }
    }
    const r = dice(index);
    for (let i = 0; i < 36; i++) {
      const a = i * 2.386;
      const rad = Math.sqrt((35 - i) / 36) * 0.426;
      const px = rad * sin(a),
        pz = rad * 0.757 * cos(a);
      const h = 0.177 + 0.219 * (1 - rad / 0.455) + 0.071 * r();
      k.oval(px, h, pz, 0.169, 0.15, 0.188, tone(c, 0.914 + 0.167 * r()), Fx.porcelain, 8, 5, 0.261, a, -0.479);
      if (i % 4 === 0) k.oval(px + 0.036, h + 0.071, pz, 0.15, 0.061, 0.092, 0x3c781c, Fx.leaf, 6, 4, 0, a, 0.438);
    }
  });
}
export function woodenWheel(k: Kit, x: number, y: number, z: number, r: number) {
  const end = (a: number, d: number): V => [x + r * d * sin(a), y + r * d * cos(a), z];
  for (let i = 0; i < 16; i++) {
    const a = (i * TAU) / 16,
      b = a + TAU / 16;
    k.rod(end(a, 0.941), end(b, 0.941), r * 0.133, brown, Fx.woodgrain, 6, r * 0.133, false);
    k.rod(end(a, 1.043), end(b, 1.043), r * 0.051, iron, Fx.panel, 6, r * 0.051, false);
    if (i % 2 === 0) k.rod([x, y, z], end(a, 0.947), r * 0.054, oak, Fx.woodgrain, 6);
  }
  k.rod([x, y, z - 0.084], [x, y, z + 0.084], r * 0.167, iron, Fx.chrome, 12);
}
export function fruitCart(g: Grounds, x: number, z: number, angle: number, seed: number, tilt = 0) {
  const c = seed % 2 ? lemon : orange;
  const side = abs(sin(angle)) > 0.7;
  g.solid(x, z, side ? 1.56 : 3.871, side ? 3.871 : 1.56, 1.518);
  g.detail(
    x,
    z,
    99,
    (k) =>
      k.pitch(0, tilt, () => {
        for (const d of [-1, 1]) {
          woodenWheel(k, -0.188, 0.61, d * 0.733, 0.538);
          k.box(1.275, 0.939, d * 0.523, 1.617, 0.101, 0.11, brown, Fx.woodgrain);
          k.box(0.966, 0.44, d * 0.496, 0.118, 0.921, 0.136, oak, Fx.woodgrain);
        }
        k.box(0, 0.764, 0, 2.451, 0.197, 1.253, oak, Fx.woodgrain);
        k.box(0, 0.621, 0, 2.039, 0.148, 0.743, brown, Fx.woodgrain);
        for (const d of [-1, 1]) {
          boxFruit(k, d * 0.563, 0.866, 0, d < 0 ? c : lemon, seed + 1 + d);
          k.box(0, 1.033, d * 0.608, 2.387, 0.3, 0.084, brown, Fx.woodgrain);
          k.local(0, 0, d * 0.692, d > 0 ? 0 : PI, () => {
            k.box(0, 1.117, 0, 1.011, 0.491, 0.062, mint);
            badge(k, 0, 1.108, 0.047, 0.946, 0.433, "sole");
          });
        }
      }),
    angle,
  );
}

function citrusSquare(s: Scenery, plants: TerracePlants) {
  const g = new Grounds(s, 0, 0, base);
  const r = row.bind(null, s, plants);
  r(2894, 636, 2916, 636, 1, 2, 13888, false, [0, 5], 9.65);
  r(2895, 650, 2917, 650, -1, 2, 13826, false, [-1, 6], 10.471, 1);
  r(2928, 618, 2928, 633, -1, 1, 1938, true, [2], 9.517);
  r(2953, 619, 2953, 636, -1, 2, 5162, false, [0, -1], 12.111, 1);
  r(2953, 649, 2953, 670, -1, 2, 5745, true, [], 10.224);
  r(2897, 696, 2915, 696, 1, 2, 2783, false, [], 10.37);
  r(2927, 691, 2927, 699, -1, 1, 1213, true, [], 9.87);
  g.draw((k) => {
    k.flat(2917.621, 0.038, 649.271, 44.841, 66.537, 0xd3ae7f, Fx.tile);
    k.flat(2948.11, 0.026, 649.217, 17.813, 67.226, 0xe8c08e, Fx.tile);
    for (const d of [-1, 1]) {
      k.flat(via + 3.416 * d, 0.089, 649.272, 0.464, 62.843, lagoon, Fx.azulejo);
      k.flat(corso + 4.514 * d, 0.051, 649.217, 0.278, 67.292, clay);
      k.flat(2920.27, 0.054, way + d * 4.274, 51.117, 0.324, clay);
    }
    for (const x of [2896.862, 2913.9, 2929.293, 2940.493]) {
      k.post(x, 0.023, 638.261, 0.079, 4.863, mint, Fx.paint, 7);
      k.post(x, 0.023, 647.921, 0.079, 4.863, mint, Fx.paint, 7);
      strings(k, { x, z: 638.273 }, { x, z: 647.881 }, 4.771, 0.87, x > 2925 ? mint : honey, true);
      g.solid(x, 638.261, 0.179, 0.179, 4.761);
      g.solid(x, 647.921, 0.179, 0.179, 4.761);
    }
    for (const [x, z] of [
      [2903, 623],
      [2936, 638],
      [2938, 669],
      [2926, 673],
    ])
      k.post(x, 0.061, z, 0.621, 0.143, cream, Fx.stone, 11);
  });
  g.planter(2928, 637.562, 5.223, 1.521, cream, true);
  kiosk(g, 2934, 651.73, PI, 3, mint, "sole");
  kiosk(g, 2934, 660.174, -PI / 2, 7, honey, "sorbet");
  kiosk(g, 2934, 668.722, -PI / 2, 1, clay, "panini");
  g.post(2917.252, 651.528, mint, warm);
  g.post(2939.937, 649.741, mint, warm);
  g.post(2927.372, 678.271, mint, warm);
  g.post(2909.836, 622.213, mint, warm);
  g.board(2940.427, 619.639, "sole", PI / 2, 4.896, mint);
  g.board(2916.547, 678.193, "arancia", PI / 2, 4.396, mint, 1.667);
  for (let i = 0; i < 3; i++) {
    patio(g, 2900.769 + i * 6.857, 669.418, [honey, scarlet, mint][i], 0.117, 381 + i * 716, 2 - (i % 2));
    g.planter(2902.142 + i * 5.349, 682.648, 4.521, 1.471, cream, true);
    plants.tree(2902.142 + i * 5.349, 682.648, 4.116 + i * 0.278, i, true, false);
  }
  g.guest(2915.947, 633.619, 1.371);
  g.guest(2917.132, 633.292, -1.113);
  g.guest(2931.547, 649.102, 2.827);
  g.guest(2931.107, 661.116, -1.062);
  g.guest(2930.873, 669.941, -1.412);
  g.guest(2938.618, 655.195, 0.931);
  fruitCart(g, 2916.366, 625.496, PI / 2, 18);
  fruitCart(g, 2935.827, 637.219, 0, 7);
  fruitCart(g, 2938.524, 662.716, PI / 2, 4);
  g.detail(2937, 666.891, 79, (k) => {
    for (let i = 0; i < 3; i++)
      boxFruit(k, 0.699 * (i % 2), 0.031, i - 0.51, i === 2 ? 0xe8381f : i === 1 ? lemon : orange, 175 + i);
    cask(k, 1.472, 0.071, 1.817);
    k.local(0.126, 0.046, -1.688, 1.33, () => person(k, 341, "stand"));
  });
  g.solid(2937.511, 666.891, 2.157, 4.341, 1.23);
  for (const [x, z] of [
    [2898, 622],
    [2912, 618],
    [2929, 613],
    [2939, 618],
    [2938, 680],
    [2934, 676],
    [2899, 663],
    [2959, 676],
  ]) {
    plants.tree(x, z, 4.8 + (x % 4) * 0.41, x, true);
  }
  g.finish(563);
}
function orchard(s: Scenery, plants: TerracePlants) {
  const r = dice(5519274);
  const weed = (x: number, z: number, range: number) => {
    if (onPath(s, x, z, range) || hillDistance(x, z) < range + 9.081) return false;
    return !s.city.nearby(x, z).some((o) => inside({ x, z }, o, range));
  };
  for (let i = 0; i < 22; i++)
    for (let j = 0; j < 26; j++) {
      const x = 2844.516 + i * 7.136 + r() * 0.576,
        z = 516.571 + j * 7.862 + r() * 0.476;
      if (x > 2893 && z > 614 && z < 686 && x < 2957) continue;
      if (!weed(x, z, 2.719)) continue;
      plants.tree(x, z, 3.7 + 1.367 * r(), i * 3 + j, true);
    }
  for (const [x, z, u, v, spacing] of [
    [2951.839, 501, 2951.839, 585, 11.686],
    [2941.617, 517, 2941.617, 578, 11.678],
    [2859, 697, 2937, 697, 10.334],
    [2888, 585, 2888, 537, 9.074],
    [2882, 502, 2977, 511, 9.941],
    [2958, 714, 2993, 703, 7.494],
    [2966, 579, 3005, 566, 10.937],
    [2841, 557, 2841, 681, 11.133],
    [2994, 652, 3031, 652, 7.794],
    [2853, 632, 2879, 632, 8.977],
  ]) {
    const n = Math.floor(Math.hypot(x - u, z - v) / spacing);
    for (let j = 0; j <= n; j++) {
      const a = x + ((u - x) * j) / n,
        b = z + ((v - z) * j) / n;
      if (weed(a, b, 1.731)) plants.tree(a, b, 7.421 + 3.816 * r(), j);
    }
  }
  const k = s.kit;
  for (const [x, z, u, v] of [
    [2851, 530, 2851, 632],
    [2851, 707, 2851, 652],
    [2881, 581, 2916, 581],
    [2895, 551, 2916, 551],
    [2926, 551, 2941, 551],
    [2962, 526, 2983, 527],
    [2954, 583, 2988, 583],
    [2954, 693, 2977, 693],
    [2860, 734, 2860, 657],
    [2926, 698, 2941, 698],
    [2927, 715, 2940, 715],
    [2894, 678, 2894, 652],
    [2904, 588, 2916, 588],
    [2966, 564, 2986, 563],
    [2845, 547, 2862, 547],
    [2861, 635, 2861, 601],
    [2896, 612, 2913, 612],
    [2875, 690, 2887, 692],
  ]) {
    const n = Math.ceil(Math.hypot(u - x, v - z) / 3.271);
    let last: V | undefined;
    for (let i = 0; i <= n; i++) {
      const a = x + ((u - x) * i) / n,
        b = z + ((v - z) * i) / n;
      if (!weed(a, b, 0.836)) {
        last = undefined;
        continue;
      }
      const y = height(a, b);
      k.box(a, y + 0.476, b, 0.153, 1.447, 0.153, cream, Fx.woodgrain);
      s.city.solid(a, b, 0.173, 0.173, 1.211);
      if (last) {
        const [c, h, d] = last;
        for (const p of [0.463, 1.016])
          k.rod([c, h + p, d], [a, y + p, b], 0.073, cream, Fx.woodgrain, 5, 0.073, false);
        s.city.solid(
          (c + a) / 2,
          (b + d) / 2,
          abs(a - c) + 0.083,
          abs(b - d) + 0.083,
          1.348 + abs(y - h),
          min(y, h) - 0.212,
        );
      }
      last = [a, y, b];
    }
    if (k.count > 4224) s.flush(218);
  }
  s.flush(268);
}

function stacked(g: Grounds, x: number, z: number, n: number, barrel: boolean) {
  g.solid(x, z, n * 0.942, 1.154, 2.039);
  g.detail(x, z, 86, (k) => {
    for (let i = 0; i < n; i++) {
      const p = (i + 0.5 - n * 0.5) * 0.94;
      if (barrel) cask(k, p, 0.14, 0, 0.887);
      else {
        sack(k, p, 0.14, 0, mint);
        if (i + 1 < n) sack(k, p + 0.458, 1.018, 0, red);
      }
    }
  });
}
const red = 0xec4228;
function millSquare(s: Scenery, plants: TerracePlants) {
  const { y } = flourMill;
  const g = new Grounds(s, 0, 0, y);
  const r = row.bind(null, s, plants);
  r(3120, 583, 3141, 583, 1, 2, 1651, false, [6, 3], 9.87);
  r(3121, 596, 3145, 596, -1, 2, 1911, false, [], 8.742, 1);
  r(3179, 583, 3198, 583, 1, 2, 3835, true, [6, 4], 11.213);
  r(3186, 596, 3202, 596, -1, 2, 21219, false, [5], 8.91, 1);
  r(3122, 565, 3139, 565, 1, 1, 6841, false, [], 13.151);
  g.draw((k) => {
    k.flat(3162.7, 0.043, 584.955, 82.519, 37.241, 0xd4af81, Fx.tile);
    k.flat(3164, 0.084, 555.614, 42.491, 18.336, 0xc29e75, Fx.stone);
    k.post(3164, 0.018, 569, 13.718, 0.068, cream, Fx.tile, 47);
    k.post(3164, 0.083, 569, 13.07, 0.008, clay, Fx.azulejo, 47);
    k.post(3164, 0.087, 569, 12.103, 0.011, 0xdaa971, Fx.tile, 47);
    k.post(3164, 0.098, 569, 8.119, 0.011, 0xb88959, Fx.stone, 44);
    for (const d of [-1, 1]) {
      k.flat(3164 + d * 4.287, 0.099, 593.377, 0.299, 23.621, clay, Fx.azulejo);
      for (const h of [0, 1]) k.flat(3164 + d * 17.118, 0.096, 590 + (3.951 + h * 0.223) * d, 0.41 + 17.4, 0.132, mint);
    }
    strings(k, { x: 3157.597, z: 585.448 }, { x: 3170.637, z: 585.448 }, 5.031, 0.591, red, true);
  });
  for (const x of [3157.597, 3170.637]) g.post(x, 585.448, red, warm, 4.813);
  for (const x of [3128, 3148, 3175, 3194]) g.post(x, 594.821, mint, warm, 3.832);
  g.board(3152.132, 585.118, "mistral", 0, 4.739, mint, 1.975);
  g.planter(3151, 596.202, 4.753, 1.531, snow, true);
  g.planter(3176, 596.351, 7.811, 2.153, cream, true);
  g.planter(3179, 577.281, 1.399, 10.944, snow, true);
  g.seat(3149.729, 598.272, PI);
  g.seat(3173.917, 599.316, PI);
  g.guest(3171.511, 579.388, -0.34);
  g.guest(3168.324, 582.666, -0.294);
  g.guest(3142.39, 580.912, 1.448);
  g.guest(3181.461, 585.739, 2.26);
  g.guest(3180.284, 586.656, -1.248);
  g.guest(3149.129, 600.192, -0.683);
  stacked(g, 3155.211, 574.33, 3, false);
  stacked(g, 3155.646, 575.43, 2, false);
  stacked(g, 3172.481, 572.643, 4, true);
  stacked(g, 3170.893, 573.942, 2, false);
  stacked(g, 3161.623, 575.521, 2, false);
  stacked(g, 3166.459, 575.777, 2, true);
  g.detail(3152.331, 578.119, 112, (k) => {
    for (const d of [-1, 1]) {
      woodenWheel(k, 0.114, 0.891, d * 0.997, 0.733);
      k.box(1.799, 0.784, d * 0.794, 2.947, 0.116, 0.111, oak, Fx.woodgrain);
      k.box(0, 1.357, d * 0.889, 3.028, 0.679, 0.097, brown, Fx.woodgrain);
    }
    k.box(0, 1.028, 0, 3.137, 0.174, 1.812, oak, Fx.woodgrain);
    for (let i = 0; i < 5; i++) sack(k, ((i % 3) - 1) * 0.921, 1.08, i < 3 ? 0.488 : -0.354, i % 2 ? mint : scarlet);
    cask(k, 0.959, 1.086, -0.371, 0.851);
    k.rod([2.831, 0.81, 0.813], [2.512, 0.017, 0.813], 0.081, oak, Fx.woodgrain, 6);
  });
  g.solid(3152.931, 578.119, 4.476, 2.149, 2.28);
  const random = dice(72131);
  for (const [x, z] of [
    [3141.672, 570.831],
    [3148.541, 568.121],
    [3149.416, 562.833],
    [3179.358, 574.762],
    [3179.364, 579.981],
    [3173.946, 596.799],
    [3177.872, 596.237],
    [3152.296, 596.481],
  ])
    plants.tree(x, z, 5.179 + random(), Math.floor(x), true, false);
  for (const x of [3132, 3138, 3146, 3153, 3174, 3181, 3189, 3196]) {
    plants.tree(x, 548.147 + random() * 0.961, 10.271 + 2 * random(), x);
    if (x >= 3146) plants.tree(x, 555.229 + random() * 0.724, 8.216 + random(), x);
  }
  g.finish(753);
}
export function lemonHill(s: Scenery, plants: TerracePlants) {
  walkways(s);
  aqueduct(s, plants);
  citrusSquare(s, plants);
  millSquare(s, plants);
  orchard(s, plants);
  harvest(s, plants);
}
