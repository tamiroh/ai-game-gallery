import { compass } from "./beacon-quay";
import { Grounds } from "./grounds";
import { Fx } from "./kit";
import { walkway } from "./landscape";
import { quayWalk } from "./quay-walk";
import { kiosk, pergola, table } from "./quayside";
import { raisedLetters } from "./raised-letters";
import { cream, iron, type Scenery } from "./scenery";
import { roadRunners } from "./runners";
import { runningSurface, southLoop } from "./south-loop";

const navy = 0x233952,
  green = 0x187474,
  sun = 0xefaa41,
  red = 0xd44e35;
const sandstone = 0xd8aa84;
const { PI } = Math;
function gantry(s: Scenery, x: number, z: number, angle: number) {
  const g = new Grounds(s, x, z);
  g.draw((k) =>
    k.local(0, 0, 0, angle, () => {
      for (const d of [-1, 1]) {
        const u = d * 2.933;
        k.box(u, 0.373, 0, 0.523, 0.744, 0.79, navy);
        k.box(u, 2.5, 0, 0.284, 4.897, 0.357, green, Fx.panel);
        k.box(u, 2.226, 0.184, 0.102, 2.923, 0.039, sun, Fx.lamp);
        k.box(u, 2.226, -0.184, 0.102, 2.923, 0.039, sun, Fx.lamp);
        k.rod([u, 3.344, 0], [d * 1.698, 4.342, 0], 0.09, iron, Fx.paint, 7);
        k.post(u, 5.282, 0, 0.061, 2.483, iron, Fx.chrome, 6);
        k.oval(u, 7.788, 0, 0.198, 0.243, 0.195, sun, Fx.chrome, 7, 5);
        k.front(u + 0.846, 7.097, 0, 1.692, 1.149, d > 0 ? sun : red, Fx.flag);
        k.box(0, 4.779 + d * 0.738, 0, 6.511, 0.139, 0.624, d > 0 ? red : green);
        k.box(0, 4.778, 0.327 * d, 6.32, 1.381, 0.141, navy);
        k.local(0, 4.792, d * 0.43, d > 0 ? 0 : PI, () => {
          raisedLetters(k, "SOUTH LOOP", 0, 0.241, 0, 0.449, cream, 1.038, Fx.lamp);
          raisedLetters(k, "1.25 KM", 0, -0.356, 0, 0.319, sun, 1.081, Fx.lamp);
          for (const a of [-1, 1]) {
            k.box(a * 2.224, -0.354, 0, 1.417, 0.072, 0.077, sun);
            k.box(a * 2.965, 0, 0, 0.087, 1.184, 0.081, red);
          }
        });
        g.solid(u * Math.cos(angle), -u * Math.sin(angle), 0.526, 0.596, 7.831);
      }
      k.box(0, 4.764, 0, 6.338, 1.486, 0.628, navy);
      k.box(0, 3.913, 0, 4.731, 0.128, 0.287, 0xffda93, Fx.lamp);
    }),
  );
  g.lamp(0, 0, 11.773, 0xffd483, 0.717);
  g.finish(421);
}

function coastalPaths(s: Scenery) {
  walkway(
    s,
    [
      [686.458, 1130.739],
      [691.73, 1130.738],
      [695.324, 1131.496],
      [698.53, 1133.911],
      [699.61, 1138.108],
    ],
    4.654,
    Fx.cobble,
    sandstone,
    0.064,
  );
  walkway(
    s,
    [
      [699.61, 1138.108],
      [699.561, 1194.473],
      [699.913, 1246.914],
      [699.573, 1280.059],
      [699.789, 1328.877],
      [699.762, 1372],
      [699.616, 1382.784],
      [697.522, 1389.611],
      [691.782, 1391.998],
      [675.292, 1392.167],
      [653, 1392.187],
      [620.175, 1392.269],
      [580.343, 1391.973],
      [535, 1391.965],
      [472, 1392.231],
      [408, 1391.977],
      [338, 1392.251],
      [292, 1392.104],
      [276.262, 1391.97],
    ],
    5.512,
    Fx.cobble,
    sandstone,
    0.082,
  );
  for (const [i, z] of [1280, 1372].entries()) {
    walkway(
      s,
      [
        [660.821, z],
        [680.768, z],
        [699.644, z],
      ],
      6.645,
      Fx.tile,
      0x659998,
      0.031,
    );
    const g = new Grounds(s, 676.477, z);
    g.draw((k) => {
      k.flat(0, 0.023, 0, 19.646, 20.211, 0xcc9163, Fx.cobble);
      for (const d of [-1, 1]) k.flat(0, 0.041, d * 3.484, 19.498, 0.264, cream, Fx.marking);
      compass(k, 0, 0, 3.039, 0.07);
    });
    for (const side of [-1, 1]) {
      for (const d of [-1, 1]) g.post(d * 8.993, side * 7.133, green, 0xffdb97);
      if (i === 0 || side === -1) {
        g.planter(0, side * 7.682, 4.974, 1.18, navy, true);
        for (const v of [-1, 1]) g.tree(5.342 * v, side * 7.057, 7.442, v === -1 ? 0 : 4);
        g.seat(0, side * 5.744, side > 0 ? PI : 0);
      }
    }
    g.finish(394);
  }
  for (const x of [292, 397, 472, 544, 653]) {
    walkway(
      s,
      [
        [x, 1378.114],
        [x, 1384.251],
        [x, 1392.122],
      ],
      x === 472 ? 7.162 : 4.776,
      Fx.tile,
      0x659998,
      0.029,
    );
  }
  s.flush(501, false);
  for (let i = 0; i < 2; i++) quayWalk(s, 706, 1200 + i * 130, 130, -PI / 2, 73 + i);
  for (let i = 0; i < 3; i++) quayWalk(s, 353.5 + i * 139.689, 1398, 139.689, PI, 81 + i);
}
function eastGarden(s: Scenery) {
  const g = new Grounds(s, 688.114, 0);
  for (const [i, z] of [1143, 1158, 1172, 1188, 1203, 1217, 1231, 1245, 1260, 1297, 1311, 1327, 1343, 1356].entries()) {
    const c = i % 2 ? green : navy;
    g.tree(0, z, 5.244 + 0.521 * (i % 3), i % 4 === 3 ? 4 : i % 3);
    const end = i === 8 || i === 13;
    if (end) continue;
    if (i % 3 === 0 && i !== 0) {
      g.planter(0, z + 7.244, 1.371, 5.353, c, true);
    } else {
      g.seat(0.126, z + 7.482, PI / 2);
      if (i % 4 === 1) g.sitter(0.126, z + 7.482, PI / 2);
      if (i !== 0) g.post(-0.076, z + 4.436, c);
    }
  }
  g.finish(473);
}
function southGarden(s: Scenery) {
  const g = new Grounds(s, 0, 1380.947);
  const gates = [292, 397, 472, 544, 653];
  for (const [i, x] of [
    305, 316, 337, 352, 367, 382, 406, 423, 436, 449, 462, 482, 497, 513, 532, 554, 569, 584, 598, 612, 627, 641, 665,
  ].entries()) {
    g.tree(x, 0, 6.839 + 0.644 * (i % 4), i % 5 === 2 ? 4 : i % 3);
    if (gates.some((v) => Math.abs(v - x - 7) < 6) || x === 665 || x === 316 || x === 497 || x === 584) continue;
    if (i % 4 === 1) g.planter(x + 6.024, 0, 5.472, 1.257, green, true);
    else g.seat(x + 6.296, 0);
    if (i % 4 === 2) g.sitter(x + 6.296, 0);
    if (i % 2 === 0 && x !== 305) g.post(x + 2.924, -0.372, navy);
  }
  g.finish(541);
  for (const x of [329.223, 505.186, 591.492]) {
    const g = new Grounds(s, x, 1380.731);
    pergola(g, 0, 0, 0, x > 540 ? red : green, 2);
    g.finish(379);
  }
  const b = new Grounds(s, 676.264, 1380.23);
  kiosk(b, 0, 0, PI, 211, green, 2);
  table(b, -5.421, -0.226, red);
  table(b, 5.687, -0.582, green, 0.13);
  b.guest(1.007, -2.272, 0.11 + PI);
  b.finish(418);
}
export function stadiumCoast(s: Scenery) {
  coastalPaths(s);
  runningSurface(s);
  gantry(s, southLoop.east, southLoop.start + 10.871, 0);
  gantry(s, southLoop.end + 10.327, southLoop.south, PI / 2);
  eastGarden(s);
  southGarden(s);
  return roadRunners(s);
}
