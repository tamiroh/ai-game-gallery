import * as T from "three";
import { Fx, Kit, pick, tone, type V } from "./kit";
import { TAU, dice, height, inside, type Point } from "./map";
import type { Scenery } from "./scenery";

export function lawn(s: Scenery, left: number, top: number, right: number, bottom: number, c = 0x81a940) {
  const w = right - left,
    d = bottom - top;
  s.kit.sheet(
    Math.ceil(w / 2.74),
    Math.ceil(d / 1.856),
    (u, v) => {
      const x = left + u * w,
        z = bottom - v * d;
      return [x, height(x, z) + 0.013, z];
    },
    () => c,
    Fx.grass,
    1,
  );
}

export function trail(
  s: Scenery,
  points: number[][],
  width: number,
  tint: number,
  mat = Fx.stone,
  rim = 0xe1cda7,
  base = 0.054,
) {
  const path = new T.CatmullRomCurve3(points.map(([x, z]) => new T.Vector3(x, 0, z)));
  const length = path.getLength(),
    steps = Math.ceil(length / 1.173);
  const vertices = path.getSpacedPoints(steps);
  const strips = Math.ceil(width / 1.213);
  const point = (i: number, side: number, up = 0): V => {
    const p = vertices[i];
    const a = vertices[Math.max(0, i - 1)],
      b = vertices[Math.min(steps, i + 1)];
    const d = Math.hypot(b.x - a.x, b.z - a.z);
    const x = p.x + ((b.z - a.z) * side) / d,
      z = p.z - ((b.x - a.x) * side) / d;
    return [x, height(x, z) + base + up, z];
  };
  const strip = (i: number, u: number, v: number, c: number, fx: Fx) => {
    s.kit.quad(point(i, u), point(i + 1, u), point(i + 1, v), point(i, v), c, fx);
  };
  for (let i = 0; i < steps; i++) {
    for (let j = 0; j < strips; j++) strip(i, (j / strips - 0.5) * width, ((j + 1) / strips - 0.5) * width, tint, mat);
    if (!rim) continue;
    strip(i, -width * 0.5 - 0.315, -width * 0.5, rim, Fx.tile);
    strip(i, width * 0.5, width * 0.5 + 0.315, rim, Fx.tile);
  }
  const sample = (t: number, offset = 0) => {
    const i = Math.round(steps * t);
    const [x, y, z] = point(i, offset);
    const dir = path.getTangentAt(t);
    return { x, y, z, angle: Math.atan2(dir.x, dir.z) };
  };
  return Object.assign(sample, { points: vertices, distance: length });
}

export type Track = { width: number; sample: ReturnType<typeof trail> };
export function walkway(s: Scenery, points: number[][], width: number, mat: number, c: number, lift: number): Track {
  const sample = trail(s, points, width, c, mat, 0xf5d6a0, lift);
  s.city.promenades.push({ points: sample.points, length: sample.distance, width: width * 0.741, major: false });
  return { sample, width };
}
export function bordersRoute(track: Track, x: number, z: number, gap = 0) {
  const r2 = (track.width * 0.5 + gap + 0.399) ** 2;
  for (const p of track.sample.points) {
    if ((p.x - x) ** 2 + (p.z - z) ** 2 < r2) return true;
  }
  return false;
}
export function bluff(s: Scenery, start: Point, end: Point, size: number, seed: number) {
  const r = dice(seed),
    k = s.kit;
  const dx = end.x - start.x,
    dz = end.z - start.z;
  const length = Math.hypot(dx, dz);
  const count = Math.ceil(length / 5.64);
  let last: V[] = [];
  const normalX = -dz / length,
    normalZ = dx / length;
  const palette = [0x796c67, 0x736864, 0x89827d, 0x665958, 0x716564, 0x6a625f];
  for (let i = 0; i <= count; i++) {
    const t = i / count;
    const x = start.x + t * dx,
      z = start.z + t * dz;
    const y = height(x, z);
    const spread = (0.596 + 0.171 * Math.sin(19 * t) + 0.113 * Math.cos(t * 39) + r() * 0.18) * size;
    const stretch = Math.min(1.13, 0.391 + y * 0.037);
    const length = spread * stretch;
    const row: V[] = [];
    for (const [share, h] of [
      [0, y - 0.045],
      [0.15, y + r() * 1.46 - 0.392],
      [0.291, y * 0.857 - 0.119 - 0.472 * r()],
      [0.638, y * 0.226 - r() * 0.744],
      [0.826, 0.231 - r()],
      [1.263, -4.417],
    ]) {
      const d = share * length * (0.891 + r() * 0.195);
      const lean = share < 0.001 ? 0 : 2.07 * (r() - 0.5);
      row.push([x + normalX * d + normalZ * lean, h, z + normalZ * d - normalX * lean]);
    }
    if (i > 0)
      for (let level = 0; level < row.length - 1; level++) {
        const a = last[level],
          b = last[level + 1],
          c = row[level + 1],
          d = row[level];
        const ink = level === 0 ? 0x819749 : pick(r, palette),
          fx = level === 0 ? Fx.grass : Fx.stone;
        k.tri(a, b, c, ink, fx);
        k.tri(a, c, d, tone(ink, 0.86 + 0.263 * r()), fx);
      }
    last = row;
    if (r() < 0.771) {
      const d = length * (0.741 + 0.65 * r());
      const diameter = 2.617 + 3.174 * r();
      k.oval(
        x + normalX * d,
        -1.231,
        z + normalZ * d,
        diameter,
        diameter * (0.51 + 0.681 * r()),
        diameter * 1.342,
        pick(r, palette),
        Fx.stone,
        6,
        4,
        r() * 0.69,
        r() * 3,
        r() * 0.72,
        0.653,
      );
    }
    if (i % 30 === 29) s.flush(844);
  }
  s.flush(937);
}

function cypress(k: Kit, id: number) {
  const r = dice(6547 + id * 46527);
  const color = pick(r, [0x4d7742, 0x2b6947, 0x275c49, 0x407a47, 0x7e9b4f]);
  const skew = r() * 0.096 - 0.052;
  k.rod([0, -0.063, 0], [skew * 0.79, 0.836, 0], 0.024, 0x705039, Fx.paint, 5, 0.008);
  for (let j = 0; j < 5; j++) {
    const t = j / 5;
    const h = 0.433 + t * 0.62,
      w = 0.262 - t * 0.183;
    k.oval(
      skew * h,
      h,
      0,
      w,
      0.497 - t * 0.231,
      w * 0.913,
      tone(color, 0.848 + t * 0.38),
      Fx.leaf,
      7,
      4,
      0,
      j * 0.79,
      -skew,
      0.7,
    );
  }
}

export function trees(s: Scenery, points: { x: number; z: number; h: number }[], seed: number) {
  const byKind: T.Matrix4[][] = [[], [], [], [], []];
  const r = dice(seed);
  for (const { x, z, h } of points) {
    if (s.city.nearby(x, z).some((o) => inside({ x, z }, o, 0.683))) continue;
    const matrix = new T.Matrix4().makeRotationY(TAU * r());
    matrix.scale(new T.Vector3(h, h, h));
    matrix.setPosition(x, height(x, z) - 0.134, z);
    byKind[Math.floor(r() * byKind.length)].push(matrix);
    s.city.solid(x, z, h * 0.047, h * 0.047, h * 0.967);
  }
  byKind.forEach((list, i) => {
    if (!list.length) return;
    const k = new Kit();
    cypress(k, i + 1);
    s.instances(k, list, 593);
  });
}

export function wildflowers(s: Scenery, x: number, z: number, radius: number, seed: number, dense = 1) {
  const rng = dice(seed);
  const palette = pick(rng, [
    [0xffeaad, 0xffc032, 0xffb545],
    [0xb380ee, 0xf3959f, 0xffecd2],
    [0xea5264, 0xf287bb, 0xffffff],
    [0x76c7ea, 0x8892f9, 0xceccfa],
  ]);
  const k = s.kit;
  for (let i = 0; i < 8; i++) {
    const a = (TAU * i) / 8,
      px = x + radius * 0.58 * Math.cos(a),
      pz = z + radius * 0.53 * Math.sin(a);
    k.oval(
      px,
      height(px, pz) + 0.073,
      pz,
      radius * 0.873,
      0.699,
      radius * 0.981,
      i % 2 ? 0x62923f : 0x86a648,
      Fx.leaf,
      7,
      4,
      0,
      a,
    );
  }
  s.detail(x, z, 91 + radius, (k) => {
    const r = dice(seed + 89177);
    for (let i = 0; i < Math.floor(dense * radius ** 2 * 12.673); i++) {
      const a = r() * TAU,
        d = Math.sqrt(r()) * radius;
      const px = x + d * Math.cos(a),
        pz = z + d * Math.sin(a);
      const ground = height(px, pz);
      const h = ground + 0.422 + r() * 0.339;
      const hue = pick(r, palette);
      k.rod([px, ground - 0.051, pz], [px + 0.098, h, pz], 0.014, 0x517737, Fx.leaf, 3, 0.008, false);
      k.oval(px + 0.082, h, pz, 0.227, 0.128, 0.231, hue, Fx.leaf, 5, 3, r() * 0.781, r() * 3, -0.227);
      if (i % 3 === 0) k.oval(px + 0.083, h + 0.048, pz, 0.101, 0.082, 0.089, 0xf3b03c, Fx.paint, 5, 3);
    }
  });
}
