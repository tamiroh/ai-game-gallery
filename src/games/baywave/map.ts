import { bower } from "./wedding-peal";
import { nearLoop, loopHeight } from "./coral-path";
import { atDiner } from "./soda-sites";
import { coastalShelter } from "./coast-walk";
import { shelteredSquare } from "./square-sites";
import { hotelDoor, inPrism } from "./prism-plan";
import { deckSlope, lanternPond } from "./lantern-pond";
import { pierAt, pierHeight, marinas } from "./pier-access";
import { workshops, workshopAt, workshopWalls, type Workshop } from "./workshops";
import { cycleRise, rampStep } from "./cycleway";
import { nearBeacon, grade, promenadeStep } from "./beacon-path";
import { rosa } from "./rosa";
import { waterWalk } from "./sunrise";
import { foundry, wisteria, loftHeight, loft, loftSlope } from "./machine";
import { eastRecordings, tropics, crownTower } from "./visits";
import { eastDistrict, eastHeight, eastShore, onPromenade } from "./eastbank";
import type { Stoplight } from "./crossroads";
import type { Courtyard } from "./court-walks";

export const TAU = Math.PI * 2;
export const clamp = (n: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, n));
export const mix = (a: number, b: number, t: number) => a + t * (b - a);
export const approach = (a: number, b: number, rate: number, dt: number) => mix(a, b, 1 - Math.exp(-rate * dt));
export const wrap = (a: number) => a - TAU * Math.floor(a / TAU + 0.5);
export const smooth = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
export function dice(seed: number) {
  return () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
}
export type Point = { x: number; z: number; under?: boolean };
export type GroundPoint = Point & { ascent?: boolean; overpass?: boolean };
export type Region = Point & { w: number; d: number };
export const dist = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.z - b.z);
export const xs = [-374, -300, -226, -152, -78, -4, 78, 152, 226, 300, 374];
export const zs = [-336, -262, -188, -114, -40, 34, 108, 182, 256, 330];
export const crossings = [-262, -114, 34];
export const canalBridges = [-686, -482, ...crossings];
export const span = { left: -102, right: 556, z: 443, deck: 21.06 };
export const tower = { x: 131, z: -67 };
export const lockStops = [-305, -159];
export const footbridges = [-377, -183];
export const footbridgeDistance = (z: number) => Math.min(Math.abs(z - footbridges[0]), Math.abs(z - footbridges[1]));
export const millsSite = { x: -626, z: -492, length: 12 };
export const cinemaCourt = { x: 440.5, z: -423.5, screen: -21.47, length: 48 };
export const allotment = { x: 773.381, z: 490.516 };
export const irrigation = [
  { x: -450.768, z: 5.502 },
  { x: -450.739, z: 26.542 },
  { x: -450.743, z: 51.115 },
  { x: allotment.x - 14.317, z: allotment.z - 4.422 },
  { x: allotment.x + 14.317, z: allotment.z + 4.422 },
];
export const watering = (hour: number, wet: number) =>
  (smooth(5.871, 6.056, hour) * smooth(9.139, 8.96, hour) + smooth(15.393, 15.547, hour) * smooth(18.67, 18.41, hour)) *
  smooth(0.253, 0.031, wet);
export const civicHalls = [
  { x: 173, z: -536 },
  { x: 453, z: -546 },
];
export const stage = { x: -189, z: -87 };
export const rail = -46.5;
export const stops = [-189, -41, 113, 263];
export const spawn = { x: -4.217, z: 238 };
export const shrineDeck = {
  x: -337,
  z: -225,
  level: 2.104,
  steps: -5.21,
  edge: -11.52,
  back: -24.37,
  rail: 7.21,
  gap: 4.23,
};
export function shrineHeight(x: number, z: number) {
  const q = shrineDeck;
  const dx = Math.abs(x - q.x),
    dz = z - q.z;
  if (dz > q.steps || dz < q.back || dx > q.rail || (dx > q.gap && dz > q.edge)) return 0;
  return q.level * Math.min(1, (q.steps - dz) / (q.steps - q.edge));
}
export const signalHouse = {
  x: 680.731,
  z: 1017.663,
  height: 5.662,
  back: -11.58,
  lip: -2.136,
  inner: 7.393,
  outer: 12.814,
  foot: 11.894,
  sweep: 6.4,
};
export const radarEchoes = [1, 2, 6, 9, 11, 16, 21, 23, 26, 30, 31].map((i) => {
  const angle = (i * TAU) / 36,
    radius = 0.492 + 0.816 * Math.abs(Math.sin(i * 3.454));
  return {
    x: radius * Math.sin(angle),
    y: radius * Math.cos(angle),
    delay: signalHouse.sweep * (1 - i / 36),
    amber: i % 3 === 0,
  };
});
export function signalSlope(v: number) {
  const q = signalHouse,
    t = clamp((q.foot - v) / (q.foot - q.lip)),
    r = 0.078;
  const edge = Math.min(t, 1 - t);
  const d = edge < r ? (edge * edge) / (2 * r) : edge - r * 0.5;
  return q.height * (t < 0.5 ? d / (1 - r) : 1 - d / (1 - r));
}
export function signalHeight(x: number, z: number) {
  const q = signalHouse,
    u = Math.abs(x - q.x),
    v = z - q.z;
  if (u > q.outer || v < q.back || v > q.foot || (u < q.inner && v > q.lip)) return 0;
  return signalSlope(v);
}
export const drill = { x: 854.276, z: -523.5, rise: 2.436, edge: 2.648, half: 2.174, steps: 10.632, end: 11.281 };
export function drillSlope(v: number) {
  const q = drill;
  if (v < 0) return q.rise * clamp((v + q.steps) / (q.steps - q.edge));
  const t = clamp((v - q.edge) / (q.end - q.edge));
  const bend = t < 0.127 ? (t * t) / (2 * 0.127) : t > 0.759 ? 0.816 - (1 - t) ** 2 / (2 * 0.241) : t - 0.0635;
  return q.rise * (1 - bend / 0.816);
}
export function drillHeight(x: number, z: number) {
  if (Math.abs(x - drill.x) >= drill.half) return 0;
  const v = z - drill.z;
  if (v <= -drill.steps || v >= drill.end) return 0;
  return drillSlope(v);
}
export const skyPond = { x: -337, z: 305.61, y: 20.078, half: 7.21, bridge: 2.381 };
export const merry = { x: 224, z: 92 };
export const wheel = { x: 186, z: 97 };
export const wheelAngle = -0.67;
export const wheelRadius = 32;
const region = (west: number, north: number, east: number, south: number): Region => ({
  x: (west + east) * 0.5,
  z: (north + south) * 0.5,
  w: east - west,
  d: south - north,
});
export const lumina = { x: 538, z: 107, rise: 2.576, ramps: [-18, 17] };
const linerDeck = [
  region(529, 76, 547, 138),
  region(531, 73, 545, 76),
  region(531, 138, 545, 143),
  region(534, 143, 542, 147),
  ...lumina.ramps.map((d) => region(547, lumina.z + d - 3, 556, lumina.z + d + 3)),
];
export const pierWalk = region(-570, 666, -556, 753);
export const pierHead = region(-594, 752, -532, 778);
export const grid = { west: -1088, north: -1792, width: 4672, depth: 4160 };
export const redBridge = { x: -152, half: 11, start: 648, end: 994, top: 31.24 };
export const breakwater = region(-342, 994, 706, 1398);
export const lagoon = { x: 613, z: 562 };
export const cape = { x: -855, z: 575 };
export const islandAir = { x: -16.416, z: 1213.966 };
export const glassWorks = { x: 87.747, z: 1182.732, period: 16, furnace: -2.931, mouth: -1.804, reach: 1.668 };
export const sunfin = { x: -16.416, z: 1152.14 };
export const stadiumAir = { x: 606.266, z: 1228.505 };
export const teamStore = { x: 451.599, z: 1079.218 };
export const ballpark = { x: 472, z: 1252 };
export const bandstand = { x: 59, z: 1349 };
export const wharf = { x: 125, z: 1421 };
export const viewingDecks = [5.071, 263.216].map((x) => ({ x, z: 1433.327 }));
export const festival = region(-12, 1398, 283, 1449);
export function festivalEntrance(x: number, z: number, w = 0, d = 0) {
  if (z < 1282 || z > 1396 || x < -42 || x > 289) return false;
  if (z < 1288) return [7, 59, 111, 125, 161, 213, 265].some((u) => Math.abs(x - u) < 3.27 + w * 0.5);
  return x > 283 && [1304, 1349, 1388].some((v) => Math.abs(z - v) < 3.116 + d * 0.5);
}
export const fireStation = { x: -185.111, z: 1372.613 };
export const exercise = { x: -224.56, z: 1373.69 };
export const fireboat = { x: -210, z: 1461, side: 7, bridges: [-14, 13] };
export const rescuePier = [region(-216, 1398, -204, 1434), region(-246, 1434, -174, 1450)];
export const rescueDeck = [
  ...fireboat.bridges.map((dx) => region(fireboat.x + dx - 3, 1450, fireboat.x + dx + 3, 1454)),
  region(-233, 1454, -193, 1468),
  region(-193, 1455, -190, 1467),
  region(-190, 1457, -187, 1465),
  region(-187, 1459, -185, 1463),
];
export const crossingDeck = region(
  redBridge.x - redBridge.half,
  redBridge.start,
  redBridge.x + redBridge.half,
  redBridge.end,
);
export const highlands = region(-892, -1696, 700, -882);
export const lake = { x: 16, z: -1378, rx: 239, rz: 166, level: 42.21 };
export const boatRamp = { x: -37, z: -1198 };
export const gate = { x: -27, z: -1271, direction: -0.241 };
export const swanStart = { x: boatRamp.x, z: -1222 };
export const shrineIslet = { x: -74, z: -1361, r: 17 };
export const starHill = { x: -676, z: -1491, y: 149.6 };
export const leafHouse = { x: 521, z: -1448 };
export const springs = { x: -481, z: -1215 };
export const surface = (t: number) =>
  1 + 0.058 * Math.sin(4 * t + 0.71) + 0.037 * Math.cos(7 * t + 2.018) + 0.024 * Math.sin(11 * t - 0.831);
export function rim(t: number, r = 1) {
  const scale = surface(t) * r;
  return { x: lake.x + lake.rx * scale * Math.sin(t), z: lake.z + lake.rz * scale * Math.cos(t) };
}
export function lakeRadius(x: number, z: number) {
  const dx = (x - lake.x) / lake.rx,
    dz = (z - lake.z) / lake.rz;
  return Math.hypot(dx, dz) / surface(Math.atan2(dx, dz));
}
export const outer = [
  highlands,
  region(-1050, -708, -390, 346),
  region(-892, -882, -390, -708),
  region(-390, -882, 12, -352),
  region(62, -882, 390, -352),
  region(12, -882, 62, -756),
  region(390, -776, 1050, 50),
  region(390, -882, 700, -776),
  region(556, 50, 1026, 590),
  region(652, 590, 941, 658),
  region(-888, 346, -102, 648),
  region(-797, 648, -265, 706),
  region(span.left, span.z - 12, span.right, span.z + 12),
  crossingDeck,
  breakwater,
  festival,
];
export const core = [
  { x: -189, z: -3, w: 402, d: 698 },
  { x: 226, z: -151, w: 328, d: 402 },
  { x: 192, z: 93, w: 122, d: 86 },
  { x: 333, z: 78, w: 114, d: 56 },
  { x: 70, z: 330, w: 116, d: 21 },
  { x: 137, z: 330, w: 42, d: 42 },
  ...canalBridges.map((z) => ({ x: 37, z, w: 50, d: 20 })),
];
export const shore = [
  ...core,
  ...linerDeck,
  ...rescuePier,
  ...rescueDeck,
  ...outer,
  pierWalk,
  pierHead,
  ...eastShore,
  ...footbridges.map((z) => ({ x: 37, z, w: 50, d: 8 })),
];
export function inside(p: Point, r: Region, radius = 0) {
  return Math.abs(p.x - r.x) <= r.w / 2 + radius && Math.abs(p.z - r.z) <= r.d / 2 + radius;
}
export const marineAir = { x: 606.271, z: 170.391 };
export const harborAir = { x: 440.376, z: -96.648 };
export function engineAngle(time: number) {
  const q = (TAU * time) / 16;
  return 8 * (q - 0.606 * Math.sin(q));
}
export const portHalls = [
  { x: -210, z: 1184 },
  { x: -96, z: 1184 },
  { x: -210, z: 1301 },
  { x: -96, z: 1301 },
];
export const shipLift = {
  x: -315.483,
  z: 1052.372,
  welds: [
    [0.635, 1.878],
    [4.819, 1.17],
    [7.519, 2.198],
    [11.911, 1.727],
  ],
};
export const boatworks = { x: 614.083, z: 62.579 };
export const yachtPond = { x: 581.414, z: 68.725 };
export const freewheel = { x: 758.776, z: 298.817 };
export const pizzeria = { x: 779.842, z: 601.634 };
export const pizzaRhythm = {
  period: 16,
  lift: 0.991,
  tosses: [
    { at: 0, flight: 0.933 },
    { at: 3.37, flight: 0.816 },
    { at: 6.51, flight: 0.788 },
    { at: 9.643, flight: 0.912 },
    { at: 13.06, flight: 0.75 },
  ],
};
export const windOrgan = { x: 675, z: 629 };
export const rollerRink = { x: 791.344, z: 176.614 };
export const rookery = {
  x: 253.731,
  z: 1040.922,
  spacing: 9.277,
  ledge: 0.552,
  period: 16,
  shift: 6.851,
  enter: 3.494,
  leave: 11.497,
  calls: [
    [0.921, 0.731, 343],
    [5.585, 0.434, 471],
    [6.299, 0.661, 365],
    [13.42, 0.564, 397],
    [14.221, 0.486, 451],
  ],
};
export const whaleHall = { x: rookery.x, z: 1079.421 };
export const domePools = [47, 197].flatMap((x) => [1023, 1054, 1085].map((z) => ({ x, z })));
export const splashCourt = { x: 579, z: -113.955 };
export const opal = { x: 435.54, z: -262.16 };
export const cloudliner = { x: 836, z: -612 };
export const departureGate = { x: 853.138, z: -194.174 };
export const shuttle = { x: 860.267, z: departureGate.z };
export const inShuttle = (x: number, z: number) => Math.abs(x - shuttle.x) < 1.871 && Math.abs(z - shuttle.z) < 7.218;
export const auroraHall = { x: 2573, z: -55.46 };
export const rotorAngle = (t: number, i: number) =>
  (i % 2 ? -1 : 1) * ((t * TAU) / 3.2 + 0.288 * Math.sin(t * Math.PI * 0.25)) + 0.559 * i;
export const bunnyLane = { x: -441.267, z: 345.336 };
export const roseCourt = { x: 1682, z: 41.733 };
export function sheltered(p: Point) {
  const wing = Math.abs(Math.abs(p.x - crownTower.x) - 78);
  return (
    (wing < 16.25 &&
      ((p.z > -19.098 && p.z < 7.441 && wing < 14.35) ||
        (p.z > 7.441 && p.z < 12.336 && wing < 6.752) ||
        Math.abs(p.z + 14.04) < 3.525)) ||
    atDiner(p.x, p.z) ||
    shelteredSquare(p) ||
    coastalShelter(p) ||
    (Math.abs(p.x - wisteria.x) < wisteria.half && Math.abs(p.z - wisteria.z) < wisteria.depth) ||
    dist(p, roseCourt) < 7.391 ||
    dist(p, bower) < 5.213 ||
    (Math.abs(p.x - bunnyLane.x) < 3.946 && Math.abs(p.z - bunnyLane.z) < 1.817) ||
    inShuttle(p.x, p.z) ||
    (Math.abs(p.x - departureGate.x - 0.187) < 3.49 && Math.abs(p.z - departureGate.z) < 7.217) ||
    (Math.abs(p.x - 834.177) < 5.582 && Math.abs(p.z + 200.677) < 3.174) ||
    inPrism(p.x, p.z) ||
    (Math.abs(p.x - hotelDoor.x) < 5.341 && p.z > hotelDoor.z && p.z < hotelDoor.z + 9.673) ||
    dist(p, tower) < 9.821 ||
    (Math.abs(p.z - 1433.327) < 2.946 && viewingDecks.some((v) => Math.abs(v.x - p.x) < 10.142)) ||
    (Math.abs(p.x - lanternPond.x) < 4.297 && Math.abs(p.z - lanternPond.z) < 4.297) ||
    ((Math.abs(p.z - 1315) < 2.26 || Math.abs(p.z - 1380) < 2.26) &&
      (Math.abs(Math.abs(p.x - 59) - 26) < 4.187 || Math.abs(Math.abs(p.x - 213) - 26) < 4.187)) ||
    (Math.abs(p.x - fireboat.x) < 8.087 && Math.abs(p.z - fireboat.z) < 2.741) ||
    (Math.abs(p.x - fireStation.x) < 17.658 && Math.abs(p.z - fireStation.z) < 8.174) ||
    (Math.abs(p.x - shipLift.x) < 3.919 && Math.abs(p.z - shipLift.z) < 9.104) ||
    (Math.abs(p.x - glassWorks.x) < 6.838 && Math.abs(p.z - glassWorks.z - 4.11) < 9.825) ||
    (Math.abs(p.z - islandAir.z) < 6.102 &&
      Math.hypot(Math.max(0, Math.abs(p.x - islandAir.x) - 6.376), p.z - islandAir.z) < 6.102) ||
    (Math.abs(p.x - stadiumAir.x) < 4.863 && Math.abs(p.z - stadiumAir.z) < 8.314) ||
    (p.x > teamStore.x - 6.011 && p.x < teamStore.x + 7.439 && Math.abs(p.z - teamStore.z) < 11.24) ||
    (Math.abs(p.x - signalHouse.x) < 9.311 && p.z > 1005.814 && p.z < 1015.617) ||
    (Math.abs(p.x - whaleHall.x) < 18.273 && Math.abs(p.z - whaleHall.z) < 9.329) ||
    (Math.abs(p.x - pizzeria.x) < 8.955 && Math.abs(p.z - pizzeria.z) < 4.822) ||
    (Math.abs(p.x - 925.415) < 2.607 && Math.abs(p.z - 640.958) < 9.256) ||
    (Math.abs(Math.abs(p.x - 799) - 18.94) < 7.837 &&
      Math.abs(p.z - 646.31) < (Math.abs(Math.abs(p.x - 799) - 18.94) < 6.984 ? 5.461 : 4.997)) ||
    (p.x < freewheel.x && p.x > freewheel.x - 5.27 && Math.abs(p.z - freewheel.z) < 8.387) ||
    (Math.abs(p.x - allotment.x) < 6.331 && Math.abs(p.z - allotment.z) < 6.331) ||
    (Math.abs(p.x - lumina.x) < 7.787 && Math.abs(p.z - lumina.z) < 14.265) ||
    (Math.abs(p.x - 575.271) < 6.436 && Math.abs(p.z - 193.892) < 5.289) ||
    (Math.abs(p.x - 576.891) < 4.234 && Math.abs(p.z - 136.272) < 5.136) ||
    (Math.abs(p.x - boatworks.x) < 12.789 && Math.abs(p.z - boatworks.z) < 9.239) ||
    (Math.abs(p.x - 621) < 17.542 && Math.abs(p.z - 215) < 11.336) ||
    dist(p, harborAir) < 12.059 ||
    (Math.abs(p.x - marineAir.x) < 7.016 && Math.abs(p.z - marineAir.z) < 10.036) ||
    (Math.abs(p.x - opal.x) < 22.396 &&
      Math.abs(p.z - opal.z) < 22.396 &&
      Math.min(Math.abs(p.x - opal.x), Math.abs(p.z - opal.z)) < 6.922) ||
    (p.z < -590 &&
      p.z > -634 &&
      ((Math.abs(p.x - cloudliner.x) < 4.153 && Math.abs(p.z - cloudliner.z) < 20.748) ||
        (Math.abs(p.z - cloudliner.z) < 3.337 && p.x > 817.675 && p.x < 849.028))) ||
    !!workshopAt(p) ||
    (Math.abs(p.x + 583) < 9.612 && Math.abs(p.z + 461) > 10.91 && Math.abs(p.z + 461) < 41.517) ||
    (Math.abs(p.x + 437.122) < 5.198 && Math.abs(p.z + 522.342) < 19.395) ||
    (Math.abs(p.x + 439.79) < 13.47 && Math.abs(p.z + 406.461) < 7.865) ||
    (Math.abs(p.x + 438.711) < 12.743 && Math.abs(p.z - 175.446) < 10.687) ||
    (Math.abs(p.x + 430.383) < 9.264 && Math.abs(p.z - 16.571) < 6.292) ||
    (Math.abs(p.x + 440) < 9.612 && Math.abs(p.z + 126.191) < 5.388) ||
    (Math.abs(p.x + 441.796) < 15.513 && Math.abs(p.z + 290) < 5.361) ||
    (Math.abs(p.x - 261) < 11.93 && Math.abs(p.z + 629) < 2.436) ||
    (Math.abs(p.x - 565) < 24.11 && Math.abs(p.z + 635) < 13.71) ||
    (p.z < -515 &&
      p.z > -567 &&
      civicHalls.some((q) => {
        const dx = Math.abs(p.x - q.x),
          dz = Math.abs(p.z - q.z);
        return (dx < 9 && dz < 19.59) || (dx < 33.6 && dz < 4.628);
      })) ||
    (Math.abs(p.z - 1059) < 28 && Math.abs(p.x + 75) > 3.973 && Math.abs(p.x + 75) < 9.11) ||
    Math.hypot(p.x + 176.347, Math.max(0, Math.abs(p.z - 359.492) - 6)) < 7.335 ||
    (Math.abs(p.x - 101.4) < 10.446 && Math.abs(p.z + 81.11) < 3.36) ||
    (Math.abs(p.x - 249.4) < 10.446 && Math.abs(p.z + 78.94) < 3.5) ||
    (p.z < -817 && Math.hypot(p.x - 37, p.z + 831.621) < 13.84) ||
    (Math.abs(p.x - 37) < 21 && p.z >= -780 && p.z <= -756) ||
    (Math.abs(p.x - 7) < 3.811 && lockStops.some((z) => Math.abs(z - p.z) < 7.322)) ||
    (Math.abs(p.z - footbridges[1]) < 3.871 &&
      (Math.abs(p.x - 37) < 3.426 || Math.abs(Math.abs(p.x - 37) - 22.8) < 1.821)) ||
    (Math.abs(p.x - stage.x) < 10.064 && p.z > stage.z - 11.967 && p.z < stage.z + 5.017) ||
    (Math.abs(p.x - 335) < 22.91 && Math.abs(p.z - 96.27) < 4.31) ||
    dist(p, merry) < 9.83 ||
    (p.z < shrineDeck.z + shrineDeck.edge && shrineHeight(p.x, p.z) > 0) ||
    (Math.abs(p.x - rosa.x) < 12.951 && Math.abs(p.z - rosa.z) < 8.279) ||
    (p.x > 2554 && p.x < 2678 && p.z < -14 && p.z > -95) ||
    (Math.abs(p.x - foundry.x) < foundry.span && Math.abs(p.z - foundry.z) < foundry.length) ||
    ((Math.abs(p.x - tropics.x) - 73) / 18.121) ** 2 + ((p.z - tropics.z) / 35.16) ** 2 < 1 ||
    ((p.x - tropics.x) / tropics.rx) ** 2 + ((p.z - tropics.z) / tropics.rz) ** 2 < 1 ||
    (Math.abs(p.x - 613) < 10.1 && Math.abs(p.z - 532) < 11.64) ||
    (Math.abs(p.x + 210) < 21.66 && Math.min(Math.abs(p.z - 1184), Math.abs(p.z - 1301)) < 25.5) ||
    (Math.abs(p.x + 96) < 21.66 && Math.min(Math.abs(p.z - 1184), Math.abs(p.z - 1301)) < 25.5) ||
    (Math.abs(p.x - 122) < 6.1 && p.z > 1003 && p.z < 1105) ||
    (p.z > 1006 &&
      p.z < 1102 &&
      Math.abs(Math.abs(p.x - 122) - 59.119) < 3.572 &&
      Math.abs(Math.abs(p.z - 1054) - 45.114) < 1.725) ||
    venueAt(p) >= 0 ||
    (Math.abs(p.z - rail) < 3.44 && p.x > -222 && p.x < 295) ||
    (p.z >= rail - 6.493 && p.z < rail + 3.411 && stops.some((x) => Math.abs(p.x - x) < 21.67)) ||
    (Math.abs(p.x + 583) < 9.84 && Math.abs(p.z + 461) < 30) ||
    Math.hypot(p.x - 986, p.z + 179) < 15.867 ||
    (Math.abs(p.x - 1005.59) < 8.548 && Math.abs(p.z + 184.97) < 1.541) ||
    (Math.abs(p.x - 985.86) < 22.311 && Math.min(Math.abs(p.z + 200.7), Math.abs(p.z + 148.16)) < 4.793) ||
    (Math.abs(p.x - 976) < 16.433 &&
      Math.min(Math.abs(p.z + 600), Math.abs(p.z + 417), Math.abs(p.z + 234), Math.abs(p.z + 112)) < 26.151) ||
    (Math.abs(p.x - 860.554) < 2.884 && Math.abs(p.z + 385.128) < 6.21) ||
    (Math.abs(p.x - 854) < 5.834 && Math.abs(p.z + 403.924) < 1.932) ||
    (Math.abs(p.x - drill.x) < drill.half && Math.abs(p.z - drill.z) < drill.edge) ||
    (Math.abs(p.x - 845) < 18.97 && Math.abs(p.z + 288) < 78) ||
    (Math.abs(p.x - 571) < 8.03 && Math.abs(p.z - 245) < 15.15 && Math.abs(p.z - 245) > 2.84)
  );
}
export const summit = { x: -931, z: -92, y: 148 };
export const shoreline = (x: number) =>
  697.49 + 2.73 * Math.sin(x * 0.047) + 1.481 * Math.cos(x * 0.123) + 0.628 * Math.sin(x * 0.294);
export function beachHeight(x: number, z: number) {
  const tide = smooth(-797, -743, x) * smooth(-265, -319, x);
  const edge = z - (shoreline(x) - 697.49) * smooth(669, 691, z);
  return (
    -tide *
    (1.894 * smooth(665, 704, edge) +
      0.247 * smooth(689, 706, edge) +
      0.017 * Math.sin(x * 0.05 + z * 0.232) * smooth(659, 694, z))
  );
}
function westRise(x: number) {
  return 12 * smooth(-233, -293, x) + 8 * smooth(-304, -330, x) + 8 * smooth(-344, -370, x);
}
function uplandHeight(x: number, z: number) {
  const start = x < -231 ? westRise(x) * 0.28 + 5 * smooth(-462, -820, x) : 0;
  const lower = mix(start, 18.21, smooth(-884, -995, z));
  if (z > -1039) return lower;
  const terrace = mix(18.21, 43.32, smooth(-1039, -1153, z));
  if (z > -1153) return terrace;
  if (x < -366) {
    const r = Math.hypot(x - starHill.x, z - starHill.z);
    const ridge = 1 - smooth(38, 266, r);
    const roll = 6 * Math.sin(x * 0.037) * Math.sin(z * 0.031) * smooth(105, 227, r);
    return mix(terrace, starHill.y + roll, ridge);
  }
  if (x > 328) {
    const r = Math.hypot(x - leafHouse.x, z - leafHouse.z);
    const rise = 1 - smooth(36, 189, r);
    return terrace + rise * 42.13;
  }
  if (z < -1604 || z > -1168 || x < -282 || x > 314) return terrace;
  const bank = smooth(-74, -65, x) * smooth(1, -11, x) * smooth(-1208, -1202, z);
  return terrace - 4.354 * smooth(1.085, 0.891, lakeRadius(x, z)) * (1 - bank);
}
export function ridingLevel(p: GroundPoint, x = p.x, z = p.z) {
  if (p.overpass) return cycleRise(z);
  if (loftHeight(p.x, p.z) > 0) return p.x <= loft.inner ? loftSlope(z) : loft.level;
  if (nearLoop(x, z)) return loopHeight(x, z);
  if (p.x > 851 && p.x < 857 && p.z > -535 && p.z < -511 && drillHeight(p.x, p.z) > 0) return drillSlope(z - drill.z);
  if (p.z > 1323 && p.z < 1375 && p.x > 179 && p.x < 247) return deckSlope(p.x, p.z, x, z);
  const pier = pierAt(p);
  if (pier) return pierHeight(pier, x, z);
  if (p.ascent) return grade(p, x, z);
  if (p.x > 666 && p.x < 695 && p.z > 1004 && p.z < 1031 && signalHeight(p.x, p.z) > 0)
    return signalSlope(z - signalHouse.z);
  if (p.x > 528 && p.x < 548 && p.z > 124 && p.z < 151) {
    if (p.z > 128 && (Math.abs(p.x - lumina.x) < 3.98 || (p.z >= 135 && Math.abs(x - lumina.x) < 3.98)))
      return lumina.rise;
    return lumina.rise * clamp((z - 128) / 7);
  }
  if (x > -345 && x < -329 && z > -250 && z < -230) {
    const deck = shrineHeight(x, z);
    if (deck > 0) return 20 + deck;
  }
  if (x >= 2884 && x < 2923 && z > -879 && z < -865) return waterWalk(x, z) ?? height(x, z);
  return onPromenade(p, x, z) ? 0 : height(x, z);
}
export const terrainLevel = (y: number, cut = 1 / 64) => Math.round((y - cut) * 256) / 256;
export function height(x: number, z: number) {
  if (x > 528 && x < 548 && z > 128 && z < 151)
    return Math.abs(x - lumina.x) < 3.98 ? lumina.rise : lumina.rise * clamp((z - 128) / 7);
  if (x > 706 || (x > 700 && z < -776)) return eastHeight(x, z);
  if (z < -882) return uplandHeight(x, z);
  if (z > 574 && Math.abs(x - redBridge.x) < 67) {
    return redBridge.top * smooth(574, 776, z) * smooth(1096, 906, z) * (1 - smooth(12, 67, Math.abs(x - redBridge.x)));
  }
  if (z > 937) return 0;
  if (x < -231) {
    const terraces = westRise(x);
    if (x >= -390 && z >= -352 && z <= 346) return terraces;
    const coast = 1 - smooth(350, 556, z);
    const saddle = 1 - 0.72 * smooth(-368, -648, z);
    const ridge = smooth(-446, -927, x) * (1 - smooth(121, 477, z)) * (1 - smooth(-429, -770, z));
    const hills = 76 + 14 * Math.sin(z * 0.01267) + 12 * Math.cos(x * 0.017 + z * 0.006) + 6 * Math.cos(z * 0.0267);
    const bluff = x < -740 && z > 470 ? 18.27 * smooth(-740, -822, x) * smooth(470, 546, z) * smooth(648, 592, z) : 0;
    if (z >= 635) {
      if ((z >= 666 && Math.abs(x + 563) <= 7.04) || (z >= 751.95 && Math.abs(x + 563) <= 31.05)) return 0;
      return beachHeight(x, z) + bluff;
    }
    const level =
      bluff + terraces * coast * saddle + ridge * hills + 5 * smooth(-462, -820, x) * (1 - smooth(354, 572, z));
    return x < -686 ? mix(level, summit.y, smooth(243, 35, Math.hypot(x - summit.x, z - summit.z))) : level;
  }
  if (x > 12 && x < 62 && z < 51 && z > -755) {
    const arch = footbridgeDistance(z) <= 4.11 ? (z < -260 ? 3.38 : 4.24) : z > 0 ? 3 : 1.6;
    return arch * Math.sin(((x - 12) * Math.PI) / 50) ** 2;
  }
  if (x > -226 && x < 704 && z > 372 && z < 514) {
    const ramp = smooth(-226, span.left, x) * smooth(704, span.right, x);
    return span.deck * ramp * (1 - smooth(13, 70, Math.abs(z - span.z)));
  }
  return 0;
}
export const places = [
  {
    name: "Sunset Strip",
    x: 5,
    z: 183,
    sound: "Breakers",
    detail: "Foam rolls over the seawall beneath the palms.",
    color: 0xff9051,
  },
  {
    name: "Paper Lanterns",
    x: -115,
    z: 71,
    sound: "Night market",
    detail: "A cook taps the rim of a pan. The crowd answers.",
    color: 0xff566d,
  },
  {
    name: "Westbound",
    x: -189,
    z: -47.4,
    sound: "Platform bells",
    detail: "Two notes announce the train to the hills.",
    color: 0x43eacf,
  },
  {
    name: "Wind Shrine",
    x: -337,
    z: -219,
    sound: "Glass chimes",
    detail: "The sea breeze finds a hundred little bells.",
    color: 0xff88bd,
  },
  {
    name: "Clover Park",
    x: -189,
    z: 216,
    sound: "Songbirds",
    detail: "A pair of warblers trade phrases in the trees.",
    color: 0x9eed5b,
  },
  {
    name: "North Lock",
    x: 5,
    z: -305,
    sound: "Rain on tin",
    detail: "An old gutter plays percussion by the canal.",
    color: 0x6ae1ff,
  },
  {
    name: "Electric Mile",
    x: 217,
    z: -105,
    sound: "Arcade",
    detail: "A high score rings out across the crossing.",
    arrival: Math.PI * 0.58,
    color: 0xff5fbd,
  },
  {
    name: "Echo Plaza",
    x: 263,
    z: -218,
    sound: "Fountain",
    detail: "Water cascades down the steps of the plaza.",
    color: 0x53dcff,
  },
  {
    name: "Bay Wheel",
    x: 172,
    z: 77,
    sound: "Music box",
    detail: "Follow the waltz east from the wheel to ride the wooden horses.",
    arrival: 2.55,
    color: 0xffde68,
  },
  {
    name: "Dock Nine",
    x: 335,
    z: 89,
    sound: "Ship horns",
    detail: "A freighter answers the ferry in the distance.",
    arrival: Math.PI,
    color: 0xff9354,
  },
  {
    name: "Beacon Point",
    x: 135,
    z: 336,
    sound: "Gulls",
    detail: "Climb the spiral stairs for a view across the bay. Gulls circle the lantern.",
    arrival: 0.728,
    color: 0xffcd64,
  },
  {
    name: "Sky Garden",
    x: -337,
    z: 286,
    sound: "Tree frogs",
    detail: "Tiny voices fill the pond above the bay.",
    arrival: Math.PI,
    color: 0x94ffbe,
  },
  {
    name: "Pine Ridge",
    x: summit.x,
    z: summit.z,
    sound: "Pine needles",
    detail: "Cicadas sing in a grove above the city.",
    arrival: 1.68,
    color: 0x98d859,
  },
  {
    name: "Brick Arcade",
    x: -583,
    z: -461,
    sound: "Shop shutters",
    detail: "Steel shutters roll up as the shops open.",
    color: 0xff7146,
  },
  {
    name: "Prism Crossing",
    x: -150,
    z: -584,
    sound: "Walk signal",
    detail: "A little two-tone call cuts through the rush hour.",
    arrival: 1.58,
    color: 0xfa64bf,
  },
  {
    name: "Canal Falls",
    x: 7,
    z: -736,
    sound: "Cascade",
    detail: "Walk behind the falls to the waterwheels on the other side.",
    arrival: 0.821,
    color: 0x65e5ff,
  },
  {
    name: "Skyport",
    x: 818,
    z: -288,
    sound: "Takeoff",
    detail: "A plane climbs out over the bay.",
    arrival: 1.59,
    color: 0x98cfff,
  },
  {
    name: "Marine Park",
    x: 626,
    z: 245,
    sound: "Mooring lines",
    detail: "Wind plays a bright rhythm on the masts.",
    arrival: -1.53,
    color: 0x4df4c7,
  },
  {
    name: "Bay Bridge",
    x: 218,
    z: 446,
    sound: "Suspension cables",
    detail: "The whole bridge hums as the traffic rolls by.",
    arrival: 1.571,
    color: 0xffb343,
  },
  {
    name: "Coral Beach",
    x: -478,
    z: 648,
    sound: "Beach drums",
    detail: "A drum circle keeps time with the surf.",
    arrival: Math.PI,
    color: 0xff8273,
  },
  {
    name: "Port Works",
    x: -299,
    z: 1196,
    sound: "Gantry cranes",
    detail: "A crane lifts a steel container above the quay.",
    arrival: -1.571,
    color: 0xff8753,
  },
  {
    name: "Blue Dome",
    x: 122,
    z: 1054,
    sound: "Inside the reef",
    detail: "Bubbles rise past the glass of the underwater gallery.",
    color: 0x58f7e9,
  },
  {
    name: "Hibiki Stadium",
    ...ballpark,
    sound: "Home crowd",
    detail: "A bat cracks and the home stands erupt.",
    arrival: Math.PI,
    color: 0x8ae95e,
  },
  {
    name: "Lantern Wharf",
    ...wharf,
    sound: "Fireworks",
    detail: "The summer festival lights the sky beyond the harbor every night.",
    arrival: Math.PI,
    color: 0xff69b3,
  },
  {
    name: "Cypress Light",
    x: cape.x + 11.833,
    z: cape.z,
    sound: "Fog bell",
    detail: "A bronze bell carries over the surf. Climb the lighthouse for a view of the bay.",
    arrival: -1.57,
    color: 0xffba77,
  },
  {
    name: "Lagoon Club",
    x: 581.624,
    z: 562,
    sound: "Steel pans",
    detail: "Five steel pan players trade a syncopated melody by the hotel pool.",
    arrival: 1.57,
    color: 0x62e8d9,
  },
  {
    name: "Mirror Lake",
    ...boatRamp,
    sound: "Waterfowl",
    detail: "Ducks dabble beside the pier. Take a swan boat out on the lake.",
    color: 0x53eeed,
  },
  {
    name: "Cedar Springs",
    ...springs,
    sound: "Bamboo fountain",
    detail: "A bamboo spout tips over in the steam of the old bathhouse.",
    color: 0xffa484,
  },
  {
    name: "Tea Valley",
    x: leafHouse.x - 7,
    z: leafHouse.z + 7,
    sound: "Tea harvest",
    detail: "Garden shears cut a rhythm through the rows of tea bushes.",
    arrival: 0.74,
    color: 0xa6ef58,
  },
  {
    name: "Star Hill",
    x: starHill.x,
    z: starHill.z + 7,
    sound: "Star chart",
    detail: "A star map plays a lullaby in the hilltop observatory.",
    color: 0xb89bff,
  },
  ...eastRecordings,
];
export const venues = [
  {
    name: "8 Track Records",
    x: -17,
    z: 202,
    depth: 11.2,
    width: 19.3,
    shop: 4,
    kind: "synth",
    detail: "Walk in from Sunset Strip to play the analog synth among the record bins.",
    block: [4, 7, 0, 3],
  },
  {
    name: "Roast Coffee",
    x: -165,
    z: 55,
    depth: 11.5,
    width: 19.4,
    shop: 2,
    kind: "piano",
    detail: "A quiet coffee house near Lantern Market with an electric piano by the counter.",
    block: [2, 5, 0, 2],
  },
  {
    name: "Pulse Arcade",
    x: 213,
    z: -137,
    depth: 21,
    width: 22,
    shop: 19,
    kind: "drums",
    detail: "Step inside on Electric Mile. Play a beat on the eight drum pads.",
    block: [7, 2, 1, 1],
  },
] as const;
export function venueApproach(x: number, z: number, w = 0, d = 0) {
  return venues.some((v) => x + w * 0.5 > v.x + 2 && x - w * 0.5 < v.x + 9 && Math.abs(z - v.z) < 2.44 + d * 0.5);
}
export function floorAt(p: Point) {
  if (Math.abs(p.z - shuttle.z) < 4.974 && Math.abs(p.x - shuttle.x) < 2.617)
    return 0.13 * smooth(2.617, 1.77, Math.abs(p.x - shuttle.x));
  if (Math.abs(p.x - skyPond.x) <= skyPond.bridge) {
    const offset = Math.abs(p.z - skyPond.z);
    if (offset < skyPond.half + 1.491) return 0.157 * smooth(skyPond.half + 1.491, skyPond.half, offset);
  }
  const id = venueAt(p);
  if (id < 0) return 0;
  const room = venues[id];
  return 0.113 + 0.059 * Number(p.x < room.x + 5.63 - room.depth && Math.abs(p.z - room.z) < 3.48);
}
export function venueAt(p: Point) {
  return venues.findIndex((v) => p.x < v.x + 2 && p.x > v.x + 2 - v.depth && Math.abs(p.z - v.z) < v.width * 0.5);
}
export type BlockKind =
  | "hills"
  | "homes"
  | "shops"
  | "tower"
  | "port"
  | "beach"
  | "lantern"
  | "park"
  | "shrine"
  | "garden"
  | "plaza"
  | "station"
  | "stadium"
  | "studio"
  | "arcade";
export function district(x: number, z: number) {
  const pier = pierAt({ x, z });
  if (pier) return marinas[pier.i].name;
  if (x > 1050 || (x > 700 && (z < -776 || z > 711)) || (x > 1026 && z > 50)) return eastDistrict(x, z);
  if (z < -882) {
    if (x < -412 && z < -1299) return "Star Hill";
    if (x > 336 && z < -1244) return "Tea Valley";
    if (x < -343 && z < -1104) return "Cedar Springs";
    if (z < -1127) return "Mirror Lake";
    if (z < -958) return x < -308 ? "Highland Gate" : x > 286 ? "Garden City" : "Mountain Line";
    return x > 395 ? "University Heights" : "Upper Town";
  }
  if (z > 1362 && z < 1398 && x > -161.88 && x < -42)
    return x < -125.315 ? "Wagasa Walk" : x < -66.685 ? "Shishi Gate" : "Lantern Wharf";
  if (z > 1363 && z < 1384 && x > -237 && x < -165) return "Harbor Rescue";
  if (x >= 825 && x <= 866 && z >= -539 && z <= -510) return "Air Rescue";
  if (z > 1398 && x < -168 && x > -250 && z < 1471) return z > 1453 ? "Fireboat Akebono" : "Rescue Pier";
  if (Math.abs(z - lanternPond.z) < 23.88 && Math.abs(x - lanternPond.x) < 32.24) return "Lantern Pond";
  if (z >= 994)
    return x < -43
      ? "Port Works"
      : x > 292 && z > 1124
        ? "Hibiki Stadium"
        : x > 292
          ? "East Basin"
          : z >= 1280
            ? "Lantern Wharf"
            : z < 1124
              ? "Blue Dome"
              : "South Island";
  if (z > 570 && Math.abs(x - redBridge.x) < 19) return "Vermilion Bridge";
  if (z > 680 && Math.abs(x + 563) < 37) return "Fisher Pier";
  if (x >= 528 && x < 556 && z > 72 && z < 149) return "SS Lumina";
  if (x > 954 && z > 559) return "Wind Point";
  if (x > 985 && z > 55) return "Ocean Walk";
  if (x >= 556 && x < 667 && z > 514 && z <= 590) return "Lagoon Club";
  if (z > 583 && x > 629) return "Wind Coast";
  if (z > 372 && x > -226 && x < 706 && Math.abs(z - span.z) < 35) return "Bay Bridge";
  if (x < -749 && z > 443) return "Cypress Cape";
  if (z > 346 && x <= -102) return z > 552 ? "Coral Beach" : x < -583 ? "West Cove" : "South Beach";
  if (z < -352 && Math.abs(x - 37) < 122) return z < -670 ? "Canal Falls" : "Riverwalk";
  if (x >= 390)
    return x > 745 && z < 92
      ? "Skyport"
      : z > 50
        ? z > 370
          ? "Ocean Heights"
          : "Marine Park"
        : x < 658 && z < -339
          ? "University"
          : "Harbor East";
  if (z < -352 && x >= -390)
    return x < 12 ? (z < -746 ? "North Heights" : "Prism Crossing") : z < -641 ? "North Gardens" : "Civic Center";
  if (x < -390)
    return x < -702
      ? z < -555
        ? "North Woods"
        : "Pine Ridge"
      : z < -354
        ? "Brick Arcade"
        : z < 69
          ? "Cedar Terrace"
          : "West Cove";
  const hall = workshopAt({ x, z });
  if (hall) return hall.name;
  if (z > 316 && x > 12) return "Beacon Point";
  if (x > 43) {
    if (z > 48) return x < 265 ? "Carnival Pier" : "Dock Nine";
    if (z < -188) return x > 298 ? "East Quay" : "Glass Heights";
    if (z < -42) return "Electric Mile";
    return "Central Station";
  }
  if (x < -248) return z < -142 ? "Wind Shrine" : z > 120 ? "Sky Garden" : "Cedar Hills";
  if (z < -194) return "North Lock";
  if (z < -25) return x < -106 ? "West Station" : "Old Town";
  if (x > -47) return "Sunset Strip";
  return z < 133 ? "Lantern Market" : z > 290 ? "South Beach" : "Clover Park";
}

export interface Obstacle extends Region {
  top: number;
  bottom: number;
}
export type Lot = Region & {
  venue?: number;
  workshop?: Workshop;
  base: number;
  levels: number;
  face: number;
  seed: number;
  style: "house" | "shop" | "office" | "flat" | "depot";
};
export interface Block extends Point {
  i: number;
  j: number;
  seed: number;
  kind: BlockKind;
  lots: Lot[];
}
export function mappedPath({ points }: Street) {
  const [a, b] = points;
  return (
    points.length > 2 ||
    (a.x > 528 && a.x < 556 && a.z > 72 && a.z < 149) ||
    a.x >= 2816 ||
    b.x >= 2816 ||
    (a.x >= 4 && a.x <= 70 && a.z >= -1163 && a.z <= -755) ||
    (a.z === b.z && a.x < 12 && b.x > 62 && footbridgeDistance(a.z) < 0.01)
  );
}
export interface Street {
  points: Point[];
  courtyard?: boolean;
  width: number;
  major: boolean;
  length: number;
}
export type Node = Point & { links: Node[] };
const cellSize = 12;
const key = (x: number, z: number) => Math.floor(x / cellSize) + 512 * Math.floor(z / cellSize);
export class City {
  blocks: Block[] = [];
  nodes: Node[] = [];
  ways: [Node, Node][] = [];
  lights: Stoplight[] = [];
  streets: Street[] = [];
  promenades: Street[] = [];
  courtyards: Courtyard[] = [];
  promenade(x: number, z: number, endX: number, endZ: number, width = 2.8, spacing = Infinity) {
    const length = Math.hypot(endX - x, endZ - z);
    const steps = Math.max(1, Math.ceil(length / spacing));
    const points =
      steps === 1
        ? [
            { x, z },
            { x: endX, z: endZ },
          ]
        : Array.from({ length: steps + 1 }, (_, i) => ({
            x: x + ((endX - x) * i) / steps,
            z: z + ((endZ - z) * i) / steps,
          }));
    this.promenades.push({ points, length, width, major: false });
  }
  canopies: (Point & { radius: number; hue: number })[] = [];
  footprints: Region[] = [];
  obstacles: Obstacle[] = [];
  coastline: Region[] = [];
  private cells = new Map<number, Obstacle[]>();
  constructor() {
    for (let i = 0; i < xs.length; i++) {
      for (let j = 0; j < zs.length; j++) {
        const x = xs[i],
          z = zs[j];
        if (i >= 6 && j > 5) continue;
        const n: Node = { x, z, links: [] };
        for (const p of this.nodes) {
          if (
            (p.x === x && p.z === zs[j - 1]) ||
            (p.z === z && p.x === xs[i - 1] && (i !== 6 || crossings.includes(z)))
          ) {
            n.links.push(p);
            p.links.push(n);
            this.ways.push([p, n]);
          }
        }
        this.nodes.push(n);
        if (i !== 5 && i !== 10 && j < (i >= 6 ? 5 : 9)) this.block(i, j, x + 37, z + 37);
      }
    }
    for (const r of shore) {
      for (const side of [-1, 1]) {
        for (const flip of [true, false]) {
          const size = flip ? r.w : r.d;
          let a: number | undefined;
          for (let k = 0; k <= size; k++) {
            const u = k - size / 2 + 0.5,
              v = (flip ? r.d : r.w) * 0.5 * side;
            const p = { x: r.x + (flip ? u : v + 0.1 * side), z: r.z + (flip ? v + 0.1 * side : u) };
            const edge = k < size && !shore.some((s) => s !== r && inside(p, s));
            if (edge && a === undefined) a = k;
            if (!edge && a !== undefined) {
              const center = (a + k - size) * 0.5;
              this.solid(
                r.x + (flip ? center : v),
                r.z + (flip ? v : center),
                flip ? k - a : 0.55,
                flip ? 0.55 : k - a,
                1.1,
              );
              a = undefined;
            }
          }
        }
      }
    }
    this.coastline = this.obstacles.filter((o) => o.w === 0.55 || o.d === 0.55);
  }
  shoreDistance(p: Point) {
    let best = Infinity;
    for (const edge of this.coastline) {
      const dx = Math.max(0, Math.abs(p.x - edge.x) - edge.w * 0.5);
      const dz = Math.max(0, Math.abs(p.z - edge.z) - edge.d * 0.5);
      best = Math.min(best, dx * dx + dz * dz);
    }
    return Math.sqrt(best);
  }
  solid(x: number, z: number, w: number, d: number, h: number, base = height(x, z)) {
    const o = { x, z, w, d, top: base + h, bottom: base };
    this.obstacles.push(o);
    for (let i = Math.floor((x - w / 2 - 1.8) / cellSize); i <= Math.floor((x + w / 2 + 1.8) / cellSize); i++) {
      for (let j = Math.floor((z - d / 2 - 1.8) / cellSize); j <= Math.floor((z + d / 2 + 1.8) / cellSize); j++) {
        const k = i + j * 512;
        if (!this.cells.has(k)) this.cells.set(k, []);
        this.cells.get(k)!.push(o);
      }
    }
  }
  obstaclesNear(x: number, z: number, radius: number) {
    const seen = new Set<Obstacle>();
    const right = Math.floor((x + radius) / cellSize),
      bottom = Math.floor((z + radius) / cellSize);
    for (let i = Math.floor((x - radius) / cellSize); i <= right; i++)
      for (let j = Math.floor((z - radius) / cellSize); j <= bottom; j++) {
        const items = this.cells.get(i + j * 512);
        if (!items) continue;
        for (const q of items) if ((q.x - x) ** 2 + (q.z - z) ** 2 <= radius ** 2) seen.add(q);
      }
    return seen;
  }
  occupied(box: Region, gap: number) {
    const w = box.w * 0.5 + gap,
      d = box.d * 0.5 + gap;
    const i0 = Math.floor((box.x - w) / cellSize),
      i1 = Math.floor((box.x + w) / cellSize);
    const j0 = Math.floor((box.z - d) / cellSize),
      j1 = Math.floor((box.z + d) / cellSize);
    for (let i = i0; i <= i1; i++)
      for (let j = j0; j <= j1; j++) {
        const items = this.cells.get(i + j * 512);
        if (!items) continue;
        for (const o of items)
          if (Math.abs(o.x - box.x) < w + o.w * 0.5 && Math.abs(o.z - box.z) < d + o.d * 0.5) return true;
      }
    return false;
  }
  nearby(x: number, z: number) {
    return this.cells.get(key(x, z)) ?? [];
  }
  move(p: GroundPoint, dx: number, dz: number, r: number) {
    const steps = Math.ceil(Math.hypot(dx, dz) / 0.34) || 1;
    for (let i = 0; i < steps; i++) {
      const nx = p.x + dx / steps,
        nz = p.z + dz / steps;
      const next = { x: nx, z: nz };
      if ((p.overpass || (nx > 1001 && nx < 1018 && nz > 246 && nz < 396)) && rampStep(p, next, r)) continue;
      const below = onPromenade(p, nx, nz);
      for (let it = 0; !p.ascent && it < 2; it++) {
        for (const o of this.nearby(next.x, next.z)) {
          if (
            !inside(next, o, r) ||
            o.bottom >
              (below ? 0 : height(next.x, next.z) + signalHeight(next.x, next.z) + loftHeight(next.x, next.z)) + 1.7
          )
            continue;
          if ((o.w === 0.55 || o.d === 0.55) && pierAt(next, true) && this.coastline.includes(o)) continue;
          const a = next.x - o.x,
            b = next.z - o.z;
          const u = a - clamp(a, -o.w / 2, o.w / 2),
            v = b - clamp(b, -o.d / 2, o.d / 2);
          const length = Math.hypot(u, v);
          if (length >= r) continue;
          if (length > 0.00001) {
            next.x += u * (r / length - 1);
            next.z += v * (r / length - 1);
          } else if (o.w / 2 - Math.abs(a) < o.d / 2 - Math.abs(b)) next.x = o.x + (o.w / 2 + r) * (Math.sign(a) || 1);
          else next.z = o.z + (o.d / 2 + r) * (Math.sign(b) || 1);
        }
      }
      if (p.ascent || nearBeacon(next.x, next.z)) promenadeStep(p, next, r);
      if (below)
        next.x = next.x < 2162 ? clamp(next.x, 2114.948 + r, 2126.71 - r) : clamp(next.x, 2197.29 + r, 2209.052 - r);
      if (shore.some((s) => inside(next, s)) || pierAt(next)) {
        if (below) p.under = true;
        else if (p.under) delete p.under;
        p.x = next.x;
        p.z = next.z;
      }
    }
  }
  private block(i: number, j: number, x: number, z: number) {
    const seed = 7001 + i * 997 + j * 409;
    const rand = dice(seed);
    let kind: BlockKind =
      i < 2
        ? "hills"
        : i === 4 && j >= 5
          ? "beach"
          : i < 5
            ? j < 2
              ? "port"
              : j >= 7 || i === 2
                ? "homes"
                : "shops"
            : i === 9
              ? "port"
              : j === 2 || j === 3
                ? "arcade"
                : "tower";
    if (i === 0 && j === 1) kind = "shrine";
    if (i === 0 && j === 8) kind = "garden";
    if (i === 2 && j === 7) kind = "park";
    if (i === 3 && j === 5) kind = "lantern";
    if (i === 8 && j === 1) kind = "plaza";
    if (i === 6 && j === 0) kind = "stadium";
    if (i === 2 && j === 3) kind = "studio";
    if (j === 3 && [4, 6, 8].includes(i)) kind = "station";
    const b: Block = { x, z, i, j, seed, kind, lots: [] };
    this.blocks.push(b);
    if (!["hills", "homes", "shops", "beach", "port", "tower", "arcade", "station"].includes(kind)) return;
    const high = kind === "tower" || kind === "arcade" || (kind === "station" && i > 5);
    const low = kind === "hills" || kind === "homes";
    const n = high ? 2 : kind === "port" ? 2 : kind === "shops" || kind === "beach" ? 4 : 3;
    for (let row = 0; row < 2; row++) {
      for (let col = 0; col < n; col++) {
        const slot = 54 / n;
        const w = slot - (low ? 3 : 1.6) - rand() * (high || kind === "port" ? 4 : 1.5);
        const d = (kind === "station" ? 18 : high ? 22 : low ? 12 : kind === "port" ? 20 : 18) + rand() * 3;
        const sign = row ? 1 : -1;
        let lx = x - 27 + slot * (col + 0.5);
        if (col === 0) lx = x - 26 + w / 2;
        if (col === n - 1) lx = x + 26 - w / 2;
        let lz = z + sign * (26 - d / 2 - (low ? rand() * 3 : 0));
        if (j === 3 && row === 1) lz -= kind === "station" ? 6 : 2;
        if (kind === "station" && row === 1 && col !== 0) continue;
        const face =
          col === n - 1 && (!high || rand() < 0.55) ? 1 : col === 0 && rand() < 0.68 ? -1 : row === 0 ? 2 : 0;
        const style: Lot["style"] = low
          ? rand() < 0.84
            ? "house"
            : "flat"
          : high
            ? kind === "arcade" && rand() < 0.47
              ? "shop"
              : "office"
            : kind === "port"
              ? "depot"
              : rand() < 0.7
                ? "shop"
                : "flat";
        const levels =
          style === "house" || style === "depot"
            ? 2
            : style === "office"
              ? Math.floor(6 + rand() ** 1.65 * 21)
              : style === "shop" && high
                ? Math.floor(6 + rand() * 6)
                : Math.floor((low ? 2 : 3) + rand() * (kind === "beach" ? 2 : 4));
        const base = low ? Math.max(height(lx, lz), height(lx - w * 0.5, lz) - 0.873) : height(lx, lz);
        const lot: Lot = { x: lx, z: lz, w, d, base, face, style, levels, seed: seed * 33 + col + row * 7 };
        const id = venues.findIndex(({ block: [a, b, c, k] }) => a === i && b === j && c === row && k === col);
        if (id >= 0) {
          const venue = venues[id];
          lot.venue = id;
          lot.face = 1;
          lot.w = venue.depth;
          lot.d = venue.width;
          lot.x = venue.x + 2 - venue.depth * 0.5;
          lot.z = venue.z;
          lot.style = "shop";
          b.lots.push(lot);
          continue;
        }
        const hall = kind === "port" && workshops.find((h) => h.bx === x && h.bz === z && h.corner === row * 2 + col);
        if (hall) {
          lot.workshop = hall.kind;
          lot.x = hall.x;
          lot.z = hall.z;
          lot.w = hall.w;
          lot.d = hall.d;
          workshopWalls(lot, (x, z, w, d) => this.solid(x, z, w, d, 8.46));
        } else this.solid(lx, lz, w, d, levels * 3.25 + 1 + base, 0);
        b.lots.push(lot);
      }
    }
  }
}
