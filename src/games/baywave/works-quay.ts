import { Fx, type Kit } from "./kit";
import { boatCanteen, workingDock } from "./port-maintenance";
import { Grounds } from "./grounds";
import { walkway } from "./landscape";
import { shipLift } from "./map";
import { cream, type Scenery } from "./scenery";

const navy = 0x164961,
  gold = 0xffbd34,
  blue = 0x508089;
const near = -296.8,
  water = -331.71,
  north = 1000.678,
  south = 1387.613;
const chevron = (k: Kit, x: number, y: number, z: number, d: number) => {
  for (const n of [-1, 1])
    k.local(x + 0.359 * n, y + 0.001 * n, z, d * n * 0.564, () => {
      k.flat(0, 0, 0, 0.844, 0.219, cream);
    });
};
function crossDock(s: Scenery) {
  const lane = (z: number, x = water, end = -292.344, shade = 0x898592) => {
    walkway(
      s,
      [
        [x, z],
        [near, z],
        [end, z],
      ],
      3.819,
      Fx.concrete,
      shade,
      0.046,
    );
  };
  for (const z of [1034, 1072.671, 1095.531, 1118, 1160.121, 1196, 1244, 1287, 1332.616, 1356])
    lane(z, water, -292.41, z === 1095.531 ? 0x7d868d : 0x939399);
  lane(1051.313, water, -292.233, blue);
  lane(north, -338.772, -284, 0xc59672);
  walkway(
    s,
    [
      [shipLift.x, north],
      [shipLift.x, 1034],
      [shipLift.x, 1051.313],
      [shipLift.x, 1072.671],
      [shipLift.x, 1095.531],
    ],
    4.272,
    Fx.cobble,
    0xb48265,
    0.061,
  );
  for (const [x, w, c] of [
    [water, 4.891, blue],
    [near, 3.883, 0x93796e],
  ]) {
    const g = new Grounds(s, x, north);
    walkway(
      s,
      [
        [x, north],
        [x, 1051.313],
        [x, 1118],
        [x, 1196],
        [x, 1287],
        [x, 1356],
        [x, south],
      ],
      w,
      Fx.concrete,
      c,
      0.037,
    );
    const d = south - north;
    g.draw((k) => {
      for (const n of [-1, 1]) {
        k.flat(n * (w * 0.5 - 0.191), 0.042, d * 0.5, 0.153, d, gold);
        for (let i = 0; i < 19; i++) {
          const z = 8.422 + i * 20.535;
          chevron(k, n * 0.84, 0.044, z, n);
          chevron(k, n * 0.84, 0.044, z + 0.54, n);
        }
      }
    });
    g.finish(466);
  }
}
function yardFloor(g: Grounds) {
  g.draw((k) => {
    for (const d of [-1, 1]) {
      k.flat(d * 8.713, 0.021, -1.473, 3.871, 32.409, 0x565c65, Fx.concrete);
      k.flat(d * 8.713, 0.026, -1.473, 0.124, 32.389, 0xe5d8bb);
      for (const n of [-1, 1]) k.flat(d * 8.713 + n * 1.823, 0.026, -1.473, 0.155, 32.404, gold);
      for (const y of [-16.159, 13.544]) {
        k.flat(d * 8.713, 0.029, y, 3.951, 2.829, gold);
        for (let i = -2; i <= 2; i++)
          k.local(d * 8.713 + i * 0.621, 0, y, 0.297, () => k.flat(0, 0.032, 0, 0.347, 2.813, navy));
      }
      for (let i = -1; i <= 1; i++) {
        k.flat(d * 4.967, 0.018, 10.245 * i, 3.394, 9.633, 0x888585, Fx.concrete);
        k.flat(d * 4.967, 0.024, 10.245 * i - 4.811, 3.386, 0.127, cream);
      }
      for (const z of [-7.426, 7.376]) {
        k.flat(d * 11.834, 0.023, z, 0.618, 8.431, navy, Fx.drain);
        k.flat(d * 2.989, 0.029, z, 0.138, 8.391, gold);
      }
      for (const n of [-1, 1]) {
        const x = d * 11.52,
          z = n * 13.661;
        k.box(x, 0.184, z, 0.557, 0.31, 0.557, navy);
        k.post(x, 0.288, z, 0.182, 0.986, gold, Fx.lacquer, 9, 0.131);
        k.post(x, 1.182, z, 0.137, 0.124, cream, Fx.lamp);
        g.solid(x, z, 0.553, 0.553, 1.357);
      }
    }
  });
}
export function worksQuay(s: Scenery) {
  const g = new Grounds(s, shipLift.x, shipLift.z);
  crossDock(s);
  yardFloor(g);
  g.finish(482);
  boatCanteen(s);
  workingDock(s);
}
