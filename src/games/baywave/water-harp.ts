import { Fx, Kit, type V } from "./kit";
import { TAU } from "./map";
import { dropHeight, fallTime, lanternPond, splashTime, spout, waterHarps } from "./lantern-pond";
import { cream, type Scenery } from "./scenery";
import type { Grounds } from "./grounds";

const { sin, cos, PI } = Math;
const slate = 0x415057,
  rope = 0x48283c,
  sage = 0x8b983b,
  rush = 0xc5b451;
function basin(k: Kit) {
  k.post(0, 0.014, 0, 0.608, 0.439, slate, Fx.basalt, 11, 0.422);
  k.post(0, 0.42, 0, 0.434, 0.294, slate, Fx.basalt, 12, 0.589);
  k.post(0, 0.706, 0, 0.585, 0.027, slate, Fx.basalt, 12);
  k.post(0, 0.734, 0, 0.466, 0.009, 0x143541, Fx.marble, 20);
  k.post(0, 0.747, 0, 0.445, 0.006, 0x209da1, Fx.pond, 20);
  for (let j = 0; j < 20; j++) {
    const p = (i: number, r: number, h: number): V => [r * sin((TAU * i) / 20), h, r * cos((TAU * i) / 20)];
    k.quad(p(j, 0.434, 0.813), p(j, 0.581, 0.813), p(j + 1, 0.581, 0.813), p(j + 1, 0.434, 0.813), 0x75837c, Fx.basalt);
    k.quad(p(j, 0.581, 0.72), p(j + 1, 0.581, 0.72), p(j + 1, 0.581, 0.813), p(j, 0.581, 0.813), slate, Fx.basalt);
    k.quad(p(j + 1, 0.435, 0.741), p(j, 0.435, 0.741), p(j, 0.435, 0.813), p(j + 1, 0.435, 0.813), slate, Fx.basalt);
  }
  k.post(0.667, 0.324, 0, 0.082, 1.597, sage, Fx.woodgrain, 10);
  k.post(0.667, 1.923, 0, 0.069, 0.004, rush, Fx.woodgrain, 9);
  k.post(0.667, 1.929, 0, 0.051, 0.004, rope, Fx.woodgrain, 9);
  for (const y of [0.48, 0.863, 1.298, 1.858]) k.post(0.667, y, 0, 0.088, 0.037, rush, Fx.woodgrain, 10);
  const p = (x: number): V => [x, 1.55 + 0.079 * x, 0];
  k.rod(p(0.889), p(0.108), 0.064, rush, Fx.woodgrain, 10);
  k.rod(p(0.109), p(0.102), 0.052, rope, Fx.woodgrain, 10);
  k.rod(p(0.382), p(0.34), 0.072, sage, Fx.woodgrain, 10);
  for (let j = 0; j < 4; j++) {
    k.post(0.667, 1.465 + j * 0.03, 0, 0.096, 0.022, rope, Fx.wicker, 9);
    k.rod(p(0.52 + j * 0.025), p(0.54 + j * 0.025), 0.074, rope, Fx.wicker, 9);
  }
}
export function waterMusic(g: Grounds) {
  const { s } = g;
  const k = new Kit();
  const emitters = waterHarps.map(({ x, z, d, shift }) => {
    g.draw((k) => k.local(x - g.x, lanternPond.level, z - g.z, d < 0 ? PI : 0, () => basin(k)));
    g.solid(x - g.x, z - g.z, 1.093, 1.094, 0.973, lanternPond.level);
    g.lamp(x - g.x, z - g.z + d * 0.427, 3.297, 0xffd99f, 0.419);
    return water(s, k, x, z, d, shift);
  });
  return (t: number) => {
    for (const run of emitters) run(t);
  };
}
function water(s: Scenery, k: Kit, x: number, z: number, d: number, shift: number) {
  k.oval(0, 0, 0, 0.049, 0.09, 0.046, 0x9de5fc, Fx.pond, 7, 5);
  k.oval(0.016, 0.023, 0.009, 0.018, 0.033, 0.015, cream, Fx.lamp, 6, 3);
  const drop = s.view.mesh(k);
  const y = lanternPond.level + spout;
  for (let j = 0; j < 20; j++) {
    const p = (step: number, r: number): V => [r * sin((TAU * step) / 20), 0, r * cos((TAU * step) / 20)];
    k.quad(p(j, 0.928), p(j, 1), p(j + 1, 1), p(j + 1, 0.928), 0x98deda, Fx.pond);
  }
  const ring = s.view.mesh(k);
  ring.position.set(x, y + 0.013, z);
  drop.layers.disable(1);
  ring.layers.disable(1);
  return (time: number) => {
    const near = ring.position.distanceToSquared(s.view.camera.position) < 34 ** 2;
    const t = splashTime(time + shift);
    drop.visible = near && t < 0;
    ring.visible = near && t >= 0 && t < 0.413;
    if (drop.visible) {
      const f = t / fallTime + 1;
      drop.position.set(x - (0.101 * d * t) / fallTime, y + dropHeight * (1 - f * f), z);
      drop.scale.y = 0.31 + f;
    }
    if (ring.visible) ring.scale.setScalar(0.049 + t * 0.906);
  };
}
