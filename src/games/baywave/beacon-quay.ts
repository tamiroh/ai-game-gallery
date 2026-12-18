import { Grounds } from "./grounds";
import { Fx, type Kit, type V } from "./kit";
import { TAU } from "./map";
import { kiosk, pergola, strings, table } from "./quayside";
import { cream, type Scenery } from "./scenery";

const { sin, cos, PI } = Math;
const navy = 0x21455b,
  teal = 0x118885,
  gold = 0xe1aa4a,
  red = 0xe05238;

export function compass(k: Kit, x: number, z: number, size: number, y = 0.043) {
  k.local(x, y, z, 0, () => {
    const point = (i: number, r: number, h: number): V => [
      size * r * sin((i * TAU) / 64),
      h,
      size * r * cos((i * TAU) / 64),
    ];
    for (let j = 0; j < 64; j++) {
      k.quad(
        point(j, 1, 0),
        point(j + 1, 1, 0),
        point(j + 1, 0.93, 0),
        point(j, 0.93, 0),
        j % 2 ? gold : cream,
        Fx.marking,
      );
      k.tri(point(j, 0.93, 0), point(j + 1, 0.93, 0), [0, 0, 0], j % 2 ? 0x275973 : 0x295470, Fx.marking);
      k.tri(
        point(j - 0.23, 0.881, 0.006),
        point(j + 0.23, 0.881, 0.006),
        point(j, j % 4 ? 0.826 : 0.753, 0.006),
        gold,
        Fx.marking,
      );
      if (j % 4) continue;
      const d = j % 8 ? 0.52 : j % 16 ? 0.701 : 0.854;
      k.tri(point(j, d, 0.012), point(j + 2, 0.24, 0.012), [0, 0.012, 0], j === 32 ? red : cream, Fx.marking);
      k.tri(
        point(j - 2, 0.24, 0.012),
        point(j, d, 0.012),
        [0, 0.012, 0],
        j === 32 ? red : j % 8 ? 0x59b5b3 : gold,
        Fx.marking,
      );
    }
    k.post(0, 0.014, 0, size * 0.121, 0.008, gold, Fx.chrome, 16);
    k.post(0, 0.021, 0, size * 0.075, 0.008, cream, Fx.marking, 16);
  });
}

export function lifesaver(k: Kit, x: number, y: number, z: number, a: number) {
  k.local(x, y, z, a, () => {
    const p = (i: number): V => [0.394 * cos((i * TAU) / 20), 0.394 * sin((i * TAU) / 20), 0.123];
    k.box(0, -0.31, 0, 0.112, 1.52, 0.094, navy);
    for (let j = 0; j < 20; j++) k.rod(p(j), p(j + 1), 0.09, j % 5 < 2 ? cream : 0xfb4d23, Fx.paint, 7, 0.09, false);
    for (const d of [-1, 1]) k.rod([d * 0.244, 0.398, 0.117], [d * 0.081, 0.54, 0], 0.019, cream, Fx.paint, 5);
  });
}

export function spyglass(k: Kit) {
  k.post(0, 0, 0, 0.348, 0.112, navy, Fx.chrome, 12, 0.231);
  k.post(0, 0.107, 0, 0.139, 1.25, teal, Fx.panel, 10, 0.087);
  k.post(0, 1.016, 0, 0.114, 0.165, gold, Fx.chrome);
  k.oval(0, 1.29, 0, 0.45, 0.41, 0.489, navy, Fx.chrome);
  k.oval(0, 1.499, 0, 0.591, 0.442, 0.642, teal, Fx.white, 12, 6, 0, 0, 0, 0.483);
  for (const d of [-1, 1]) {
    k.rod([d * 0.142, 1.536, -0.431], [d * 0.142, 1.509, 0.327], 0.126, navy, Fx.chrome, 12, 0.097);
    k.rod([d * 0.142, 1.529, -0.363], [d * 0.142, 1.536, -0.44], 0.134, gold, Fx.chrome, 12);
    k.rod([d * 0.142, 1.536, -0.408], [d * 0.142, 1.536, -0.449], 0.106, 0x53bcb6, Fx.glass, 12);
    k.rod([d * 0.142, 1.509, 0.326], [d * 0.142, 1.509, 0.433], 0.074, navy, Fx.rubber, 9);
    k.rod([d * 0.261, 1.52, 0], [d * 0.408, 1.29, 0.122], 0.037, navy, Fx.chrome, 8);
  }
}
function signalMast(g: Grounds, x: number, z: number, side: number) {
  g.solid(x, z, 0.4, 0.4, 7.6);
  g.draw((k) =>
    k.local(x, 0, z, side > 0 ? PI : 0, () => {
      k.post(0, 0, 0, 0.218, 7.07, cream, Fx.paint, 8, 0.068);
      k.post(0, 0, 0, 0.272, 0.84, teal, Fx.paint, 9, 0.249);
      k.oval(0, 7.135, 0, 0.391, 0.421, 0.391, gold, Fx.chrome);
      k.box(0, 5.094, 0, 5.839, 0.129, 0.169, navy);
      for (const d of [-1, 1]) {
        k.rod([0, 6.977, 0], [2.824 * d, 5.127, 0], 0.037, navy, Fx.paint, 4);
        k.rod([2.824 * d, 5.104, 0], [0.086 * d, 1.084, 0], 0.023, navy, Fx.paint, 4);
        k.post(2.625 * d, 4.85, 0, 0.127, 0.226, 0xffc859, Fx.lamp);
        for (let i = 0; i < 2; i++) {
          const dx = d * (0.795 + 1.06 * i);
          const col = i ? gold : d === side ? red : teal;
          k.box(dx, 4.473, 0, 0.888, 1.093, 0.025, col);
          k.box(dx, 4.473, 0, i ? 0.871 : 0.189, i ? 0.283 : 1.092, 0.047, cream);
        }
      }
      const l: V = [0.04, 6.92, 0],
        m: V = [2.368, 6.576, 0],
        n: V = [0.04, 6.088, 0];
      k.tri(l, m, n, red, Fx.flag);
      k.tri(n, m, l, red, Fx.flag);
    }),
  );
}

export function beaconQuay(s: Scenery) {
  const g = new Grounds(s, 0, 0);
  g.draw((k) => {
    k.flat(64.25, 0.009, 330, 104.3, 20.76, 0xb47b55, Fx.deck);
    k.flat(70.8, 0.023, 330, 117.37, 5.931, 0xe5c39c, Fx.cobble);
    for (const d of [-1, 1]) {
      k.flat(70.5, 0.034, 330 + 3.19 * d, 116.69, 0.413, teal, Fx.marking);
      k.flat(70.5, 0.041, 330 + 3.09 * d, 116.69, 0.092, gold, Fx.marking);
      for (let i = 0; i < 34; i++) k.flat(13.5 + 3.453 * i, 0.045, 330 + 3.191 * d, 0.166, 0.218, cream, Fx.lamp);
      k.flat(64, 0.023, 330 + 9.841 * d, 103.68, 0.36, cream, Fx.marking);
    }
    k.flat(137, 0.014, 330, 40.82, 41.77, 0xc1a59a, Fx.cobble);
    k.flat(137, 0.031, 345.77, 40.92, 9.316, 0xa67550, Fx.deck);
    compass(k, 48, 330, 4.45, 0.053);
    compass(k, 124, 330, 4.08, 0.053);
    for (let i = 0; i < 4; i++) {
      const x = 15.5 + i * 24;
      if (i !== 2) strings(k, { x, z: 321.417 }, { x: x + 12, z: 321.417 }, 3.833, 0.511, teal, true);
      strings(k, { x: x + 12, z: 338.583 }, { x: x + 24, z: 338.583 }, 3.833, 0.555, red, true);
    }
  });
  s.city.promenade(7, 330, 135, 330, 3.44);
  s.city.promenade(120, 343.66, 154, 343.66, 3.9);
  for (const d of [-1, 1]) {
    signalMast(g, 17.72, 330 + 5.77 * d, d);
    signalMast(g, 111.35, 330 + 5.77 * d, d);
    for (const x of [20.944, 43.736, 74, 106.37]) g.planter(x, 330 + 5.933 * d, 3.901, 1.377, cream, true);
    for (const x of [27.5, 51.5, 75.5, 99.5]) g.lamp(x, 330 + 7 * d, 10.34, 0xffcd85, 0.553);
  }
  g.draw((k) => strings(k, { x: 17.72, z: 324.23 }, { x: 17.72, z: 335.77 }, 5.078, 0.422, red, true));
  pergola(g, 32, 323.913, 0, teal, 3);
  pergola(g, 97, 336.394, PI, cream, 3);
  kiosk(g, 62.67, 336.192, PI, 0, teal, "tideline");
  kiosk(g, 64.84, 323.785, 0, 2, red, 6);
  for (const x of [51.23, 55.631, 70.01, 94.341, 100.17]) table(g, x, 324.237, x < 70 ? teal : red);
  for (const x of [32, 36.76, 55, 80]) table(g, x, 335.775, x < 40 ? red : teal);
  for (const [x, z, a] of [
    [62.43, 333.799, PI],
    [61.59, 334.058, PI - 0.405],
    [65.257, 326.446, 0.102],
    [95.52, 321, 0.421],
    [135.82, 348.815, PI],
    [148.48, 347.883, PI - 0.657],
    [154.62, 314.28, -0.761],
  ])
    g.guest(x, z, a);
  for (const [x, z, a] of [
    [47, 321, 0.506],
    [120.153, 313.345, 0.19],
    [142.442, 349.043, PI],
    [156.417, 328, -PI / 2],
  ]) {
    g.detail(x, z, 88, spyglass, a);
    g.solid(x, z, 0.621, 0.632, 1.729);
  }
  for (const x of [122, 134, 150]) {
    g.seat(x, 346.694);
    g.planter(x, 345.633, 4.931, 1.149, navy, true);
    g.post(x + 3.14, 345.77, teal);
  }
  for (const x of [121, 128, 150, 154]) g.seat(x, 311.848, PI);
  for (const [x, z] of [
    [119, 338.369],
    [154, 337.67],
    [125, 317.44],
    [154, 318.41],
  ]) {
    g.tree(x, z, 6.2, 2);
    g.planter(x, z, 3.17, 2.977, cream, true);
  }
  for (const x of [23, 58, 103, 117]) {
    g.detail(x, 339.92, 76, (k) => lifesaver(k, 0, 1.086, 0, PI));
    g.detail(x, 320.15, 76, (k) => lifesaver(k, 0, 1.086, 0, 0));
  }
  g.sitter(149.711, 346.66);
  g.sitter(31.54, 322.91, 0, 0.596);
  g.finish(379);
}
