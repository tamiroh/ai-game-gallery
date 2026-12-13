import { greens } from "./links";
import { bluffs } from "./headlands";
import { pathsOfKeys } from "./keywalk";
import { centerCourt } from "./tennis";
import { track } from "./circuit";
import { cycleRoutes } from "./cycleway";
import { mariner } from "./fishing";
import { platforms as transitStops, transitLines } from "./transit";
import { civicSites, foothills, river } from "./eastbank";
import { tropics } from "./visits";
import { keep } from "./canal";
import {
  grid,
  ballpark,
  bandstand,
  highlands,
  lake,
  rim,
  clamp,
  type City,
  district,
  places,
  rail,
  type Point,
  shore,
  TAU,
} from "./map";
import { turbines } from "./water";
import { platforms } from "./cable";
import { cityLoop } from "./cityloop";
import { destinations, mapPin, shopIndex, firstTransit, firstBus, marinaIndex, cableIndex, padIndex } from "./guide";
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
const scale = 0.75;
export interface Frame extends Point {
  span: number;
}
export function frame(x: number, z: number, span: number): Frame {
  span = clamp(span, 366, side);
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
  for (const k of pathsOfKeys) {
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
export function mapBackground(city: City) {
  const chart = document.createElement("canvas");
  chart.width = chart.height = side * scale;
  const c = chart.getContext("2d")!;
  c.scale(scale, scale);
  c.translate(side / 2 - centerX, side / 2 - centerZ);
  c.lineCap = c.lineJoin = "round";
  c.fillStyle = sea;
  c.fillRect(centerX - side / 2, centerZ - side / 2, side, side);
  for (let i = centerZ - side / 2; i < centerZ + side / 2; i += 19) {
    for (let j = centerX - side / 2; j < centerX + side / 2; j += 47) {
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
    for (const b of shore) c.fillRect(b.x - b.w / 2 - edge, b.z - b.d / 2 - edge, b.w + edge * 2, b.d + edge * 2);
  }
  eastMap(c);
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
  c.fillRect(40, 1005, 164, 98);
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
  c.ellipse(213, 1349, 26, 18, 0, 0, TAU);
  c.fillStyle = "#4faeb8";
  c.fill();
  c.fillStyle = "#93645c";
  c.fillRect(-12, 1398, 295, 51);
  c.fillStyle = "#b69167";
  c.fillRect(115, 1280, 20, 159);
  for (const lane of city.promenades) {
    const [a, b] = lane.points;
    if (a.x < 2816 && b.x < 2816) continue;
    stroke(c, lane.points, Math.max(3.12, lane.width * 1.578), "#ceac87");
  }
  for (const p of city.streets) stroke(c, p.points, p.major ? 10.84 : 7.134, p.major ? road : "#93acb9");
  for (const b of city.footprints) {
    c.fillStyle = "#30445f";
    c.fillRect(b.x - b.w / 2, b.z - b.d / 2, b.w, b.d);
  }
  for (const b of city.blocks) {
    if (!b.lots.length) {
      c.fillStyle = b.kind === "plaza" || b.kind === "lantern" ? "#8d7065" : grass;
      c.beginPath();
      c.roundRect(b.x - 29, b.z - 29, 58, 58, 4);
      c.fill();
    }
    for (const { x, z, w, d, levels } of b.lots) {
      c.fillStyle = levels > 7 ? "#2e435d" : "#334e66";
      c.fillRect(x - w / 2, z - d / 2, w, d);
    }
  }
  for (const [a, b] of city.ways) {
    const major = a.z === b.z ? a.z === 34 || a.z === -114 : a.x === -4 || a.x === 226;
    stroke(c, [a, b], major ? 9.3 : 6.3, major ? road : "#92a6af");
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
  return chart;
}
function pin(c: CanvasRenderingContext2D, id: number, selected: boolean, done: boolean, r: number) {
  const pt = destinations[id],
    audio = id < places.length;
  const station = id >= firstTransit && id < shopIndex ? transitStops[id - firstTransit] : null;
  const color = selected
    ? yellow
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
export const tabFor = (id: number) => (id < places.length ? 0 : id < firstBus ? 1 : id < shopIndex ? 2 : 3);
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
  chart: HTMLCanvasElement,
  sim: Simulation,
  yaw: number,
  mini: boolean,
  selected = -1,
  preview?: Point[],
  view: Frame = overview(),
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
  c.drawImage(chart, centerX - side / 2, centerZ - side / 2, side, side);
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
  const radius = mini ? 8.45 * scale : clamp(view.span * Math.max(0.0167, 7.84 / width), 9.61, 57.7);
  const category = tabFor(selected);
  const large = (id: number) => mini || view.span < 1252 || selected === mapPin || tabFor(id) === category;
  if (!mini) {
    const font = clamp(view.span * Math.max(0.0159, 10.13 / width), 10.37, 74);
    const boxes: { x: number; z: number; span: number }[] = [];
    c.font = "bold " + font + "px Arial, sans-serif";
    c.textAlign = "center";
    c.textBaseline = "middle";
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
      if (!destinations.some((q, j) => large(j) && Math.hypot(x - q.x, z - q.z) < radius * 1.63)) {
        dot(c, x, z, radius * 0.338, night);
        dot(c, x, z, radius * 0.233, ["#fff2cf", "#75cfff", "#ff956f", "#ff99b0"][tabFor(i)]);
      }
    }
  }
  if (sim.route.pin && selected !== mapPin) flag(c, sim.route.pin, radius, mini);
  if (!mini && selected === mapPin && line.length) flag(c, line[line.length - 1], radius, true);
  else if (!mini && selected >= 0 && selected < mapPin)
    pin(c, selected, true, sim.collected.has(selected), radius * 1.164);
  arrow(c, sim.p, sim.trip === "none" ? sim.yaw : yaw, mini ? 8.49 * scale : Math.max(8.6, scale * 13.67));
  if (!mini) {
    c.restore();
    c.save();
    const distance = view.span > 1368 ? 200 : view.span > 762 ? 100 : 50;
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
) {
  const box = canvas.getBoundingClientRect();
  const x = view.x + ((clientX - box.left) / box.width - 0.5) * view.span,
    z = view.z + ((clientY - box.top) / box.height - 0.5) * view.span;
  let pick = -1,
    d = Math.max(15, view.span * 0.027, (15 * view.span) / box.width);
  destinations.forEach((q, i) => {
    const main = selected < 0 || selected === mapPin || tabFor(i) === tabFor(selected);
    const s = Math.hypot(q.x - x, q.z - z) * (main ? 1 : view.span > 1252 ? 1.86 : 1.103);
    if (s < d) {
      d = s;
      pick = i;
    }
  });
  if (current && Math.hypot(current.x - x, current.z - z) < d) pick = mapPin;
  return { id: pick, point: { x, z } };
}
