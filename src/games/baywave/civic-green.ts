import { Border } from "./flower-hills";
import { Grounds } from "./grounds";
import { Fx, type Kit } from "./kit";
import { walkway } from "./landscape";
import { civicHalls } from "./map";
import { kiosk, table } from "./quayside";
import type { Scenery } from "./scenery";

const fern = 0x337264,
  grass = 0x78b442,
  yellow = 0xffbb27,
  cream = 0xffedc2,
  red = 0xee4d5a,
  blue = 0x6376ed;
const sandstone = 0xe3b979,
  slate = 0x325266,
  gold = 0xe8ba73;
const { PI, sin } = Math;

export function turf(g: Grounds, x: number, z: number, w: number, d: number, tint = grass) {
  g.draw((k) => {
    k.flat(x, 0.009, z, w + 0.475, d + 0.475, 0xeac391, Fx.tile);
    k.flat(x, 0.014, z, w, d, tint, Fx.grass);
  });
}

function forecourt(s: Scenery, id: number) {
  const { x, z } = civicHalls[id],
    g = new Grounds(s, x, z);
  const border = new Border();
  for (const sign of [-1, 1]) {
    const v = sign === 1 ? (id ? 35 : 32) : id ? 28 : 30;
    for (const side of [-1, 1]) {
      const length = sign < 0 ? (id ? 6 : 11) : id ? 16 : 13;
      turf(g, side * 16.268, sign * (24.016 + length * 0.5), 16.93, length, sign > 0 ? grass : 0x699c42);
      g.post(6.477 * side, sign * (v - 1), slate, 0xffdea3, 5.489);
    }
  }
  const wide = id ? 113.1 : 81.2;
  const left = id ? 384 : 136;
  walkway(
    s,
    [
      [left, z],
      [left + wide, z],
    ],
    4.883,
    Fx.tile,
    sandstone,
    0.019,
  );
  walkway(
    s,
    [
      [x, -575.1],
      [x, -491.9],
    ],
    6.802,
    Fx.tile,
    sandstone,
    0.023,
  );
  s.flush(369);
  for (const side of [-1, 1]) {
    for (const sign of [-1, 1]) {
      const length = sign < 0 ? (id ? 6 : 11) : id ? 16 : 13;
      const b = z + sign * (24.016 + length * 0.5);
      g.tree(19.573 * side, b - z, id ? 7.423 : 9.833, id ? 4 : 0);
      g.tree(11.961 * side, b - z, id ? 6.846 : 7.211, id ? 4 : 2);
      border.bed(
        s,
        b + length * 0.45,
        length * 0.9,
        (t) => x + side * (8.663 + 0.411 * sin(PI * t)),
        1.224,
        id ? red : yellow,
      );
    }
    g.post(35.616 * side, -4.317, slate);
    g.post(35.616 * side, 4.317, slate);
    if (id) {
      g.tree(-41.66, side * 5.991, 7.842, 4);
      g.tree(-53.679, side * 5.991, 8.03, 4);
    }
  }
  border.finish(s);
  g.finish(411);
}

function bower(k: Kit) {
  for (const side of [-1, 1]) {
    for (const u of [-8, -4, 0, 4, 8]) {
      k.post(u, 0, side * 2.671, 0.184, 4.346, fern, Fx.panel, 8);
      k.post(u, 0.017, side * 2.671, 0.284, 0.52, slate, Fx.limestone, 8);
      k.post(u, 3.929, side * 2.671, 0.212, 0.381, gold, Fx.chrome, 8, 0.342);
    }
    k.box(0, 4.287, side * 2.671, 17.621, 0.316, 0.28, fern);
    k.box(0, 4.466, side * 2.671, 17.838, 0.137, 0.423, gold);
    k.box(0, 4.079, side * 2.671, 15.936, 0.114, 0.146, 0xffcd77, Fx.lamp);
  }
  for (let j = -11; j <= 11; j++) {
    k.box(j * 0.768, 4.717, 0, 0.206, 0.317, 6.768, fern);
  }
  for (const z of [-1.407, 1.407]) {
    for (const d of [-1, 1]) {
      k.box(d * 4.062, 4.904, z, 7.963, 0.131, 3.208, d < 0 ? 0xff7740 : cream, Fx.silk, 0.106 * d);
    }
  }
}

function gardenCafe(g: Grounds, d: number) {
  const x = d * 20.146,
    z = -d * 28.741;
  g.draw((k) => {
    k.flat(x, 0.023, z, 20.412, 16.822, 0xdbac7a, Fx.tile);
    k.flat(x, 0.031, z, 17.893, 13.536, 0xb8754e, Fx.deck);
    k.local(x, 0, z, 0, () => bower(k));
  });
  for (const u of [-8, -4, 0, 4, 8]) for (const side of [-1, 1]) g.solid(x + u, z + side * 2.671, 0.445, 0.447, 4.559);
  for (const u of [-5.61, -1.863, 1.863, 5.613]) {
    table(g, x + u, z, d < 0 ? fern : 0xd74539, 0, false);
    if (u * d > 0) g.sitter(x + u - 0.965, z, PI * 0.5, 0.522);
  }
  kiosk(
    g,
    x + 3.671 * d,
    z - d * 5.394,
    d === 1 ? 0 : PI,
    d === 1 ? 2 : 1,
    d === 1 ? 0x257853 : 0xd74539,
    d === 1 ? 14 : 11,
  );
  g.guest(x + 3.313 * d, z - d * 3.068, d === 1 ? 0.043 : PI + 0.017);
  g.lamp(x, z, 11.638, 0xffcf8e, 0.714);
}

function parterres(s: Scenery) {
  const g = new Grounds(s, 278, -536);
  const beds = new Border();
  turf(g, 0, 1.732, 82.447, 77.713);
  const paths = [
    [
      [234.805, -536],
      [321.226, -536],
    ],
    [
      [278, -575.39],
      [278, -491.431],
    ],
    [
      [237, -558],
      [255, -554],
      [278, -556.42],
      [300, -554],
      [315, -560],
      [324, -569],
    ],
    [
      [237, -513],
      [255, -518],
      [278, -514.561],
      [300, -518],
      [317, -511],
      [325, -501],
    ],
  ];
  paths.forEach((path, i) =>
    walkway(
      s,
      path,
      i < 2 ? 7.773 : 3.841,
      i < 2 ? Fx.cobble : Fx.tile,
      i < 2 ? 0xd5b293 : sandstone,
      [0.021, 0.026, 0.038, 0.043][i],
    ),
  );
  s.flush(482);
  for (const d of [-1, 1]) {
    gardenCafe(g, d);
    g.planter(7.373 * d, 31 * d, 2, 9.2, 0xcc9562, true);
    for (const side of [-1, 1]) {
      const angle = side === 1 ? PI : 0;
      const edge = side * 14.636;
      for (const u of [8.266, 11.441, 21.742, 24.924]) g.seat(d * u, edge, angle);
      g.sitter(d * 11.441, edge, angle);
      g.sitter(d * 21.546, edge, angle);
      for (const u of [4.865, 16.482, 28.337]) g.post(u * d, edge, slate);
      g.tree(34.721 * d, 8 * side, 8.534, 1);
      g.tree(36.134 * d, 16 * side, 7.703, 2);
      g.tree(6.412 * d, 36 * side, 8.512, 0);
      g.post(30.968 * d, 4.861 * side, fern, 0xffdc89, 5.699);
      if (side === d) {
        for (let j = 0; j < 4; j++) {
          const x = (11.92 + j * 6.202) * d;
          g.tree(x, side * (31.118 + 1.413 * sin(j * 4.41)), 8.326 + j * 0.593, j % 2 ? 2 : 4);
        }
        for (let j = 0; j < 3; j++) {
          const sign = j % 2 === 0 ? 1 : -1;
          beds.ribbon(
            s,
            22.456,
            (u, v) => [
              g.x + (10.732 + u * 22.456) * d,
              g.z + (24.846 + 1.231 * sin(u * PI * 2) + j * 1.56) * side + v * d,
            ],
            1.253,
            sign < 0 ? yellow : d > 0 ? red : blue,
          );
        }
      }
    }
  }
  for (const x of [-34, 34]) for (const z of [-34, 34]) g.tree(x, z, 9.381, 1);
  beds.finish(s);
  g.finish(473);
}

export function civicGreen(s: Scenery) {
  forecourt(s, 0);
  forecourt(s, 1);
  parterres(s);
}
