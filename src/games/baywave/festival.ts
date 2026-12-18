import { tanabata } from "./tanabata";
import type { Progress } from "./districts";
import { goldfish } from "./goldfish";
import { festivalStalls } from "./yatai";
import { foodRows } from "./summer-menu";
import { Fx, Kit, type V } from "./kit";
import { bandstand, dice, TAU, wharf, type Point } from "./map";
import { riverLights } from "./river-lights";
import { lotusGarden } from "./lotus-garden";
import { cherryPark, teaShelter } from "./cherry-park";
import { festivalWays } from "./festival-ways";
import { yagura } from "./yagura";
import { bonDance } from "./dance";
import { hanabiPier } from "./hanabi-pier";
import { bench, cream, foliage, iron, lantern, shrub, vending, wood, type Scenery } from "./scenery";
import { skyshow } from "./skyshow";

const vermilion = 0xcd3225,
  sail = 0xffffdb,
  gold = 0xffa332,
  night = 0x272945;
const paper = [0xff4a18, 0xffbb4c, 0xff4826, 0xffbe6d, 0xff6e93, 0xffcf72];

export async function summerFestival(s: Scenery, progress: Progress) {
  hanabiPier(s);
  await progress();
  foodStreet(s);
  await progress();
  tanabata(s);
  garden(s);
  festivalWays(s);
  await progress();
  cherryPark(s);
  await progress();
  const pond = lotusGarden(s);
  stage(s);
  yagura(s);
  await progress();
  const dancers = bonDance(s);
  const floating = riverLights(s);
  const fish = goldfish(s);
  const fireworks = skyshow(s);
  return (time: number, p: Point) => {
    dancers(time, p);
    floating(time);
    fish(time);
    pond(time);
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
    k.post(x, y - r * 2.636, z, r, r * 2.36, c, Fx.ricePaper, 8);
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
  }
  s.flush(405);
  festivalStalls(s);
  const wires = foodRows.map((z) => z + (z < 1330 ? 2.276 : -2.276));
  for (const [i, z] of wires.entries()) {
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
    for (let i = 0; i < 12; i++) {
      const a = ((i + 0.5) * TAU) / 12;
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
  teaShelter(s, x, z, a);
}
function garden(s: Scenery) {
  const k = s.kit,
    r = dice(91381);
  for (const [x, w, axis] of [
    [39.5, 140, 59],
    [212.5, 143, 213],
  ]) {
    k.flat(x, 0.003, 1343, w, 109.749, 0x65854e, Fx.grass);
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
        const cherry = i % 3 === 0 || z === 1294;
        foliage(k, px, 0.008, pz, size, Math.floor(r() * 98761), cherry);
        s.city.canopies.push({ x: px, z: pz, radius: size * 0.267, hue: cherry ? 4 : 2 });
        s.city.solid(px, pz, size * 0.074, size * 0.074, size * 0.793);
        for (let j = 0; j < 2; j++) {
          const v = r() + 0.581;
          shrub(k, px + 1.39 * Math.sin(j * 3.48), 0, pz + 1.36 * Math.cos(j * 3.48), v * 2, v * 0.781, v * 1.31);
        }
      }
    for (const dx of [-49.2, -36.371, 36.371, 49.2]) {
      for (const z of [1308.152, 1343.697, 1354.316, 1384.21]) {
        const px = axis + dx + (axis === 59 && Math.abs(dx) === 36.371 && z === 1354.316 ? 4.117 : 0);
        k.post(px, 0, z, 0.232, 0.258, iron, Fx.stone, 6);
        k.post(px, 0.256, z, 0.128, 1.109, 0x918789, Fx.stone, 6);
        k.post(px, 1.291, z, 0.391, 0.148, iron, Fx.stone, 6);
        k.post(px, 1.436, z, 0.292, 0.512, 0xffb547, Fx.lamp, 6);
        k.post(px, 1.947, z, 0.531, 0.317, night, Fx.paint, 6, 0.112);
        k.oval(px, 2.296, z, 0.219, 0.261, 0.219, wood);
        s.city.solid(px, z, 0.621, 0.621, 2.413);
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
