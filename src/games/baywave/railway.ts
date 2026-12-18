import { Fx } from "./kit";
import { coastalTrain } from "./coastal-train";
import { clamp, mix, rail, stops, xs } from "./map";
import { iron, railColor, type Scenery } from "./scenery";
import { skyStation } from "./sky-line";

const route = [0, 1, 2, 3, 2, 1];
const dwell = 4,
  period = 14;
export const stations = ["West Station", "Old Town", "Central Station", "East Quay"];
const level = 8.257;
function track(s: Scenery) {
  const { kit: k, city } = s;
  k.box(35, 7.472, rail, 520, 1.036, 5.14, 0x868ca1, Fx.stone);
  k.box(35, 8.008, rail, 520, 0.136, 4.84, 0x54495c);
  for (const side of [-1, 1]) {
    k.box(35, 8.169, rail + side * 0.916, 520, 0.184, 0.129, railColor, Fx.chrome);
    k.box(35, 7.82, rail + side * 2.547, 520, 0.241, 0.206, 0x12887e);
    k.box(35, 12.96, rail + side * 0.278, 511, 0.047, 0.039, iron);
    let edge = -225;
    for (const end of side === -1 ? [...stops.map((x) => x - 22.011), 295] : [295]) {
      const mid = (edge + end) / 2;
      k.box(mid, 8.599, rail + side * 2.492, end - edge, 0.088, 0.09, railColor);
      k.box(mid, 8.983, rail + side * 2.492, end - edge, 0.092, 0.08, railColor);
      edge = end + 44.022;
    }
  }
  for (let i = 0; i < 129; i++) {
    const x = -224 + 4.033 * i;
    k.box(x, 8.088, rail, 0.328, 0.083, 3.385, 0x67535a);
    s.detail(x, rail, 153, (k) => {
      for (const offset of [-1, 0, 1, 2]) {
        const a = x + offset * 1.00825;
        if (offset !== 0) k.box(a, 8.088, rail, 0.236, 0.083, 3.385, 0x776a64);
        for (const d of [-1, 1]) k.box(a, 8.114, rail + d * 0.916, 0.194, 0.103, 0.356, 0x524e51);
      }
    });
    for (const side of [-1, 1]) {
      if (side < 0 && stops.some((px) => Math.abs(x - px) < 22.013)) continue;
      k.box(x, 8.452, rail + side * 2.492, 0.094, 1.131, 0.088, railColor);
    }
  }
  for (let i = 0; i < 7; i++) {
    const x = (xs[i + 2] + xs[i + 3]) / 2;
    for (const side of [-1, 1]) {
      const px = x + side * 19;
      k.box(px, 3.37, rail - 0.462, 1.39, 6.737, 1.58, 0xb4afb1, Fx.stone);
      k.box(px, 6.43, rail, 2.19, 1.145, 4.188, 0xb4afb1, Fx.stone);
      k.box(px, 6.845, rail, 2.668, 0.613, 5.19, 0xb4afb1, Fx.stone);
      k.box(px, 1.511, rail - 0.462, 1.435, 0.351, 1.636, 0xec9632);
      k.box(px, 1.224, rail - 0.462, 1.435, 0.16, 1.636, iron);
      city.solid(px, rail - 0.462, 1.41, 1.68, 7.6);
      for (const a of [-1, 1]) {
        if (a < 0 && stops.includes(x)) continue;
        k.box(px, 10.837, rail + a * 2.31, 0.124, 5.54, 0.128, iron);
      }
      k.box(px, 13.511, rail, 0.127, 0.179, 4.963, iron);
      k.box(px, 13.138, rail, 0.088, 0.331, 0.08, iron);
      k.box(px, 13.011, rail, 0.081, 0.081, 1.011, iron);
      for (const d of [-1, 1]) {
        k.rod([px, 5.472, rail], [px + 2.411 * d, 6.963, rail], 0.297, 0x878d9d, Fx.stone, 6, 0.542);
        k.box(px + d * 2.919, 6.775, rail - 0.061, 1.813, 0.236, 4.991, 0x9b9ea1);
      }
    }
  }
  for (const d of [-1, 1]) {
    k.local(35 + 255 * d, 0, rail, (-d * Math.PI) / 2, () => {
      for (const side of [-1, 1]) {
        k.rod([side * 0.916, 8.311, 0], [side * 0.916, 9.517, 1.581], 0.136, iron, Fx.paint, 6);
        k.box(side * 0.916, 8.914, 1.439, 0.176, 1.357, 0.206, iron);
        k.box(side * 1.816, 9.716, 0.821, 0.081, 2.879, 0.081, iron);
        k.rod([side * 1.816, 10.733, 0.838], [side * 1.816, 10.733, 0.918], 0.214, iron, Fx.paint, 12);
        k.rod([side * 1.816, 10.733, 0.919], [side * 1.816, 10.733, 0.988], 0.137, 0xff3727, Fx.neon, 10);
      }
      k.box(0, 9.297, 1.622, 3.214, 0.493, 0.233, 0xc73632);
      for (const a of [-1, 0, 1]) k.box(a * 0.913, 9.297, 1.748, 0.519, 0.493, 0.042, 0xffdfc5);
    });
  }
  for (const side of [-1, 1]) {
    const z = rail + side * 2.249;
    k.box(35, 6.822, z, 520, 0.347, 0.28, 0x245161);
    k.box(36.34, 6.371, z, 59.55, 1.236, 0.427, 0x9c503c, Fx.panel);
    k.box(36.34, 5.718, z, 59.79, 0.146, 0.541, 0x924237);
    for (let i = 0; i <= 30; i++) {
      const px = 6.55 + 1.989 * i;
      k.box(px, 6.391, z, 0.139, 1.276, 0.526, 0xda8751);
      if (i % 2 === 0) k.box(px, 6.463, z + 0.271 * side, 0.181, 0.303, 0.061, 0xffbc59, Fx.lamp);
    }
  }
  s.flush(672);
  for (let i = 0; i < stops.length; i++) skyStation(s, i);
}
export class Railway {
  private update: ReturnType<typeof coastalTrain>;
  private offset = 9;
  private time = 0;
  speed = 0;
  x = 0;
  next = 1;
  direction = 1;
  stopped = -1;
  constructor(s: Scenery) {
    track(s);
    this.update = coastalTrain(s);
  }
  board(station: number, t: number) {
    this.offset = route.indexOf(station) * period + 3.1 - t;
    this.tick(t);
  }
  tick(t: number, inside = false) {
    this.time = t + this.offset;
    const segment = Math.floor(this.time / period);
    const phase = this.time - segment * period;
    const index = ((segment % route.length) + route.length) % route.length;
    const start = route[index];
    this.next = route[(index + 1) % route.length];
    this.direction = Math.sign(this.next - start);
    this.stopped = phase < dwell ? start : -1;
    const f = clamp((phase - dwell) / (period - dwell));
    this.x = mix(stops[start], stops[this.next], f * f * (3 - 2 * f));
    this.speed = (Math.abs(stops[start] - stops[this.next]) * 6 * f * (1 - f)) / (period - dwell);
    this.update(
      this.x,
      level + (0.018 * Math.sin(t * 17) * this.speed) / 23,
      rail,
      this.direction,
      phase,
      inside,
      t,
      this.speed,
    );
  }
}
