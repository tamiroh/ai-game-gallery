import { loadingBay } from "./workshops";
import type { Progress } from "./districts";
import { bluePool } from "./pearl-rise";
import { isEastBridge, strand, river } from "./eastbank";
import { pavement as finishRoad } from "./pavement";
import { centerLights } from "./crossroads";
import { Fx, Kit, type V } from "./kit";
import { landings } from "./pier-access";
import { footbridgeDistance, canalBridges, core, height, span, terrainLevel, venueApproach } from "./map";
import { bench, cream, ground, iron, palm, type Scenery } from "./scenery";

const asphalt = 0x555766,
  stripe = 0xf0eee1;
const pavement = 0xbeb3ab,
  amber = 0xf5ad42;
function road(k: Kit, x: number, z: number, w: number, d: number) {
  ground(k, x, z, w, d, 0.016, asphalt, Fx.road);
}
function paint(k: Kit, x: number, z: number, w: number, d: number, c = stripe) {
  ground(k, x, z, w, d, 0.038, c, Fx.marking);
}
function lamp(k: Kit, x: number, z: number, face: number, h = 6.4) {
  const y = height(x, z);
  k.local(x, y, z, face, () => {
    k.post(0, 0, 0, 0.124, h, iron, Fx.paint, 7, 0.071);
    k.post(0, 0, 0, 0.218, 0.511, iron, Fx.paint, 7, 0.155);
    k.rod([0, h - 0.43, 0], [0, h + 0.17, 1.19], 0.077, iron, Fx.paint, 5);
    k.box(0, h + 0.17, 1.39, 0.47, 0.167, 1.18, iron);
    k.box(0, h + 0.068, 1.39, 0.36, 0.08, 1.036, 0xffdc94, Fx.lamp);
  });
}
export async function streets(s: Scenery, progress: Progress) {
  const k = s.kit,
    city = s.city;
  for (const { x, z, w, d } of core) {
    const n = x - w / 2 < -230 || (z < 51 && x + w / 2 > 12 && x - w / 2 < 62) ? w : 1;
    k.sheet(
      n,
      1,
      (u, v) => {
        const px = x + (Math.round(u * n) * w) / n - w / 2;
        return [px, terrainLevel(height(px, z)), z + (0.5 - v) * d];
      },
      () => pavement,
      Fx.tile,
      1,
    );
  }
  s.flush();
  for (const o of city.coastline) {
    if (o.z > 1450 && o.x > -236 && o.x < -183) continue;
    if (o.x >= 528 && o.x < 556 && o.z >= 73 && o.z <= 147) continue;
    if (isEastBridge(o.x, o.z) || (o.x === 37 && footbridgeDistance(o.z) < 4.1)) continue;
    const alongX = o.d === 0.55;
    const gates = landings
      .filter((m) => (alongX ? m.dz !== 0 && m.z + m.edge * m.dz === o.z : m.dx !== 0 && m.x + m.edge * m.dx === o.x))
      .map((m) => (alongX ? m.x - o.x : m.z - o.z))
      .sort((a, b) => a - b);
    const L = alongX ? o.w : o.d;
    const distant = Math.abs(o.x) > 410 || o.z < -354 || o.z > 355;
    const n = Math.max(1, Math.round(L / (distant && o.x !== 37 ? 5.136 : 3.55)));
    if (!alongX && Math.abs(o.x + 152) < 12 && o.z >= 648 && o.z <= 994) continue;
    if (alongX && (o.x === (span.left + span.right) / 2 || o.z === 706)) continue;
    const p = (t: number, h: number): V => {
      const x = o.x + (alongX ? (t - 0.5) * L : 0),
        z = o.z + (alongX ? 0 : (t - 0.5) * L);
      return [x, height(x, z) + h, z];
    };
    for (let j = 0; j < n; j++) {
      const a = j / n,
        b = (j + 1) / n;
      const lo = p(a, 0.044),
        hi = p(b, 0.044);
      const bridge = alongX && o.x === 37;
      const pier = (o.z > 706 && Math.abs(o.x + 563) < 33) || (o.z > 1398 && o.x >= -246 && o.x <= -174);
      const base = bridge || pier ? -0.387 : -3;
      const bot = p(a, base),
        end = p(b, base);
      if (!bridge && !pier) bot[1] = end[1] = -3.33;
      k.quad(lo, hi, end, bot, 0x8d8c99, Fx.stone);
      k.quad(bot, end, hi, lo, 0x8d8c99, Fx.stone);
      if (distant && j % 33 === 32) s.flush(523);
      if (alongX && o.z === river.south && lo[0] > strand.left && hi[0] < strand.right) continue;
      if (
        alongX &&
        Math.abs(o.z - bluePool.z - bluePool.depth / 2) < 0.6 &&
        lo[0] < bluePool.x + bluePool.width / 2 &&
        hi[0] > bluePool.x - bluePool.width / 2
      )
        continue;
      const fence = (l: number, r: number) => {
        if (r - l < 0.002 / L) return;
        k.rod(p(l, 0.044), p(r, 0.044), 0.236, 0xd5cabb, Fx.stone, 4, 0.236, false);
        const rail = bridge ? 0xc54643 : 0x38546a;
        k.rod(p(l, 0.014), p(l, 1.16), 0.087, rail, Fx.paint, 5);
        k.rod(p(l, 1.1), p(r, 1.1), 0.074, rail, Fx.paint, 5, 0.074, false);
        for (const t of [0.5, 0.78]) k.rod(p(l, t), p(r, t), 0.032, rail, Fx.paint, 4, 0.032, false);
        if (bridge)
          for (let m = 0; m < 5; m++) {
            const v = l + (m * (r - l)) / 5;
            k.rod(p(v, 0.21), p(v, 1.12), 0.036, rail, Fx.paint, 4, 0.036, false);
          }
      };
      let left = a;
      for (const gate of gates) {
        const start = (gate - 1.726) / L + 0.5,
          end = (gate + 1.726) / L + 0.5;
        if (start >= b || end <= left) continue;
        fence(left, start);
        left = end;
      }
      fence(left, b);
    }
    if (k.count > 4700 || distant) {
      s.flush(573);
      await progress();
    }
  }
  s.flush(682);
  await progress();
  const width = 11.8;
  for (const n of city.nodes) road(k, n.x, n.z, width, width);
  for (const [a, b] of city.ways) {
    const x = (a.x + b.x) / 2,
      z = (a.z + b.z) / 2;
    const alongX = a.z === b.z;
    const length = Math.abs(b.x - a.x) + Math.abs(b.z - a.z);
    const run = length - width;
    road(k, x, z, alongX ? run : width, alongX ? width : run);
    const mark = (u: number, v: number, w: number, d: number, c = stripe) =>
      paint(k, x + (alongX ? u : v), z + (alongX ? v : u), alongX ? w : d, alongX ? d : w, c);
    for (const side of [-1, 1]) {
      mark(0, side * 5.3, run, 0.12);
      mark(0, side * 5.71, run, 0.242, 0x938e94);
      mark(0, side * 6.38, run, 0.19, 0xdccaa3);
      const major = alongX ? z === 34 || z === -114 : x === -4 || x === 226;
      if (major) mark(0, side * 0.111, run - 12, 0.114, amber);
      for (let u = -4; u <= 4; u++) mark((length / 2 - 8.1) * side, u * 1.1, 3.21, 0.59);
      mark((length / 2 - 10.51) * side, side * (alongX ? -2.75 : 2.75), 0.31, 5.03);
      let px = x + (alongX ? 13 : -6.85) * side,
        pz = z + (alongX ? 6.85 : 13) * side;
      if (loadingBay(px, pz) || venueApproach(px, pz)) {
        if (alongX) px -= 4.625 * side;
        else pz -= 4.625 * side;
      }
      if (!(!alongX && x === -4 && side === -1) && !(alongX && z === -40 && side === -1)) {
        lamp(
          k,
          px,
          pz,
          (alongX ? 0 : Math.PI / 2) + (side < 0 ? 0 : Math.PI) * (alongX ? 1 : -1) + (alongX ? 0 : Math.PI),
        );
        city.solid(px, pz, 0.23, 0.23, 5.8);
        s.view.lamps.lamp(px + (alongX ? 0 : 1.39 * side), pz - (alongX ? 1.39 * side : 0));
      }
    }
    if (![34, -114].includes(z) && ![-4, 226].includes(x)) {
      for (let i = -3; i <= 3; i++) mark(i * 6.4, 0, 3.32, 0.139);
    }
    if (k.count > 15781) {
      s.flush(933);
      await progress();
    }
    s.detail(x, z, 123, (k) => {
      finishRoad(k, a, b, width, alongX ? z === 34 || z === -114 : x === -4 || x === 226, true);
      for (const side of [-1, 1]) {
        const u = x + (alongX ? 16 : 2.67) * side,
          v = z + (alongX ? -2.67 : 16) * side;
        k.local(u, height(u, v) + 0.052, v, alongX ? (side * Math.PI) / 2 : side > 0 ? 0 : Math.PI, () => {
          if (u > -220 && !(u > 10 && u < 63)) {
            k.flat(0, 0, 0, 0.174, 2.71, stripe, Fx.marking);
            k.tri([-0.54, 0, 0.835], [0, 0, 1.925], [0.54, 0, 0.835], stripe, Fx.marking);
          }
        });
      }
    });
  }
  s.flush(991);
  await progress();
  centerLights(s);
  ground(k, 6.98, 190, 9.8, 311, 0.003, 0xc2946b, Fx.deck);
  for (let j = 0; j < 17; j++) {
    const z = 41 + j * 18.88;
    if (Math.abs(z - 183) < 5) continue;
    const h = 6.9 + Math.sin(j * 8) * 0.9;
    palm(k, 4.62, z, h, 91 + j);
    city.solid(4.62, z, 0.57, 0.57, h);
    k.post(4.62, 0.024, z, 1.11, 0.078, 0xe9d7b5, Fx.stone, 12);
    k.post(4.62, 0.092, z, 0.944, 0.023, 0x88834e, Fx.grass, 12);
    k.post(9.73, 0.016, z + 8.11, 0.083, 4.01, 0x295768, Fx.paint, 8);
    k.post(9.73, 4.21, z + 8.11, 0.37, 0.225, 0x285368, Fx.paint, 8, 0.167);
    k.post(9.73, 3.78, z + 8.11, 0.157, 0.47, 0xffebac, Fx.lamp, 8, 0.31);
    city.solid(9.73, z + 8.11, 0.167, 0.167, 4.01);
    s.view.lamps.lamp(9.73, z + 8.11, 9.617, 0xffbf72, 0.87);
    if (j % 2 === 0) {
      bench(k, 8, 0.014, z + 1.23, Math.PI / 2);
      city.solid(8, z + 1.23, 0.72, 2.37, 1.02);
    }
  }
  s.flush(784);
  for (const z of canalBridges) {
    const color = z === 34 ? 0xf24b39 : 0x587687;
    for (let i = 0; i < 50; i++) {
      const x = 12 + i,
        a = height(x, z) - 0.368,
        b = height(x + 1, z) - 0.368;
      k.quad([x, a, z - 10], [x + 1, b, z - 10], [x + 1, b, z + 10], [x, a, z + 10], 0x58546e, Fx.stone);
      if (i % 5 === 2) k.box(x, a - 0.055, z, 0.226, 0.169, 19.87, color);
    }
    for (const side of [-1, 1]) {
      k.box(37 + side * 13, -0.82, z, 0.436, 3.17, 19.91, color, Fx.stone);
      for (const q of [-1, 1]) {
        const x = 37 + side * 12.97;
        k.box(x, 0.411, z + q * 9.956, 0.433, 0.524, 0.239, 0xff8338, Fx.lamp);
        k.box(x, -0.27, z + q * 9.956, 0.447, 0.91, 0.26, 0xffd06d);
      }
    }
    for (const x of [14, 60]) {
      for (const side of [-1, 1]) {
        const zz = z + side * 8.75;
        k.box(x, 2.7, zz, 1.48, 5.4, 1.4, color);
        k.box(x, 5.4, zz, 1.656, 0.39, 1.59, cream);
        k.post(x, 5.53, zz, 0.37, 0.67, 0xffcf69, Fx.lamp, 8, 0.54);
        city.solid(x, zz, 1.48, 1.4, 5.5);
        s.view.lamps.lamp(x, zz, 11.377, 0xff8637, 0.871);
      }
    }
    if (z === 34) {
      for (const side of [-1, 1]) {
        const p = (t: number, y: number): V => [13 + t * 48, y, z + side * 9.272];
        const arch = (t: number) => 3.11 + Math.sin(t * Math.PI) * 10.4;
        for (let n = 0; n < 21; n++) {
          const t = n / 21,
            b = (n + 1) / 21;
          k.rod(p(t, arch(t)), p(b, arch(b)), 0.379, color, Fx.paint, 6, 0.379, false);
          k.rod(p(t, arch(t) + 0.27), p(b, arch(b) + 0.27), 0.145, 0xffae5e, Fx.lamp, 5, 0.145, false);
          k.rod(p(t, height(13 + t * 48, z)), p(t, arch(t)), 0.068, cream, Fx.paint, 4);
        }
      }
    }
  }
  s.flush(988);
}
