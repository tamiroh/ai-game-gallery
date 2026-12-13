import { clamp, dice, TAU } from "./map";

export type Timbre =
  "ep" | "bass" | "pluck" | "lead" | "mist" | "vibes" | "wave" | "bell" | "carillon" | "swell" | "glass";
export type Drum = "kick" | "snare" | "clap" | "rim" | "hat" | "open" | "shake" | "crash" | "tom";
export const hz = (n: number) => 440 * 2 ** ((n - 69) / 12);
const sampleRate = 32000;
const sine = Math.sin;
const exp = Math.exp;
export function sample(
  c: BaseAudioContext,
  duration: number,
  write: (t: number, i: number) => number,
  rate = sampleRate,
) {
  const buffer = c.createBuffer(1, Math.ceil(duration * rate), rate);
  const a = buffer.getChannelData(0);
  for (let i = 0; i < a.length; i++) {
    const t = i / rate;
    a[i] = write(t, i) * Math.min(1, t * 1500, (duration - t) * 80);
  }
  return buffer;
}
export function impulse(ctx: BaseAudioContext, duration: number) {
  const r = dice(319);
  const response = ctx.createBuffer(2, duration * ctx.sampleRate, ctx.sampleRate);
  for (let i = 0; i < 2; i++) {
    const b = response.getChannelData(i);
    let s = 0;
    for (let j = 0; j < b.length; j++) {
      const t = j / ctx.sampleRate;
      s = s * 0.739 + (r() - 0.5) * 0.522;
      b[j] = s * exp((-t * 5.93) / duration) * clamp((t - 0.011) * 91);
    }
    for (const t of [0.019, 0.027, 0.041, 0.063, 0.076, 0.128])
      b[Math.floor((t + r() * 0.006) * ctx.sampleRate)] += 0.73 * exp(-9.1 * t);
  }
  const room = ctx.createConvolver();
  room.buffer = response;
  return room;
}
export function drum(c: BaseAudioContext, name: Drum) {
  const r = dice(name.charCodeAt(1) * 893);
  let white = 0,
    lo = 0,
    mid = 0,
    pink = 0;
  const dur = name === "crash" ? 2.9 : name === "hat" ? 0.14 : name === "open" ? 0.641 : 0.73;
  return sample(c, dur, (t) => {
    const noise = r() * 2 - 1;
    white = noise - white * 0.164;
    lo = lo * 0.856 + noise * 0.144;
    mid = mid * 0.432 + noise * 0.568;
    pink = pink * 0.961 + noise * 0.039;
    const top = white - mid;
    if (name === "kick") {
      const hit = TAU * (47.49 * t + 0.886 * (1 - exp(-t * 64)) + 0.265 * (1 - exp(-t * 422)));
      return Math.tanh(1.571 * sine(hit) * exp(-t * 10.21) + 0.54 * top * exp(-t * 384)) * 0.901;
    }
    if (name === "snare") {
      const skin = sine(TAU * (191 * t + 0.28 * (1 - exp(-t * 94)))) + 0.36 * sine(317 * t * TAU);
      return Math.tanh(
        0.75 * skin * exp(-t * 22) + 1.19 * (mid - lo + top * 0.367) * exp(-t * 15) + lo * 0.36 * exp(-8 * t),
      );
    }
    if (name === "clap") {
      const burst = t < 0.043 ? exp(-(t % 0.0121) * 331) : 0.38 * exp(-(t - 0.043) * 13);
      return (mid - lo) * 1.621 * burst;
    }
    if (name === "rim")
      return (
        (sine(TAU * t * 659) * 0.5 + sine(TAU * t * 1391) * 0.28 + top * 0.49) * exp(-t * 97) +
        mid * 0.32 * exp(-32 * t)
      );
    if (name === "tom")
      return sine(TAU * (126 * t + 0.63 * (1 - exp(-80 * t)))) * 0.85 * exp(-t * 9.23) + mid * exp(-t * 68) * 0.66;
    if (name === "shake") return (0.72 * top + 0.491 * mid) * clamp(t * 72) * exp(-t * 34);
    const bell =
      sine(TAU * 4211 * t + 0.837 * sine(TAU * 3999 * t)) + sine(TAU * 6259 * t + 0.686 * sine(TAU * 6023 * t));
    const s = top * 0.976 + 0.198 * mid + 0.114 * bell;
    if (name === "crash") return s * (0.687 * exp(-t * 4.4) + 0.128 * exp(-t * 1.249)) + pink * 0.48 * exp(-t * 1.23);
    return s * (0.822 * exp(-t * (name === "hat" ? 55 : 10.6)) + 0.41 * exp(-t * 184));
  });
}
export function bronze(t: number, p: number) {
  const hum = 0.271 * sine(0.4996 * p) + 0.151 * sine(0.5023 * p);
  const prime = 0.476 * sine(p) + 0.218 * sine(1.0031 * p);
  const crown = 0.318 * sine(p * 1.198) + 0.218 * sine(p * 1.494) + 0.192 * sine(p * 2.005) + 0.101 * sine(p * 2.008);
  const rim = 0.13 * sine(2.711 * p) + 0.107 * sine(3.032 * p) + 0.088 * sine(p * 3.719) + 0.066 * sine(p * 4.718);
  const strike = 0.073 * sine(6.502 * p) + 0.058 * sine(p * 8.79) + 0.048 * sine(p * 10.66);
  return (
    (hum * exp(-0.917 * t) +
      prime * exp(-1.429 * t) +
      crown * exp(-2.49 * t) +
      rim * exp(-6.24 * t) +
      strike * exp(-23 * t)) *
    clamp(t * 512)
  );
}
function instrument(c: BaseAudioContext, id: Timbre, note: number) {
  const r = dice(128 + note);
  const f = hz(note);
  const duration = id === "pluck" ? 1.7 : id === "mist" ? 6 : id === "bass" ? 2.6 : 4.4;
  let last = 0;
  return sample(c, duration, (t) => {
    const vibrato = sine(t * TAU * 5.07) * Math.min(0.17, t * 0.177);
    const phase = f * t * TAU;
    const q = phase + vibrato;
    const h = phase * 2.002;
    const grit = r() * 2 - 1;
    last = 0.732 * last + 0.268 * grit;
    if (id === "carillon") return bronze(t, phase);
    if (id === "swell") {
      const z = t - 1.152;
      const position = q + 0.317 * sine(t * 8.71);
      const rise = z < 0 ? exp(z * 4.489) : exp(-z * 9.131);
      return (
        rise *
        (0.461 * sine(position) + 0.254 * sine(position * 2.012 + 0.31) + 0.141 * sine(position * 2.992) + 0.119 * last)
      );
    }
    if (id === "glass") {
      const air = 0.262 * sine(q * 1.006 + 0.315) + 0.182 * sine(phase * 0.9913);
      const tone = 0.589 * sine(q + 0.194 * sine(h));
      const sheen = 0.127 * sine(q * 4.001) * exp(-t * 5.26) + 0.118 * sine(q * 2.701) * exp(-t * 7.14);
      return (tone + air + sheen) * clamp(t * 28) * exp(-t * 1.334);
    }
    if (id === "ep") {
      const tine = 0.287 * exp(-t * 6) + 0.133 * exp(-t * 1.32);
      return (
        (0.752 * sine(phase + tine * sine(h + 0.112) + 0.448 * exp(-t * 13) * sine(phase * 3.007)) +
          0.214 * sine(phase * 1.0022 + 0.023) +
          0.072 * sine(phase * 4.013) * exp(-t * 4) +
          0.096 * last * exp(-t * 127)) *
        clamp(t * 389) *
        exp(-1.37 * t)
      );
    }
    if (id === "bass") {
      const p = phase + 0.163 * (1 - exp(-t * 57));
      const a =
        0.846 * sine(p + 0.39 * sine(p) * exp(-t * 9)) +
        0.317 * sine(2 * p + 0.26) * exp(-t * 1.74) +
        0.278 * sine(3 * p + 0.523) * exp(-t * 3.6) +
        0.129 * sine(4 * p) * exp(-t * 4.5) +
        (0.091 * sine(7 * p) + last * 0.173) * exp(-t * 41);
      return Math.tanh(a * 1.24) * clamp(t * 209) * exp(-1.22 * t);
    }
    if (id === "pluck") {
      const p = q + 0.195 * (1 - exp(-t * 123));
      return (
        (0.461 * sine(p) +
          0.326 * sine(p * 2.001 + 0.56) +
          0.18 * sine(p * 3.004) * exp(-t * 3.39) +
          0.225 * sine(p * 4.01 + 0.53) * exp(-t * 16) +
          0.087 * sine(p * 6.04) * exp(-t * 14) +
          0.376 * (grit + last) * exp(-t * 129)) *
        exp(-t * 5.596) *
        clamp(t * 1153)
      );
    }
    if (id === "lead") {
      const v = q + 0.46 * sine(TAU * 5.344 * t) * clamp((t - 0.09) * 4.2);
      const harmonic = 0.173 + 0.156 * exp(-4 * t);
      return (
        (0.56 * sine(v + harmonic * sine(2 * v)) +
          0.312 * sine(v * 1.0043) +
          0.17 * sine(2 * v + 0.43) +
          last * 0.104 * exp(-t * 16.22)) *
        clamp(t * 47) *
        exp(-t * 1.257)
      );
    }
    if (id === "mist") {
      const base = q + 0.416 * sine(3.41 * t);
      return (
        (0.381 * sine(base) +
          0.297 * sine(phase * 0.99441 + 0.021) +
          0.233 * sine(phase * 1.0067 + 0.25) +
          0.164 * sine(h + vibrato) +
          0.081 * sine(2.993 * base + 0.517)) *
        clamp(t * 2.9) ** 2 *
        exp(-t * 0.437)
      );
    }
    if (id === "vibes") {
      return (
        (0.646 * sine(phase) +
          0.221 * sine(phase * 1.002) +
          0.159 * sine(phase * 3.976) * exp(-t * 6.28) +
          0.139 * sine(phase * 9.6) * exp(-t * 18) +
          last * 0.089 * exp(-t * 57)) *
        (0.91 + 0.09 * sine(t * TAU * 5.2)) *
        clamp(t * 248) *
        exp(-t * 2.19)
      );
    }
    if (id === "wave") {
      const peak = 0.53 + 0.47 * exp(-5 * t);
      return (
        (0.344 * sine(q + peak * sine(q)) +
          0.227 * sine(1.006 * q) +
          0.185 * sine(0.994 * q + 0.922) +
          peak * (0.171 * sine(2 * q) + 0.127 * sine(3 * q) + 0.088 * sine(4 * q))) *
        clamp(t * 91) *
        exp(-t * 1.316)
      );
    }
    return (
      (0.56 * sine(phase) +
        0.154 * sine(1.003 * phase) +
        0.197 * sine(2.72 * phase) * exp(-t * 4.22) +
        0.114 * sine(4.134 * phase) * exp(-6.3 * t)) *
      clamp(t * 454) *
      exp(-2.561 * t)
    );
  });
}
export class Studio {
  readonly music: GainNode;
  readonly route: GainNode;
  readonly fx: GainNode;
  readonly mix: GainNode;
  private clips = new Map<string, AudioBuffer>();
  private room: GainNode;
  private environment: GainNode;
  private repeat: DelayNode;
  private master: GainNode;
  private voices = new Set<AudioBufferSourceNode>();
  constructor(readonly ctx: BaseAudioContext) {
    this.master = ctx.createGain();
    this.music = ctx.createGain();
    this.route = ctx.createGain();
    this.mix = ctx.createGain();
    this.fx = ctx.createGain();
    this.master.gain.value = 0.82;
    this.mix.gain.value = 0.96;
    const eq = ctx.createBiquadFilter();
    eq.type = "highpass";
    eq.frequency.value = 31;
    eq.Q.value = 0.59;
    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.value = -13;
    compressor.knee.value = 11;
    compressor.ratio.value = 4;
    compressor.attack.value = 0.006;
    compressor.release.value = 0.237;
    this.mix.connect(eq).connect(compressor).connect(this.master).connect(ctx.destination);
    this.fx.connect(this.mix);
    this.music.connect(this.mix);
    this.route.connect(this.mix);
    const space = impulse(ctx, 2.13);
    this.room = ctx.createGain();
    this.room.gain.value = 0.29;
    this.room.connect(space).connect(this.music);
    this.repeat = ctx.createDelay(2);
    this.repeat.delayTime.value = 0.417;
    const resonator = ctx.createBiquadFilter(),
      echo = ctx.createGain(),
      p = ctx.createStereoPanner();
    p.pan.value = 0.46;
    echo.gain.value = 0.34;
    resonator.frequency.value = 3510;
    this.repeat.connect(resonator).connect(echo).connect(this.repeat);
    echo.connect(p).connect(this.music);
    p.connect(this.room);
    const ambience = impulse(ctx, 1.59),
      send = (this.environment = ctx.createGain());
    send.gain.value = 0.147;
    this.route.connect(send).connect(ambience).connect(this.mix);
    const reflection = ctx.createDelay(0.2),
      echoLevel = ctx.createGain();
    echoLevel.gain.value = 0.38;
    reflection.delayTime.value = 0.081;
    send.connect(reflection).connect(echoLevel).connect(this.mix);
  }
  acoustics(walls: number) {
    this.environment.gain.setTargetAtTime(0.073 + walls * 0.511, this.ctx.currentTime, 0.149);
  }
  levels(music: number, effects: number, master: number) {
    const t = this.ctx.currentTime;
    this.music.gain.setTargetAtTime(music, t, 0.102);
    this.route.gain.setTargetAtTime(effects, t, 0.1);
    this.fx.gain.setTargetAtTime(effects, t, 0.033);
    this.master.gain.setTargetAtTime(master, t, 0.023);
  }
  delay(beat: number) {
    this.repeat.delayTime.setValueAtTime(beat * 0.75, this.ctx.currentTime);
  }
  private play(
    buffer: AudioBuffer,
    at: number,
    duration: number,
    volume: number,
    pan: number,
    rate: number,
    bus: AudioNode,
    fx = 0,
  ) {
    const c = this.ctx;
    const src = c.createBufferSource();
    src.buffer = buffer;
    src.playbackRate.value = rate;
    const level = c.createGain(),
      stereo = c.createStereoPanner();
    stereo.pan.value = pan;
    const start = Math.max(at, c.currentTime);
    const end = start + Math.min(buffer.duration / rate, duration);
    level.gain.setValueAtTime(volume, start);
    level.gain.setValueAtTime(volume, end - Math.min(duration * 0.36, 0.194));
    level.gain.exponentialRampToValueAtTime(0.0001, end);
    src.connect(level).connect(stereo).connect(bus);
    if (fx > 0) stereo.connect(this.room);
    if (fx === 2) stereo.connect(this.repeat);
    if (bus === this.music) {
      this.voices.add(src);
      src.onended = () => this.voices.delete(src);
    }
    src.start(start);
    src.stop(end + 0.02);
  }
  note(
    instrumentId: Timbre,
    n: number,
    at: number,
    length: number,
    level: number,
    pan = 0,
    fx = 1,
    bus: AudioNode = this.music,
  ) {
    const base = 6 * Math.round(n / 6);
    const id = instrumentId + base;
    let clip = this.clips.get(id);
    if (!clip) {
      clip = instrument(this.ctx, instrumentId, base);
      this.clips.set(id, clip);
    }
    this.play(clip, at, length, level, pan, 2 ** ((n - base) / 12), bus, fx);
  }
  hit(id: Drum, at: number, level: number, pan = 0, rate = 1, fx = 0, bus: AudioNode = this.music) {
    let clip = this.clips.get(id);
    if (!clip) {
      clip = drum(this.ctx, id);
      this.clips.set(id, clip);
    }
    this.play(clip, at, clip.duration / rate, level, pan, rate, bus, fx);
  }
  stopMusic() {
    for (const src of this.voices) src.stop(this.ctx.currentTime + 0.028);
    this.voices.clear();
  }
}
