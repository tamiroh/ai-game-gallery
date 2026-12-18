import * as T from "three";
import { person } from "./citizens";
import { flyer, pot } from "./architecture";
import { palmRow } from "./breakers";
import { boot, jackets } from "./roller-skates";
import { raisedLetters } from "./raised-letters";
import { speaker } from "./venues";
import { Grounds } from "./grounds";
import { cream, iron, wood, type Scenery } from "./scenery";
import { Kit, Fx } from "./kit";

const { PI } = Math;
const plum = 0x302358,
  rose = 0xed416e,
  aqua = 0x82fffb,
  gold = 0xffba49,
  blue = 0x087e89,
  ink = 0x142844;
function kiosk(g: Grounds, dj = false) {
  const a = dj ? PI : 0;
  const color = dj ? plum : blue,
    edge = dj ? aqua : gold;
  g.solid(0, 0, 7.952, 3.269, 4.328);
  g.draw((k) =>
    k.local(0, 0, 0, a, () => {
      k.box(0, 0.088, 0, 8.114, 0.203, 3.311, ink, Fx.stone);
      k.box(0, 0.193, 0, 7.794, 0.113, 3.211, wood, Fx.deck);
      k.box(0, 1.757, -1.516, 7.891, 3.071, 0.216, color, Fx.panel);
      k.box(0, 0.636, 1.281, 7.867, 0.956, 0.649, color, Fx.panel);
      k.box(0, 1.129, 1.306, 8.09, 0.188, 0.919, cream, Fx.lacquer);
      k.box(0, 0.993, 1.641, 7.826, 0.066, 0.136, edge, Fx.lamp);
      k.box(0, 0.372, 1.638, 7.82, 0.117, 0.083, rose, Fx.lacquer);
      k.box(0, 3.11, 0.057, 8.337, 0.34, 3.854, color, Fx.panel);
      k.box(0, 3.262, 0.114, 8.431, 0.16, 3.971, cream);
      k.box(0, 3.585, 1.784, 8.548, 1.025, 0.481, color, Fx.lacquer);
      k.box(0, 4.121, 1.819, 8.492, 0.171, 0.476, rose, Fx.lacquer);
      for (const h of [3.097, 4.045]) k.box(0, h, 2.038, 8.379, 0.062, 0.048, edge, Fx.lamp);
      for (const d of [-1, 1]) {
        k.box(3.832 * d, 1.777, 0.011, 0.264, 3.138, 3.071, color, Fx.panel);
        k.box(3.916 * d, 1.746, 1.48, 0.277, 3.175, 0.194, rose, Fx.lacquer);
        k.box(3.929 * d, 2.132, 1.592, 0.109, 1.567, 0.049, edge, Fx.lamp);
        k.box(3.357 * d, 3.544, 2.028, 0.951, 0.229, 0.11, rose, Fx.lacquer);
        k.oval(3.672 * d, 3.553, 2.102, 0.311, 0.313, 0.124, edge, Fx.lamp, 10, 6);
      }
      raisedLetters(k, dj ? "RINK DJ" : "SKATES", 0, 3.591, 2.077, 0.537, cream, 1.182, Fx.lamp);
      k.box(0, 2.855, 0.219, 6.681, 0.119, 0.199, cream, Fx.lamp);
      k.local(0, 0, -1.648, PI, () => {
        k.box(0, 2.611, 0, 7.611, 0.836, 0.103, plum);
        raisedLetters(k, "SUNSET ROLL", 0, 2.647, 0.083, 0.381, edge, 1.087, Fx.lamp);
        k.box(2.871, 1.132, 0, 1.197, 2.144, 0.084, ink, Fx.panel);
        k.box(2.539, 1.048, 0.059, 0.073, 0.468, 0.112, gold, Fx.chrome);
      });
    }),
  );
  g.detail(
    0,
    0,
    80,
    (k) => {
      k.local(0, 0, -1.709, PI, () => {
        for (let j = 0; j < 6; j++) flyer(k, -2.813 + 0.773 * j, 1.428, 0.012, 0.647, 1.069, j + (dj ? 3 : 12));
      });
      for (const d of [-1, 1]) {
        pot(k, 3.443 * d, 1.199, 1.268, 0.731, 81 + d);
        k.local(3.996 * d, 0, 0, (d * PI) / 2, () => flyer(k, 0, 1.729, 0, 1.237, 1.758, dj ? 10 + d : 19 - d));
      }
      if (!dj) {
        k.local(-1.938, 0.241, 0.627, PI, () => person(k, 238576, "serve"));
        k.box(-2.739, 1.356, 1.328, 0.638, 0.242, 0.558, plum, Fx.lacquer);
        k.box(-2.739, 1.54, 1.403, 0.513, 0.216, 0.163, ink);
        k.front(-2.739, 1.556, 1.491, 0.416, 0.116, aqua, Fx.lamp);
        k.box(0.911, 1.245, 1.302, 2.967, 0.043, 0.714, plum);
        for (let j = 0; j < 7; j++) {
          k.oval(
            -0.641 + j * 0.417,
            1.381,
            1.297,
            0.377,
            0.298,
            0.379,
            jackets[j],
            Fx.lacquer,
            10,
            7,
            0,
            0,
            j * 0.072,
            0.699,
          );
          k.post(-0.641 + j * 0.417, 1.307, 1.297, 0.184, 0.046, ink, Fx.paint, 12);
        }
      } else {
        k.local(0, 0.242, 0.623, PI, () => person(k, 24413, "dj"));
        for (const d of [-1, 1]) {
          k.box(d * 2.877, 0.708, 1.232, 0.941, 0.969, 0.771, ink, Fx.panel);
          speaker(k, d * 2.822, 1.891, 1.239);
          k.box(d * 0.876, 1.266, 1.216, 0.786, 0.132, 0.677, ink, Fx.panel);
          k.post(d * 0.876, 1.331, 1.217, 0.287, 0.035, iron, Fx.chrome, 22);
          k.post(d * 0.876, 1.365, 1.217, 0.26, 0.021, 0x171323, Fx.rubber, 27);
          k.post(d * 0.876, 1.383, 1.217, 0.081, 0.023, rose, Fx.lacquer, 18);
          k.rod([d * 1.205, 1.366, 1.433], [d * 1.03, 1.436, 1.276], 0.021, cream, Fx.chrome);
          for (let j = 0; j < 5; j++) {
            k.box(d * 0.214, 1.313, 1 + j * 0.094, 0.274, 0.047, 0.069, j % 2 ? pinkLight : aqua, Fx.lamp);
            k.post(1.441 * d, 1.211, 0.974 + 0.106 * j, 0.048, 0.185, iron);
          }
        }
        k.box(0, 1.25, 1.143, 0.815, 0.126, 0.688, iron);
        k.box(0, 0.687, 1.639, 4.628, 0.539, 0.119, iron);
        k.front(0, 0.674, 1.701, 4.55, 0.461, ink, Fx.spectrum);
      }
    },
    a,
  );
  if (dj) {
    g.draw((k) =>
      k.local(0, 0, 0, PI, () => {
        k.front(0, 1.992, -1.382, 6.879, 1.779, ink, Fx.spectrum);
        for (const d of [-1, 1]) k.rod([0.788 * d, 3.22, 0.076], [0.788 * d, 5.524, 0.84], 0.096, iron, Fx.chrome);
        k.local(0, 5.524, 0.861, 0, () => {
          k.rod([0, 0, -0.062], [0, 0, 0.112], 1.521, ink, Fx.rubber, 50);
          for (const d of [-1, 1]) {
            k.rod([0, 0, 0.106 * d], [0, 0, 0.179 * d], 0.513, rose, Fx.lacquer, 32);
            k.rod([0, 0, 0.175 * d], [0, 0, 0.191 * d], 0.116, cream, Fx.lamp, 16);
            for (const radius of [0.691, 1.394]) k.ring(0, 0, d * 0.121, radius, 0.018, gold, Fx.lamp, 48);
            for (const radius of [0.812, 0.929, 1.046, 1.164, 1.282])
              k.ring(0, 0, d * 0.115, radius, 0.01, plum, Fx.chrome, 48);
          }
        });
      }),
    );
  } else rentalWall(g);
  g.lamp(0, dj ? -2 : 2, 10.72, edge, 0.782);
  g.finish(489);
}
const pinkLight = 0xff92a4;
function rentalWall(g: Grounds) {
  g.draw((k) => {
    k.box(0, 3.869, 0.483, 3.89, 1.193, 1.571, ink, Fx.panel);
    k.box(0, 4.36, 0.483, 4.042, 0.238, 1.797, blue, Fx.chrome);
    k.box(0, 4.42, 0.483, 4.094, 0.096, 1.828, gold, Fx.lamp);
  });
  const k = new Kit();
  boot(k, rose, gold);
  const sign = new T.Matrix4()
    .makeRotationY(PI * 0.537)
    .scale(new T.Vector3(10.68, 10.68, 10.68))
    .setPosition(g.x + 0.356, 4.478, g.z + 0.457);
  g.s.instances(k, [sign], 359);
  g.s.airspace.reserve(g.x, g.z, 7.918);
  g.detail(0, 0, 111, (k) => {
    for (let j = 0; j < 5; j++) k.box(0, 0.552 + j * 0.483, -1.044, 7.296, 0.066, 0.651, wood, Fx.woodgrain);
    for (let j = -3; j < 4; j++) k.box(j * 1.128, 1.543, -1.03, 0.056, 2.113, 0.622, plum);
    for (const d of [-1, 1]) {
      k.box(2.483 * d, 2.731, -0.812, 2.18, 0.081, 0.081, cream, Fx.lamp);
    }
  });
  for (let i = 0; i < 4; i++) {
    const locations = [];
    for (let j = 0; j < 4; j++)
      for (let m = 0; m < 6; m++) {
        if ((m + j * 3) % 4 !== i || (m === 4 && j === 1) || (m === 0 && j === 2)) continue;
        for (const d of [-1, 1]) {
          const x = g.x + (m - 2.5) * 1.128 + d * 0.169;
          locations.push(
            new T.Matrix4().makeRotationY(PI * 0.807 + 0.26 * d).setPosition(x, 0.585 + j * 0.483, g.z - 1.022),
          );
        }
      }
    boot(k, jackets[i], i % 2 ? aqua : gold);
    g.s.instances(k, locations, 63);
  }
}
export function skateCourt(s: Scenery) {
  kiosk(new Grounds(s, 781.691, 154.289));
  kiosk(new Grounds(s, 800.588, 200.036), true);
  const g = new Grounds(s, 0, 0);
  palmRow(g, [
    [776.048, 154.845, 7.388],
    [806.19, 155.516, 8.113],
    [805.183, 196.774, 8.618],
    [779.779, 193.678, 8.841],
    [804.616, 163.718, 7.041],
    [779.822, 164.938, 7.147],
  ]);
  for (const [x, z, a] of [
    [797.81, 155.182, 0],
    [801.114, 155.182, 0],
    [806.078, 168.044, -PI / 2],
    [806.078, 172.107, -PI / 2],
    [806.526, 182.591, -PI / 2],
    [806.526, 186.381, -PI / 2],
    [777.087, 170.446, PI / 2],
    [777.087, 173.914, PI / 2],
    [783.721, 195.921, PI],
    [780.237, 195.921, PI],
  ]) {
    g.seat(x, z, a);
    g.detail(x, z, 71, (k) => k.local(0.388, -0.249, 0, PI, () => person(k, Math.floor(x + z * 411), "seated")), a);
  }
  for (const [x, z, yaw] of [
    [781.054, 156.933, 0.267],
    [779.641, 157.341, -0.369],
    [804.314, 170.424, -0.97],
    [796.946, 197.359, 3.412],
    [798.124, 197.063, 3.016],
    [803.337, 197.339, 2.795],
    [782.337, 193.211, 1.017],
    [803.622, 184.799, -1.293],
    [783.928, 192.994, 0.134],
  ])
    g.guest(x, z, yaw);
  g.planter(799.521, 154.006, 6.697, 1.026, blue, true);
  g.planter(782.069, 197.151, 6.722, 1.079, plum, true);
  g.planter(807.122, 170.017, 1.084, 6.846, rose, true);
  g.planter(807.546, 184.899, 1.052, 6.161, blue, true);
  g.finish(331);
}
