import { lanternPond, irisBridge, moonBridge } from "./lantern-pond";
import { parks, bedRadius, bedAngle, rim as fountainRim, blooms } from "./garden-plan";
import { greens } from "./links";
import { bluffs } from "./headlands";
import { hillsideKeys } from "./music-hill";
import { pathsOfKeys } from "./keywalk";
import { centerCourt } from "./tennis";
import { coral } from "./coral-path";
import { track } from "./circuit";
import { cycleRoutes } from "./cycleway";
import { mariner } from "./fishing";
import { platforms as transitStops, transitLines } from "./transit";
import { civicSites, foothills, river } from "./eastbank";
import { tropics } from "./visits";
import { keep } from "./canal";
import {
  grid,
  mappedPath,
  ballpark,
  bandstand,
  highlands,
  lake,
  skyPond,
  rim,
  clamp,
  type City,
  type Region,
  district,
  dist,
  places,
  rail,
  type Point,
  shore,
  TAU,
} from "./map";
import { turbines } from "./water";
import { platforms } from "./cable";
import { cityLoop } from "./cityloop";
import {
  destinations,
  mapPin,
  sightIndex,
  shopIndex,
  firstTransit,
  firstBus,
  marinaIndex,
  cableIndex,
  padIndex,
} from "./guide";
import type { Simulation } from "./simulation";

const sea = "#133355",
  land = "#456177",
  road = "#c5cdc3",
  grass = "#458980",
  aqua = "#50efc8",
  yellow = "#ffcd59",
  night = "#13213d";
const side = 4864;
const centerX = grid.west + grid.width / 2,
  centerZ = grid.north + grid.depth / 2;
export interface Frame extends Point {
  span: number;
}
export function frame(x: number, z: number, span: number): Frame {
  span = clamp(span, 156, side);
  const bound = (side - span) * 0.5;
  return { x: clamp(x, centerX - bound, centerX + bound), z: clamp(z, centerZ - bound, centerZ + bound), span };
}
export const overview = () => frame(0, 0, side);
const dot = (c: CanvasRenderingContext2D, x: number, y: number, r: number, fill: string) => {
  c.beginPath();
  c.arc(x, y, r, 0, TAU);
  c.fillStyle = fill;
  c.fill();
};
function stroke(c: CanvasRenderingContext2D, points: Point[], w: number, color: string) {
  if (!points.length) return;
  c.beginPath();
  c.moveTo(points[0].x, points[0].z);
  for (let i = 1; i < points.length; i++) c.lineTo(points[i].x, points[i].z);
  c.lineWidth = w;
  c.strokeStyle = color;
  c.stroke();
}
function eastMap(c: CanvasRenderingContext2D) {
  for (const edge of bluffs) {
    const line = edge.map(([, , x, z]) => ({ x, z }));
    stroke(c, line, 10.73, "#32809a");
    stroke(c, line, 4.33, "#ace8df");
    c.beginPath();
    for (const p of line) c.lineTo(p.x, p.z);
    for (let i = edge.length - 1; i >= 0; i--) c.lineTo(edge[i][0], edge[i][1]);
    c.fillStyle = "#978c79";
    c.closePath();
    c.fill();
    stroke(
      c,
      edge.map(([x, z]) => ({ x, z })),
      3.21,
      "#b4a790",
    );
  }
  c.fillStyle = "#34776b";
  for (const b of foothills) c.fillRect(b.x - b.w / 2, b.z - b.d / 2, b.w, b.d);
  for (const [left, right] of [
    [1472, river.left],
    [river.right, 2944],
  ]) {
    c.fillRect(left, river.north, right - left, 98);
    c.fillRect(left, 1269, right - left, river.south - 1269);
  }
  c.fillRect(1473, river.north, 56, river.south - river.north);
  c.fillRect(2807, river.north, 137, river.south - river.north);
  c.fillRect(2087, river.north, 40, river.south - river.north);
  c.fillRect(2197, river.north, 39, river.south - river.north);
  c.fillStyle = "#ad8f72";
  c.fillRect(1529, -1254, 200, 53);
  c.fillRect(2549, -1274, 155, 85);
  for (const x of [1823, 1921]) {
    c.fillStyle = "#328597";
    c.beginPath();
    c.ellipse(x, -1227, 41.754, 31.072, 0, 0, TAU);
    c.fill();
  }
  stroke(
    c,
    [
      { x: 1511, z: -1227 },
      { x: 2039, z: -1227 },
    ],
    8.7,
    "#d4a372",
  );
  stroke(
    c,
    [
      { x: 1526, z: -1273 },
      { x: 2080, z: -1273 },
    ],
    10,
    "#c39977",
  );
  stroke(
    c,
    [
      { x: 2237, z: -1275 },
      { x: 2801, z: -1275 },
    ],
    6.7,
    "#c39977",
  );
  for (let i = -1; i <= 1; i++) {
    const x = centerCourt.x + 43.6 * i,
      z = centerCourt.z;
    c.fillStyle = i === -1 ? "#984a47" : "#267590";
    c.fillRect(x - 9, z - 17, 18, 34);
    c.strokeStyle = "#d8e9c8";
    c.lineWidth = 1.354;
    c.strokeRect(x - 5.4, z - 11.8, 10.8, 23.6);
  }
  c.strokeStyle = "#dc8558";
  c.lineWidth = 7.16;
  c.beginPath();
  c.roundRect(2267, -1269, 168, 73, 36.2);
  c.stroke();
  c.fillStyle = "#5a9353";
  c.fillRect(2303, -1261, 96, 57);
  c.lineWidth = 1.17;
  c.strokeStyle = "#e2efcf";
  c.strokeRect(2303, -1261, 96, 57);
  c.beginPath();
  c.arc(2351, -1232, 9, 0, TAU);
  c.stroke();
  c.fillStyle = "#93695f";
  c.fillRect(1490, 1274, 599, 78);
  c.fillStyle = "#b08d64";
  c.fillRect(1482, 1352, 610, 23);
  stroke(
    c,
    [
      { x: 1530, z: 1289 },
      { x: 2076, z: 1289 },
    ],
    11,
    "#d9b87a",
  );
  for (const k of [...pathsOfKeys, hillsideKeys]) {
    c.fillStyle = "#efe8bf";
    c.fillRect(k.x - k.w / 2, k.z - k.d / 2, k.w, k.d);
    for (let i = 0; i < 11; i++) {
      c.fillStyle = "#171832";
      c.fillRect(k.x - k.w / 2 + (i * k.w) / 11, k.z - k.d / 2, 2.13, k.d * 0.55);
    }
  }
  c.fillStyle = "#b39b76";
  c.fillRect(2227, 1271, 590, 57);
  c.fillRect(2227, 1328, 287, 48);
  c.fillStyle = "#ae7d53";
  for (let j = 0; j < 5; j++) c.fillRect(2248.653 + j * 16.57, 1375, 3.177, 39.734);
  c.fillStyle = "#6585a3";
  c.fillRect(2333, 1299, 38, 35);
  c.fillStyle = "#e4c688";
  c.fillRect(2514, 1328, 298, 48);
  c.fillStyle = "#7dcaba";
  c.beginPath();
  c.ellipse(2764, 1296, 21.381, 11.824, 0.11, 0, TAU);
  c.fill();
  c.fillStyle = "#94b2ac";
  c.fillRect(2645, 1288, 85, 19);
  c.fillStyle = "#479856";
  c.fillRect(2890, 791, 103, 258);
  for (const g of greens) {
    c.beginPath();
    c.roundRect(g.x - 9.32, g.z - 16.411, 18.64, 32.822, 4.361);
    c.fillStyle = "#75bf65";
    c.fill();
    c.strokeStyle = "#efd58a";
    c.lineWidth = 1.39;
    c.stroke();
    dot(c, g.x + g.cup[0], g.z + g.cup[1], 2.158, "#bc3727");
  }
  for (const z of [799, 858, 915, 974, 992, 1041])
    stroke(
      c,
      [
        { x: z === 974 ? 2843 : 2891, z },
        { x: z === 974 ? 3006 : 2991, z },
      ],
      4.15,
      "#bea886",
    );
  for (const x of [2892, 2925, 2959])
    stroke(
      c,
      [
        { x, z: 798 },
        { x, z: 1041 },
      ],
      4.07,
      "#bea886",
    );
  c.fillStyle = "#609b56";
  c.fillRect(3031, 739, 72, 62);
  c.fillStyle = "#32693c";
  c.fillRect(3106, 686, 92, 83);
  for (let x = 3106; x < 3198; x += 7.43) {
    stroke(
      c,
      [
        { x, z: 699 },
        { x, z: 756 },
      ],
      3.11,
      "#73ad52",
    );
  }
  c.fillStyle = "#84b54d";
  c.fillRect(3075, 771, 22, 23);
  c.strokeStyle = "#f0ca83";
  c.lineWidth = 1.83;
  c.strokeRect(3075, 771, 22, 23);
  const course = [...track.nodes.filter((_, i) => i % 3 === 0), track.nodes[0]];
  stroke(c, course, 27.34, "#195c69");
  stroke(c, course, 17.278, "#ffac74");
  stroke(c, course, 14.4, "#c7d7de");
  stroke(c, course, 10.76, "#423953");
  for (let j = 0; j < 8; j++) {
    c.fillStyle = j % 2 ? "#161d31" : "#fcf3df";
    c.fillRect(2936 + j * 2, 47, 2, 5);
  }
  c.fillStyle = "#bf9270";
  for (const x of [2119, 2205]) c.fillRect(x - 3.5, river.north, 7, river.south - river.north);
  for (const [key, [a, b, x, z]] of Object.entries(civicSites)) {
    const color =
      key === "castle" || key === "college" || key === "skyline" || key === "glasshouse"
        ? grass
        : key === "jade"
          ? "#904f58"
          : key === "foundry"
            ? "#795d5a"
            : key === "crown"
              ? "#776973"
              : key === "court"
                ? "#8a7453"
                : "#52657c";
    c.fillStyle = color;
    c.fillRect(a + 9, b + 9, x - a - 18, z - b - 18);
  }
  for (const z of [-634.6, -462.06, -455.77])
    stroke(
      c,
      [
        { x: 1547, z },
        { x: 1749, z },
      ],
      2,
      "#493e50",
    );
  for (const sign of [0, -1, 1]) {
    c.fillStyle = "#5ea793";
    c.beginPath();
    c.ellipse(tropics.x + 73 * sign, tropics.z, sign ? 18 : tropics.rx, sign ? 35 : tropics.rz, 0, 0, TAU);
    c.fill();
    c.lineWidth = 3;
    c.strokeStyle = "#b5ebba";
    c.stroke();
  }
  c.strokeStyle = "#f7a461";
  c.lineWidth = 3.85;
  for (const path of cycleRoutes.slice(1)) {
    c.beginPath();
    c.roundRect(
      path.x - path.radius,
      path.start - path.radius,
      path.radius * 2,
      path.end - path.start + path.radius * 2,
      path.radius,
    );
    c.stroke();
  }
  c.fillStyle = "#287995";
  c.beginPath();
  c.ellipse(1509, -70, 14.7, 28.73, 0, 0, TAU);
  c.fill();
  c.fillRect(mariner.x - 74, mariner.z - 21, 148, 96);
  c.fillStyle = "#cf974d";
  c.fillRect(mariner.x - 5, mariner.z + 64, 10, 15);
  stroke(
    c,
    [
      { x: mariner.x - 52, z: mariner.z - 3 },
      { x: mariner.x - 31, z: mariner.z + 45 },
    ],
    11,
    "#ecdbbc",
  );
  stroke(
    c,
    [
      { x: tropics.x - 103, z: tropics.z },
      { x: tropics.x + 103, z: tropics.z },
    ],
    7,
    "#c9c68f",
  );
  stroke(
    c,
    [
      { x: tropics.x, z: tropics.z - 119 },
      { x: tropics.x, z: tropics.z + 131 },
    ],
    7,
    "#c9c68f",
  );
  for (const [offset, r] of [
    [14, 10],
    [-24, 16],
  ])
    dot(c, tropics.x, tropics.z + offset, r, "#1e768a");
  c.fillStyle = "#235b78";
  c.fillRect(keep.x - 78.5, keep.z - 90, 157, 180);
  c.fillStyle = "#427a59";
  c.fillRect(keep.x - 56.5, keep.z - 68, 113, 136);
  c.lineWidth = 3.244;
  c.strokeStyle = "#342f46";
  c.strokeRect(keep.x - 50, keep.z - 61, 100, 122);
  for (const d of [-1, 1]) {
    stroke(
      c,
      [
        { x: keep.x + 50 * d, z: keep.z },
        { x: keep.x + 85 * d, z: keep.z },
      ],
      10,
      "#f89457",
    );
    stroke(
      c,
      [
        { x: keep.x, z: keep.z + 61 * d },
        { x: keep.x, z: keep.z + 97 * d },
      ],
      10,
      "#f89457",
    );
    c.fillStyle = "#35acbc";
    c.fillRect(1750 + d * 28.47, -21, 20, 68);
  }
}
export class MapBackground {
  private sheet = document.createElement("canvas");
  private tile?: Frame;
  draw(c: CanvasRenderingContext2D, city: City, center: Point, span: number) {
    const size = clamp(Math.ceil((span + 256) / 512) * 512, 1024, side);
    const limit = (size - span) / 2 - 2;
    let tile = this.tile;
    if (
      !tile ||
      tile.span !== size ||
      (size !== side && (Math.abs(tile.x - center.x) > limit || Math.abs(tile.z - center.z) > limit))
    ) {
      const chart = this.sheet;
      const resolution = Math.min(size * 0.75, 2048);
      if (chart.width !== resolution) chart.width = chart.height = resolution;
      const buffer = chart.getContext("2d");
      if (!buffer) {
        this.tile = undefined;
        c.save();
        paintMap(c, city, undefined, { x: center.x, z: center.z, span });
        c.restore();
        return;
      }
      const scale = resolution / size;
      const x = size === side ? centerX : Math.round(center.x * scale) / scale;
      const z = size === side ? centerZ : Math.round(center.z * scale) / scale;
      tile = this.tile = { x, z, span: size };
      buffer.setTransform(scale, 0, 0, scale, resolution / 2 - x * scale, resolution / 2 - z * scale);
      buffer.clearRect(x - size / 2, z - size / 2, size, size);
      buffer.save();
      paintMap(buffer, city, undefined, tile);
      buffer.restore();
    }
    c.drawImage(this.sheet, tile.x - size / 2, tile.z - size / 2, size, size);
  }
  dispose() {
    this.tile = undefined;
    this.sheet.width = this.sheet.height = 0;
  }
}
function courtyardMap(c: CanvasRenderingContext2D, city: City, inView: (b: Region) => boolean, lens?: Frame) {
  for (const q of city.courtyards) {
    if (!inView(q)) continue;
    const { x, z, w, d, lot } = q;
    c.fillStyle = q.park ? grass : q.lawn ? "#42706c" : "#706265";
    c.beginPath();
    c.roundRect(x - w * 0.5, z - d * 0.5, w, d, 1.315);
    c.fill();
    if (!lot) continue;
    c.save();
    c.translate(x, z);
    c.rotate(lot.angle);
    const { w: a, d: b } = lot;
    const detail = lens && lens.span < 471;
    c.fillStyle =
      lot.kind === "court"
        ? "#397c96"
        : lot.kind === "parking"
          ? "#47586c"
          : lot.kind === "garden"
            ? "#608d64"
            : "#966b56";
    c.fillRect(-a / 2, -b / 2, a, b);
    if (lot.kind === "court") {
      c.strokeStyle = "#aed0c9";
      c.lineWidth = 0.431;
      c.strokeRect(-11.62, -6.818, 23.24, 13.636);
      c.fillStyle = "#aed0c9";
      c.fillRect(-0.191, -6.88, 0.382, 13.76);
      c.beginPath();
      c.arc(0, 0, 1.77, 0, TAU);
      c.stroke();
      if (detail)
        for (const d of [-1, 1]) {
          c.fillStyle = "#b77e62";
          c.fillRect(d * 11.397, -2.111, -d * 4.99, 4.222);
          c.strokeRect(d * 11.397, -2.111, -d * 4.99, 4.222);
        }
    } else if (lot.kind === "parking" && detail) {
      c.fillStyle = "#b8c2bd";
      for (let i = 0; i < 5; i++) c.fillRect(-6.454 + 2.82 * i, -4.13, 0.274, 5.51);
      c.fillStyle = "#95c9cd";
      c.font = "bold 4.063px sans-serif";
      c.textAlign = "center";
      c.fillText("P", 0.027, 4.393);
    } else if (lot.kind === "lunch") {
      c.fillStyle = "#ef9c54";
      c.fillRect(-4.404, -2.961, 6.148, 2.283);
      dot(c, 3.11, 1.641, 1.691, "#edc87e");
    } else if (lot.kind === "bicycles") {
      c.fillStyle = "#62b9bc";
      c.fillRect(-2.866, -1.481, 5.732, 2.536);
      if (detail) {
        c.fillStyle = "#427b92";
        for (let j = -2; j <= 2; j++) c.fillRect(0.961 * j - 0.128, -1.491, 0.256, 2.536);
      }
    }
    c.restore();
  }
}

function paintMap(c: CanvasRenderingContext2D, city: City, lens?: Frame, region = lens) {
  const inView = (b: Region) =>
    !region ||
    (Math.abs(b.x - region.x) < (region.span + b.w) / 2 + 4 && Math.abs(b.z - region.z) < (region.span + b.d) / 2 + 4);
  c.lineCap = c.lineJoin = "round";
  c.fillStyle = sea;
  c.fillRect(centerX - side / 2, centerZ - side / 2, side, side);
  const minX = centerX - side / 2,
    minZ = centerZ - side / 2;
  const left = region ? minX + 47 * Math.floor((region.x - region.span / 2 - minX - 24) / 47) : minX;
  const top = region ? minZ + 19 * Math.floor((region.z - region.span / 2 - minZ - 4) / 19) : minZ;
  const right = region ? region.x + region.span / 2 + 24 : centerX + side / 2;
  const bottom = region ? region.z + region.span / 2 + 4 : centerZ + side / 2;
  for (let i = top; i < bottom; i += 19) {
    for (let j = left; j < right; j += 47) {
      const x = j + Math.sin(i) * 16;
      stroke(
        c,
        [
          { x, z: i },
          { x: x + 4, z: i + 2 },
          { x: x + 8, z: i },
        ],
        1.5,
        "#274b65",
      );
    }
  }
  for (let layer = 0; layer < 3; layer++) {
    const edge = [9, 3, 0][layer];
    c.fillStyle = ["#296179", "#7ca0a1", land][layer];
    for (const b of shore)
      if (inView(b)) c.fillRect(b.x - b.w / 2 - edge, b.z - b.d / 2 - edge, b.w + edge * 2, b.d + edge * 2);
  }
  if (!region || right > 1216) eastMap(c);
  c.fillStyle = "#3b7165";
  c.fillRect(highlands.x - highlands.w / 2, highlands.z - highlands.d / 2, highlands.w, highlands.d);
  c.fillStyle = grass;
  c.fillRect(-733, -1287, 1411, 404);
  c.fillRect(-338, -1628, 695, 412);
  c.fillStyle = "#4179a4";
  c.beginPath();
  for (let i = 0; i < 200; i++) {
    const p = rim((i * TAU) / 200, 1.011);
    c.lineTo(p.x, p.z);
  }
  c.closePath();
  c.fill();
  c.lineWidth = 3;
  c.strokeStyle = "#a8c7a6";
  c.stroke();
  dot(c, lake.x, lake.z, 3.421, "#7ecbde");
  c.fillRect(-1049, -707, 363, 1053);
  c.fillRect(-891, -880, 501, 168);
  c.fillRect(-887, 348, 187, 298);
  stroke(
    c,
    [
      { x: -774, z: 574 },
      { x: -793, z: 568 },
      { x: -830, z: 575 },
      { x: -855, z: 575 },
    ],
    5.56,
    "#d8ad79",
  );
  c.beginPath();
  c.ellipse(-840, 575, 37.6, 35.1, 0, 0, TAU);
  c.lineWidth = 3;
  c.strokeStyle = "#c69d73";
  c.stroke();
  c.fillStyle = "#748791";
  c.fillRect(306, 1141, 58, 75);
  c.fillStyle = "#927560";
  c.fillRect(305, 1273, 50, 82);
  c.fillStyle = "#2e7782";
  c.fillRect(578, 1155, 54, 16);
  c.fillRect(578, 1301, 54, 39);
  c.fillStyle = "#b99376";
  c.fillRect(302, 1246, 344, 12);
  c.fillStyle = grass;
  c.fillRect(557, 193, 146, 104);
  c.fillRect(987, 65, 29, 517);
  c.fillRect(556, 385, 114, 119);
  c.fillStyle = "#947c6d";
  c.fillRect(561, 544, 102, 43);
  c.fillStyle = "#3cd3e8";
  c.fillRect(593, 553, 40, 18);
  c.fillStyle = "#a18469";
  c.fillRect(1017, 56, 8, 529);
  c.strokeStyle = "#e28a63";
  c.lineWidth = 3.3;
  c.beginPath();
  c.roundRect(1005, 80, 9, 487, 4.5);
  c.stroke();
  c.fillStyle = grass;
  c.fillRect(-368, -878, 377, 73);
  c.fillRect(67, -874, 314, 139);
  c.fillStyle = "#b49772";
  c.fillRect(-796, 628, 530, 77);
  for (const { x, z } of turbines) {
    dot(c, x, z, 9, night);
    for (let i = 0; i < 3; i++) {
      const a = (TAU * i) / 3 + 0.461;
      stroke(
        c,
        [
          { x, z },
          { x: x + 16 * Math.cos(a), z: z + 16 * Math.sin(a) },
        ],
        3.9,
        "#84b6cd",
      );
    }
  }
  c.fillStyle = "#365063";
  c.fillRect(820, -655, 174, 635);
  c.fillStyle = "#83939c";
  c.fillRect(917, -647, 36, 601);
  const { x, z } = ballpark;
  dot(c, x, z, 104, "#263852");
  dot(c, x, z, 98, "#57748d");
  dot(c, x, z, 77, grass);
  for (const d of [-1, 1]) {
    stroke(
      c,
      [
        { x: x + d * 104, z },
        { x: x + d * 75, z },
      ],
      9,
      road,
    );
    stroke(
      c,
      [
        { x, z: z + d * 104 },
        { x, z: z + d * 75 },
      ],
      9,
      road,
    );
  }
  stroke(
    c,
    [
      { x, z: z + 43 },
      { x: x + 19, z: z + 24 },
      { x, z: z + 5 },
      { x: x - 19, z: z + 24 },
      { x, z: z + 43 },
    ],
    7,
    "#edac75",
  );
  c.fillStyle = "#1a6589";
  c.fillRect(66, 1007, 112, 94);
  c.fillStyle = "#4faeb8";
  for (const x of [47, 197]) for (const z of [1023, 1054, 1085]) c.fillRect(x - 10.4, z - 8.7, 20.8, 17.4);
  for (const z of [1031.65, 1050.2]) c.fillRect(238.88, z - 6, 29.7, 12);
  stroke(
    c,
    [
      { x: 122, z: 998 },
      { x: 122, z: 1124 },
    ],
    11,
    "#65e3dc",
  );
  c.fillStyle = "#397662";
  c.fillRect(-29, 1288, 138, 110);
  c.fillRect(141, 1288, 142, 110);
  dot(c, bandstand.x, bandstand.z, 26, "#b57964");
  dot(c, bandstand.x, bandstand.z, 8, "#ee654c");
  c.beginPath();
  c.ellipse(lanternPond.x, lanternPond.z, lanternPond.rx, lanternPond.rz, 0, 0, TAU);
  c.fillStyle = "#4faeb8";
  c.fill();
  c.fillStyle = "#b5683e";
  c.fillRect(
    lanternPond.x - irisBridge.island,
    lanternPond.z - moonBridge.island,
    irisBridge.island * 2,
    moonBridge.island * 2,
  );
  c.fillStyle = "#93645c";
  c.fillRect(-12, 1398, 295, 51);
  c.fillStyle = "#b69167";
  c.fillRect(115, 1280, 20, 159);
  courtyardMap(c, city, inView, lens);
  if (lens) {
    for (const b of city.obstacles) {
      if (!inView(b) || b.w * b.d < 2.793 || b.top - b.bottom < 0.368 || b.w > 119 || b.d > 119) continue;
      if (
        b.top < 0.76 &&
        Math.abs(b.z - lanternPond.z) < lanternPond.rz + 1 &&
        Math.abs(b.x - lanternPond.x) < lanternPond.rx + 1
      )
        continue;
      const low = b.top - b.bottom < 2.6;
      c.fillStyle = low ? "#456d6f" : "#314860";
      c.fillRect(b.x - b.w * 0.5, b.z - b.d * 0.5, b.w, b.d);
      if (lens.span < 420 && b.w > 1.37 && b.d > 1.37) {
        c.strokeStyle = low ? "#6d9790" : "#58758b";
        c.lineWidth = 0.418;
        c.strokeRect(b.x - b.w * 0.5, b.z - b.d * 0.5, b.w, b.d);
      }
    }
  }
  for (const park of parks) {
    const { x, z } = park;
    if (!inView({ x, z, w: 32, d: 32 })) continue;
    dot(c, x, z, 7.55, "#dbc29b");
    dot(c, x, z, fountainRim, "#30688b");
    dot(c, x, z, fountainRim - 0.59, "#45b8cb");
    dot(c, x, z, 2.074, "#ffca70");
    if (!lens || lens.span > 441) continue;
    for (let j = 0; j < 4; j++) {
      c.lineWidth = 1.559;
      c.strokeStyle = "#" + blooms[park.name][j].toString(16).padStart(6, "0");
      c.beginPath();
      c.arc(x, z, bedRadius, (j * TAU) / 4 + bedAngle, ((j + 1) * TAU) / 4 - bedAngle);
      c.stroke();
    }
  }
  const lanes = city.promenades.filter((lane) =>
    lens ? dist(lane.points[0], lens) < lens.span * 0.72 + lane.length + 10 : mappedPath(lane),
  );
  const roads = lens
    ? city.streets.filter((lane) => dist(lane.points[0], lens) < lens.span * 0.72 + lane.length + 20)
    : city.streets;
  if (lens) {
    for (const p of lanes) stroke(c, p.points, p.width * 1.338 + 0.621, "#344964");
    for (const p of roads) stroke(c, p.points, (p.major ? 10.84 : 7.134) + 1.497, "#334558");
  }
  for (const lane of lanes) {
    const trail = lane.courtyard && !lens;
    stroke(
      c,
      lane.points,
      trail ? 2.326 : lens ? Math.max(1.116, lane.width * 1.338) : Math.max(3.12, lane.width * 1.578),
      trail ? "#aa9b89" : "#ceac87",
    );
  }
  c.beginPath();
  const { straight, radius } = coral;
  c.roundRect(coral.x - straight - radius, coral.z - radius, 2 * (straight + radius), 2 * radius, radius);
  c.strokeStyle = "#ff8672";
  c.lineWidth = 7.38;
  c.stroke();
  c.strokeStyle = "#304461";
  c.lineWidth = 5.21;
  c.stroke();
  if (lens && lens.span < 540) {
    c.strokeStyle = "#ffe1b2";
    c.lineWidth = 0.391;
    c.setLineDash([1.388, 1.607]);
    c.stroke();
    c.setLineDash([]);
  }
  for (const p of roads) stroke(c, p.points, p.major ? 10.84 : 7.134, p.major ? road : "#93acb9");
  function building(b: Region, fill: string) {
    if (!inView(b)) return;
    const { x, z, w, d } = b;
    if (lens) {
      c.fillStyle = "#182c45a6";
      c.fillRect(x - w / 2 + 0.613, z - d / 2 + 1.269, w, d);
      c.strokeStyle = "#85949f";
      c.lineWidth = 0.864;
      c.strokeRect(x - w / 2, z - d / 2, w, d);
    }
    c.fillStyle = fill;
    c.fillRect(x - w / 2, z - d / 2, w, d);
    if (lens && w > 8 && d > 8) {
      c.strokeStyle = "#4d6580";
      c.lineWidth = 0.571;
      c.strokeRect(x - w / 2 + 1.268, z - d / 2 + 1.268, w - 2.536, d - 2.536);
    }
  }
  for (const b of city.footprints) building(b, "#30445f");
  for (const b of city.blocks) {
    if (!b.lots.length) {
      c.fillStyle = b.kind === "plaza" || b.kind === "lantern" ? "#8d7065" : grass;
      c.beginPath();
      c.roundRect(b.x - 29, b.z - 29, 58, 58, 4);
      c.fill();
    }
    for (const lot of b.lots) {
      const { x, z, w, d, levels, workshop } = lot;
      building(lot, levels > 7 ? "#2e435d" : "#334e66");
      if (workshop) {
        c.fillStyle = "#b58b6f";
        c.fillRect(x - w * 0.5, z - 3.536, w, 7.072);
        c.fillRect(x - 3.536, z - d * 0.5, 7.072, d);
      }
    }
  }
  for (const [a, b] of city.ways) {
    const major = a.z === b.z ? a.z === 34 || a.z === -114 : a.x === -4 || a.x === 226;
    stroke(c, [a, b], major ? 9.3 : 6.3, major ? road : "#92a6af");
  }
  if (lens) {
    for (const lane of lanes) {
      if (lane.points.length > 2 || lane.length < 6.1) continue;
      stroke(c, lane.points, Math.min(3.91, lane.width * 1.164), "#d2b28c");
    }
  }
  stroke(
    c,
    [
      { x: -221, z: rail },
      { x: 295, z: rail },
    ],
    4,
    night,
  );
  c.setLineDash([5, 7]);
  stroke(
    c,
    [
      { x: -221, z: rail },
      { x: 295, z: rail },
    ],
    2.2,
    aqua,
  );
  stroke(c, platforms, 2.37, "#ffc568");
  c.setLineDash([]);
  c.strokeStyle = "#b4b5aa";
  c.lineWidth = 1.8;
  c.beginPath();
  c.arc(186, 97, 26, 0, TAU);
  c.stroke();
  for (let i = 0; i < 8; i++) {
    const angle = (TAU * i) / 8;
    stroke(
      c,
      [
        { x: 186, z: 97 },
        { x: 186 + 26 * Math.sin(angle), z: 97 + 26 * Math.cos(angle) },
      ],
      1.65,
      "#8fa3ab",
    );
  }
  if (lens) {
    c.fillStyle = "#4098a9";
    c.fillRect(skyPond.x - 7, skyPond.z - skyPond.half, 18.73, 2 * skyPond.half);
    for (const [x, d, w] of [
      [-360.47, 2.28, 9],
      [-351.47, 4.35, 7.47],
      [-325.27, 5.32, 13.65],
    ]) {
      c.fillRect(x, skyPond.z - d, w, d * 2);
    }
    c.fillStyle = "#ef8f64";
    c.fillRect(skyPond.x - skyPond.bridge, skyPond.z - 8.11, skyPond.bridge * 2, 16.22);
    const colors = ["#78b66a", "#47896a", "#88bd69", "#d48077", "#f2acac", "#df9955", "#3da281"];
    for (const { x, z, radius, hue } of city.canopies) {
      if (Math.abs(x - lens.x) > lens.span * 0.5 + radius || Math.abs(z - lens.z) > lens.span * 0.5 + radius) continue;
      dot(c, x, z + 0.328, radius * 1.144, "#2a5056");
      dot(c, x, z, radius, colors[hue]);
    }
  }
  c.strokeStyle = "#ffffff13";
  c.lineWidth = 0.94;
  for (let j = -2200; j < centerX + side / 2; j += 100) {
    c.beginPath();
    c.moveTo(centerX - side / 2, j);
    c.lineTo(centerX + side / 2, j);
    c.stroke();
    c.beginPath();
    c.moveTo(j, centerZ - side / 2);
    c.lineTo(j, centerZ + side / 2);
    c.stroke();
  }
}
function pin(c: CanvasRenderingContext2D, id: number, selected: boolean, done: boolean, r: number) {
  const pt = destinations[id],
    audio = id < places.length;
  const station = id >= firstTransit && id < shopIndex ? transitStops[id - firstTransit] : null;
  const color = selected
    ? yellow
    : id >= sightIndex
      ? "#85ebca"
      : id >= shopIndex
        ? "#ff99b0"
        : station
          ? transitLines[station.line].ink
          : id >= firstBus
            ? "#ff956f"
            : done
              ? aqua
              : audio
                ? "#fff2cf"
                : "#75cfff";
  c.save();
  c.translate(pt.x, pt.z);
  c.scale(r, r);
  if (selected) {
    dot(c, 0, 0, 1.54, "#ffae2440");
    c.lineWidth = 0.098;
    c.strokeStyle = "#ffcc58";
    c.stroke();
  }
  dot(c, 0, 0.062, 1.13, night);
  dot(c, 0, 0, 0.967, color);
  c.lineCap = c.lineJoin = "round";
  if (done) {
    stroke(
      c,
      [
        { x: -0.5, z: 0.012 },
        { x: -0.151, z: 0.359 },
        { x: 0.523, z: -0.426 },
      ],
      0.235,
      night,
    );
  } else if (audio) {
    c.fillStyle = night;
    c.beginPath();
    c.roundRect(-0.638, -0.43, 1.276, 0.89, 0.11);
    c.fill();
    for (const j of [-1, 1]) dot(c, 0.283 * j, -0.077, 0.134, color);
    c.fillStyle = color;
    c.fillRect(-0.321, 0.241, 0.642, 0.241);
  } else if (id === places.length) {
    c.lineWidth = 0.127;
    c.strokeStyle = night;
    c.beginPath();
    c.arc(0, -0.073, 0.589, 0, TAU);
    c.stroke();
    stroke(
      c,
      [
        { x: -0.38, z: 0.6 },
        { x: 0, z: -0.113 },
        { x: 0.38, z: 0.6 },
      ],
      0.12,
      night,
    );
  } else if (id === places.length + 1) {
    stroke(
      c,
      [
        { x: -0.395, z: 0.481 },
        { x: 0, z: -0.604 },
        { x: 0.395, z: 0.481 },
      ],
      0.157,
      night,
    );
    stroke(
      c,
      [
        { x: -0.358, z: -0.174 },
        { x: 0.358, z: -0.174 },
      ],
      0.17,
      night,
    );
  } else if (id >= sightIndex) {
    c.fillStyle = night;
    c.beginPath();
    c.roundRect(-0.664, -0.375, 1.328, 0.884, 0.129);
    c.fill();
    c.fillRect(-0.346, -0.537, 0.648, 0.211);
    dot(c, 0.036, 0.047, 0.323, color);
    dot(c, 0.036, 0.047, 0.186, night);
    dot(c, -0.47, -0.192, 0.071, color);
  } else if (id >= shopIndex) {
    stroke(
      c,
      [
        { x: -0.214, z: 0.226 },
        { x: -0.214, z: -0.422 },
        { x: 0.485, z: -0.569 },
        { x: 0.485, z: 0.144 },
      ],
      0.165,
      night,
    );
    dot(c, -0.361, 0.336, 0.248, night);
    dot(c, 0.319, 0.207, 0.24, night);
  } else if (station) {
    c.fillStyle = night;
    c.beginPath();
    c.roundRect(-0.493, -0.529, 0.986, 0.939, 0.188);
    c.fill();
    c.fillStyle = color;
    c.fillRect(-0.336, -0.391, 0.672, 0.346);
    for (const d of [-1, 1]) {
      dot(c, d * 0.278, 0.166, 0.099, color);
      stroke(
        c,
        [
          { x: d * 0.237, z: 0.348 },
          { x: d * 0.444, z: 0.617 },
        ],
        0.12,
        night,
      );
    }
  } else if (id >= firstBus) {
    c.fillStyle = night;
    c.beginPath();
    c.roundRect(-0.554, -0.649, 1.108, 1.106, 0.152);
    c.fill();
    c.fillStyle = color;
    c.fillRect(-0.393, -0.463, 0.786, 0.393);
    for (const j of [-1, 1]) {
      dot(c, j * 0.309, 0.169, 0.082, color);
      c.fillStyle = night;
      c.fillRect(0.303 * j - 0.103, 0.372, 0.206, 0.247);
    }
  } else if (id >= places.length + padIndex) {
    for (const x of [-0.379, 0.379])
      stroke(
        c,
        [
          { x, z: -0.51 },
          { x, z: 0.51 },
        ],
        0.218,
        night,
      );
    stroke(
      c,
      [
        { x: -0.379, z: 0 },
        { x: 0.379, z: 0 },
      ],
      0.218,
      night,
    );
  } else if (id >= places.length + cableIndex) {
    stroke(
      c,
      [
        { x: -0.541, z: -0.397 },
        { x: 0.52, z: -0.591 },
      ],
      0.122,
      night,
    );
    c.fillStyle = night;
    c.fillRect(-0.113, -0.493, 0.226, 0.266);
    c.beginPath();
    c.roundRect(-0.567, -0.305, 1.134, 0.871, 0.182);
    c.fill();
    c.fillStyle = color;
    c.fillRect(-0.431, -0.173, 0.862, 0.349);
  } else if (id >= places.length + marinaIndex) {
    c.fillStyle = night;
    c.beginPath();
    c.moveTo(-0.706, -0.119);
    c.lineTo(0.692, -0.119);
    c.lineTo(0.389, 0.342);
    c.lineTo(-0.446, 0.342);
    c.fill();
    c.fillRect(-0.339, -0.511, 0.627, 0.376);
    stroke(
      c,
      [
        { x: -0.493, z: 0.544 },
        { x: 0.49, z: 0.544 },
      ],
      0.129,
      night,
    );
  } else {
    c.fillStyle = night;
    c.beginPath();
    c.roundRect(-0.51, -0.652, 1.02, 1.086, 0.17);
    c.fill();
    c.fillStyle = color;
    c.fillRect(-0.355, -0.477, 0.71, 0.341);
    for (const i of [-1, 1]) {
      dot(c, 0.265 * i, 0.174, 0.089, color);
      stroke(
        c,
        [
          { x: i * 0.205, z: 0.332 },
          { x: i * 0.444, z: 0.576 },
        ],
        0.109,
        night,
      );
    }
  }
  c.restore();
}
function flag(c: CanvasRenderingContext2D, p: Point, r: number, active: boolean) {
  c.save();
  c.translate(p.x, p.z);
  c.scale(r, r);
  const ink = active ? yellow : "#e9edf8";
  dot(c, 0, 0, 0.623, "#f8af2854");
  dot(c, 0, 0, 0.351, ink);
  c.lineWidth = 0.143;
  c.strokeStyle = night;
  c.stroke();
  c.fillStyle = ink;
  c.beginPath();
  c.moveTo(-0.109, 0);
  c.lineTo(-0.109, -2.146);
  c.lineTo(1.362, -1.66);
  c.lineTo(0.117, -1.142);
  c.lineTo(0.117, 0);
  c.closePath();
  c.fill();
  c.stroke();
  c.restore();
}
function arrow(c: CanvasRenderingContext2D, p: Point, yaw: number, size: number) {
  c.save();
  c.translate(p.x, p.z);
  c.rotate(yaw);
  c.scale(size, size);
  dot(c, 0, 0, 1.42, "#3dfff52d");
  c.beginPath();
  c.moveTo(0, -1.22);
  c.lineTo(0.893, 1.025);
  c.lineTo(0, 0.628);
  c.lineTo(-0.893, 1.025);
  c.closePath();
  c.fillStyle = "#42f3e7";
  c.fill();
  c.strokeStyle = night;
  c.lineWidth = 0.199;
  c.stroke();
  c.restore();
}
const lines = transitLines.map((q) => {
  const n = Math.ceil(q.length / 7.71);
  return Array.from({ length: n + 1 }, (_, i) => q.track((q.length * i) / n));
});
export const tabFor = (id: number) =>
  id < places.length ? 0 : id < firstBus ? 1 : id < shopIndex ? 2 : id < sightIndex ? 3 : 4;
const sightseeing = (id: number) => id >= sightIndex && id < mapPin;
const chartRadius = (width: number, span: number, touring: boolean) => {
  const r = span * Math.max(0.0167, 7.84 / (width || 574));
  return touring ? clamp(r, 3.8, span * 0.0364) : clamp(r, Math.min(9.61, span * 0.024), 57.7);
};
type Marker = Point & { id: number; count: number; extent: number };
export function sightMarkers(selected: number, radius: number) {
  const groups: Marker[] = [];
  if (selected < sightIndex || selected > mapPin) return groups;
  const add = (id: number) => {
    const q = destinations[id];
    let item: Marker = { id, x: q.x, z: q.z, count: 1, extent: 0 };
    for (;;) {
      const j = groups.findIndex((group) => dist(group, item) < (group.id === selected ? 2.97 : 2.483) * radius);
      if (j < 0) break;
      const a = groups.splice(j, 1)[0];
      const count = a.count + item.count;
      const p =
        a.id === selected
          ? a
          : item.id === selected
            ? item
            : {
                x: (a.x * a.count + item.x * item.count) / count,
                z: (a.z * a.count + item.z * item.count) / count,
              };
      item = {
        id: item.id === selected ? selected : a.id,
        x: p.x,
        z: p.z,
        count,
        extent: Math.max(a.extent + dist(a, p), item.extent + dist(item, p)),
      };
    }
    groups.push(item);
  };
  if (selected < mapPin) add(selected);
  for (let i = sightIndex; i < mapPin; i++) if (i !== selected) add(i);
  return groups;
}
function sightCount(c: CanvasRenderingContext2D, group: Marker, r: number) {
  const { x, z, count } = group;
  dot(c, x, z, r * 1.226, night);
  dot(c, x, z, r * 1.094, "#85ebca");
  dot(c, x, z, r * 0.911, "#20505c");
  c.fillStyle = "#e6fff4";
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.font = "bold " + (count < 10 ? 1.384 : 1.029) * r + "px Arial, sans-serif";
  c.fillText(String(count), x, z + r * 0.081);
}
const labels = [
  [1075, -810],
  [1265, 321],
  [1088, 1124],
  [1136, -81],
  [1876, -1114],
  [2464, -1113],
  [1637, -617],
  [2458, -608],
  [2733, -564],
  [1758, -144],
  [1513, 48],
  [2165, -264],
  [2031, -94],
  [2583, -152],
  [2347, -66],
  [3111, -731],
  [1886, 455],
  [2023, 533],
  [1568, 526],
  [2367, 648],
  [2561, 634],
  [3116, -127],
  [1559, 812],
  [1823, 881],
  [2163, 965],
  [2443, 926],
  [2716, 1033],
  [3106, 898],
  [1783, 1213],
  [-713, -1599],
  [-501, -1204],
  [-583, -969],
  [39, -1377],
  [521, -1023],
  [526, -1440],
  [83, -1034],
  [-826, 590],
  [620, 568],
  [988, 406],
  [-168, -296],
  [-316, -149],
  [-191, -71],
  [-76, -156],
  [-120, 12],
  [-192, 266],
  [-340, 229],
  [209, -303],
  [226, -150],
  [315, 139],
  [-23, 132],
  [183, 221],
  [-884, -367],
  [-520, -628],
  [-250, -722],
  [227, -682],
  [499, -749],
  [184, 399],
  [683, 516],
  [843, -423],
  [461, -98],
  [-528, 556],
  [-812, 421],
  [-72, -658],
  [-563, 716],
  [751, 604],
  [267, 733],
  [-253, 1298],
  [-152, 795],
  [142, 1006],
  [186, 1225],
  [523, 1049],
  [438, 1355],
  [53, 1382],
];
export function drawMap(
  canvas: HTMLCanvasElement,
  chart: MapBackground,
  sim: Simulation,
  yaw: number,
  mini: boolean,
  selected = -1,
  preview?: Point[],
  view: Frame = overview(),
  touring = sightseeing(selected),
) {
  const c = canvas.getContext("2d")!,
    n = canvas.width;
  c.save();
  c.fillStyle = sea;
  c.fillRect(0, 0, n, n);
  c.translate(n / 2, n / 2);
  const flying = sim.flying || sim.gliding;
  const size = n / (mini ? (flying ? 638 : 187) : view.span);
  const scale = mini ? (flying ? 3.412 : 1) : view.span / 882;
  c.scale(size, size);
  if (mini) {
    c.rotate(-yaw);
    c.translate(-sim.p.x, -sim.p.z);
  } else c.translate(-view.x, -view.z);
  if (!mini && view.span <= 768) {
    c.save();
    paintMap(c, sim.city, view);
    c.restore();
  } else chart.draw(c, sim.city, mini ? sim.p : view, mini ? (Math.SQRT2 * n) / size : view.span);
  const loop = sim.trip === "bus" || (selected >= firstBus && selected < firstTransit);
  const service =
    sim.trip === "transit"
      ? sim.transit.current.line
      : selected >= firstTransit && selected < shopIndex
        ? transitStops[selected - firstTransit].line
        : -1;
  for (let i = 0; i < lines.length; i++) {
    const highlight = service === i;
    if (!highlight && mini && sim.p.x < 890) continue;
    const route = lines[i];
    stroke(c, route, (highlight ? 6.33 : 3.67) * scale, "#193652");
    stroke(
      c,
      route,
      (highlight ? 3.826 : 1.661) * scale,
      highlight ? transitLines[i].ink : i === 0 ? "#c28766" : "#81aeca",
    );
    if (highlight || mini) {
      const { x, z } = sim.transit.lines[i].center;
      dot(c, x, z, 5.81 * scale, "#15223b");
      dot(c, x, z, 3.688 * scale, "#fff2bd");
    }
  }
  if (loop) {
    const route = [...cityLoop, cityLoop[0]];
    stroke(c, route, (mini ? 6 : 8.541) * scale, "#562d36");
    stroke(c, route, (mini ? 3.296 : 5.35) * scale, "#ff8054");
    for (const car of sim.traffic.cars)
      if (car.service) {
        dot(c, car.p.x, car.p.z, (mini ? 3.7 : 5.47) * scale, "#572e3b");
        dot(c, car.p.x, car.p.z, (mini ? 2.5 : 3.46) * scale, "#fff1cd");
      }
  }
  const line =
    sim.gliding && (mini || !preview?.length)
      ? sim.glider.path
      : mini && (sim.trip === "bus" || sim.trip === "transit" || sim.visiting)
        ? []
        : (preview ?? sim.route.path);
  stroke(c, line, (mini ? 6.39 : 10) * scale, "#11284ca6");
  stroke(c, line, (mini ? 3.862 : 6.1) * scale, yellow);
  if (sim.gliding && sim.glider.target) {
    const { x, z } = sim.glider.target;
    dot(c, x, z, 7.261 * scale, "#0c365b");
    dot(c, x, z, 5.216 * scale, "#7cfff6");
  }
  const width = mini ? n : canvas.clientWidth || 574;
  const radius = mini ? 8.45 * scale : chartRadius(width, view.span, touring);
  const category = tabFor(selected);
  const groups = mini || !touring ? [] : sightMarkers(selected, radius);
  const large = (id: number) =>
    mini ||
    (touring
      ? id >= sightIndex
      : (id < sightIndex || view.span <= 579) && (view.span < 1252 || selected === mapPin || tabFor(id) === category));
  if (!mini) {
    const font = clamp(view.span * Math.max(0.0159, 10.13 / width), Math.min(10.37, view.span * 0.024), 74);
    const boxes: { x: number; z: number; span: number }[] = [];
    c.font = "bold " + font + "px Arial, sans-serif";
    c.textAlign = "center";
    c.textBaseline = "middle";
    if (touring && view.span <= 768) {
      const textHeight = Math.max(10.7 / width, 0.0187) * view.span;
      c.font = "bold " + textHeight + "px Arial, sans-serif";
      c.lineJoin = "round";
      const sorted = groups
        .slice()
        .sort((a, b) => (a.id === selected ? -1 : b.id === selected ? 1 : dist(a, view) - dist(b, view)));
      for (const g of sorted) {
        const active = g.id === selected;
        if (!active && g.count > 1) continue;
        if (Math.abs(g.x - view.x) > view.span * 0.493 || Math.abs(g.z - view.z) > view.span * 0.493) continue;
        const text = destinations[g.id].name;
        const span = c.measureText(text).width * 0.5;
        const gap = (active ? 2.304 : 1.664) * radius;
        const v = gap + textHeight * 0.5,
          u = gap + span;
        for (const [x, z] of [
          [g.x, g.z + v],
          [g.x, g.z - v],
          [g.x + u, g.z],
          [g.x - u, g.z],
        ]) {
          if (
            Math.abs(x - view.x) + span > view.span * 0.481 ||
            Math.abs(z - view.z) + textHeight * 0.65 > view.span * 0.478
          )
            continue;
          if (
            x + span - view.x > view.span * 0.5 - (46 * view.span) / width &&
            (z - view.z > view.span * 0.5 - (130 * view.span) / width ||
              view.z - z > view.span * 0.5 - (47 * view.span) / width)
          )
            continue;
          if (
            x - span - view.x < -0.18 * view.span &&
            z - view.z > view.span * 0.5 - Math.max(0.089 * view.span, (58 * view.span) / width)
          )
            continue;
          if (
            groups.some(
              (q) =>
                q !== g &&
                Math.abs(x - q.x) < span + radius * 1.5 &&
                Math.abs(z - q.z) < radius * 1.65 + textHeight * 0.5,
            )
          )
            continue;
          if (
            boxes.some((q) => Math.abs(x - q.x) < span + q.span + textHeight && Math.abs(z - q.z) < textHeight * 1.75)
          )
            continue;
          if (Math.abs(x - sim.p.x) < span + radius * 1.3 && Math.abs(z - sim.p.z) < 1.95 * radius) continue;
          boxes.push({ x, z, span });
          c.strokeStyle = "#10223a";
          c.lineWidth = 0.291 * textHeight;
          c.strokeText(text, x, z);
          c.fillStyle = active ? "#ffda65" : "#bbfff1";
          c.fillText(text, x, z);
          break;
        }
      }
    }
    const seen = new Set<string>();
    for (const [x, z] of labels) {
      if (Math.abs(x - view.x) > view.span * 0.49 || Math.abs(z - view.z) > view.span * 0.493) continue;
      const text =
        z === 221
          ? "H I B I K I   B A Y"
          : z === 399
            ? "BAY BRIDGE"
            : z === 556
              ? "CORAL BEACH"
              : z === 733
                ? "S O U T H   C H A N N E L"
                : district(x, z).toUpperCase();
      if (seen.has(text)) continue;
      const span = c.measureText(text).width / 2;
      if (Math.abs(x - view.x) + span > view.span * 0.5) continue;
      if (
        destinations.some(
          (q, i) =>
            large(i) && Math.abs(x - q.x) < span + radius * 1.3 && Math.abs(z - q.z) < radius * 1.21 + font * 0.58,
        )
      )
        continue;
      if (boxes.some((q) => Math.abs(x - q.x) < span + q.span + font && Math.abs(z - q.z) < font * 1.758)) continue;
      if (Math.abs(x - sim.p.x) < span + radius && Math.abs(z - sim.p.z) < radius * 1.6) continue;
      boxes.push({ x, z, span });
      c.strokeStyle = "#122342bd";
      c.lineWidth = 0.29 * font;
      c.strokeText(text, x, z);
      c.fillStyle = "#f1f0e6";
      c.fillText(text, x, z);
      seen.add(text);
    }
  }
  for (let i = destinations.length - 1; i >= 0; i--) {
    if (i === selected) continue;
    const q = destinations[i];
    if (
      !mini &&
      (Math.abs(q.x - view.x) > view.span * 0.5 + radius * 2 || Math.abs(q.z - view.z) > view.span * 0.5 + radius * 2)
    )
      continue;
    if (i >= sightIndex) {
      if (!mini && touring) continue;
      if (mini && i !== sim.route.target && (flying || dist(sim.p, destinations[i]) > 136)) continue;
      if (!mini && !touring && view.span > 579) continue;
    }
    if (mini && sim.gliding) continue;
    if (mini && sim.flying && i !== sim.route.target && (i < places.length + padIndex || i >= firstBus)) continue;
    if (large(i))
      pin(
        c,
        i,
        i === sim.route.target && mini,
        sim.collected.has(i),
        mini || tabFor(i) === category ? radius : radius * 0.792,
      );
    else {
      const { x, z } = destinations[i];
      if (
        !(touring
          ? groups.some((g) => dist(g, q) < radius * 1.841) || view.span < 413
          : destinations.some((q, j) => large(j) && Math.hypot(x - q.x, z - q.z) < radius * 1.63))
      ) {
        dot(c, x, z, radius * 0.338, night);
        dot(c, x, z, radius * 0.233, ["#fff2cf", "#75cfff", "#ff956f", "#ff99b0", "#85ebca"][tabFor(i)]);
      }
    }
  }
  for (const g of groups) {
    if (g.id === selected) continue;
    if (g.count > 1) sightCount(c, g, radius);
    else pin(c, g.id, false, false, radius);
  }
  if (sim.route.pin && selected !== mapPin) flag(c, sim.route.pin, radius, mini);
  if (!mini && selected === mapPin && line.length) flag(c, line[line.length - 1], radius, true);
  else if (!mini && selected >= 0 && selected < mapPin)
    pin(c, selected, true, sim.collected.has(selected), radius * 1.164);
  arrow(
    c,
    sim.p,
    sim.trip === "none" ? sim.yaw : yaw,
    mini ? 8.49 * scale : Math.max(Math.min(8.6, view.span * 0.024), scale * 13.67),
  );
  if (!mini) {
    c.restore();
    c.save();
    const distance = view.span > 1368 ? 200 : view.span > 762 ? 100 : view.span > 296 ? 50 : 20;
    const length = distance * size;
    c.fillStyle = "#17253d99";
    c.fillRect(n * 0.027, n * 0.92, length + n * 0.128, n * 0.055);
    c.fillStyle = "#fff4db";
    c.fillRect(n * 0.043, n * 0.944, length, n * 0.006);
    c.font = "bold " + n * 0.022 + "px Arial, sans-serif";
    c.textAlign = "left";
    c.textBaseline = "middle";
    c.fillText(distance + " m", length + n * 0.056, n * 0.947);
  }
  c.restore();
}
export function mapHit(
  canvas: HTMLCanvasElement,
  clientX: number,
  clientY: number,
  view: Frame,
  current?: Point,
  selected = -1,
  touring = sightseeing(selected),
) {
  const box = canvas.getBoundingClientRect();
  const x = view.x + ((clientX - box.left) / box.width - 0.5) * view.span,
    z = view.z + ((clientY - box.top) / box.height - 0.5) * view.span;
  let pick = -1,
    d = Math.max(Math.min(15, view.span * 0.034), view.span * 0.027, (15 * view.span) / box.width);
  const r = chartRadius(canvas.clientWidth, view.span, touring);
  const groups = touring ? sightMarkers(selected, r) : [];
  let zoom: Frame | undefined;
  for (const g of groups) {
    const distance = Math.hypot(g.x - x, g.z - z);
    if (distance >= d) continue;
    d = distance;
    pick = g.id;
    zoom = g.count > 1 ? frame(g.x, g.z, Math.min(view.span * 0.51, g.extent * 3.06)) : undefined;
  }
  if (pick >= 0 && d < r * 1.38) return { id: pick, point: { x, z }, zoom };
  destinations.forEach((q, i) => {
    if (groups.length && (view.span < 413 || i >= sightIndex || groups.some((g) => dist(q, g) < r * 1.841))) return;
    if (i >= sightIndex && !touring && view.span > 579) return;
    const main = selected < 0 || selected === mapPin || tabFor(i) === tabFor(selected);
    const s = Math.hypot(q.x - x, q.z - z) * (main ? 1 : view.span > 1252 ? 1.86 : 1.103);
    if (s < d) {
      d = s;
      pick = i;
      zoom = undefined;
    }
  });
  if (current && Math.hypot(current.x - x, current.z - z) < d) {
    pick = mapPin;
    zoom = undefined;
  }
  return { id: pick, point: { x, z }, zoom };
}
