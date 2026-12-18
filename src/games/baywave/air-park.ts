import { Grounds } from "./grounds";
import { Fx } from "./kit";
import { islandAir, sunfin } from "./map";
import { lawn, walkway } from "./landscape";
import { kiosk, strings, table } from "./quayside";
import { raisedLetters } from "./raised-letters";
import { cream, type Scenery } from "./scenery";

const coral = 0xd54b32,
  sea = 0x196c70,
  navy = 0x1e3659,
  amber = 0xffac35,
  shell = 0xe3aa7a;
const { PI } = Math;
const x = islandAir.x,
  west = -31.685,
  east = -3.54,
  south = 1260.873;
function paths(s: Scenery) {
  lawn(s, -35.781, 1132.155, 0.744, 1184.337);
  lawn(s, -35.614, 1184.339, -1.379, 1206.032);
  lawn(s, -35.776, 1222.861, -0.974, 1229.054);
  lawn(s, -35.748, 1258.836, -0.981, 1271.363);
  const track = (p: number[][], w: number, h: number, c = shell, mat = Fx.cobble) => walkway(s, p, w, mat, c, h);
  track(
    [
      [west, 1132],
      [west, 1166.447],
      [west, 1214.423],
      [west, 1236],
      [west, south],
      [west, 1272],
    ],
    3.817,
    0.032,
    0xcc8c69,
  );
  track(
    [
      [2.473, 1132],
      [2.312, 1134.294],
      [1.438, 1141.36],
      [2.083, 1152.14],
      [1.949, 1166.447],
      [0.84, 1174.778],
      [east, 1184.527],
      [east, 1197],
      [east, 1214.423],
      [east, 1245],
      [east, south],
      [east, 1272],
    ],
    3.681,
    0.037,
    0xcf906a,
  );
  track(
    [
      [-36.631, 1138.889],
      [x, 1138.889],
      [1.931, 1138.889],
    ],
    4.516,
    0.049,
  );
  for (const d of [-1, 1]) {
    const u = x + 8.743 * d;
    track(
      [
        [u, 1132],
        [u, 1138.889],
        [u, 1152.14],
        [u, 1166.447],
      ],
      3.722,
      0.053,
      0x5995a6,
      Fx.tile,
    );
  }
  track(
    [
      [-36.662, 1166.447],
      [x, 1166.447],
      [7.432, 1166.447],
    ],
    5.284,
    0.041,
    0xeab676,
  );
  track(
    [
      [x, 1166.447],
      [x, 1184.527],
      [x, 1200.456],
      [x, 1214.423],
      [x, 1226.282],
      [x, 1234.814],
    ],
    5.218,
    0.048,
    0x669797,
    Fx.tile,
  );
  track(
    [
      [-36.646, 1199.823],
      [x, 1199.823],
      [east, 1199.823],
    ],
    3.961,
    0.055,
  );
  track(
    [
      [-36.628, 1214.423],
      [x, 1214.423],
      [east, 1214.423],
      [10.721, 1214.423],
    ],
    2.873,
    0.043,
    0x57989e,
    Fx.tile,
  );
  track(
    [
      [-36.641, 1226.282],
      [west, 1226.282],
      [x, 1226.282],
      [east, 1226.282],
      [10.91, 1226.282],
    ],
    4.257,
    0.052,
  );
  track(
    [
      [-36.657, south],
      [west, south],
      [x, south],
      [east, south],
      [12.8, south],
    ],
    4.367,
    0.051,
  );
  track(
    [
      [x, 1255.968],
      [x, south],
      [x, 1272.073],
    ],
    4.762,
    0.047,
    0x5a9da7,
    Fx.tile,
  );
  track(
    [
      [-9.856, 1226.282],
      [-9.728, 1230.771],
      [-8.241, 1235.672],
      [-9.139, 1240.514],
      [-12.987, 1245.766],
    ],
    3.342,
    0.029,
    0x5b938d,
    Fx.tile,
  );
  const k = s.kit;
  k.flat(x, 0.024, sunfin.z, 23.694, 27.681, 0x899aa8, Fx.tile);
  k.flat(x, 0.021, 1184.527, 22.763, 17.498, 0xc48e78, Fx.cobble);
  k.flat(x, 0.017, 1184.527, 13.137, 29.71, 0xdab781, Fx.tile);
  k.flat(x, 0.016, 1207.037, 13.137, 11.448, 0xbb9568, Fx.tile);
  for (const d of [-1, 1]) {
    k.flat(x + 5.07 * d, 0.027, 1184.527, 0.199, 17.495, amber, Fx.marking);
    k.flat(x, 0.028, 1184.527 + 6.898 * d, 21.228, 0.156, cream, Fx.marking);
  }
  s.flush(451);
}
function floatGarden(s: Scenery) {
  const g = new Grounds(s, x, sunfin.z);
  for (const d of [-1, 1]) {
    for (const v of [-1, 1]) {
      g.tree(12.923 * d, 9.661 * v, 6.593, d === v ? 4 : 0);
      g.tree(5.694 * d, 17.172 * v, 4.683, d === v ? 0 : 3);
      g.post(5.486 * d, v < 0 ? -10.183 : 11.353, navy);
      g.seat(11.676 * d, 5.196 * v, (-d * PI) / 2);
      if (d === v) g.sitter(11.676 * d, 5.196 * v, (-d * PI) / 2);
    }
    g.planter(12.217 * d, 0, 1.594, 6.973, sea, true);
    const u = 4.293 * d;
    g.guest(u, -10.834, d * 0.621 + PI, 0.057, "camera");
    g.guest(u * 0.681, 11.007, d * 0.29, 0.033, "admire");
    g.guest(11.016 * d, 1.287 * d, d * 1.577, 0.043);
    g.planter(4.07 * d, -17.757, 1.641, 1.827, coral, true);
    g.tree(d > 0 ? 22.364 : -17.994, -4.682, 6.833, 1);
  }
  g.finish(412);
}
function birdGarden(s: Scenery) {
  const g = new Grounds(s, x, 1184.527);
  for (const d of [-1, 1]) {
    const u = d * 5.071;
    for (const v of [-1, 1]) {
      g.planter(u, 8.116 * v, 4.07, 1.066, navy, true);
      g.seat(u, v * 6.797, v < 0 ? 0 : PI);
      if (v === d) g.sitter(u, v * 6.797, v === -1 ? 0 : PI);
      g.tree(10.338 * d, 10.876 * v, 5.808, d === v ? 6 : 4);
      g.post(8.776 * d, 6.747 * v, sea, 0xffd681, 5.735);
      g.guest(7.931 * d, 4.831 * v, Math.atan2(d * 8, 5 * v), 0.022, "camera");
      if (v === 1) g.tree(8.544 * d, 19.183, 6.175, d === v ? 0 : 3);
    }
    g.tree(13.138 * d, -13.954, 5.567, 6);
    g.post(4.376 * d, 11.413, navy);
    g.guest(d * 3.866, d * 10.529, d === 1 ? 0.408 : 3.473, 0.021, "admire");
  }
  g.draw((k) => {
    for (const d of [-1, 1]) {
      const a = 8.776 * d;
      g.post(a, -12.724, sea, 0xffd681, 5.735);
      strings(k, { x: a, z: -12.724 }, { x: a, z: -6.747 }, 5.623, 0.829, coral, true);
    }
  });
  g.finish(411);
}
function apron(s: Scenery) {
  const g = new Grounds(s, x, 1245);
  for (const d of [-1, 1]) {
    g.post(9.552 * d, -14.81, navy, 0xffbc71, 5.928);
    g.planter(7.576 * d, -22.053, 6.093, 1.392, sea, true);
    g.tree(d > 0 ? 16.113 : -12.136, -22.114, 4.118, 6);
    g.tree(8.603 * d, 12.125, 5.456, d === 1 ? 3 : 1);
    g.seat(5.267 * d, 12.441, PI);
    g.sitter(5.267 * d, 12.441, PI);
    g.post(2.481 * d, 12.384, navy);
    g.post(d * 9.816, 20.127, sea);
  }
  g.guest(3.415, -16.217, -1.127);
  g.guest(-9.092, -11.253, 3.992, 0.027, "camera");
  g.tree(-12.19, -15.124, 5.983, 0);
  g.post(-17.833, 2.01, navy);
  g.tree(-18.153, 7.381, 7.446, 1);
  g.tree(-18.384, -7.383, 6.177, 3);
  g.guest(7.932, 5.821, 1.062);
  g.guest(8.935, 5.572, 1.128, 0.036, "admire");
  g.finish(388);
}
function terrace(s: Scenery) {
  const g = new Grounds(s, x, 1267.327);
  kiosk(g, -8.872, 0.622, PI, 6, coral, 6);
  g.guest(-8.397, -1.638, PI);
  for (const d of [-1, 1]) {
    table(g, 6.898, 2.282 * d, d > 0 ? sea : coral);
    g.planter(9.772, d * 1.447, 1.167, 2.211, navy, true);
    g.tree(-12.472, d * 2.398, 4.671, d === 1 ? 3 : 6);
    g.tree(9.547, d * 3.622, 3.704, 4);
  }
  g.draw((k) => {
    k.box(0, 5.891, 0, 8.844, 0.227, 0.413, amber, Fx.chrome);
    k.box(0, 5.096, 0, 8.108, 1.494, 0.348, sea);
    for (const d of [-1, 1]) {
      k.post(d * 4.119, 0, 0, 0.219, 6.121, sea, Fx.panel, 10, 0.148);
      k.post(d * 4.119, 0.041, 0, 0.34, 0.534, navy, Fx.lacquer, 10);
      k.post(d * 4.119, 0.575, 0, 0.336, 0.122, amber, Fx.chrome, 10, 0.278);
      k.oval(d * 4.119, 6.234, 0, 0.52, 0.61, 0.518, coral, Fx.neon);
      k.local(0, 5.096, 0, d === 1 ? 0 : PI, () => {
        raisedLetters(k, d === 1 ? "AIR PARK" : "SOUTH BAY", 0, 0, 0.217, 0.822, cream, 1.033, Fx.lamp);
      });
    }
  });
  for (const d of [-1, 1]) g.solid(4.119 * d, 0, 0.512, 0.512, 6.116);
  g.lamp(0, 0, 12.47, 0xffce88, 0.569);
  g.finish(421);
}
export function airPark(s: Scenery) {
  paths(s);
  floatGarden(s);
  birdGarden(s);
  apron(s);
  terrace(s);
}
