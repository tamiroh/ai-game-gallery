import { regattaQuay } from "./regatta";
import { rosa, galleryView } from "./rosa";
import { pasture, pastureSeat } from "./grazing";
import { links } from "./links";
import { millSeat, flourMill } from "./grist";
import { bluePool } from "./pearl-rise";
import { musicTable, trio } from "./tarantella";
import { windsock } from "./soaring";
import { bonsho, bellSeat } from "./bell";
import { footStation } from "./sunrise";
import { inclineSeat } from "./incline";
import { diveClub } from "./reef";
import { brassRoom, jazzSeat, jazzTitle } from "./bluehour";
import { centerCourt } from "./tennis";
import { circuitClub } from "./circuit";
import { mariner, fishingSeat } from "./fishing";
import { airTour, launchField } from "./aerostat";
import { eastTerminal } from "./transit";
import { foundry } from "./machine";
import { keep, moatView } from "./canal";
type Seat = { x: number; y: number; z: number; yaw: number; pitch: number; fov: number };
interface Destination {
  id: string;
  name: string;
  sound: string;
  detail: string;
  x: number;
  z: number;
  color: number;
  arrival: number;
  instrument?: number;
  radius: number;
  enter: string;
  exit: string;
  range: number;
  music: boolean;
  view: (elapsed: number) => Seat;
}
export const crownTower = { x: 1760, z: -76, level: 226.241 };
export const loungeAngle = (t: number) => -1.18 - (t * Math.PI) / 41;
export const opera = { x: 2354, z: 585 };
export const stageCenter = { x: opera.x, y: 12, z: opera.z - 21 };
export const jadeCircle = { x: 1872, z: 453.5 };
export const procession = (t: number) => (t * Math.PI) / 21 - 0.657;
export const clockTower = { x: 2464, z: -1101, floor: 41.61 };
export const instruments = ["Analog synth", "Electric piano", "Drum machine", "Tower carillon"];
export const tropics = { x: 2464, z: -556, rx: 47, rz: 66 };
export const orchid = { x: tropics.x, z: tropics.z + 25, y: 1.142 };
function auditoriumSeat(x: number, y: number, z: number, yaw: number, pitch: number, fov: number) {
  return { x: stageCenter.x + x, y: stageCenter.y + y, z: stageCenter.z + z, yaw, pitch, fov };
}
export const concertViews = ["Main hall", "Podium", "Violins", "Cellos", "Conductor", "Balcony"];
export function performanceSeat(t: number, index: number) {
  const n = Math.sin((t * Math.PI) / 17),
    v = Math.cos((t * Math.PI) / 14);
  switch (index) {
    case 1:
      return auditoriumSeat(0, 2.018 + 0.021 * v, 3.257, 0.088 * n, -0.136, 74);
    case 2:
      return auditoriumSeat(-1.341 + 0.124 * n, 1.615 + 0.1 * v, 4.163, -0.772 - 0.042 * v, -0.213, 49.27);
    case 3:
      return auditoriumSeat(1.287 - 0.178 * n, 1.634 + 0.091 * n, 4.298, 0.697 + 0.023 * v, -0.234, 49.49);
    case 4:
      return auditoriumSeat(0.646 * n, 1.392 + 0.11 * v, 0.893, -Math.PI + Math.atan2(0.646 * n, 2.834), 0.014, 44.84);
    case 5:
      return auditoriumSeat(10.832, 7.735, 13.827, -0.654, -0.272, 51.419);
    default: {
      const d = 12.116 + v * 2.342;
      const y = 3.836 + 1.446 * v;
      return auditoriumSeat(5.78 * n, y, d, -Math.atan2(5.231 * n, d + 0.472), Math.atan2(2.237 - y, d + 1), 43.317);
    }
  }
}
export const eastRecordings = [
  {
    id: "lounge",
    name: "Crown Center",
    sound: "Sky lounge",
    detail: "Ride up to the revolving café. A vibraphone trio plays above the city lights.",
    x: crownTower.x,
    z: crownTower.z + 43.2,
    color: 0xffc051,
    arrival: 0,
    radius: 13,
    range: 49,
    music: true,
    enter: "Visit the sky lounge",
    exit: "Back to the plaza",
    view(t: number) {
      const yaw = loungeAngle(t);
      const { x, z, level } = crownTower;
      return {
        x: x + 18.987 * Math.sin(yaw),
        y: level + 1.629 + 0.007 * Math.sin(1.48 * t),
        z: z - 18.987 * Math.cos(yaw),
        yaw,
        pitch: -0.247,
        fov: 62,
      };
    },
  },
  {
    id: "moat",
    name: "Hibiki Castle",
    sound: "Koto by the moat",
    detail: "A koto rings out from the garden. Sail beneath the red bridges to see the keep from the water.",
    x: keep.x - 24,
    z: keep.z + 94,
    color: 0xffa2ac,
    arrival: 0.12,
    radius: 13,
    range: 82,
    music: true,
    enter: "Cruise the moat",
    exit: "Back to castle pier",
    view: moatView,
  },
  {
    id: "dragon",
    name: "Jade Gate",
    sound: "Dragon dance",
    detail: "A pearl leads a silk dragon through the square. Follow its steps to the beat of drums and cymbals.",
    x: jadeCircle.x,
    z: jadeCircle.z + 21.78,
    color: 0xff5844,
    arrival: 0,
    radius: 16.27,
    range: 92,
    music: true,
    enter: "Watch the dragon dance",
    exit: "Leave the show",
    view(t: number) {
      const phi = procession(t),
        blend = 0.874 + 0.157 * Math.cos(phi);
      const yaw = Math.atan2(10.724 * Math.sin(phi) * blend, 18.044 - 10.881 * Math.cos(phi));
      return {
        x: jadeCircle.x,
        y: 1.846,
        z: jadeCircle.z + 18.044,
        yaw,
        pitch: 0.116 + 0.062 * Math.cos(phi),
        fov: 53.86,
      };
    },
  },
  {
    id: "carillon",
    name: "East College",
    sound: "Clock tower",
    instrument: 3,
    detail: "Climb the campanile to play thirteen bronze bells. Record them over your own loop.",
    x: clockTower.x,
    z: clockTower.z + 21.07,
    color: 0xffb974,
    arrival: 0,
    radius: 12.25,
    range: 89,
    music: true,
    enter: "Play the bells",
    exit: "Back to campus",
    view() {
      return {
        x: clockTower.x,
        y: clockTower.floor + 2.456,
        z: clockTower.z + 4.244,
        yaw: 0,
        pitch: -0.118,
        fov: 51.6,
      };
    },
  },
  {
    id: "butterfly",
    name: "Glass Gardens",
    sound: "Tropical birds",
    detail: "Songbirds call to one another over the water. Watch a blue butterfly settle on the flowers.",
    x: orchid.x,
    z: orchid.z + 6.881,
    color: 0x73efbb,
    arrival: 0,
    radius: 10.163,
    range: 76,
    music: false,
    enter: "Watch butterflies",
    exit: "Back to gardens",
    view(t: number) {
      return {
        x: orchid.x + 0.015 * Math.sin(t * 0.386),
        y: orchid.y + 0.203 + 0.009 * Math.sin(t * 1.042),
        z: orchid.z + 0.543,
        yaw: -0.043,
        pitch: -0.192,
        fov: 36.16,
      };
    },
  },
  {
    id: "musicbox",
    name: "The Foundry",
    sound: "Marble machine",
    detail: "A brass music box fills the old rolling mill. Two marbles bounce out a melody, joined by drums and bass.",
    x: foundry.x,
    z: foundry.z + 25.664,
    color: 0xffbc56,
    arrival: 0,
    radius: 16,
    range: 91,
    music: true,
    enter: "Watch the machine",
    exit: "Back to the mill",
    view(t: number) {
      const u = Math.sin((t * Math.PI) / 13.6),
        v = Math.cos((t * Math.PI) / 8.27);
      const x = 11.83 * u,
        y = 10.731 - 2.757 * v;
      const d = 32.44 + 6.86 * v;
      return {
        x: foundry.x + x,
        y,
        z: foundry.z + d,
        yaw: -Math.atan2(x * 0.951, d - 6.316),
        pitch: Math.atan2(9.33 - y, d - 4.113),
        fov: 49.32,
      };
    },
  },
  {
    id: "departures",
    name: "East Terminal",
    sound: "Departure chime",
    detail: "A chime echoes under the station roof. Take the Bay Express across the strait to the airport.",
    x: eastTerminal.x,
    z: eastTerminal.z + 3.945,
    arrival: 0,
    color: 0x6ac6ff,
    range: 87,
    music: false,
  },
  {
    id: "symphony",
    name: "Coral Hall",
    sound: "Pearl waltz",
    detail:
      "Beyond the stained glass, a conductor lifts the baton. Watch the orchestra play a waltz in three-quarter time.",
    x: opera.x,
    z: opera.z + 53.246,
    arrival: 0,
    color: 0xff866e,
    range: 81,
    music: true,
    radius: 11.623,
    enter: "Hear the orchestra",
    exit: "Back to the plaza",
    view: (t: number) => performanceSeat(t, 0),
  },
  {
    id: "balloon",
    name: "Skyline Park",
    sound: "Hot air balloons",
    detail:
      "Hear the burner roar over the grass. Drift above Coral Hall and the River Tram, then circle the city skyline.",
    x: launchField.x,
    z: launchField.z + 9.2,
    arrival: 0,
    color: 0xff8659,
    range: 97,
    music: false,
    radius: 13.27,
    enter: "Fly in a balloon",
    exit: "Back to the park",
    view: (t: number) => airTour(t, 0),
  },
  {
    id: "fishing",
    name: "Mariner Market",
    sound: "Gulls at the pier",
    detail:
      "Listen for the gulls and the clink of the rigging. Try catch-and-release fishing off the south pier and find nine species.",
    x: mariner.x,
    z: mariner.z + 82,
    arrival: 0,
    color: 0x62eadf,
    range: 83,
    music: false,
    radius: 10.2,
    enter: "Go fishing",
    exit: "Back to market",
    view: fishingSeat,
  },
  {
    id: "circuit",
    name: "Coast Circuit",
    sound: "Flying lap",
    detail: "Race an electric speedster along the waterfront. Beat the clock, then chase the ghost of your best lap.",
    ...circuitClub,
    arrival: Math.PI / 2,
    color: 0xff5738,
    range: 77,
    music: false,
    radius: 24.647,
    enter: "Race a time trial",
    exit: "Exit race",
    view: () => ({ x: 2944, y: 2.77, z: 57, yaw: 0, pitch: -0.158, fov: 65 }),
  },
  {
    id: "tennis",
    name: "College Open",
    sound: "Match point",
    detail: "Hear the rally from the waterfront trail. Take the court, aim down the line and play to five points.",
    x: centerCourt.x,
    z: centerCourt.z + 27.86,
    arrival: 0,
    color: 0xdbff67,
    range: 79,
    music: false,
    radius: 11.41,
    enter: "Play tennis",
    exit: "Leave court",
    view: () => ({ x: centerCourt.x, y: 6.291, z: centerCourt.z + 22.197, yaw: 0, pitch: -0.386, fov: 44.326 }),
  },
  {
    id: "jazz",
    name: "The Brass Room",
    sound: jazzTitle,
    detail:
      "Find the old jazz cellar on Golden Coast. Pull up a chair or play a chorus on the vibraphone with the house band.",
    x: brassRoom.x,
    z: brassRoom.z - 25.621,
    arrival: Math.PI,
    color: 0xffb868,
    range: 63.293,
    music: true,
    radius: 11.16,
    enter: "Enter jazz club",
    exit: "Leave club",
    view: jazzSeat,
  },
  {
    id: "reef",
    name: "Coral Reef",
    sound: "Beneath the tide",
    detail:
      "Dive from Breakers Beach. Swim through sunlit arches, find a shipwreck and photograph ten species in the wild.",
    x: diveClub.x,
    z: diveClub.z,
    arrival: Math.PI,
    color: 0x75ffdf,
    range: 61.39,
    music: true,
    radius: 10.731,
    enter: "Dive the reef",
    exit: "Surface",
    view: () => ({ x: diveClub.x, y: 2, z: diveClub.z, yaw: Math.PI, pitch: -0.17, fov: 62 }),
  },
  {
    id: "falls",
    name: "Mizu Falls",
    sound: "Twin cascades",
    detail:
      "Follow the stone steps to a pair of waterfalls. Cross the red bridge or ride the funicular to Cloud Temple.",
    x: footStation.x,
    z: footStation.z + 3.151,
    arrival: 2.331,
    color: 0x75ffe8,
    range: 105,
    music: false,
    radius: 13.432,
    enter: "Ride to Cloud Temple",
    exit: "Arrive at temple",
    view: inclineSeat,
  },
  {
    id: "temple",
    name: "Cloud Temple",
    sound: "Bronze bell",
    detail:
      "Stand under the eaves above the city. Hold to draw the wooden striker back. Let go and listen for the echo across the valley.",
    x: bonsho.x + 9.486,
    z: bonsho.z + 2,
    arrival: -Math.PI * 0.5,
    color: 0xffbe73,
    range: 49.562,
    music: true,
    radius: 12.817,
    enter: "Ring the bell",
    exit: "Leave belfry",
    view: bellSeat,
  },
  {
    id: "glide",
    name: "Sunrise Point",
    sound: "Silk in the wind",
    detail:
      "Launch a paraglider above the bay. Fly through the turquoise rings to catch lift, follow the soaring course, or roam the sky.",
    x: windsock.x,
    z: windsock.z,
    arrival: -Math.PI * 0.5,
    color: 0x8dfbe8,
    range: 65.31,
    music: false,
    radius: 16.413,
    enter: "Fly a paraglider",
    exit: "Return to launch",
    view: () => ({ x: windsock.x, y: 114, z: windsock.z, yaw: -Math.PI * 0.5, pitch: -0.367, fov: 64 }),
  },
  {
    id: "serenade",
    name: "Riviera",
    sound: "Lemon tarantella",
    detail:
      "Find the café on the square. Join an accordion, guitar and mandolin trio with a tambourine, or listen from the rooftops.",
    x: trio.x,
    z: trio.z + 7.729,
    arrival: 0,
    color: 0xffa449,
    range: 81.61,
    music: true,
    radius: 12.127,
    enter: "Listen to the trio",
    exit: "Leave table",
    view: musicTable,
  },
  {
    id: "azure",
    name: "Azure Hotel",
    sound: "Floating chords",
    detail:
      "Take a flamingo float for a spin in the infinity pool. Splash the six beach balls to play notes over a poolside bossa nova.",
    x: bluePool.x,
    z: bluePool.z - 17.681,
    arrival: Math.PI,
    color: 0xff78ad,
    range: 58.516,
    music: true,
    radius: 9.992,
    enter: "Float in the pool",
    exit: "Leave pool",
    view: () => ({
      x: bluePool.x,
      y: bluePool.y + 2.534,
      z: bluePool.z - 11.351,
      yaw: Math.PI,
      pitch: -0.267,
      fov: 61,
    }),
  },
  {
    id: "windmill",
    name: "Mistral Mill",
    sound: "Wooden cogs",
    detail:
      "Look inside the white windmill above Lemon Hill. Watch the sails turn the great wooden gears, then step out to the balcony.",
    x: flourMill.x,
    z: flourMill.z + 20.278,
    arrival: 0,
    color: 0xffc44b,
    range: 82.416,
    music: false,
    radius: 15.141,
    enter: "Tour the windmill",
    exit: "Leave mill",
    view: millSeat,
  },
  {
    id: "golf",
    name: "Pearl Links",
    sound: "Putt and roll",
    detail:
      "Nine landmarks stand in miniature above the heliport. Bank shots off the rails and sink every putt. Completed holes are saved.",
    x: links.x,
    z: links.z + 5.72,
    arrival: 0,
    color: 0x69d984,
    range: 82.324,
    music: false,
    radius: 15.174,
    enter: "Play mini golf",
    exit: "Leave course",
    view: () => ({ x: links.x, y: links.y + 4.487, z: links.z - 11, yaw: 0, pitch: -0.341, fov: 62 }),
  },
  {
    id: "flock",
    name: "Clover Downs",
    sound: "Sheep bells",
    detail:
      "Whistle at the feeding rail to call the lambs. Watch them nibble their greens, then head uphill between rows of grapes.",
    x: pasture.x,
    z: pasture.z - 6.876,
    arrival: Math.PI,
    color: 0xffdc64,
    range: 52.388,
    music: false,
    radius: 10.812,
    enter: "Feed the sheep",
    exit: "Leave pasture",
    view: pastureSeat,
  },
  {
    id: "rosa",
    name: "Atelier Rosa",
    sound: "Glass harmonies",
    detail:
      "Browse eight travel prints in an open-air gallery. Save a favorite, then play the chimes up the hill on your way to the rose garden.",
    x: rosa.x,
    z: rosa.z + 13.34,
    arrival: 0,
    color: 0xff8eba,
    range: 49.263,
    music: false,
    radius: 21.126,
    enter: "See the prints",
    exit: "Leave gallery",
    view: galleryView,
  },
  {
    id: "regatta",
    name: "Alba Regatta",
    sound: "Skippers’ chorus",
    detail:
      "Take the helm of a racing catamaran. Sail through eight gates on the open sea and trim your sails for speed.",
    ...regattaQuay,
    arrival: Math.PI,
    color: 0xff9656,
    range: 55.135,
    music: true,
    radius: 16.942,
    enter: "Join regatta",
    exit: "Back to port",
    view: () => ({ x: regattaQuay.x, y: 3, z: regattaQuay.z, yaw: Math.PI, pitch: 0, fov: 63 }),
  },
] as const satisfies readonly (Destination | Omit<Destination, "radius" | "enter" | "exit" | "view">)[];
export const eastSites = eastRecordings.filter((q) => "view" in q);
export type Visit = (typeof eastRecordings)[number]["id"];
export const firstEasternTape = 30;
export const specialRoom = (index: number) => eastSites.find((q) => "instrument" in q && q.instrument === index);
