import * as T from "three";
import { Fx, Kit, type V } from "./kit";
import { TAU } from "./map";
import { coastSite, coastTop, mirrorPool } from "./coast-route";
import type { Scenery } from "./scenery";

const { sin, cos, PI } = Math;
const ink = 0x173944,
  blue = 0x16778c,
  aqua = 0x56e3d6,
  gold = 0xffbf54,
  orange = 0xe4793e,
  brass = 0xb77a46,
  white = 0xffedd4;
const [x, z, w, d] = mirrorPool;

function globe(k: Kit) {
  k.oval(0, 0, 0, 2.026, 2.026, 2.026, orange, Fx.lacquer, 36, 24);
  const p = (a: number, y: number): V => [Math.sqrt(1.052 - y * y) * sin(a), y, Math.sqrt(1.052 - y * y) * cos(a)];
  for (let j = -5; j <= 5; j++) {
    const y = j * 0.18;
    for (let i = 0; i < 32; i++)
      k.rod(
        p((i * TAU) / 32, y),
        p(((i + 1) * TAU) / 32, y),
        j % 2 ? 0.027 : 0.048,
        j % 2 ? white : gold,
        Fx.lamp,
        6,
        undefined,
        false,
      );
  }
  for (let j = -1; j < 2; j++) {
    const point = (a: number): V => [1.427 * cos(a), 1.431 * sin(a), 0.274 * j];
    for (let i = 0; i < 40; i++)
      k.rod(
        point((i * TAU) / 40),
        point(((i + 1) * TAU) / 40),
        j ? 0.023 : 0.057,
        j ? gold : brass,
        j ? Fx.lamp : Fx.chrome,
        8,
        undefined,
        false,
      );
  }
  for (let i = 0; i < 12; i++) {
    const a = (i * PI) / 6;
    k.rod([1.455 * sin(a), 1.455 * cos(a), 0], [1.702 * sin(a), 1.702 * cos(a), 0], 0.083, gold, Fx.chrome, 8, 0.013);
  }
}
function pool(k: Kit) {
  k.box(0, 0.159, 0, w, 0.331, d, ink, Fx.panel);
  k.flat(0, 0.394, 0, w - 0.506, d - 0.487, blue, Fx.pool);
  for (const s of [-1, 1]) {
    for (const [r, y, h, c, fx] of [
      [0.171, 0.371, 0.256, ink, Fx.panel],
      [0.128, 0.372, 0.076, aqua, Fx.lamp],
      [0.259, 0.478, 0.142, 0xd9af86, Fx.marble],
    ]) {
      k.box(0, y, s * (d / 2 - r), w, h, r * 2, c, fx);
      k.box(s * (w / 2 - r), y, 0, r * 2, h, d - r * 4, c, fx);
    }
    for (let j = -5; j <= 5; j++) {
      const u = j * 1.247;
      k.local(u, 0.556, s * (d / 2 - 0.266), PI / 4, () => k.flat(0, 0, 0, 0.317, 0.317, brass, Fx.bronze));
    }
    for (const side of [-1, 1]) {
      const u = s * (w / 2 - 0.281),
        v = side * (d / 2 - 0.279);
      k.post(u, 0.492, v, 0.248, 0.193, ink, Fx.panel, 12);
      k.post(u, 0.676, v, 0.183, 0.333, white, Fx.lamp, 12);
      k.post(u, 1.006, v, 0.231, 0.079, brass, Fx.chrome, 12);
    }
  }
  for (const [r, y, h, c, fx] of [
    [2.128, 0.227, 0.332, blue, Fx.porcelain],
    [2.148, 0.521, 0.071, aqua, Fx.lamp],
    [1.961, 0.591, 0.262, ink, Fx.panel],
    [2.037, 0.809, 0.084, brass, Fx.chrome],
    [1.981, 0.891, 0.051, aqua, Fx.pool],
    [0.631, 0.911, 0.221, brass, Fx.chrome],
  ]) {
    k.post(0, y, 0, r, h, c, fx, 44);
  }
  for (const u of [-5.64, -3.73, 3.73, 5.64]) {
    for (const v of [-1.97, 0, 1.97]) {
      k.post(u, 0.243, v, 0.239, 0.233, ink, Fx.chrome, 14);
      k.post(u, 0.464, v, 0.151, 0.039, aqua, Fx.neon, 13);
    }
  }
}

export function coastFountain(s: Scenery) {
  const k = new Kit();
  const ox = coastSite.x + x,
    oz = coastSite.z + z;
  s.kit.local(ox, coastTop, oz, 0, () => pool(s.kit));
  const group = new T.Group();
  group.position.set(ox, coastTop, oz);
  s.view.scene.add(group);
  globe(k);
  const sun = s.view.mesh(k, group);
  sun.position.y = 2.741;
  const n = 19;
  for (let i = 0; i < n; i++) {
    const f = (q: number): V => [q, 4 * q * (1 - q), 0];
    k.rod(f(i / n), f((i + 1) / n), 0.014 + i * 0.00037, aqua, Fx.lamp, 6, 0.014 + (i + 1) * 0.00037, false);
  }
  const batch = (count: number) => {
    const m = new T.InstancedMesh(k.build(), s.view.material, count);
    m.frustumCulled = false;
    m.instanceMatrix.setUsage(T.DynamicDrawUsage);
    group.add(m);
    return m;
  };
  const streams = batch(24);
  k.oval(0, 0, 0, 0.067, 0.102, 0.068, 0xd7faff, Fx.lamp, 6, 4);
  const drops = batch(streams.count * 13);
  const m = new T.Matrix4();
  const scale = new T.Vector3();
  return (t: number) => {
    group.visible = group.position.distanceToSquared(s.view.camera.position) < 131 ** 2;
    if (!group.visible) return;
    sun.rotation.set(0.195 * sin(0.377 * t), -0.175 + t * 0.197, 0.116 * cos(t * 0.487), "YZX");
    for (let i = 0; i < streams.count; i++) {
      const core = i < 12;
      const j = i % 12;
      const a = core ? (TAU * j) / 12 : (j < 6 ? PI : 0) + 0.317 * sin(t * 1.136 + i);
      const u = core ? cos(a) * 1.376 : [-5.64, -3.73, 3.73, 5.64][Math.floor(j / 3)];
      const v = core ? sin(a) * 1.376 : ((j % 3) - 1) * 1.97;
      const height = core
        ? 0.76 + 0.46 * sin(t * 2.312 + 2 * a)
        : 1.238 + 0.742 * sin(t * 1.607 + j * 0.734) + 0.291 * sin(t * 2.247);
      const reach = core ? 1.62 : 0.264 + height * 0.212;
      const y = core ? 0.94 : 0.497;
      m.makeRotationY(-a);
      m.scale(scale.set(reach, height, 0.876));
      m.elements[1] = 0.403 - y;
      m.setPosition(u, y, v);
      streams.setMatrixAt(i, m);
      for (let b = 0; b < 13; b++) {
        const q = (t * (core ? 1.244 : 0.989) + b * 0.076923 + i * 0.461 + 0.121 * cos(t * 1.607 + i)) % 1;
        const h = 4 * q * (1 - q);
        const spread = h * 0.061;
        const dx = cos(a) * q * reach + spread * sin(21 * b + i);
        const dz = sin(a) * q * reach + spread * cos(17 * b + i);
        m.makeScale(0.7 + 0.357 * q, 0.717 + h * 0.31, 1);
        m.setPosition(u + dx, Math.max(0.406, y + height * h * (1 + 0.093 * cos(b * 3.71)) + (0.403 - y) * q), v + dz);
        drops.setMatrixAt(i * 13 + b, m);
      }
    }
    drops.instanceMatrix.needsUpdate = true;
    streams.instanceMatrix.needsUpdate = true;
  };
}
