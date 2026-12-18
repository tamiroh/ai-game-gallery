import { Grounds } from "./grounds";
import { Fx, type Kit } from "./kit";
import { TAU, dice } from "./map";
import { picnic } from "./clover-park";
import { cream, type Scenery } from "./scenery";

const { PI, sin, cos } = Math;
const gold = 0xfba738,
  red = 0xbc2925,
  pine = 0x12555a,
  ink = 0x252240;
export function teaShelter(s: Scenery, x: number, z: number, a: number) {
  const g = new Grounds(s, x, z);
  const d = z > 1350 ? -1 : 1;
  const trim = x === 33 || x === 239 ? pine : red;
  g.draw((k) =>
    k.local(0, 0, 0, a, () => {
      k.flat(0, 0.016, 0, 9.249, 5.871, 0xa59387, Fx.stone);
      k.flat(0, 0.022, 0, 8.71, 4.962, 0xae7747, Fx.deck);
      k.flat(0, 0.027, 1.433, 5.816, 1.819, trim, Fx.washi);
      for (const sign of [-1, 1]) {
        k.flat(0, 0.033, 1.44 + sign * 0.813, 5.767, 0.075, gold, Fx.marking);
        k.box(0, 3.327, sign * 1.546, 8.064, 0.203, 0.324, trim, Fx.lacquer);
        k.box(0, 3.579, sign * 2.337, 8.942, 0.218, 0.149, trim, Fx.woodgrain);
        k.box(0, 3.693, sign * 2.34, 8.96, 0.053, 0.152, gold, Fx.chrome);
        k.box(sign * 3.431, 3.21, 0, 0.214, 0.176, 4.437, ink, Fx.woodgrain);
        for (const q of [-1, 1]) {
          const px = 3.436 * sign,
            pz = 1.523 * q;
          k.rod([px, 2.216, pz], [px - 1.347 * sign, 3.418, pz], 0.095, trim, Fx.woodgrain, 6);
          k.rod([px, 2.316, pz], [px, 3.33, pz - 1.104 * q], 0.083, trim, Fx.woodgrain, 6);
          k.post(px, 0.546, pz, 0.172, 0.124, gold, Fx.chrome, 7);
          k.post(px, 2.247, pz, 0.186, 0.193, ink, Fx.lacquer, 7);
        }
        k.post(sign * 4.121, 4.251, 0, 0.142, 0.211, trim, Fx.lacquer, 8, 0.092);
        k.oval(sign * 4.121, 4.502, 0, 0.181, 0.186, 0.187, gold, Fx.chrome, 7, 4);
      }
    }),
  );
  g.detail(
    0,
    0,
    96,
    (k) => {
      for (let i = -8; i <= 8; i++) {
        const x = i * 0.494;
        for (const d of [-1, 1]) k.box(x, 3.93, d * 1.214, 0.122, 0.084, 2.396, 0x53455b, Fx.roof, d * 0.273);
      }
      for (let i = -2; i <= 2; i++) {
        const x = i * 0.853;
        k.box(x, 2.857, 1.697, 0.811, 0.726, 0.047, i % 2 ? cream : trim, Fx.washi);
        const c = i % 2 ? red : gold;
        k.rod([x, 2.877, 1.66], [x, 2.877, 1.739], 0.239, c, Fx.washi, 8);
        k.rod([x, 2.877, 1.656], [x, 2.877, 1.747], 0.158, i % 2 ? cream : trim, Fx.washi, 8);
        k.box(x, 2.877, 1.697, 0.134, 0.134, 0.117, c, Fx.washi, 0, 0, PI / 4);
      }
    },
    a,
  );
  const off = (x % 3 === 0 ? -1 : 1) * d;
  g.sitter(1.726 * off, 0, a, 0.554);
  if ((x === 85 || x === 187) === z > 1350) g.sitter(-off, 0, a, 0.554);
}
function petalBed(k: Kit, off: number, c: number) {
  for (let i = 0; i < 12; i++) {
    const angle = i * 2.39796 + off,
      r = 1.271 + sin(i * 1.632) * 0.421;
    const x = r * cos(angle),
      z = r * sin(angle);
    k.oval(x, 0.192, z, 0.678, 0.471, 0.668, 0x608943, Fx.leaf, 6, 4);
    for (let j = 0; j < 3; j++) {
      k.oval(
        x + sin(j * 2.094) * 0.168,
        0.391 + 0.052 * sin(angle + j * 3.113),
        z + cos(j * 2.094) * 0.161,
        0.211,
        0.169,
        0.211,
        j ? c : cream,
        Fx.paint,
        5,
        3,
      );
    }
  }
}
export function cherryPark(s: Scenery) {
  const g = new Grounds(s, 0, 0);
  const r = dice(30247);
  for (const [x, z] of [
    [-24.557, 1320.977],
    [-2.315, 1356.41],
    [1.41, 1395.113],
    [19.114, 1321.681],
    [48.778, 1382.783],
    [90.171, 1320.124],
    [70.821, 1382.469],
    [91.612, 1394.377],
    [147.43, 1359.121],
    [170.324, 1331.58],
    [201.314, 1381.762],
    [235.976, 1310.741],
    [257.988, 1337.523],
    [245.711, 1363.437],
    [276.109, 1372.722],
  ]) {
    const seed = r() * TAU;
    const c = r() > 0.5 ? 0xfc6891 : 0xffac3a;
    g.detail(x, z, 68, (k) => petalBed(k, seed, c));
  }
  for (const [x, z, a, c] of [
    [-22.991, 1325.319, 0.217, pine],
    [-1.616, 1363.417, -0.083, 0xd74328],
    [19.412, 1313.672, 0.152, 0xe29b2e],
    [28.519, 1372.47, 0.472, 0x206c8c],
    [96.46, 1321.066, -0.14, 0xe35a2d],
    [181.872, 1367.441, 0.577, 0x1f6190],
    [224.117, 1309.939, -0.219, pine],
    [242.772, 1373.238, -0.161, red],
    [274.941, 1323.15, -0.302, 0xed8038],
  ]) {
    picnic(g, x, z, c, a);
  }
  g.finish(156);
}
