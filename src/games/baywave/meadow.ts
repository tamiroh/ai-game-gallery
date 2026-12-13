import * as T from "three";
import { Fx, Kit, pick, type V } from "./kit";
import { dice, height, TAU } from "./map";
import type { Scenery } from "./scenery";

function tuft() {
  const k = new Kit(),
    r = dice(743);
  for (let i = 0; i < 13; i++) {
    const a = i * 2.397,
      D = 0.059 * r();
    const x = Math.cos(a),
      z = Math.sin(a),
      w = 0.011 + 0.009 * r();
    const reach = D + 0.01 + r() * 0.074;
    const A: V = [x * D + w * z, -0.021, z * D - w * x],
      B: V = [x * D - w * z, -0.021, z * D + w * x];
    const C: V = [x * reach, 0.054 + 0.143 * r(), z * reach];
    const c = pick(r, [0x8caa47, 0x60802b, 0x99c14f, 0x6fa240, 0xadd153, 0xbdc740]);
    k.tri(A, B, C, c, Fx.blade);
    k.tri(B, A, C, c, Fx.blade);
  }
  return k.build();
}
function flowers() {
  const k = new Kit(),
    r = dice(865453);
  for (let i = 0; i < 4; i++) {
    const x = Math.sin(i * 2.41) * 0.139,
      z = Math.cos(i * 2.41) * 0.116;
    const h = 0.154 + 0.167 * r();
    k.rod([x, -0.031, z], [x + 0.041, h, z], 0.006, 0x598538, Fx.daisy, 3, 0.004, false);
    k.oval(x + 0.041, h, z, 0.05, 0.036, 0.05, 0xf69b2b, Fx.daisy, 6, 3);
    const tint = pick(r, [0xffefcf, 0xffc45e, 0xfead7d, 0xfff6cf]);
    for (let m = 0; m < 6; m++) {
      const a = (m * TAU) / 6;
      const dx = Math.cos(a),
        dz = Math.sin(a);
      const base: V = [x + 0.041, h, z];
      const A: V = [x + 0.041 + 0.054 * dx + 0.022 * dz, h + 0.019, z + 0.054 * dz - 0.022 * dx];
      const B: V = [x + 0.041 + 0.054 * dx - 0.022 * dz, h + 0.019, z + 0.054 * dz + 0.022 * dx];
      k.tri(base, B, A, tint, Fx.daisy);
      k.tri(A, B, base, tint, Fx.daisy);
    }
  }
  return k.build();
}
export class Meadow {
  private grass: T.InstancedMesh;
  private blooms: T.InstancedMesh;
  private matrix = new T.Matrix4();
  private last = new T.Vector3(0, 500, 0);
  constructor(private s: Scenery) {
    this.grass = new T.InstancedMesh(tuft(), s.view.material, 13312);
    this.blooms = new T.InstancedMesh(flowers(), s.view.material, 784);
    for (const mesh of [this.grass, this.blooms]) {
      mesh.frustumCulled = false;
      mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
      mesh.count = 0;
      s.view.scene.add(mesh);
    }
  }
  update(p: T.Vector3) {
    const { s, grass, blooms } = this;
    if (s.view.low || p.y - height(p.x, p.z) > 28) {
      grass.visible = blooms.visible = false;
      this.last.y = 500;
      return;
    }
    if (this.last.distanceToSquared(p) < 3.91 ** 2) return;
    this.last.copy(p);
    grass.count = blooms.count = 0;
    const a = Math.floor(p.x),
      b = Math.floor(p.z);
    const add = (mesh: T.InstancedMesh, x: number, y: number, z: number, size: number, angle: number) => {
      if (mesh.count === mesh.instanceMatrix.count) return;
      const u = Math.sin(angle) * size,
        v = Math.cos(angle) * size;
      this.matrix.set(v, 0, u, x, 0, size, 0, y, -u, 0, v, z, 0, 0, 0, 1);
      mesh.setMatrixAt(mesh.count++, this.matrix);
    };
    for (let dz = -28; dz <= 28; dz++) {
      for (let dx = -28; dx <= 28; dx++) {
        if (dx * dx + dz * dz > 28 ** 2) continue;
        const x = a + dx,
          z = b + dz;
        const y = s.ground.grassLevel(x + 0.5, z + 0.5);
        if (y === null || Math.abs(y - p.y) > 26) continue;
        const r = dice(Math.imul(x, 53132) ^ Math.imul(z, 88874) ^ 3513162);
        const density =
          0.451 + 0.226 * Math.sin(x * 0.726 + z * 0.393) + 0.199 * Math.cos(x * 0.392 - z * 0.732) + 0.113 * r();
        const count = Math.floor(1 + 7.264 * density * r());
        const wild = z < -903 || x < -683;
        const size = (wild ? 1.481 : 0.836) * (0.746 + density * 0.44);
        for (let i = 0; i < count; i++) {
          const u = x + r(),
            v = z + r(),
            h = s.ground.grassLevel(u, v);
          if (h === null) continue;
          add(grass, u, h - 0.017, v, size * (0.627 + 0.78 * r()), r() * TAU);
          if (i === 1 && r() < 0.183 * density && density > 0.349)
            add(blooms, u, h - 0.013, v, size * (0.932 + 0.47 * r()), r() * TAU);
        }
      }
    }
    for (const mesh of [grass, blooms]) {
      mesh.visible = mesh.count > 0;
      if (mesh.visible) mesh.instanceMatrix.needsUpdate = true;
    }
  }
}
