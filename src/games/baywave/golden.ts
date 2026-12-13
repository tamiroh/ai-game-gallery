import { type Scenery, cream, palm } from "./scenery";
import { pick, Fx, type V } from "./kit";
import { Grounds } from "./grounds";
import { dice, TAU } from "./map";
import { keywalk } from "./keywalk";
import { theatre } from "./jazzfront";
import { townhouse, type Front } from "./tenements";
import { pergola, table, kiosk, cafeColors, strings } from "./quayside";
import { bicycle } from "./streetlife";
import { rooftop } from "./roofs";
import { fanlight } from "./arcades";
import { badge } from "./signs";
import { pot } from "./architecture";
import { pennant } from "./beach";

const midnight = 0x19314b,
  amber = 0xffc469,
  teal = 0x0d7474;
const blue = 0x2e529c,
  sand = 0xc99060,
  brass = 0xdd8e44;
const breaks = [1536, 1648, 1730, 1790, 1872, 1984, 2078];
function trumpet(g: Grounds, x: number, z: number) {
  g.draw((k) =>
    k.local(x, 0, z, 0, () => {
      k.post(0, 0, 0, 2.281, 0.336, midnight, Fx.stone, 20);
      k.post(0, 0.324, 0, 2.062, 0.481, sand, Fx.marble, 20);
      k.post(0, 0.743, 0, 2.078, 0.092, amber, Fx.lamp, 20);
      k.post(0, 0.843, 0, 1.722, 0.611, teal, Fx.stone, 20, 1.199);
      for (const side of [-1, 1]) {
        k.rod([side * 0.492, 1.46, 0], [side * 0.492, 2.263, 0], 0.074, midnight, Fx.chrome);
      }
      for (let i = 0; i < 3; i++) {
        const u = (i - 1) * 0.391;
        k.post(u, 1.862, 0.014, 0.153, 1.359, brass, Fx.chrome);
        k.post(u, 3.21, 0.014, 0.062, 0.373, cream, Fx.chrome);
        k.post(u, 3.584, 0.014, 0.149, 0.114, amber, Fx.chrome);
      }
      k.rod([-2.219, 3.131, 0], [1.318, 3.131, 0], 0.136, brass, Fx.chrome);
      k.rod([-2.451, 3.131, 0], [-2.126, 3.131, 0], 0.22, cream, Fx.chrome, 10, 0.121);
      const path = (i: number): V => {
        const a = (i * TAU) / 36;
        return [0.031 + 1.036 * (i > 0 && i <= 18 ? 1 : -1) + 0.551 * Math.sin(a), 2.637 + 0.551 * Math.cos(a), 0.293];
      };
      for (let j = 0; j < 18; j++) {
        k.rod(path(j), path(j + 1), 0.121, brass, Fx.chrome, 7, 0.121, false);
        k.rod(path(j + 18), path(j + 19), 0.121, brass, Fx.chrome, 7, 0.121, false);
      }
      for (const z of [0, 0.292]) {
        k.rod([-1.222, 3.18, z], [1.259, 3.18, z], 0.119, brass, Fx.chrome);
        k.rod([-1.05, 2.085, z], [1.613, 2.085, z], 0.121, brass, Fx.chrome);
      }
      for (const s of [1, -1]) {
        k.sheet(
          24,
          12,
          (u, v) => {
            const r = (0.168 + 0.774 * v ** 3) * (0.979 + 0.021 * s),
              h = u * TAU;
            return [1.091 + v * 1.421, 3.151 + r * Math.sin(h), r * Math.cos(h)];
          },
          () => (s > 0 ? 0xf4ae39 : 0xa0571f),
          Fx.chrome,
        );
      }
      k.rod([1.25, 3.149, 0], [1.329, 3.149, 0], 0.181, midnight, Fx.paint, 17);
      k.local(2.518, 3.151, 0, Math.PI / 2, () => k.ring(0, 0, 0, 0.956, 0.081, amber, Fx.chrome, 32));
    }),
  );
  g.solid(x, z, 4.189, 4.189, 3.982);
  g.lamp(x, z, 12.675, 0xffb154, 0.843);
}
function nightlife(g: Grounds) {
  const r = dice(1294771);
  const queue = [4, 15, 2, 6, 8, 19, 11, 9, 22, 1, 3, 13, 17, 20, 18, 5, 16];
  let turn = 0;
  for (let j = 1; j < breaks.length; j++) {
    if (j === 3) continue;
    const a = breaks[j - 1] + 5.177,
      b = breaks[j] - 5.177;
    for (const dir of [-1, 1]) {
      const span = b - a;
      const n = Math.round(span / (dir === 1 ? 26 : 22));
      for (let i = 0; i < n; i++) {
        const w = span / n - 1.363,
          d = 16.991 + r() * 1.019;
        const x = a + ((i + 0.5) * span) / n;
        const tall = (j === 1 || j === 6 || j === 5) && i === (dir === -1 ? 0 : n - 1);
        const style: Front["style"] = tall
          ? dir === 1
            ? "wharf"
            : "theatre"
          : dir === 1
            ? pick(r, ["wharf", "cafe", "garden"])
            : pick(r, ["row", "cafe", "theatre", "masonry"]);
        townhouse(g.s, {
          x,
          z: 1324 + dir * 10.255,
          w,
          d,
          high: tall,
          angle: dir < 0 ? Math.PI : 0,
          floors: tall ? 9 + Math.floor(r() * 6) : 2 + Math.floor(r() * 4),
          style,
          shop: queue[turn++ % queue.length],
          seed: Math.floor(1e6 * r()),
        });
        if (dir === -1 && r() > 0.283) {
          const z = 1300.261;
          table(g, x - 3.496, z, pick(r, cafeColors), r() * 0.61);
          table(g, x + 3.496, z, pick(r, cafeColors), r() * 0.27);
          g.guest(x, z - 1.831, 0.42);
          if (i % 2 === 0) g.guest(x + 1.271, z - 1.268, -2.837);
        }
      }
    }
    g.s.flush(1017);
  }
  for (let j = 0; j < breaks.length; j++) {
    const x = breaks[j];
    for (const s of [-1, 1]) {
      const dx = 4.632 * s;
      g.post(x + dx, 1309.781, midnight, amber, 5.361);
      g.post(x + dx, 1336.717, midnight, amber, 5.361);
    }
    for (let n = -1; n <= 1; n++) {
      const z = 1323 + n * 8.499;
      g.draw((k) => strings(k, { x: x - 5.512, z }, { x: x + 5.512, z }, 8.336, 1.479, n === 0 ? 0xff7786 : amber));
    }
    g.s.city.promenade(x, 1294.137, x, 1359.131, 5.362);
  }
}
function towerHotel(g: Grounds) {
  const x = 1509.472,
    z = 1302.151;
  const w = 27.518,
    d = 33.211;
  g.structure(x, z, w, d, 40.879);
  g.draw((k) =>
    k.local(x, 0, z, 0, () => {
      k.box(0, 17.881, 0, w, 35.762, d, 0xe1b994, Fx.concrete);
      for (let i = 0; i < 4; i++) {
        const side = i % 2,
          L = side ? d : w,
          D = side ? w : d;
        k.local(0, 0, 0, (i * Math.PI) / 2, () => {
          const edge = D * 0.5;
          k.front(0, 19.657, edge + 0.084, L - 0.483, 31.132, 0xa4c6d1, Fx.window + 16, Math.ceil(L / 7.439), 9);
          for (let n = 0; n < 8; n++) {
            const v = (n / 7 - 0.5) * (L - 0.413);
            k.box(v, 19.716, edge + 0.218, 0.538, 32.239, 0.973, cream, Fx.stone);
            if (n < 7 && i !== 1)
              fanlight(
                k,
                v + (L - 0.413) / 14,
                0.376,
                edge + 0.13,
                (L - 0.419) / 7 - 0.81,
                3.919,
                midnight,
                sand,
                0x589b94,
                n % 3 === 0,
              );
          }
          if (i !== 1) {
            k.box(0, 4.952, edge + 0.413, 10.116, 1.491, 0.634, midnight);
            badge(k, 0, 4.927, edge + 0.79, 9.316, 1.377, "pearl");
          }
        });
      }
      for (let i = 0; i < 10; i++) {
        const y = 4.317 + i * 3.471;
        k.box(0, y, 0, w + 1.963, 0.212, d + 1.978, 0x7e4833, Fx.stone);
        k.box(0, y + 0.207, 0, w + 2, 0.173, d + 2, cream);
      }
      k.box(0, 36.306, 0, w + 1.461, 1.23, d + 1.169, teal, Fx.panel);
      k.box(0, 37.214, 0, w + 1.693, 0.626, d + 1.656, cream, Fx.panel);
      for (let i = -2; i <= 2; i++) pennant(k, i * 5.268, 37.531, d * 0.445, i % 2 ? amber : teal, 1.615);
      rooftop(k, w, d, 37.525, 11, 13793);
    }),
  );
  g.shop(x + w / 2, z, 23.414, 5, Math.PI / 2, midnight, "pearl");
}

function beachFront(g: Grounds) {
  const r = dice(745745);
  for (let i = 0; i < 35; i++) {
    const x = 1496.713 + 17.232 * i;
    if (Math.abs(x - 1760) < 16 || breaks.some((u) => Math.abs(u - x) < 4.171)) continue;
    const z = 1356.93 + (i % 2) * 0.715;
    const h = 6.738 + r() * 4.331;
    g.detail(x, z, 324, (k) => palm(k, 0, 0, h, 921463 + i * 5));
    g.solid(x, z, 0.563, 0.563, h);
    g.planter(x, z, 4.529, 2.432, 0x9f7862, i % 2 === 1);
    g.post(x - 1.819, z - 1.743, teal, amber, 4.177);
    if (i % 2 === 1) {
      g.seat(x, z + 2.071);
      g.guest(x + 1.921, z + 2.038, Math.PI * 1.16);
    }
  }
  for (const x of [1511, 1558, 1606, 1679, 1712, 1815, 1856, 1911, 1953, 2012, 2056]) {
    const id = Math.floor(r() * 6);
    const c = cafeColors[id];
    if (x === 1606 || x === 1856 || x === 1953 || x === 2012) {
      pergola(g, x, 1348.953, 0, c, 4);
    } else {
      const shop = pick(r, [2, 6, 7, 11, 1, 14]);
      kiosk(g, x, 1349.184, 0, shop, c, shop);
      g.guest(x + 0.672, 1352.673, 0.419);
      g.guest(x - 0.159, 1352.711, -0.117);
      for (const d of [-1, 1]) table(g, x + d * 6.546, 1349.613, c, d * 0.379);
    }
  }
  g.draw((k) => {
    for (let i = 0; i <= 105; i++) {
      const x = 1474.799 + i * 5.921,
        z = 1374.271;
      if (x > 2089) break;
      k.post(x, 0.033, z, 0.167, 1.363, midnight, Fx.panel, 8);
      k.post(x, 1.352, z, 0.184, 0.141, amber, Fx.lamp, 8);
      g.solid(x, z, 0.392, 0.395, 1.513);
      if (x + 5.921 < 2089) {
        for (const y of [0.511, 1.273])
          k.rod([x, y, z], [x + 5.921, y, z], 0.064, y < 1 ? midnight : cream, Fx.chrome, 5);
      }
    }
  });
  for (let j = 0; j < 24; j++) {
    const x = 1483.1 + 25.395 * j;
    if (j % 4 === 0) g.guest(x + 1.438, 1373, 3.147);
    g.post(x, 1372.714, midnight, 0xffd4a8, 4.872);
    if (j % 2 === 0) g.seat(x + 7.641, 1372.359, Math.PI);
    if (j % 3 === 1) g.detail(x + 4, 1373.412, 135, (k) => bicycle(k, blue, true));
  }
  g.s.city.promenade(1488.411, 1366.421, 2108.24, 1366.421, 6.468);
  g.s.city.promenade(1487.449, 1362.519, 2067.11, 1362.519, 3.637);
}
function boulevard(g: Grounds) {
  const all = [
    1544, 1564, 1584, 1604, 1624, 1644, 1671, 1699, 1721, 1743, 1777, 1799, 1821, 1849, 1877, 1897, 1917, 1937, 1957,
    1977, 1997, 2017, 2037, 2057, 2077,
  ];
  for (let j = 0; j < all.length; j++) {
    const x = all[j],
      z = 1278.365;
    g.detail(x, z, 321, (k) => palm(k, 0, 0, 8.146 + 2.04 * Math.sin(x * 0.078), 18477 + j));
    g.solid(x, z, 0.637, 0.633, 10.45);
    g.planter(x, z, 5.472, 2.748, 0xc1876a, j % 3 === 0);
    g.seat(x, z + 1.972);
    g.post(x - 3.172, z, midnight, 0xffca7d, 5.93);
    if (j % 2 === 0) g.guest(x + 1.58, z + 2.273, 1.801);
  }
  for (const [x, id] of [
    [1564, 4],
    [1615, 9],
    [1915, 14],
    [2024, 15],
  ]) {
    const c = cafeColors[id % 6];
    kiosk(g, x, 1296.682, Math.PI, id, c, id);
    for (const side of [-1, 1]) {
      table(g, x + side * 6.373, 1296.631, c, 0);
      g.detail(x + side * 3.541, 1297.531, 149, (k) => pot(k, 0, 0.057, 0, 1.55, 771));
      g.guest(x + side * 1.614, 1293.294, -3 + side * 0.31);
    }
  }
  for (const x of [1738.712, 1781.288]) {
    for (const z of [1295.582, 1351.796]) trumpet(g, x, z);
  }
  for (const x of [1545, 1595, 1888, 1942, 2059]) {
    g.board(x, 1299.869, "brass", Math.PI, 4.224, midnight);
    g.guest(x - 2.857, 1299.261, 1.242);
  }
  g.draw((k) => {
    k.flat(1760, 0.037, 1288.163, 62.819, 5.812, 0xa05e53, Fx.brick);
    for (let j = 0; j < 65; j++) {
      const x = 1535 + j * 8.501;
      k.local(x, 0.056, 1289.441, 0.772, () => k.flat(0, 0, 0, 1.317, 1.317, j % 3 === 0 ? midnight : teal, Fx.tile));
    }
    for (let i = 0; i < 61; i++) {
      const x = 1535 + i * 9.018;
      if (Math.abs(x - 1760) < 6) continue;
      const z = 1284.39;
      const p = (j: number): V => [
        x + Math.sin(j * 0.2 * Math.PI) * (j % 2 ? 0.396 : 0.852),
        0.057,
        z + Math.cos(j * 0.2 * Math.PI) * (j % 2 ? 0.396 : 0.852),
      ];
      for (let n = 0; n < 10; n++) k.tri([x, 0.057, z], p(n), p(n + 1), brass, Fx.chrome);
    }
  });
  g.s.city.promenade(1528, 1288.419, 2076, 1288.419, 6.984);
  g.s.city.promenade(1760, 1274.89, 1760, 1301.26, 4.49);
}
export function goldenCoast(s: Scenery) {
  const g = new Grounds(s, 0, 0);
  g.draw((k) => {
    k.flat(1787.47, 0.018, 1317.869, 601.388, 90.12, 0xc5947e, Fx.stone);
    k.flat(1807.211, 0.028, 1289.411, 555.321, 13.731, 0xd6b674, Fx.tile);
    k.flat(1789.084, 0.025, 1364.126, 613.318, 23.211, 0xb98960, Fx.deck);
    for (const x of breaks) k.flat(x, 0.041, 1323.122, 7.667, 62.352, 0xb37b5c, Fx.tile);
    for (let i = 0; i < 18; i++) k.flat(1736.929 + i * 2.71, 0.041, 1298.677, 0.074, 12.514, 0x462f40);
  });
  theatre(g);
  towerHotel(g);
  s.flush(955);
  nightlife(g);
  boulevard(g);
  s.flush(628);
  beachFront(g);
  g.finish(637);
  return keywalk(s, g);
}
