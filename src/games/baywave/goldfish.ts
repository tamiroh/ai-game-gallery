import * as T from "three";
import { Kit, Fx } from "./kit";
import { TAU } from "./map";
import { booths, Menu, stallFront } from "./summer-menu";
import type { Scenery } from "./scenery";

const { sin, cos } = Math;
const skins = [0xf03c19, 0xff9c24, 0xfff1c5];
export function minnow(id: number, t: number) {
  const school = Math.floor(id / 3);
  const sign = school % 2 === 0 ? 1 : -1;
  const scatter = 0.181 * sin(t * 0.731 + school);
  const a = ((id % 3) * TAU) / 3 + t * (0.841 + 0.076 * school) * sign + school * 1.267 + scatter;
  const x = 0.957 * (school - 1.5) + 0.312 * cos(a);
  const z = 0.236 * sin(a);
  const y = 0.015 + 0.011 * sin(3 * a + id);
  const swim = 0.163 * sin(10.617 * t + id * 3.116);
  const yaw = Math.atan2(-0.312 * sign * sin(a), 0.236 * sign * cos(a)) + swim;
  return { x, y, z, yaw };
}
function tinyFish(k: Kit, style: number) {
  const tint = skins[style];
  const fin = style === 2 ? 0xff6932 : 0xffc356;
  k.oval(0, 0, 0, 0.11, 0.094, 0.176, tint, Fx.lacquer, 8, 5);
  k.oval(0, 0.027, 0.023, 0.055, 0.068, 0.079, style === 2 ? 0xff4429 : tint, Fx.lacquer, 6, 4);
  for (const d of [-1, 1]) {
    k.oval(d * 0.034, 0, -0.084, 0.057, 0.059, 0.097, tint, Fx.paint, 6, 4, 0, -0.546 * d);
    k.oval(d * 0.048, -0.001, 0.003, 0.058, 0.022, 0.041, fin, Fx.paint, 5, 3, 0, d * 0.473);
    k.oval(d * 0.041, 0.017, 0.044, 0.021, 0.021, 0.021, 0x281c34, Fx.lacquer, 6, 4);
  }
}
export function goldfish(s: Scenery) {
  const k = new Kit(),
    form = new T.Object3D();
  const pools = booths
    .filter((b) => b.t === Menu.Fish)
    .map((b) => ({ ...stallFront(b), angle: b.angle, seed: b.seed }));
  const shoals = skins.map((_, i) => {
    tinyFish(k, i);
    const m = new T.InstancedMesh(k.build(), s.view.material, 4 * pools.length);
    m.instanceMatrix.setUsage(T.DynamicDrawUsage);
    m.frustumCulled = false;
    s.view.scene.add(m);
    return m;
  });
  return (time: number) => {
    const p = s.view.camera.position;
    let n = 0;
    for (const tank of pools) {
      const { x, z, angle, seed } = tank;
      if ((x - p.x) ** 2 + (z - p.z) ** 2 + (p.y - 1.3) ** 2 > 24 ** 2) continue;
      const ca = cos(angle),
        sa = sin(angle);
      for (let i = 0; i < 12; i++) {
        const fish = minnow(i, time + seed);
        form.position.set(x + ca * fish.x + sa * fish.z, 1.241 + fish.y, z - sa * fish.x + ca * fish.z);
        form.rotation.set(0, angle + fish.yaw, 0);
        form.updateMatrix();
        shoals[i % 3].setMatrixAt(n + Math.floor(i / 3), form.matrix);
      }
      n += 4;
    }
    for (const batch of shoals) {
      batch.count = n;
      batch.visible = n > 0;
      if (n) batch.instanceMatrix.needsUpdate = true;
    }
  };
}
