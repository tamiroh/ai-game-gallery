import { Fx, type Kit } from "./kit";
import { clamp, height, type Point } from "./map";
import type { Simulation } from "./simulation";
import type { Scenery } from "./scenery";
import { verge } from "./hillside-gardens";
import { walkway } from "./landscape";

const step = 1.872,
  count = 29;
export const hillsideKeys = { x: -337, z: 395.556, w: step * count, d: 7.644 };
const { x, z, w, d } = hillsideKeys;
const natural = [0, 2, 4, 5, 7, 9, 11];
const ivory = 0xdbcaa9,
  midnight = 0x191a35,
  copper = 0xbb7638;
const keys = Array.from({ length: count }, (_, i) => {
  const p = x - w * 0.5 + (i + 0.5) * step;
  const note = 48 + 12 * Math.floor(i / 7) + natural[i % 7];
  const white = { x: p, z, w: step - 0.047, d, note, dark: false };
  if (i % 7 === 2 || i % 7 === 6 || i + 1 === count) return [white];
  return [white, { x: p + step * 0.5, z: z - d * 0.221, w: step * 0.522, d: d * 0.551, note: note + 1, dark: true }];
}).flat();
export function hillsidePitch(p: Point) {
  if (Math.abs(p.z - z) > d / 2 || Math.abs(p.x - x) > w / 2) return 0;
  let note = 0;
  for (const key of keys) {
    if (Math.abs(p.x - key.x) > key.w * 0.5 + 0.024 || Math.abs(p.z - key.z) > key.d * 0.5) continue;
    if (key.dark) return key.note;
    if (!note) note = key.note;
  }
  return note;
}
function strip(k: Kit, x: number, z: number, w: number, d: number, base: number, c: number, fx: Fx, note = 0) {
  k.sheet(
    Math.ceil(w / 0.641),
    Math.ceil(d / 1.224),
    (u, v) => {
      const p = x + w * (u - 0.5),
        q = z + d * (0.5 - v);
      return [p, height(p, q) + base, q];
    },
    () => c,
    fx,
    1,
    0.919,
    1,
    note + 0.038,
  );
}
function keyboard(s: Scenery) {
  const k = s.kit;
  strip(k, x, z, w + 0.476, d + 0.739, 0.062, midnight, Fx.stone);
  for (const key of keys) {
    strip(k, key.x, key.z, key.w, key.d, key.dark ? 0.123 : 0.084, key.dark ? midnight : ivory, Fx.hillKey, key.note);
    if (key.dark) strip(k, key.x, key.z + key.d * 0.5 - 0.099, key.w, 0.071, 0.132, 0xfac071, Fx.lamp);
    else if (key.note % 12 === 0) {
      const q = key.z + key.d * 0.5 - 0.471;
      k.local(key.x, height(key.x, q) + 0.096, q, 0, () => {
        k.post(0, -0.053, 0, 0.161, 0.075, copper, Fx.chrome, 12);
        k.post(0, 0.017, 0, 0.098, 0.019, midnight, Fx.marble, 10);
      });
    }
  }
  for (const sign of [-1, 1]) {
    strip(k, x, z + sign * (d * 0.5 + 0.178), w + 0.454, 0.227, 0.087, copper, Fx.chrome);
    strip(k, x, z + sign * (d * 0.5 + 0.174), w + 0.366, 0.061, 0.101, 0xffce86, Fx.lamp);
  }
  s.city.promenade(-367.532, z + 1.177, -306.571, z + 1.177, 4.274, 1.24);
}
export function musicHill(s: Scenery) {
  verge(s, -366.814, 338.142, -308.814, 433.271, 0x81a747);
  walkway(
    s,
    [
      [-367.671, 349.114],
      [-352, 347.817],
      [-337, 349.547],
      [-325.826, 350.911],
      [-306.804, 346.865],
    ],
    4.451,
    Fx.cobble,
    0xc49e77,
    0.052,
  );
  walkway(
    s,
    [
      [-337, 336.798],
      [-337, 358.769],
    ],
    5.282,
    Fx.tile,
    0xe1b793,
    0.068,
  );
  walkway(
    s,
    [
      [-359.111, 337.415],
      [-356.18, 352.916],
      [-354.715, 371.38],
      [-358.741, 385.571],
      [-357.935, 400.746],
      [-357.297, 414.271],
      [-351.913, 435.794],
    ],
    4.276,
    Fx.stone,
    0xe2ccb0,
    0.053,
  );
  walkway(
    s,
    [
      [-316.914, 336.968],
      [-315.718, 358.572],
      [-316.327, 375.272],
      [-314.79, 389.453],
      [-316.418, 402.416],
      [-320.498, 409.796],
      [-332.77, 412.44],
      [-341.99, 415.212],
      [-343.134, 435.008],
    ],
    4.047,
    Fx.stone,
    0xd2b498,
    0.051,
  );
  walkway(
    s,
    [
      [-356.231, 383.875],
      [-339, 384.656],
      [-316.421, 383.381],
    ],
    4.51,
    Fx.cobble,
    0xd6ad7a,
    0.067,
  );
  walkway(
    s,
    [
      [-345.764, 379.318],
      [-345.826, 383.176],
      [-339.716, 394],
      [-337.51, 402.868],
      [-332.191, 413.227],
      [-332.103, 416.076],
    ],
    3.923,
    Fx.stone,
    0xd9c79e,
    0.044,
  );
  walkway(
    s,
    [
      [-367.234, 408.343],
      [-353.763, 409.034],
      [-337.28, 407.51],
      [-317.019, 408.373],
      [-307.066, 405.699],
    ],
    4.213,
    Fx.tile,
    0xceb799,
    0.063,
  );
  keyboard(s);
  s.flush(372);
}
type Strike = { pitch: number; time: number; velocity: number };
export class HillChimes {
  strike = 0;
  held = 0;
  private at = -1;
  private recent: Strike[] = Array.from({ length: 8 }, () => ({ pitch: 0, time: -1, velocity: 0 }));
  private pointer = { x: 0, z: 0 };
  private last = -1;
  play(after: number, time: number, hit: (pitch: number, velocity: number, delay: number) => void) {
    let first = -1;
    for (let i = Math.max(this.strike - this.recent.length, after); i < this.strike; i++) {
      const note = this.recent[i % this.recent.length];
      if (time - note.time > 0.163 || time < note.time) continue;
      if (first < 0) first = note.time;
      hit(note.pitch, note.velocity, note.time - first);
    }
  }
  private sample(p: Point, velocity: number, time: number, playing: boolean) {
    const pitch = hillsidePitch(p);
    if (playing && pitch && pitch !== this.held) {
      const hit = this.recent[this.strike++ % this.recent.length];
      hit.pitch = pitch;
      hit.velocity = velocity;
      this.at = hit.time = time;
    }
    this.held = pitch;
  }
  tick(t: number, sim: Simulation, light: Float32Array, playing: boolean) {
    if (t < this.last) {
      this.at = -1;
      this.last = -1;
      this.held = 0;
      for (const hit of this.recent) hit.pitch = 0;
      light.fill(0);
    }
    const p = sim.p;
    const here =
      sim.trip === "none" &&
      !sim.afloat &&
      !sim.flying &&
      Math.abs(p.z - z) < d / 2 + 4 &&
      Math.abs(p.x - x) < w / 2 + 4;
    if (here) {
      const dist = Math.hypot(p.x - this.pointer.x, p.z - this.pointer.z);
      const dt = t - this.last;
      const velocity = clamp(Math.abs(sim.speed) / 17);
      if (playing && this.last >= 0 && dt > 0 && dt < 0.163 && dist < 4) {
        const steps = Math.ceil(dist / 0.374);
        const dx = (p.x - this.pointer.x) / Math.max(1, steps),
          dz = (p.z - this.pointer.z) / Math.max(1, steps);
        for (let j = 1; j < steps; j++) {
          this.pointer.x += dx;
          this.pointer.z += dz;
          this.sample(this.pointer, velocity, this.last + (dt * j) / steps, true);
        }
      }
      this.sample(p, velocity, t, playing);
      this.pointer.x = p.x;
      this.pointer.z = p.z;
      this.last = playing ? t : -1;
    } else {
      this.last = -1;
      this.held = 0;
      if (this.at < 0) return;
      if (t - this.at > 1.434) {
        light.fill(0);
        this.at = -1;
        return;
      }
    }
    for (let i = 0; i < 4; i++) {
      const hit = this.recent[(this.strike + this.recent.length - i - 1) % this.recent.length];
      const age = t - hit.time;
      const level = Math.max(hit.pitch === this.held ? 0.375 : 0, Math.exp(-age * 3.418));
      light[i] = age >= 0 && hit.pitch && level > 0.009 ? hit.pitch + 0.84 * level : 0;
    }
  }
}
