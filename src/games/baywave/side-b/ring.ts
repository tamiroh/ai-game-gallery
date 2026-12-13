import { sample } from "../studio";
import { telephone } from "./telephone";
import { clamp, TAU, smooth } from "../map";
import type { Simulation } from "../simulation";
const { exp, sin, cos, PI } = Math;

export function telephoneBell(ctx: BaseAudioContext) {
  return sample(ctx, 1.123, (t) => {
    const count = Math.min(7, Math.floor(t * 20.648));
    let out = 0;
    for (let n = 0; n <= count; n++) {
      const p = t - n * 0.048433;
      if (p < 0) continue;
      const a = TAU * p * (n % 2 ? 1019.92 : 818.057);
      const clapper = exp(-p * 352) * sin(a * 5.44);
      const metal = exp(-p * 16) * (sin(a) + 0.631 * sin(2.21 * a) + 0.306 * sin(3.231 * a));
      out += 0.168 * (0.64 * clapper + metal) * Math.min(1, p * 2700);
    }
    return out;
  });
}

export class Call {
  private strike = -1;
  private sample?: AudioBuffer;
  private gain?: GainNode;
  private pan?: StereoPannerNode;
  update(c: AudioContext, output: AudioNode, s: Simulation, yaw: number, on: boolean) {
    const d = s.phoneRange;
    if (!on || d >= 38) {
      this.strike = -1;
      this.gain?.gain.setTargetAtTime(0, c.currentTime, 0.086);
      return;
    }
    if (!this.sample) {
      this.gain = c.createGain();
      this.pan = c.createStereoPanner();
      this.gain.gain.value = 0;
      this.pan.connect(this.gain).connect(output);
      this.sample = telephoneBell(c);
    }
    const a = s.phoneTime % 5.6;
    const level = 0.457 * (1 - smooth(2, 38, d)) + 0.033;
    const side = ((telephone.x - s.p.x) * cos(yaw) + (telephone.z - s.p.z) * sin(yaw)) / (1.7 + d);
    const now = c.currentTime;
    this.gain!.gain.setTargetAtTime(level, now, 0.093);
    this.pan!.pan.setTargetAtTime(clamp(side, -0.86, 0.86), now, 0.061);
    const strike = Math.floor(s.phoneTime / 5.6) * 2 + Number(a >= 0.634);
    if (this.strike !== strike && (a < 0.296 || (a > 0.634 && a < 0.902))) {
      this.strike = strike;
      const bell = c.createBufferSource();
      bell.buffer = this.sample;
      bell.playbackRate.value = strike % 2 ? 1 : 1 + sin(strike * PI * 0.693) * 0.019;
      bell.connect(this.pan!);
      bell.start();
    }
  }
}
