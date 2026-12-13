import { arch } from "./arcades";
import type { TerracePlants } from "./bougainvillea";
import { Fx, type Kit, type V } from "./kit";
import { TAU, height, dice } from "./map";
import { cream, type Scenery } from "./scenery";
import { badge } from "./signs";
import { cobalt, snow } from "./stucco";

const { sin, cos, PI, min } = Math;
const warm = 0xffc17c,
  sand = 0xe7b987,
  moss = 0x6a9636,
  limestone = 0xd29965;
const left = 2878,
  z = 603,
  top = 40.924;
function cistern(s: Scenery) {
  const k = s.kit;
  const y = height(left, z),
    base = y - 5.217;
  k.local(left, 0, z, -PI * 0.5, () => {
    k.post(0, base, 0, 5.34, top - base, limestone, Fx.stone, 16, 3.616);
    for (let j = 0; j < 12; j++) {
      const a = (j * TAU) / 12;
      k.local(0, 0, 0, a, () => {
        k.rod([0, base, 5], [0, top - 0.946, 3.181], 0.813, sand, Fx.stone, 6, 0.78, false);
        if (j % 3 === 0) {
          k.box(0, top - 5.015, 3.873, 2.788, 4.59, 0.634, 0xfcc494, Fx.limewash);
          k.front(0, top - 5.017, 4.207, 1.935, 3.449, cobalt, Fx.shutter);
          k.box(0, top - 6.828, 4.233, 2.417, 0.253, 0.741, cream, Fx.stone);
          k.oval(0, top - 7.937, 4.201, 0.459, 0.673, 0.538, warm, Fx.lamp, 8, 6);
        }
      });
    }
    for (let j = 0; j < 3; j++) {
      const r = 4.396 + 0.38 * j;
      k.post(0, top - 1.491 - j * 8.562, 0, r, 1.067, cream, Fx.stone, 24, r - 0.061);
      k.post(0, top - 1.211 - j * 8.562, 0, r + 0.023, 0.506, cobalt, Fx.azulejo, 24, r - 0.04);
    }
    k.post(0, top - 0.433, 0, 4.396, 0.563, sand, Fx.stone, 32, 4.647);
    k.post(0, top + 0.113, 0, 4.524, 0.37, snow, Fx.porcelain, 32, 4.337);
    k.post(0, top + 0.481, 0, 3.899, 0.043, 0x43c8e3, Fx.pool, 32);
    for (let j = 0; j < 8; j++) {
      const a = (j * TAU) / 8;
      k.post(4.278 * sin(a), top + 0.313, 4.278 * cos(a), 0.176, 1.013, cobalt, Fx.porcelain, 9, 0.114);
      k.oval(4.278 * sin(a), top + 1.421, 4.278 * cos(a), 0.378, 0.411, 0.382, 0xffb85c, Fx.lamp, 9, 4);
    }
    k.post(0, top + 0.419, 0, 0.681, 1.155, snow, Fx.stone, 13, 0.37);
    k.oval(0, top + 1.869, 0, 1.697, 1.535, 1.565, 0xffc82a, Fx.porcelain, 16, 8, 0, 0, 0.238);
    k.oval(0.472, top + 2.78, 0, 1.49, 0.52, 0.704, moss, Fx.leaf, 9, 6, 0.182, 0, 0.438);
    k.box(0, y + 5.792, 5.054, 5.076, 2.347, 0.382, cobalt);
    badge(k, 0, y + 5.791, 5.272, 4.947, 2.199, "sole");
  });
  s.city.solid(left, z, 9.913, 9.811, top + 3.17 - base, base);
  s.city.footprints.push({ x: left, z, w: 10.42, d: 10.42 });
  s.view.lamps.lamp(left - 3, z, 11.38, warm, 0.693);
  s.flush(863);
}
function branch(k: Kit, x: number, y: number, d: number, id: number) {
  const r = dice(id);
  for (let j = 0; j < 6; j++) {
    const w = (r() - 0.5) * 5.563,
      h = 0.867 + r() * 2.114;
    let last: V = [x + w, y, z + d * 1.692];
    for (let i = 0; i < 5; i++) {
      const a: V = [x + w + 0.211 * sin(i + id), y - h * 0.21 * (i + 1), z + d * (1.776 + 0.287 * r())];
      k.rod(last, a, 0.053, 0x49672a, Fx.bark, 4, 0.031, false);
      const c = i % 3 === 2 ? 0x9ab43a : 0x4f862f;
      k.oval(...a, 0.912 - 0.086 * i, 0.351, 0.421, c, Fx.leaf, 7, 4, 0.628, id, r() - 0.5);
      last = a;
    }
  }
}
export function aqueduct(s: Scenery, plants: TerracePlants) {
  const k = s.kit;
  cistern(s);
  const course = 33.652,
    span = 12.5,
    thick = 0.839;
  const beam = course + span / 2 + 0.251;
  for (let i = 0; i < 11; i++) {
    const a = left + i * span,
      b = a + span,
      x = (a + b) / 2;
    const h = height(x, z);
    const low = min(31.16, h, height(a, z), height(b, z)) - 2.42;
    k.local(x, low, z, 0, () => arch(k, span / 2 - thick, course - low, 3.284, thick, sand, limestone, Fx.stone, 18));
    k.box(x, beam + 0.201, z, span, 0.49, 3.362, sand, Fx.stone);
    k.box(x, beam + 0.393, z, span, 0.316, 3.786, cream, Fx.stone);
    k.flat(x, top + 0.099, z, span, 2.783, 0x54c9ce, Fx.pool);
    for (const d of [-1, 1]) {
      k.box(x, top - 0.064, z + d * 1.557, span, 1.138, 0.592, limestone, Fx.stone);
      k.box(x, top + 0.447, z + d * 1.557, span, 0.219, 0.719, cream, Fx.stone);
      k.box(x, top + 0.046, z + d * 1.881, span, 0.552, 0.076, cobalt, Fx.azulejo);
      if ((i + d * 3) % 4 === 2) branch(k, x, beam + 0.428, d, i * 161 + 82);
      if (i % 3 === 0) {
        k.box(b, course - 1.349, z + d * 1.923, 1.149, 1.024, 0.231, cream, Fx.stone);
        k.box(b, course - 1.354, z + d * 2.041, 0.852, 0.813, 0.101, cobalt, Fx.azulejo);
      }
    }
    s.city.solid(x, z, span, 3.831, 3.937, 37.562);
    for (const d of [-1, 1]) {
      s.city.solid(x + 4.473 * d, z, 2.887, 3.533, 4.671, 33.243);
      s.city.solid(x + 2.892 * d, z, 1.861, 3.533, 2.181, 35.966);
    }
    if (i < 10) {
      const foot = height(b, z);
      k.box(b, foot + 0.614, z, 2.534, 3.453, 4.197, sand, Fx.stone);
      k.box(b, foot + 2.168, z, 2.836, 0.393, 4.367, cream, Fx.stone);
      if (foot < 29) {
        k.box(b, foot + 5.897, z, 1.917, 0.424, 4.016, sand, Fx.stone);
        k.box(b, foot + 5.592, z, 1.831, 0.193, 3.921, 0xb9774a, Fx.stone);
      }
      s.city.solid(b, z, 2.653, 4.332, top + 2 - low, low);
      s.city.footprints.push({ x: b, z, w: 2.653, d: 4.332 });
      if (i < 8 && i % 2 === 1) plants.vine(b, foot + 0.16, z + 2.074, 0, i + 1, 1.416);
      if (i < 8 && i % 3 === 1) plants.vine(b, foot + 0.17, z - 2.079, PI, i - 1, 1.178);
      s.view.lamps.lamp(b, z, 12.341, warm, 0.567);
    }
  }
  s.flush(928);
}
