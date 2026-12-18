import { discPark, petFountain, runAt } from "./disc-run";
import { poppyHill } from "./poppy-music";
import { bower } from "./wedding-peal";
import { otterPoint, rafts } from "./otter-point";
import { sailStarts } from "./wind-line";
import { campfire, campStage, windClub, comet, pelicanPool } from "./coast-walk";
import { pivot, wisteria, singingEngine, elephant } from "./machine";
import { musicShop, pianola, tideStage } from "./tide-swing";
import { machine, jukebox, carhopLane } from "./soda-sites";
import { coral } from "./coral-path";
import {
  usedBooks,
  mailFlight,
  moonPost,
  pit,
  market,
  mobilePhase,
  mobileRadius,
  sportsShop,
  tidePlaza,
  netRig,
} from "./square-sites";
import { parks } from "./garden-plan";
import { kineticWalk, type Chime } from "./kinetic-score";
import { peacockPool } from "./iris-cycle";
import { tender } from "./rescue-arm";
import { controlDeck } from "./control-deck";
import type { BaggageRun } from "./baggage-run";
import { coastSite, mirrorPool, walkStart, reachedRoof, coastTop, inCoastLift } from "./coast-route";
import { prismSites, halfWidth } from "./prism-plan";
import { booths, Menu, stallFront, hot } from "./summer-menu";
import { lionGate } from "./lion-dance";
import { jetSound } from "./hose";
import { miniatureLine, miniaturePosition } from "./model-line";
import {
  auroraHall,
  roseCourt,
  harborAir,
  marineAir,
  boatworks,
  lumina,
  splashCourt,
  domePools,
  rookery,
  whaleHall,
  signalHouse,
  stadiumAir,
  sunfin,
  islandAir,
  glassWorks,
  shipLift,
  exercise,
  portHalls,
  rollerRink,
  windOrgan,
  pizzeria,
  irrigation,
  freewheel,
  allotment,
  watering,
  cinemaCourt,
  civicHalls,
  millsSite,
  clamp,
  dist,
  smooth,
  type Point,
} from "./map";
import { jellySites } from "./moon-jellies";
import { kingfisher } from "./wing-link";
import { battingLane } from "./practice";
import { landings, pierPoint } from "./pier-access";
import { waterHarps } from "./lantern-pond";
import { workshops, doorHalf, type Workshop } from "./workshops";

const coasterSounds = ["wheelRumble", "wheelRumble", "wheelRumble", "ratchet", "coasting", "brakeFins"] as const;
const rideSounds = [...coasterSounds, ...sailStarts.map(() => "foilRush" as const)];
type RideSound = (typeof rideSounds)[number];
export type PlayField = (
  id: number,
  point: Point,
  level: number,
  filter: number,
  spread: number,
  shift: number,
  rate?: number,
) => void;
export type Soundscape =
  | RideSound
  | "rigging"
  | "boardPolish"
  | "seaOtters"
  | "fireflySong"
  | "logFire"
  | "weddingPeal"
  | "fetchDog"
  | "poppyMusic"
  | Workshop
  | "glass"
  | "lounge"
  | "moorings"
  | "songbirds"
  | "crickets"
  | "rainfall"
  | "parkWater"
  | "saxGarden"
  | "arcadeWater"
  | "skillet"
  | "projector"
  | "airMail"
  | "planetarium"
  | "sprinklers"
  | "bathhouse"
  | "millworks"
  | "stoneware"
  | "embers"
  | "washer"
  | "classroom"
  | "skyport"
  | "maintenance"
  | "postbox"
  | "furin"
  | "splashPark"
  | "salon"
  | "rollers"
  | "skates"
  | "marineEngine"
  | "opal"
  | "cloudliner"
  | "carousel"
  | "baggage"
  | "tugMotor"
  | "towWheels"
  | "towerRadio"
  | "pizzeria"
  | "penguins"
  | "hydrophone"
  | "hydraulics"
  | "tenderLift"
  | "shishi"
  | "waterHarp"
  | "reedFrogs"
  | "firePump"
  | "seaSpray"
  | "gardenRail"
  | "paradeHall"
  | "locomotive"
  | "roaster"
  | "freight"
  | "welding"
  | "glassblower"
  | "moonJellies"
  | "kingfisher"
  | "batting"
  | "coastRadio"
  | "organ"
  | "clockwork"
  | "griddle"
  | "roofSpray"
  | "hoist"
  | "lunaCafe"
  | "tapeDeck"
  | "airship"
  | Chime
  | "peacock"
  | "iris"
  | "rose"
  | "prismVinyl"
  | "luckyBao"
  | "stationAir"
  | "transferTable"
  | "canaries"
  | "elephant"
  | "pianola"
  | "tideBand"
  | "cherryBop"
  | "cycleMotor"
  | "saltRun"
  | "carhop"
  | "softServe"
  | "paperbacks"
  | "courier"
  | "pageWaltz"
  | "angler"
  | "airPump"
  | "hotPlate"
  | "floatSong"
  | "honeyBell"
  | "orchidChord"
  | "courtBeat"
  | "teaPour"
  | "iceBox";
const recordShop = prismSites[1];
const player = recordShop.point(17.82, -12.368);
function shopWall(id: number, p: Point) {
  const { x, z, sin, cos } = prismSites[id];
  const dx = p.x - x,
    dz = p.z - z;
  return smooth(halfWidth - 0.91, halfWidth + 0.301, Math.max(dx * cos - dz * sin, -dz * cos - dx * sin));
}
export function vinylLevel(p: Point) {
  const d = dist(p, player);
  return d >= 21.16 ? 0 : smooth(21.16, 8.37, d) * (1 - shopWall(1, p));
}
type Source = {
  voice: Soundscape;
  points: Point[];
  reach: number;
  volume: number;
  shift?: number;
  room?: (typeof workshops)[number];
  prism?: number;
};
const groves = [
  [536, -1043],
  [588, -1059],
  [633, -1042],
  [-539, 350],
  [-438, 383],
  [-642, 361],
  [roseCourt.x, roseCourt.z],
  [-639, -243],
  [-543, -263],
  [-642, -109],
  [-536, -131],
  [-636, 31],
  [-538, 43],
  [-641, 179],
  [-533, 197],
  [-634, 295],
  [-536, 281],
  [-403, 299],
  [-644, -748],
  [-530, -733],
  [-429, -744],
  [-309, -736],
  [-645, -643],
  [-541, -638],
  [-439, -636],
  [-305, -635],
  [-650, -533],
  [-540, -436],
  [-535, -510],
  [-630, -414],
  [-437.122, -522.342],
  [-431, -381],
  [-430, 45],
  [-450.25, 149.819],
  [-443, -86],
  [-444, -264],
  [allotment.x - 4, allotment.z],
  [888.83, 164.406],
  [1009.39, 72.083],
  [993.39, 188.83],
  [-156, 398],
  [-162, 483],
  [609, 398],
  [616, 483],
  [-176, 1053],
  [-106, 1033],
  [-23, 1092],
  [1, -894],
  [61, -1107],
  [59, -960],
  [-331, 219],
  [-125, 299],
  [-256, 84],
  [-50, 145],
  [354, -37],
  [-354, -158],
  [-272, -94],
  [-492, 278],
  [-303, -34],
  [135, 43],
  [552, -542],
  [595, -667],
  [524, -613],
  [271, -505],
  [170, -614],
  [265, -637],
  [478, -633],
  [786, -21],
  [846, 23],
  [931, 37],
  [808, -636],
  [846, -577],
  [932, -739],
  [1039, -378],
  [1038, -582],
  [1037, -34],
  [554, -259],
  [586, -262],
  [577, -118],
  [613, -122],
].map(([x, z]) => ({ x, z }));
const areas: Source[] = [
  ...workshops.map((room) => ({ voice: room.kind, room, points: [room], reach: 31, volume: 0.31 })),
  {
    voice: "glass",
    points: [
      { x: -75, z: 1038 },
      { x: -75, z: 1058 },
      { x: -75, z: 1080 },
    ],
    reach: 34,
    volume: 0.212,
  },
  { voice: "lounge", points: [{ x: -178, z: 359 }], reach: 29, volume: 0.231 },
  {
    voice: "moorings",
    points: [
      { x: lumina.x, z: lumina.z + 29 },
      { x: lumina.x, z: lumina.z - 30 },
      { x: -108, z: 615 },
      { x: 345, z: 126 },
      { x: 158, z: 332 },
      { x: 557, z: 357 },
      { x: 557, z: 241 },
      { x: -109, z: 515 },
    ],
    reach: 48,
    volume: 0.182,
  },
  { voice: "songbirds", points: groves, reach: 62, volume: 0.147 },
  { voice: "crickets", points: groves, reach: 62, volume: 0.181 },
  {
    voice: "rainfall",
    points: [
      { x: signalHouse.x, z: signalHouse.z - 7.328 },
      whaleHall,
      harborAir,
      marineAir,
      allotment,
      { x: 621, z: 215 },
      { x: 435.54, z: -262.16 },
      { x: -75, z: 1038 },
      { x: -75, z: 1060 },
      { x: -75, z: 1080 },
      { x: -175, z: 361 },
      { x: 101.4, z: -81 },
      { x: 249.4, z: -79 },
      { x: 37, z: -832 },
      { x: 335, z: 96.27 },
      { x: 828, z: -612 },
      { x: 843, z: -612 },
      ...[-44, -15, 15, 44].map((z) => ({ x: 845, z: z - 288 })),
      ...[-600, -417, -234, -112].flatMap((z) => [-11, 11].map((d) => ({ x: 976, z: z + d }))),
      { x: 986, z: -179 },
      { x: 565, z: -635 },
      { x: 261, z: -629 },
      { x: -583, z: -436 },
      { x: -583, z: -486 },
      { x: -437.122, z: -535.77 },
      { x: -437.122, z: -509.664 },
      { x: -439.79, z: -406.461 },
      { x: -438.711, z: 178.641 },
      { x: -440, z: -126.191 },
      { x: -440.37, z: -289.33 },
      ...civicHalls,
      ...workshops,
    ],
    reach: 20,
    volume: 0.28,
  },
  {
    voice: "arcadeWater",
    points: [{ x: 261, z: -536 }, { x: 293, z: -536 }, ...domePools],
    reach: 42,
    volume: 0.282,
  },
  { voice: "coffee", points: [{ x: 258.37, z: -630.14 }], reach: 22, volume: 0.327 },
  { voice: "coffee", points: [{ x: 605.163, z: 223.158 }], reach: 13.127, volume: 0.173 },
  { voice: "planetarium", points: [{ x: 565, z: -635 }], reach: 34, volume: 0.189 },
  {
    voice: "washer",
    points: [
      { x: -443.912, z: -129.923 },
      { x: -435.174, z: -129.923 },
    ],
    reach: 20,
    volume: 0.276,
  },
  { voice: "sprinklers", points: irrigation, reach: 18, volume: 0.219 },
  {
    voice: "bathhouse",
    points: [
      { x: -444.53, z: 169.147 },
      { x: -432.88, z: 169.147 },
    ],
    reach: 23,
    volume: 0.234,
  },
  { voice: "embers", points: [{ x: -447.224, z: -389.681 }], reach: 18, volume: 0.198 },
  {
    voice: "stoneware",
    points: [
      { x: -446.761, z: -409.612 },
      { x: -432.819, z: -409.612 },
    ],
    reach: 21,
    volume: 0.203,
  },
  { voice: "classroom", points: [{ x: -432.347, z: -293.041 }], reach: 15, volume: 0.216 },
  {
    voice: "clockwork",
    points: [...civicHalls, { x: -441.796, z: -284.17 }, { x: 986, z: -179 }],
    reach: 36,
    volume: 0.184,
  },
  {
    voice: "skillet",
    points: [
      { x: 557.684, z: -422.784 },
      { x: 580.528, z: -423.214 },
      { x: 576.419, z: 158.793 },
      { x: 759.641, z: 269.768 },
    ],
    reach: 27,
    volume: 0.203,
  },
  { voice: "projector", points: [{ x: cinemaCourt.x - 10.47, z: cinemaCourt.z + 17.238 }], reach: 24, volume: 0.181 },
  { voice: "airMail", points: [cinemaCourt], reach: 41, volume: 0.419 },
  {
    voice: "millworks",
    points: [-1, 1].map((d) => ({ x: millsSite.x + 4.256 * d, z: millsSite.z })),
    reach: 29,
    volume: 0.203,
  },
  {
    voice: "maintenance",
    points: [
      { x: 982, z: -96 },
      { x: 970, z: -115 },
      { x: 975, z: -600 },
    ],
    reach: 24,
    volume: 0.186,
  },
  {
    voice: "opal",
    points: [{ x: 435.54, z: -262.16 }],
    reach: 32.719,
    volume: 0.17,
  },
  {
    voice: "cloudliner",
    points: [-14, -4, 6].map((x) => ({ x: 836 + x, z: -612 })),
    reach: 11.736,
    volume: 0.223,
  },
  {
    voice: "carousel",
    points: [{ x: 899.384, z: 21.769 }],
    reach: 31,
    volume: 0.194,
  },
  { voice: "postbox", points: [{ x: 976, z: -408.823 }], reach: 26, volume: 0.179 },
  { voice: "skyport", points: [harborAir, marineAir, stadiumAir, islandAir], reach: 17.726, volume: 0.172 },
  { voice: "skyport", points: [-48, -16, 16, 48].map((z) => ({ x: 845, z: z - 288 })), reach: 36, volume: 0.221 },
  {
    voice: "baggage",
    points: [
      { x: 849.96, z: -255 },
      { x: 849.96, z: -263 },
      { x: 846.16, z: -79.884 },
    ],
    reach: 19,
    volume: 0.212,
  },
  {
    voice: "furin",
    points: [-27, -13, 0, 13, 27].map((x) => ({ x: x + 579, z: -262.16 })),
    reach: 23.67,
    volume: 0.199,
  },
  { voice: "splashPark", points: [splashCourt], reach: 29, volume: 0.261 },
  { voice: "salon", points: [{ x: lumina.x - 3.832, z: lumina.z + 7.619 }], reach: 31, volume: 0.351 },
  { voice: "marineEngine", points: [{ x: boatworks.x + 7.783, z: boatworks.z + 7.438 }], reach: 17, volume: 0.183 },
  { voice: "boat", points: [{ x: boatworks.x - 3.641, z: boatworks.z - 2.471 }], reach: 15, volume: 0.144 },
  { voice: "cycle", points: [{ x: freewheel.x - 3.115, z: freewheel.z }], reach: 18.468, volume: 0.196 },
  { voice: "rollers", points: [rollerRink], reach: 37.486, volume: 0.344 },
  {
    voice: "skates",
    points: Array.from({ length: 8 }, (_, i) => ({
      x: rollerRink.x + 8.411 * Math.sin((i * Math.PI) / 4),
      z: rollerRink.z + 13.471 * Math.cos((i * Math.PI) / 4),
    })),
    reach: 12.243,
    volume: 0.089,
  },
  {
    voice: "kite",
    points: [
      { x: 979.19, z: 568.948 },
      { x: 988.133, z: 578.28 },
    ],
    reach: 29.11,
    volume: 0.151,
  },
  { voice: "moorings", points: landings.map((p) => pierPoint(p, p.ramp + 1.12)), reach: 16.712, volume: 0.11 },
  { voice: "organ", points: [windOrgan], reach: 38.937, volume: 0.414 },
  { voice: "embers", points: [pizzeria], reach: 13.271, volume: 0.139 },
  { voice: "pizzeria", points: [{ x: pizzeria.x - 1.895, z: pizzeria.z + 0.246 }], reach: 15.348, volume: 0.158 },
  { voice: "penguins", points: [{ x: rookery.x - 8.121, z: rookery.z - rookery.spacing }], reach: 29, volume: 0.234 },
  {
    voice: "penguins",
    points: [{ x: rookery.x + 8.121, z: rookery.z + rookery.spacing }],
    reach: 29,
    volume: 0.234,
    shift: rookery.shift,
  },
  { voice: "hydrophone", points: [whaleHall], reach: 28.49, volume: 0.246 },
  { voice: "coastRadio", points: [{ x: signalHouse.x, z: signalHouse.z - 3.527 }], reach: 34.735, volume: 0.194 },
  { voice: "batting", points: [battingLane], reach: 31.493, volume: 0.301 },
  { voice: "moorings", points: [sunfin], reach: 18.551, volume: 0.132 },
  { voice: "moonJellies", points: jellySites, reach: 21.648, volume: 0.179 },
  { voice: "kingfisher", points: [kingfisher], reach: 28.933, volume: 0.213 },
  { voice: "glassblower", points: [glassWorks], reach: 15.734, volume: 0.196 },
  { voice: "welding", points: [{ x: shipLift.x + 3.883, z: shipLift.z + 3.192 }], reach: 22.672, volume: 0.167 },
  { voice: "freight", points: [portHalls[0]], reach: 37.761, volume: 0.211 },
  { voice: "roaster", points: [{ x: portHalls[1].x, z: portHalls[1].z - 13.013 }], reach: 29.376, volume: 0.179 },
  {
    voice: "locomotive",
    points: [{ x: portHalls[2].x - 12.147, z: portHalls[2].z + 11.186 }],
    reach: 36.972,
    volume: 0.255,
  },
  {
    voice: "paradeHall",
    points: [{ x: portHalls[3].x + 12.168, z: portHalls[3].z + 14.726 }],
    reach: 35.821,
    volume: 0.166,
  },
  { voice: "gardenRail", points: [miniatureLine], reach: 23.867, volume: 0.159 },
  { voice: "firePump", points: [], reach: 35.066, volume: 0.194 },
  { voice: "seaSpray", points: [], reach: 29.148, volume: 0.186 },
  { voice: "hydraulics", points: [exercise], reach: 29.348, volume: 0.165 },
  { voice: "shishi", points: [lionGate], reach: 28.68, volume: 0.181 },
  ...waterHarps.map((point) => ({
    voice: "waterHarp" as const,
    points: [point],
    shift: point.shift,
    reach: 22.862,
    volume: 0.137,
  })),
  {
    voice: "reedFrogs",
    points: [
      { x: 194, z: 1339.112 },
      { x: 231, z: 1359.34 },
    ],
    reach: 38.981,
    volume: 0.113,
  },
  { voice: "griddle", points: booths.filter((b) => hot(b.t)).map(stallFront), reach: 9.641, volume: 0.201 },
  {
    voice: "iceBox",
    points: booths.filter((b) => b.t === Menu.Ice || b.t === Menu.Ramune).map(stallFront),
    reach: 7.388,
    volume: 0.194,
  },
  { voice: "prismVinyl", prism: 1, points: [player], reach: 21.16, volume: 0.351 },
  { voice: "tapeDeck", prism: 2, points: [prismSites[2].point(17.853, -11.886)], reach: 9.36, volume: 0.09 },
  { voice: "lunaCafe", prism: 0, points: [prismSites[0].point(11.08, -15.661)], reach: 15.85, volume: 0.139 },
  { voice: "roofSpray", points: [], reach: 31, volume: 0.302 },
  { voice: "hoist", points: [], reach: 0, volume: 0.164 },
  { voice: "tugMotor", points: [], reach: 27.367, volume: 0.213 },
  { voice: "towWheels", points: [], reach: 17.651, volume: 0.243 },
  { voice: "towerRadio", points: [], reach: 0, volume: 0.216 },
  { voice: "tenderLift", points: [tender], reach: 24.537, volume: 0.183 },
  { voice: "iris", points: [{ x: 1838, z: -1.711 }], reach: 26.835, volume: 0.29 },
  { voice: "rose", points: [{ x: 1682, z: -1.711 }], reach: 26.835, volume: 0.286 },
  { voice: "peacock", points: [peacockPool], reach: 39.82, volume: 0.318 },
  { voice: "airship", points: [auroraHall], reach: 36.21, volume: 0.155 },
  ...kineticWalk.map((point) => ({ voice: point.voice, points: [point], reach: 27.965, volume: 0.238 })),
  { voice: "parkWater", points: [...parks, pelicanPool, petFountain], reach: 35.917, volume: 0.258 },
  { voice: "saxGarden", points: parks.filter((q) => q.name === "Swing"), reach: 42.111, volume: 0.337 },
  { voice: "luckyBao", points: [{ x: 1917.63, z: 628.867 }], reach: 26.723, volume: 0.186 },
  { voice: "teaPour", points: [], reach: 0, volume: 0 },
  { voice: "courtBeat", points: [sportsShop], reach: 22.62, volume: 0.291 },
  { voice: "hotPlate", points: [{ x: tidePlaza.x - 9.186, z: tidePlaza.z - 0.731 }], reach: 17.117, volume: 0.226 },
  {
    voice: "floatSong",
    points: [{ x: tidePlaza.x + netRig.x, z: tidePlaza.z + netRig.z }],
    reach: 19.667,
    volume: 0.193,
  },
  { voice: "honeyBell", points: [market], reach: 22.579, volume: 0.201 },
  { voice: "orchidChord", points: [market], reach: 26.627, volume: 0.184 },
  { voice: "angler", points: [{ x: coral.x + coral.arch, z: coral.z }], reach: 21.447, volume: 0.313 },
  { voice: "airPump", points: [{ x: pit.x - 0.884, z: pit.z + 1.416 }], reach: 16.148, volume: 0.203 },
  { voice: "courier", points: [moonPost], reach: 19.739, volume: 0.252 },
  { voice: "pageWaltz", points: [moonPost], reach: 32.159, volume: 0.263 },
  { voice: "paperbacks", points: [usedBooks], reach: 16.812, volume: 0.168 },
  { voice: "softServe", points: [machine], reach: 12.638, volume: 0.228 },
  { voice: "cherryBop", points: [jukebox], reach: 43.726, volume: 0.318 },
  { voice: "carhop", points: [carhopLane], reach: 8.223, volume: 0.191 },
  { voice: "tideBand", points: [tideStage], reach: 49.671, volume: 0.374 },
  { voice: "pianola", points: [pianola], reach: 35.56, volume: 0.327 },
  { voice: "elephant", points: [{ x: elephant.x, z: elephant.z - 7.051 }], reach: 37.278, volume: 0.331 },
  { voice: "canaries", points: [{ x: singingEngine.x - 2.984, z: singingEngine.z }], reach: 21.232, volume: 0.267 },
  { voice: "stationAir", points: [wisteria], reach: 35.781, volume: 0.28 },
  { voice: "transferTable", points: [pivot], reach: 53.131, volume: 0.341 },
  {
    voice: "cycleMotor",
    points: [{ x: comet.x + comet.display, z: comet.z - comet.gallery }],
    reach: 17.118,
    volume: 0.231,
  },
  { voice: "saltRun", points: [comet], reach: 18.914, volume: 0.172 },
  {
    voice: "rigging",
    points: [
      { x: 3459.053, z: -194.142 },
      { x: windClub.x + 9.376, z: windClub.z + 4.787 },
      { x: 3458.094, z: -227.832 },
    ],
    reach: 23.76,
    volume: 0.147,
  },
  { voice: "boardPolish", points: [{ x: windClub.x - 5.324, z: windClub.z - 1.113 }], reach: 13.638, volume: 0.137 },
  {
    voice: "seaOtters",
    points: [{ x: otterPoint.x + rafts[0].x, z: otterPoint.z + rafts[0].z }],
    reach: 21.388,
    volume: 0.207,
  },
  { voice: "fireflySong", points: [campStage], reach: 28.749, volume: 0.361 },
  { voice: "logFire", points: [campfire], reach: 18.773, volume: 0.142 },
  { voice: "fetchDog", points: [discPark], reach: 31.531, volume: 0.234 },
  { voice: "poppyMusic", points: [poppyHill], reach: 32.487, volume: 0.197 },
  { voice: "weddingPeal", points: [bower], reach: 44.302, volume: 0.227 },
];
export function sportsLevel(p: Point) {
  const u = p.x - sportsShop.x,
    v = Math.abs(p.z - sportsShop.z);
  if (u < -6.33 || v > 11.586 || u > 16.423) return 0;
  return smooth(-6.33, -3.981, u) * smooth(11.586, 5.311, v) * smooth(16.423, 3.687, u);
}
export function boutiqueLevel(p: Point) {
  if (p.x < 1651 || p.x > 1869 || p.z > 26 || p.z < -23) return 0;
  const x = Math.abs(Math.abs(p.x - 1760) - 78);
  const room = smooth(16.46, 12.779, x) * smooth(-19.76, -17.14, p.z) * smooth(10.03, 5.11, p.z);
  const front = smooth(6.918, 2.37, x) * smooth(19.355, 4.18, p.z) * smooth(-2.224, 1.111, p.z);
  const side = smooth(6.61, 1.89, Math.abs(p.z + 14.04)) * smooth(23.51, 11.19, x);
  return Math.max(room, front, side);
}
export function salonLevel(p: Point) {
  const dx = Math.abs(p.x - lumina.x),
    dz = Math.abs(p.z - lumina.z);
  return smooth(7.184, 4.617, dx) * smooth(18.1, 11.013, dz);
}
const first = -3;
const roofSpray = areas.findIndex((q) => q.voice === "roofSpray");
export const teaPour = first - areas.findIndex((q) => q.voice === "teaPour");
const towerRadio = areas.findIndex((q) => q.voice === "towerRadio");
const hoist = areas.findIndex((q) => q.voice === "hoist");
export const rideStart = first - areas.length;
export const foilStart = rideStart - coasterSounds.length;
export const rideField = (id: number) => id <= rideStart && id > rideStart - rideSounds.length;
export const ambienceFor = (id: number) => areas[first - id]?.voice ?? rideSounds[rideStart - id];
function shielding(room: (typeof workshops)[number], listener: Point) {
  const u = Math.abs(listener.x - room.x),
    v = Math.abs(listener.z - room.z);
  const scale = Math.max((u * 2) / room.w, (v * 2) / room.d);
  if (scale <= 1) return 0;
  const side = Math.min(u, v) / scale;
  return smooth(1, 1.167, scale) * smooth(doorHalf - 0.817, doorHalf + 0.58, side);
}
export function clockChime(
  previous: number,
  hour: number,
  p: Point,
  altitude: number,
  play: (center: Point, key: number, offset: number, gain: number) => void,
) {
  const strike = Math.floor(hour);
  if (previous >= strike || hour - previous > 0.004 || strike < 6 || strike > 22) return;
  const bell = { x: lumina.x, z: lumina.z + 25.022 };
  const range = Math.hypot(dist(bell, p), altitude);
  if (range < 76) {
    const volume = (0.152 * smooth(76, 7, range)) / (1 + 0.018 * range);
    const count = strike % 4 || 4;
    for (let i = 0; i < count; i++) {
      const start = range / 343 + i * 1.451;
      play(bell, 76, start, volume);
      play(bell, 76, start + 0.459, volume * 0.751);
    }
  }
  const arrival = { x: 986, z: -179 };
  const distance = Math.hypot(dist(arrival, p), altitude);
  if (distance < 85) {
    const level = (0.158 * (1 - smooth(11, 85, distance))) / (1 + 0.017 * distance);
    [69, 73, 76, 83].forEach((key, i) => play(arrival, key, distance / 343 + 0.296 * i, level * (1 - 0.091 * i)));
  }
  if (strike === 8 || strike === 12 || strike === 15) {
    const school = { x: -441.796, z: -284.166 };
    const d = Math.hypot(dist(school, p), altitude);
    if (d < 101) {
      const level = (0.157 * (1 - smooth(9, 101, d))) / (1 + 0.016 * d);
      [72, 69, 65, 67, 69, 62, 65].forEach((key, i) =>
        play(school, key, d / 343 + i * 0.417 + (i > 3 ? 0.362 : 0), level * (i % 4 === 0 ? 1 : 0.771)),
      );
    }
  }
  for (const [i, site] of civicHalls.entries()) {
    const d = Math.hypot(dist(site, p), altitude);
    if (d >= 132) continue;
    const level = (0.183 * (1 - smooth(8, 132, d))) / (1 + 0.019 * d);
    const sounds = i === 0 ? [55, 62, 64, 59] : [74, 71, 67];
    sounds.forEach((key, j) => play(site, key, d / 343 + j * (i === 0 ? 0.746 : 0.561), level * (j === 0 ? 1 : 0.788)));
  }
}

export function soundwalk(
  p: Point,
  altitude: number,
  hour: number,
  rain: number,
  speed: number,
  play: PlayField,
  time = 0,
  terrace?: number,
  train?: BaggageRun,
  control = false,
  server?: Point,
) {
  if (control) {
    play(first - towerRadio, controlDeck, areas[towerRadio].volume, 4271, 0.165, 0);
    return;
  }
  if (terrace !== undefined) {
    const i = roofSpray,
      j = hoist;
    const moving = smooth(0.011, 1.372, terrace) * smooth(reachedRoof, 2.914, terrace);
    const door =
      smooth(reachedRoof - 0.04, reachedRoof + 0.151, terrace) * smooth(walkStart, walkStart - 0.213, terrace);
    if (moving + 0.47 * door > 0.004)
      play(first - j, p, areas[j].volume * (moving + 0.47 * door), 391 + 581 * moving + 2713 * door, 0, 0);
    if (terrace < reachedRoof) return;
    const [a, b, w, d] = mirrorPool,
      x = coastSite.x + a,
      z = coastSite.z + b;
    const pos = { x: x + clamp(p.x - x, -w * 0.387, w * 0.387), z: z + clamp(p.z - z, -d * 0.283, d * 0.283) };
    const distance = dist(p, pos);
    const wet = smooth(areas[i].reach, 2.74, distance);
    const room = inCoastLift(p, coastTop) ? 0.586 * smooth(reachedRoof, walkStart, terrace) : 1;
    if (room * wet > 0.008)
      play(first - i, pos, areas[i].volume * room * wet, 1301 + 8864 * wet, 0.766 * smooth(0.46, 9, distance), 0);
    return;
  }
  const day = smooth(5.11, 6.53, hour) * smooth(19.74, 17.83, hour);
  const rush = clamp(speed / 21);
  for (let i = 0; i < areas.length; i++) {
    const { voice, points, reach, volume, room } = areas[i];
    let gain = volume * (1 - 0.526 * rush);
    if (voice === "songbirds") gain *= day * (1 - 0.784 * rain) * (0.641 + 0.36 * smooth(12, 6, hour));
    else if (voice === "crickets") gain *= (1 - day) * (1 - 0.697 * rain);
    else if (voice === "reedFrogs") gain *= (1 - 0.885 * day) * (0.913 + 0.224 * rain);
    else if (voice === "logFire") gain *= 1 - 0.764 * rain;
    else if (voice === "rainfall") gain *= rain;
    else if (voice === "cycleMotor")
      gain *=
        smooth(comet.rx + 1, comet.rx - 1.32, Math.abs(p.x - comet.x)) *
        smooth(comet.rz + 1, comet.rz - 1.32, Math.abs(p.z - comet.z));
    else if (voice === "salon") gain *= salonLevel(p);
    else if (voice === "marineEngine" || (voice === "boat" && !room))
      gain *= smooth(14.43, 9.89, Math.abs(p.z - boatworks.z));
    else if (voice === "kite" && !room) gain *= 0.796 + 0.771 * rain;
    else if (voice === "organ") gain *= 0.931 + 0.316 * rain;
    else if (voice === "floatSong") gain *= 0.853 + 0.291 * rain;
    else if (voice === "furin") gain *= 0.84 + 0.257 * rain;
    else if (voice === "sprinklers") gain *= watering(hour, rain);
    else if (voice === "classroom") gain *= smooth(7, 8, hour) * smooth(17, 15.78, hour);
    else if (room || voice === "lounge") gain *= 0.48 + 0.52 * smooth(5, 8, hour) * smooth(23.945, 21.4, hour);
    if (gain < 0.002 || altitude > reach) continue;
    if (voice === "tugMotor" || voice === "towWheels") {
      if (!train) continue;
      const motor = voice === "tugMotor";
      const source = train.tow[motor ? 0 : 2];
      const dx = p.x - source.x,
        dz = p.z - source.z;
      if (Math.abs(dx) > reach || Math.abs(dz) > reach) continue;
      const d = Math.hypot(dx, dz, altitude);
      const rpm = clamp(train.speed / 4.74);
      const dot = (dx * Math.sin(source.yaw) - dz * Math.cos(source.yaw)) / Math.max(0.21, d);
      const shift = 343 / (343 - train.speed * dot);
      const proximity = smooth(reach, 1.564, d);
      const level = (gain * proximity * (motor ? 0.293 + 0.707 * rpm : Math.sqrt(rpm))) / (1 + 0.041 * d);
      const rate = motor ? 0.689 + 0.917 * rpm : 0.324 + 0.668 * rpm;
      if (level > 0.002)
        play(
          first - i,
          source,
          level,
          969 + proximity * (motor ? 3827 : 7144),
          0.798 * smooth(0.56, 5.73, d),
          0,
          rate * shift,
        );
      continue;
    }
    if (voice === "firePump" || voice === "seaSpray") {
      const source = jetSound(p, altitude, time, reach, voice === "seaSpray");
      if (source)
        play(
          first - i,
          source.point,
          source.power * gain,
          1286 + 6532 * source.power,
          0.791 * smooth(1, 10.331, dist(p, source.point)),
          0,
        );
      continue;
    }
    let focus: Point | undefined;
    let r2 = reach * reach - altitude * altitude;
    for (const origin of points) {
      let point = origin;
      if (voice === "honeyBell") {
        if (Math.abs(origin.x - p.x) > 27 || Math.abs(origin.z - p.z) > 27) continue;
        const phase = mobilePhase(time);
        point = { x: origin.x + mobileRadius * Math.sin(phase), z: origin.z + mobileRadius * Math.cos(phase) };
      }
      if (voice === "fetchDog") {
        if (Math.abs(p.x - origin.x) > 52 || Math.abs(p.z - origin.z) > 36) continue;
        const q = runAt(time);
        point = { x: origin.x + q.x, z: origin.z + q.z };
      }
      if (voice === "carhop") {
        if (!server) continue;
        point = server;
      }
      if (voice === "courier") {
        if (Math.abs(origin.x - p.x) > 23 || Math.abs(origin.z - p.z) > 23) continue;
        const bird = mailFlight(time);
        point = { x: origin.x - bird.z, z: origin.z + bird.x };
      }
      if (voice === "gardenRail") {
        if (Math.abs(origin.x - p.x) > 32 || Math.abs(origin.z - p.z) > 32) continue;
        const pos = miniaturePosition(time);
        point = { x: origin.x + pos.x, z: origin.z + pos.z };
      }
      const dx = point.x - p.x,
        dz = point.z - p.z;
      const d = dx * dx + dz * dz;
      if (d < r2) {
        r2 = d;
        focus = point;
      }
    }
    if (!focus) continue;
    const d = Math.sqrt(r2 + altitude * altitude);
    const hall = areas[i].prism;
    const wall = room
      ? shielding(room, p)
      : hall !== undefined
        ? shopWall(hall, p)
        : voice === "pianola"
          ? smooth(musicShop.x - 5.231, musicShop.x - 5.973, p.x)
          : 0;
    const boutique = voice === "iris" || voice === "rose";
    const proximity =
      voice === "courtBeat"
        ? sportsLevel(p) * smooth(8.631, 2.74, Math.abs(altitude))
        : boutique
          ? boutiqueLevel(p) * smooth(7.037, 2.213, Math.abs(altitude)) * smooth(reach, 17.4, d)
          : 1 - smooth(room ? 5.77 : 2.413, reach, d);
    const level = gain * proximity * (1 - wall * 0.776);
    if (level < 0.001) continue;
    const cutoff = 963 + (1 - wall) * (1781 + 8118 * proximity);
    const pan =
      voice === "honeyBell" || voice === "courier" || voice === "carhop"
        ? 0.656 * smooth(0.173, 4.411, d)
        : 0.78 * smooth(1.78, room ? 13.466 : 8.87, dist(p, focus));
    play(
      first - i,
      focus,
      level,
      cutoff,
      boutique ||
        voice === "fireflySong" ||
        voice === "stationAir" ||
        voice === "saltRun" ||
        voice === "orchidChord" ||
        voice === "elephant" ||
        voice === "pianola" ||
        voice === "tideBand" ||
        voice === "cherryBop" ||
        voice === "pageWaltz" ||
        voice === "courtBeat" ||
        voice === "prismVinyl" ||
        voice === "airMail" ||
        voice === "rollers" ||
        voice === "organ" ||
        voice === "hydrophone" ||
        voice === "moonJellies"
        ? pan * 0.339
        : pan,
      areas[i].shift ?? 0,
    );
  }
}
