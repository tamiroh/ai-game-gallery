import * as T from "three";
import { Fx, Kit } from "./kit";
import { clamp, mix, rail, stops, xs } from "./map";
import { bench, cream, iron, railColor, type Scenery } from "./scenery";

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
    k.box(35, 8.599, rail + side * 2.492, 520, 0.088, 0.09, railColor);
    k.box(35, 8.983, rail + side * 2.492, 520, 0.092, 0.08, railColor);
  }
  for (let i = 0; i < 129; i++) {
    const x = -224 + 4.033 * i;
    k.box(x, 8.088, rail, 0.328, 0.083, 3.385, 0x67535a);
    for (const side of [-1, 1]) k.box(x, 8.452, rail + side * 2.492, 0.094, 1.131, 0.088, railColor);
  }
  for (let i = 0; i < 7; i++) {
    const x = (xs[i + 2] + xs[i + 3]) / 2;
    for (const side of [-1, 1]) {
      const px = x + side * 19;
      k.box(px, 3.37, rail, 1.39, 6.737, 1.58, 0xb4afb1, Fx.stone);
      k.box(px, 6.43, rail, 2.19, 1.145, 4.188, 0xb4afb1, Fx.stone);
      k.box(px, 6.845, rail, 2.668, 0.613, 5.19, 0xb4afb1, Fx.stone);
      k.box(px, 1.511, rail, 1.435, 0.351, 1.636, 0xec9632);
      k.box(px, 1.224, rail, 1.435, 0.16, 1.636, iron);
      city.solid(px, rail, 1.41, 1.68, 7.6);
      for (const a of [-1, 1]) {
        k.box(px, 10.837, rail + a * 2.31, 0.124, 5.54, 0.128, iron);
      }
      k.box(px, 13.511, rail, 0.127, 0.179, 4.963, iron);
    }
  }
  for (let i = 0; i < stops.length; i++) {
    const x = stops[i],
      z = rail - 3.98;
    const fx = Fx.sign + [26, 36, 27, 37][i];
    k.box(x, 8.106, z, 44.38, 1.38, 4.163, cream);
    k.box(x, 13.61, z, 44.984, 0.387, 5.016, 0x296478);
    k.box(x, 13.383, z, 43.58, 0.146, 0.256, 0xffecb1, Fx.lamp);
    k.box(x, 8.853, z + 1.419, 43.78, 0.116, 0.335, 0xfabb34);
    k.box(x, 10.038, z - 2.009, 44.15, 2.37, 0.276, 0x5492a3, Fx.glass);
    k.box(x, 7.349, rail, 40.324, 0.789, 8.767, 0x9797ac, Fx.stone);
    k.box(x, 6.633, rail + 3.254, 21.471, 0.726, 1.928, 0x157c72);
    k.front(x, 6.66, rail + 4.221, 9.67, 1.493, 0xffffff, fx);
    for (let side of [-1, 1]) {
      k.box(x + side * 9.116, 3.336, rail - 1.715, 2.134, 6.867, 5.532, 0xa39fa6, Fx.stone);
      k.front(x + side * 9.116, 2.311, rail + 1.067, 1.83, 2.292, 0xffffff, Fx.poster + 18 + i);
      city.solid(x + side * 9.116, rail - 1.715, 2.251, 5.58, 7.537);
      k.box(x + side * 5.736, 3.368, rail + 1.86, 0.417, 6.74, 0.439, 0x32797f);
      city.solid(x + side * 5.736, rail + 1.86, 0.443, 0.453, 6);
      k.box(x + side * 4.257, 1.151, rail, 0.723, 2.361, 1.882, iron);
      k.box(x + side * 4.257, 1.527, rail, 0.756, 0.117, 1.92, 0x42ffcb, Fx.lamp);
      city.solid(x + side * 4.257, rail, 0.74, 1.981, 2.36);
      k.front(x + side * 13.17, 11.525, z - 1.69, 7.68, 2.94, 0xffffff, fx);
      bench(k, x + side * 6.133, 8.856, z);
    }
    for (let j = -4; j <= 4; j++) {
      k.box(x + j * 5.258, 10.822, z - 0.921, 0.212, 5.481, 0.237, railColor);
    }
    for (const side of [-1, 1]) k.post(x + side * 2.54, 5.292, rail, 0.051, 1.822, iron);
    k.front(x, 5.076, rail + 0.127, 5.88, 1.445, 0xffffff, fx);
    k.box(x, 5.076, rail, 6.03, 1.611, 0.207, iron);
    k.local(x, 5.076, rail - 0.131, Math.PI, () => k.front(0, 0, 0, 5.88, 1.445, 0xffffff, fx));
  }
  s.flush();
}
function train(k: Kit) {
  for (const i of [-1, 0, 1]) {
    k.local(i * 12.26, 0, 0, 0, () => {
      k.box(0, 1.851, 0, 11.99, 2.694, 3.681, 0xffedc8);
      k.box(0, 0.834, 0, 12.019, 0.746, 3.731, 0x16897c);
      k.box(0, 1.258, 0, 12.019, 0.13, 3.747, 0xf8a042);
      k.box(0, 3.231, 0, 12.058, 0.364, 3.741, 0x316b69);
      k.box(0, 3.478, 0, 11.546, 0.25, 3.378, 0x457b79);
      k.box(0, 3.816, 0, 6.418, 0.472, 2.36, 0xa5a5a9);
      k.box(0, 0.359, 0, 10.554, 0.46, 2.251, iron);
      for (const side of [-1, 1]) {
        k.local(0, 0, 0, side < 0 ? Math.PI : 0, () => {
          for (let j = 0; j < 9; j++) {
            const xx = (j - 4) * 1.271;
            if (j === 1 || j === 7) {
              k.box(xx, 1.726, 1.855, 1.193, 2.48, 0.031, 0x657780);
              k.box(xx, 1.752, 1.889, 1.111, 2.387, 0.024, cream);
              k.box(xx, 1.752, 1.908, 0.053, 2.36, 0.024, iron);
            }
            k.box(xx, 2.148, 1.883, 1.082, 1.265, 0.07, iron);
            k.front(xx, 2.148, 1.933, 0.964, 1.111, 0xf8edb9, Fx.window + 1);
          }
          k.front(0, 0.843, 1.872, 2.951, 0.643, 0xffffff, Fx.sign + 32);
          for (const sign of [-1, 1]) {
            k.rod([sign * 4.06, 0.376, 1.11], [sign * 4.06, 0.376, 1.49], 0.357, iron, Fx.paint, 8);
          }
        });
      }
      if (i !== 0)
        k.local(i * 6, 0, 0, (i * Math.PI) / 2, () => {
          k.front(0, 2.317, 0.021, 3.393, 1.414, 0x224460, Fx.glass);
          k.front(0, 2.791, 0.032, 1.331, 0.421, 0xffffff, Fx.poster + 12);
          for (const sign of [-1, 1]) {
            k.rod([sign * 1.243, 1.202, 0], [sign * 1.243, 1.202, 0.074], 0.192, 0xffea94, Fx.neon, 9);
          }
        });
    });
  }
}
export class Railway {
  private mesh: T.Mesh;
  private offset = 9;
  private time = 0;
  speed = 0;
  x = 0;
  next = 1;
  direction = 1;
  stopped = -1;
  constructor(s: Scenery) {
    track(s);
    const k = new Kit();
    train(k);
    this.mesh = s.view.mesh(k);
  }
  board(station: number, t: number) {
    this.offset = route.indexOf(station) * period + 3.1 - t;
    this.tick(t);
  }
  tick(t: number) {
    this.time = t + this.offset;
    const segment = Math.floor(this.time / period);
    const phase = this.time - segment * period;
    const index = segment % route.length;
    const start = route[index];
    this.next = route[(index + 1) % route.length];
    this.direction = Math.sign(this.next - start);
    this.stopped = phase < dwell ? start : -1;
    const f = clamp((phase - dwell) / (period - dwell));
    this.x = mix(stops[start], stops[this.next], f * f * (3 - 2 * f));
    this.speed = (Math.abs(stops[start] - stops[this.next]) * 6 * f * (1 - f)) / (period - dwell);
    this.mesh.position.set(this.x, level + 0.018 * Math.sin(t * 17), rail);
  }
}
