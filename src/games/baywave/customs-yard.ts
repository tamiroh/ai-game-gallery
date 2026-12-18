import { cone } from "./apron";
import { truck } from "./container-truck";
import { person } from "./citizens";
import { Grounds } from "./grounds";
import { groundCrew } from "./ground-crew";
import { Fx, type Kit } from "./kit";
import { portHalls } from "./map";
import { raisedLetters } from "./raised-letters";
import { cream, iron, type Scenery, vending } from "./scenery";
import { cableSpool, dockLight, stackPallets } from "./yard-tools";

const { PI } = Math;
const blue = 0x1d5574,
  gold = 0xffb432,
  red = 0xd64126,
  white = 0xe1dccb,
  steel = 0x83959a;
function weighingOffice(k: Kit) {
  k.box(0, 0.579, 0, 4.828, 1.114, 3.614, blue, Fx.panel);
  k.box(0, 1.087, 0, 4.951, 0.142, 3.745, gold);
  k.box(0, 2.934, 0, 5.132, 0.37, 3.981, blue, Fx.lacquer);
  k.box(0, 2.746, 0.211, 5.203, 0.097, 4.711, cream);
  k.box(0, 2.68, 1.931, 3.432, 0.101, 0.219, 0xffde81, Fx.lamp);
  k.box(0, 2.026, -1.668, 4.771, 1.866, 0.184, 0xa6b0ab, Fx.siding);
  k.box(0, 1.137, 1.892, 3.716, 0.074, 0.583, 0xaf7757, Fx.woodgrain);
  k.box(0, 3.616, 1.636, 3.97, 1.309, 0.354, iron, Fx.panel);
  k.front(0, 3.614, 1.82, 3.683, 1.079, 0x123444);
  raisedLetters(k, "25.12 T", 0, 3.583, 1.858, 0.634, 0x7dffb5, 0.798, Fx.neon);
  for (const d of [-1, 1]) {
    k.box(d * 2.281, 1.991, 0.038, 0.237, 1.812, 3.351, white, Fx.panel);
    k.box(d * 2.395, 1.975, 0.114, 0.052, 1.26, 2.134, iron);
    k.box(d * 2.421, 1.964, 0.127, 0.043, 1.147, 1.967, 0x31628a, Fx.glass);
    k.box(d * 2.476, 1.938, 0.11, 0.152, 1.311, 0.084, blue);
    k.box(d * 2.124, 1.923, 1.671, 0.632, 1.717, 0.207, white);
    k.box(d * 1.767, 1.942, 1.747, 0.101, 1.651, 0.252, blue);
    k.box(d * 1.441, 1.984, -1.552, 1.298, 0.932, 0.068, 0xb68348, Fx.wicker);
    for (let j = 0; j < 3; j++)
      k.box(d * 1.411 + 0.349 * (j - 1), 2.038, -1.481, 0.297, 0.488, 0.016, j === 1 ? 0xffed95 : white);
    k.box(d * 1.374, 1.197, 1.88, 0.461, 0.034, 0.351, white);
  }
  k.box(0.729, 1.326, 1.746, 0.111, 0.396, 0.103, iron);
  k.box(0.717, 1.639, 1.791, 0.859, 0.522, 0.115, iron, Fx.panel);
  k.box(0.711, 1.641, 1.857, 0.666, 0.077, 0.029, steel);
  k.post(-1.076, 1.182, 1.839, 0.1, 0.247, red, Fx.lacquer, 9);
  k.post(-1.076, 1.42, 1.839, 0.116, 0.049, cream, Fx.white, 9);
  k.local(-0.441, 0.147, 1.21, PI, () => person(k, 852, "serve", false, "crew"));
}
function scale(g: Grounds, x: number, z: number) {
  truck(g, x, z, 0, 0, 0.099);
  g.draw((k) => {
    k.box(x, 0.047, z, 4.812, 0.096, 18.97, iron, Fx.concrete);
    k.flat(x, 0.099, z, 4.311, 18.112, steel, Fx.panel);
    for (const d of [-1, 1]) {
      k.flat(x + d * 1.769, 0.11, z, 0.163, 17.988, gold);
      for (let i = -6; i <= 6; i++) k.flat(x + d * 2.259, 0.108, z + i * 1.364, 0.216, 0.739, gold);
      k.flat(x, 0.106, z + d * 9.259, 4.301, 0.296, 0x272937, Fx.drain);
      for (const v of [-8.649, 2.141, 8.649]) {
        const u = x + 2.764 * d;
        k.post(u, 0, z + v, 0.164, 1.014, iron, Fx.panel, 8);
        for (const y of [0.273, 0.678]) k.post(u, y, z + v, 0.172, 0.173, gold, Fx.lamp, 8);
        g.solid(u, z + v, 0.339, 0.339, 1.042);
      }
    }
  });
  const ox = x + 6.354,
    oz = z + 4.519;
  g.draw((k) => k.local(ox, 0.027, oz, -PI / 2, () => weighingOffice(k)));
  g.solid(ox, oz, 3.694, 4.898, 3.086);
  g.lamp(ox - 2.1, oz, 7.64, 0xffdd81, 0.698);
  const tx = x + 3.628,
    tz = z + 8.713;
  g.solid(tx, tz, 0.324, 0.349, 3.621);
  g.detail(tx, tz, 187, (k) => {
    k.post(0, 0, 0, 0.131, 2.796, iron, Fx.chrome);
    k.box(0, 2.939, 0, 0.582, 1.071, 0.348, blue);
    for (const d of [-1, 1])
      k.local(0, 0, 0, d === 1 ? 0 : PI, () => {
        for (const i of [1, -1]) {
          const h = 2.943 + i * 0.203;
          k.rod([0, h, 0.142], [0, h, 0.219], 0.184, iron, Fx.rubber, 10);
          k.rod([0, h, 0.21], [0, h, 0.271], 0.143, i > 0 ? 0xff2923 : 0x223936, i > 0 ? Fx.neon : Fx.paint, 10);
          k.box(0, h + 0.184, 0.293, 0.461, 0.056, 0.249, blue);
        }
      });
  });
  groundCrew(g, x - 4.583, z + 7.467, -1.973);
  for (const u of [-5.5, -4.071, -2.521]) cone(g, x + u, z + 9.568);
}
function bay(g: Grounds, x: number, z: number, a: number, id: number) {
  g.draw((k) =>
    k.local(x, 0, z, a, () => {
      k.flat(0, 0.022, 0, 4.148, 18.481, 0x656573, Fx.concrete);
      for (const d of [-1, 1]) {
        k.flat(d * 2.102, 0.03, 0, 0.142, 18.541, cream);
        k.flat(0, 0.03, d * 9.257, 4.308, 0.127, cream);
        k.flat(d * 1.887, 0.032, 8.311, 0.282, 1.766, gold);
        for (const t of [-1, 1]) k.flat(d * 1.794, 0.035, 7.591 * t, 0.179, 1.301, iron, Fx.drain);
      }
    }),
  );
  if (id >= 0) truck(g, x, z, a, id, 0.024);
}
function loading(g: Grounds) {
  const x = 34.167,
    z = 19.393;
  bay(g, x, z, PI, 2);
  for (const n of [-1, 1]) {
    const u = x + 4.463 * n;
    for (const j of [-1, 1]) {
      const v = z + 7.323 * j;
      g.solid(u, v, 0.656, 0.665, 6.792);
      g.draw((k) => {
        k.box(u, 3.21, v, 0.412, 6.417, 0.396, blue, Fx.panel);
        k.box(u, 0.783, v, 0.629, 1.533, 0.64, gold);
        for (let i = 0; i < 3; i++) k.box(u, 0.418 + i * 0.413, v, 0.649, 0.186, 0.66, iron);
        k.rod([u, 4.396, v], [u - 1.946 * n, 6.229, v], 0.136, white, Fx.panel, 6);
        k.rod([u, 4.396, v], [u, 6.229, v - 1.842 * j], 0.136, white, Fx.panel, 6);
      });
    }
    g.lamp(x + 2.573 * n, z, 10.353, 0xffe08a, 0.657);
  }
  g.draw((k) =>
    k.local(x, 6.459, z, 0, () => {
      k.box(0, 0.164, 0, 10.914, 0.485, 17.481, blue, Fx.panel);
      for (const d of [-1, 1]) {
        k.box(5.407 * d, 0, 0, 0.183, 0.776, 17.51, gold);
        k.box(0, -0.133, d * 7.327, 9.961, 0.318, 0.284, white);
        k.box(2.335 * d, -0.093, 0, 0.221, 0.088, 7.268, 0xffeac9, Fx.lamp);
        k.local(0, 0, 8.771 * d, d === 1 ? 0 : PI, () => {
          k.box(0, -0.12, 0, 6.874, 1.827, 0.267, blue, Fx.panel);
          k.box(0, 0.723, 0.082, 6.898, 0.117, 0.173, gold);
          k.box(0, -0.981, 0.082, 6.898, 0.117, 0.173, gold);
          raisedLetters(k, "BAY 2", 0, -0.103, 0.183, 0.952, cream, 1.023, Fx.lamp);
        });
      }
    }),
  );
  groundCrew(g, x - 2.942, z - 6.79, -1.308);
  groundCrew(g, x + 2.937, z - 7.153, 1.791);
  for (let i = 0; i < 3; i++) stackPallets(g, x - 7.985, z + 3.233 + i * 1.497, 2 + i);
  cableSpool(g, 42.688, 23.691, 1.433, 3);
  cableSpool(g, 42.458, 20.933, 0.941, 2);
}
export function customsYard(s: Scenery) {
  const site = portHalls[0];
  const g = new Grounds(s, site.x, site.z);
  scale(g, 35.371, -16.214);
  dockLight(g, 25.037, -8.926, 1);
  dockLight(g, 43.392, -30.662, -1);
  for (let j = 0; j < 3; j++) stackPallets(g, 25.52, -19.111 + j * 1.611, j + 1);
  s.flush(438);
  loading(g);
  s.flush(453);
  bay(g, -15.627, -33.991, PI / 2, 1);
  bay(g, 15.361, 34.657, -PI / 2, 3);
  bay(g, -15.627, 34.657, PI / 2, -1);
  groundCrew(g, 10.576, 31.862, PI);
  for (const d of [-1, 1]) {
    dockLight(g, -25.41, d * 34.421, 1);
    for (let i = 0; i < 3; i++) {
      cone(g, (-8.32 - i * 1.138) * d, 30.438 * d);
      stackPallets(g, (-8.059 - i * 2.015) * d, 38.824 * d, i + 2);
    }
  }
  s.flush(403);
  g.draw((k) => k.local(15.62, 0, -32.856, PI, () => vending(k, 0, 0.044, 0, 0, true)));
  g.solid(15.62, -32.856, 1.312, 0.873, 2.04);
  g.seat(19.192, -32.805, PI);
  g.sitter(18.698, -33.011, PI);
  g.tree(21.789, -33.322, 6.81, 1);
  g.tree(9.441, -33.478, 7.721, 2);
  g.planter(15.915, -31.186, 8.512, 1.585, 0xa69c86, true);
  g.guest(15.761, -34.163, PI);
  for (const [j, z] of [-48.332, 54.835, 105.382, 166.516].entries()) {
    dockLight(g, -62.674, z, 1);
    dockLight(g, -33.383, z, -1);
    if (j === 0) {
      cableSpool(g, -42.901, z, 1.349, 1);
      cableSpool(g, -39.674, z, 1.492, 4);
    }
  }
  s.flush(451);
  for (const z of [-22.45, 26.623, 86.692, 128.423]) {
    const p = z > 50 ? z + 5.022 : z;
    for (let i = 0; i < 3; i++) stackPallets(g, -32.961, p + i * 1.34, Math.floor(Math.abs(z)) + i);
    dockLight(g, -26.357, p - 1.968, -1);
  }
  g.finish(375);
}
