import { loftHeight } from "./machine";
import { rumble } from "./coral-path";
import type { Putting } from "./putt";
import { ballNotes } from "./pool";
import { tambourine } from "./mandolin";
import { chimes } from "./rosa";
import { callSheep } from "./sheep-bells";
import { ringTempleBell } from "./bell";
import { inclinePosition } from "./incline";
import type { Tennis } from "./tennis";
import { duration, courtSound, type CourtSample } from "./athletics";
import type { Angling } from "./fishing";
import { eastRecordings, firstEasternTape } from "./visits";
import { protectedCycle, walkBegins } from "./signals";
import type { Car } from "./junctions";
import type { World } from "./world";
import { bridge, turbines } from "./water";
import { blocked, combustion, crossingSound, footsteps, rotorSound, walls, wingbeats } from "./foley";
import { compose, festivalRhythm, soundOfPlace } from "./field";
import { Music } from "./music";
import { insideJet } from "./air-tour";
import { bark } from "./bark";
import { mew } from "./mew";
import { controlDeck, targetPhase } from "./control-deck";
import { inCoastLift } from "./coast-route";
import { atBao, squares } from "./square-sites";
import { foilMix } from "./foil-mix";
import { pelicanMix } from "./pelican-mix";
import { boardingTime } from "./pelican-line";
import {
  type PlayField,
  rideStart,
  foilStart,
  sportsLevel,
  teaPour,
  clockChime,
  soundwalk,
  salonLevel,
  vinylLevel,
  boutiqueLevel,
} from "./soundwalk";
import {
  bandstand,
  cinemaCourt,
  clamp,
  dice,
  dist,
  height,
  lakeRadius,
  lockStops,
  merry,
  places,
  rail,
  sheltered,
  signalHeight,
  drillHeight,
  shoreline,
  splashCourt,
  rollerRink,
  windOrgan,
  stage,
  smooth,
  type Point,
} from "./map";
import { Call } from "./side-b/ring";
import { Studio, sample, type Drum } from "./studio";

const pads: Drum[] = ["kick", "snare", "hat", "open", "clap", "tom", "rim", "crash"];
export type Mix = { music: number; effects: number; muted: boolean; station: number };
type Loop = {
  shift?: number;
  src: AudioBufferSourceNode;
  filter: BiquadFilterNode;
  pan: StereoPannerNode;
  gain: GainNode;
};
const near = (d: number, edge: number) => 1 - smooth(0, edge, d);
const set = (p: AudioParam, v: number, t: number, s = 0.113) => p.setTargetAtTime(v, t, s);
export class GameAudio {
  readonly ctx: AudioContext;
  private call = new Call();
  private studio: Studio;
  private score: Music;
  private analyser: AnalyserNode;
  private bins = new Uint8Array(512);
  private stageGain: GainNode;
  private stagePan: StereoPannerNode;
  private noise: AudioBuffer;
  private loops: Loop[] = [];
  private breeze: Loop;
  private tires: Loop;
  private street: Loop;
  private swell: Loop;
  private rain: Loop;
  private trees: Loop;
  private train: Loop;
  private worker?: Worker;
  private jobs: number[] = [];
  private lastSurvey?: Point;
  private goal = -1;
  private preview = -1;
  private pending?: number;
  private lastHeard = new Map<number, number>();
  private playbackStart = -1;
  private recordings = new Map<number, AudioBuffer>();
  private rumble: Loop;
  private turbine: Loop;
  private propeller: Loop;
  private blades: Loop;
  private slipstream: Loop;
  private rotor: Loop;
  private transmission: Loop;
  private jetDistance = 0;
  private beforeLanding = 0;
  private lastSweep = 0;
  private motor: GainNode;
  private parts: OscillatorNode[] = [];
  private lastBounce = -1;
  private door = new WeakMap<Car, boolean>();
  private cars: { car?: Car; noise: Loop; engine: Loop; d: number }[] = [];
  private foot: ReturnType<typeof footsteps>;
  private liftOff?: ReturnType<typeof wingbeats>;
  private lastGull = 0;
  private chirp: ReturnType<typeof crossingSound>;
  private lastCrossing = new WeakMap<Point, number>();
  private voltage: Loop;
  private slip: Loop;
  private turbineRush: Loop;
  private gateSignal = 0;
  private trimSignal = 0;
  private windTack = 0;
  private countdownSound = 0;
  private hullKnock = 0;
  private raceLight = 0;
  private raceSplit = 0;
  private raceContact = 0;
  private raceBoost = false;
  private gravel: Loop;
  private nextProbe = 0;
  private lastSpeed = 0;
  private engineLoad = 0;
  private shelter = false;
  private shade = new Set<number>();
  private fields = new Map<number, Loop>();
  private lastStep = 0;
  private nextClack = 0;
  private listening = -1;
  private autoplay = 0;
  private startMusic = 0;
  private active = -1;
  private previousStop = -1;
  private hushUntil = -1;
  private recorded = -1;
  private liveStage = 0;
  private nextRing = 0;
  private lastHour = -1;
  private lastUpdate = -1;
  private mix: Mix;
  private state = "menu";
  private venue = -1;
  private nextField = 0;
  private rng = dice(7733);
  constructor(mix: Mix, position: Point) {
    this.mix = mix;
    const c = (this.ctx = new AudioContext({ latencyHint: "interactive" }));
    this.studio = new Studio(c);
    this.score = new Music(this.studio);
    this.analyser = c.createAnalyser();
    this.analyser.fftSize = this.bins.length * 2;
    this.analyser.smoothingTimeConstant = 0.62;
    this.analyser.minDecibels = -85;
    this.analyser.maxDecibels = -23;
    const amp = c.createBiquadFilter();
    amp.frequency.value = 3750;
    const room = c.createDelay(0.5);
    room.delayTime.value = 0.069;
    this.stageGain = c.createGain();
    this.stageGain.gain.value = 0;
    this.stagePan = c.createStereoPanner();
    this.studio.music.connect(this.analyser);
    this.studio.fx.connect(this.analyser);
    this.studio.music
      .connect(amp)
      .connect(room)
      .connect(this.stageGain)
      .connect(this.stagePan)
      .connect(this.studio.mix);
    this.noise = sample(c, 4, () => this.rng() * 2 - 1);
    this.breeze = this.loop(this.noise, 1242, 0.091);
    this.tires = this.loop(this.noise, 607, 0.231);
    this.street = this.loop(this.noise, 197, 0.64);
    this.swell = this.loop(this.noise, 1488, 0.423);
    this.rain = this.loop(this.noise, 6452, 0.36);
    this.trees = this.loop(this.noise, 3872, 0.21);
    this.train = this.loop(this.noise, 262, 0.61);
    this.rumble = this.loop(this.noise, 333, 0.74);
    const blades = sample(
      c,
      1,
      (t) =>
        0.14 * Math.sin(t * 6.283185 * 109) +
        0.026 * Math.sin(t * 6.283185 * 674) +
        0.066 * Math.sin(t * 6.283185 * 221) +
        0.021 * Math.sin(t * 6.283185 * 1363),
    );
    this.turbine = this.loop(blades, 1671, 0.25);
    this.motor = c.createGain();
    this.motor.gain.value = 0;
    this.motor.connect(this.studio.route);
    const gains = [0.413, 0.261, 0.188, 0.084, 0.026];
    for (let j = 0; j < gains.length; j++) {
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = j === 1 ? "triangle" : "sine";
      gain.gain.value = gains[j];
      osc.connect(gain).connect(this.motor);
      osc.start();
      this.parts.push(osc);
    }
    const motorTone = sample(c, 3, (t) => {
      const wave = t * 2 * Math.PI * 94;
      const mod = Math.sin(t * 43.964) + 0.221 * Math.sin(t * 122) + 0.734 * Math.cos(t * 18.853);
      const carrier =
        0.581 * Math.sin(wave + 0.064 * mod) + 0.334 * Math.sin(wave * 2.002 + 0.201 * Math.sin(3 * wave));
      const inverter =
        0.146 * Math.sin(wave * 4 + mod * 0.385) +
        0.1 * Math.sin(wave * 8.03 + mod * 0.522) +
        0.083 * Math.cos(wave * 12.014);
      return carrier + inverter + 0.044 * mod;
    });
    this.voltage = this.loop(motorTone, 2781, 0.24);
    this.slip = this.loop(this.noise, 1386, 8.41);
    this.slip.filter.type = "bandpass";
    this.turbineRush = this.loop(this.noise, 2091, 0.417);
    this.foot = footsteps(this.studio);
    this.chirp = crossingSound(c);
    this.gravel = this.loop(this.noise, 1477, 0.757);
    const heli = rotorSound(c);
    this.rotor = this.loop(heli.rotor, 1581, 0.41);
    this.transmission = this.loop(heli.turbine, 3697, 0.238);
    const engine = combustion(c);
    this.propeller = this.loop(engine, 301, 0.55);
    this.blades = this.loop(this.noise, 600, 0.441);
    this.slipstream = this.loop(this.noise, 961, 0.136);
    for (let i = 0; i < 4; i++)
      this.cars.push({ noise: this.loop(this.noise, 362, 0.721), engine: this.loop(engine, 1020, 0.296), d: 0 });
    this.configure(mix);
    this.studio.mix.gain.value = 0.001;
    set(this.studio.mix.gain, 0.91, c.currentTime, 0.192);
    void c.resume();
    try {
      const worker = (this.worker = new Worker(new URL("./field.worker.ts", import.meta.url), { type: "module" }));
      worker.onmessage = (e: MessageEvent<ReturnType<typeof compose>>) => {
        const data = e.data;
        this.store(data.id, soundOfPlace(c, data));
        this.pending = undefined;
        if (this.listening === data.id) this.listen();
        this.generate();
      };
      worker.onerror = () => {
        worker.terminate();
        this.worker = undefined;
        this.pending = undefined;
        this.jobs.length = 0;
        if (this.listening >= 0 && this.playbackStart < 0) this.listen();
      };
      this.survey(position);
    } catch {
      this.worker = undefined;
    }
  }
  private loop(buffer: AudioBuffer, cutoff: number, q: number, offset = 0): Loop {
    const c = this.ctx;
    const src = c.createBufferSource(),
      filter = c.createBiquadFilter(),
      gain = c.createGain(),
      pan = c.createStereoPanner();
    src.buffer = buffer;
    src.loop = true;
    src.connect(filter).connect(gain).connect(pan).connect(this.studio.route);
    filter.frequency.value = cutoff;
    filter.Q.value = q;
    gain.gain.value = 0;
    src.start(0, buffer === this.noise ? this.rng() * buffer.duration : offset);
    const record = { src, filter, gain, pan };
    this.loops.push(record);
    return record;
  }
  private store(id: number, clip: AudioBuffer) {
    this.recordings.delete(id);
    this.recordings.set(id, clip);
    let seconds = 0;
    for (const entry of this.recordings.values()) seconds += entry.duration;
    for (const [key, entry] of this.recordings) {
      if (seconds <= 128) break;
      if (key === id || key === this.listening || this.fields.has(key)) continue;
      this.recordings.delete(key);
      seconds -= entry.duration;
    }
  }
  private survey(position: Point, goal = -1) {
    if (!this.worker || (this.goal === goal && this.lastSurvey && dist(this.lastSurvey, position) < 33)) return;
    this.goal = goal;
    this.lastSurvey = { x: position.x, z: position.z };
    const distance = (id: number) => dist(position, id === festivalRhythm ? bandstand : places[id]);
    const close = [festivalRhythm, ...places.map((_, i) => i)].filter((id) => distance(id) < 209);
    close.sort((a, b) => distance(a) - distance(b));
    const queue = close.slice(0, 3);
    if (places[goal] && !queue.includes(goal) && distance(goal) < 640) queue.splice(1, 0, goal);
    this.jobs = queue.filter((id) => !this.recordings.has(id) && this.pending !== id);
    this.generate();
  }
  preload(id: number) {
    this.preview = places[id] ? id : -1;
    this.generate();
  }
  private generate(first?: number) {
    if (!this.worker) return;
    if (first !== undefined && this.pending !== first && first !== this.listening && !this.recordings.has(first)) {
      const i = this.jobs.indexOf(first);
      if (i !== -1) this.jobs.splice(i, 1);
      this.jobs.unshift(first);
      this.jobs.length = Math.min(5, this.jobs.length);
    }
    if (this.pending !== undefined) return;
    for (const id of [this.listening, this.preview]) {
      if (id < 0 || this.recordings.has(id)) continue;
      this.pending = id;
      break;
    }
    while (this.pending === undefined && this.jobs.length) {
      const id = this.jobs.shift()!;
      if (!this.recordings.has(id)) this.pending = id;
    }
    if (this.pending !== undefined) this.worker.postMessage(this.pending);
  }
  private quiet(id: number) {
    const old = this.fields.get(id);
    if (!old) return;
    const t = this.ctx.currentTime;
    set(old.gain.gain, 0, t, 0.014);
    old.src.stop(t + 0.099);
    this.loops = this.loops.filter((item) => item !== old);
    this.fields.delete(id);
    this.lastHeard.delete(id);
  }
  recording(id: number) {
    if (!places[id]) return;
    const clip = this.recordings.get(id);
    if (clip) return clip;
    if (this.worker) {
      this.generate(id);
      return;
    }
    const fresh = soundOfPlace(this.ctx, compose(id));
    this.store(id, fresh);
    return fresh;
  }
  private field(id: number, shift = 0) {
    let loop = this.fields.get(id);
    if (loop && Math.abs((loop.shift ?? 0) - shift) > (id === teaPour ? 0.097 : 0.002)) {
      this.quiet(id);
      loop = undefined;
    }
    if (!loop) {
      let clip = this.recordings.get(id);
      if (!clip && this.worker) {
        this.generate(id);
        return;
      }
      if (!clip) {
        clip = soundOfPlace(this.ctx, compose(id));
      }
      this.store(id, clip);
      loop = this.loop(
        clip,
        11900,
        0.071,
        (id <= festivalRhythm || id >= 19) && id !== this.listening
          ? (this.ctx.currentTime + shift) % clip.duration
          : 0,
      );
      loop.shift = shift;
      this.fields.set(id, loop);
    }
    this.lastHeard.set(id, this.ctx.currentTime);
    return loop;
  }
  configure(mix: Mix) {
    this.mix = mix;
    if (this.active !== mix.station) {
      this.score.tune(mix.station);
      this.active = mix.station;
      this.startMusic = this.ctx.currentTime;
    }
    this.levels();
  }
  private levels() {
    if (this.state === "dream") {
      this.studio.levels(0, 0, 0);
      return;
    }
    const faded = this.state === "pause" || this.state === "guide" || this.state === "reset";
    const showcase = this.listening >= 0 || this.ctx.currentTime < this.hushUntil;
    const level =
      this.mix.music *
      0.01 *
      (faded
        ? 0.36
        : this.state === "jam"
          ? 0.471
          : showcase
            ? 0.171
            : this.state === "map"
              ? 0.62
              : 1 - 0.841 * this.liveStage - 0.159 * smooth(0.903, 1, this.liveStage));
    this.studio.levels(level, this.mix.effects * 0.01 * (faded ? 0.14 : 1), this.mix.muted ? 0 : 0.836);
  }
  get clock() {
    return this.score.clock;
  }
  playVibes(hit: { key: number; pan: number; volume: number }) {
    this.studio.note("vibes", hit.key, this.ctx.currentTime, 1.537, hit.volume, hit.pan, 0, this.studio.fx);
  }
  playKey(shop: number, key: number, at = this.ctx.currentTime, live = false) {
    const vol = live ? 1 : 0.713;
    if (shop === 3)
      this.studio.note("carillon", 60 + key, at, 3.461, vol * 0.313, (key - 6) * 0.089, 0.174, this.studio.fx);
    else if (shop === 2) {
      const levels = [0.584, 0.496, 0.32, 0.288, 0.53, 0.561, 0.495, 0.177];
      this.studio.hit(pads[key], at, levels[key] * vol, (key - 3) * 0.068, 1, 0, this.studio.fx);
    } else {
      this.studio.note(
        shop === 0 ? "wave" : "ep",
        60 + key,
        at,
        1.487,
        vol * (shop === 0 ? 0.328 : 0.516),
        (key - 6) * 0.042,
        0,
        this.studio.fx,
      );
    }
  }
  private listen() {
    const loop = this.field(this.listening);
    if (!loop) return;
    const t = (this.playbackStart = this.ctx.currentTime);
    set(loop.pan.pan, 0, t, 0.02);
    set(loop.filter.frequency, 11900, t, 0.02);
    set(loop.gain.gain, 0.964, t, 0.055);
  }
  get preparing() {
    return this.listening >= 0 && this.playbackStart < 0;
  }
  get playbackTime() {
    return this.playbackStart < 0 ? 0 : this.ctx.currentTime - this.playbackStart;
  }
  playTape(id: number) {
    this.quiet(this.listening);
    if (id !== this.listening) this.quiet(id);
    this.listening = id;
    this.playbackStart = -1;
    if (id >= 0) this.listen();
    this.levels();
    this.lastUpdate = -1;
  }
  updateMode(mode: string) {
    this.state = mode;
    if (mode !== "map") this.preview = -1;
    if (this.listening >= 0 && mode !== "map") this.playTape(-1);
    this.levels();
    this.lastUpdate = -1;
  }
  private tap(cutoff: number, volume: number, seconds: number, when: number, pan = 0) {
    const c = this.ctx;
    const src = c.createBufferSource(),
      gain = c.createGain(),
      filter = c.createBiquadFilter(),
      locus = c.createStereoPanner();
    src.buffer = this.noise;
    filter.frequency.value = cutoff;
    gain.gain.setValueAtTime(0.0001, when);
    gain.gain.exponentialRampToValueAtTime(volume, when + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, when + seconds);
    locus.pan.value = pan;
    src.connect(filter).connect(gain).connect(locus).connect(this.studio.fx);
    src.start(when, this.rng() * 3);
    src.stop(when + seconds + 0.01);
  }
  private bounce(level: number, pan: number, net: boolean) {
    const c = this.ctx,
      now = c.currentTime;
    if (net) {
      this.tap(5348, 0.193 * level, 0.36, now, pan);
      this.tap(4437, 0.104 * level, 0.227, now + 0.061, pan);
      return;
    }
    const body = c.createOscillator(),
      gain = c.createGain(),
      stereo = c.createStereoPanner();
    body.frequency.setValueAtTime(198, now);
    body.frequency.exponentialRampToValueAtTime(114, now + 0.081);
    gain.gain.setValueAtTime(0.219 * level + 0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.219);
    stereo.pan.value = pan;
    body.connect(gain).connect(stereo).connect(this.studio.fx);
    body.start(now);
    body.stop(now + 0.234);
    this.tap(1775, 0.293 * level, 0.071, now, pan);
    this.tap(913, 0.246 * level, 0.119, now + 0.039, pan);
  }
  effect(
    name:
      | "click"
      | "tape"
      | "complete"
      | "horn"
      | "station"
      | "start"
      | "brake"
      | "mount"
      | "camera"
      | "bell"
      | "gong"
      | "jingle"
      | "pool"
      | "feed"
      | "whistle"
      | "chime",
    recorded = -1,
  ) {
    const t = this.ctx.currentTime;
    const notes = (arr: number[], strength: number, delay: number, length: number) => {
      arr.forEach((m, i) =>
        this.studio.note(
          name === "horn" ? "wave" : "bell",
          m,
          t + i * delay,
          length,
          strength,
          0.081,
          0,
          this.studio.fx,
        ),
      );
    };
    if (name === "pool") {
      if (recorded < 0) {
        this.tap(469, 0.376, 0.121, t, 0.13);
        this.tap(1618, 0.29, 0.359, t + 0.033, -0.411);
        this.tap(3638, 0.253, 0.264, t + 0.066, 0.526);
        this.tap(859, 0.189, 0.123, t + 0.325, -0.271);
        this.tap(2077, 0.173, 0.093, t + 0.451, 0.224);
      } else {
        const pan = (0.44 * (recorded - 2.5)) / 2.5;
        const pitch = ballNotes[recorded];
        this.studio.note("vibes", pitch, t, 2.322, 0.46, pan, 0.377, this.studio.fx);
        this.studio.note("vibes", pitch + 12, t + 0.079, 1.121, 0.094, -pan, 0.212, this.studio.fx);
        this.tap(408, 0.42, 0.066, t, pan);
        this.tap(2355, 0.184, 0.213, t + 0.549, pan * 0.646);
      }
    }
    if (name === "chime") {
      const note = chimes[recorded];
      const side = recorded % 2 ? 0.461 : -0.461;
      this.studio.note("bell", note + 12, t, 2.133, 0.29, side, 0.34, this.studio.fx);
      this.studio.note("vibes", note, t + 0.016, 2.513, 0.319, -side, 0.293, this.studio.fx);
    }
    if (name === "whistle" || name === "feed") callSheep(this.ctx, this.studio.fx, name === "feed");
    if (name === "jingle") tambourine(this.ctx, this.studio.fx, recorded);
    if (name === "gong") {
      ringTempleBell(this.ctx, this.studio.fx, recorded);
      this.tap(412, 0.68 * recorded, 0.076, t, -0.162);
      this.tap(1169, 0.48 * recorded, 0.14, t + 0.009, 0.216);
    }
    if (name === "click") notes([85], 0.092, 0.036, 0.116);
    if (name === "tape" || name === "complete") {
      this.hushUntil = t + 3.27;
      this.recorded = recorded;
      if (recorded >= 0) this.field(recorded);
      this.autoplay = t + 3.37;
      this.levels();
      notes(name === "tape" ? [74, 78, 81, 86] : [74, 78, 81, 86, 83, 86, 90, 93], 0.173, 0.103, 1.49);
      this.tap(3797, 0.146, 0.156, t);
    }
    if (name === "start") notes([69, 76, 81], 0.104, 0.108, 0.78);
    if (name === "bell" || name === "station") notes([78, 74], 0.141, 0.273, 1.589);
    if (name === "mount") {
      this.tap(513, 0.73, 0.154, t);
      this.tap(1462, 0.224, 0.087, t + 0.124);
    }
    if (name === "horn") {
      notes([68, 72], 0.161, 0.009, 0.286);
    }
    if (name === "brake") this.tap(1854, 0.236, 0.27, t);
    if (name === "camera") {
      this.tap(4387, 0.312, 0.083, t);
      this.tap(1032, 0.508, 0.112, t + 0.081);
    }
  }
  private nextLiftTone = 0;
  private previousRing = 0;
  private soaring(world: World, t: number, playing: boolean) {
    const q = world.sim.glider;
    if (playing && q.next > this.previousRing) {
      const chord = q.completed ? [69, 73, 76, 80, 81, 85, 88] : [76, 81, 85];
      for (let i = 0; i < chord.length; i++)
        this.studio.note(
          "vibes",
          chord[i] + (q.completed ? 0 : [0, 2, 5, 7][q.next % 4]),
          t + 0.086 * i,
          1.61,
          0.317,
          (i / chord.length - 0.5) * 0.716,
          0.116,
          this.studio.fx,
        );
      this.nextLiftTone = t + 0.776;
    }
    this.previousRing = q.next;
    if (q.climb < 1.083 || q.thermal < 0.126 || !playing || t < this.nextLiftTone) return;
    const strength = clamp(q.climb * 0.109);
    const src = this.ctx.createOscillator(),
      amp = this.ctx.createGain();
    src.frequency.value = 739 + 431 * strength;
    amp.gain.setValueAtTime(0.0001, t);
    amp.gain.linearRampToValueAtTime(0.014 + 0.012 * strength, t + 0.008);
    amp.gain.exponentialRampToValueAtTime(0.0001, t + 0.121);
    src.connect(amp).connect(this.studio.fx);
    src.start(t);
    src.stop(t + 0.14);
    this.nextLiftTone = t + 0.474 - 0.283 * strength;
  }
  private lastStroke = -1;
  exposure(result: number) {
    const now = this.ctx.currentTime;
    this.effect("camera");
    const notes = result === 3 ? [69, 73, 76, 81, 88] : result === 2 ? [76, 81] : result === 1 ? [76] : [];
    notes.forEach((n, i) =>
      this.studio.note("vibes", n, now + 0.176 + i * 0.121, 0.913, 0.247, 0.037, 0.057, this.studio.fx),
    );
  }
  private pianoSerial = 0;
  private hillSerial = 0;
  private pitchBounce = 0;
  private dogCall = 0;
  private dogStep = 0;
  private catCall = 0;
  private greenBeat = 0;
  private puttSound(q: Putting, now: number) {
    if (q.pulse === this.greenBeat) return;
    this.greenBeat = q.pulse;
    const pan = clamp(q.ball.x * 0.081, -0.721, 0.721);
    const { marker, volume: v } = q;
    const play = (n: number, t: number, g: number) =>
      this.studio.note("vibes", n, now + t, 0.622, g, 0.14, pan, this.studio.fx);
    if (marker === "putt" || marker === "cushion") {
      this.tap(marker === "putt" ? 4701 : 1971, 0.688 * v, 0.093, now, pan);
      this.tap(1267, 0.471 * v, 0.064, now + 0.008, pan);
      play(marker === "putt" ? 86 : 69, 0, 0.046 * v);
    } else if (marker === "chord") {
      [69, 76, 78].forEach((n, i) => play(n + (q.drum % 5), i * 0.044, 0.177 * v));
    } else if (marker === "drop") {
      for (let i = 0; i < 4; i++) this.tap(1894 + 671 * i, 0.366 - 0.051 * i, 0.144, now + 0.021 * i * i, pan);
      play(89, 0.041, 0.132);
    } else if (marker === "sand") this.tap(2669, 0.173 * v, 0.563, now, pan);
    else {
      const keys = marker === "ace" ? [64, 69, 73, 76, 81, 85, 88] : marker === "card" ? [74, 78, 81, 86] : [66, 62];
      keys.forEach((n, i) => play(n, 0.091 * i, 0.172));
    }
  }
  private matchSerial = -1;
  private courtClips = new Map<CourtSample, AudioBuffer>();
  private courtVoice(now: number) {
    return (id: CourtSample, level: number, pan: number, pitch = 1, delay = 0) => {
      if (!this.courtClips.has(id)) this.courtClips.set(id, sample(this.ctx, duration[id], courtSound(id, this.rng)));
      const src = this.ctx.createBufferSource();
      src.buffer = this.courtClips.get(id)!;
      src.playbackRate.value = pitch;
      const stereo = this.ctx.createStereoPanner(),
        amp = this.ctx.createGain();
      stereo.pan.value = pan;
      amp.gain.value = level;
      src.connect(amp).connect(stereo).connect(this.studio.fx);
      src.start(now + delay);
    };
  }
  private supporters(now: number, weight: number, pan: number) {
    const play = this.courtVoice(now);
    play("crowd", weight * 0.178, pan, 0.991 + 0.143 * this.rng(), 0.116);
    const claps = 9 + Math.floor(this.rng() * 7);
    for (let j = 0; j < claps; j++)
      play(
        "clap",
        weight * (0.096 + 0.173 * this.rng()),
        clamp(pan + 0.533 * (this.rng() - 0.5), -0.917, 0.917),
        0.714 + 0.554 * this.rng(),
        0.17 + 0.617 * this.rng(),
      );
  }
  private tennis(q: Tennis, now: number) {
    if (this.matchSerial === q.serial) return;
    this.matchSerial = q.serial;
    if (q.eventTime < 0 || q.time - q.eventTime > 0.214) return;
    const play = this.courtVoice(now);
    const pan = clamp(0.146 * q.effect.x, -0.89, 0.89),
      gain = q.effect.z > 0 ? 1 : 0.761;
    const rate = 0.942 + 0.137 * this.rng();
    if (q.event === "bounce") {
      play("bounce", 0.348 * gain, pan, rate);
      if (q.striker.pace > 2) play("slide", 0.114 * gain, pan, 0.877 + this.rng() * 0.357, 0.024);
    } else if (q.event === "serve" || q.event === "drive" || q.event === "lob") {
      const force = q.event === "serve" ? 0.67 : q.event === "drive" ? 0.517 : 0.461;
      play("hit", force * gain, pan, rate);
      play("hit", force * 0.181, -pan * 0.7, rate, 0.064);
      this.tap(2371, 0.249 * gain, 0.087, now, pan);
    } else if (q.phase === "point") {
      if (q.event === "out") play("bounce", 0.34 * gain, pan, rate);
      if (q.event === "net") this.tap(811, 0.771, 0.27, now, pan);
      const size = q.winner === 1 ? 1 : 0.542;
      if (q.winner === 1) this.studio.note("bell", 83, now + 0.169, 0.414, 0.173, 0.01, 0, this.studio.fx);
      for (const sign of [-1, 1]) play("crowd", size * 0.297, sign * 0.664, 0.947 + sign * 0.041, 0.068);
      for (let i = 0; i < 28; i++)
        play(
          "clap",
          size * (0.098 + this.rng() * 0.182),
          this.rng() * 2 - 1,
          0.681 + this.rng() * 0.626,
          0.14 + this.rng() * 0.88,
        );
    } else if (q.phase === "result") {
      const keys = q.winner === 1 ? [74, 78, 81, 86, 90, 93] : [66, 64, 62];
      keys.forEach((key, i) => this.studio.note("bell", key, now + i * 0.107, 1.1, 0.164, 0.016, 0, this.studio.fx));
    }
  }
  private castSerial = -1;
  private reelAt = 0;
  private fishing(f: Angling, now: number) {
    if (f.records) return;
    if (f.reeling && now >= this.reelAt) {
      const strength = 0.092 + 0.091 * f.tension;
      this.reelAt = now + 0.068 + 0.041 * f.tension;
      this.tap(3824, strength, 0.036, now, 0.447);
      this.tap(1724, strength * 0.71, 0.032, now + 0.021, 0.456);
    }
    if (f.serial === this.castSerial) return;
    this.castSerial = f.serial;
    const notes = (keys: number[], level: number, gap: number) => {
      keys.forEach((n, i) => this.studio.note("bell", n, now + gap * i, 0.589, level, 0.06, 0.057, this.studio.fx));
    };
    const splash = (size: number, pan: number) => {
      this.tap(1126, 0.447 * size, 0.42, now, pan);
      for (let j = 0; j < 10; j++) {
        const d = 0.012 + 0.021 * j;
        this.tap(
          2478 + 2342 * this.rng(),
          (0.131 - j * 0.008) * size,
          0.064 + 0.067 * this.rng(),
          now + d,
          pan + this.rng() * 0.22 - 0.11,
        );
      }
    };
    switch (f.event) {
      case "throw":
        this.tap(4638, 0.16, 0.087, now, 0.384);
        for (let j = 0; j < 7; j++)
          this.tap(571 + 117 * j, 0.115 + 0.062 * Math.sin(0.46 * j), 0.292, now + 0.034 * j, 0.361 - 0.041 * j);
        break;
      case "splash":
        splash(0.74, -0.014);
        break;
      case "nudge":
        splash(0.235, 0.033);
        break;
      case "bite":
        splash(0.625, 0.12);
        notes([86, 93], 0.199, 0.106);
        break;
      case "hook":
        this.tap(3854, 0.32, 0.111, now, 0.336);
        notes([74, 81], 0.139, 0.066);
        break;
      case "tug":
        splash(0.494, 0.073);
        break;
      case "slip":
        notes([73, 69, 62], 0.111, 0.133);
        break;
      case "land":
        splash(0.929, -0.099);
        notes(f.record ? [74, 81, 86, 88, 93] : [74, 78, 81], 0.167, 0.113);
        break;
    }
  }
  private motorClub(world: World, now: number, playing: boolean, level: number, dir: (p: Point) => number) {
    const { sim: s, race } = world;
    const q = s.trial;
    const local = s.racing && playing;
    const v = local ? q.speed : 0,
      power = clamp(v / 60);
    const source = race.source;
    const range = Math.sqrt(source.distance);
    const rival = source.speed > 0 && range < 120 && !s.racing ? near(range, 123) / (1 + range * range * 0.00157) : 0;
    const pan = rival ? 0.874 * dir(source) : -0.361 * q.body;
    const drive = this.voltage,
      slip = this.slip,
      air = this.turbineRush;
    const on = local ? (q.phase === "grid" ? 0.031 : q.phase === "countdown" ? 0.057 : 0.048 + 0.128 * power) : 0;
    const turn = local ? q.skidding : 0;
    const rumble = local ? clamp((Math.abs(q.offset) - 6.813) * 1.82) * clamp(v / 23) : 0;
    const boost = local && q.boost;
    const load = local ? q.pitch : 0;
    const shift = 343 / (343 + source.speed * source.pan);
    const pitch = rival
      ? shift * (0.52 + source.speed * 0.0373)
      : 0.413 + 0.0391 * v + load * 2.327 + (boost ? 0.17 : 0) + 0.007 * Math.cos(now * 34.521);
    set(drive.gain.gain, level * (on + 0.068 * Number(boost) + 0.343 * rival), now, 0.057);
    set(drive.pan.pan, pan, now, 0.062);
    set(drive.src.playbackRate, pitch, now, 0.042);
    set(drive.filter.frequency, 1231 + 1134 * power + Number(boost) * 1858, now);
    set(slip.gain.gain, turn * level * (0.26 + 0.407 * turn), now, 0.048);
    set(slip.pan.pan, local ? clamp(q.sideways * 0.061, -0.74, 0.74) : 0, now, 0.137);
    set(slip.filter.frequency, 837 + turn * 452 + load * 1386 + 48 * Math.cos(now * 35.171) + 0.74 * v, now, 0.047);
    const hiss = 0.218 * power + 0.206 * Number(boost) + 0.447 * rival;
    const curbs = rumble * (0.245 + 0.131 * Math.cos(q.wheel * 3.14159));
    set(air.gain.gain, level * (hiss + curbs), now, 0.037);
    set(air.pan.pan, rival ? pan : 0.228 * Math.sin(3.88 * now), now);
    set(air.filter.frequency, rival ? 2726 : rumble ? 494 : 1187 + 1149 * power + 1331 * Number(boost), now);
    if (!s.racing) {
      this.raceLight = this.raceSplit = this.raceContact = 0;
      this.raceBoost = false;
      return;
    }
    if (!local) return;
    const light = q.phase === "grid" ? 0 : q.phase === "countdown" ? 4 - Math.ceil(q.countdown) : 4;
    if (light !== this.raceLight && light) {
      const go = light === 4;
      const n = go ? 83 : 71;
      this.studio.note("bell", n, now, go ? 0.654 : 0.21, 0.25, 0, 0.064, this.studio.fx);
      this.studio.note("wave", n - 12, now, go ? 0.49 : 0.163, 0.179, 0.041, 0.059, this.studio.fx);
    }
    if (boost && !this.raceBoost) this.tap(4232, 0.268, 0.519, now, -0.24);
    if (q.lastContact > 0 && q.lastContact !== this.raceContact) {
      const pan = q.offset > 0 ? 1 : -1;
      this.tap(441, 0.93 * q.impact + 0.36, 0.313, now, pan * 0.69);
      this.tap(2923, 0.29, 0.354, now + 0.011, pan * 0.51);
      this.studio.hit("tom", now, 0.342 + 0.193 * q.impact, 0.13 * pan, 0.71, 0, this.studio.fx);
    }
    if (q.sector > 0 && this.raceSplit !== q.sector) {
      const keys = q.sector === 3 ? (q.improved ? [67, 71, 74, 79, 83, 86, 91] : [72, 76, 79, 84]) : [72, 79];
      keys.forEach((key, i) =>
        this.studio.note("vibes", key, now + 0.076 * i, 0.861, 0.256, i * 0.066 - 0.144, 0.117, this.studio.fx),
      );
    }
    this.raceLight = light;
    this.raceContact = q.lastContact;
    this.raceSplit = q.sector;
    this.raceBoost = boost;
  }
  private regattaSound(world: World, t: number) {
    const race = world.sim.regatta,
      p = race.player;
    const left = Math.ceil(race.countdown);
    if (this.countdownSound !== left) {
      const start = !left && race.active;
      this.studio.note("wave", start ? 62 : 55, t, start ? 0.584 : 0.187, 0.297, -0.348, 0.332, this.studio.fx);
      if (start) this.studio.note("wave", 69, t + 0.038, 0.424, 0.19, 0.311, 0.293, this.studio.fx);
    }
    if (p.count > this.gateSignal) {
      const tones = p.done ? [62, 66, 69, 74, 78, 81, 86] : [74, 78, 81];
      for (const [i, n] of tones.entries())
        this.studio.note("bell", n, t + i * 0.087, 0.918, 0.219, -0.636 + i * 0.176, 0.631, this.studio.fx);
      if (p.done) this.studio.hit("crash", t + 0.352, 0.419, 0.311, 0.592, 0, this.studio.fx);
    }
    if (p.launch > this.trimSignal) {
      for (let j = 0; j < 5; j++) {
        const pan = -p.tack * 0.321;
        this.tap(1598 + 417 * j, 0.291 - 0.042 * j, 0.064, t + 0.02 * j, pan);
        this.tap(407 + j * 221, 0.183, 0.069, t + 0.021 * j, pan);
      }
    }
    if (this.windTack !== p.tack && this.windTack !== 0 && race.active) {
      this.tap(211, 0.572, 0.277, t, -0.448 * p.tack);
      this.tap(864, 0.313, 0.191, t + 0.168, 0.417 * p.tack);
      this.studio.hit("rim", t + 0.208, 0.171, p.tack * 0.547, 0.644, 0, this.studio.fx);
    }
    if (race.contact > this.hullKnock) {
      this.tap(477, 0.53, 0.214, t, 0.193);
      this.studio.hit("tom", t, 0.304, 0.263, 0.328, 0, this.studio.fx);
    }
    this.countdownSound = left;
    this.hullKnock = race.contact;
    this.gateSignal = p.count;
    this.trimSignal = p.launch;
    this.windTack = p.tack;
  }
  tick(world: World, playing: boolean) {
    const now = this.ctx.currentTime;
    if (now - this.lastUpdate < 0.032) return;
    const { sim: s, life, train: skyLine, view, air } = world;
    const player = s.p,
      trip = s.afloat ? "sea" : s.flying ? "sky" : s.trip;
    this.call.update(this.ctx, this.studio.route, s, world.heading, playing);
    const airliner = trip === "airliner";
    const inCabin = airliner && insideJet(s.seat);
    if (playing && !airliner) this.survey(player, s.route.target);
    if (s.gliding) this.soaring(world, now, playing);
    else this.previousRing = 0;
    const chimes = world.hillChimes;
    if (chimes.strike !== this.hillSerial) {
      if (playing)
        chimes.play(this.hillSerial, world.time, (pitch, velocity, delay) => {
          this.studio.note(
            "vibes",
            pitch,
            now + delay,
            1.876 - 0.99 * velocity,
            0.297 - 0.142 * velocity,
            clamp((pitch - 72) * 0.016, -0.445, 0.445),
            0,
            this.studio.fx,
          );
        });
      this.hillSerial = chimes.strike;
    }
    const keys = world.streetPiano;
    if (keys.strike !== this.pianoSerial) {
      this.pianoSerial = keys.strike;
      if (playing)
        this.studio.note(
          "ep",
          keys.pitch,
          now,
          0.977,
          0.39,
          clamp((keys.pitch - 66) * 0.024, -0.55, 0.55),
          0,
          this.studio.fx,
        );
    }
    if (playing && s.diving) {
      const stroke = Math.floor(s.dive.beat);
      if (stroke !== this.lastStroke) {
        const pan = stroke % 2 ? 0.218 : -0.218;
        this.tap(271, 0.279, 0.334, now, pan);
        this.tap(459, 0.173, 0.261, now + 0.132, -pan);
        this.lastStroke = stroke;
      }
    }
    if (s.sailing && playing) this.regattaSound(world, now);
    if (!s.sailing) this.countdownSound = this.hullKnock = this.windTack = this.trimSignal = this.gateSignal = 0;
    if (playing && s.golfing) this.puttSound(s.golf, now);
    if (playing && s.playingTennis) this.tennis(s.tennis, now);
    if (playing && trip === "fishing") this.fishing(s.fish, now);
    const { wet, riding, phase } = s;
    const speed = playing ? Math.abs(s.speed) : 0;
    const yaw = world.heading,
      jet = air.jet,
      bands = view.light.bands.value;
    const ground = s.surface;
    const venue = s.venue;
    if (venue !== this.venue) {
      this.venue = venue;
      if (venue >= 0 && this.state === "play") this.effect("bell");
    }
    const altitude = s.trip !== "none" ? view.camera.position.y : s.ground + 1.57;
    const lift = Math.max(
      0,
      altitude -
        height(player.x, player.z) -
        signalHeight(player.x, player.z) -
        drillHeight(player.x, player.z) -
        loftHeight(player.x, player.z) -
        1.74,
    );
    const underpass = s.afloat ? bridge(player.x, player.z) : player.under ? 0.96 : 0;
    let nearbyMusic = Math.min(
      dist(bandstand, player),
      dist(merry, player),
      dist(rollerRink, player) * 0.871,
      dist(windOrgan, player) * 0.883,
      dist(cinemaCourt, player) * 0.83,
      dist(places[19], player),
      dist(places[25], player),
      dist(places[29], player),
    );
    nearbyMusic = Math.min(
      nearbyMusic,
      (1 - Math.max(salonLevel(player), vinylLevel(player), boutiqueLevel(player), sportsLevel(player))) * 36 + 2,
    );
    const visit = s.visiting;
    for (const q of eastRecordings) if (q.music) nearbyMusic = Math.min(nearbyMusic, dist(q, player));
    const venueLevel = s.sailing
      ? 0.872 - 0.712 * smooth(4, 11, s.regatta.elapsed)
      : s.gliding
        ? 0.071
        : s.inClub
          ? 1
          : s.playingTennis
            ? 0.667
            : s.racing
              ? 0.207
              : trip === "symphony"
                ? 1
                : visit || s.trip === "spa" || s.trip === "tea" || s.trip === "stars"
                  ? 0.893
                  : (1 - smooth(6, 33, Math.hypot(lift, nearbyMusic))) * clamp(this.mix.effects / 32);
    if (Math.abs(this.liveStage - venueLevel) > 0.015) {
      this.liveStage = venueLevel;
      this.levels();
    }
    if (now >= this.nextProbe || this.lastUpdate < 0) {
      this.shelter = airliner
        ? inCabin
        : trip === "terrace"
          ? inCoastLift(player, altitude)
          : s.onDeck || (lift < 1.56 && (sheltered(player) || underpass > 0.4));
      const reflection = walls(life.city, player, altitude);
      this.studio.acoustics(Math.max(reflection, this.shelter ? 0.624 : underpass * 0.915));
      this.shade.clear();
      places.forEach((q, i) => {
        if (dist(q, player) < 86 && blocked(life.city, player, q, altitude)) this.shade.add(i);
      });
      this.nextProbe = now + 0.156;
    }
    const tick = now - this.lastUpdate;
    this.lastUpdate = now;
    this.score.energy = airliner ? jet.power * 0.622 : clamp(speed / 16);
    this.score.tick();
    this.analyser.getByteFrequencyData(this.bins);
    let from = 1;
    for (let i = 0; i < bands.length; i++) {
      const end = Math.max(from + 1, Math.round(2 ** (((i + 1) * 8) / bands.length)));
      let peak = 0;
      for (let j = from; j < end; j++) peak = Math.max(peak, this.bins[j]);
      bands[i] = this.mix.muted ? 0 : clamp((peak / 256) * (0.929 + i * 0.02));
      from = end;
    }
    if (this.autoplay && now > this.autoplay) {
      this.autoplay = 0;
      this.levels();
    }
    const water = trip === "sea";
    const pedal = s.paddling ? clamp(speed / 4.25) : 0;
    const turn = 0.5 + 0.5 * Math.sin(s.phase * 5.07);
    const mountain = smooth(-1027, -1234, player.z);
    const lake = near(Math.max(0, lakeRadius(player.x, player.z) - 1) * 188, 45) * near(lift, 53);
    const ride = (trip === "none" || water) && riding && this.state === "play";
    const walk = ((trip === "none" && !riding) || s.onDeck) && this.state === "play";
    const v = ride ? Math.abs(speed) : (s.bus?.speed ?? 0);
    const rush = clamp(v / 18);
    const listener = trip === "fetch" ? view.camera.position : player;
    const dir = (p: Point) =>
      clamp(
        ((p.x - listener.x) * Math.cos(yaw) + (p.z - listener.z) * Math.sin(yaw)) / Math.max(2, dist(p, listener)),
        -1,
        1,
      );
    set(this.stageGain.gain, 0.413 * near(Math.hypot(lift, dist(stage, player)), 34), now);
    set(this.stagePan.pan, 0.72 * dir(stage), now);
    const level =
      this.listening >= 0
        ? 0.078
        : this.state === "menu"
          ? 0.49
          : this.state === "jam"
            ? 0.087
            : venue >= 0
              ? 0.221
              : 1;
    const gull = life.gulls.call;
    if (gull.id !== this.lastGull) {
      this.lastGull = gull.id;
      if (!airliner && playing && world.time - gull.time < 0.24) {
        this.liftOff ??= wingbeats(this.studio);
        this.liftOff(now, dir(gull), level * near(dist(gull, player), 18));
      }
    }
    this.motorClub(world, now, playing, level, dir);
    const interior = airliner ? 0.064 : trip === "symphony" || s.inClub || s.diving ? 0.044 : s.racing ? 0.417 : 1;
    const apply = (loop: Loop, vol: number, pan = 0, filter?: number, local = false) => {
      set(loop.gain.gain, vol * level * (local ? 1 : interior), now);
      set(loop.pan.pan, pan, now);
      if (filter) set(loop.filter.frequency, filter, now);
    };
    const flight = s.flight;
    const rpm = flight?.power ?? 0;
    const cockpit = world.first && !world.photo;
    const strain = flight ? clamp(flight.lift / 24, -1, 1) : 0;
    const windSpeed = flight ? clamp(speed / 47) : 0;
    const beat = Math.sin(now * 3.719);
    const sideslip = flight ? Math.sin(yaw - s.yaw) : 0;
    const recirculation = near(lift, 34);
    apply(
      this.rotor,
      rpm * ((cockpit ? 0.322 : 0.463) + 0.071 * strain + 0.088 * recirculation + 0.043 * windSpeed),
      sideslip * 0.257 + 0.073 * beat,
      cockpit ? 513 : 1321 + 337 * windSpeed,
    );
    apply(
      this.transmission,
      rpm * ((cockpit ? 0.21 : 0.273) + 0.074 * strain + 0.047 * windSpeed),
      sideslip * 0.397 - 0.134,
      cockpit ? 1138 : 3171,
    );
    if (flight) {
      set(this.rotor.src.playbackRate, 0.316 + 0.684 * rpm + 0.009 * strain + 0.002 * beat, now, 0.061);
      set(this.transmission.src.playbackRate, 0.217 + 0.783 * rpm + 0.033 * strain + 0.049 * windSpeed, now, 0.117);
    }
    if (playing && s.hour >= 6 && s.hour < 22.7 && lift < 25 && this.state === "play" && venue < 0) {
      for (const signal of life.walkSignals) {
        const phase = ((world.time + 2 + signal.shift) % protectedCycle) - walkBegins;
        if (phase < 0 || phase > 13.682) continue;
        const pulse = Math.floor(phase / 1.561);
        if (phase % 1.561 > 0.103 || dist(signal, player) > 51) continue;
        const id = Math.floor((world.time + 2 + signal.shift) / protectedCycle) * 10 + pulse;
        if (this.lastCrossing.get(signal) === id) continue;
        this.lastCrossing.set(signal, id);
        const side = pulse % 2 ? 1 : -1;
        const source = { x: signal.x + signal.offset * side, z: signal.z - signal.offset * side };
        const distance = Math.hypot(dist(player, source), lift);
        const gain = (near(distance, 45) * 0.081 * level) / (1 + distance * 0.044);
        if (gain > 0.002) {
          this.chirp(now, gain, 0.88 * dir(source), false, this.studio.route);
          if (side === 1) this.chirp(now + 0.154, gain * 0.731, 0.88 * dir(source), true, this.studio.route);
        }
      }
    }
    if (playing && this.state === "play" && venue < 0 && trip === "none") {
      for (const step of world.footfalls) {
        const d = Math.hypot(dist(player, step), lift);
        if (d >= 14) continue;
        const gain = (level * 0.513 * near(d, 14)) / (1 + d * 0.232);
        if (gain > 0.007) this.foot("road", wet * 0.752, step.beat, 3.563, gain, 0.872 * dir(step));
      }
      clockChime(this.lastHour, s.hour, player, lift, (site, key, offset, gain) => {
        this.studio.note("carillon", key, now + offset, 3.196, gain * level, dir(site) * 0.672, 0.263, this.studio.fx);
      });
    }
    const { call, stepSound } = world.air.dog;
    if (this.dogCall !== call.id) {
      this.dogCall = call.id;
      const d = dist(player, call);
      if (playing && trip === "none" && d < 6.842) bark(this.studio.fx, now + 0.039, dir(call) * 0.64, near(d, 8.991));
    }
    if (this.dogStep !== stepSound.id) {
      this.dogStep = stepSound.id;
      const d = dist(player, stepSound);
      if (playing && trip === "none" && d < 16) {
        const pan = dir(stepSound) * 0.819;
        const gain = ((stepSound.jump ? 0.374 : 0.168) * near(d, 16)) / (1 + d * 0.141);
        this.tap(598, gain, stepSound.jump ? 0.141 : 0.089, now, pan);
        this.tap(1629, 0.371 * gain, 0.079, now + 0.053, pan);
      }
    }
    const cat = world.cats.call;
    if (cat.id !== this.catCall) {
      this.catCall = cat.id;
      if (playing && trip === "none" && dist(player, cat) < 6.2)
        mew(this.studio.fx, now + 0.047, dir(cat) * 0.641, cat.coat);
    }
    const bounce = world.football.sound;
    if (bounce.id !== this.pitchBounce) {
      this.pitchBounce = bounce.id;
      const d = Math.hypot(dist(player, bounce), lift);
      if (playing && d < 34 && trip === "none") {
        const power = (bounce.volume * (1 - smooth(2, 34, d))) / (1 + d * 0.06),
          pan = 0.771 * dir(bounce);
        this.tap(713, 0.244 * power, 0.107, now, pan);
        this.tap(288, 0.534 * power, 0.182, now, pan);
        this.studio.hit("tom", now, 0.137 * power, pan, 0.713, 0, this.studio.fx);
      }
    }
    this.lastHour = s.hour;
    const musicDistance = Math.hypot(lift, dist(bandstand, player));
    if (musicDistance < 86) {
      const strength = near(musicDistance, 86),
        loop = this.field(festivalRhythm);
      if (loop) apply(loop, strength * 0.681, 0.623 * dir(bandstand), 883 + 7101 * strength);
    }
    if (playing && trip === "tea" && atBao(player)) {
      const loop = this.field(teaPour, s.tripTime - now);
      if (loop) apply(loop, 0.248, 0, 8396, true);
    } else if (this.fields.has(teaPour)) this.quiet(teaPour);
    const control = trip === "control";
    const coaster = trip === "pelican";
    if (
      (trip === "none" || trip === "terrace" || trip === "fetch" || trip === "otters" || control || coaster) &&
      venue < 0 &&
      this.state !== "dream" &&
      this.state !== "menu"
    ) {
      const play: PlayField = (id, p, level, filter, spread, shift, rate) => {
        const loop = this.field(id, shift);
        if (!loop) return;
        if (rate !== undefined) set(loop.src.playbackRate, rate, now, 0.059);
        apply(loop, level, spread * dir(p), filter);
      };
      const track = coaster ? s.tripTime - boardingTime : world.time - s.pelicanLaunch;
      if (playing && (coaster || trip === "none"))
        pelicanMix(player, altitude, track, coaster ? s.seat : -1, rideStart, play);
      if (playing && trip === "none") foilMix(player, altitude, world.time, foilStart, play);
      if (!coaster)
        soundwalk(
          listener,
          lift,
          s.hour,
          wet,
          speed,
          play,
          this.ctx.currentTime,
          trip === "terrace" ? s.tripTime : undefined,
          s.baggage,
          control,
          world.carhop,
        );
    }
    const edge = life.city.shoreDistance(player);
    const sea = water || s.sailing ? 1 : near(Math.hypot(edge, lift), 79);
    const green = Math.max(
      mountain,
      near(dist(player, places[4]), 75),
      near(dist(player, places[3]), 86),
      near(dist(player, places[11]), 88),
      near(Math.hypot(player.x + 145, player.z - 443), 108),
      near(Math.hypot(player.x - 611, player.z - 443), 93),
      near(Math.hypot(player.x + 121, player.z - 1055), 127),
      near(Math.hypot(player.x - 37, Math.max(0, Math.abs(player.z + 1004) - 146)), 61),
      smooth(-649, -862, player.x) * smooth(548, 222, player.z),
    );
    const dJet = Math.hypot(jet.x - player.x, jet.y - altitude, jet.z - player.z);
    const radial = clamp((this.jetDistance - dJet) / tick, -jet.speed - 22, jet.speed + 22);
    const doppler = airliner ? 1 : 343 / (343 - radial);
    this.jetDistance = dJet;
    const phaseNow = control && playing ? targetPhase(world.time, jet) : 0;
    if (control && playing && this.lastSweep > 5.71 && phaseNow < 0.413) {
      const power = 0.044 + 0.061 * near(dist(player, controlDeck), 5.742);
      this.studio.note("vibes", 83, now, 0.489, power, dir(controlDeck) * 0.724, 0, this.studio.fx);
    }
    this.lastSweep = phaseNow;
    const rolling = smooth(2.3, 0.076, jet.y) * clamp(jet.speed / 55);
    const thrust = jet.power;
    if (airliner) {
      const rush = clamp(jet.speed / 67);
      const pan = s.seat === 1 ? -0.39 : s.seat === 3 ? 0.39 : 0;
      const tilt = clamp(jet.roll * 1.73, -1, 1);
      const rumble = 1 + 0.08 * Math.sin(now * 7.64) + 0.042 * Math.sin(now * 15.12);
      apply(
        this.rumble,
        (0.12 + 0.273 * thrust + 0.212 * rolling) * rumble,
        pan * 0.45,
        inCabin ? 251 + 188 * thrust : 578 + 447 * thrust,
        true,
      );
      apply(
        this.turbine,
        (inCabin ? 0.188 : 0.361) * thrust,
        pan,
        inCabin ? 450 + 239 * thrust : 1190 + 567 * thrust,
        true,
      );
      apply(this.breeze, (inCabin ? 0.081 : 0.139) * rush, tilt * 0.28, (inCabin ? 533 : 1217) + 1022 * rush, true);
      apply(this.tires, rolling * (0.119 + Math.sin(jet.z * 0.881) * 0.018), 0.06, 358 + 668 * rolling, true);
      if (playing && this.beforeLanding > 0 && jet.remaining <= 0) {
        this.tap(298, 0.621, 0.541, now, -0.134);
        this.tap(2164, 0.133, 0.299, now + 0.04, 0.253);
        this.tap(476, 0.394, 0.247, now + 0.108, 0.171);
      }
      if (playing && this.beforeLanding > 12 && jet.remaining <= 12) {
        for (const [i, n] of [76, 71].entries())
          this.studio.note("vibes", n, now + 0.325 * i, 0.916, 0.143, 0.128, 0.077, this.studio.fx);
      }
    } else {
      const strength = ((control ? 0.52 : 1) * jet.power * near(dJet, 583)) / (1 + (dJet * dJet) / (152 * 152));
      const jetPan = dir(jet) * 0.834;
      apply(this.rumble, strength * 0.797, jetPan, 221 + 324 * jet.power + 826 * near(dJet, 138));
      apply(this.turbine, strength * 0.719, jetPan, control ? 777 : 521 + 1328 * near(dJet, 373));
    }
    this.beforeLanding = airliner ? jet.remaining : 0;
    set(this.turbine.src.playbackRate, (0.689 + 0.581 * jet.power) * doppler, now);
    set(this.rumble.src.playbackRate, doppler, now);
    let wind = 0,
      sweep = 0,
      bearing = 0;
    turbines.forEach((farm, i) => {
      const falloff = near(Math.hypot(dist(farm, player), Math.max(0, lift - 51)), 209);
      const beat = 0.5 + 0.5 * Math.cos(3 * (i * 0.718 - world.time * (0.641 + 0.022 * i)));
      const contribution = falloff * (0.267 + 0.723 * beat ** 4);
      wind += contribution;
      bearing += dir(farm) * contribution;
      sweep = Math.max(sweep, beat * falloff);
    });
    apply(this.blades, 0.197 * wind, clamp(bearing / Math.max(0.11, wind), -0.81, 0.81), 399 + 734 * sweep);
    let weight = 0,
      nearest = world.fleet[0];
    for (const vessel of world.fleet) {
      if (vessel.sails) continue;
      const separation = Math.hypot(dist(vessel, player), lift);
      const pressure = vessel.cargo ? near(separation, 241) : near(separation, 66) * 0.58;
      if (pressure > weight) {
        weight = pressure;
        nearest = vessel;
      }
    }
    const wakePan = weight > 0 ? dir(nearest) : 0;
    apply(this.propeller, 0.361 * weight, 0.84 * wakePan, 206 + 207 * weight);
    apply(this.slipstream, 0.227 * weight, 0.741 * wakePan, 765 + 1491 * weight);
    set(
      this.propeller.src.playbackRate,
      (nearest.cargo ? 0.655 : 0.914) + 0.032 * Math.sin(world.time * 2.781),
      now,
      0.341,
    );
    const gear = clamp((now - this.startMusic) * 0.736);
    const airspeed = flight
      ? rpm * (0.058 + 0.186 * windSpeed + 0.103 * recirculation + 0.04 * Math.abs(strain)) * (cockpit ? 0.51 : 1)
      : 0;
    if (s.chute > 0 && playing) {
      const flow = s.chute * clamp(speed / 6.66);
      apply(this.breeze, 0.043 + flow * (0.284 + 0.046 * Math.cos(phase * 2)), 0, 573 + 1601 * flow);
    } else if (s.sailing) {
      const q = s.regatta.player;
      const flutter = 0.814 + 0.091 * Math.sin(now * 32.19) + 0.113 * Math.cos(now * 14.737);
      const rush = clamp(speed / 12);
      apply(
        this.breeze,
        (0.077 + 0.099 * rush + 0.075 * q.gust) * flutter,
        -0.471 * Math.sin(q.apparent),
        623 + 1374 * rush + 512 * q.gust,
      );
    } else if (s.gliding) {
      const g = s.glider;
      const speed = g.speed / 32;
      const flutter = 0.156 * Math.sin(now * 15.17) + 0.066 * Math.sin(now * 46.311);
      const strain = 0.473 * Math.abs(g.bank) + 0.44 * g.thermal + 0.319 * speed;
      const level = 0.091 + speed * 0.176 + 0.073 * strain;
      apply(
        this.breeze,
        level * (1 + flutter * strain),
        -0.518 * g.bank + 0.107 * Math.sin(now * 0.91),
        576 + 1722 * speed + 438 * strain,
      );
    } else if (coaster) {
      const rush = clamp(s.trainSpeed / 16.85);
      const flutter = 0.864 + 0.089 * Math.sin(world.time * 17) + 0.047 * Math.cos(world.time * 27);
      apply(
        this.breeze,
        (0.041 + 0.208 * rush ** 1.57) * flutter,
        0.194 * Math.sin(world.time * 1.752),
        557 + 2647 * rush,
      );
    } else if (!airliner)
      apply(
        this.breeze,
        0.013 +
          airspeed +
          mountain * (0.032 + 0.016 * Math.sin(0.57 * now)) +
          (0.091 + 0.019 * Math.sin(now * 1.79)) * rush +
          (trip === "wheel" || trip === "deck" || trip === "cable" || trip === "terrace" ? 0.041 : 0),
        sideslip * 0.277,
        733 + rush * 1480 + windSpeed * 1681,
      );
    if (s.sailing) {
      const boat = s.regatta.player;
      const foam = clamp(speed / 12),
        lap = Math.sin(now * 9.231);
      apply(
        this.tires,
        foam * (0.113 + 0.054 * lap + 0.045 * boat.gust),
        0.492 * boat.swing + 0.237 * lap,
        1851 + 1338 * foam,
      );
    } else if (s.floating) {
      const { kick, speed } = s.pool;
      const sound = 0.544 + 0.437 * Math.cos(kick * 2);
      apply(this.tires, (0.026 + 0.037 * speed) * sound, 0.446 * Math.cos(kick), 1437 + 514 * sound + 221 * speed);
    } else if (s.paddling) {
      apply(
        this.tires,
        pedal * (0.061 + 0.127 * turn),
        0.491 * Math.sin(s.phase * 1.69),
        941 + 893 * turn + 522 * pedal,
      );
    } else if (!airliner)
      apply(
        this.tires,
        water ? rush * (0.16 + 0.063 * Math.cos(5 * now)) : 0.198 * rush,
        water ? 0.38 * Math.sin(now * 2.38) : -0.066,
        water ? 2452 + 1374 * rush : 388 + 421 * rush,
      );
    const sandy = ground === "sand",
      wood = ground === "wood",
      grass = ground === "grass";
    const surf = sandy && player.z > shoreline(player.x) - 6 && s.ground < -1.24;
    const soil = sandy || grass;
    const tread = ride && rush > 0 ? rumble(player.x, player.z) : 0;
    const chop = 0.713 + 0.162 * Math.sin(now * 31.273) + 0.124 * Math.cos(now * 17.791);
    const splash = venue >= 0 ? 0 : surf || (dist(player, splashCourt) < 8.404 && !s.flying) ? 1 : wet;
    apply(
      this.gravel,
      ride && !water ? rush * chop * (soil ? 0.216 : wood ? 0.076 : 0.014 + tread * 0.191) + rush * splash * 0.125 : 0,
      0.217,
      splash > 0.271 ? 3725 : sandy ? 2356 : grass ? 1495 : 827 - 463 * tread,
    );
    set(this.gravel.src.playbackRate, 0.776 + 1.176 * rush - 0.416 * tread, now);
    apply(
      this.street,
      (0.119 - 0.047 * sea - 0.067 * green) * near(lift, 140) * (1 - mountain * 0.84),
      0.12 * Math.sin(now * 0.337),
      222,
    );
    apply(this.rain, wet * (this.shelter ? 0.076 : 0.148), -0.13, this.shelter ? 2062 : 6452);
    apply(this.trees, green * near(lift, 73) * (0.062 + 0.022 * Math.sin(now * 0.73)), -0.333);
    const breakwater = near(Math.hypot(player.x + 563, player.z - 764), 64);
    const breaking = near(Math.abs(player.z - 698), 75) * smooth(-235, -305, player.x);
    const swell = 0.5 + 0.5 * Math.sin(now * 1.286);
    const foam = 0.063 + 0.107 * swell + breaking * (0.08 + 0.25 * swell ** 2) + breakwater * 0.109;
    apply(
      this.swell,
      foam * sea + lake * (0.047 + 0.042 * swell + pedal * (0.084 + 0.034 * turn)),
      0.27 * Math.cos(yaw),
      696 + 894 * swell + 463 * breaking + 361 * pedal,
    );
    const accel = clamp((v - this.lastSpeed) / (tick * 8), -1, 1);
    this.lastSpeed = v;
    this.engineLoad += (accel - this.engineLoad) * 0.243;
    const load = this.engineLoad;
    set(
      this.motor.gain,
      ride && venue < 0 ? level * (0.024 + 0.096 * rush + 0.044 * Math.max(0, load)) * gear : 0,
      now,
      0.068,
    );
    const pitch =
      (water ? 55.8 + 3.67 * v + 2.43 * Math.cos(now * 4.116) : 42.1 + 3.284 * v + 14.96 * load + 8.4 * rush) +
      Math.sin(now * 6.23) * 0.557 +
      Math.sin(now * 13) * 0.43;
    this.parts.forEach((osc, i) => set(osc.frequency, pitch * [1, 2.002, 3.013, 4.008, 7.004][i], now, 0.071));
    if (walk && speed > 0.6 && Math.floor(phase / Math.PI) !== this.lastStep) {
      this.lastStep = Math.floor(phase / Math.PI);
      if (s.chute > 0.231) this.tap(1457, 0.153 * s.chute, 0.132, now, 0.112 * Math.sin(phase * 0.5));
      else this.foot(ground, splash, this.lastStep, speed);
    }
    const onboard = trip === "transit";
    const main = { x: skyLine.x, z: rail };
    let train: typeof skyLine | typeof s.transit.current = skyLine;
    let stop = main;
    let trainDistance = Math.hypot(lift, dist(player, stop));
    for (const service of s.transit.lines) {
      const distance = Math.hypot(altitude - service.center.y, dist(player, service.center));
      if (onboard ? s.transit.current === service : distance < trainDistance) {
        train = service;
        stop = service.center;
        trainDistance = distance;
      }
    }
    const ascent = trip === "falls" ? inclinePosition(s.tripTime, s.stop).speed : 0;
    const cable = trip === "cable" || trip === "falls";
    const tr = onboard || trip === "rail" ? 1 : cable ? 0.61 : near(trainDistance, 76);
    const velocity = train.speed;
    apply(
      this.train,
      trip === "falls" ? 0.028 + 0.287 * ascent : cable ? 0.216 : tr * (0.055 + velocity * (onboard ? 0.0083 : 0.012)),
      onboard || trip === "rail" || cable ? 0 : dir(stop),
      cable ? 233 + ascent * 127 : 207 + velocity * 12,
    );
    if (cable && (trip === "cable" || ascent > 0.14) && now >= this.nextClack && this.state === "play") {
      this.tap(329, 0.146, 0.129, now, 0.17);
      if (ascent > 0.14) this.tap(227, 0.106, 0.118, now + 0.112, -0.19);
      this.nextClack = now + (ascent ? 0.426 / ascent : 0.511);
    }
    if (!cable && tr > 0.12 && train.speed > 4 && now >= this.nextClack && this.state === "play") {
      this.tap(482, (onboard ? 0.197 : 0.336) * tr, 0.184, now);
      this.tap(336, (onboard ? 0.16 : 0.273) * tr, 0.094, now + 0.086);
      this.nextClack = now + 6.21 / train.speed;
    }
    if (train.stopped !== this.previousStop) {
      if (tr > 0.64 && train.stopped >= 0 && this.state === "play") this.effect("station");
      this.previousStop = train.stopped;
    }
    const cycle = world.cycling.source;
    if (!airliner && playing && cycle.id >= 0 && now >= this.nextRing) {
      this.nextRing = now + 4.111;
      const stereo = dir(cycle) * 0.821;
      for (const [delay, volume] of [
        [0, 0.173],
        [0.134, 0.109],
      ]) {
        this.studio.note("bell", 91, now + delay, 1.227, volume, stereo, 0, this.studio.route);
        this.studio.note("bell", 98, now + delay + 0.003, 0.441, volume * 0.331, stereo, 0, this.studio.route);
      }
    }
    const ball = world.hoops.sound;
    if (playing && ball.visible && ball.strike !== -1 && ball.strike !== this.lastBounce) {
      this.lastBounce = ball.strike;
      const reach = near(Math.hypot(lift, dist(player, ball)), 46);
      const swish = ball.strike % 5 === 2;
      if (reach > 0.017) this.bounce(reach, 0.853 * dir(ball), swish);
      if (swish && dist(ball, squares.hoops) < 14) {
        const seats = { x: squares.hoops.x, z: squares.hoops.z - 16.948 };
        const crowd = near(Math.hypot(lift, dist(player, seats)), 38);
        if (crowd > 0.021) this.supporters(now, crowd, 0.641 * dir(seats));
      }
    }
    const traffic =
      airliner || lift > 39
        ? []
        : life.cars
            .filter((car) => Math.abs(car.p.x - player.x) < 42 && Math.abs(car.p.z - player.z) < 42)
            .sort((a, b) => dist(player, a.p) - dist(player, b.p))
            .slice(0, this.cars.length);
    for (const voice of this.cars) if (voice.car && !traffic.includes(voice.car)) voice.car = undefined;
    for (const car of traffic) {
      if (car.service) {
        const open = car.service.dwell > 0.62;
        const wasOpen = this.door.get(car);
        if (wasOpen !== open && playing && (wasOpen !== undefined || (car === s.bus && open))) {
          const level = near(Math.hypot(lift, dist(player, car.p)), 28);
          const pan = car === s.bus ? -0.47 : dir(car.p) * 0.914;
          this.tap(open ? 2649 : 1931, 0.243 * level + 0.0001, 0.569, now, pan);
          this.tap(584, 0.462 * level + 0.0001, 0.184, now + 0.337, pan);
          this.tap(1377, 0.134 * level + 0.0001, 0.11, now + 0.427, pan);
        }
        this.door.set(car, open);
      }
      if (this.cars.some((voice) => voice.car === car)) continue;
      const voice = this.cars.find((voice) => !voice.car);
      if (voice) {
        voice.car = car;
        voice.d = Math.hypot(lift, dist(player, car.p));
      }
    }
    for (const voice of this.cars) {
      const it = voice.car;
      if (!it) {
        apply(voice.noise, 0);
        apply(voice.engine, 0);
        continue;
      }
      const d = Math.hypot(lift, dist(player, it.p));
      const shift = 343 / (343 - clamp((voice.d - d) / tick, -38, 38));
      const strength = near(d, 37) / (1 + d * d * 0.0083);
      const pan = 0.937 * dir(it.p);
      const throttle = it.braking ? 0.65 : 1;
      const revs = (it.bus ? 0.658 : 0.803) + it.speed * (it.bus ? 0.049 : 0.069) * throttle;
      voice.d = d;
      apply(voice.noise, (0.034 + 0.026 * it.speed) * strength, pan, 224 + it.speed * (45 + 71 * wet));
      apply(voice.engine, (it.bus ? 0.298 : 0.184) * strength * throttle, pan, 474 + it.speed * 51);
      set(voice.engine.src.playbackRate, revs * shift, now, 0.075);
      set(voice.noise.src.playbackRate, shift, now);
    }
    places.forEach((p, id) => {
      if (airliner) return;
      const east = eastRecordings[id - firstEasternTape];
      const tin = id === 5 && wet > 0.008 && Math.abs(player.z - lockStops[1]) < 37;
      const source =
        id === 15
          ? { x: clamp(player.x, 22, 52), z: -753 }
          : tin
            ? { x: 7, z: lockStops[1] }
            : id === 8 && dist(merry, player) < dist(p, player)
              ? merry
              : id === 26
                ? world.ducks.location
                : east?.id === "falls"
                  ? { x: 2931, z: -872 }
                  : p;
      const distance =
        id === 26
          ? Math.min(dist(p, player), dist(player, source) + 4)
          : id === 17
            ? Math.min(dist(p, player), Math.hypot(player.x - 546, Math.max(0, Math.abs(player.z - 247) - 36)))
            : dist(id === 8 || id === 15 || tin ? source : p, player);
      if (s.sailing && east?.id === "regatta" && s.regatta.elapsed > 11) return;
      if (
        (east?.id === "circuit" && s.racing) ||
        (east?.id === "golf" && s.golfing) ||
        (east?.id === "tennis" && s.playingTennis)
      )
        return;
      const live = (id === 8 && trip === "carousel") || (!!visit && east === visit);
      if ((east?.id === "temple" && live) || (east?.id === "glide" && live && s.tripTime > 8)) return;
      if (s.inClub && (!live || (!playing && s.jazz.playing))) return;
      const reach = east
        ? east.range
        : id >= 26
          ? [91, 47, 68, 55][id - 26]
          : id === 25
            ? 64
            : id === 24
              ? 123
              : id === 20
                ? 91
                : id === 21
                  ? 58
                  : id === 22
                    ? 152
                    : id === 23
                      ? 275
                      : id === 0
                        ? 50
                        : id === 10 || id === 15 || id === 19
                          ? 62
                          : id === 12 || id === 18
                            ? 78
                            : 37;
      const cascades = east?.id === "falls";
      const gain = cascades ? near(dist(player, source), reach) : live ? 1 : near(Math.hypot(distance, lift), reach);
      if (this.listening === id || gain < 0.002) return;
      if (!this.fields.has(id) && now < this.nextField) return;
      if (!this.fields.has(id)) this.nextField = now + 0.072;
      const f = this.field(id, s.inClub && live ? s.jazz.shift : 0);
      if (!f) return;
      const close = id === this.recorded && now < this.hushUntil;
      const muffled = !live && !close && source !== merry && this.shade.has(id);
      const crossing = id === 14 && (world.time + 2) % 36 < 20;
      const day = id === 23 && world.view.light.dark.value < 0.23;
      const local = day ? 0 : gain * (0.541 - 0.153 * rush) * (muffled ? 0.432 : 1) * (crossing ? 0.137 : 1);
      const rainfall = tin ? wet * 0.934 : 0.471 + wet * 0.737;
      const level =
        id === 5
          ? local * rainfall
          : cascades
            ? 0.853 * Math.sqrt(gain)
            : live
              ? east?.id === "glide"
                ? 0.52 * (1 - smooth(3, 8, s.tripTime))
                : 0.794
              : local;
      const start = s.sailing && live ? 1 - smooth(4, 11, s.regatta.elapsed) : 1;
      apply(
        f,
        start * (close ? 0.921 : level),
        close || (live && !cascades) ? 0 : dir(source) * 0.616,
        muffled ? 867 : 11900,
        live,
      );
    });
    for (const [id, last] of this.lastHeard) {
      if (id !== this.listening && now - last > 0.135) this.quiet(id);
    }
  }
  suspend() {
    if (this.ctx.state === "running") void this.ctx.suspend();
  }
  resume() {
    if (this.ctx.state === "suspended") void this.ctx.resume();
  }
  dispose() {
    this.worker?.terminate();
    this.worker = undefined;
    this.jobs.length = 0;
    this.recordings.clear();
    for (const loop of this.loops) loop.src.stop();
    for (const part of this.parts) part.stop();
    void this.ctx.close();
  }
}
