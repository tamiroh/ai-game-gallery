import { random } from "./environment";

const verse = [
  [35, 54, 57, 62, 64, 69],
  [31, 50, 57, 59, 62, 66],
  [38, 54, 57, 61, 64, 69],
  [33, 52, 57, 59, 61, 64],
  [35, 54, 57, 62, 66, 69],
  [31, 55, 59, 62, 66, 69],
  [38, 54, 57, 62, 64, 69],
  [33, 52, 57, 59, 64, 69],
];
const bridge = [
  [31, 55, 59, 62, 66, 69],
  [33, 52, 57, 61, 64, 71],
  [35, 54, 57, 62, 66, 69],
  [30, 54, 57, 61, 64, 69],
  [31, 50, 55, 59, 62, 66],
  [28, 52, 55, 59, 62, 66],
  [33, 52, 57, 59, 62, 64],
  [33, 52, 57, 61, 64, 69],
];
const theme = [
  [78, 0, 81, 0, 0, 78, 76, 0],
  [74, 0, 71, 0, 69, 0, 0, 0],
  [69, 0, 74, 0, 0, 76, 78, 0],
  [76, 0, 0, 0, 0, 0, 73, 74],
  [78, 0, 81, 0, 0, 83, 81, 0],
  [78, 0, 76, 74, 71, 0, 0, 74],
  [69, 0, 0, 0, 74, 0, 78, 0],
  [76, 0, 0, 0, 0, 73, 74, 76],
];
const answer = [
  [83, 0, 0, 81, 78, 0, 74, 0],
  [76, 0, 73, 0, 69, 0, 0, 76],
  [78, 0, 0, 74, 71, 0, 74, 76],
  [73, 0, 69, 0, 0, 0, 0, 0],
  [71, 0, 74, 0, 78, 0, 81, 0],
  [83, 0, 81, 0, 78, 0, 76, 74],
  [76, 0, 0, 74, 76, 0, 81, 0],
  [0, 0, 0, 0, 0, 0, 0, 0],
];
const chord = (bar: number) =>
  bar >= 48 ? [38, 50, 54, 57, 62, 69] : bar >= 24 && bar < 40 ? bridge[bar % 8] : verse[bar % 8];
const pitch = (m: number) => 440 * Math.pow(2, (m - 69) / 12);
const rng = random(44);

export class Soundtrack {
  private ctx = new AudioContext();
  private bus = this.ctx.createGain();
  private output = this.ctx.createGain();
  private send = this.ctx.createGain();
  private echo = this.ctx.createGain();
  private air = this.ctx.createGain();
  private motor = this.ctx.createGain();
  private wind = this.ctx.createBiquadFilter();
  private buffers = new Map<string, AudioBuffer>();
  private origin = 0;
  private step = 0;
  private sources = new Set<AudioScheduledSourceNode>();
  constructor() {
    const c = this.ctx;
    const limiter = c.createDynamicsCompressor();
    limiter.threshold.value = -12;
    limiter.knee.value = 9;
    limiter.ratio.value = 5;
    limiter.attack.value = 0.006;
    limiter.release.value = 0.19;
    this.bus.connect(limiter).connect(this.output).connect(c.destination);
    const convolver = c.createConvolver();
    const ir = c.createBuffer(2, c.sampleRate * 2.5, c.sampleRate);
    for (let j = 0; j < 2; j++) {
      const data = ir.getChannelData(j);
      let smooth = 0;
      for (let k = 0; k < data.length; k++) {
        smooth = 0.63 * smooth + 0.37 * (rng() * 2 - 1);
        data[k] = smooth * (1 - k / data.length) ** 3 * Math.min(1, k / 1000);
      }
    }
    convolver.buffer = ir;
    this.send.gain.value = 0.25;
    this.send.connect(convolver).connect(this.bus);
    const delay = c.createDelay(),
      low = c.createBiquadFilter(),
      feedback = c.createGain();
    delay.delayTime.value = 0.375;
    feedback.gain.value = 0.31;
    low.frequency.value = 3100;
    this.echo.gain.value = 0.236;
    this.echo.connect(delay).connect(low).connect(feedback).connect(delay);
    low.connect(this.bus);
    low.connect(this.send);
    this.drums();
    const source = c.createBufferSource();
    source.buffer = this.buffers.get("wind")!;
    source.loop = true;
    this.air.gain.value = 0;
    source.connect(this.wind).connect(this.air).connect(this.bus);
    source.start();
    this.motor.gain.value = 0;
    this.motor.connect(this.bus);
    for (const f of [54, 108.7, 163]) {
      const osc = c.createOscillator();
      osc.frequency.value = f;
      osc.connect(this.motor);
      osc.start();
    }
  }
  private drums() {
    const c = this.ctx;
    for (const [name, length] of Object.entries({ wind: 3, kick: 0.49, hat: 0.24, clap: 0.35, crash: 2.4 })) {
      const buffer = c.createBuffer(1, Math.floor(c.sampleRate * length), c.sampleRate);
      const data = buffer.getChannelData(0);
      let last = 0,
        a = 0,
        b = 0;
      for (let i = 0; i < data.length; i++) {
        const t = i / c.sampleRate;
        const white = rng() * 2 - 1;
        const high = (white - last) * 0.6;
        last = white;
        a += 0.56 * (white - a);
        b += 0.18 * (a - b);
        if (name === "kick")
          data[i] =
            Math.tanh(1.9 * Math.sin(2 * Math.PI * (49 * t + 2.45 * (1 - Math.exp(-62 * t)))) * Math.exp(-8 * t)) +
            high * 0.3 * Math.exp(-t * 329);
        if (name === "hat") data[i] = high * Math.exp(-23 * t);
        if (name === "clap")
          data[i] =
            (a - b) * (0.53 * Math.exp(-t * 12) + 0.77 * Math.exp(-(t < 0.038 ? t % 0.012 : t) * 160)) +
            0.17 * Math.sin(t * 1240) * Math.exp(-30 * t);
        if (name === "wind") data[i] = white;
        if (name === "crash") data[i] = (high * 0.5 + (a - b) * 0.6) * Math.exp(-t * 2.1);
      }
      this.buffers.set(name, buffer);
    }
  }
  private play(source: AudioScheduledSourceNode, when: number, duration: number) {
    this.sources.add(source);
    source.onended = () => this.sources.delete(source);
    source.start(when);
    source.stop(when + duration);
  }
  private drum(name: string, when: number, level: number, pan = 0, rate = 1) {
    const c = this.ctx,
      s = c.createBufferSource(),
      amp = c.createGain(),
      pos = c.createStereoPanner();
    s.buffer = this.buffers.get(name)!;
    s.playbackRate.value = rate;
    amp.gain.value = level;
    pos.pan.value = pan;
    s.connect(amp).connect(pos).connect(this.bus);
    if (name === "clap" || name === "crash") pos.connect(this.send);
    this.play(s, when, s.buffer.duration / rate);
  }
  private note(
    kind: "keys" | "lead" | "pad" | "bass" | "bell",
    m: number,
    t: number,
    vol: number,
    len: number,
    pan = 0,
  ) {
    const c = this.ctx;
    const amp = c.createGain(),
      pos = c.createStereoPanner(),
      filter = c.createBiquadFilter();
    const bass = kind === "bass",
      pad = kind === "pad",
      lead = kind === "lead",
      bell = kind === "bell";
    const attack = pad ? 0.23 : lead ? 0.028 : 0.006;
    const release = pad ? 0.65 : bass ? 0.067 : lead ? 0.19 : 0.34;
    amp.gain.setValueAtTime(0, t);
    amp.gain.linearRampToValueAtTime(vol, t + attack);
    if (pad) {
      for (let i = 1; i <= 3; i++) {
        amp.gain.linearRampToValueAtTime(vol * 0.6, t + i * 0.5);
        amp.gain.linearRampToValueAtTime(vol, t + i * 0.5 + 0.18);
      }
    }
    amp.gain.exponentialRampToValueAtTime(vol * (pad ? 0.66 : bass ? 0.62 : lead ? 0.44 : 0.023), t + len);
    amp.gain.exponentialRampToValueAtTime(0.00001, t + len + release);
    pos.pan.value = pan;
    filter.frequency.setValueAtTime(bass ? 470 : pad ? 1300 : lead ? 3500 : 6400, t);
    filter.frequency.exponentialRampToValueAtTime(bass ? 124 : pad ? 760 : lead ? 1150 : 2100, t + len);
    filter.Q.value = 0.5;
    filter.connect(amp).connect(pos).connect(this.bus);
    if (!bass) pos.connect(this.send);
    if (lead || bell || kind === "keys") pos.connect(this.echo);
    const voices = pad || lead ? [-6, 6] : [0];
    for (const d of voices) {
      const osc = c.createOscillator();
      osc.type = pad || bass ? "sawtooth" : lead && d < 0 ? "triangle" : "sine";
      osc.frequency.value = pitch(m);
      osc.detune.value = d;
      if (lead) osc.detune.setTargetAtTime(d * 1.83, t + 0.11, 0.14);
      if (kind === "keys" || bell) {
        const mod = c.createOscillator(),
          depth = c.createGain();
        mod.frequency.value = pitch(m) * (bell ? 3.009 : 2.001);
        depth.gain.setValueAtTime(pitch(m) * (bell ? 1.4 : 0.84), t);
        depth.gain.exponentialRampToValueAtTime(0.1, t + 0.27);
        mod.connect(depth).connect(osc.frequency);
        this.play(mod, t, 0.29);
      }
      osc.connect(filter);
      this.play(osc, t, len + release);
    }
  }
  private sequence(step: number, t: number) {
    const bar = Math.floor(step / 16),
      i = step % 16;
    const notes = chord(bar);
    const breakDown = bar < 4 || (bar >= 32 && bar < 36) || bar === 39;
    const big = (bar >= 16 && bar < 32) || bar >= 40;
    if (i === 0) {
      notes.slice(1).forEach((m, k) => {
        this.note("pad", m, t, 0.029, 1.97, (k - 2) * 0.37);
        if (breakDown || bar >= 48) this.note("keys", m, t + k * 0.019, 0.064, 1.95, (k - 2) * 0.25);
      });
      if (bar % 8 === 0 || bar === 36) this.drum("crash", t, 0.175);
    }
    if (bar === 48) {
      this.note("bass", notes[0], t, 0.19, 1.46);
      this.note("bell", 86, t, 0.13, 1.9);
      return;
    }
    if (!breakDown) {
      if (i % 4 === 0 && (bar >= 8 || i % 8 === 0)) this.drum("kick", t, 0.44);
      if (i % 8 === 4) this.drum("clap", t, 0.4, -0.06);
      if (i % 4 === 2) this.drum("hat", t, 0.145, 0.24, 1 + rng() * 0.25);
      if (i % 2 === 1 && big) this.drum("hat", t + 0.013, 0.068, -0.47, 2.4);
      if (i === 0 || i === 6 || i === 10 || i === 14)
        this.note("bass", notes[0] + (i === 14 ? 12 : 0), t, 0.234, i === 0 ? 0.5 : 0.184);
    } else if (!i) this.note("bass", notes[0], t, 0.136, 1.35);
    if (bar === 39 && i >= 8) this.drum("clap", t, 0.035 * (i - 7), 0, 1 + (i - 8) * 0.045);
    if (i % 2 === 0 || (big && i === 11)) {
      const idx = [1, 3, 4, 2, 5, 4, 2, 3][i >> 1];
      this.note(
        "keys",
        notes[idx] + (bar >= 32 ? 12 : 0),
        t,
        0.067 + rng() * 0.027,
        0.53,
        Math.sin(step * 0.45) * 0.62,
      );
    }
    if (i % 2 === 0 && bar >= 4 && !(bar >= 32 && bar < 36)) {
      const row = (bar >= 24 && bar < 40 ? answer : theme)[bar % 8];
      const m = row[i / 2];
      if (m) {
        const next = row.slice(i / 2 + 1).findIndex((v) => v > 0);
        const len = (next < 0 ? 8 - i / 2 : next + 1) * 0.25 - 0.04;
        this.note("lead", m, t, 0.071, len);
        if (big) this.note("keys", m - 12, t, 0.102, len + 0.23, -0.27);
      }
    }
  }
  start(muted: boolean) {
    this.stop();
    this.origin = this.ctx.currentTime + 0.07;
    this.step = 0;
    this.mute(muted);
    void this.ctx.resume();
    this.tick(0, 0);
  }
  get time() {
    return this.ctx.currentTime - this.origin;
  }
  tick(steer: number, roll: number) {
    const t = this.ctx.currentTime;
    while (this.step <= 48 * 16 && this.origin + this.step * 0.125 < t + 0.25) {
      const when = this.origin + this.step * 0.125;
      if (when > t - 0.08) this.sequence(this.step, Math.max(t, when));
      this.step++;
    }
    this.wind.frequency.setTargetAtTime(570 + steer * 650 + roll * 1760, t, 0.085);
    this.air.gain.setTargetAtTime(0.084 + steer * 0.082 + roll * 0.23, t, 0.07);
    this.motor.gain.setTargetAtTime(0.018 + steer * 0.012, t, 0.14);
  }
  hit(at: number, count: number, trick: boolean) {
    const notes = chord(Math.floor(at / 2));
    const t = this.ctx.currentTime;
    this.note("bell", notes[(count % 4) + 2] + 12, t, 0.128, 0.85);
    if (trick) {
      this.note("bell", notes[4] + 12, t + 0.0625, 0.084, 0.8, -0.38);
      this.note("bell", notes[5] + 12, t + 0.125, 0.086, 0.86, 0.38);
    }
  }
  pause() {
    void this.ctx.suspend();
  }
  resume() {
    void this.ctx.resume();
  }
  mute(state: boolean) {
    this.output.gain.setTargetAtTime(state ? 0 : 0.82, this.ctx.currentTime, 0.018);
  }
  stop() {
    for (const node of this.sources) node.stop();
    this.sources.clear();
    this.air.gain.setTargetAtTime(0, this.ctx.currentTime, 0.24);
    this.motor.gain.setTargetAtTime(0, this.ctx.currentTime, 0.24);
  }
  dispose() {
    void this.ctx.close();
  }
}
