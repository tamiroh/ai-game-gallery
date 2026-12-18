import { TAU, clamp, dice } from "./map";
export function bark(bus: AudioNode, t: number, pan: number, level: number) {
  const ctx = bus.context,
    rate = 24000,
    length = 0.363;
  const packet = ctx.createBuffer(1, Math.ceil(length * rate), rate);
  const data = packet.getChannelData(0);
  const r = dice(61);
  let phase = 0,
    air = 0,
    edge = 0;
  for (let i = 0; i < data.length; i++) {
    const q = i / data.length;
    const hz = (108 + 175 * Math.exp(-q * 2.71)) * (1 + 0.032 * Math.sin(q * 23) + 0.026 * Math.cos(q * 46));
    const n = 2 * r() - 1;
    air += 0.113 * (n - air);
    edge += 0.514 * (n - edge);
    phase += ((hz * TAU) / rate) * (1 + 0.262 * air);
    const a = phase + 0.132 * Math.sin(phase * 0.347);
    const seal =
      Math.sin(a) * 0.56 + Math.sin(2 * a) + 0.27 * Math.sin(3 * a) + 0.343 * Math.cos(a * 4) + 0.16 * Math.cos(a * 7);
    const hit = clamp(q * 51) * Math.exp(-q * 6.386);
    const tone = Math.sin(q * Math.PI) ** 0.63 * Math.exp(-q * 2.687);
    const voice = Math.tanh(seal * 1.68 + 0.67 * air);
    data[i] = (0.473 * hit + 0.74 * tone) * (voice + 0.199 * (edge - air)) * clamp(q * 132) * clamp((1 - q) * 21);
  }
  const src = ctx.createBufferSource(),
    gain = ctx.createGain(),
    stereo = ctx.createStereoPanner();
  gain.gain.value = 0.171 * level;
  stereo.pan.value = pan;
  src.buffer = packet;
  src.connect(gain).connect(stereo).connect(bus);
  src.start(t);
}
