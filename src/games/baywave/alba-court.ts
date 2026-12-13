import { arch } from "./arcades";
import { TerracePlants } from "./bougainvillea";
import { Grounds } from "./grounds";
import { hillDistance } from "./hillside";
import { Fx, type Kit, type V } from "./kit";
import { height, TAU, dice, inside } from "./map";
import { kiosk, table, cafeColors } from "./quayside";
import { type Scenery } from "./scenery";
import { badge } from "./signs";

const { sin, cos, abs, PI } = Math;
const bronze = 0x886134,
  warm = 0xffc063,
  royal = 0x13517d,
  teal = 0x116f66,
  coral = 0xd54b2b,
  snow = 0xfff2cb;
const muted = 0xd7aa78,
  iron = 0x213c44;
function sun(k: Kit, r: number) {
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * TAU;
    const length = r * (i % 2 ? 0.747 : 1.04);
    k.rod(
      [r * 0.341 * cos(a), r * 0.341 * sin(a), 0],
      [length * cos(a), length * sin(a), 0],
      0.076,
      warm,
      Fx.chrome,
      6,
      0.016,
    );
  }
  k.oval(0, 0, 0, r * 0.986, r * 0.986, 0.243, 0xffc334, Fx.lamp, 14, 8);
}
function gates(s: Scenery) {
  for (const [x, z, r, c, id] of [
    [2924, 1331, 3.957, coral, 0],
    [3034, 1347, 3.121, 0xe0a253, 1],
    [3116, 1349, 3.201, 0xf78162, 2],
    [2872, 1329, 3.091, 0xe79044, 3],
  ]) {
    const g = new Grounds(s, x, z, height(x, z));
    const top = r + 4.539,
      w = 2 * r + 1.527;
    g.draw((k) => {
      arch(k, r, 3.769, 0.91, 0.489, snow, c, Fx.limewash, 19);
      k.box(0, top + 0.613, 0, w - 0.37, 1.316, 0.918, c, Fx.limewash);
      k.box(0, top + 0.047, 0, w - 0.294, 0.136, 1.216, royal, Fx.azulejo);
      k.box(0, top + 1.274, 0, w, 0.206, 1.438, snow, Fx.stone);
      k.box(0, top + 1.426, 0, w + 0.253, 0.196, 1.544, coral, Fx.pantile);
      k.post(0, top - 1.146, 0, 0.043, 0.924, iron, Fx.chrome);
      k.post(0, top - 1.27, 0, 0.291, 0.178, bronze, Fx.chrome, 8, 0.093);
      k.post(0, top - 1.77, 0, 0.184, 0.514, warm, Fx.lamp, 8, 0.228);
      k.post(0, top - 1.847, 0, 0.103, 0.163, iron, Fx.chrome, 8, 0.223);
      for (const d of [-1, 1]) {
        k.box((r + 0.212) * d, -0.347, 0, 0.631, 2.518, 1.179, muted, Fx.cutStone);
        k.oval((r + 0.138) * d, top + 1.748, 0, 0.587, 0.617, 0.587, snow, Fx.marble, 9, 6);
        k.local(0, top + 0.65, 0.572 * d, d === 1 ? 0 : PI, () => {
          if (id === 0) {
            k.box(0, 0, -0.031, 3.754, 1.041, 0.158, royal);
            badge(k, 0, 0, 0.061, 3.68, 0.91, "porto");
          } else sun(k, 0.492);
          for (const b of [-1, 1]) {
            k.box(b * (r - 0.361), 0, -0.064, 1.075, 0.747, 0.115, teal, Fx.azulejo);
            if (id !== 0) k.box(b * 1.419, 0, -0.06, 1.269, 0.091, 0.221, snow);
          }
        });
      }
    });
    for (const d of [-1, 1]) g.solid(d * (r + 0.22), 0, 0.569, 1.352, top + 2.873, -1.21);
    g.solid(0, 0, w, 0.919, 2.196, top - 0.626);
    g.lamp(0, 0, 7.286, warm, 0.778);
    g.finish(337);
  }
}

function pinwheel(g: Grounds, x: number, z: number, r: number) {
  g.draw((k) => {
    const pivot: V = [x, 0.037, z];
    const at = (a: number, u: number): V => [x + r * u * cos(a), 0.037, z + r * u * sin(a)];
    const grain = 32;
    for (let j = 0; j < grain; j++) {
      const a = (j * TAU) / grain,
        b = ((j + 1) * TAU) / grain;
      const tip = at((a + b) * 0.5, j % 2 === 0 ? 0.839 : 0.597);
      const p = at(a, 0.146),
        q = at(b, 0.146);
      k.tri(pivot, q, p, 0xcc893e, Fx.marble);
      k.tri(p, q, tip, j % 2 === 1 ? teal : royal, Fx.marble);
      k.tri(p, tip, at(a, 0.853), 0xe7c895, Fx.stone);
      k.tri(tip, q, at(b, 0.853), 0xe7c895, Fx.stone);
      k.tri(at(a, 0.853), tip, at(b, 0.853), 0xe7c895, Fx.stone);
      k.quad(at(a, 0.862), at(b, 0.862), at(b, 0.997), at(a, 0.997), j % 2 === 1 ? teal : coral, Fx.azulejo);
    }
  });
}

function stalls(s: Scenery, plants: TerracePlants) {
  const g = new Grounds(s, 0, 0, 0.083);
  for (const [x, c] of [
    [2931.849, coral],
    [2950.82, teal],
  ]) {
    kiosk(g, x, 1355.922, 0, x < 2940 ? 65 : 82, c, x < 2940 ? "gelato" : "luce");
    g.guest(x + 0.494, 1358.427, PI - 0.314);
    g.guest(x - 0.623, 1358.616, PI + 0.516);
    g.guest(x + 1.26, 1359.537, -2.823);
    g.post(x + (x > 2940 ? 1 : -1) * 3.832, 1357.533, iron, 0xffcd94, 4.889);
  }
  pinwheel(g, 2941.289, 1358.23, 3.369);
  pinwheel(g, 3116, 1358.341, 3.027);
  g.seat(2936.661, 1357.254, PI / 2);
  g.seat(2946.016, 1357.255, -PI / 2);
  for (const x of [2918.394, 2961.938]) {
    plants.tree(x, 1355.81, 6.694, 3, true);
    g.planter(x, 1355.81, 1.657, 1.583, royal, true);
  }
  for (const [x, z, a, c] of [
    [2913.111, 1359.631, 0, 3],
    [2959.659, 1359.139, 0, 2],
    [3122.078, 1359.527, 0, 0],
    [3108.217, 1359.217, 0, 2],
  ]) {
    const available = !s.city.nearby(x, z).some((b) => inside({ x, z }, b, 2.07));
    if (available) table(g, x, z, cafeColors[c], a);
  }
  g.finish(482);
}

function lanterns(s: Scenery, plants: TerracePlants) {
  const r = dice(251416);
  const facades = (x: number, z: number, pad: number) =>
    s.city.nearby(x, z).some((q) => inside({ x, z }, q, pad)) || hillDistance(x, z) < 9.89;
  const lane = [2826, 2872, 2924, 2970, 3034, 3087, 3116, 3154];
  const corridor = [1221, 1248, 1276, 1301, 1305, 1322, 1333, 1344];
  for (let x = 2821; x < 3164; x += 19.211) {
    for (const z of [1215.641, 1243.813, 1271.297, 1296.219, 1317.181, 1337.157]) {
      if (facades(x, z, 0.407) || lane.some((n) => abs(n - x) < 4.451)) continue;
      const g = new Grounds(s, x, z, height(x, z));
      g.post(0, 0, iron, 0xffca7f, 4.22);
    }
    s.flush(277);
  }
  for (let i = 0; i < 371; i++) {
    const x = 2820 + 345 * r(),
      z = 1208 + 144 * r();
    if (facades(x, z, 2.12) || lane.some((n) => abs(n - x) < 4.54) || corridor.some((n) => abs(n - z) < 4.121))
      continue;
    if ((x < 2904 && z > 1338) || (x > 2915 && x < 2968 && z > 1343) || (z > 1332 && x > 3030)) continue;
    const y = height(x, z),
      slope = Math.hypot(height(x + 1, z) - height(x - 1, z), height(x, z - 1) - height(x, z + 1));
    const g = new Grounds(s, x, z, y);
    if (i % 3 === 0 && slope < 0.257) {
      g.planter(0, 0, 2.947, 1.523, i % 2 ? teal : coral, true);
    } else if (i % 5 === 0) {
      plants.pine(x, z, 6.109 + r() * 5.107, i % 7);
    } else if (i % 3 === 1) {
      plants.tree(x, z, 5.181 + r() * 2.657, i % 4, true);
      g.draw((k) => k.post(0, -0.453, 0, 0.944, 0.918, muted, Fx.stone, 11, 0.758));
    } else plants.tree(x, z, 9.368 + r() * 3.847, i % 5);
  }
  s.flush(314);
}
export function portLife(s: Scenery) {
  const plants = new TerracePlants(s);
  gates(s);
  stalls(s, plants);
  lanterns(s, plants);
  plants.finish();
}
