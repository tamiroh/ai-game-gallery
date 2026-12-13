import * as T from "three";
import { Kit, type V } from "../kit";
import { clamp, dice, dist, type Point } from "../map";
import { type Memory, type Reel, spins } from "./memory";

const { cos, sin, min, max, sqrt, abs } = Math;

export enum Ink {
  echo = 254,
  shine = 305,
  luminous,
  strip,
  halo,
  plasma,
  eye,
  glint,
  black,
  asphalt,
  wet,
  wall,
  skyline,
  grille,
  ceiling,
  carpet,
  paper,
  record,
  noise,
  mirror,
  water,
  screen,
  painted,
  rainbow,
  trail,
  tunnel,
  portal,
  dots,
  mosaic,
  ripple,
  bark,
  wisp,
  scale,
  signal,
  turf,
  tunnelLight,
  windows,
  pattern,
  cloud,
  glass,
  bricks,
  dust,
  skin,
  iris,
  neon,
  shore,
  thread,
  checker,
  hand,
  cloth,
  staticHole,
  emulsion,
  fan,
  pulse,
  blades,
  mask,
  reveal,
  gone,
  flying,
  slate,
  lacquer,
  porcelain,
  circuit,
  testCard,
  bars,
  moth,
  mothTail,
  rain,
  ringlet,
  snow,
  frost,
  cetacean,
  pleats,
  barnacles,
  spot,
  damask,
  runner,
  misted,
  lantern,
  tassel,
  stalls,
  foil,
  gilt,
  passenger,
  planet,
  arcade,
  photo = 512,
  cutout = 576,
  billboard = 640,
  negative = 704,
  goods = 768,
}

export interface Air {
  zenith: number;
  horizon: number;
  fog: number;
  ground: number;
  skylight: number;
  beam: number;
  tint: number;
  sun: number;
  source: V;
  reach: number;
  sunSize: number;
  moon: number;
  field: number;
  haze: number;
  shimmer: number;
  shine: number;
  warmth: number;
  grain: number;
  reflection?: number;
  current: number;
  style: number;
  motes: number;
  channel: number;
  drift: number;
}
export function weather(options: Partial<Air> = {}): Air {
  return {
    zenith: 0x100e2b,
    horizon: 0xe24437,
    fog: 0x9b3240,
    ground: 0x140b20,
    skylight: 0x6472a2,
    beam: 0xf86a3e,
    tint: 0xffbd8d,
    sun: 0xff9e59,
    source: [0.4, 0.208, -1],
    reach: 154,
    sunSize: 0.155,
    moon: 0.82,
    field: 0.45,
    haze: 0.47,
    shimmer: 0.59,
    shine: 0.64,
    warmth: 1,
    grain: 1,
    current: 0.85,
    style: 0,
    motes: 0.77,
    channel: 0,
    drift: 0,
    ...options,
  };
}

export type Pose = Point & { yaw: number; pitch?: number; y?: number };
export type Eye = Required<Omit<Pose, "under">> & { step: number; pace: number; lean: number; fov: number };
export type Listener = {
  p: Eye;
  age: number;
  t: number;
  dt: number;
  focus: number;
  move: number;
  motion: number;
  beckon: boolean;
  cut: (to: Reel, via?: string) => void;
  sound: (kind: Sfx, x?: number, z?: number, pitch?: number, level?: number) => void;
  hear: (id: number) => void;
  mark: (id: number) => void;
  save: () => void;
  send: () => void;
  whisper: (text: string, length?: number) => void;
  wake: () => void;
  complete: () => void;
};
export type Sfx =
  | "bell"
  | "hush"
  | "tone"
  | "step"
  | "bump"
  | "back"
  | "sing"
  | "clack"
  | "lift"
  | "splash"
  | "glass"
  | "wing"
  | "drip"
  | "plop"
  | "train"
  | "vowel"
  | "chorus"
  | "chord"
  | "paper"
  | "stamp"
  | "coo"
  | "horn"
  | "box"
  | "spark"
  | "wire"
  | "scanner"
  | "knock"
  | "hinge"
  | "lure"
  | "cat"
  | "toll"
  | "whistle"
  | "shutter";
export interface Door extends Point {
  radius: number;
  to: Reel;
  via?: string;
  inside?: (a: Listener) => boolean;
}
export type Note = Point & {
  radius: number;
  title: string | ((a: Listener) => string);
  use: (a: Listener) => void;
  ready?: (a: Listener) => boolean;
};
export type Lamp = { x: number; y: number; z: number; radius: number; color: number; gain: number; beat: number };
export type Emitter = Point & {
  key: number;
  radius: number;
  gain: number;
  voice: "reed" | "breath" | "tube" | "motor" | "hiss" | "bell" | "hum" | "swell" | "pulse";
};
type Solid = Point & { w: number; d: number; c: number; s: number; active?: () => boolean; radius: number };
export type Survey = (x: number, z: number, previous: number) => number;
type Draw = (k: Kit) => void;
type Paint = (c: CanvasRenderingContext2D, w: number, h: number) => void;
type Page = "photo" | "cutout" | "billboard" | "negative" | "goods";
const atlasRow = 8,
  atlasCol = 8,
  edge = 2048;
export class Signs {
  private keys = new Map<string, number>();
  private canvas = document.createElement("canvas");
  private ctx: CanvasRenderingContext2D;
  texture: T.CanvasTexture;
  constructor() {
    this.canvas.width = this.canvas.height = edge;
    this.ctx = this.canvas.getContext("2d")!;
    this.texture = new T.CanvasTexture(this.canvas);
    this.texture.anisotropy = 4;
  }
  tile(key: string, paint: Paint, style: Page = "photo") {
    const old = this.keys.get(key);
    if (old !== undefined) return old + Ink[style];
    const id = this.keys.size;
    if (id >= atlasCol * atlasRow) throw Error("No more space on this roll");
    this.keys.set(key, id);
    this.retouch(key, paint);
    return id + Ink[style];
  }
  retouch(key: string, paint: Paint) {
    const id = this.keys.get(key);
    if (id === undefined) return;
    const w = edge / atlasCol,
      h = edge / atlasRow;
    const c = this.ctx;
    c.save();
    c.translate((id % atlasCol) * w, Math.floor(id / atlasCol) * h);
    c.beginPath();
    c.rect(0, 0, w, h);
    c.clip();
    paint(c, w, h);
    c.restore();
    this.texture.needsUpdate = true;
  }
  dispose() {
    this.keys.clear();
    this.texture.dispose();
    this.canvas.width = this.canvas.height = 1;
  }
}

export class Stage {
  scene = new T.Scene();
  signs = new Signs();
  k = new Kit();
  walls: Solid[] = [];
  lights: Lamp[] = [];
  notes: Note[] = [];
  doors: Door[] = [];
  emitters: Emitter[] = [];
  actions: ((a: Listener) => void)[] = [];
  marks: Point[] = [];
  readonly waves = Array.from({ length: 8 }, () => new T.Vector4(0, 0, -100, 0));
  private nextWave = 0;
  ripple(x: number, z: number, t: number, strength = 1) {
    this.waves[this.nextWave].set(x, z, t, strength);
    this.nextWave = (this.nextWave + 1) % this.waves.length;
  }
  tapes: ReadonlySet<number> = new Set();
  playing?: Point & { id: number };
  rng: () => number;
  spawn: Pose = { x: 0, z: 0, yaw: 0 };
  air = weather();
  floor: Survey = () => 0;
  steps: "step" | "splash" | "clack" | "hush" | "plop" = "step";
  stride = 1;
  aspect = 1;
  flying = false;
  seated = false;
  portrait = false;
  feed?: { camera: T.PerspectiveCamera; cast: T.Object3D; mix: number };
  visit: number;
  private startPoints = new Map<string, Pose>();
  private geometries = new Set<T.BufferGeometry>();
  private groups = new Set<T.InstancedMesh>();
  private effects = new Set<T.Material>();
  constructor(
    readonly reel: Reel,
    readonly from: string,
    readonly memory: Memory,
    public material: T.Material,
    seed: number,
  ) {
    this.rng = dice(seed);
    this.visit = spins(memory, reel);
  }
  arrival(from: string, x: number, z: number, yaw: number, pitch = 0) {
    this.startPoints.set(from, { x, z, yaw, pitch });
  }
  get first() {
    return this.startPoints.get(this.from) ?? this.spawn;
  }
  add(geo: T.BufferGeometry, parent: T.Object3D = this.scene) {
    this.geometries.add(geo);
    const o = new T.Mesh(geo, this.material);
    parent.add(o);
    return o;
  }
  effect<G extends T.BufferGeometry, M extends T.Material>(geo: G, material: M, parent: T.Object3D = this.scene) {
    this.geometries.add(geo);
    this.effects.add(material);
    const mesh = new T.Mesh(geo, material);
    mesh.layers.set(1);
    parent.add(mesh);
    return mesh;
  }
  flush() {
    if (this.k.count) return this.add(this.k.build());
  }
  draw(x: number, y: number, z: number, build: Draw, yaw = 0, parent: T.Object3D = this.scene) {
    const k = new Kit();
    build(k);
    const m = this.add(k.build(), parent);
    m.position.set(x, y, z);
    m.rotation.order = "YXZ";
    m.rotation.y = yaw;
    return m;
  }
  group(x: number, y: number, z: number, yaw = 0, parent: T.Object3D = this.scene) {
    const o = new T.Group();
    o.position.set(x, y, z);
    o.rotation.order = "YXZ";
    o.rotation.y = yaw;
    parent.add(o);
    return o;
  }
  copies(build: Draw, placements: T.Matrix4[], parent: T.Object3D = this.scene) {
    const k = new Kit();
    build(k);
    const geo = k.build();
    this.geometries.add(geo);
    const m = new T.InstancedMesh(geo, this.material, placements.length);
    this.groups.add(m);
    placements.forEach((t, i) => m.setMatrixAt(i, t));
    m.computeBoundingSphere();
    parent.add(m);
    return m;
  }
  light(x: number, y: number, z: number, radius: number, color: number, gain = 1, beat = 0) {
    const a = { x, y, z, radius, color, gain, beat };
    this.lights.push(a);
    return a;
  }
  hum(x: number, z: number, radius: number, key: number, voice: Emitter["voice"] = "reed", gain = 1) {
    const sound = { x, z, radius, key, voice, gain };
    this.emitters.push(sound);
    return sound;
  }
  each(update: (a: Listener) => void) {
    this.actions.push(update);
  }
  door(x: number, z: number, radius: number, to: Reel, via?: string, inside?: (a: Listener) => boolean) {
    const gate = { x, z, radius, to, via, inside };
    this.doors.push(gate);
    return gate;
  }
  note(x: number, z: number, radius: number, title: Note["title"], use: Note["use"], ready?: Note["ready"]) {
    const note = { x, z, radius, title, use, ready };
    this.notes.push(note);
    return note;
  }
  approach(note: Note, radius: number) {
    let nearby = false;
    const interact = note.use;
    note.use = (a) => {
      nearby = true;
      interact(a);
    };
    this.each((a) => {
      const d = dist(note, a.p);
      if (d > radius + 1.5) nearby = false;
      if (nearby || d >= radius || a.age < 0.96 || this.seated || this.flying) return;
      if (!note.ready || note.ready(a)) note.use(a);
    });
  }
  wall(x: number, z: number, w: number, d: number, yaw = 0, active?: () => boolean) {
    const it = { x, z, w: w * 0.5, d: d * 0.5, c: cos(yaw), s: sin(yaw), active, radius: 0 };
    this.walls.push(it);
    return it;
  }
  post(x: number, z: number, radius: number, active?: () => boolean) {
    const it = this.wall(x, z, 2 * radius, 2 * radius, 0, active);
    it.radius = radius;
    return it;
  }
  fence(l: number, b: number, r: number, t: number, width = 5) {
    const w = width * 0.5;
    this.wall(l - w, (b + t) / 2, width, t - b + width);
    this.wall(r + w, (b + t) / 2, width, t - b + width);
    this.wall((l + r) / 2, b - w, r - l + width, width);
    this.wall((l + r) / 2, t + w, r - l + width, width);
  }
  move(p: Point, dx: number, dz: number, r = 0.333) {
    p.x += dx;
    p.z += dz;
    for (let pass = 0; pass < 3; pass++) {
      let adjusted = false;
      for (const box of this.walls) {
        const u = p.x - box.x,
          v = p.z - box.z;
        const bound = box.d + box.w + r;
        if (abs(u) > bound || abs(v) > bound || (box.active && !box.active())) continue;
        if (box.radius) {
          const d2 = u * u + v * v;
          const limit = box.radius + r;
          if (d2 >= limit * limit) continue;
          const d = sqrt(d2);
          p.x = box.x + (d ? u / d : 1) * limit;
          p.z = box.z + (d ? v / d : 0) * limit;
        } else {
          const { s, c } = box;
          const x = u * c - v * s,
            z = u * s + v * c;
          const q = x - clamp(x, -box.w, box.w),
            a = z - clamp(z, -box.d, box.d);
          const d2 = q * q + a * a;
          if (d2 >= r * r) continue;
          let ex = 0,
            ez = 0;
          if (d2 > 1e-11) {
            const scale = r / sqrt(d2) - 1;
            ex = q * scale;
            ez = a * scale;
          } else if (box.w - abs(x) < box.d - abs(z)) {
            ex = (box.w + r) * (x >= 0 ? 1 : -1) - x;
          } else ez = (box.d + r) * (z >= 0 ? 1 : -1) - z;
          p.x += ex * c + ez * s;
          p.z += ez * c - ex * s;
        }
        adjusted = true;
      }
      if (!adjusted) break;
    }
  }
  closest(a: Listener) {
    let best: Note | undefined,
      nearest = Infinity;
    for (const q of this.notes) {
      const d = dist(q, a.p);
      if (d > min(nearest, q.radius) || (q.ready && !q.ready(a))) continue;
      nearest = d;
      best = q;
    }
    return best;
  }
  entrance(a: Listener) {
    return this.doors.find((q) => dist(q, a.p) < q.radius && (!q.inside || q.inside(a)));
  }
  dispose() {
    this.groups.forEach((g) => g.dispose());
    this.effects.forEach((m) => m.dispose());
    this.geometries.forEach((g) => g.dispose());
    this.signs.dispose();
    this.scene.clear();
  }
}

export function wash(a: number, b: number, t: number) {
  const channel = (shift: number) => Math.round(((a >> shift) & 255) * (1 - t) + ((b >> shift) & 255) * t);
  return (channel(16) << 16) | (channel(8) << 8) | channel(0);
}

export function pose(x: number, y: number, z: number, yaw = 0, scale = 1) {
  return new T.Matrix4()
    .makeRotationY(yaw)
    .scale(new T.Vector3(scale, scale, scale))
    .setPosition(x, y, z);
}
export const blend = (a: number, b: number, speed: number, dt: number) => a + (b - a) * (1 - Math.exp(-speed * dt));
export function bend(from: Point, to: Point) {
  return Math.atan2(to.x - from.x, from.z - to.z);
}
export function cable(k: Kit, a: V, b: V, slack: number, r: number, color: number, fx = 0, steps = 14) {
  const p = (t: number): V => [
    a[0] + t * (b[0] - a[0]),
    a[1] + t * (b[1] - a[1]) - slack * 4 * t * (1 - t),
    a[2] + t * (b[2] - a[2]),
  ];
  for (let i = 0; i < steps; i++) k.rod(p(i / steps), p((i + 1) / steps), r, color, fx, 5, r, false);
}
export function fade(a: number, b: number, x: number) {
  const f = max(0, min(1, (x - a) / (b - a)));
  return f * f * (3 - 2 * f);
}
