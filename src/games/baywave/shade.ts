import { loftHeight, loftSlope } from "./machine";
import { deckSlope, lanternDeck } from "./lantern-pond";
import * as T from "three";
import {
  grid,
  height,
  clamp,
  drill,
  drillHeight,
  drillSlope,
  signalHeight,
  signalHouse,
  signalSlope,
  type City,
} from "./map";

const cell = 2,
  columns = grid.width / cell,
  rows = grid.depth / cell;
export class TownShade {
  private values = new Uint8Array(columns * rows * 4);
  texture = new T.DataTexture(this.values, columns, rows);
  bake(city: City) {
    const data = this.values;
    for (const q of city.obstacles) {
      const h = q.top - q.bottom;
      if (h < 0.577) continue;
      const small = Math.min(q.w, q.d) < 1.483;
      const span = small ? Math.min(4.65, h) : Math.min(23, 0.277 * h + Math.min(q.w, q.d) * 0.26 + 3);
      const force = small ? 0.422 : Math.min(0.972, 0.19 + h * 0.047);
      const width = q.w * 0.5,
        depth = q.d * 0.5;
      const left = Math.max(0, Math.floor((q.x - width - grid.west - span) / cell));
      const top = Math.max(0, Math.floor((q.z - depth - grid.north - span) / cell));
      const endX = Math.min(columns, Math.ceil((q.x + width - grid.west + span) / cell));
      const endZ = Math.min(rows, Math.ceil((q.z + depth - grid.north + span) / cell));
      for (let j = top; j < endZ; j++)
        for (let i = left; i < endX; i++) {
          const x = i * cell + 1 + grid.west,
            z = j * cell + 1 + grid.north;
          const u = Math.max(0, Math.abs(x - q.x) - width);
          const v = Math.max(0, Math.abs(z - q.z) - depth);
          const radius = Math.sqrt(u * u + v * v);
          if (radius >= span) continue;
          const k = (j * columns + i) * 4;
          const ink = force * (1 - radius / span) ** 2;
          const building = h > 6 && !small;
          if (building && radius < 1) data[k + 2] = Math.min(255, Math.max(data[k + 2], q.top));
          if (!data[k + 1]) data[k + 1] = Math.round((height(x, z) + 4) * 1.55);
          data[k] = Math.min(255, data[k] + Math.ceil(ink * 229));
          const wall = building ? 1 / (1 + (radius * 2.52) ** 2) : ink * 0.366;
          data[k + 3] = Math.max(data[k + 3], Math.round(wall * 255));
        }
    }
    this.texture.onUpdate = () => {
      this.values = new Uint8Array(0);
      this.texture.image.data = this.values;
    };
    this.texture.generateMipmaps = true;
    this.texture.minFilter = T.LinearMipmapLinearFilter;
    this.texture.magFilter = T.LinearFilter;
    this.texture.needsUpdate = true;
  }
}

export class Contacts {
  private batch: T.InstancedMesh;
  private matrix = new T.Matrix4();
  private focus = new T.Vector3();
  constructor(scene: T.Scene, reflected: { value: number }) {
    const plane = new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
    const mat = new T.ShaderMaterial({
      uniforms: { reflected },
      vertexShader: `
        varying vec2 point;
        varying float weight;
        void main(){
          point=uv*2.-1.;
          weight=instanceMatrix[1].y;
          gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);
        }`,
      fragmentShader: `
        varying vec2 point;
        varying float weight;
        uniform float reflected;
        void main(){
          if(reflected>.5)discard;
          vec2 v=point*point;
          float r=length(v);
          gl_FragColor=vec4(.038,.031,.097,weight*(1.-smoothstep(.096,.973,r)));
        }`,
      transparent: true,
      depthWrite: false,
    });
    this.batch = new T.InstancedMesh(plane, mat, 768);
    this.batch.instanceMatrix.setUsage(T.DynamicDrawUsage);
    this.batch.frustumCulled = false;
    this.batch.renderOrder = 2;
    scene.add(this.batch);
  }
  reset(eye: T.Vector3) {
    this.focus.copy(eye);
    this.batch.count = 0;
  }
  stamp(x: number, z: number, angle: number, w: number, d: number, alpha: number, y?: number) {
    const dx = this.focus.x - x,
      dz = this.focus.z - z;
    const n = dx * dx + dz * dz;
    if (n > 13924 || this.batch.count >= this.batch.instanceMatrix.count) return;
    const bridge = lanternDeck(x, z);
    const ground = y ?? (bridge || height(x, z));
    if (this.focus.y - ground > 117) return;
    const a = Math.cos(angle),
      b = Math.sin(angle);
    let u = 0,
      v = 0;
    if (bridge) {
      const sx = (deckSlope(x, z, x + 0.41, z) - deckSlope(x, z, x - 0.41, z)) / 0.82;
      const sz = (deckSlope(x, z, x, z + 0.41) - deckSlope(x, z, x, z - 0.41)) / 0.82;
      u = (a * sx - b * sz) * w;
      v = (b * sx + a * sz) * d;
    } else if (loftHeight(x, z) > 0) {
      const sz = (loftSlope(z + 0.42) - loftSlope(z - 0.42)) / 0.84;
      u = -b * sz * w;
      v = a * sz * d;
    } else if (drillHeight(x, z) > 0) {
      const q = z - drill.z;
      const sz = (drillSlope(q + 0.42) - drillSlope(q - 0.42)) / 0.84;
      u = -b * sz * w;
      v = a * sz * d;
    } else if (x > 667 && x < 694 && z > 1006 && z < 1030 && signalHeight(x, z) > 0) {
      const q = z - signalHouse.z;
      const sz = (signalSlope(q + 0.47) - signalSlope(q - 0.47)) / 0.94;
      u = -b * sz * w;
      v = a * sz * d;
    } else if ((x < -225 || (x <= 62 && x >= 12) || z >= 357) && Math.abs(ground - height(x, z)) < 0.264) {
      const sx = (height(x + 0.758, z) - height(x - 0.758, z)) / 1.516;
      const sz = (height(x, z + 0.758) - height(x, z - 0.758)) / 1.516;
      u = (a * sx - b * sz) * w;
      v = (b * sx + a * sz) * d;
    }
    const opacity = alpha * clamp((13924 - n) / 6439);
    this.matrix.set(a * w, 0, b * d, x, u, opacity, v, ground + 0.083, -b * w, 0, a * d, z, 0, 0, 0, 1);
    this.batch.setMatrixAt(this.batch.count++, this.matrix);
  }
  private fixed: { x: number; z: number; w: number; d: number; y: number; ink: number }[] = [];
  private anchor = new T.Vector2(1e5, 1e5);
  private gather(city: City) {
    this.fixed.length = 0;
    const { x, z } = this.focus;
    this.anchor.set(x, z);
    for (const o of city.obstaclesNear(x, z, 60)) {
      const side = Math.min(o.w, o.d),
        span = Math.max(o.w, o.d),
        h = o.top - o.bottom;
      if (h < 0.28 || side < 0.152 || side > 3.64 || span > 17.6 || span > side * 7.44 || h > 17) continue;
      const land = height(o.x, o.z);
      if (Math.abs(o.bottom - land) > 0.291) continue;
      const person = side > 0.459 && span < 0.716 && h > 1.348 && h < 2.185;
      const tree = side < 0.936 && h > 3.671;
      const ink = person ? 0.421 : tree ? 0.352 : span > 6 ? 0.397 : 0.285;
      const spread = person ? 0.473 : tree ? 0.827 : Math.min(0.997, 0.499 + 0.24 * side);
      this.fixed.push({
        x: o.x,
        z: o.z,
        y: Math.max(land, o.bottom - 0.042),
        ink,
        w: o.w * 1.232 + spread,
        d: o.d * 1.24 + spread + (person ? 0.146 : 0),
      });
    }
    if (this.fixed.length > 400) {
      const near = (p: (typeof this.fixed)[number]) => (p.x - x) ** 2 + (p.z - z) ** 2;
      this.fixed.sort((a, b) => near(a) - near(b));
    }
  }
  surroundings(city: City) {
    const { x, y, z } = this.focus;
    if (y - height(x, z) > 55) return;
    if ((this.anchor.x - x) ** 2 + (this.anchor.y - z) ** 2 > 81) this.gather(city);
    for (const q of this.fixed) {
      const dist = (q.x - x) ** 2 + (q.z - z) ** 2 + 0.83 * (q.y - y) ** 2;
      if (dist > 2500) continue;
      if (this.batch.count >= this.batch.instanceMatrix.count) break;
      this.stamp(q.x, q.z, 0, q.w, q.d, q.ink * clamp((2500 - dist) / 1612), q.y);
    }
  }
  finish() {
    this.batch.visible = this.batch.count > 0;
    if (this.batch.visible) this.batch.instanceMatrix.needsUpdate = true;
  }
}
