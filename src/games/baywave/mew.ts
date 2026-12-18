import { TAU } from "./map";

const { sin } = Math;
export function mew(bus: AudioNode, at: number, pan: number, coat: number) {
  const c = bus.context,
    voice = c.createOscillator(),
    vowel = c.createBiquadFilter(),
    envelope = c.createGain(),
    mix = c.createStereoPanner();
  const base = [503, 457, 544, 476][coat],
    length = [0.483, 0.524, 0.559, 0.421][coat];
  const harmonics = new Float32Array([0, 0.929, 0.564, 0.422, 0.176, 0.091, 0.073, 0.033, 0.028, 0.011, 0.01]);
  voice.setPeriodicWave(c.createPeriodicWave(new Float32Array(harmonics.length), harmonics));
  const curve = new Float32Array(68);
  for (let i = 0; i < curve.length; i++) {
    const p = i / (curve.length - 1);
    const lift = 1.188 - 0.367 * Math.exp(-p * 17) - 0.679 * p ** 2;
    curve[i] = base * lift * (1 + 0.012 * sin(4.716 * TAU * p) + 0.009 * sin(14.164 * TAU * p));
  }
  voice.frequency.setValueCurveAtTime(curve, at, length);
  vowel.type = "lowpass";
  vowel.Q.value = 2.4;
  vowel.frequency.setValueAtTime(808, at);
  vowel.frequency.exponentialRampToValueAtTime(2324, at + length * 0.264);
  vowel.frequency.exponentialRampToValueAtTime(740, at + length * 0.931);
  envelope.gain.setValueAtTime(0.0001, at);
  envelope.gain.exponentialRampToValueAtTime(0.053, at + length * 0.103);
  envelope.gain.linearRampToValueAtTime(0.073, at + length * 0.319);
  envelope.gain.linearRampToValueAtTime(0.036, at + length * 0.611);
  envelope.gain.exponentialRampToValueAtTime(0.0001, at + length);
  mix.pan.setValueAtTime(pan, at);
  voice.connect(vowel).connect(envelope).connect(mix).connect(bus);
  voice.start(at);
  voice.stop(at + length + 0.001);
}
