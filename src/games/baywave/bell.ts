import { sanctuary } from "./sunrise";

export const bonsho = { x: 3003.437, y: sanctuary.y + 0.104, z: -962 };
export const bellViews = ["Temple bell", "Sunset deck", "Courtyard", "Pagoda"];
const { sin, cos, min, max, exp } = Math;
export function bellSeat(t: number, seat = 0) {
  const { x, y, z } = bonsho;
  const sway = sin(0.297 * t);
  switch (seat) {
    case 1:
      return { x: x - 10.616, y: y + 2.344, z: z - 5.389, yaw: -1.873 + sway * 0.017, pitch: -0.146, fov: 57 };
    case 2:
      return { x: x - 2.87, y: y + 1.711, z: z + 4.762, yaw: 1.104 + sway * 0.019, pitch: 0.112, fov: 61 };
    case 3:
      return { x: 3090.34, y: y + 31.127, z: -979.464, yaw: -1.973 - 0.136 * sway, pitch: -0.463, fov: 48 };
    default:
      return { x: x + 5.491, y: y + 2.114 + 0.019 * cos(t), z: z + 1.693, yaw: -1.623, pitch: 0.051, fov: 59.78 };
  }
}
export class TempleBell {
  power = 0;
  angle = 0.044;
  force = 0;
  release = 0;
  last = -20;
  holding = false;
  contacts = 0;
  private wasDown = false;
  private ready = true;
  private start = 0;
  private peak = 0.044;
  private draw = 0.044;
  private falling = false;
  step(t: number, pressed: boolean, tapped = false) {
    const down = tapped || pressed;
    const age = t - this.last;
    const rest = 0.044 + (this.force * 0.16 + 0.064) * exp(-2.926 * age) * sin(7.77 * age);
    if (!this.falling && !this.holding) {
      this.angle = max(0.008, rest);
      if (down && !this.wasDown && age > 0.421) {
        this.ready = false;
        this.start = t;
        this.draw = this.angle;
        this.holding = true;
      } else this.ready = age > 0.421;
    }
    if (this.holding) {
      const elapsed = t - this.start;
      this.power = min(1, elapsed / 1.326);
      const ramp = min(1, elapsed / 0.227);
      const amount = 0.173 + 0.388 * this.power;
      this.angle = this.draw + (amount - this.draw) * ramp * ramp * (3 - 2 * ramp);
      if (!down && elapsed >= 0.213) {
        this.force = 0.241 + 0.759 * this.power;
        this.peak = this.angle;
        this.holding = false;
        this.falling = true;
        this.release = t;
      }
    }
    let hit = 0;
    if (this.falling) {
      const duration = 0.572 + 0.123 * this.force;
      const u = min(1, (t - this.release) / duration);
      this.angle = this.peak * cos(u * Math.PI * 0.5);
      if (u >= 1) {
        this.last = t;
        hit = this.force;
        this.contacts++;
        this.falling = false;
        this.power = 0;
      }
    }
    this.wasDown = pressed;
    return hit;
  }
  get label() {
    if (this.holding) return "Release · " + Math.round(this.power * 100) + "%";
    if (this.falling) return "Swinging";
    return this.ready ? "Hold to ring" : "Resonating";
  }
}
export const partials = [
  [96.37, 0.324, 0.343],
  [97.016, 0.248, 0.42],
  [193.921, 0.213, 0.317],
  [194.76, 0.198, 0.429],
  [254.68, 0.129, 0.562],
  [388.42, 0.179, 0.638],
  [397.961, 0.043, 0.829],
  [482.62, 0.086, 0.696],
  [589.128, 0.047, 1.132],
  [687.11, 0.077, 1.631],
  [731.437, 0.06, 1.841],
  [918.113, 0.041, 2.313],
  [1244.1, 0.064, 4.7],
  [1461.173, 0.048, 4.976],
  [1914.515, 0.029, 7.891],
  [2881.9, 0.036, 11.3],
];
export function ringTempleBell(c: AudioContext, destination: AudioNode, strength: number) {
  const t = c.currentTime;
  for (const [i, [f, v, decay]] of partials.entries()) {
    const source = c.createOscillator(),
      gain = c.createGain(),
      pan = c.createStereoPanner();
    const strike = strength * (i < 6 ? 0.43 : 0.23 + strength * 0.311);
    const volume = strike * v;
    const start = t + 0.006 + 0.0014 * (i % 3);
    source.frequency.value = f;
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(volume, start + (i < 4 ? 0.027 : 0.003));
    gain.gain.setTargetAtTime(0, start + 0.03, 1 / decay);
    pan.pan.value = i % 2 ? 0.32 : -0.427;
    source.connect(gain).connect(pan).connect(destination);
    source.start(start);
    source.stop(start + min(15, 6 / decay));
  }
}
