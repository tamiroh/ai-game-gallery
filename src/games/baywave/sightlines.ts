import { InstancedMesh, type Mesh, type Vector3 } from "three";
import { primaryLayer } from "./kit";
import { TAU, type Region } from "./map";

const bins = 512,
  scale = bins / TAU;
const eyeMargin = 1.031;
export const mirrorLayer = 7;
const main = 1 << primaryLayer,
  reflected = 1 << mirrorLayer;
type Wall = Region & { top: number; bottom: number };

export class Sightlines {
  private walls: Wall[] = [];
  private distance = new Float32Array(bins);
  private above = new Float32Array(bins);
  private below = new Float32Array(bins);
  private active = false;
  private x = 0;
  private y = 0;
  private z = 0;
  add(x: number, z: number, w: number, d: number, top: number, bottom = 0) {
    this.walls.push({ x, z, w, d, top, bottom });
  }
  prepare(eye: Vector3) {
    this.x = eye.x;
    this.y = eye.y;
    this.z = eye.z;
    this.active = false;
    if (eye.y < eyeMargin || eye.y > 100) return;
    this.distance.fill(Infinity);
    for (const q of this.walls) {
      const dx = q.x - eye.x,
        dz = q.z - eye.z;
      if (Math.abs(dx) > 118 || Math.abs(dz) > 118) continue;
      const top = q.top - eye.y - eyeMargin,
        bottom = eye.y - q.bottom - eyeMargin;
      if (top <= 0 || bottom <= 0) continue;
      const w = q.w * 0.5,
        d = q.d * 0.5;
      const nx = Math.max(0, Math.abs(dx) - w),
        nz = Math.max(0, Math.abs(dz) - d);
      if (nx * nx + nz * nz < 81) continue;
      const center = Math.atan2(dz, dx);
      let left = Infinity,
        right = -Infinity;
      for (let i = 0; i < 4; i++) {
        const u = dx + (i & 1 ? w : -w),
          v = dz + (i & 2 ? d : -d);
        const angle = center + Math.atan2(v * dx - u * dz, u * dx + v * dz);
        const margin = Math.asin(eyeMargin / Math.sqrt(u * u + v * v));
        left = Math.min(left, angle + margin);
        right = Math.max(right, angle - margin);
      }
      const far = Math.hypot(Math.abs(dx) + w, Math.abs(dz) + d) + eyeMargin;
      for (let i = Math.ceil(left * scale), end = Math.floor(right * scale); i < end; i++) {
        const j = i & (bins - 1);
        if (far >= this.distance[j]) continue;
        this.distance[j] = far;
        this.above[j] = top / far;
        this.below[j] = bottom / far;
        this.active = true;
      }
    }
  }
  private hidden(mesh: Mesh, top?: number) {
    const group = mesh instanceof InstancedMesh;
    const sphere = group ? mesh.boundingSphere! : mesh.geometry.boundingSphere!;
    const size = mesh.scale.x,
      r = sphere.radius * size;
    const dx = sphere.center.x * size + mesh.position.x - this.x,
      dz = sphere.center.z * size + mesh.position.z - this.z;
    const range = dx * dx + dz * dz;
    const width = r + 2.5;
    if (range < (width + 24) ** 2) return false;
    const distance = Math.sqrt(range),
      near = distance - width;
    const center = Math.atan2(dz, dx) * scale;
    if (this.distance[Math.floor(center) & (bins - 1)] >= near) return false;
    const y = sphere.center.y * size + mesh.position.y;
    const h = top === undefined ? r : Math.min(r, top - y);
    const above = (y + h + 1.5 - this.y) / near;
    const below = (this.y - y + h + 1.5) / near;
    const arc = Math.asin(width / distance) * scale;
    for (let i = Math.floor(center - arc), end = Math.floor(center + arc); i <= end; i++) {
      const j = i & (bins - 1);
      if (near <= this.distance[j] || above >= this.above[j] || below >= this.below[j]) return false;
    }
    return true;
  }
  layers(mesh: Mesh, reflect: boolean, top?: number) {
    const hidden = this.active && this.hidden(mesh, top);
    const keep = mesh.layers.mask & ~(main | reflected | 1);
    mesh.layers.mask = keep | (hidden ? (reflect ? reflected : 0) : main | (reflect ? 1 : 0));
  }
}
