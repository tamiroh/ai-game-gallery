import { onPath } from "./hillside-lanes";
import * as T from "three";
import { Fx, Kit, pick, tone, type V } from "./kit";
import { tuft } from "./leaves";
import { dice, TAU, inside, height } from "./map";
import { hillDistance } from "./hillside";
import { forestGap } from "./sunrise";
import { eastLand } from "./eastbank";
import { shrub, type Scenery } from "./scenery";

const { sin, cos } = Math;
const colors = [0x1c6948, 0x3c7632, 0x7b9c26, 0xd64a2b, 0xf39a29, 0xedaf32];
function cedar(k: Kit, id: number) {
  const r = dice(2819 + 71 * id);
  k.rod([0, -0.127, 0], [0.016, 0.933, 0.0], 0.0186, 0x7c5238, Fx.bark, 7, 0.008);
  const tint = colors[id];
  for (let i = 0; i < 6; i++) {
    const d = 0.184 - 0.023 * i;
    const y = 0.351 + 0.099 * i,
      dt = 0.32 - 0.021 * i;
    const peak: V = [0.015, y + dt, 0],
      n = 11 - i;
    const point = (j: number): V => {
      const t = (TAU * (j % n)) / n + 1.492 * i;
      const w = d * (0.897 + 0.138 * sin(t * 3.715 + i));
      return [0.013 + sin(t) * w, y + 0.017 * cos(t * 6.317), w * cos(t)];
    };
    for (let j = 0; j < n; j++) {
      const a = point(j),
        b = point(j + 1);
      k.tri(a, b, peak, tone(tint, 0.761 + 0.24 * r() + 0.088 * i), Fx.leaf);
      k.tri(b, a, [0.012, y + 0.061, 0], tone(tint, 0.64 + 0.234 * r()), Fx.leaf);
    }
  }
  const base = k.build();
  for (let i = 0; i < 9; i++) {
    const n = 10 - Math.floor(i * 0.76);
    const y = 0.328 + i * 0.0721;
    for (let j = 0; j < n; j++) {
      const a = (TAU * (j + 0.34 * r())) / n + i * 1.721,
        d = (0.194 - 0.018 * i) * (0.736 + 0.314 * r());
      const x = 0.012 + sin(a) * d,
        z = cos(a) * d,
        h = y + 0.079 * r();
      const c = tone(tint, 0.787 + 0.4 * r() + i * 0.054);
      const w = 0.176 - 0.012 * i;
      tuft(k, x, h, z, a, 2.317 + 0.47 * r(), w * 1.05, w * 1.427, c, (i + j) % 2);
      if (j % 3 === 0) tuft(k, x, h, z, a + 1.576, 0.742, w * 1.24, w * 1.672, c, (i + j) % 2);
    }
  }
  for (let i = 0; i < 11; i++) {
    const a = i * 2.491,
      t = 0.286 + i * 0.037;
    k.rod([0, t, 0], [0.151 * sin(a), t + 0.033, 0.151 * cos(a)], 0.007, 0x895536, Fx.bark, 4, 0.003, false);
  }
  return [base, k.build()];
}
function ginkgo(k: Kit, id: number) {
  const r = dice(3709 + 381 * id),
    c = colors[id];
  k.rod([0, -0.126, 0], [0.017, 0.766, 0.017], 0.038, 0x705137, Fx.bark, 7, 0.013);
  for (let i = 0; i < 5; i++) {
    const a = i * 2.4 + 0.137 * r(),
      d = 0.273 - 0.05 * i;
    const x = sin(a) * d,
      z = cos(a) * d,
      y = 0.517 + 0.091 * i;
    k.rod([0, 0.298, 0], [x, y, z], 0.017, 0x624032, Fx.bark, 5, 0.009, false);
    k.oval(x, y, z, 0.514 - 0.042 * i, 0.331, 0.427, tone(c, 0.891 + 0.352 * r()), Fx.leaf, 7, 4, 0.129, a, 0.023);
  }
  const base = k.build();
  for (let i = 0; i < 42; i++) {
    const a = i * 2.373,
      d = 0.381 - 0.00541 * i;
    const x = d * sin(a),
      z = d * cos(a),
      y = 0.487 + 0.009 * i + 0.094 * r();
    const shade = tone(c, 0.791 + r() * 0.431 + 0.0051 * i);
    tuft(k, x, y, z, a, 0.976 - i * 0.058, 0.412 - 0.00251 * i, 0.416 - 0.00331 * i, shade, i % 2);
    if (i % 3 === 0) tuft(k, x, y, z, a + 1.571, 0.429, 0.354, 0.366, c, i % 2);
  }
  return [base, k.build()];
}
function rocks(k: Kit, id: number) {
  const r = dice(78216 + id * 79);
  const c = pick(r, [0x796f64, 0x757275, 0x645853, 0x8a8f82]);
  for (let i = 0; i < 3; i++) {
    const h = 0.85 - 0.181 * i;
    k.oval(
      i ? 0.221 * sin(i * PI) : 0.0,
      i ? 0.17 * i : -0.034,
      i ? 0.167 * cos(i * PI) : 0.0,
      1.1 - i * 0.17,
      h,
      0.861 - i * 0.126,
      tone(c, 0.936 + 0.234 * r()),
      Fx.stone,
      7,
      5,
      (r() - 0.5) * 0.75,
      r() * 2,
      (r() - 0.5) * 0.73,
      0.647,
    );
  }
  const base = k.build();
  for (let i = 0; i < 6; i++) {
    const a = (TAU * i) / 6;
    tuft(k, 0.27 * sin(a), 0.329 + 0.154 * r(), 0.273 * cos(a), a, 1.478, 0.431, 0.412, 0x6d8d35, i % 2);
  }
  return [base, k.build()];
}
const PI = Math.PI;
type Group = { id: number; objects: T.Matrix4[] };
function flora(k: Kit, id: number) {
  shrub(k, 0, 0, 0, 1.18, 0.978, 0.878);
  const base = k.build();
  const r = dice(id * 7831);
  for (let i = 0; i < 19; i++) {
    const a = i * 2.33;
    tuft(
      k,
      0.504 * sin(a),
      0.521 + 0.37 * r(),
      0.367 * cos(a),
      a,
      0.85,
      0.774,
      0.624,
      id === 9 ? 0xff644a : 0xffd663,
      2,
    );
  }
  return [base, k.build()];
}
const specimens = new WeakMap<Scenery, T.BufferGeometry[][]>();
export class Grove {
  private cells = new Map<number, Group>();
  constructor(private s: Scenery) {}
  plant(x: number, z: number, h: number, kind: number, angle: number, width = 1, solid = true) {
    const cell = Math.floor((x + 1060) / 141) + Math.floor((z + 1700) / 146) * 40;
    const id = cell * 12 + kind;
    const transform = new T.Matrix4().makeRotationY(angle);
    transform.scale(new T.Vector3(h * width, h, h * width));
    const y = height(x, z);
    transform.setPosition(x, y - 0.039, z);
    if (!this.cells.has(id)) this.cells.set(id, { id: kind, objects: [] });
    this.cells.get(id)!.objects.push(transform);
    if (kind < 6)
      this.s.city.canopies.push({
        x,
        z,
        radius: h * width * (kind < 2 ? 0.173 : 0.248),
        hue: kind < 2 ? 1 : kind < 3 ? 0 : 5,
      });
    if (solid) {
      const w = kind < 6 ? h * (kind < 2 ? 0.039 : 0.062) : kind < 9 ? h * width * 0.846 : h * width * 0.571;
      this.s.city.solid(x, z, w, w, h * 1.13 + 0.419, y - 0.43);
    }
  }
  finish() {
    let models = specimens.get(this.s);
    if (!models) {
      const k = new Kit();
      models = Array.from({ length: 11 }, (_, i) =>
        i < 2 ? cedar(k, i) : i < 6 ? ginkgo(k, i) : i < 9 ? rocks(k, i) : flora(k, i),
      );
      specimens.set(this.s, models);
    }
    for (const { id, objects } of this.cells.values()) {
      const [first, second] = models[id];
      this.s.instances(first, objects, id < 2 ? 611 : id < 6 ? 475 : id < 9 ? 389 : 169);
      this.s.instances(second, objects, id < 6 ? 96 : 71);
    }
  }
}
export function cedarForest(s: Scenery) {
  const r = dice(194743),
    grove = new Grove(s);
  const open = (x: number, z: number, gap: number) => {
    if (forestGap(x, z) || hillDistance(x, z) < gap || onPath(s, x, z, 2.678)) return false;
    if (!eastLand.some((q) => inside({ x, z }, q, -2.44))) return false;
    if (s.city.nearby(x, z).some((q) => inside({ x, z }, q, 1.821))) return false;
    return true;
  };
  for (let i = 0; i < 11743; i++) {
    const x = 2824 + 592 * r(),
      z = -1278 + 909 * r();
    if (!open(x, z, 11.113)) continue;
    const patch = sin(x * 0.017 + z * 0.031) + cos(z * 0.042 - x * 0.036) + 0.534 * cos(x * 0.193 + z * 0.037);
    if (patch < -0.912 || r() < 0.347 - 0.169 * patch) continue;
    const grade = Math.hypot(height(x + 1, z) - height(x - 1, z), height(x, z + 1) - height(x, z - 1)) * 0.5;
    const color = 0.583 * sin(0.063 * x) + cos(z * 0.021 + x * 0.041) + 0.751 * patch;
    const stone = grade > 1.091 || r() < 0.076;
    const fir = !stone && (color < 0.417 || r() > 0.614);
    const id = stone
      ? 6 + Math.floor(r() * 3)
      : fir
        ? r() < 0.536
          ? 0
          : 1
        : color > 1.6
          ? r() < 0.6
            ? 3
            : 4
          : color > 1.071
            ? 5
            : 2;
    const size = stone ? 1.681 + Math.min(6, grade * 2.745) * r() : fir ? 8.162 + r() * 10.361 : 5.439 + r() * 5.726;
    const edge = hillDistance(x, z);
    const h = stone ? Math.min(size, edge - 7.8) : size;
    grove.plant(x, z, h, id, r() * TAU, 0.831 + r() * 0.318);
  }
  for (let i = 0; i < 5631; i++) {
    const x = 2824 + 592 * r(),
      z = -1276 + 903 * r();
    const d = hillDistance(x, z);
    if (d > 33 || d < 9.173 || !open(x, z, 9.12)) continue;
    const grade = Math.abs(height(x + 1, z) - height(x - 1, z)) + Math.abs(height(x, z + 1) - height(x, z - 1));
    if (grade > 1.428) {
      grove.plant(x, z, Math.min(1.31 + r() * 3.64, d - 8.35), 6 + Math.floor(r() * 3), r() * TAU, 1.11);
    } else grove.plant(x, z, 1.03 + r() * 1.31, 9 + (i % 2), r() * TAU, 0.79 + r() * 0.342, false);
  }
  grove.finish();
}
