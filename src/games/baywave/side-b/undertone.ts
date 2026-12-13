import { clamp, dice, dist } from "../map";
import { impulse } from "../studio";
import { type Settings } from "../simulation";
import { type Reel } from "./memory";
import { fade, type Emitter, type Listener, type Stage, type Sfx } from "./stage";
import { speed, foley, texture } from "./timbre";

const { sin, cos, min, max } = Math;
const tune: Record<Reel, [number, number, number[], Emitter["voice"]]> = {
  lowtide: [41, 1.683, [12, 16, 19, 14, 12, 7, 4, 9, 7, 0, 7, 11, 12, 7, 2, -5, 0], "swell"],
  darkroom: [43, 1.721, [7, 2, 0, -5, 12, 7, 11, 12, 0, 7, 2, 7, 14, 12, -5], "reed"],
  market: [46, 1.118, [0, 7, 12, 15, 17, 7, 10, 12, 5, 7, 14, 19, 17, 10, 5, -2], "hum"],
  post: [45, 1.78, [7, 0, 4, 12, 11, 7, 14, 4, 7, 3, 0], "hum"],
  estate: [42, 1.37, [0, 2, 7, 9, 12, 14, 7, 8, 3, 2, -5], "swell"],
  kettle: [54, 1.946, [12, 7, 0, 12, 11, 9, 4, 0, -1, 11, 7], "reed"],
  tide: [38, 2.621, [7, 0, 2, 12, 14, 10, -2, 7, 0], "swell"],
  sounder: [38, 2.185, [0, 7, 12, 19, 14, 12, 7, 10, 2, -5, 0], "breath"],
  shop: [48, 0.956, [0, 4, 7, 12, 11, 12, 2, 4, 7, 14, 13, 0, 6], "motor"],
  globe: [55, 1.273, [0, 4, 7, 9, 7, 12, 14, 12, 9, 7, 4, 2, -5, -1], "bell"],
  solstice: [48, 1.871, [12, 7, 4, 0, 2, 7, 14, 4, -1, 2, 0], "hiss"],
  press: [41, 0.812, [0, -2, 7, 0, 1, 8, 2, 3, 14, 11, 7, 5, -5], "pulse"],
  flight: [53, 1.63, [0, 12, 19, 14, 12, 9, 7, 5, 9, 12, 14, 7], "swell"],
  sender: [45, 2.27, [0], "reed"],
  corridor: [39, 3.169, [0, 1, 0, 1, 0, 6, -1, 0, 1, 6, -1], "motor"],
  pendulum: [50, 1.94, [4, 11, 7, 14, 4, 11, 7, 19, 17, 14, 12, 11, 9, 7, 4, 0, -1], "swell"],
  line: [47, 2.042, [0, 7, 8, -5, 0, -1, 3, 8], "hum"],
  shore: [43, 1.927, [0, 12, 7, 2, 3, 8, 3, 2, 7, -5], "swell"],
  platform: [45, 1.438, [0, 7, 11, 12, -2, 7, 10, 0], "motor"],
  coach: [45, 1.703, [5, 7, 3, -5, 12, 7, 0, -1], "hiss"],
  orchard: [49, 2.031, [0, 4, 7, 14, 11, 16, 4, 0, -5], "breath"],
  laundry: [50, 1.016, [0, 3, 8, 7, 2, 5, 3, -4, -5, 0, 3], "hum"],
  apartment: [43, 2.533, [7, 9, 2, 3, 10, 7, 0, -5], "breath"],
  signal: [43, 0.822, [0, 19, 0, 12, 7, 18, 3, 2, 0, -2, 7, 4, 7], "pulse"],
  crossing: [40, 1.176, [0, 12, 1, 13, 0, 7, -5], "pulse"],
  atrium: [50, 1.294, [0, 3, 8, 10, 7, 12, 14, 15, 10, 3], "hiss"],
  pool: [44, 2.473, [0, 12, 5, 7, 0, -5, -1, 2], "swell"],
  shoal: [38, 2.129, [0, 12, 19, 16, 14, 12, 7, 16, 11, 4, 7], "swell"],
  theatre: [48, 1.726, [0, 3, 7, 12, 14, 10, 8, 6, 2, -1], "reed"],
  garden: [52, 1.719, [0, 7, 14, 8, 5, 10, 14, 3, 0], "bell"],
  relay: [41, 1.831, [0, 5, 2, 7, 1, 6, 3, 8], "breath"],
  archive: [47, 2.231, [7, 0, 3, 15, 12, 8, 7, -1, -5], "hiss"],
  morning: [46, 1.536, [0, 4, 7, 14, 9, 7, 4, 2, 0, 7, 12, 16], "reed"],
};
type Line = {
  src: AudioBufferSourceNode;
  gain: GainNode;
  pan: StereoPannerNode;
  filter: BiquadFilterNode;
  key: number;
  level: number;
};
type Clip = { src: AudioBufferSourceNode; tail: number };
const set = (a: AudioParam, target: number, t: number, lag = 0.058) => a.setTargetAtTime(target, t, lag);
export class Undertone {
  private master: GainNode;
  private chamber: ConvolverNode;
  private chamberGain: GainNode;
  private delay: DelayNode;
  private feedback: GainNode;
  private out: DynamicsCompressorNode;
  private bus: GainNode;
  private music: GainNode;
  private effects: GainNode;
  private clips = new Set<Clip>();
  private samples = new Map<string, AudioBuffer>();
  private lines: Line[] = [];
  private local = new Map<Emitter, Line>();
  private stage?: Stage;
  private reversed?: { id: number; src: AudioBufferSourceNode; gain: GainNode; pan: StereoPannerNode };
  private next = 0;
  private last = -10;
  private beat = 0;
  private p?: Listener;
  private rng = dice(388014);
  private off = false;
  constructor(
    private c: AudioContext,
    private settings: Settings,
    private recording: (id: number) => AudioBuffer | undefined,
  ) {
    this.master = c.createGain();
    this.out = c.createDynamicsCompressor();
    this.out.attack.value = 0.007;
    this.out.release.value = 0.234;
    this.out.threshold.value = -17;
    this.out.ratio.value = 3.84;
    this.out.knee.value = 11;
    this.bus = c.createGain();
    const eq = c.createBiquadFilter();
    eq.type = "highpass";
    eq.frequency.value = 34;
    eq.Q.value = 0.481;
    this.bus.connect(eq).connect(this.out).connect(this.master).connect(c.destination);
    this.music = c.createGain();
    this.music.connect(this.bus);
    this.effects = c.createGain();
    this.effects.connect(this.bus);
    this.chamber = impulse(c, 4.371);
    this.chamberGain = c.createGain();
    this.chamberGain.gain.value = 0.551;
    this.music.connect(this.chamber);
    this.effects.connect(this.chamber);
    this.chamber.connect(this.chamberGain).connect(this.bus);
    this.delay = c.createDelay(1.6);
    this.delay.delayTime.value = 0.512;
    this.feedback = c.createGain();
    this.feedback.gain.value = 0.247;
    const filter = c.createBiquadFilter();
    filter.frequency.value = 2304;
    const echo = c.createGain();
    echo.gain.value = 0.289;
    const skew = c.createStereoPanner();
    skew.pan.value = -0.669;
    this.music.connect(this.delay).connect(filter).connect(this.feedback).connect(this.delay);
    filter.connect(echo).connect(skew).connect(this.bus);
    this.master.gain.value = 0.001;
    this.refresh();
  }
  refresh() {
    const t = this.c.currentTime,
      s = this.settings;
    set(this.music.gain, s.music * 0.012, t, 0.146);
    set(this.effects.gain, s.effects * 0.01, t, 0.046);
    set(this.master.gain, s.muted ? 0 : this.off ? 0.069 : 0.861, t, 0.064);
  }
  private get(id: string, build: () => AudioBuffer) {
    let clip = this.samples.get(id);
    if (!clip) {
      clip = build();
      this.samples.set(id, clip);
    }
    return clip;
  }
  private ambient(voice: Emitter["voice"]) {
    return this.get("pad:" + voice, () => texture(this.c, voice));
  }
  private pad(voice: Emitter["voice"], key: number, level: number, pan: number, local = false): Line {
    const c = this.c,
      src = c.createBufferSource(),
      gain = c.createGain(),
      stereo = c.createStereoPanner(),
      filter = c.createBiquadFilter();
    src.buffer = this.ambient(voice);
    src.loop = true;
    src.playbackRate.value = speed(key);
    gain.gain.value = 0;
    filter.frequency.value = local ? 1704 : 2305;
    filter.Q.value = 0.53;
    stereo.pan.value = pan;
    src
      .connect(filter)
      .connect(gain)
      .connect(stereo)
      .connect(local || voice === "swell" || voice === "hiss" ? this.effects : this.music);
    src.start(0, this.rng() * 5.982);
    return { src, gain, pan: stereo, filter, key, level };
  }
  private fadeOut(l: Line, now: number) {
    set(l.gain.gain, 0, now, 0.21);
    l.src.onended = () => {
      l.src.disconnect();
      l.filter.disconnect();
      l.gain.disconnect();
      l.pan.disconnect();
    };
    l.src.stop(now + 1.46);
  }
  private stopLines() {
    this.stopTape();
    const t = this.c.currentTime;
    for (const l of this.lines) this.fadeOut(l, t);
    for (const l of this.local.values()) this.fadeOut(l, t);
    this.lines.length = 0;
    this.local.clear();
  }
  use(stage: Stage) {
    this.stopLines();
    this.stage = stage;
    const [root, tempo, , bed] = tune[stage.reel];
    this.lines.push(
      this.pad("hum", root - 3, 0.223, -0.051),
      this.pad("reed", root + 7, 0.126, -0.621),
      this.pad(bed, bed === "hiss" || bed === "swell" ? 54 : root + 2, 0.361, 0.433),
      this.pad("breath", root + 14, 0.117, 0.668),
    );
    for (const m of stage.emitters) this.ambient(m.voice);
    const t = this.c.currentTime;
    this.next = t + tempo * 0.721;
    this.beat = 0;
    this.last = -10;
    set(this.chamberGain.gain, stage.reel === "pool" || stage.reel === "platform" ? 0.874 : 0.531, t, 0.866);
    set(this.delay.delayTime, tempo * 0.368, t, 1.27);
  }
  sound(which: Sfx, x?: number, z?: number, ratio = 1, volume = 1) {
    if (this.off) return;
    const ear = this.p?.p;
    let pan = (this.rng() - 0.5) * 0.251;
    if (ear && x !== undefined && z !== undefined) {
      const dx = x - ear.x,
        dz = z - ear.z,
        r = Math.hypot(dx, dz);
      pan = (cos(ear.yaw) * dx + sin(ear.yaw) * dz) / (r + 0.654);
      volume /= 1 + 0.059 * r;
    }
    this.play(which, ratio, volume * 0.581, pan, this.effects);
  }
  chime(rate: number) {
    if (!this.settings.muted) this.play("box", rate, 1.77, 0, this.effects, 0, true);
  }
  private play(kind: Sfx, rate: number, level: number, side: number, bus: AudioNode, delay = 0, preview = false) {
    if ((this.off && !preview) || this.clips.size > 61) return;
    const c = this.c,
      src = c.createBufferSource(),
      gain = c.createGain(),
      pan = c.createStereoPanner();
    src.buffer = this.get(kind, () => foley(c, kind));
    src.playbackRate.value = clamp(rate, 0.155, 4.821);
    pan.pan.value = clamp(side, -0.964, 0.964);
    gain.gain.value = level;
    src.connect(gain).connect(pan).connect(bus);
    const start = c.currentTime + delay;
    const clip = { src, tail: start + src.buffer.duration / src.playbackRate.value };
    src.onended = () => {
      this.clips.delete(clip);
      src.disconnect();
      pan.disconnect();
    };
    this.clips.add(clip);
    src.start(start);
  }
  private stopTape() {
    const deck = this.reversed;
    if (!deck) return;
    this.reversed = undefined;
    const at = this.c.currentTime;
    set(deck.gain.gain, 0, at, 0.058);
    deck.src.stop(at + 0.389);
    deck.src.onended = () => {
      deck.src.disconnect();
      deck.pan.disconnect();
    };
  }
  private playTape(a: Listener, s: Stage) {
    const track = s.playing;
    if (this.reversed?.id !== track?.id) this.stopTape();
    if (!track) return;
    const c = this.c,
      t = c.currentTime;
    if (!this.reversed) {
      const source = this.recording(track.id);
      if (!source) return;
      const n = source.length;
      const tape = c.createBuffer(source.numberOfChannels, n, source.sampleRate);
      for (let i = 0; i < source.numberOfChannels; i++) {
        const channel = tape.getChannelData(i);
        channel.set(source.getChannelData(i));
        channel.reverse();
      }
      const src = c.createBufferSource(),
        gain = c.createGain(),
        pan = c.createStereoPanner();
      src.buffer = tape;
      src.loop = true;
      src.playbackRate.value = 0.82;
      gain.gain.value = 0;
      src.connect(gain).connect(pan).connect(this.effects);
      src.start();
      this.reversed = { id: track.id, src, gain, pan };
    }
    const p = a.p,
      d = dist(track, p);
    const side = (track.x - p.x) * cos(p.yaw) + (track.z - p.z) * sin(p.yaw);
    const weight = 1 - fade(4.61, 39, d);
    set(this.reversed.gain.gain, (0.981 + 0.196 * a.focus) * weight, t, 0.117);
    set(this.reversed.pan.pan, side / (d + 0.611), t, 0.074);
    set(this.reversed.src.playbackRate, 0.858 - 0.354 * a.focus + 0.018 * sin(t * 3.56), t, 0.096);
  }
  private score(a: Listener, stage: Stage) {
    const t = this.c.currentTime;
    const [root, tempo, notes] = tune[stage.reel];
    if (t < this.next - 0.074) return;
    const i = this.beat;
    const j = i % notes.length;
    const key = root + notes[j];
    const played = i % 4 === 3 && stage.reel !== "morning" ? "lift" : j % 4 === 0 ? "sing" : "tone";
    const pan = sin(i * 2.4275) * 0.772;
    const delay = max(0, this.next - t);
    const level = stage.reel === "signal" ? 0.249 : 0.304;
    const intensity = level * (i % 4 === 0 ? 1.28 : 0.81);
    this.play(played, speed(key), intensity, pan, this.music, delay);
    if (i % 4 === 0 || a.focus > 0.28)
      this.play("tone", speed(key + 7.042), level * 0.46, -pan, this.music, delay + tempo * 0.252);
    if (j === 0 || (a.focus > 0.81 && i % 3 === 1))
      this.play("glass", speed(key + 2), level * 0.269, -0.273 * pan, this.music, delay + 0.06);
    if (j % 5 === 3) this.play("sing", speed(root - 5.013), level * 0.886, 0.312, this.music);
    if (stage.reel === "signal" || i % 8 === 6)
      this.play("plop", speed(key - 5), 0.219, -pan, this.music, tempo * 0.441);
    this.next = max(t - 0.026, this.next) + tempo * (1 - a.focus * 0.087);
    this.beat++;
  }
  private mix(l: Line, gain: number, cutoff: number, key: number, now: number) {
    set(l.gain.gain, clamp(gain, 0, 0.804), now, 0.114);
    set(l.filter.frequency, cutoff, now, 0.118);
    set(l.src.playbackRate, speed(key), now, 0.124);
  }
  tick(a: Listener) {
    this.p = a;
    const now = this.c.currentTime;
    const s = this.stage;
    if (!s || this.off || now - this.last < 0.043) return;
    this.last = now;
    if (s.playing || this.reversed) this.playTape(a, s);
    if (s.reel !== "sender") this.score(a, s);
    const ear = a.p,
      head = ear.yaw,
      focus = a.focus;
    for (let i = 0; i < this.lines.length; i++) {
      const l = this.lines[i];
      const t = a.t * 0.237 + i * 1.3;
      const gain = l.level * (0.68 + 0.311 * sin(t)) * (1 - focus * (i === 3 ? -0.971 : 0.614));
      const cutoff = 680 + 1231 * (0.51 + 0.475 * cos(t)) + (i === 3 ? focus * 1881 : 0);
      const key = i ? l.key + 0.131 * sin(t * 0.73) + focus * (i % 2 ? -0.389 : 0.354) : l.key;
      this.mix(l, gain, cutoff, key, now);
    }
    const u = sin(head),
      v = cos(head);
    for (const m of s.emitters) {
      const d = dist(ear, m);
      let l = this.local.get(m);
      if (!l) {
        if (d > m.radius + 2) continue;
        l = this.pad(m.voice, m.key, 0.443, 0, true);
        this.local.set(m, l);
      } else if (d > m.radius + 8) {
        this.local.delete(m);
        this.fadeOut(l, now);
        continue;
      }
      const dx = m.x - ear.x,
        dz = m.z - ear.z;
      const side = (dx * v + dz * u) / (d + 0.081);
      const ahead = (dx * u - dz * v) / (d + 0.11);
      const near = 1 - fade(0, m.radius, d);
      const surface = min(1, 0.519 + 0.526 * ahead);
      set(l.pan.pan, 0.947 * side, now, 0.084);
      const gain = l.level * m.gain * near * (0.327 + 0.648 * near + 0.472 * focus) * (0.717 + 0.28 * surface);
      const cutoff = 533 + near * (850 + 5705 * surface) + focus * 2835;
      this.mix(l, gain, cutoff, m.key, now);
    }
  }
  pause(stop: boolean) {
    if (this.off === stop) return;
    this.off = stop;
    this.refresh();
  }
  dispose() {
    this.off = true;
    const now = this.c.currentTime;
    this.stopLines();
    this.master.gain.cancelScheduledValues(now);
    set(this.master.gain, 0, now, 0.024);
    this.feedback.gain.setTargetAtTime(0, now, 0.014);
    for (const v of this.clips) if (v.tail > now + 0.182) v.src.stop(now + 0.182);
    this.clips.clear();
    this.samples.clear();
    setTimeout(() => {
      for (const q of [
        this.music,
        this.effects,
        this.master,
        this.delay,
        this.feedback,
        this.chamber,
        this.chamberGain,
        this.out,
        this.bus,
      ])
        q.disconnect();
    }, 268);
  }
}
