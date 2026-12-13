import { Fx, Kit, pick, tone, type V } from "./kit";
import { bandstand, dice, festival, TAU, wharf, type Point } from "./map";
import { bonDance } from "./dance";
import { person } from "./life";
import { bench, cream, foliage, iron, lantern, shrub, vending, wood, type Scenery } from "./scenery";
import { skyshow } from "./skyshow";

const deck = 0xbd815b,
  vermilion = 0xcd3225,
  sail = 0xffffdb,
  gold = 0xffa332,
  night = 0x272945;
const paper = [0xff4a18, 0xffbb4c, 0xff4826, 0xffbe6d, 0xff6e93, 0xffcf72];

function pier(s: Scenery) {
  const { x, z, w, d } = festival,
    k = s.kit;
  k.flat(x, 0.018, z, w, d, deck, Fx.deck);
  for (let i = 0; i <= 25; i++) {
    const px = x + w * (i / 25 - 0.5);
    k.flat(px, 0.021, z, 0.24, d, 0x855349, Fx.deck);
    k.flat(px + 0.214, 0.021, z, 0.062, d, 0xffd592);
    if (i > 0 && i < 25 && Math.abs(px - wharf.x) > 27 && Math.abs(px - 249) > 9) {
      k.post(px, 0.017, 1446.29, 0.119, 4.52, night);
      k.post(px, 0.017, 1446.29, 0.214, 0.738, vermilion);
      k.post(px, 4.397, 1446.29, 0.427, 0.741, paper[i % 6], Fx.lamp, 9, 0.356);
      k.post(px, 5.11, 1446.29, 0.413, 0.143, iron);
      s.city.solid(px, 1446.29, 0.268, 0.268, 4.874);
      s.view.lamps.lamp(px, 1445.62, 11.4, paper[i % 6], 1.198);
      s.detail(px, 1446, 141, (k) => {
        for (const side of [-1, 1]) {
          bench(k, px + side * 2.419, 0.031, 1442.69);
          k.local(px + side * 4.731, 0.031, 1446.79, Math.PI + side * 0.153, () =>
            person(k, i * 4421 + side * 1321, "stand"),
          );
        }
      });
    }
  }
  for (const offset of [-21.711, 21.711]) {
    k.flat(x, 0.023, z + offset, w, 0.468, 0x983e33);
    k.flat(x, 0.023, z + offset + 0.384, w, 0.094, sail);
  }
  for (const side of [-1, 1]) {
    for (let i = 0; i < 5; i++) {
      const px = wharf.x + (i * 2.12 + 7.111) * side;
      k.local(px, 0.024, 1447.15 - (i % 2) * 0.48, Math.PI + side * 0.136, () =>
        person(k, 832 * side + i * 926, "stand"),
      );
    }
  }
  s.flush(762);
}
export function summerFestival(s: Scenery) {
  pier(s);
  foodStreet(s);
  garden(s);
  pond(s);
  stage(s);
  const dancers = bonDance(s);
  const fireworks = skyshow(s);
  return (time: number, p: Point) => {
    dancers(time, p);
    fireworks(time, p);
  };
}

function stringLights(k: Kit, a: V, b: V, dip: number, count: number, tint = 0) {
  const at = (t: number): V => [
    a[0] + (b[0] - a[0]) * t,
    a[1] + (b[1] - a[1]) * t - 4 * dip * t * (1 - t),
    a[2] + (b[2] - a[2]) * t,
  ];
  for (let i = 0; i < count; i++) {
    k.rod(at(i / count), at((i + 1) / count), 0.033, night, Fx.wire, 4, 0.033, false);
    const [x, y, z] = at((i + 0.5) / count);
    const c = paper[(i + tint) % paper.length];
    const r = tint === 0 ? 0.343 : 0.257;
    k.post(x, y - r * 2.636, z, r, r * 2.36, c, Fx.lamp, 8);
    for (const dy of [-2.761, -0.346]) k.post(x, y + dy * r, z, r * 0.611, r * 0.35, night, Fx.paint, 6);
  }
}
function gate(s: Scenery, z: number, show = false) {
  const k = s.kit,
    x = wharf.x;
  k.local(x, 0, z, 0, () => {
    for (const side of [-1, 1]) {
      const dx = side * 7.231;
      k.post(dx, 0, 0, 0.554, 8.979, vermilion, Fx.paint, 12, 0.396);
      k.post(dx, 0, 0, 0.677, 1.049, night, Fx.paint, 12, 0.559);
      for (const y of [1.081, 5.174, 7.913]) k.post(dx, y, 0, y < 1.9 ? 0.556 : 0.489, 0.182, gold, Fx.paint, 12);
      k.rod([dx, 5.942, 0], [dx + side * 2.266, 8.824, 0], 0.226, vermilion);
      k.rod([dx, 5.942, 0], [dx - side * 2.266, 8.824, 0], 0.226, vermilion);
      k.box(0, 7.212, side * 0.835, 10.42, 2.96, 0.262, night);
      k.local(0, 7.212, side * 0.977, side < 0 ? Math.PI : 0, () =>
        k.front(0, 0, 0, 10.035, 2.673, sail, Fx.island + (show ? 21 : 16)),
      );
      k.box(dx + side * 2.216, 9.306, 0, 4.381, 0.537, 2.741, night, Fx.paint, 0, 0, side * 0.146);
      lantern(k, dx + side * 2.443, 7.591, 0, 0xff5827, 0.913);
      s.city.solid(x + dx, z, 1.179, 1.179, 9.88);
      s.view.lamps.lamp(x + dx, z, 17.7, 0xff8334, 1.376);
    }
    k.box(0, 8.54, 0, 20.59, 0.668, 2.14, vermilion);
    k.box(0, 9, 0, 14.636, 0.536, 2.724, night);
    k.box(0, 5.517, 0, 17.146, 0.396, 1.51, vermilion);
    k.box(0, 5.379, 0, 13.086, 0.187, 1.176, 0xffc567, Fx.lamp);
    stringLights(k, [-6.635, 5.379, 0], [6.635, 5.379, 0], 0.734, 12);
  });
  s.view.lamps.lamp(x, z, 14.7, 0xffca78, 1.659);
}
function counter(k: Kit, t: number, rng: () => number) {
  if (t === 2) {
    k.box(0, 1.088, 0.798, 4.048, 0.263, 0.974, 0xd55034);
    k.flat(0, 1.227, 0.804, 3.843, 0.829, 0x58bfcd);
    for (let j = 0; j < 13; j++) {
      k.local((j - 6) * 0.291, 1.245, 0.836 + (rng() - 0.5) * 0.54, rng() * TAU, () => {
        const c = pick(rng, [0xf15b32, 0xf6a847, 0xfff4c4]);
        k.oval(0, 0, 0, 0.089, 0.082, 0.17, c, Fx.paint, 7, 5);
        k.oval(0, -0.016, 0.088, 0.121, 0.057, 0.094, c, Fx.paint, 6, 4);
        k.oval(0, 0.026, -0.053, 0.057, 0.048, 0.059, 0xe24721, Fx.paint, 6, 4);
      });
    }
    for (const side of [-1, 1]) {
      k.rod([side * 2, 1.173, 0.516], [side * 1.83, 1.584, 0.629], 0.026, sail);
      k.oval(side * 1.788, 1.657, 0.653, 0.209, 0.217, 0.059, 0xfadb75, Fx.paint, 8, 5, 0.227);
    }
  } else {
    for (let i = 0; i < 5; i++) {
      const x = (i - 2) * 0.785;
      if (t === 0) {
        k.box(x, 1.117, 0.797, 0.73, 0.114, 0.714, iron);
        for (let j = -1; j <= 1; j++) {
          k.rod([x + j * 0.203, 1.24, 0.52], [x + j * 0.203, 1.24, 1.13], 0.017, cream);
          k.rod([x + j * 0.203, 1.241, 0.602], [x + j * 0.203, 1.241, 0.986], 0.074, gold, Fx.paint, 8);
          for (let n = 0; n < 6; n++)
            k.rod(
              [x + j * 0.203, 1.241, 0.621 + 0.058 * n],
              [x + j * 0.203, 1.241, 0.661 + 0.058 * n],
              0.076,
              0xffce39,
              Fx.paint,
              7,
            );
        }
      } else if (t === 1) {
        k.post(x, 1.064, 0.899, 0.119, 0.217, sail, Fx.paint, 10, 0.188);
        k.post(x, 1.129, 0.899, 0.166, 0.063, 0x268abc);
        k.oval(x, 1.338, 0.899, 0.391, 0.278, 0.386, pick(rng, [0x66deb7, 0xf0647e, 0x79cede, 0xffc44f]));
        k.rod([x, 1.27, 0.898], [x + 0.218, 1.582, 0.779], 0.023, sail);
      } else {
        k.box(x, 1.097, 0.836, 0.694, 0.104, 0.581, 0x242532);
        for (let j = 0; j < 9; j++) {
          const u = x + ((j % 3) - 1) * 0.203,
            v = 0.816 + (Math.floor(j / 3) - 1) * 0.173;
          k.oval(u, 1.171, v, 0.162, 0.125, 0.157, 0xd48134, Fx.paint, 6, 4);
          k.box(u, 1.229, v, 0.087, 0.017, 0.063, pick(rng, [0xfbe6a7, 0x8f3a1f, 0x6c904e]));
        }
      }
    }
  }
}
function yatai(s: Scenery, x: number, z: number, angle: number, seed: number) {
  const k = s.kit,
    t = seed % 4;
  const color = [0xd5662b, 0x16688e, 0x981e4b, 0xc43329][t];
  const sign = Fx.island + 17 + t;
  k.local(x, 0, z, angle, () => {
    k.box(0, 1.173, -1.048, 4.951, 2.263, 0.178, tone(color, 0.61), Fx.deck);
    k.box(0, 0.541, 0.83, 4.932, 1.064, 0.951, color, Fx.deck);
    k.box(0, 1.024, 0.808, 5.101, 0.098, 1.111, cream);
    k.box(0, 0.167, 1.319, 4.993, 0.073, 0.037, gold);
    k.front(0, 0.607, 1.326, 2.613, 0.704, sail, sign);
    for (const side of [-1, 1]) {
      for (const dz of [-0.959, 1.152]) k.post(side * 2.411, 0, dz, 0.073, 2.781, wood);
      k.box(0, 2.881, side * 0.812, 5.893, 0.149, 1.944, color, Fx.paint, side * 0.354);
      k.box(0, 2.776, side, 0.397, 0.286, 1.841, cream, Fx.paint, side * 0.354);
      lantern(k, side * 2.398, 2.236, 1.697, 0xff7b24, 0.317);
    }
    k.box(0, 2.493, 1.26, 4.394, 0.117, 0.109, 0xffd395, Fx.neon);
    for (let i = 0; i < 11; i++) {
      k.box((i - 5) * 0.498, 2.304, 1.655, 0.457, 0.478, 0.068, i === 1 || i === 9 ? cream : color);
    }
    k.box(0, 2.917, 1.836, 4.196, 1.113, 0.107, night);
    k.front(0, 2.917, 1.903, 4.084, 1.038, sail, sign);
  });
  const side = Math.abs(Math.sin(angle)) > 0.5;
  s.city.solid(x, z, side ? 2.631 : 5.072, side ? 5.072 : 2.631, 3.422);
  s.view.lamps.lamp(x + 2.22 * Math.sin(angle), z + 2.22 * Math.cos(angle), 9.213, 0xffb371, 1.087);
  s.detail(x, z, 69, (k) => {
    const rng = dice(8214311 * seed);
    k.local(x, 0.018, z, angle, () => {
      k.local((rng() - 0.5) * 2.6, 0.023, -0.277, Math.PI, () => person(k, 42671 * seed, "serve"));
      counter(k, t, rng);
      const n = (seed % 3) + 1;
      for (let i = 0; i < n; i++) {
        const px = (i - (n - 1) * 0.5) * 1.081 + rng() * 0.38 - 0.19;
        k.local(px, 0.011, 1.943 + rng() * 0.797, -px * 0.371, () => person(k, 42591 * seed + i * 73451, "stand"));
      }
      for (let j = 0; j < 6; j++) {
        k.box((j - 2.5) * 0.654, 1.536, -0.893, 0.483, 0.713, 0.123, cream);
        k.front((j - 2.5) * 0.654, 1.558, -0.825, 0.352, 0.271, sail, sign);
      }
    });
  });
}
function foodStreet(s: Scenery) {
  const k = s.kit,
    x = wharf.x;
  k.flat(x, 0.034, 1343, 31.51, 110, 0xb67c68, Fx.tile);
  k.flat(x, 0.039, 1343, 13.717, 110, 0xa99188, Fx.stone);
  gate(s, 1292);
  gate(s, 1401, true);
  for (const side of [-1, 1]) {
    k.flat(x + side * 6.518, 0.042, 1343, 0.297, 110, sail);
    k.flat(x + side * 6.845, 0.042, 1343, 0.37, 110, 0xce5136);
    for (let i = 0; i < 8; i++) {
      const z = 1300 + i * 9.265 + (i >= 4 ? 25.237 : 0);
      yatai(s, x + side * 9.367, z, (-side * Math.PI) / 2, 4 + i * 3 + side);
    }
    for (let i = 0; i < 6; i++) {
      const px = x + side * (36.15 + i * 12.845);
      yatai(s, px, 1412.139, 0, 68 + i * 5 + side);
      if (i % 2 === 1) yatai(s, px, 1432.776, Math.PI, 821 + i * 5 + side);
    }
  }
  s.flush(405);
  for (let i = 0; i < 12; i++) {
    const z = 1298.5 + i * 8.891;
    if (i === 5 || i === 6) continue;
    for (const side of [-1, 1]) {
      k.post(x + side * 6.997, 0, z, 0.078, 6.2, night);
      k.post(x + side * 6.997, 0, z, 0.143, 1.31, vermilion);
      s.city.solid(x + side * 6.997, z, 0.19, 0.19, 5.629);
    }
    stringLights(k, [x - 7, 6.183, z], [x + 7, 6.183, z], 0.959, 13, i % 3);
    s.view.lamps.lamp(x, z, 11.37, 0xffa845, 0.867);
  }
  s.flush(234);
}

function stage(s: Scenery) {
  const k = s.kit,
    { x, z } = bandstand;
  k.local(x, 0, z, 0, () => {
    for (let i = 0; i < 64; i++) {
      const a = (i * TAU) / 64,
        b = ((i + 1) * TAU) / 64;
      const point = (a: number, r: number, y = 0.024): V => [Math.sin(a) * r, y, Math.cos(a) * r];
      k.tri([0, 0.024, 0], point(a, 27.34), point(b, 27.34), 0xb58162, Fx.tile);
      for (const r of [7.119, 18.12, 26.84])
        k.quad(
          point(a, r, 0.04),
          point(a, r + 0.347, 0.04),
          point(b, r + 0.347, 0.04),
          point(b, r, 0.04),
          i % 4 < 2 ? cream : vermilion,
        );
    }
    k.box(0, 1.704, 0, 8.02, 3.413, 8.02, 0xa92933, Fx.deck);
    k.box(0, 3.464, 0, 9.12, 0.264, 9.12, wood, Fx.deck);
    k.box(0, 5.923, 0, 2.341, 4.742, 2.341, vermilion, Fx.panel);
    for (let i = 0; i < 4; i++) {
      k.local(0, 0, 0, (i * Math.PI) / 2, () => {
        for (let j = -4; j <= 4; j++) {
          k.front(j * 0.881, 1.672, 4.02, 0.859, 3.22, j % 2 === 0 ? cream : vermilion);
          k.post(j * 0.978, 3.571, 4.341, 0.056, 0.792, vermilion);
        }
        k.box(0, 4.336, 4.35, 8.84, 0.134, 0.131, wood);
        k.post(3.991, 3.51, 3.991, 0.231, 4.851, vermilion);
        k.box(0, 8.126, 4.122, 9.374, 0.449, 0.531, wood);
        k.box(0, 7.972, 4.283, 8.231, 0.112, 0.139, cream, Fx.lamp);
        k.front(0, 6.199, 1.183, 2.286, 1.361, sail, Fx.island + 16);
        stringLights(k, [-3.876, 7.954, 4.134], [3.876, 7.954, 4.134], 0.329, 8, i);
        for (let j = 0; j < 4; j++) {
          const h = 8.387 + j * 0.824,
            d = 5.456 - j * 1.251;
          k.quad(
            [-d, h, d],
            [d, h, d],
            [d - 1.251, h + 0.824, d - 1.251],
            [-d + 1.251, h + 0.824, d - 1.251],
            j % 2 === 0 ? night : vermilion,
            Fx.roof,
          );
        }
        k.box(0, 8.299, 5.412, 10.927, 0.252, 0.291, vermilion);
      });
    }
    k.post(0, 10.944, 0, 0.184, 5.462, wood);
    lantern(k, 0, 14.011, 0, 0xff702b, 1.531);
    k.oval(0, 16.481, 0, 0.753, 0.833, 0.753, gold, Fx.lamp);
    for (let i = 0; i < 10; i++) {
      const a = ((i + 0.5) * TAU) / 10;
      const dx = 23.413 * Math.sin(a),
        dz = 23.413 * Math.cos(a);
      k.post(dx, 0, dz, 0.126, 6.654, wood);
      k.post(dx, 0, dz, 0.224, 0.753, vermilion);
      k.oval(dx, 6.721, dz, 0.454, 0.466, 0.454, gold, Fx.lamp);
      stringLights(k, [0, 15.813, 0], [dx, 6.573, dz], 2.216, 15, i);
      s.city.solid(x + dx, z + dz, 0.256, 0.256, 6.654);
      s.view.lamps.lamp(x + 0.818 * dx, z + 0.818 * dz, 17.33, 0xff7862, 0.967);
    }
  });
  s.city.solid(x, z, 8.83, 8.83, 11.7);
  s.view.lamps.lamp(x, z, 27.52, 0xffba85, 1.594);
  s.flush(433);
}

function rest(s: Scenery, x: number, z: number, a: number) {
  const k = s.kit;
  k.local(x, 0.027, z, a, () => {
    for (const side of [-1, 1]) {
      for (const sign of [-1, 1]) {
        k.post(side * 3.436, 0, sign * 1.523, 0.147, 3.628, vermilion);
        k.post(side * 3.436, 0, sign * 1.523, 0.201, 0.512, iron);
        s.city.solid(x + 3.436 * side, z + 1.523 * sign, 0.311, 0.311, 3.704);
      }
      k.box(0, 3.787, 1.117 * side, 8.627, 0.228, 2.608, night, Fx.roof, 0.273 * side);
      k.box(0, 3.476, 1.882 * side, 8.161, 0.192, 0.258, wood);
      lantern(k, side * 2.976, 2.967, 1.778, 0xfb6e29, 0.314);
      bench(k, 1.396 * side, 0, 0);
      s.city.solid(x + 1.396 * side, z, 2.223, 0.582, 1.155);
    }
    k.box(0, 4.129, 0, 8.972, 0.227, 0.361, vermilion);
    k.box(0, 3.622, 0, 8.01, 0.119, 0.541, 0xffb743, Fx.lamp);
  });
  s.view.lamps.lamp(x, z, 13.17, 0xffac58, 1.181);
}
function garden(s: Scenery) {
  const k = s.kit,
    r = dice(91381);
  for (const [x, w, axis] of [
    [39.5, 140, 59],
    [212.5, 143, 213],
  ]) {
    k.flat(x, 0.003, 1343, w, 109.749, 0x65854e, Fx.grass);
    for (const z of [1304, 1349, 1388]) k.flat(x, 0.012, z, w, z === 1349 ? 9.192 : 5.79, 0xba9671, Fx.tile);
    for (const dx of [-52, 0, 52]) k.flat(axis + dx, 0.018, 1343, dx === 0 ? 6.881 : 4.891, 110, 0xba9671, Fx.tile);
    for (let i = 0; i < 2; i++) {
      const z = i ? 1380 : 1315;
      rest(s, axis - 26, z, i ? Math.PI : 0);
      rest(s, axis + 26, z, i ? Math.PI : 0);
    }
    for (let i = 0; i < 11; i++)
      for (const z of [1294, 1314, 1328, 1339, 1361, 1377, 1394]) {
        const px = x + (i - 5) * 11.782 + r() * 5.627 - 2.812,
          pz = z + r() * 3.845 - 1.123;
        if (Math.abs(px - axis) < 4.456 || Math.abs(Math.abs(px - axis) - 52) < 3.22) continue;
        if (Math.abs(Math.abs(px - axis) - 26) < 5.8 && (Math.abs(z - 1315) < 6 || Math.abs(z - 1380) < 6)) continue;
        if (axis === 59 ? Math.hypot(px - axis, pz - 1349) < 29.3 : Math.hypot((px - axis) / 1.35, pz - 1349) < 25.433)
          continue;
        const size = r() * 5.4 + 4.891;
        foliage(k, px, 0.008, pz, size, Math.floor(r() * 98761), i % 3 === 0 || z === 1294);
        s.city.solid(px, pz, size * 0.074, size * 0.074, size * 0.793);
        for (let j = 0; j < 2; j++) {
          const v = r() + 0.581;
          shrub(k, px + 1.39 * Math.sin(j * 3.48), 0, pz + 1.36 * Math.cos(j * 3.48), v * 2, v * 0.781, v * 1.31);
        }
      }
    for (const dx of [-49.2, -36.371, 36.371, 49.2]) {
      for (const z of [1308.152, 1343.697, 1354.316, 1384.21]) {
        const px = axis + dx;
        k.post(px, 0, z, 0.232, 0.258, iron, Fx.stone, 6);
        k.post(px, 0.256, z, 0.128, 1.109, 0x918789, Fx.stone, 6);
        k.post(px, 1.291, z, 0.391, 0.148, iron, Fx.stone, 6);
        k.post(px, 1.436, z, 0.292, 0.512, 0xffb547, Fx.lamp, 6);
        k.post(px, 1.947, z, 0.531, 0.317, night, Fx.paint, 6, 0.112);
        k.oval(px, 2.296, z, 0.219, 0.261, 0.219, wood);
        s.view.lamps.lamp(px, z, 10.5, 0xffa75b, 0.869);
      }
    }
    s.flush(482);
  }
  for (const dx of [-1, 1]) {
    const x = wharf.x + 16.61 * dx;
    vending(k, x, 0, 1342.361, Math.PI, true);
    vending(k, x + 1.355 * dx, 0, 1342.361, Math.PI);
    s.city.solid(x + 0.661 * dx, 1342.361, 2.694, 0.873, 2.065);
  }
  s.flush(145);
}
function pond(s: Scenery) {
  const k = s.kit,
    x = 213,
    z = 1349,
    rng = dice(651);
  const p = (a: number, j: number, y: number): V => [Math.cos(a) * (26 + j), y, Math.sin(a) * (18 + j)];
  k.local(x, 0, z, 0, () => {
    for (let i = 0; i < 72; i++) {
      const a = (TAU * i) / 72,
        b = (TAU * (i + 1)) / 72;
      k.quad(p(a, 0, 0.064), p(b, 0, 0.064), p(b, 6, 0.064), p(a, 6, 0.064), 0xbaa08e, Fx.tile);
      k.quad(p(a, 0, 0.441), p(a, 0, 0.017), p(b, 0, 0.017), p(b, 0, 0.441), 0x7b6670, Fx.stone);
      k.tri([0, 0.389, 0], p(b, 0, 0.389), p(a, 0, 0.389), 0x318e9a, Fx.glass);
      const [u, , v] = p(a, 0, 0);
      k.oval(
        u,
        0.357,
        v,
        2.871,
        0.916,
        1.014,
        pick(rng, [0x8b7c79, 0x999295, 0x6b7683]),
        Fx.stone,
        8,
        5,
        0,
        Math.atan2(26 * Math.sin(a), -18 * Math.cos(a)) - Math.PI * 0.5,
        0,
        0.613,
      );
      if (i % 6 === 1) {
        const [dx, , dz] = p(a, 2.172, 0);
        bench(k, dx, 0.061, dz, Math.atan2(-dx, -dz));
        s.city.solid(x + dx, z + dz, 1.71, 1.349, 1.218);
        s.view.lamps.lamp(x + u, z + v, 14.632, 0xff9856, 0.969);
        k.post(u, 0.566, v, 0.089, 2.77, iron);
        lantern(k, u, 3.286, v, 0xff7f27, 0.387);
      }
      if (i % 3 !== 1) continue;
      const [cx, , cz] = p(a, -2.971 - 3.711 * rng(), 0);
      for (let j = -2; j <= 2; j++) {
        const dx = cx + j * 0.583,
          dz = cz + rng();
        k.post(dx, 0.419 + j * 0.004, dz, 0.53, 0.027, 0x638c52, Fx.paint, 8);
        if (j === 1) {
          for (let petal = 0; petal < 6; petal++) {
            const angle = (TAU * petal) / 6;
            k.oval(
              dx + 0.086 * Math.cos(angle),
              0.562,
              dz + 0.086 * Math.sin(angle),
              0.128,
              0.297,
              0.131,
              0xff87a3,
              Fx.paint,
              6,
              4,
              0.438,
              Math.PI / 2 - angle,
            );
          }
          k.oval(dx, 0.632, dz, 0.179, 0.152, 0.177, gold, Fx.lamp, 6, 5);
        }
      }
    }
    k.oval(0, 0.341, 0, 12.721, 1.927, 8.724, 0x7f9a4d, Fx.grass, 20, 6);
    for (let i = 0; i < 4; i++) {
      const side = i % 2 ? 1 : -1;
      foliage(k, (2 + i * 0.53) * side, 0.597, i - 1.5, 9.7 - i * 0.661, 847221 + i * 8463, true);
    }
    for (const side of [-1, 1]) {
      k.post(side * 8, 0, 0, 0.424, 6.776, vermilion);
      k.box(side * 8, 4.892, 0, 1.438, 1.744, 1.342, 0xff7844, Fx.lamp);
      k.post(side * 8, 5.683, 0, 1.743, 1.231, night, Fx.roof, 4, 0.271);
    }
    stringLights(k, [-8, 6.877, 0], [8, 6.877, 0], 2.249, 15, 1);
  });
  s.view.lamps.lamp(x, z, 28.7, 0xffad9b, 1.139);
  for (let j = -9; j <= 9; j++) {
    const w = 2 * Math.sqrt(1 - (j / 9.12) ** 2) * 26.43;
    s.city.solid(x, z + j * 2, w, 2.143, 0.697);
  }
  s.flush(469);
}
