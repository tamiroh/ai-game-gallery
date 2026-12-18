import {
  boarding,
  boardingTime,
  pelican,
  pelicanRun,
  pelicanPose,
  runTime,
  pelicanViews,
  carDistance,
} from "./pelican-line";
import { byFetch, fetchViews } from "./disc-run";
import { byOtters, otterViews } from "./otter-point";
import { loftHeight } from "./machine";
import { atBao, baoSeat } from "./square-sites";
import { BaggageRun } from "./baggage-run";
import { cycleBarrier, onCycleBridge } from "./cycleway";
import { pierAt } from "./pier-access";
import { controlDeck, controlEntry, towerEntrance, walkControlDeck } from "./control-deck";
import { byLift, liftOrigin, liftStart, reachedRoof, walkStart, terraceHeight, walkTerrace } from "./coast-route";
import { beaconWall, onTower, stairTurn } from "./beacon-path";
import { type Memory, memory } from "./side-b/memory";
import { blueBox, telephone } from "./side-b/telephone";
import { Putting, greenViews, type GolfSave } from "./putt";
import { atelierViews, galleryView, chimes, chimeZ, rosa } from "./rosa";
import { Flock, farmViews } from "./grazing";
import { millSeat, millViews } from "./grist";
import { Pool, poolViews } from "./pool";
import { cafeViews, musicTable, pulse } from "./tarantella";
import { Regatta, regattaViews } from "./regatta";
import { Glider, glideBest, soarViews } from "./soaring";
import { TempleBell, bellSeat, bellViews } from "./bell";
import { inclineTime, inclineViews, inclineSeat, inclinePosition } from "./incline";
import { footStation, hillStation } from "./sunrise";
import { Dive, develop, type Album } from "./reef";
import { JazzSet, jazzViews, jazzSeat, recap, type Recap } from "./bluehour";
import { Tennis, tennisViews, tennisRecord, type TennisRecord } from "./tennis";
import { circuitClub, insideCourse, TimeTrial, lapViews, validReplay } from "./circuit";
import { onPromenade, riverPass } from "./eastbank";
import { Angling, logbook, type Logbook } from "./fishing";
import { airTour, balloonViews, balloonPose } from "./aerostat";
import { Transit, platforms as transitStops } from "./transit";
import { eastSites, instruments, performanceSeat, concertViews, type Visit } from "./visits";
import {
  City,
  approach,
  ballpark,
  cape,
  wharf,
  starHill,
  leafHouse,
  springs,
  boatRamp,
  gate,
  swanStart,
  shrineIslet,
  lake,
  lakeRadius,
  clamp,
  dist,
  height,
  inside,
  mix,
  places,
  ridingLevel,
  shrineHeight,
  signalHeight,
  inShuttle,
  drill,
  drillHeight,
  merry,
  type GroundPoint,
  rail,
  tower,
  shore,
  smooth,
  spawn,
  stops,
  wrap,
  venueAt,
  floorAt,
  type Point,
} from "./map";
import { bySeabird, jetViews } from "./air-tour";
import { lanternDeck } from "./lantern-pond";
import { sights } from "./sights";
import { Flight, helipads, nearestPad, validFlight, type Airspace, type FlightSave } from "./airspace";
import {
  Guide,
  type Channels,
  Route,
  lookAhead,
  mapPin,
  sightIndex,
  shopIndex,
  tours,
  marinaIndex,
  cableIndex,
  padIndex,
  busIndex,
  firstBus,
  transitIndex,
  firstTransit,
} from "./guide";
import { avoidShips, marinas, navigable, nearestMarina, sail, swell, waterLevel, type Fleet } from "./water";
import { busStops } from "./cityloop";
import type { Car } from "./junctions";
import type { Life } from "./life";
import { platforms, type Cableway } from "./cable";
import type { Railway } from "./railway";
import { saddle, pony } from "./carousel";
import { cabinAt, nearestCabin } from "./harbor";
import { lift, deckFloor, deckViews } from "./sky-deck";
import { nearLoop, loopHeight } from "./coral-path";
import type { Ground } from "./surfaces";
import type { Mix } from "./audio";

export type Tour =
  | Visit
  | "transit"
  | "none"
  | "wheel"
  | "carousel"
  | "pelican"
  | "fetch"
  | "otters"
  | "deck"
  | "rail"
  | "cable"
  | "bus"
  | "stands"
  | "fireworks"
  | "beacon"
  | "terrace"
  | "control"
  | "airliner"
  | "paddle"
  | "spa"
  | "tea"
  | "stars";
export type Action =
  | "tape"
  | "complete"
  | "mount"
  | "launch"
  | "land"
  | "brake"
  | "station"
  | "bell"
  | "takeoff"
  | "touchdown"
  | "gong"
  | "jingle"
  | "pool"
  | "whistle"
  | "feed"
  | "chime";
export const times = ["Live", "Sunset", "Night", "Day", "Dawn"];
export const skies = ["Clear", "Rain"];
export const startHour = 17.38;
export interface Control {
  throttle: number;
  steer: number;
  fast: boolean;
  brake: boolean;
  tapped?: boolean;
  look: number;
  tilt?: number;
  lift?: number;
}
export type LoopNote = { beat: number; shop: number; key: number };
export interface Save {
  overpass?: boolean;
  under?: boolean;
  ascent?: boolean;
  loop?: LoopNote[];
  fishing?: Logbook;
  reef?: Album;
  golf?: GolfSave;
  tennis?: TennisRecord;
  jazz?: Recap;
  lap?: number[];
  soaring?: number;
  sailing?: number;
  reverse?: Memory;
  collected: number[];
  meters: number;
  x: number;
  z: number;
  yaw: number;
  ride: boolean;
  hour: number;
  goal: number;
  tapeCount?: number;
  marinaCount?: number;
  busCount?: number;
  transitCount?: number;
  padCount?: number;
  air?: FlightSave;
  pin?: Point;
  sight?: string;
  marina?: number;
  parked?: GroundPoint & { yaw: number };
}
export interface Settings extends Mix {
  sky: number;
  time: number;
  quality: number;
}
const trips: Tour[] = ["wheel", "deck", "rail"];
export const storageKey = "baywave.1";
function validLaunch(state: Save) {
  return (
    state.marina !== undefined &&
    Number.isInteger(state.marina) &&
    !!marinas[state.marina] &&
    navigable(state.x, state.z)
  );
}
export function read() {
  try {
    const parsed = JSON.parse(localStorage.getItem(storageKey) || "{}");
    const state = parsed.state as Save;
    const data = parsed.settings as Settings;
    const settings: Settings = {
      music: clamp(Number.isFinite(data?.music) ? data.music : 57, 0, 100),
      effects: clamp(Number.isFinite(data?.effects) ? data.effects : 84, 0, 100),
      muted: !!data?.muted,
      station:
        [1, 2, 3].includes(data?.station) || (data?.station === 4 && memory(state?.reverse).finished > 0)
          ? data.station
          : 0,
      quality: [1, 2].includes(data?.quality) ? data.quality : 0,
      time: [1, 2, 3, 4].includes(data?.time) ? data.time : 0,
      sky: data?.sky === 1 ? 1 : 0,
    };
    if (
      state &&
      state.marina !== undefined &&
      Number.isInteger(state.marina) &&
      marinas[state.marina] &&
      !validLaunch(state)
    ) {
      const dock = marinas[state.marina];
      Object.assign(state, dock.berth, { yaw: dock.heading });
    }
    if (
      state &&
      [state.meters, state.hour, state.x, state.z, state.yaw].every(Number.isFinite) &&
      Array.isArray(state.collected) &&
      (shore.some((o) => inside(state, o)) || pierAt(state) || validLaunch(state) || validFlight(state, state.air))
    ) {
      const tapes = state.tapeCount ?? 12;
      if (state.goal >= tapes) state.goal += places.length - tapes;
      const docks = state.marinaCount ?? 7;
      if (state.goal >= places.length + marinaIndex + docks) state.goal += marinas.length - docks;
      const pads = state.padCount ?? 0;
      if (state.goal >= places.length + padIndex + pads) state.goal += helipads.length - pads;
      state.padCount = helipads.length;
      const stations = state.busCount ?? 0;
      if (state.goal >= firstBus + stations) state.goal += busStops.length - stations;
      const stops = state.transitCount ?? 0;
      if (state.goal >= firstTransit + stops) state.goal += transitStops.length - stops;
      state.transitCount = transitStops.length;
      if (state.pin) state.goal = mapPin;
      else if (state.sight) {
        const index = sights.findIndex((s) => s.id === state.sight);
        state.goal = index < 0 ? -1 : sightIndex + index;
      }
      state.busCount = busStops.length;
      state.tapeCount = places.length;
      state.marinaCount = marinas.length;
      return { state, settings };
    }
    return { settings };
  } catch {
    return { settings: { music: 57, effects: 84, muted: false, station: 0, sky: 0, time: 0, quality: 0 } as Settings };
  }
}
export function save(state: Save | undefined, settings: Settings) {
  try {
    localStorage.setItem(storageKey, JSON.stringify({ state, settings }));
  } catch {}
}
export class Simulation {
  p: GroundPoint = { ...spawn };
  yaw = 0;
  phase = 0;
  wheelSpin = 0;
  speed = 0;
  steering = 0;
  ride = true;
  marina = -1;
  parked?: Save["parked"];
  get surface() {
    if (this.trip === "control" || drillHeight(this.p.x, this.p.z) > 0) return "stone";
    if (this.trip === "terrace" || loftHeight(this.p.x, this.p.z) > 0) return "wood";
    if (nearLoop(this.p.x, this.p.z) && loopHeight(this.p.x, this.p.z) > 0) return "road";
    return this.p.overpass
      ? "road"
      : pierAt(this.p) || lanternDeck(this.p.x, this.p.z) > 0
        ? "wood"
        : this.terrain.at(this.p);
  }
  flight?: Flight;
  get flying() {
    return !!this.flight;
  }
  pool = new Pool();
  get floating() {
    return this.trip === "azure";
  }
  readonly regatta = new Regatta();
  get sailing() {
    return this.trip === "regatta";
  }
  glider = new Glider();
  get gliding() {
    return this.trip === "glide";
  }
  readonly dive = new Dive();
  get diving() {
    return this.trip === "reef";
  }
  readonly jazz = new JazzSet();
  get inClub() {
    return this.trip === "jazz";
  }
  readonly strikes = chimes.map(() => -10);
  readonly flock = new Flock();
  readonly golf = new Putting();
  get golfing() {
    return this.trip === "golf";
  }
  readonly tennis = new Tennis();
  get playingTennis() {
    return this.trip === "tennis";
  }
  readonly fish = new Angling();
  readonly trial = new TimeTrial();
  get racing() {
    return this.trip === "circuit";
  }
  pelicanLaunch = 0;
  railHeight = 0;
  trainSpeed = 0;
  seat = 0;
  bell = new TempleBell();
  shakes = 0;
  private shakerBeat = -1;
  private shakerDown = false;
  jingle = -1;
  meter = 0;
  carSwap = 0;
  get onDeck() {
    return (this.trip === "deck" && this.seat === 1) || this.trip === "terrace" || this.trip === "control";
  }
  private deckRadius = 8.123;
  private deckAngle = 0;
  deckLook = 0;
  changeDeck(angle: number) {
    this.speed = this.steering = 0;
    this.deckRadius = 8.123;
    this.deckAngle = angle;
    this.deckLook = 0;
    if (this.onDeck) this.placeOnDeck();
  }
  private placeOnDeck() {
    this.p = {
      x: tower.x + this.deckRadius * Math.sin(this.deckAngle),
      z: tower.z + this.deckRadius * Math.cos(this.deckAngle),
    };
    this.yaw = wrap(Math.PI - this.deckAngle);
  }
  private upperFloor(input: Control, dt: number) {
    const deck = this.trip === "control";
    if (!deck) {
      const t = this.tripTime;
      if (t >= reachedRoof && t - dt < reachedRoof) this.emit("bell");
      if (t < walkStart) {
        this.yaw = Math.PI * (1 - smooth(liftStart, reachedRoof - 0.038, t));
        return;
      }
    }
    this.yaw = wrap(this.yaw + input.steer * dt * 2.459);
    const a = this.yaw + this.deckLook;
    const x = this.p.x,
      z = this.p.z;
    const walk = (input.fast ? 6.78 : 4.467) * input.throttle * dt * (deck ? 0.694 : 1);
    const move = deck ? walkControlDeck : walkTerrace;
    move(this.p, Math.sin(a) * walk, -Math.cos(a) * walk);
    const moved = Math.hypot(this.p.x - x, this.p.z - z);
    this.speed = moved / Math.max(0.001, dt);
    this.meters += moved;
    this.phase += moved * 4.007;
  }
  private promenade(input: Control, dt: number) {
    const rate = (input.fast ? 5.87 : 3.77) / Math.max(1, Math.hypot(input.throttle, input.steer));
    const x = Math.cos(this.deckLook),
      z = Math.sin(this.deckLook);
    const walk = input.throttle * x - input.steer * z;
    const turn = input.steer * x + input.throttle * z;
    const start = this.p;
    this.deckRadius = clamp(this.deckRadius + walk * dt * rate, 6.192, 9.661);
    this.deckAngle = wrap(this.deckAngle - (turn * dt * rate) / this.deckRadius);
    this.placeOnDeck();
    const moved = dist(this.p, start);
    this.meters += moved;
    this.speed = moved / Math.max(dt, 0.001);
    this.phase += moved * 4.007;
  }
  get viewpoints() {
    if (this.trip === "fetch") return fetchViews;
    if (this.trip === "otters") return otterViews;
    if (this.trip === "pelican") return pelicanViews;
    if (this.trip === "airliner") return jetViews;
    if (this.trip === "deck") return deckViews;
    if (this.trip === "rail") return ["Front view", "Window seat", "Follow train"];
    if (this.trip === "rosa") return atelierViews;
    if (this.trip === "flock") return farmViews;
    if (this.trip === "windmill") return millViews;
    if (this.floating) return poolViews;
    if (this.trip === "serenade") return cafeViews;
    if (this.sailing) return regattaViews;
    if (this.gliding) return soarViews;
    if (this.trip === "temple") return bellViews;
    if (this.trip === "falls") return inclineViews;
    if (this.racing) return lapViews;
    if (this.golfing) return greenViews;
    if (this.playingTennis) return tennisViews;
    if (this.diving) return ["Swim", "Album"];
    if (this.inClub) return jazzViews;
    if (this.trip === "fishing") return ["Back to pier", "Catch log"];
    if (this.trip === "balloon") return balloonViews;
    if (this.trip === "symphony") return concertViews;
    return undefined;
  }
  get viewFromSeat() {
    if (this.trip === "rosa") return galleryView(this.tripTime, this.seat);
    if (this.trip === "flock") return this.flock.seat(this.seat);
    if (this.trip === "windmill") return millSeat(this.tripTime, this.seat);
    if (this.trip === "serenade") return musicTable(this.tripTime, this.seat);
    if (this.trip === "temple") return bellSeat(this.tripTime, this.seat);
    if (this.trip === "falls") return inclineSeat(this.tripTime, this.stop, this.seat);
    if (this.golfing) return this.golf.camera(this.seat);
    if (this.playingTennis) return this.tennis.camera(this.seat);
    if (this.inClub) return jazzSeat(this.tripTime, this.seat);
    if (this.trip === "balloon") return airTour(this.tripTime, this.seat);
    if (this.trip === "symphony") return performanceSeat(this.tripTime, this.seat);
    return this.visiting?.view(this.tripTime);
  }
  get visiting() {
    return this.trip === "none" ? undefined : eastSites.find((q) => q.id === this.trip);
  }
  get instrument() {
    if (this.trip !== "none" || this.afloat || this.flying) return -1;
    const site = this.nearbySite;
    return site && "instrument" in site ? site.instrument : this.venue;
  }
  get nearbySite() {
    return this.p.x < 1421 ? undefined : eastSites.find((q) => dist(this.p, q) < q.radius);
  }
  get attraction(): Tour {
    if (this.trip !== "none" || this.afloat || this.flying) return "none";
    if (atBao(this.p)) return "tea";
    if (Math.abs(this.p.x - leafHouse.x - 7.93) < 16.737 && Math.abs(this.p.z - leafHouse.z - 3.792) < 13.343)
      return "tea";
    if (dist(this.p, hillStation) < 10.623) return "falls";
    if (dist(this.p, starHill) < 22) return "stars";
    if (dist(this.p, springs) < 9.19) return "spa";
    if (dist(this.p, boatRamp) < 9.87) return "paddle";
    if (byFetch(this.p)) return "fetch";
    if (byOtters(this.p)) return "otters";
    if (boarding(this.p)) return "pelican";
    if (dist(this.p, merry) < 14.3) return "carousel";
    if (dist(this.p, ballpark) < 71) return "stands";
    if (byLift(this.p)) return "terrace";
    if (towerEntrance(this.p)) return "control";
    if (bySeabird(this.p) && this.airspace.aircraft) return "airliner";
    if (dist(this.p, cape) < 15.39) return "beacon";
    if (Math.abs(this.p.x - wharf.x) < 26 && this.p.z >= wharf.z - 13) return "fireworks";
    return this.nearbySite?.id ?? "none";
  }
  get clockHour() {
    return this.trip === "stars" ? 22.711 : this.trip === "fireworks" ? 21.147 : this.hour;
  }
  get venue() {
    return this.trip === "none" && !this.afloat && !this.flying ? venueAt(this.p) : -1;
  }
  private course = 0;
  get afloat() {
    return this.marina >= 0;
  }
  get paddling() {
    return this.trip === "paddle";
  }
  get trailhead() {
    return this.trip === "transit" && this.stop >= 0
      ? transitStops[this.stop]
      : (this.paddling ||
            this.racing ||
            this.gliding ||
            this.sailing ||
            this.floating ||
            this.trip === "control" ||
            this.trip === "pelican" ||
            this.trip === "airliner") &&
          this.beforeTrip
        ? this.beforeTrip
        : this.p;
  }
  get riding() {
    return this.ride || this.afloat || this.flying || this.paddling || this.gliding || this.sailing || this.floating;
  }
  wave = 0;
  get ground() {
    if (this.trip === "pelican") return this.railHeight;
    if (this.trip === "terrace") return terraceHeight(this.tripTime);
    if (this.trip === "control") return controlDeck.level;
    if (this.trip === "airliner") return this.airspace.aircraft!.y + 3.87;
    if (this.onDeck) return deckFloor;
    return this.sailing
      ? waterLevel + 0.717 + this.wave
      : this.floating
        ? this.pool.y
        : this.gliding
          ? this.glider.y
          : this.paddling
            ? lake.level
            : this.flight
              ? this.flight.altitude
              : this.afloat
                ? waterLevel + 0.137 + this.wave
                : ridingLevel(this.p) + floorAt(this.p);
  }
  hour = startHour;
  wet = 0;
  meters = 0;
  loop: LoopNote[] = [];
  seconds = 0;
  reverse = memory();
  phoneTime = 0;
  get phoneRange() {
    return this.trip === "none" && !this.afloat && !this.flying && Math.abs(this.p.z - telephone.z) < 48
      ? dist(this.p, telephone)
      : Infinity;
  }
  get canPost() {
    if (this.trip !== "none" || this.afloat || this.flying) return false;
    const d = dist(this.p, blueBox);
    return d < 5.862 && d < this.phoneRange;
  }
  get canAnswer() {
    return this.phoneRange < 11.58;
  }
  brake = false;
  collected = new Set<number>();
  route: Route;
  transit = new Transit();
  readonly baggage = new BaggageRun();
  cabView = true;
  bus?: Car;
  private waiting = 0;
  get boarding() {
    return this.trip === "bus" && !this.bus;
  }
  trip: Tour = "none";
  tripTime = 0;
  stop = -1;
  cart = 0;
  exitRequested = false;
  private lastBump = -1;
  private slide?: { car: Car; along: boolean; sign: number; time: number };
  private beforeTrip: Save | null = null;
  private beforeYaw = 0;
  private handoff = -1;
  constructor(
    readonly city: City,
    readonly traffic: Life,
    readonly train: Railway,
    readonly emit: (event: Action, index?: number) => void,
    readonly fleet: Fleet,
    readonly cable: Cableway,
    readonly terrain: Ground,
    readonly airspace: Airspace,
    channels: Channels,
  ) {
    this.route = new Route(new Guide(city, channels));
  }
  toSave(): Save {
    const { p, yaw, ride } = this;
    const goal = this.handoff >= 0 ? this.nextTape() : this.route.target;
    const base = {
      ...p,
      yaw,
      ride,
      loop: this.loop,
      fishing: this.fish.log,
      tennis: this.tennis.record,
      golf: this.golf.save(),
      jazz: this.jazz.record,
      reef: this.dive.log,
      lap: this.trial.best,
      soaring: this.glider.best,
      sailing: this.regatta.best,
      reverse: this.reverse.nights ? this.reverse : undefined,
      parked: this.parked,
      pin: this.route.pin,
      sight: sights[goal - sightIndex]?.id,
      tapeCount: places.length,
      marinaCount: marinas.length,
      padCount: helipads.length,
      busCount: busStops.length,
      transitCount: transitStops.length,
      meters: this.meters,
      hour: this.hour,
      collected: Array.from(this.collected),
      goal,
    };
    if (this.flight) return { ...base, air: this.flight.save() };
    if (this.afloat) return { ...base, marina: this.marina };
    if (this.beforeTrip) {
      const { x, z, yaw, ride } = this.beforeTrip;
      return { ...base, x, z, yaw, ride };
    }
    return base;
  }
  start(data?: Save) {
    this.resetTrip();
    this.fish.log = logbook(data?.fishing);
    this.golf.load(data?.golf);
    this.tennis.record = tennisRecord(data?.tennis);
    this.dive.log = develop(data?.reef);
    this.jazz.record = recap(data?.jazz);
    this.regatta.reset(data?.sailing);
    this.reverse = memory(data?.reverse);
    this.glider.best = glideBest(data?.soaring);
    this.trial.best = validReplay(data?.lap) ? data.lap : undefined;
    this.p = data ? { x: data.x, z: data.z } : { ...spawn };
    if (data && onCycleBridge(data)) this.p.overpass = true;
    if (data && onTower(data)) this.p.ascent = true;
    if (data?.under && riverPass(data.x, data.z) !== undefined) this.p.under = true;
    this.yaw = data?.yaw ?? 0;
    this.ride = data ? data.ride !== false : true;
    const bike = data?.parked;
    this.parked =
      !this.ride &&
      bike &&
      [bike.x, bike.z, bike.yaw].every(Number.isFinite) &&
      (shore.some((area) => inside(bike, area)) || pierAt(bike))
        ? {
            x: bike.x,
            z: bike.z,
            yaw: bike.yaw,
            ascent: onTower(bike) || undefined,
            overpass: onCycleBridge(bike) || undefined,
            under: bike.under && riverPass(bike.x, bike.z) !== undefined,
          }
        : undefined;
    this.collected = new Set(data?.collected.filter((i) => Number.isInteger(i) && !!places[i]) || []);
    this.meters = data ? Math.max(0, data.meters) : 0;
    this.loop = Array.isArray(data?.loop)
      ? data.loop
          .filter(
            (n) =>
              n &&
              [n.beat, n.shop, n.key].every(Number.isInteger) &&
              n.beat >= 0 &&
              n.beat < 32 &&
              n.shop >= 0 &&
              n.shop < instruments.length &&
              n.key >= 0 &&
              n.key < (n.shop === 2 ? 8 : 13),
          )
          .slice(0, 192)
      : [];
    this.speed = this.steering = this.phase = this.wheelSpin = this.seconds = this.phoneTime = 0;
    this.strikes.fill(-10);
    this.lastBump = -1;
    this.slide = undefined;
    this.wet = 0;
    this.brake = false;
    this.hour = data ? clamp(data.hour, 0, 24) : startHour;
    if (data?.air && validFlight(this.p, data.air)) {
      this.flight = new Flight(this.airspace, data.air.from, this, data.air);
      this.route.flying = true;
    } else if (data && validLaunch(data)) {
      this.marina = data.marina!;
      this.route.afloat = true;
      this.course = this.yaw;
    } else {
      if (insideCourse(this.p)) this.p = { ...circuitClub };
      this.city.move(this.p, 0, 0, this.ride ? 0.692 : 0.357);
    }
    const pin = data?.goal === mapPin && data.pin ? this.route.guide.snap(data.pin) : undefined;
    const target = data && Number.isInteger(data.goal) ? data.goal : 0;
    this.route.aim(this.p, target, pin);
    this.handoff = -1;
  }
  taxi(index: number) {
    const stop = this.route.guide.taxi(index);
    if (!stop) return;
    this.resetTrip();
    this.p = { x: stop.x, z: stop.z };
    this.parked = undefined;
    this.ride = true;
    this.speed = this.steering = 0;
    this.slide = undefined;
    this.setTarget(index);
    const aim = lookAhead(this.route.path, 17.716);
    this.yaw = Math.atan2(aim.x - this.p.x, this.p.z - aim.z);
    return stop.meters;
  }
  visit(index: number) {
    if (!this.collected.has(index)) return;
    this.resetTrip();
    const { x, z } = places[index];
    this.p = { x, z };
    this.yaw = places[index].arrival ?? 0;
    this.speed = this.steering = 0;
    this.route.aim(this.p, -1);
    this.handoff = -1;
  }
  toggle() {
    if (this.trip !== "none" || this.afloat || this.flying) return;
    this.speed = 0;
    this.steering = 0;
    this.parked = this.ride ? { ...this.p, yaw: this.yaw } : undefined;
    if (this.ride) {
      const a = Math.cos(this.yaw),
        b = Math.sin(this.yaw);
      const left = { ...this.p };
      this.city.move(left, -a * 1.076, -b * 1.076, 0.39);
      const right = { ...this.p };
      this.city.move(right, a * 1.076, b * 1.076, 0.39);
      this.p = dist(this.p, left) >= 0.864 ? left : right;
    } else this.city.move(this.p, 0, 0, 0.727);
    this.ride = !this.ride;
    this.emit("mount");
  }
  nearestTour() {
    if (this.trip !== "none" || this.flying) return -1;
    if (this.afloat) {
      const dock = nearestMarina(this.p, true);
      return dock.distance <= 17 ? marinaIndex + dock.id : -1;
    }
    const pier = pierAt(this.p);
    if (pier) return marinaIndex + pier.i;
    return tours.findIndex((q, i) => {
      if (i === 1 && dist(this.p, tower) < 9.53) return true;
      if (i >= padIndex && i < busIndex) {
        const pad = helipads[i - padIndex];
        return Math.hypot(this.p.x - pad.px, this.p.z - pad.pz) < 11.47;
      }
      return (
        dist(q, this.p) <
        (i === 0
          ? 11
          : i === 1
            ? 7
            : i === marinaIndex
              ? 13.18
              : i >= transitIndex
                ? 8.967
                : i >= busIndex
                  ? 7.586
                  : 9.5)
      );
    });
  }
  private launch(id: number) {
    const dock = marinas[id];
    this.marina = id;
    this.p = { ...dock.berth };
    this.course = this.yaw = dock.heading;
    this.speed = this.steering = 0;
    this.route.afloat = true;
    this.route.step(this.p, 0, true);
    this.emit("launch", id);
  }
  private land(id: number) {
    const dock = marinas[id];
    this.p = { x: dock.x, z: dock.z };
    this.yaw = wrap(dock.heading + Math.PI);
    this.speed = this.steering = 0;
    this.marina = -1;
    this.route.afloat = false;
    this.city.move(this.p, 0, 0, this.ride ? 0.692 : 0.357);
    if (this.route.target === places.length + marinaIndex + id) this.setTarget(-1);
    else this.route.step(this.p, 0, true);
    this.emit("land", id);
  }
  private takeoff(id: number) {
    this.flight = new Flight(this.airspace, id, this);
    this.route.flying = true;
    if (this.route.target === places.length + padIndex + id) this.setTarget(-1);
    else this.route.step(this.p, 0, true);
    this.emit("takeoff", id);
  }
  private touchdown(id: number) {
    const pad = helipads[id];
    this.flight = undefined;
    this.route.flying = false;
    this.speed = this.steering = 0;
    this.p = { x: pad.x, z: pad.z };
    this.yaw = pad.heading;
    this.city.move(this.p, 0, 0, 0.692);
    if (this.route.target === places.length + padIndex + id) this.setTarget(-1);
    else this.route.step(this.p, 0, true);
    this.emit("touchdown", id);
  }
  get landingPad() {
    if (this.flight && this.flight.landing >= 0) return this.flight.landing;
    return nearestPad(this.p).id;
  }
  get scheduledExit() {
    return this.trip === "transit" ? this.transit.current.alight(this.route.target - firstTransit) : -1;
  }
  board(t: number) {
    if (this.flight) {
      if (this.flight.landing >= 0) this.touchdown(this.flight.landing);
      else this.flight.land(this.landingPad);
      return;
    }
    if (this.afloat) {
      const dock = this.nearestTour();
      this.land(dock === -1 ? this.marina : dock - marinaIndex);
      return;
    }
    if (this.trip !== "none") {
      if (
        (this.trip === "transit" && this.transit.current.stopped === -1) ||
        (this.trip === "rail" && this.train.stopped === -1) ||
        (this.trip === "cable" && this.cable.stopped === -1) ||
        (this.trip === "bus" && this.bus?.service?.at === -1)
      ) {
        if (this.scheduledExit >= 0 && this.scheduledExit === this.transit.current.next) this.setTarget(-1);
        else this.exitRequested = !this.exitRequested;
      } else this.leave();
      return;
    }
    const n = this.nearestTour();
    const attraction = this.attraction;
    if (n === -1 && attraction === "none") {
      this.emit("bell");
      return;
    }
    if (n >= 0 && this.route.target === n + places.length) this.route.aim(this.p, -1);
    if (n >= marinaIndex && n < cableIndex) {
      this.launch(n - marinaIndex);
      return;
    }
    if (n >= padIndex && n < busIndex) {
      this.takeoff(n - padIndex);
      return;
    }
    if (n === -1) this.recordVisit();
    this.beforeTrip = this.toSave();
    this.beforeYaw = this.yaw;
    this.trip =
      n === -1
        ? attraction
        : n >= transitIndex
          ? "transit"
          : n >= busIndex
            ? "bus"
            : n >= cableIndex
              ? "cable"
              : trips[Math.min(n, 2)];
    this.stop =
      n >= transitIndex ? n - transitIndex : n >= busIndex ? n - busIndex : n >= cableIndex ? n - cableIndex : n - 2;
    this.speed = this.steering = 0;
    this.tripTime = 0;
    if (this.trip === "pelican") this.pelicanLaunch = t + boardingTime;
    if (this.trip === "airliner") this.airspace.aircraft!.departure = t;
    if (this.trip === "serenade") {
      this.shakes = 0;
      this.shakerBeat = -1;
      this.shakerDown = false;
      this.jingle = -1;
    }
    if (this.trip === "control") {
      this.p = { ...controlEntry };
      this.deckLook = 0;
      this.ride = false;
      this.yaw = Math.PI / 2;
    }
    if (this.trip === "terrace") {
      this.p = liftOrigin();
      this.deckLook = 0;
      this.ride = false;
      this.yaw = Math.PI;
    }
    if (this.trip === "temple") this.bell = new TempleBell();
    if (this.trip === "falls") this.stop = Number(dist(this.p, hillStation) < 10.623);
    if (this.trip === "fishing") this.fish.start();
    if (this.golfing) this.golf.start();
    if (this.playingTennis) this.tennis.start();
    if (this.inClub) this.jazz.start();
    if (this.diving) this.dive.start();
    if (this.floating) {
      this.pool = new Pool();
      const { x, z, yaw } = this.pool;
      this.p = { x, z };
      this.yaw = yaw;
    }
    if (this.sailing) {
      this.regatta.reset(this.regatta.best);
      const { x, z, yaw } = this.regatta.player;
      this.p = { x, z };
      this.yaw = yaw;
    }
    if (this.gliding) {
      const record = this.glider.best;
      this.glider = new Glider();
      this.glider.best = record;
      const { x, z, yaw } = this.glider;
      this.p = { x, z };
      this.yaw = yaw;
    }
    if (this.racing) {
      this.trial.start();
      const pose = this.trial.pose;
      this.p = { x: pose.x, z: pose.z };
      this.yaw = pose.yaw;
    }
    this.emit("station");
    if (this.paddling) {
      this.p = { ...swanStart };
      this.course = this.yaw = 0.021;
    }
    if (this.trip === "transit") {
      this.cabView = true;
      this.transit.board(this.stop, t, this.route.target - firstTransit);
    }
    if (this.trip === "rail") this.train.board(this.stop, t);
    if (this.trip === "cable") this.cable.board(this.stop, t);
    if (this.trip === "carousel") this.cart = saddle(this.p, t);
    if (this.trip === "wheel") this.cart = nearestCabin(t);
  }
  catchBus(t: number, live: boolean) {
    if (!this.boarding || this.tripTime < 0.183) return 0;
    const { bus, elapsed } = this.traffic.nextBus(this.stop, t);
    if (bus) {
      this.bus = bus;
      this.emit("bell");
    }
    this.waiting += elapsed;
    if (live) this.hour = (this.hour + elapsed * 0.00641) % 24;
    if (this.waiting > 496 && !this.bus) this.leave();
    return elapsed;
  }
  leave() {
    if (!this.beforeTrip) return;
    if (this.trip === "falls") {
      const station = this.stop ? footStation : hillStation;
      this.p = { x: station.x, z: station.z + (this.stop ? 8.96 : -9.52) };
      this.yaw = this.stop ? 2.957 : 0.462;
      this.carSwap = 1 - this.carSwap;
      if (this.stop) this.recordVisit();
    } else if (this.trip === "transit") {
      const q = transitStops[this.stop];
      this.p = { x: q.x, z: q.z };
      this.yaw =
        q.title === "Skyport Shore" ? -2.304 : q.line === 0 ? (q.side * Math.PI) / 2 : q.side === 1 ? Math.PI : 0;
      if (this.route.target === firstTransit + this.stop) this.setTarget(-1);
    } else if (this.trip === "bus") {
      const { x, z, dx, dz } = busStops[this.stop];
      this.p = { x, z };
      this.yaw = Math.atan2(dx, -dz);
    } else if (this.trip === "rail") {
      const last = this.train.stopped >= 0 ? this.train.stopped : this.stop;
      this.p = { x: stops[last], z: rail - 4.073 };
      this.yaw = 0;
    } else if (this.trip === "cable") {
      const { x, z } = platforms[this.cable.stopped >= 0 ? this.cable.stopped : this.stop];
      this.p = { x, z };
      this.yaw = Math.PI;
    } else {
      this.p = { x: this.beforeTrip.x, z: this.beforeTrip.z };
      this.yaw = this.beforeYaw;
    }
    this.ride = this.beforeTrip.ride;
    this.speed = this.steering = 0;
    this.resetTrip();
    this.city.move(this.p, 0, 0, 0.694);
    this.route.step(this.p, 0, true);
    this.emit("mount");
  }
  private resetTrip() {
    this.flight = undefined;
    this.route.flying = false;
    this.marina = -1;
    this.wave = 0;
    this.route.afloat = false;
    this.seat = 0;
    this.trip = "none";
    this.beforeTrip = null;
    this.bus = undefined;
    this.waiting = 0;
    this.tripTime = 0;
    this.stop = -1;
    this.exitRequested = false;
  }
  setTarget(index: number, pin?: Point) {
    this.handoff = -1;
    if (this.trip === "transit") this.exitRequested = false;
    this.route.aim(this.trailhead, index, pin);
  }
  private nextTape() {
    return (
      places
        .map((q, i) => ({ i, d: dist(this.p, q) }))
        .filter((item) => !this.collected.has(item.i))
        .sort((a, b) => a.d - b.d)[0]?.i ?? -1
    );
  }
  recordVisit() {
    const q = this.nearbySite;
    if (q) this.capture(places.indexOf(q));
  }
  private capture(
    id = places.findIndex((s, i) => !this.collected.has(i) && dist(s, this.p) < (i === 0 ? 12.45 : 6.187)),
  ) {
    if (id >= 0 && !this.collected.has(id)) {
      this.collected.add(id);
      if (this.route.target === id) {
        this.route.aim(this.p, -1);
        this.handoff = this.seconds + 3.82;
      }
      this.emit(this.collected.size === places.length ? "complete" : "tape", id);
    }
    if (this.handoff >= 0 && this.handoff < this.seconds) {
      this.handoff = -1;
      this.route.aim(this.p, this.nextTape());
    }
  }
  private paddle(input: Control, dt: number) {
    this.steering = approach(this.steering, input.steer, 4.428, dt);
    const target = input.brake ? 0 : input.throttle * (input.throttle < 0 ? 2.67 : input.fast ? 7.361 : 4.679);
    this.speed = approach(this.speed, target, input.brake ? 4.6 : target === 0 ? 0.68 : 1.37, dt);
    const active = Math.abs(this.speed);
    const reverse = this.speed < -0.29 ? -1 : 1;
    this.yaw = wrap(this.yaw + dt * this.steering * reverse * (1.796 - 0.078 * active));
    this.course = wrap(this.course + wrap(this.yaw - this.course) * (1 - Math.exp(-dt * 3.23)));
    const start = { ...this.p };
    const d = this.speed * dt;
    const x = start.x + Math.sin(this.course) * d,
      z = start.z - Math.cos(this.course) * d;
    const clear = (x: number, z: number) => {
      const dx = x - gate.x,
        dz = z - gate.z;
      const across = dx * Math.cos(gate.direction) - dz * Math.sin(gate.direction);
      const ahead = dx * Math.sin(gate.direction) + dz * Math.cos(gate.direction);
      return Math.abs(Math.abs(across) - 6.73) > 2.21 || Math.abs(ahead) > 4.012;
    };
    const free = (x: number, z: number) =>
      clear(x, z) &&
      lakeRadius(x, z) < 0.956 &&
      Math.hypot(x - shrineIslet.x, z - shrineIslet.z) > shrineIslet.r + 3.357 &&
      !(x > -69 && x < -11.219 && z > -1218.571);
    if (free(x, z)) this.p = { x, z };
    else if (free(x, start.z)) this.p.x = x;
    else if (free(start.x, z)) this.p.z = z;
    const moved = dist(start, this.p);
    if (moved < Math.abs(d) * 0.66) this.speed *= Math.exp(-7 * dt);
    this.meters += moved;
    this.phase = wrap(this.phase + moved * 2.81 * reverse);
  }
  private cruise(input: Control, dt: number, t: number) {
    this.steering = approach(this.steering, input.steer, 6.8, dt);
    const top = input.fast ? 22.6 : 15.713;
    const v = clamp(Math.abs(this.speed) / top);
    const target = input.brake ? 0 : input.throttle * (input.throttle < 0 ? 4.8 : top);
    const rate = input.brake ? 18 : input.throttle === 0 ? 5.18 : 9.76;
    this.speed += clamp(target - this.speed, -dt * rate, dt * rate);
    this.yaw = wrap(this.yaw + dt * (this.steering * (1.927 - 0.693 * v) * (this.speed < -0.23 ? -1 : 1)));
    this.course = wrap(this.course + wrap(this.yaw - this.course) * (1 - Math.exp(-dt * (9 - 4.7 * v))));
    const before = { ...this.p },
      d = this.speed * dt;
    sail(this.p, Math.sin(this.course) * d, -Math.cos(this.course) * d);
    avoidShips(this.p, this.fleet, t);
    const moved = dist(before, this.p);
    if (moved < Math.abs(d) * 0.5) this.speed *= Math.exp(-9 * dt);
    this.meters += moved;
  }
  get chute() {
    if (this.riding || this.trip !== "none" || Math.abs(this.p.x - drill.x) > drill.half) return 0;
    const v = this.p.z - drill.z;
    if (v < drill.edge - 0.46 || v > drill.end) return 0;
    return (
      smooth(drill.edge - 0.46, drill.edge + 1.495, v) *
      smooth(drill.end, drill.end - 2.373, v) *
      smooth(0.654, 0.964, -Math.cos(this.yaw)) *
      smooth(-1.092, -0.16, this.speed)
    );
  }
  private move(input: Control, dt: number) {
    this.brake = input.brake;
    this.steering = approach(this.steering, input.steer, 11.36, dt);
    const fast = input.fast;
    if (this.ride) {
      const surface = this.surface;
      const terrain = surface === "sand" ? 0.68 : surface === "grass" ? 0.816 : 1;
      const limit =
        this.venue >= 0 ||
        this.p.ascent ||
        shrineHeight(this.p.x, this.p.z) > 0 ||
        signalHeight(this.p.x, this.p.z) > 0 ||
        loftHeight(this.p.x, this.p.z) > 0 ||
        drillHeight(this.p.x, this.p.z) > 0
          ? 3.87
          : (fast ? 23 : 14.44) * terrain;
      const ratio = clamp(Math.abs(this.speed) / limit);
      const gas = input.throttle;
      const target = gas * (gas < 0 ? 4.826 : limit);
      const braking = this.brake || gas * this.speed < 0;
      if (this.brake && this.speed > 9 && this.seconds - this.lastBump > 0.813) {
        this.emit("brake");
        this.lastBump = this.seconds;
      }
      const grip = terrain * (1 - this.wet * (surface === "wood" ? 0.28 : 0.174));
      const rate = braking ? 19.63 * grip : gas === 0 ? 5.45 / terrain : (fast ? 12.64 : 8.46) * terrain;
      const delta = (this.brake ? 0 : target) - this.speed;
      this.speed += clamp(delta, -dt * rate, dt * rate);
      const steer = 2.11 - 0.759 * ratio + 0.28 * Number(this.brake) - this.wet * 0.166 * ratio;
      this.yaw = wrap(this.yaw + dt * (this.steering * steer * (this.speed < -0.27 ? -1 : 1)));
    } else {
      const walk = input.throttle * (fast || input.brake ? 6.331 : 3.71);
      let down = input.throttle < 0 ? 0 : this.chute;
      if (down > 0 && input.throttle === 0 && this.p.z > drill.z + drill.end - 2.425) {
        const roll = smooth(drill.end, drill.end - 0.679, this.p.z - drill.z);
        down = Math.max(down, roll * smooth(0.714, 0.958, -Math.cos(this.yaw)) * smooth(0.46, 3.6, this.speed));
      }
      const glide = down ? Math.sqrt(3.71 ** 2 + 15.42 * (drill.rise - drillHeight(this.p.x, this.p.z))) : 0;
      this.speed = approach(this.speed, mix(walk, glide, down), 15, dt);
      this.yaw = wrap(this.yaw + dt * (this.steering * 2.688));
    }
    const d = this.speed * dt;
    const original = { ...this.p };
    const radius = this.ride ? 0.692 : 0.357;
    this.city.move(this.p, Math.sin(this.yaw) * d, -Math.cos(this.yaw) * d, radius);
    if (this.p.ascent) {
      this.yaw = wrap(this.yaw - stairTurn(original, this.p));
      this.speed = clamp(this.speed, -4.4, 6.4);
    }
    if (!this.p.under && !this.p.overpass)
      for (const car of this.traffic.cars) {
        if (dist(car.p, this.p) > (car.bus ? 5.261 : 3.83)) continue;
        const f = Math.sin(car.yaw),
          g = -Math.cos(car.yaw);
        const dx = this.p.x - car.p.x,
          dz = this.p.z - car.p.z;
        const along = dx * f + dz * g,
          across = dx * g - dz * f;
        const a = (car.bus ? 3.722 : 2.13) + radius - Math.abs(along),
          b = (car.bus ? 1.173 : 0.972) + radius - Math.abs(across);
        if (a < 0 || b < 0) continue;
        let u = a < b ? a * Math.sign(along) : 0;
        let v = a >= b ? b * (Math.sign(across) || 1) : 0;
        if (Math.abs(d) > 0.003) {
          const forward = Math.sign(d) * (Math.sin(this.yaw) * f - Math.cos(this.yaw) * g);
          const cross = Math.sign(d) * (Math.sin(this.yaw) * g + Math.cos(this.yaw) * f);
          const flank = a >= b;
          const drift = flank ? forward : cross;
          const normal = flank ? cross : forward;
          const into = -Math.sign(flank ? across : along) * normal;
          const same = this.slide?.car === car && this.slide.along === flank && this.seconds - this.slide.time < 0.176;
          const nearest = flank ? Math.sign(along) : Math.sign(across);
          const fallback = flank ? -1 : car.offset > 0 ? -1 : 1;
          const sign =
            Math.abs(drift) > (same ? 0.558 : 0.204) ? Math.sign(drift) : same ? this.slide!.sign : nearest || fallback;
          if (into > 0) {
            this.slide = { car, along: flank, sign, time: this.seconds };
            const speed = Math.min(0.728, Math.max(0.162, 0.763 - Math.abs(drift) * 0.76));
            const shift = sign * Math.min(flank ? a : b, Math.max(0, speed - drift * sign) * Math.abs(d) * into);
            if (flank) u = shift;
            else v = shift;
          }
        }
        this.city.move(this.p, f * u + g * v, g * u - f * v, radius);
      }
    this.baggage.separate(this.p, radius);
    const moved = dist(original, this.p);
    if (moved < Math.abs(d) * 0.326) {
      if (this.seconds - this.lastBump > 0.653 && Math.abs(this.speed) > 6) {
        this.emit("brake");
        this.lastBump = this.seconds;
      }
      this.speed *= Math.exp(-14 * dt);
    }
    this.meters += moved;
    if (this.ride) this.wheelSpin = wrap(this.wheelSpin - moved * 4 * Math.sign(d));
    this.phase += moved * (fast ? 3.471 : 4.571);
  }
  update(input: Control, config: Settings, dt: number, t: number, clock = t) {
    this.seconds += dt;
    this.phoneTime = this.phoneRange < 37.819 ? this.phoneTime + dt : 0;
    const cue = this.flock.step(t, dt, input, this.trip === "flock");
    if (cue) this.emit(cue);
    this.wave = this.afloat ? swell(this.p.x, this.p.z, t) : 0;
    if (config.time) {
      const target = [0, startHour, 21.147, 12.43, 6.61][config.time];
      const diff = ((target - this.hour + 36) % 24) - 12;
      this.hour = (this.hour + diff * (1 - Math.exp(-dt * 4.5)) + 24) % 24;
    } else {
      const change = smooth(0.48, 1.51, Math.min(Math.abs(18 - this.hour), Math.abs(6 - this.hour)));
      this.hour = (this.hour + mix(0.00641, 0.024, change) * dt) % 24;
    }
    this.wet = approach(this.wet, config.sky, 1.91, dt);
    if (this.trip !== "none") {
      this.tripTime += dt;
      if (this.sailing) {
        const moving = this.regatta.active;
        this.regatta.tick(input, dt);
        const { x, z, yaw, speed, turn } = this.regatta.player;
        if (moving) this.meters += Math.hypot(x - this.p.x, z - this.p.z);
        this.p.x = x;
        this.p.z = z;
        this.wave = swell(x, z, t);
        this.yaw = yaw;
        this.speed = speed;
        this.steering = turn;
      } else if (this.gliding) {
        const flight = this.glider;
        const prev = flight.travel;
        flight.tick(this.airspace, input, dt);
        this.meters += flight.travel - prev;
        this.p.x = flight.x;
        this.p.z = flight.z;
        this.yaw = flight.yaw;
        this.speed = flight.speed;
        this.steering = flight.turn;
      } else if (this.floating) {
        this.pool.tick(input, dt, (n) => this.emit("pool", n));
        const { x, z, yaw, lean, speed } = this.pool;
        this.meters += Math.hypot(x - this.p.x, z - this.p.z);
        this.p.x = x;
        this.p.z = z;
        this.speed = speed;
        this.yaw = yaw;
        this.steering = lean;
      } else if (this.paddling) this.paddle(input, dt);
      else if (this.racing) {
        const d = this.trial.distance;
        this.trial.tick(input, dt);
        const pose = this.trial.pose;
        this.meters += Math.max(0, this.trial.distance - d);
        this.p = { x: pose.x, z: pose.z };
        this.yaw = pose.yaw;
        this.speed = this.trial.speed;
      } else if (this.trip === "transit") {
        const service = this.transit.current;
        const { x, z } = this.cabView ? service.cab : service.center;
        this.p = { x, z };
        if (service.stopped >= 0) {
          if (this.stop !== service.stopped) this.emit("bell");
          this.stop = service.stopped;
          if (this.exitRequested || this.scheduledExit === this.stop) this.leave();
        }
      } else if (this.trip === "bus") {
        const bus = this.bus;
        if (bus?.service) {
          const { at } = bus.service;
          this.p = { ...bus.p };
          if (at >= 0 && at !== this.stop) {
            this.stop = at;
            this.emit("bell");
            if (this.exitRequested) this.leave();
          }
        }
      } else if (this.trip === "rail") {
        this.p = { x: this.train.x, z: rail };
        if (this.train.stopped >= 0) {
          this.stop = this.train.stopped;
          if (this.exitRequested) this.leave();
        }
      } else if (this.trip === "cable") {
        this.p = { x: this.cable.x, z: this.cable.z };
        if (this.cable.stopped >= 0) {
          this.stop = this.cable.stopped;
          if (this.exitRequested) this.leave();
        }
      } else if (this.trip === "airliner") {
        const jet = this.airspace.aircraft!;
        this.p = { x: jet.x, z: jet.z };
        this.yaw = -jet.yaw;
        if (this.tripTime >= jet.duration) this.leave();
      } else if (this.trip === "pelican") {
        const r = this.tripTime - boardingTime;
        const run = pelicanRun(r);
        const pose = pelicanPose(carDistance(run.at, this.seat === 1 ? pelican.cars - 1 : 0));
        this.p.x = pelican.x + pose.point.x;
        this.p.z = pelican.z + pose.point.z;
        this.railHeight = pose.point.y;
        this.trainSpeed = run.speed;
        this.yaw = Math.atan2(pose.f.x, -pose.f.z);
        if (r >= runTime + 0.927) this.leave();
      } else if (this.trip === "carousel") {
        const { x, z } = pony(this.cart, t);
        this.p = { x, z };
      } else if (this.trip === "wheel") {
        const { x, z } = cabinAt(this.cart, t);
        this.p = { x, z };
      } else if (this.trip === "beacon") this.p = { x: cape.x + 8.4, z: cape.z };
      else if (this.trip === "tea")
        this.p = atBao(this.p) ? { x: baoSeat.x, z: baoSeat.z } : { x: leafHouse.x + 17.74, z: leafHouse.z + 4.602 };
      else if (this.trip === "stars") this.p = { x: starHill.x, z: starHill.z - 17.8 };
      else if (this.trip === "spa") this.p = { x: springs.x + 2.166, z: springs.z - 3.441 };
      else if (this.trip === "stands") this.p = { x: ballpark.x - 6, z: ballpark.z + 73 };
      else if (this.trip === "fireworks") this.p = { x: wharf.x, z: wharf.z + 19 };
      else if (this.diving) {
        if (!this.seat) this.dive.tick(input, dt);
      } else if (this.trip === "falls") {
        const { x, z } = inclinePosition(this.tripTime, this.stop);
        this.p = { x, z };
        if (this.tripTime >= inclineTime) this.leave();
      } else if (this.visiting) {
        if (this.trip === "serenade") {
          const n = Math.floor(clock / pulse);
          this.meter = n % 6;
          const down = input.brake || input.tapped;
          const fresh = input.tapped || (down && !this.shakerDown);
          if (fresh || (down && n !== this.shakerBeat && this.tripTime - this.jingle > 0.118)) {
            this.emit("jingle", (fresh ? 0 : n % 3 === 0 ? 2 : 1) + (this.shakes % 2) * 2);
            this.shakes++;
            this.jingle = this.tripTime;
          }
          this.shakerBeat = n;
          this.shakerDown = !!down;
        }
        if (this.trip === "temple") {
          const strike = this.bell.step(this.tripTime, input.brake, input.tapped);
          if (strike > 0) this.emit("gong", strike);
        }
        if (this.golfing) this.golf.tick(input, dt);
        if (this.playingTennis) this.tennis.tick(input, dt);
        if (this.trip === "fishing") this.fish.tick(input.brake, dt, input.tapped);
        const { x, z } = this.trip === "balloon" ? balloonPose(this.tripTime) : this.viewFromSeat!;
        this.p = { x, z };
      } else if (this.trip === "terrace" || this.trip === "control") this.upperFloor(input, dt);
      else if (this.onDeck) this.promenade(input, dt);
      else if (this.trip === "deck") this.p = { ...lift };
    } else if (this.flight) {
      if (this.flight.tick(input, dt)) this.touchdown(this.flight.landing);
    } else if (this.afloat) {
      this.cruise(input, dt, t);
    } else {
      const prev = this.p.z;
      this.move(input, dt);
      if (Math.abs(this.p.x - rosa.x) < 2.86 && this.p.z > 696 && this.p.z < 735) {
        for (let i = 0; i < chimes.length; i++) {
          const z = chimeZ(i);
          if (prev < z !== this.p.z < z && this.seconds - this.strikes[i] > 0.37) {
            this.strikes[i] = this.seconds;
            this.emit("chime", i);
          }
        }
      }
      if (this.venue >= 0 && this.route.target === shopIndex + this.venue) this.setTarget(-1);
      const endpoint = this.route.pin ?? sights[this.route.target - sightIndex];
      if (endpoint && dist(this.p, endpoint) < 5.7) {
        this.setTarget(-1);
        this.emit("bell");
      }
      this.capture();
    }
    if (this.trip !== "transit") this.route.step(this.trailhead, t);
  }
  obstruction(x: number, y: number, z: number) {
    if (this.afloat) {
      if ((x > 12 && x < 62 && z < 315) || (z > 759 && z < 936 && Math.abs(x + 152) < 19)) return false;
      if (Math.abs(z - 443) < 14 && x > 158 && x < 555) return Math.abs(x - 373) < 8.57;
      return shore.some((o) => inside({ x, z }, o, 0.39));
    }
    if (x > 1002 && x < 1017 && cycleBarrier(x, y, z)) return true;
    if (beaconWall(x, y, z) || (y > 2.473 && inShuttle(x, z))) return true;
    if (Math.abs(x - drill.x) < drill.half + 0.146 && Math.abs(z - drill.z) < 12) {
      if (y < drillHeight(x, z) + 0.228) return true;
      if (Math.abs(z - drill.z) < drill.edge + 0.32 && y > drill.rise + 2.712) return true;
    }
    if (x > 1610 && x < 1635 && z < -554 && z > -602 && y < loftHeight(x, z) + 0.219) return true;
    if (x > 667 && x < 694 && z > 1006 && z < 1030 && y < signalHeight(x, z) + 0.221) return true;
    if (onPromenade(this.p, x, z)) {
      const q = riverPass(x, z)!;
      if (y < 0.19 || (Math.abs(z - q) < 9.34 && y > height(x, q) - 0.916)) return true;
    } else if (y < height(x, z) + 0.21) return true;
    if (y > 3.705 && venueAt({ x, z }) >= 0) return true;
    for (const r of this.city.nearby(x, z)) {
      if ((r.w < 0.71 && r.d < 0.71) || r.top - r.bottom < 1.918) continue;
      if (y > r.bottom - 0.12 && y < r.top + 0.2 && inside({ x, z }, r, 0.272)) return true;
    }
    if (Math.abs(z - rail) < 2.86 && x > -225 && x < 296 && y > 6.63 && y < 8.35) return true;
    return false;
  }
}
