import { crossing } from "./prism-plan";
import { SpatialIndex } from "./spatial";
import { scenicCurve } from "./hillside";
import { eastRoads } from "./eastbank";
import { eastTerrain } from "./embankments";
import type { Progress } from "./districts";
import { pavement } from "./pavement";
import { outerLights } from "./crossroads";
import * as T from "three";
import { Fx, Kit, type V } from "./kit";
import {
  breakwater,
  highlands,
  terrainLevel,
  crossingDeck,
  festival,
  festivalEntrance,
  clamp,
  dist,
  height,
  beachHeight,
  mix,
  outer,
  smooth,
  span,
  type City,
  type Point,
  type Street,
} from "./map";
import { iron, type Scenery } from "./scenery";

export type Pair = [number, number];
export type BuildingZone = "village" | "brick" | "neon" | "midtown" | "campus" | "depot" | "coast" | "villas";
export interface Avenue extends Street {
  zone?: BuildingZone;
  curved: boolean;
  park?: boolean;
}

const steel = 0x676679,
  white = 0xefebdb,
  asphalt = 0x545663;
const position = ([x, z]: Pair) => ({ x, z });
const jointId = (q: Point) => q.z * 1e4 + q.x;
export function designRoads(city: City) {
  const streets: Avenue[] = [];
  const road = (path: Pair[], zone?: BuildingZone, major = false, curved = false) => {
    let points = path.map(position);
    let length = 0;
    if (curved) points = scenicCurve(path);
    for (let n = 1; n < points.length; n++) length += dist(points[n - 1], points[n]);
    const width = major ? 13.1 : zone === "village" || curved ? 8.14 : 9.72;
    const street = { points, length, major, width, zone, curved };
    streets.push(street);
    city.streets.push(street);
    return street;
  };
  const line = (a: Pair, b: Pair, zone?: BuildingZone, major = false) => road([a, b], zone, major);
  const avenue = (alongX: boolean, q: number, stations: number[], zone?: BuildingZone, main = false) => {
    for (let i = 1; i < stations.length; i++) {
      const a = stations[i - 1],
        b = stations[i];
      line(alongX ? [a, q] : [q, a], alongX ? [b, q] : [q, b], zone, main);
    }
  };
  const east = (z: number, stations: number[], zone?: BuildingZone, main = false) =>
    avenue(true, z, stations, zone, main);
  const south = (x: number, stations: number[], zone?: BuildingZone, main = false) =>
    avenue(false, x, stations, zone, main);

  const north = [-804, -686, -584, -482, -404, -336];
  for (const x of [-374, -226, -152, -78, -4, 78, 226, 374]) {
    south(
      x,
      north,
      x < -255 ? "village" : x < -4 ? "neon" : x === -4 || x === 78 ? undefined : "midtown",
      x === -152 || x === 226,
    );
  }
  for (const z of north.slice(0, -1)) {
    east(z, [-374, -226, -152, -78, -4], z === -804 ? "village" : "neon", z === -584 || z === -482);
    east(z, [78, 226, 374], z === -804 ? "villas" : "midtown", z === -482 || z === -686);
    if (z === -804 || z === -482 || z === -686) line([-4, z], [78, z], undefined, true);
  }
  for (const x of [-490, -583, -686]) {
    south(x, [-804, -686, -584, -461, -336], x === -583 ? "brick" : "village", x === -583);
    south(x, [-336, -188, -40, 108, 256, 330], x === -686 ? "village" : "villas", x === -490);
  }
  for (const z of [-804, -686, -584, -461, -336, -188, -40, 108, 256, 330]) {
    east(z, [-686, -583, -490, -374], z < -336 ? "brick" : "village", z === -40 || z === -461);
  }
  road(
    [
      [-686, 256],
      [-737, 262],
      [-810, 198],
      [-853, 177],
      [-882, 110],
      [-812, 77],
      [-765, 19],
      [-847, -16],
      [-932, 21],
      [-993, -3],
      [-987, -67],
      [-931, -92],
    ],
    undefined,
    false,
    true,
  );
  road(
    [
      [-931, -92],
      [-847, -133],
      [-792, -219],
      [-883, -257],
      [-953, -218],
      [-1003, -270],
      [-900, -389],
      [-879, -456],
      [-817, -487],
      [-798, -654],
      [-767, -733],
      [-686, -804],
    ],
    undefined,
    false,
    true,
  );
  road(
    [
      [-686, -188],
      [-745, -193],
      [-790, -164],
      [-809, -104],
      [-878, -86],
      [-931, -92],
    ],
    undefined,
    false,
    true,
  );
  road(
    [
      [-686, -584],
      [-743, -604],
      [-798, -654],
    ],
    undefined,
    false,
    true,
  );
  road(
    [
      [-686, 330],
      [-765, 357],
      [-817, 402],
      [-790, 476],
      [-762, 511],
      [-774, 572],
    ],
    undefined,
    false,
    true,
  );

  south(-774, [572, 626]);
  for (const x of [-686, -583, -490, -374, -300, -226]) {
    south(x, [330, 443, 544, 626], x === -226 ? "midtown" : "coast", x === -226 || x === -490);
  }
  south(-152, [330, 377]);
  south(-152, [516, 544, 626, 1124], undefined, true);
  east(443, [-686, -583, -490, -374, -300, -226], "villas", true);
  east(544, [-686, -583, -490, -374, -300, -226], "coast");
  east(626, [-774, -686, -583, -490, -374, -300, -226], undefined, true);
  line([-226, 626], [-152, 626], undefined, true);
  line([-226, 544], [-152, 544]);
  line([-226, 443], [704, 443], undefined, true);

  for (const x of [507, 651]) {
    south(x, [-804, -686, -584, -482, -336, -188, -40, 34], "campus", x === 507);
  }
  for (const z of [-804, -686, -584, -482, -336, -188, -40, 34]) {
    east(
      z,
      [374, 507, 651],
      z < -345 ? "campus" : z === 34 ? "depot" : "midtown",
      z === -482 || z === -188 || z === 34,
    );
  }
  south(746, [-686, -584, -482, -336, -188, -40, 34, 119], "depot");
  for (const z of [-686, -584, -482, -188, 34]) line([651, z], [746, z], z === 34 ? "midtown" : "depot", z === -188);
  for (const z of [-584, -336, -188, -40]) line([746, z], [818, z], undefined, z === -188);
  south(818, [-584, -336, -188, -40]);
  road(
    [
      [746, -686],
      [783, -718],
      [868, -708],
      [956, -716],
      [1009, -684],
      [1024, -604],
      [1024, -477],
    ],
    undefined,
    false,
    true,
  );
  south(1024, [-477, -143, -6]);
  road(
    [
      [1024, -6],
      [989, 46],
      [963, 63],
      [952, 119],
    ],
    undefined,
    false,
    true,
  );
  line([651, 34], [651, 119], "midtown", true);
  line([651, 119], [651, 245]);
  line([651, 245], [651, 321]);
  for (const x of [590, 704, 842, 952]) {
    south(x, [119, 245, 321], x === 590 ? undefined : "coast", x === 704);
  }
  for (const z of [119, 245, 321]) east(z, [590, 651, 704, 746, 842, 952], z === 245 ? undefined : "coast", z === 321);
  for (const x of [704, 842, 952]) south(x, [321, 443, 556], "midtown", x === 704);
  east(443, [704, 842, 952], "midtown", true);
  east(556, [704, 842, 952], "coast");
  road(
    [
      [590, 321],
      [581, 349],
      [624, 376],
      [684, 366],
      [704, 321],
    ],
    undefined,
    false,
    true,
  );
  road(
    [
      [704, 556],
      [692, 603],
      [733, 622],
      [850, 628],
      [899, 609],
      [952, 556],
    ],
    undefined,
    true,
    true,
  );
  east(1124, [-284, -152, -43, 72, 122, 201, 292, 397, 472, 544, 653], "coast", true);
  east(1244, [-284, -152, -43], "depot");
  east(1280, [-43, 72, 122, 201, 292], "brick");
  east(1356, [-284, -152, -43], "depot");
  east(1372, [292, 397, 472, 544, 653], "coast");
  east(1034, [292, 397, 544, 653], "midtown");
  south(-284, [1034, 1124, 1244, 1356], "depot", true);
  south(-152, [1124, 1244, 1356], "depot");
  south(-43, [1034, 1124, 1244, 1280, 1356], "brick");
  for (const x of [72, 122, 201]) south(x, [1124, 1280], x === 122 ? undefined : "brick");
  south(292, [1034, 1124, 1280, 1372], "coast", true);
  south(653, [1034, 1124, 1280, 1372], "coast", true);
  for (const x of [397, 544]) south(x, [1034, 1124], "midtown");
  const lower = [-686, -583, -490, -374, -226, -152, -4, 78, 226, 374, 507, 651];
  const bays = [-686, -583, -490, -374, -305, -226, -152, -4, 78, 226, 316, 374, 507, 651];
  east(-858, lower, undefined);
  east(-1017, bays, "villas", true);
  east(-1169, bays, undefined, true);
  for (const x of lower) {
    const main = x === -152 || x === -490 || x === 226 || x === 507;
    line([x, -858], [x, -804], undefined, main);
    south(
      x,
      [-1017, -858],
      x === -4 || x === 78 ? "brick" : x === 507 ? "midtown" : x === -583 ? "village" : "villas",
      main,
    );
    south(
      x,
      [-1169, -1017],
      x === -374 || x === 374 ? "brick" : x === -583 || x === 507 || x === 78 ? undefined : "village",
      main,
    );
  }
  for (const x of [-305, 316]) line([x, -1169], [x, -1017], undefined, true);
  for (const x of [-686, -583, -374, -305, 316, 374, 507, 651]) {
    line([x, -1169], [x, -1274], x === -374 || x === 374 ? "villas" : undefined, Math.abs(x) < 340);
  }
  east(-1274, [-686, -583, -374, -305]);
  east(-1274, [316, 374, 507, 651]);
  const bend = (points: Pair[]) => road(points, undefined, false, true);
  bend([
    [-305, -1274],
    [-287, -1334],
    [-304, -1401],
    [-281, -1486],
    [-232, -1526],
  ]);
  bend([
    [-232, -1526],
    [-131, -1572],
    [-42, -1591],
    [56, -1579],
    [136, -1590],
    [227, -1540],
  ]);
  bend([
    [227, -1540],
    [297, -1496],
    [319, -1431],
    [301, -1354],
    [316, -1274],
  ]);
  bend([
    [227, -1540],
    [321, -1579],
    [397, -1571],
    [456, -1525],
    [499, -1460],
  ]);
  bend([
    [499, -1460],
    [532, -1381],
    [583, -1350],
    [623, -1327],
    [651, -1274],
  ]);
  bend([
    [374, -1274],
    [403, -1314],
    [420, -1389],
    [473, -1402],
    [499, -1460],
  ]);
  bend([
    [651, -1274],
    [666, -1418],
    [640, -1556],
    [564, -1615],
    [475, -1638],
    [361, -1621],
    [227, -1540],
  ]);
  bend([
    [-686, -1274],
    [-766, -1294],
    [-819, -1331],
    [-818, -1389],
    [-741, -1371],
    [-654, -1391],
    [-584, -1388],
    [-549, -1430],
    [-609, -1480],
    [-653, -1476],
  ]);
  bend([
    [-653, -1476],
    [-711, -1481],
    [-750, -1519],
    [-676, -1557],
    [-579, -1586],
    [-520, -1544],
    [-499, -1469],
    [-470, -1414],
    [-429, -1354],
    [-374, -1274],
  ]);
  bend([
    [-232, -1526],
    [-347, -1567],
    [-411, -1622],
    [-556, -1651],
    [-730, -1647],
    [-841, -1576],
    [-852, -1462],
    [-818, -1389],
  ]);
  bend([
    [-686, -804],
    [-777, -909],
    [-794, -1034],
    [-753, -1129],
    [-787, -1214],
    [-686, -1274],
  ]);
  eastRoads(road);
  return streets;
}

function gridLine(start: number, end: number, step: number, seams: number[]) {
  if (!step) return [start, end];
  const values = [start, end];
  for (let q = Math.floor(start / step + 1) * step; q < end; q += step) values.push(q);
  for (const q of seams) if (start < q && q < end && q % step !== 0) values.push(q);
  return values.sort((a, b) => a - b);
}
function relief(x: number, z: number, beach: boolean) {
  const y = beach ? beachHeight(x, z) : height(x, z);
  const center = smooth(-401, -390, x) * smooth(-364, -352, z) * smooth(358, 346, z);
  const cut = (1 - center) * smooth(0, 0.583, y) * mix(0.108, 0.07, smooth(-882, -997, z));
  return terrainLevel(y - cut);
}
async function terrain(s: Scenery, progress: Progress) {
  const k = s.kit;
  for (const area of outer) {
    const { x, z, w, d } = area;
    if (x === (span.left + span.right) / 2 || area === crossingDeck || area === festival) continue;
    const port = area === breakwater;
    const cols = Math.ceil(w / 136),
      rows = Math.ceil(d / 136);
    const edge = (a: number, length: number, i: number, n: number) => {
      const v = a + length * (i / n - 0.5);
      return i === 0 || i === n ? v : Math.round(v / 5) * 5;
    };
    const edgeX = (i: number) => edge(x, w, i, cols);
    const edgeZ = (j: number) => edge(z, d, j, rows);
    for (let i = 0; i < cols; i++)
      for (let j = 0; j < rows; j++) {
        const left = edgeX(i),
          right = edgeX(i + 1),
          top = edgeZ(j),
          bottom = edgeZ(j + 1);
        const upland = area === highlands;
        const rise =
          upland ||
          (port
            ? left < -85 && right > -225 && top < 1100
            : left < -226 ||
              (top < 514 && bottom > 372 && left < 704) ||
              (top < 648 && bottom > 574 && right > -224 && left < -86));
        const hilly = left < -626 || (left < -390 && bottom > 292);
        const beach = !port && top >= 648;
        const terraces = bottom >= -882 && top < 556 && left < -231 && right > -390;
        const spacing = !rise ? 0 : beach ? 2 : terraces ? 1 : left < -390 || upland ? 5 : 2;
        const xs = gridLine(left, right, spacing, [-892, -888, -390]).filter(
          (x) => !terraces || x >= -390 || x % 5 === 0 || x === left,
        );
        const zs = gridLine(top, bottom, !rise ? 0 : beach ? 2 : 5, [-708, -352, 346]);
        const n = xs.length - 1,
          m = zs.length - 1;
        const grass = hilly || top < -746 || (left > 756 && bottom < 100);
        const split = !port && left < -200 ? zs.findLastIndex((z) => z <= 628) : m;
        const part = (start: number, end: number, tint: number, fx: number) => {
          if (start >= end) return;
          k.sheet(
            n,
            end - start,
            (u, v) => {
              const x = xs[Math.round(u * n)],
                z = zs[Math.round(end - v * (end - start))];
              return [x, relief(x, z, beach), z];
            },
            () => tint,
            fx,
            1,
          );
        };
        part(0, split, grass ? 0x87a74c : 0xb9afaa, grass ? Fx.grass : Fx.tile);
        part(Math.max(split, 0), m, 0xe6bd84, Fx.sand);
        if (k.count > 7900) {
          s.flush(842);
          await progress();
        }
      }
    s.flush(842);
  }
}
export function along(street: Street, t: number, offset = 0) {
  const last = street.points.length - 1;
  const f = clamp(t) * last,
    i = Math.min(last - 1, Math.floor(f));
  const a = street.points[i],
    b = street.points[i + 1];
  const angle = Math.atan2(b.x - a.x, b.z - a.z);
  const sin = Math.sin(angle),
    cos = Math.cos(angle);
  const x = mix(a.x, b.x, f - i) + cos * offset,
    z = mix(a.z, b.z, f - i) - sin * offset;
  return { x, z, angle, sin, cos };
}
class RoadLights {
  private blocks = new Map<number, T.Matrix4[]>();
  add(x: number, z: number, angle: number, side: number) {
    const index = Math.floor(x / 142) + Math.floor(z / 142) * 48;
    if (!this.blocks.has(index)) this.blocks.set(index, []);
    this.blocks
      .get(index)!
      .push(new T.Matrix4().makeRotationY(angle + (side * Math.PI) / 2).setPosition(x, height(x, z), z));
  }
  finish(s: Scenery) {
    const k = new Kit();
    k.post(0, -0.151, 0, 0.119, 6.529, steel, Fx.chrome, 8, 0.071);
    k.post(0, -0.048, 0, 0.179, 0.751, iron, Fx.panel, 8, 0.159);
    k.rod([0, 5.852, 0], [0, 6.541, -1.471], 0.064, steel, Fx.chrome, 6, 0.047);
    k.oval(0, 6.589, -1.806, 0.554, 0.196, 1.306, steel, Fx.chrome, 10, 5, -0.026, 0, 0, 0.684);
    k.oval(0, 6.509, -1.809, 0.436, 0.091, 1.017, 0xffdfa2, Fx.lamp, 10, 4, -0.026, 0, 0, 0.672);
    const frame = k.build();
    k.post(0, 0.656, 0, 0.168, 0.094, 0x899196, Fx.chrome, 9, 0.124);
    k.post(0, 0, 0, 0.277, 0.127, 0x686577, Fx.panel, 8, 0.243);
    k.box(0, 0.408, -0.153, 0.163, 0.369, 0.041, 0x31344c, Fx.panel);
    k.box(0, 0.404, -0.169, 0.141, 0.349, 0.028, steel, Fx.chrome);
    for (const x of [-0.133, 0.133])
      for (const z of [-0.134, 0.134]) k.post(x, 0.112, z, 0.022, 0.046, iron, Fx.chrome, 6);
    k.post(0, 0.987, 0, 0.123, 0.161, 0xe48a29, Fx.paint, 10);
    k.post(0, 1.012, 0, 0.126, 0.053, 0xfff2c7, Fx.paint, 10);
    k.post(0, 5.783, 0, 0.101, 0.139, iron, Fx.chrome, 9);
    k.post(0, 6.255, 0, 0.094, 0.147, iron, Fx.chrome, 9);
    k.rod([0, 6.335, 0], [0, 6.33, -0.942], 0.034, steel, Fx.chrome, 6);
    k.box(0, 6.551, -1.131, 0.203, 0.146, 0.394, iron, Fx.chrome, -0.061);
    for (const sign of [-1, 1]) {
      k.post(sign * 0.161, 6.478, -1.457, 0.027, 0.054, iron, Fx.chrome, 6);
      k.post(sign * 0.161, 6.487, -2.164, 0.027, 0.054, iron, Fx.chrome, 6);
    }
    const detail = k.build();
    for (const placements of this.blocks.values()) {
      s.instances(frame, placements, 315);
      s.instances(detail, placements, 68);
    }
  }
}
type Bend = Point & { street: Street };
function pave(
  s: Scenery,
  street: Avenue,
  order: number,
  joints: Map<number, number>,
  posts: RoadLights,
  bends: SpatialIndex<Bend>,
) {
  const { kit: k } = s;
  const { points, length, major, width, curved } = street;
  const a = points[0],
    b = points[points.length - 1];
  const half = width * 0.5;
  const crossingWater = (a.x < 1472 && b.x >= 1472) || (a.x === 2080 && b.x === 2244);
  const slope =
    crossingWater ||
    (curved && a.x >= 2800) ||
    (a.x < 1400 &&
      (Math.min(a.z, b.z) < -882 ||
        (Math.min(a.x, b.x) < -80 && Math.max(a.z, b.z) > 570 && Math.min(a.z, b.z) < 1102) ||
        (Math.min(a.x, b.x) < -230 && Math.min(a.z, b.z) < 556) ||
        (a.z === 443 && a.x === -226) ||
        (a.x === -4 && b.x === 78)));
  const step = curved ? length / (points.length - 1) : slope ? 1.49 : 26;
  const n = Math.ceil(length / step);
  const base = 0.017 + (order % 4) * 0.002;
  const crowded = (x: number, z: number) =>
    bends.near(x, z).some((p) => p.street !== street && (x - p.x) ** 2 + (z - p.z) ** 2 < 35);
  const at = (u: number, v: number, h: number): V => {
    const p = along(street, u / length, v);
    return [p.x, height(p.x, p.z) + base + h, p.z];
  };
  const strip = (u: number, v: number, side: number, w: number, h: number, c: number, fx = Fx.paint) => {
    if (v <= u) return;
    const count = Math.ceil((v - u) / step);
    const lanes = slope && !crossingWater && w > 3 ? Math.ceil(w / 1.76) : 1;
    const surface = fx === Fx.paint && w < width * 0.86 ? Fx.marking : fx;
    const left = side - w * 0.5;
    if (count === 1 && lanes === 1 && fx !== Fx.road) {
      k.quad(at(u, left, h), at(v, left, h), at(v, left + w, h), at(u, left + w, h), c, surface);
    } else {
      k.sheet(
        count,
        lanes,
        (i, j) => at(mix(u, v, i), left + j * w, h),
        () => c,
        surface,
        1,
        0,
        w,
        half,
        left,
      );
    }
  };
  const nearA = (joints.get(jointId(a)) ?? 0) >= 2;
  const nearB = (joints.get(jointId(b)) ?? 0) >= 2;
  const endPad = (p: Point) => (dist(p, crossing) < 1 ? 16 : 8.61);
  const u = nearA ? endPad(a) : 4.51,
    v = length - (nearB ? endPad(b) : 4.51);
  const bridge = a.x === -226 && b.x === 704;
  const highway =
    crossingWater || bridge || (a.x === -152 && a.z === 626) || dist(a, crossing) < 1 || dist(b, crossing) < 1;
  const edge = bridge ? 11.957 : curved ? half + (a.x === 2800 && a.z !== -292 ? 3.377 : 1.296) : half + 2.184;
  if (bridge) {
    strip(0, length, 0, 23.998, -0.024, 0x9898a2, Fx.tile);
  } else {
    for (const side of [-1, 1])
      strip(
        0,
        length,
        0.5 * (edge + half) * side,
        edge - half + 0.031,
        -0.013,
        curved ? 0xafa196 : 0xc2b4a3,
        curved && a.x < 2800 ? Fx.sand : Fx.tile,
      );
  }
  strip(0, length, 0, width, 0, asphalt, Fx.road);
  for (const side of [-1, 1]) {
    strip(u, v, (half - 0.78) * side, 0.115, 0.035, white);
    strip(u, v, (half - 0.202) * side, 0.276, 0.026, 0x89848a);
    strip(u, v, (half + 0.026) * side, 0.224, 0.054, 0xe7d5af);
    if (major) strip(u, v, 0.129 * side, 0.136, 0.043, 0xffaf32);
    if (curved && a.x < -622) {
      for (let j = 0; j < n; j++) {
        const p = (j * length) / n,
          q = ((j + 1) * length) / n;
        if (p < 16 || q > length - 16) continue;
        const o = (half + 0.753) * side;
        const v1 = at(p, o, 0.754),
          v2 = at(q, o, 0.754);
        if (Math.abs(v1[0] + 676) < 19 && Math.abs(v1[2] + 1484) < 15) continue;
        if (crowded(v1[0], v1[2]) || crowded(v2[0], v2[2])) continue;
        k.rod(v1, v2, 0.079, 0xe1d7ce, Fx.paint, 4, 0.079, false);
        k.rod(at(p, o, 0.02), v1, 0.067, steel, Fx.paint, 4, 0.067, false);
        if (j % 5 === 0) k.box(v1[0], v1[1] + 0.086, v1[2], 0.149, 0.081, 0.141, 0xffa926, Fx.lamp);
      }
    }
    if (!bridge) {
      const lights = Math.max(1, Math.floor(length / (curved ? 68 : 43)));
      for (let j = 0; j < lights; j++) {
        if (!major && side === 1) continue;
        const pos = (j + (side < 0 ? 0.43 : 0.57)) / lights;
        const { x, z, angle } = along(street, pos, (half + 1.04) * side);
        if ((Math.abs(x - 1009.4) < 11 && Math.abs(z - 321) < 11) || festivalEntrance(x, z)) continue;
        if (
          (z < -352 && x > 10 && x < 64) ||
          (curved && (crowded(x, z) || (Math.abs(x + 903) < 17 && Math.abs(z + 98) < 11)))
        )
          continue;
        s.city.solid(x, z, 0.23, 0.23, 6.4);
        posts.add(x, z, angle, side);
        s.view.lamps.lamp(
          x - Math.cos(angle) * 1.77 * side,
          z + Math.sin(angle) * 1.77 * side,
          curved ? 14 : 18,
          major ? 0xffcb98 : 0xffaa69,
          curved ? 0.52 : 0.79,
        );
      }
    }
  }
  if (!major || highway) {
    const count = Math.ceil((v - u) / 7.506);
    for (let j = 0; j < count; j++) {
      const start = mix(u, v, j / count);
      if (highway) {
        for (const side of [-1, 1]) strip(start, start + 3.5, side * 2.918, 0.129, 0.042, white);
      } else strip(start, start + 3.266, 0, 0.119, 0.039, curved ? 0xffb34b : white);
    }
  }
  const walk = (m: number, sg: number) => {
    if (curved || m < 1 || m > length - 1) return;
    const w = major ? 3.778 : 2.715;
    const bars = major ? 11 : 9;
    for (let j = 0; j < bars; j++)
      strip(m - w / 2, m + w / 2, ((j - (bars - 1) / 2) * (width - 1.111)) / bars, 0.577, 0.054, white);
    strip(
      m + sg * (w * 0.5 + 0.935) - 0.157,
      m + sg * (w * 0.5 + 0.935) + 0.157,
      -sg * half * 0.5,
      half - 0.65,
      0.041,
      white,
    );
  };
  if (nearA) walk(u - 2.034, 1);
  if (nearB) walk(v + 2.034, -1);
  if (!curved && !highway) {
    s.detail((a.x + b.x) / 2, (a.z + b.z) / 2, 88 + length / 2, (k) => pavement(k, a, b, width, major));
  }
}
function junction(s: Scenery, node: Point) {
  const { x, z } = node,
    k = s.kit;
  if (Math.abs(x) <= 374 && z >= -336 && z <= 330) return;
  const prism = dist(node, crossing) < 1;
  const side = prism ? 25 : 12.48;
  const n = x < -235 || (x < 1472 && z < -882) || (x === -152 && z >= 544) ? 9 : 1;
  const v = (i: number, j: number): V => {
    const a = x + (i / n - 0.5) * side,
      b = z + (j / n - 0.5) * side;
    return [a, height(a, b) + 0.028, b];
  };
  k.sheet(
    n,
    n,
    (u, t) => v(u * n, (1 - t) * n),
    () => asphalt,
    Fx.road,
    1,
  );
  if (prism) {
    for (const side of [-1, 1])
      k.local(x, 0, z, (side * Math.PI) / 4, () => {
        for (let j = -13; j <= 13; j++) k.flat(0, 0.074 + side * 0.002, j * 1.02, 4.12, 0.543, white, Fx.marking);
      });
  }
}
export async function avenues(s: Scenery, progress: Progress) {
  await terrain(s, progress);
  await progress("Shaping the east bank", 12);
  await eastTerrain(s, progress);
  await progress("Paving the avenues", 14);
  const streets = designRoads(s.city);
  const joints = new Map<number, number>();
  const nodes = new Map<number, Point>();
  for (const path of streets) {
    const p = path.points;
    for (const q of [p[0], p[p.length - 1]]) {
      const id = jointId(q);
      nodes.set(id, q);
      joints.set(id, 1 + (joints.get(id) ?? 0));
    }
  }
  const posts = new RoadLights();
  const bends = new SpatialIndex<Bend>(14);
  for (const path of s.city.streets)
    if (path.points.length > 2) {
      for (const { x, z } of path.points) bends.add({ x, z, street: path }, x, z, 6);
    }
  for (const [i, path] of streets.entries()) {
    if (i > 0 && i % 200 === 0) await progress("Paving the avenues", 14 + Math.floor((i / streets.length) * 6));
    pave(s, path, i, joints, posts, bends);
    if (s.kit.count > 6500 || path.curved) {
      s.flush(565);
      await progress();
    }
  }
  await progress("Connecting the streetlights", 20);
  posts.finish(s);
  s.flush(570);
  for (const [id, node] of nodes) if ((joints.get(id) ?? 0) >= 2) junction(s, node);
  s.flush();
  outerLights(s, crossing);
  return streets.filter((q) => q.points[q.points.length - 1].x < 1472);
}
