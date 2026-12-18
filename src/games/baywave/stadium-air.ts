import { Grounds } from "./grounds";
import { Fx } from "./kit";
import { walkway } from "./landscape";
import { cone, tug } from "./apron";
import { stadiumDesk } from "./flight-pavilion";
import { cream, type Scenery } from "./scenery";
import { raisedLetters } from "./raised-letters";
import { stadiumAir } from "./map";

const sea = 0x297981,
  navy = 0x213b5c,
  orange = 0xf05029,
  gold = 0xffbb41;
function paths(s: Scenery) {
  const { x, z } = stadiumAir;
  const blue = 0x739bac,
    shell = 0xe8b576;
  const way = (points: number[][], w: number, h: number, c = blue) => walkway(s, points, w, Fx.tile, c, h);
  way(
    [
      [643.189, 1132],
      [643.189, 1172.472],
      [643.189, 1208.865],
      [643.189, 1228.111],
      [643.189, 1252],
    ],
    3.413,
    0.061,
  );
  way(
    [
      [577.67, 1208.865],
      [597.551, 1208.865],
      [630.387, 1208.865],
      [643.189, 1208.865],
    ],
    5.166,
    0.047,
    shell,
  );
  way(
    [
      [597.551, 1208.865],
      [597.551, 1228.111],
      [597.551, 1252],
    ],
    4.261,
    0.052,
  );
  way(
    [
      [597.551, 1228.111],
      [x, 1228.111],
      [617.144, 1228.111],
    ],
    3.646,
    0.022,
    sea,
  );
  way(
    [
      [610.727, 1228.111],
      [613.936, 1226.147],
      [615.862, 1220.463],
      [618.551, 1217.536],
      [624.739, 1215.821],
      [630.387, 1215.737],
      [643.189, 1215.737],
    ],
    3.08,
    0.033,
    shell,
  );
  way(
    [
      [630.387, 1208.865],
      [630.387, 1215.737],
      [630.387, 1223.863],
    ],
    3.222,
    0.039,
    sea,
  );
  const g = new Grounds(s, x, z);
  g.draw((k) => {
    k.flat(0, 0.019, 0, 19.168, 19.913, 0xa1a29d, Fx.cobble);
    for (const d of [-1, 1]) {
      k.flat(0, 0.027, d * 9.729, 19.167, 0.221, cream, Fx.marking);
      k.flat(d * 9.393, 0.028, 0, 0.226, 19.914, orange, Fx.marking);
    }
    for (let i = -3; i <= 3; i++) {
      k.flat(36.923, 0.067, i * 2.647, 1.058, 1.38, gold, Fx.marking);
    }
  });
  g.finish(417);
}
function baggage(g: Grounds) {
  g.draw((k) =>
    k.local(0, 0, 0, -Math.PI / 2, () => {
      k.flat(0, 0.031, 3.065, 5.777, 12.774, 0x5c6e7b, Fx.concrete);
      for (const d of [-1, 1]) {
        k.flat(d * 2.713, 0.041, 3.047, 0.177, 12.548, cream, Fx.marking);
        for (const a of [-1, 1]) k.flat(d * 2.147, 0.046, 3.047 + a * 6.084, 1.308, 0.184, cream, Fx.marking);
      }
      tug(k, 0, false);
    }),
  );
  g.detail(0, 0, 107, (k) => tug(k, 0, true), -Math.PI / 2);
  g.solid(-3.17, 0, 9.681, 1.837, 2.133);
  for (const d of [-1, 1]) {
    cone(g, 2.16, d * 1.293);
    g.solid(2.16, d * 1.293, 0.427, 0.412, 0.781);
  }
  g.guest(-2.25, 1.711, 0.136);
  g.lamp(1, 0, 11.131, 0xffb558, 0.577);
}
function gateway(g: Grounds) {
  g.draw((k) => {
    for (const d of [-1, 1]) {
      const x = 3.87 * d;
      k.post(x, 0, 0, 0.211, 5.561, sea, Fx.lacquer, 10, 0.154);
      k.post(x, 0.071, 0, 0.329, 0.616, navy, Fx.paint, 9);
      k.post(x, 0.682, 0, 0.312, 0.201, gold, Fx.chrome, 9, 0.238);
      k.oval(x, 5.721, 0, 0.472, 0.492, 0.476, orange, Fx.neon, 8, 5);
      k.box(0, 4.693 + d * 0.798, 0, 8.311, 0.122, 0.454, orange);
      k.local(0, 4.704, 0, d === 1 ? 0 : Math.PI, () => {
        k.front(0, 0, 0.19, 7.81, 1.537, navy);
        raisedLetters(k, d === 1 ? "BALLPARK" : "AIR TAXI", 0, 0, 0.256, 0.79, cream, 1.054, Fx.lamp);
        k.box(0, -0.836, 0.212, 6.853, 0.08, 0.096, gold, Fx.lamp);
      });
    }
  });
  for (const d of [-1, 1]) g.solid(3.87 * d, 0, 0.517, 0.53, 5.713);
  g.lamp(0, 0, 12.307, 0xffb657, 0.563);
}
export function stadiumFlights(s: Scenery) {
  const { x, z } = stadiumAir;
  paths(s);
  stadiumDesk(s, x, z);
  const g = new Grounds(s, 630.387, 1202.574);
  gateway(g);
  const freight = new Grounds(s, 611.243, 1202.317);
  baggage(freight);
  for (const d of [-1, 1]) {
    g.planter(6.153 * d, 0, 3.857, 1.127, 0xd37e49, true);
    g.seat(6.497 * d, 1.461);
    g.tree(6.613 * d, -2.837, 6.488, d > 0 ? 4 : 1);
    g.tree(6.113 * d, 9.37, 5.252, d > 0 ? 2 : 3);
    g.post(7.863 * d, 9.92, navy);
    g.guest(d * 2.635, 1.213, d > 0 ? 2.189 : 3.224);
    freight.tree(-9.096, d * 2.15, 5.476, 2);
    freight.seat(1.73 + 4.716 * d, 10.046);
  }
  g.planter(-22.142, 35.866, 8.967, 1.324, navy, true);
  g.seat(-23.718, 34.482, Math.PI);
  g.sitter(-23.718, 34.482, Math.PI);
  for (const z of [1149, 1171, 1191, 1212, 1231]) g.post(8.998, z - g.z, navy);
  g.guest(8.819, 20.33, 1.978, 0.023, "camera");
  g.guest(-18.351, 29.611, -1.392);
  g.finish(384);
  freight.finish(418);
}
