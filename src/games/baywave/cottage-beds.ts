import { Fx, type Kit, tone } from "./kit";
import { dice, height, type Point } from "./map";
import { cream, iron, type Scenery } from "./scenery";
import { pot } from "./architecture";
import { bicycle } from "./streetlife";
import type { Parcel } from "./facades";
import type { FrontWalks } from "./front-walks";
import { busStops } from "./cityloop";
import { doorPosition } from "./residence";

const { abs, cos, sin, max, min } = Math;
const glazes = [0xf286b1, 0x93a8ff, 0xf9c95b, 0xec5845, 0xd095ff, 0xf0e1df];
const shades = [0xcb6c46, 0xb5a389, 0xab5438, 0xe1b477, 0xd3c1a9, 0x6c6358, 0xa95f36, 0xbf9c83];
const leaves = [0x568435, 0x477c4c, 0x638936, 0x498743, 0x719234, 0x336838, 0x528146];
type Bed = Point & { span: number; angle: number; seed: number; style: number };
function measure(s: Scenery, p: Parcel, walks: FrontWalks): Bed | undefined {
  const { width: w, angle: a, seed } = p;
  if (seed % 11 === 2 || busStops.some(({ shelter: q }) => Math.hypot(q.x - p.x, q.z - p.z) < p.depth * 0.5 + 7.158))
    return;
  const door = doorPosition(p);
  const side = door === 0 ? (seed % 2 ? 1 : -1) : -Math.sign(door);
  const low = door * side + 1.552;
  const high = w * 0.5 - 0.429;
  const yard = p.yard ?? 3.166;
  const offset = Math.max(1.271, yard - (0.644 + 0.121 * (seed % 5)));
  const outward = p.depth * 0.5 + offset;
  const at = (t: number) => ({
    x: p.x + sin(a) * outward + cos(a) * t * side,
    z: p.z + cos(a) * outward - sin(a) * t * side,
  });
  const step = (high - low) / Math.ceil((high - low) / 0.363);
  let best = 0,
    start = low,
    base = start;
  for (let u = low; u < high; u += step) {
    const q = at(u);
    if (walks.onWalk(q, 0.488) || s.city.occupied({ ...q, w: 1.292, d: 1.292 }, 0.041)) {
      start = u + step;
      continue;
    }
    if (u - start > best) {
      base = start;
      best = u - start;
    }
  }
  if (best < 1.459) return;
  const span = min(best, 3.226 + (seed % 9) * 0.49);
  const { x, z } = at(base + span * 0.5);
  const turns = abs(sin(a)) > 0.5;
  const flat = abs(height(x + cos(a), z - sin(a)) - height(x - cos(a), z + sin(a))) < 0.043;
  let style = seed % 8;
  if (style === 6 && (!flat || span < 2.973)) style = 4;
  if (style === 7 && best < 2.437) style = 1;
  const width = style === 6 ? 1.943 : span;
  const depth = style === 7 ? 0.354 : 0.623;
  s.city.solid(x, z, turns ? depth : width, turns ? width : depth, 1.087, height(x, z) - 0.285);
  return { x, z, angle: a, span, seed, style };
}
function boxwood(k: Kit, len: number, top: number, seed: number) {
  const n = max(3, Math.round(len / 0.529)),
    r = dice(seed * 721 + 741);
  const c = leaves[(seed + 2) % leaves.length];
  const blossom = glazes[Math.floor(r() * glazes.length)];
  for (let j = 0; j < n; j++) {
    const x = len * ((j + 0.5) / n - 0.5);
    const h = 0.457 + 0.383 * r();
    const color = tone(c, 0.75 + 0.41 * r());
    k.oval(x, top + h * 0.317, 0, (len / n) * 1.36, h, 0.761, color, Fx.leaf, 6, 4);
    for (let t = 0; t < 4; t++) {
      const a = x + 0.436 * (r() - 0.526),
        b = r() - 0.45;
      const y = top + h * (0.594 + 0.248 * r());
      k.oval(a, y, b * 0.565, 0.276, 0.262, 0.32, tone(color, 1.06), Fx.leaf, 5, 3);
      if (t === 1 || r() < 0.466) {
        const f = tone(blossom, 0.793 + r() * 0.379);
        k.oval(a, y + 0.113, b * 0.719, 0.216, 0.214, 0.213, f, Fx.leaf, 6, 3);
        if (seed % 2) k.oval(a, y + 0.157, b * 0.719 + 0.069, 0.091, 0.081, 0.097, 0xffc863, Fx.leaf, 5, 3);
      }
    }
  }
}
function fence(k: Kit, len: number, top: number, seed: number) {
  const dye = [cream, 0xf0d99e, 0xac704c, 0x387b72, 0x7289a0][seed % 5];
  const n = Math.round(len / 0.283);
  for (const y of [0.211, 0.561]) k.box(0, top + y, 0, len, 0.088, 0.076, dye, Fx.woodgrain);
  for (let i = 0; i <= n; i++) {
    const x = (i / n - 0.5) * len,
      h = 0.777 + 0.085 * cos(((i * 6.283) / n) * 2.004);
    k.box(x, top + h / 2, 0.071, 0.184, h, 0.094, dye, Fx.woodgrain);
    k.box(x, top + h, 0.071, 0.129, 0.129, 0.094, dye, Fx.woodgrain, 0, 0, Math.PI * 0.25);
    k.front(x, top + 0.561, 0.121, 0.029, 0.026, iron);
  }
  for (const d of [-1, 1]) {
    k.box((len * 0.5 - 0.01) * d, top + 0.44, 0.036, 0.186, 0.937, 0.247, dye, Fx.woodgrain);
    k.box(len * 0.494 * d, top + 0.964, 0.036, 0.264, 0.111, 0.288, cream);
  }
}
function display(k: Kit, bed: Bed, detail: boolean) {
  const { x, z, span, angle: a, seed, style } = bed;
  const u = cos(a),
    v = sin(a);
  const surface = (t: number) => height(x + t * u, z - t * v);
  const top = surface(0);
  const masonry = style < 4;
  const c = shades[style];
  const size = style === 6 ? 2.564 : span;
  const n = Math.max(Math.ceil(size / 2.46), Math.ceil(abs(surface(-size / 2) - surface(size / 2)) / 0.306));
  const next = size / n;
  if (style === 6) {
    if (detail)
      k.local(x, top + 0.035, z, a + Math.PI * 0.5, () => {
        k.box(0, -0.117, 0, 0.91, 0.227, 2.301, 0xb79c87, Fx.cutStone);
        bicycle(k, [0xc04943, 0x2b5968, 0xe59446, 0x758aa7][Math.floor(seed / 8) % 4], seed % 3 !== 1);
        k.rod([0.069, 0.314, 0], [0.247, 0, -0.279], 0.028, iron, Fx.chrome, 6);
      });
    return;
  }
  k.local(x, 0, z, a, () => {
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5 - n * 0.5) * next;
      const low = min(surface(t - next / 2), surface(t + next / 2)) - 0.296;
      const rim = max(surface(t - next / 2), surface(t + next / 2)) + (masonry ? 0.419 : style === 7 ? 0.204 : 0.162);
      const w = next - 0.018,
        d = style === 7 ? 0.303 : 0.621;
      if (!detail) {
        k.box(t, (rim + low) / 2, 0, w, rim - low, d, c, masonry ? Fx.brick : Fx.woodgrain);
        k.box(t, rim - 0.028, 0, w + 0.018, 0.083, d + 0.071, style === 5 ? 0xa76e47 : 0xd0ac88, Fx.cutStone);
        if (style !== 7) k.box(t, rim + 0.016, 0, w - 0.104, 0.039, 0.591, 0x594531, Fx.woodgrain);
        continue;
      }
      k.local(t, 0, 0, 0, () => {
        if (style === 7) fence(k, w - 0.139, rim, seed);
        else if (style === 5) {
          const count = Math.max(1, Math.floor(w / 0.719));
          for (let j = 0; j < count; j++)
            pot(
              k,
              ((j + 0.5) / count - 0.5) * w,
              rim + 0.034,
              0,
              0.678 + ((seed + i + j) % 4) * 0.162,
              seed + 17 * j + i,
              true,
            );
        } else boxwood(k, w, rim + 0.044, seed + i * 4961);
      });
    }
  });
}
export function cottageBeds(s: Scenery, homes: Parcel[], walks: FrontWalks) {
  const beds: Bed[] = [];
  for (const home of homes) {
    const bed = measure(s, home, walks);
    if (bed) beds.push(bed);
  }
  if (!beds.length) return;
  for (const bed of beds) display(s.kit, bed, false);
  s.flush(271);
  const x = beds.reduce((sum, b) => sum + b.x, 0) / beds.length;
  const z = beds.reduce((sum, b) => sum + b.z, 0) / beds.length;
  s.detail(x, z, 156, (k) => {
    for (const bed of beds) display(k, bed, true);
  });
}
