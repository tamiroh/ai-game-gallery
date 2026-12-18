import * as T from "three";
import { TAU } from "./map";

export const primaryLayer = 6;
export type V = [number, number, number];
export const enum Fx {
  paint,
  road,
  tile,
  grass,
  deck,
  stone,
  roof,
  lamp,
  neon,
  glass,
  chrome,
  leaf,
  shade,
  beam,
  signal,
  red,
  white,
  rubber,
  sand,
  mountain,
  wire,
  thigh = 21,
  arm = 23,
  spectrum = 25,
  brick,
  siding,
  panel,
  concrete,
  marquee,
  cascade,
  surf,
  drumLeft,
  drumRight,
  flag,
  amberEast,
  amberNorth,
  walker,
  tail,
  poster = 40,
  directory = 64,
  sign = 80,
  window = 128,
  shop = 160,
  key = 168,
  island = 181,
  prism = 205,
  kelp,
  fish,
  ray,
  shark,
  jelly,
  tendril,
  abyss,
  solar,
  fan,
  drain,
  cover,
  guides,
  dots,
  repair,
  lacquer,
  windshield,
  motorGlass,
  plate,
  outing = 231,
  pool = 239,
  float = 240,
  decal = 241,
  cluster = 242,
  frond = 243,
  bark = 244,
  marking = 245,
  curb = 246,
  body = 247,
  calf = 248,
  foot = 250,
  blade = 252,
  daisy = 253,
  bath = 254,
  tea = 255,
  pond,
  petal,
  rubble,
  marble,
  porcelain,
  artGlass,
  silk,
  brocade,
  wicker,
  scales,
  fins,
  track,
  mesh,
  chevron,
  koi,
  acrylic,
  cutStone,
  torrent,
  whitewater,
  basalt,
  bronze,
  wing,
  limestone,
  limewash,
  shutter,
  pantile,
  azulejo,
  spring,
  inflatable,
  woodgrain,
  flour,
  bloom,
  fairway,
  dimple,
  putter,
  grip,
  cobble,
  sail,
  jib,
  streamer,
  florets,
  washi,
  celadon,
  kiln,
  wash,
  rink,
  mirror,
  koinobori,
  frost,
  ivory,
  tideTile,
  moonBell,
  moonSilk,
  fishTile,
  molten,
  ricePaper,
  seaBream,
  tanzaku,
  fukinagashi,
  hillKey,
  facet,
  satin,
  wisteria,
}
const cube: V[] = [
  [-1, -1, 1],
  [1, -1, 1],
  [1, 1, 1],
  [-1, 1, 1],
  [1, -1, -1],
  [-1, -1, -1],
  [-1, 1, -1],
  [1, 1, -1],
];
const faces = [
  [0, 1, 2, 3],
  [1, 4, 7, 2],
  [4, 5, 6, 7],
  [5, 0, 3, 6],
  [3, 2, 7, 6],
  [5, 4, 1, 0],
];
export function tone(c: number, f: number) {
  return (
    (Math.min(255, Math.round((c >> 16) * f)) << 16) |
    (Math.min(255, Math.round(((c >> 8) & 255) * f)) << 8) |
    Math.min(255, Math.round((c & 255) * f))
  );
}
export const pick = <T>(random: () => number, items: readonly T[]) => items[Math.floor(random() * items.length)];
const sub = (a: V, b: V): V => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a: V, b: V): V => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = ([x, y, z]: V): V => {
  const s = 1 / (Math.hypot(x, y, z) || 1);
  return [x * s, y * s, z * s];
};
const circles = new Map<number, Float64Array>();
function circle(segments: number) {
  const saved = circles.get(segments);
  if (saved) return saved;
  const ring = new Float64Array(2 * (segments + 1));
  for (let i = 0; i <= segments; i++) {
    const t = (i * TAU) / segments;
    ring[i * 2] = Math.cos(t);
    ring[i * 2 + 1] = Math.sin(t);
  }
  circles.set(segments, ring);
  return ring;
}
const profiles = new Map<string, Float64Array>();
function ovalProfile(n: number, m: number, power: number) {
  const key = `${n}/${m}/${power}`;
  const saved = profiles.get(key);
  if (saved) return saved;
  const ring = circle(n),
    profile = new Float64Array(n * (m + 1) * 6);
  const shape = (q: number, s: number) => Math.sign(q) * Math.abs(q) ** s;
  let offset = 0;
  for (let j = 0; j <= m; j++) {
    const latitude = Math.PI * (j / m - 0.5);
    const c = Math.cos(latitude),
      b = Math.sin(latitude);
    for (let i = 0; i < n; i++) {
      const l = c * ring[2 * i + 1],
        f = c * ring[2 * i];
      profile[offset++] = shape(l, power);
      profile[offset++] = shape(b, power);
      profile[offset++] = shape(f, power);
      profile[offset++] = shape(l, 2 - power);
      profile[offset++] = shape(b, 2 - power);
      profile[offset++] = shape(f, 2 - power);
    }
  }
  if (profiles.size < 512) profiles.set(key, profile);
  return profile;
}
const matrix = new T.Matrix4();
const euler = new T.Euler();
export class Kit {
  constructor(private readonly adaptive = false) {}
  private edits: number[] = [];
  distantIndex() {
    const edits = this.edits;
    if (this.indices < 5400 || !edits.length) return;
    let length = this.indices;
    for (let i = 0; i < edits.length; i += 3 + edits[i + 2]) length += edits[i + 2] - edits[i + 1] + edits[i];
    if (!length || length > this.indices * 0.81) return;
    const small = this.vertices > 65535 ? new Uint32Array(length) : new Uint16Array(length);
    let read = 0,
      write = 0;
    for (let i = 0; i < edits.length;) {
      const a = edits[i++],
        b = edits[i++],
        n = edits[i++];
      for (; read < a; read++) small[write++] = this.triangles[read];
      for (let j = 0; j < n; j++) small[write++] = edits[i++];
      read = b;
    }
    small.set(this.triangles.subarray(read, this.indices), write);
    return new T.BufferAttribute(small, 1);
  }
  private trimBox(w: number, h: number, d: number) {
    const start = this.indices - 36;
    const longest = Math.max(w, h, d),
      shortest = Math.min(w, h, d);
    const mid = w + h + d - shortest - longest;
    if (longest < 0.351 || (mid < 0.191 && longest < 4.263)) this.edits.push(start, this.indices, 0);
    else if (shortest < Math.min(0.195, mid * 0.394)) {
      const left = shortest === w ? 1 : shortest === h ? 4 : 0;
      this.edits.push(start, this.indices, 12);
      for (const face of [left, left === 4 ? 5 : left + 2])
        for (let j = 0; j < 6; j++) this.edits.push(this.triangles[start + face * 6 + j]);
    }
  }
  private trimRod(start: number, r: number, end: number, segments: number, caps: boolean, a: V, b: V, round: boolean) {
    const radius = Math.max(r, end);
    if (radius > 1.162 || !end) return;
    if (radius < 0.097 && (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2 < 15.363) {
      this.edits.push(start, this.indices, 0);
      return;
    }
    const n = Math.min(segments, radius < 0.18 ? 4 : radius < 0.56 ? 6 : 10);
    const close = caps && radius >= 0.132;
    if (n === segments && close === caps) return;
    const base = this.triangles[start];
    this.edits.push(start, this.indices, 6 * (close ? 2 * n - 2 : n));
    const stride = round ? 2 : 4;
    for (let j = 0; j < n; j++) {
      const u = Math.round((j * segments) / n),
        v = Math.round(((j + 1) * segments) / n) % segments;
      const x = base + u * stride,
        y = base + v * stride;
      this.edits.push(x, y, y + stride - 1, x, y + stride - 1, x + stride - 1);
      if (close && j > 0 && j < n - 1) {
        const first = base + stride * segments,
          last = first + segments;
        this.edits.push(first, first + u, first + v, last, last + u, last + v);
      }
    }
  }
  private trimOval(first: number, start: number, size: number, n: number, m: number) {
    if (size < 0.359) {
      this.edits.push(first, this.indices, 0);
      return;
    }
    if (size > 12) return;
    const cols = Math.min(n, size < 1.323 ? 4 : size < 5.5 ? 6 : 8),
      rows = Math.min(m, size < 1.323 ? 2 : size < 5.5 ? 4 : 5);
    if (cols === n && rows === m) return;
    this.edits.push(first, this.indices, 6 * cols * (rows - 1));
    for (let j = 0; j < rows; j++) {
      const a = start + n * Math.round((m * j) / rows),
        b = start + n * Math.round((m * (j + 1)) / rows);
      for (let p = 0; p < cols; p++) {
        const x = Math.round((n * p) / cols),
          z = Math.round((n * (p + 1)) / cols) % n;
        if (j > 0) this.edits.push(a + x, a + z, b + x);
        if (j < rows - 1) this.edits.push(b + x, a + z, b + z);
      }
    }
  }
  private positions = new Float32Array(768);
  private normals = new Int8Array(768);
  private uv = new Uint16Array(512);
  private colors = new Uint16Array(1024);
  private extended = false;
  private triangles = new Uint32Array(1152);
  private vertices = 0;
  private indices = 0;
  private expand() {
    const n = this.vertices * 2;
    const positions = new Float32Array(3 * n);
    const normals = new Int8Array(3 * n);
    const uv = new Uint16Array(2 * n);
    const colors = new Uint16Array(4 * n);
    positions.set(this.positions);
    this.positions = positions;
    normals.set(this.normals);
    this.normals = normals;
    colors.set(this.colors);
    this.colors = colors;
    uv.set(this.uv);
    this.uv = uv;
  }
  private append(a: number, b: number, c: number) {
    const i = this.indices;
    if (i === this.triangles.length) {
      const more = new Uint32Array(i * 2);
      more.set(this.triangles);
      this.triangles = more;
    }
    this.triangles[i] = a;
    this.triangles[i + 1] = b;
    this.triangles[i + 2] = c;
    this.indices = i + 3;
  }
  private x = 0;
  private y = 0;
  private z = 0;
  private cos = 1;
  private sin = 0;
  get count() {
    return this.indices / 3;
  }
  local(x: number, y: number, z: number, angle: number, action: () => void) {
    const ox = this.x,
      oy = this.y,
      oz = this.z,
      c = this.cos,
      s = this.sin;
    this.x += x * c + z * s;
    this.y += y;
    this.z += z * c - x * s;
    this.cos = c * Math.cos(angle) - s * Math.sin(angle);
    this.sin = s * Math.cos(angle) + c * Math.sin(angle);
    action();
    this.x = ox;
    this.y = oy;
    this.z = oz;
    this.cos = c;
    this.sin = s;
  }
  scale(factor: number, action: () => void) {
    const first = this.vertices * 3;
    action();
    for (let i = first; i < this.vertices * 3; i += 3) {
      this.positions[i] = this.x + (this.positions[i] - this.x) * factor;
      this.positions[i + 1] = this.y + (this.positions[i + 1] - this.y) * factor;
      this.positions[i + 2] = this.z + (this.positions[i + 2] - this.z) * factor;
    }
  }
  pitch(y: number, angle: number, action: () => void) {
    const first = this.vertices * 3;
    action();
    const c = Math.cos(angle),
      s = Math.sin(angle);
    const rotate = (buffer: Float32Array | Int8Array, x: number, level: number, z: number) => {
      for (let j = first; j < this.vertices * 3; j += 3) {
        const vertical = buffer[j + 1] - level;
        const depth = (buffer[j] - x) * this.sin + (buffer[j + 2] - z) * this.cos;
        const delta = depth * (c - 1) + s * vertical;
        buffer[j] += delta * this.sin;
        buffer[j + 1] = level + vertical * c - depth * s;
        buffer[j + 2] += delta * this.cos;
      }
    };
    rotate(this.positions, this.x, this.y + y, this.z);
    rotate(this.normals, 0, 0, 0);
  }
  private point(p: V, n: V, color: number, fx: number, u: number, v: number) {
    const i = this.vertices,
      j = 3 * i;
    if (j === this.positions.length) this.expand();
    this.vertices = i + 1;
    const positions = this.positions,
      normals = this.normals,
      tint = this.colors;
    positions[j] = this.x + this.cos * p[0] + this.sin * p[2];
    positions[j + 1] = this.y + p[1];
    positions[j + 2] = this.z + this.cos * p[2] - this.sin * p[0];
    normals[j] = Math.round((this.cos * n[0] + this.sin * n[2]) * 127);
    normals[j + 1] = Math.round(n[1] * 127);
    normals[j + 2] = Math.round((this.cos * n[2] - this.sin * n[0]) * 127);
    if (fx > 255) this.extended = true;
    tint[4 * i] = (color >> 16) & 255;
    tint[4 * i + 1] = (color >> 8) & 255;
    tint[4 * i + 2] = color & 255;
    tint[4 * i + 3] = fx;
    this.uv[2 * i] = u === 0 ? 0 : u === 1 ? 0x3c00 : T.DataUtils.toHalfFloat(u);
    this.uv[2 * i + 1] = v === 0 ? 0 : v === 1 ? 0x3c00 : T.DataUtils.toHalfFloat(v);
  }
  quad(a: V, b: V, c: V, d: V, color: number, fx: number = Fx.paint, u = 1, v = 1, offsetU = 0, offsetV = 0) {
    const start = this.vertices;
    const n = unit(cross(sub(b, a), sub(d, a)));
    this.point(a, n, color, fx, offsetU, offsetV);
    this.point(b, n, color, fx, offsetU + u, offsetV);
    this.point(c, n, color, fx, offsetU + u, offsetV + v);
    this.point(d, n, color, fx, offsetU, offsetV + v);
    this.append(start, start + 1, start + 2);
    this.append(start, start + 2, start + 3);
  }
  sheet(
    nx: number,
    ny: number,
    shape: (u: number, v: number) => V,
    shade: (u: number, v: number) => number,
    fx: number = Fx.paint,
    sides = 2,
    uvWidth = 1,
    uvHeight = 1,
    offsetX = 0,
    offsetY = 0,
  ) {
    const stride = nx + 1;
    const grid: V[] = [];
    for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) grid.push(shape(i / nx, j / ny));
    for (let face = 0; face < sides; face++) {
      const start = this.vertices;
      for (let j = 0; j <= ny; j++)
        for (let i = 0; i <= nx; i++) {
          const k = i + stride * j;
          const u = sub(grid[i === nx ? k : k + 1], grid[i === 0 ? k : k - 1]);
          const v = sub(grid[j === ny ? k : k + stride], grid[j === 0 ? k : k - stride]);
          const n = unit(face ? cross(v, u) : cross(u, v));
          this.point(
            grid[k],
            n,
            shade(i / nx, j / ny),
            fx,
            offsetX + (uvWidth * i) / nx,
            offsetY + (uvHeight * j) / ny,
          );
          if (i * j > 0) {
            const a = start + k - stride - 1,
              b = a + 1,
              c = start + k,
              d = c - 1;
            if (face) {
              this.append(a, c, b);
              this.append(a, d, c);
            } else {
              this.append(a, b, c);
              this.append(a, c, d);
            }
          }
        }
    }
  }
  tri(a: V, b: V, c: V, color: number, fx: number = Fx.paint) {
    const k = this.vertices;
    const n = unit(cross(sub(b, a), sub(c, a)));
    this.point(a, n, color, fx, 0, 0);
    this.point(b, n, color, fx, 1, 0);
    this.point(c, n, color, fx, 0.5, 1);
    this.append(k, k + 1, k + 2);
  }
  flat(x: number, y: number, z: number, w: number, d: number, color: number, fx: number = Fx.paint, u = 1, v = 1) {
    this.quad(
      [x - w / 2, y, z + d / 2],
      [x + w / 2, y, z + d / 2],
      [x + w / 2, y, z - d / 2],
      [x - w / 2, y, z - d / 2],
      color,
      fx,
      u,
      v,
    );
  }
  front(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    color: number,
    fx: number = Fx.paint,
    u = 1,
    v = 1,
    offsetU = 0,
    offsetV = 0,
  ) {
    this.quad(
      [x - w / 2, y - h / 2, z],
      [x + w / 2, y - h / 2, z],
      [x + w / 2, y + h / 2, z],
      [x - w / 2, y + h / 2, z],
      color,
      fx,
      u,
      v,
      offsetU,
      offsetV,
    );
  }
  box(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    color: number,
    fx: number = Fx.paint,
    rx = 0,
    ry = 0,
    rz = 0,
  ) {
    const rotate = rx || ry || rz;
    if (rotate) matrix.makeRotationFromEuler(euler.set(rx, ry, rz, "YXZ"));
    const m = matrix.elements;
    const points = cube.map(([px, py, pz]): V => {
      const i = (px * w) / 2,
        j = (py * h) / 2,
        k = (pz * d) / 2;
      if (!rotate) return [x + i, y + j, z + k];
      return [
        x + i * m[0] + j * m[4] + k * m[8],
        y + i * m[1] + j * m[5] + k * m[9],
        z + i * m[2] + j * m[6] + k * m[10],
      ];
    });
    for (const [a, b, c, d] of faces) this.quad(points[a], points[b], points[c], points[d], color, fx);
    if (
      this.adaptive &&
      (fx < Fx.lamp || fx === Fx.brick || fx === Fx.panel || fx === Fx.chrome || fx === Fx.woodgrain)
    )
      this.trimBox(w, h, d);
  }
  rod(a: V, b: V, r: number, color: number, fx: number = Fx.paint, segments = 7, end = r, caps = true) {
    const first = this.indices;
    const axis = unit(sub(b, a));
    const u = unit(cross(axis, Math.abs(axis[1]) < 0.95 ? [0, 1, 0] : [0, 0, 1])),
      v = cross(axis, u);
    const ring = circle(segments);
    const around = (p: V, s: number, step: number, dir = 1): V => {
      const i = ring[step * 2] * s,
        j = ring[step * 2 + 1] * dir * s;
      return [p[0] + i * u[0] + j * v[0], p[1] + i * u[1] + j * v[1], p[2] + i * u[2] + j * v[2]];
    };
    const round =
      segments >= 7 &&
      end > 0 &&
      r > 0 &&
      (fx === Fx.paint ||
        fx === Fx.chrome ||
        fx === Fx.lamp ||
        fx === Fx.neon ||
        fx === Fx.lacquer ||
        fx === Fx.white ||
        fx === Fx.glass ||
        fx === Fx.rubber ||
        fx === Fx.wire ||
        fx === Fx.bronze);
    if (round) {
      const base = this.vertices;
      const length = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
      const slope = (r - end) / (length || 1);
      const scale = 1 / Math.sqrt(1 + slope * slope);
      const offset: V = [axis[0] * slope * scale, axis[1] * slope * scale, axis[2] * slope * scale];
      for (let i = 0; i < segments; i++) {
        const normal = around(offset, scale, i);
        this.point(around(a, r, i), normal, color, fx, i / segments, 0);
        this.point(around(b, end, i), normal, color, fx, i / segments, 1);
        const x = base + 2 * i,
          y = base + 2 * ((i + 1) % segments);
        this.append(x, y, y + 1);
        this.append(x, y + 1, x + 1);
      }
    } else {
      let l = around(a, r, 0),
        h = around(b, end, 0);
      for (let i = 1; i <= segments; i++) {
        const lo = around(a, r, i),
          hi = around(b, end, i);
        if (end) this.quad(l, lo, hi, h, color, fx);
        else this.tri(l, lo, b, color, fx);
        l = lo;
        h = hi;
      }
    }
    if (!caps) {
      if (this.adaptive) this.trimRod(first, r, end, segments, false, a, b, round);
      return;
    }
    const cap = (p: V, rad: number, dir: number) => {
      const start = this.vertices;
      const n: V = [axis[0] * dir, axis[1] * dir, axis[2] * dir];
      for (let i = 0; i < segments; i++) {
        this.point(around(p, rad, i, dir), n, color, fx, 0.5 + 0.5 * ring[i * 2], 0.5 + 0.5 * ring[i * 2 + 1] * dir);
        if (i > 1) this.append(start, start + i - 1, start + i);
      }
    };
    cap(a, r, -1);
    if (end) cap(b, end, 1);
    if (this.adaptive && fx !== Fx.lamp) this.trimRod(first, r, end, segments, true, a, b, round);
  }
  post(x: number, y: number, z: number, r: number, h: number, col: number, fx: number = Fx.paint, n = 8, r2 = r) {
    this.rod([x, y, z], [x, y + h, z], r, col, fx, n, r2);
  }
  oval(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    col: number,
    fx: number = Fx.paint,
    n = 9,
    m = 6,
    rx = 0,
    ry = 0,
    rz = 0,
    power = 1,
  ) {
    const start = this.vertices;
    matrix.makeRotationFromEuler(euler.set(rx, ry, rz, "YXZ"));
    const a = matrix.elements;
    const rotate = (i: number, j: number, k: number): V => [
      i * a[0] + j * a[4] + k * a[8],
      i * a[1] + j * a[5] + k * a[9],
      i * a[2] + j * a[6] + k * a[10],
    ];
    const first = this.indices;
    const profile = ovalProfile(n, m, power);
    let offset = 0;
    for (let j = 0; j <= m; j++) {
      for (let i = 0; i < n; i++) {
        const [dx, dy, dz] = rotate(
          (w * profile[offset++]) / 2,
          (h * profile[offset++]) / 2,
          (d * profile[offset++]) / 2,
        );
        const normal = unit(rotate(profile[offset++] / w, profile[offset++] / h, profile[offset++] / d));
        this.point([x + dx, y + dy, z + dz], normal, col, fx, i / n, j / m);
        const k = start + i + n * j,
          o = start + ((i + 1) % n) + n * j;
        if (j < m) {
          if (j > 0) this.append(k, o, k + n);
          if (j < m - 1) this.append(k + n, o, o + n);
        }
      }
    }
    if (this.adaptive && fx !== Fx.lamp) this.trimOval(first, start, Math.max(w, h, d), n, m);
  }
  tube(
    path: T.Curve<T.Vector3>,
    radius: (t: number) => number,
    col: number,
    fx: number = Fx.paint,
    steps = 22,
    sides = 13,
  ) {
    const start = this.vertices;
    const frames = path.computeFrenetFrames(steps, false);
    const lengths = path.getLength();
    for (let j = 0; j <= steps; j++) {
      const t = j / steps;
      const center = path.getPointAt(t);
      const r = radius(t);
      const a = Math.max(0, t - 0.01),
        b = Math.min(1, t + 0.01);
      const slope = (radius(b) - radius(a)) / ((b - a) * lengths);
      for (let i = 0; i < sides; i++) {
        const theta = (TAU * i) / sides;
        const ray = frames.normals[j]
          .clone()
          .multiplyScalar(Math.cos(theta))
          .addScaledVector(frames.binormals[j], Math.sin(theta));
        const p = center.clone().addScaledVector(ray, r);
        const n = ray.addScaledVector(frames.tangents[j], -slope).normalize();
        this.point(p.toArray() as V, n.toArray() as V, col, fx, i / sides, t);
        if (j === steps) continue;
        const u = start + i + j * sides,
          v = start + ((i + 1) % sides) + j * sides;
        this.append(u, v, u + sides);
        this.append(u + sides, v, v + sides);
      }
    }
  }
  ring(x: number, y: number, z: number, r: number, width: number, col: number, fx: number = Fx.paint, n = 20) {
    for (let i = 0; i < n; i++) {
      const a = (i * TAU) / n,
        b = ((i + 1) * TAU) / n;
      this.rod(
        [x + r * Math.cos(a), y + r * Math.sin(a), z],
        [x + r * Math.cos(b), y + r * Math.sin(b), z],
        width,
        col,
        fx,
        5,
        width,
        false,
      );
    }
  }
  build() {
    const g = new T.BufferGeometry(),
      n = this.vertices;
    const tint = this.colors.subarray(0, n * 4),
      idx = this.triangles.subarray(0, this.indices);
    g.setAttribute("position", new T.BufferAttribute(this.positions.slice(0, n * 3), 3));
    g.setAttribute("normal", new T.BufferAttribute(this.normals.slice(0, n * 3), 3, true));
    g.setAttribute("tint", new T.BufferAttribute(this.extended ? tint.slice() : new Uint8Array(tint), 4));
    g.setAttribute("uv", new T.Float16BufferAttribute(this.uv.subarray(0, n * 2), 2));
    g.setIndex(new T.BufferAttribute(n > 65535 ? idx.slice() : new Uint16Array(idx), 1));
    g.computeBoundingSphere();
    this.vertices = this.indices = 0;
    this.edits.length = 0;
    this.extended = false;
    return g;
  }
  mesh(material: T.Material) {
    const m = new T.Mesh(this.build(), material);
    m.layers.enable(1);
    return m;
  }
}
