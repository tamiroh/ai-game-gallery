import * as T from "three";
import { restore, release, uploaded, type PackedMesh } from "./mesh-storage";
import { crown } from "./leaves";
import { Sightlines } from "./sightlines";
import { Airspace } from "./airspace";
import { Ground } from "./surfaces";
import { Kit, Fx, pick, type V } from "./kit";
import { City, dice, height, TAU, type Point } from "./map";
import type { View } from "./renderer";

function freeze(mesh: T.Mesh) {
  mesh.updateMatrixWorld();
  mesh.matrixAutoUpdate = false;
  mesh.matrixWorldAutoUpdate = false;
}
function fixed(mesh: T.Mesh, temporary = false) {
  compact(mesh, temporary);
  freeze(mesh);
  const g = mesh.geometry;
  for (const attribute of Object.values(g.attributes)) {
    if (attribute instanceof T.BufferAttribute) attribute.onUpload(uploaded);
  }
  g.index?.onUpload(uploaded);
}
function compact(mesh: T.Mesh, temporary: boolean) {
  const g = mesh.geometry,
    sphere = g.boundingSphere!;
  if (sphere.radius > 127 || sphere.radius === 0) return;
  const effects = g.attributes.tint.array;
  for (let i = 3; i < effects.length; i += 4) {
    const id = effects[i];
    if (
      id === Fx.flag ||
      id === Fx.wash ||
      id === Fx.tanzaku ||
      id === Fx.float ||
      id === Fx.kelp ||
      id === Fx.drumLeft ||
      id === Fx.drumRight
    )
      return;
  }
  const unit = sphere.radius < 15.9 ? 2048 : sphere.radius < 31.9 ? 1024 : sphere.radius < 63.9 ? 512 : 256;
  const center = mesh.position
    .copy(sphere.center)
    .multiplyScalar(unit)
    .round()
    .multiplyScalar(1 / unit);
  mesh.scale.setScalar(1 / unit);
  const p = g.attributes.position.array,
    short = temporary ? new Int16Array(p.buffer, p.byteOffset, p.length) : new Int16Array(p.length);
  for (let i = 0; i < p.length; i += 3) {
    short[i] = Math.round((p[i] - center.x) * unit);
    short[i + 1] = Math.round((p[i + 1] - center.y) * unit);
    short[i + 2] = Math.round((p[i + 2] - center.z) * unit);
  }
  g.setAttribute("position", new T.BufferAttribute(short, 3));
  sphere.center.sub(center).multiplyScalar(unit);
  sphere.radius = sphere.radius * unit + 1;
}
type Section = Point & {
  mesh: T.Mesh;
  range: number;
  reflection: number;
  top?: number;
  elevation?: number;
  packed?: PackedMesh;
  lod?: { near: T.BufferGeometry; far: T.BufferGeometry; distance: number };
};
type Detail = Point & { range: number; draw: (k: Kit) => void; mesh?: T.Mesh };
class FixedBatch extends T.Group {
  override updateMatrixWorld() {}
}
class Block {
  readonly root = new FixedBatch();
  readonly sections: Section[] = [];
  readonly details: Detail[] = [];
  reach = 0;
  detailReach = 0;
  constructor(
    readonly x: number,
    readonly z: number,
  ) {}
}
const cellSize = 151;
const halfDiagonal = Math.SQRT1_2 * cellSize;
export class Scenery {
  kit = new Kit(true);
  airspace = new Airspace();
  sight = new Sightlines();
  ground = new Ground();
  courts: (Point & { y: number; angle: number; seed: number })[] = [];
  private blocks = new Map<number, Block>();
  private anchor = new T.Vector3(0, 1e4, 0);
  private quality = false;
  private queued = true;
  private resident = new Map<Section, PackedMesh>();
  private variants = new Set<T.BufferGeometry>();
  constructor(
    readonly view: View,
    readonly city: City,
  ) {}
  private block(x: number, z: number, range: number) {
    const i = Math.floor(x / cellSize),
      j = Math.floor(z / cellSize);
    const band = range < 270 ? 0 : range < 674 ? 1 : range < 1141 ? 2 : 3;
    const key = i + 64 * j + 4096 * band;
    let group = this.blocks.get(key);
    if (!group) {
      group = new Block((i + 0.5) * cellSize, (j + 0.5) * cellSize);
      group.root.visible = false;
      this.view.scene.add(group.root);
      this.blocks.set(key, group);
    }
    return group;
  }
  private section(zone: Section) {
    const block = this.block(zone.x, zone.z, zone.range);
    block.sections.push(zone);
    block.reach = Math.max(block.reach, zone.range);
    block.root.add(zone.mesh);
    this.queued = true;
  }
  detail(x: number, z: number, range: number, draw: (k: Kit) => void) {
    const block = this.block(x, z, range);
    const part: Detail = { x, z, range, draw };
    block.details.push(part);
    block.detailReach = Math.max(range + 95, block.detailReach);
    this.queued = true;
    return part;
  }
  flush(range = 0, castsShadow = true) {
    if (!this.kit.count) return;
    const coarse = range > 227 ? this.kit.distantIndex() : undefined;
    const storage = this.view.storageFor(this.kit);
    const mesh = this.kit.mesh(this.view.material, !!storage);
    if (!castsShadow) mesh.layers.disable(1);
    this.ground.add(mesh.geometry);
    const top = this.airspace.add(mesh.geometry);
    const { center, radius } = mesh.geometry.boundingSphere!;
    const x = center.x,
      z = center.z;
    fixed(mesh, !!storage);
    if (range > 0) {
      let lod;
      if (coarse && radius < 481) {
        const near = mesh.geometry,
          far = new T.BufferGeometry();
        for (const [key, attribute] of Object.entries(near.attributes)) far.setAttribute(key, attribute);
        far.setIndex(coarse.onUpload(uploaded));
        far.boundingSphere = near.boundingSphere!.clone();
        this.variants.add(near);
        this.variants.add(far);
        lod = { near, far, distance: 143 + radius };
      }
      const packed = storage?.pack(mesh.geometry, lod?.far);
      this.section({ mesh, x, z, top, range: range + radius, reflection: radius + 78 + top * 6.7, lod, packed });
    } else {
      storage?.defer(mesh.geometry);
      this.view.scene.add(mesh);
    }
    return mesh;
  }
  instances(
    k: Kit | T.BufferGeometry,
    placements: T.Matrix4[],
    range = 350,
    proxy?: T.BufferGeometry,
    detailRange = 111,
    castsShadow = true,
  ) {
    if (!placements.length) return;
    const geometry = k instanceof Kit ? k.build() : k;
    const radius = proxy ? detailRange : range;
    const cost = (geometry.index?.count ?? 0) * placements.length;
    if (radius <= 155 && cost > 43200 && placements.length > 4) {
      const split = radius <= 52 ? 29 : radius <= 96 ? 63 : 95;
      const batches = new Map<number, T.Matrix4[]>();
      for (const matrix of placements) {
        const x = Math.floor(matrix.elements[12] / split),
          z = Math.floor(matrix.elements[14] / split);
        const id = x + 512 * z;
        let group = batches.get(id);
        if (!group) batches.set(id, (group = []));
        group.push(matrix);
      }
      for (const group of batches.values()) this.instanceGroup(geometry, group, range, proxy, detailRange, castsShadow);
    } else this.instanceGroup(geometry, placements, range, proxy, detailRange, castsShadow);
  }
  private instanceGroup(
    geometry: T.BufferGeometry,
    placements: T.Matrix4[],
    range: number,
    proxy: T.BufferGeometry | undefined,
    detailRange: number,
    castsShadow: boolean,
  ) {
    const mesh = new T.InstancedMesh(geometry, this.view.material, placements.length);
    placements.forEach((matrix, i) => mesh.setMatrixAt(i, matrix));
    mesh.computeBoundingSphere();
    if (castsShadow) mesh.layers.enable(1);
    freeze(mesh);
    const { center, radius } = mesh.boundingSphere!;
    const lod = proxy ? { near: mesh.geometry, far: proxy, distance: detailRange + radius } : undefined;
    if (lod) {
      this.variants.add(lod.near);
      this.variants.add(lod.far);
    }
    this.section({
      mesh,
      x: center.x,
      z: center.z,
      elevation: center.y,
      range: range + radius,
      reflection: radius + Math.max(95, center.y * 8.4),
      lod,
    });
  }
  dispose() {
    for (const g of this.variants) g.dispose();
    this.variants.clear();
    this.resident.clear();
  }
  private unload(zone: Section, data: PackedMesh) {
    if (zone.lod) {
      zone.lod.near.dispose();
      zone.lod.far.dispose();
    } else zone.mesh.geometry.dispose();
    release(data);
    zone.packed = data;
    this.resident.delete(zone);
  }
  suspend() {
    for (const [zone, data] of this.resident) this.unload(zone, data);
    this.queued = true;
    this.view.releaseTargets();
  }
  prepare(p: Point & { y?: number }, instant = false) {
    const high = p.y ?? 0;
    const dx = this.anchor.x - p.x,
      dz = this.anchor.z - p.z;
    const low = this.view.low;
    if (!this.queued && low === this.quality && dx * dx + dz * dz < 0.777 && Math.abs(high - this.anchor.y) < 1) return;
    this.queued = false;
    if (this.view.storage) {
      this.view.storage = undefined;
      this.kit.release();
      this.ground.compact();
    }
    this.quality = low;
    this.anchor.set(p.x, high, p.z);
    this.sight.prepare(this.anchor);
    const scale = low ? 0.68 : 1;
    const reach = scale * (1 + Math.min(0.73, Math.max(0, (high - 69) * 0.0063)));
    for (const [q, data] of this.resident) {
      const radius = q.range * Math.max(1, reach) + 189;
      if ((q.x - p.x) ** 2 + (q.z - p.z) ** 2 <= radius ** 2) continue;
      this.unload(q, data);
    }
    let budget = instant ? Infinity : 4;
    for (const block of this.blocks.values()) {
      const d = (block.x - p.x) ** 2 + (block.z - p.z) ** 2;
      const range = Math.max(block.reach * reach, block.detailReach) + halfDiagonal;
      if (d > range * range) {
        if (block.root.visible) {
          block.root.visible = false;
          for (const part of block.details) if (part.mesh) this.release(part);
        }
        continue;
      }
      block.root.visible = true;
      for (const zone of block.sections) {
        const altitude =
          p.y === undefined
            ? 0
            : zone.elevation !== undefined
              ? zone.elevation - high
              : Math.max(0, high - (zone.top ?? high) - 6);
        const dist = (zone.x - p.x) ** 2 + (zone.z - p.z) ** 2 + altitude ** 2;
        const visible = dist < (zone.range * (zone.range > 315 ? reach : scale)) ** 2;
        zone.mesh.visible = visible;
        if (!visible) continue;
        if (zone.packed) {
          this.resident.set(zone, zone.packed);
          restore(zone.packed);
          zone.packed = undefined;
        }
        this.sight.layers(zone.mesh, dist < (zone.reflection * reach) ** 2, zone.top);
        const lod = zone.lod;
        if (lod) zone.mesh.geometry = dist < (lod.distance * scale) ** 2 ? lod.near : lod.far;
      }
      for (const part of block.details) {
        const altitude = high > 36 ? Math.max(0, high - this.airspace.floor(part.x, part.z) - 6) : 0;
        const dist = (part.x - p.x) ** 2 + (part.z - p.z) ** 2 + altitude ** 2;
        const max = part.range * (low ? 0.78 : 1);
        if (dist > (max + 95) ** 2 && part.mesh) this.release(part);
        else if (dist < (max + 19) ** 2 && !part.mesh) {
          if (budget <= 0 && dist >= 62 ** 2) {
            this.queued = true;
            continue;
          }
          const k = new Kit();
          part.draw(k);
          part.mesh = this.view.mesh(k, block.root);
          fixed(part.mesh);
          budget--;
        }
        if (part.mesh) {
          part.mesh.visible = dist < max ** 2;
          if (part.mesh.visible) this.sight.layers(part.mesh, dist < Math.max(58, max * 0.702) ** 2);
        }
      }
    }
  }
  private release(part: Detail) {
    const mesh = part.mesh!;
    mesh.removeFromParent();
    mesh.geometry.dispose();
    part.mesh = undefined;
  }
}
export function ground(k: Kit, x: number, z: number, w: number, d: number, y: number, c: number, fx = Fx.paint) {
  const n = x - w / 2 < -230 || (z < 51 && x + w / 2 > 12 && x - w / 2 < 62) ? Math.ceil(w / 1.05) : 1;
  for (let i = 0; i < n; i++) {
    const a = x - w / 2 + (i * w) / n,
      b = x - w / 2 + ((i + 1) * w) / n;
    const u = height(a, z) + y,
      v = height(b, z) + y;
    const road = fx === Fx.road && w !== d;
    const east = road && w > d;
    k.quad(
      [a, u, z + d / 2],
      [b, v, z + d / 2],
      [b, v, z - d / 2],
      [a, u, z - d / 2],
      c,
      fx,
      road ? (east ? 0 : b - a) : 1,
      road ? (east ? d : 0) : 1,
      road ? (east ? d * 0.5 : a - x) : 0,
      road ? (east ? -d * 0.5 : w * 0.5) : 0,
    );
  }
}
export const iron = 0x434258,
  wood = 0xab6141,
  railColor = 0x7f8d9d,
  cream = 0xffedcb;
export function bench(k: Kit, x: number, y: number, z: number, angle = 0) {
  k.local(x, y, z, angle, () => {
    for (let i = 0; i < 4; i++) k.box(0, 0.49, -0.24 + i * 0.15, 2.32, 0.078, 0.14, wood);
    for (let i = 0; i < 3; i++) k.box(0, 0.69 + i * 0.16, -0.33, 2.32, 0.125, 0.08, wood);
    for (const dx of [-0.87, 0.87]) {
      k.box(dx, 0.44, 0, 0.094, 0.12, 0.61, iron);
      for (const dz of [-0.22, 0.22]) k.box(dx, 0.23, dz, 0.105, 0.46, 0.09, iron);
      k.box(dx, 0.77, -0.376, 0.08, 0.7, 0.078, iron);
    }
  });
}
export function vending(k: Kit, x: number, y: number, z: number, face = 0, blue = false) {
  k.local(x, y, z, face, () => {
    const color = blue ? 0x278cd7 : 0xe13a3c;
    const trim = blue ? 0x1c4d88 : 0x9c3031;
    const brand = blue ? 14 : 2;
    const label = 0xd7e3ed;
    k.box(0, 1, 0, 1.28, 1.94, 0.78, color, Fx.lacquer);
    k.box(0, 0.068, 0, 1.227, 0.137, 0.754, iron);
    k.box(0, 1.969, 0, 1.295, 0.063, 0.797, trim);
    for (const side of [-1, 1]) {
      k.local(0, 0, 0, (side * Math.PI) / 2, () => {
        k.front(0, 1.064, 0.646, 0.627, 1.166, trim);
        k.front(0, 1.012, 0.651, 0.596, 1.034, cream);
        k.front(0, 1.01, 0.656, 0.576, 0.285, label, Fx.sign + brand);
        for (const d of [-1, 1]) {
          k.front(0, 1.012 + d * 0.232, 0.657, 0.597, 0.036, color);
          k.front(0, 1.012 + d * 0.388, 0.657, 0.381, 0.082, trim);
        }
        for (let i = 0; i < 4; i++) k.front(0, 0.214 + i * 0.054, 0.648, 0.547, 0.026, trim);
      });
    }
    k.local(0, 0, 0, Math.PI, () => {
      k.front(0, 1.013, 0.396, 1.161, 1.699, trim);
      k.front(0, 1.329, 0.402, 1.086, 0.984, color);
      k.front(0, 0.489, 0.405, 1.067, 0.526, 0x9caab7, Fx.poster + 2);
      k.front(0, 1.314, 0.407, 0.868, 0.416, label, Fx.sign + brand);
      for (const sign of [-1, 1]) k.front(sign * 0.439, 0.972, 0.413, 0.091, 0.122, 0xe2e3cb);
    });
    k.box(0, 1.44, 0.38, 1.17, 0.884, 0.035, iron);
    k.front(0, 1.44, 0.411, 1.12, 0.84, 0xffffff, Fx.poster + (blue ? 1 : 0));
    k.box(0.29, 0.83, 0.412, 0.347, 0.234, 0.075, iron);
    k.front(0.29, 0.86, 0.46, 0.21, 0.066, 0x83fcab, Fx.neon);
    k.box(0, 0.324, 0.4, 0.883, 0.254, 0.041, iron);
    k.box(0, 0.36, 0.426, 0.804, 0.099, 0.04, 0x7d8a9c);
    k.front(-0.288, 0.767, 0.404, 0.5, 0.23, label, Fx.sign + brand);
    k.box(0.291, 0.757, 0.457, 0.183, 0.028, 0.018, 0x132238);
    k.box(0.517, 0.806, 0.411, 0.084, 0.181, 0.079, 0xc8c7b4, Fx.chrome);
    k.box(0.517, 0.818, 0.454, 0.025, 0.122, 0.021, iron);
    k.front(0, 0.231, 0.423, 0.742, 0.049, trim);
    for (const d of [-1, 1]) k.box(0.591 * d, 1.441, 0.412, 0.044, 0.891, 0.052, cream);
    k.box(0, 1.88, 0.386, 1.23, 0.055, 0.094, 0xffeca0, Fx.neon);
  });
}
export function powerPole(k: Kit, x: number, z: number, dx: number, dz: number, connected: boolean) {
  const y = height(x, z);
  k.post(x, y, z, 0.172, 9.23, 0x989494, Fx.stone, 7, 0.11);
  const d = Math.hypot(dx, dz);
  const nx = dz / d,
    nz = -dx / d;
  for (const sy of [7.53, 8.81]) {
    k.rod([x - 1.25 * nx, y + sy, z - 1.25 * nz], [x + 1.25 * nx, y + sy, z + 1.25 * nz], 0.053, iron, Fx.paint, 4);
  }
  k.post(x + 0.24, y + 6.6, z, 0.276, 0.932, 0xa9a59a);
  k.post(x, y + 0.9, z, 0.189, 0.58, 0xf4bf34);
  for (let i = 0; i < 4; i++) k.post(x, y + 1 + i * 0.14, z, 0.2, 0.065, iron);
  for (const [lx, ly] of [
    [-1, 9],
    [0, 9],
    [1, 9],
    [-0.7, 7.7],
    [0.8, 7.7],
  ]) {
    k.post(x + nx * lx, y + ly - 0.21, z + nz * lx, 0.079, 0.222, cream, Fx.paint, 5);
    if (!connected) continue;
    const p = (t: number): V => [
      x + nx * lx + t * dx,
      y + ly + (height(x + dx, z + dz) - y) * t - 0.75 * 4 * t * (1 - t),
      z + nz * lx + t * dz,
    ];
    for (let j = 0; j < 6; j++)
      k.rod(p(j / 6), p((j + 1) / 6), ly < 8 ? 0.04 : 0.03, 0x323245, Fx.wire, 4, ly < 8 ? 0.04 : 0.03, false);
  }
}
export const foliage = crown;
export function shrub(k: Kit, x: number, y: number, z: number, w: number, h: number, d: number) {
  const n = Math.round(Math.max(1, (w / h) * 0.769));
  const r = dice(Math.floor(687.19 * x + 99.42 * y + 384.11 * z));
  const c = pick(r, [0x63ac43, 0x58a352, 0x6f9a37, 0x51a668, 0x91ac46]);
  for (let j = 0; j < n; j++) {
    const ox = x + ((j + 0.5) / n - 0.5) * w;
    const half = (w / n) * 0.61;
    for (let i = 0; i < 10; i++) {
      const a = (TAU * i) / 10 + 1.161;
      const dx = Math.sin(a),
        dz = Math.cos(a);
      const tilt = 0.92 * r() - 0.277;
      const py = y + h * (0.423 + r() * 0.191);
      const p = (u: number, v: number): V => [
        ox + half * (dz * u + dx * (0.52 - tilt * v)),
        py + h * v * 0.632,
        z + d * 0.524 * (-dx * u + dz * (0.471 - tilt * v)),
      ];
      const A = p(-1, -1),
        B = p(1, -1),
        C = p(1, 1),
        D = p(-1, 1);
      k.quad(A, B, C, D, c, Fx.cluster, 1, 1, i % 2);
      k.quad(B, A, D, C, c, Fx.cluster, -1, 1, (i % 2) + 1);
    }
  }
}
export function palm(k: Kit, x: number, z: number, h: number, seed: number, y = height(x, z)) {
  const r = dice(seed);
  const dx = (r() - 0.5) * 1.8;
  const point = (t: number): V => [x + dx * t * t, y + h * t, z + 0.34 * Math.sin(t * 2.3)];
  for (let i = 0; i < 13; i++) {
    const t = i / 13;
    k.rod(
      point(t - 0.001),
      point(t + 1 / 13 + 0.001),
      0.31 - t * 0.14,
      i % 2 ? 0xab744e : 0x966341,
      Fx.bark,
      8,
      0.299 - t * 0.14,
      false,
    );
  }
  const [cx, cy, cz] = point(1);
  for (let j = 0; j < 19; j++) {
    const a = j * 2.4 + seed * 0.71;
    const length = (j < 10 ? 3.817 : 2.271) + r() * 0.918;
    const lift = j < 10 ? 0.64 + r() * 0.664 : 1.74 + r() * 0.487;
    const col = pick(r, [0x338555, 0x3b8055, 0x589641, 0x337554, 0x6a9d35]);
    const twist = 0.421 * (r() - 0.422);
    const leaf = (t: number, sg: number): V => {
      const l = length * t;
      const w = sg * length * 0.213;
      return [
        cx + Math.cos(a) * l - Math.sin(a) * w,
        cy + lift * t * 2.18 - 3.263 * t * t - Math.abs(w) * 0.476 + twist * t * w,
        cz + Math.sin(a) * l + Math.cos(a) * w,
      ];
    };
    for (let m = 0; m < 8; m++) {
      const t = m / 8,
        b = (m + 1) / 8;
      for (const side of [-1, 1]) {
        const A = leaf(t, 0),
          B = leaf(b, 0),
          C = leaf(b, side),
          D = leaf(t, side);
        k.quad(A, B, C, D, col, Fx.frond, 0.124625, 0.5 * side, 0.997 * t + (j % 2), 0.5);
        k.quad(B, A, D, C, col, Fx.frond, -0.124625, 0.5 * side, 0.997 * b + (j % 2), 0.5);
      }
    }
  }
  for (let j = 0; j < 3; j++)
    k.oval(
      cx + 0.25 * Math.sin(j * 2),
      cy - 0.12,
      cz + 0.26 * Math.cos(j * 2),
      0.43,
      0.5,
      0.43,
      0x8e652b,
      Fx.paint,
      6,
      4,
    );
}
export function lantern(k: Kit, x: number, y: number, z: number, c: number, s = 0.26) {
  k.oval(x, y, z, s * 2, s * 2.55, s * 2, c, Fx.lamp, 9, 6, 0, 0, 0, 0.8);
  for (const a of [-1, 1]) k.post(x, y + a * s * 1.16 - s * 0.16, z, s * 0.54, s * 0.32, 0x472139, Fx.paint, 8);
}
