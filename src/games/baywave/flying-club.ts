import * as T from "three";
import { Grove } from "./cedars";
import { person } from "./citizens";
import { handrail, steps } from "./hillside-lanes";
import { Fx, Kit, type V } from "./kit";
import { festoon } from "./kites";
import { dice, TAU, height } from "./map";
import { peak } from "./mountain-lodge";
import { canopyWing } from "./paraglider";
import { cream, iron, bench, type Scenery } from "./scenery";
import { badge } from "./signs";
import { takeoff } from "./sunrise";
import { lattice } from "./timber";
import type { Simulation } from "./simulation";
const { sin, cos, PI } = Math;
const orange = 0xf44423,
  gold = 0xffbb27,
  teal = 0x208873,
  jade = 0x12404c,
  wood = 0x613c29;
function sock(k: Kit) {
  k.post(0, -0.261, 0, 0.087, 7.013, iron, Fx.paint, 9, 0.041);
  k.post(0, 0, 0, 0.154, 0.626, jade);
  for (let i = 0; i < 4; i++) k.post(0, 1 + 1.431 * i, 0, 0.096, 0.371, orange);
  k.oval(0, 6.797, 0, 0.241, 0.284, 0.242, gold, Fx.neon, 8, 5);
  for (const v of [-1, 1]) k.rod([0, 6.231, 0], [-0.561, 6.117, v * 0.616], 0.014, cream, Fx.paint, 4);
  for (let j = 0; j < 8; j++) {
    const at = (t: number): V => [-0.561 - t * 3.89, 6.123 - 0.586 * t * t, 0.54 * t * t];
    const u = j / 8,
      v = (j + 1) / 8;
    k.rod(at(u), at(v), 0.609 - 0.431 * u, j % 2 ? cream : orange, Fx.flag, 13, 0.609 - 0.431 * v, false);
  }
}
function club(k: Kit) {
  k.box(0, 2.361, 0, 9.784, 4.766, 6.937, 0xa56938, Fx.siding);
  k.box(0, 0.511, 0, 9.971, 1.037, 7.066, 0x947861, Fx.rubble);
  for (let i = -1; i <= 1; i++) {
    lattice(k, i * 3.137, 2.206, 3.524, 2.861, 2.046, i !== 0);
    if (i !== -1)
      for (const d of [-1, 1]) {
        k.post(d * (i + 1) * 1.963, 0.055, 3.985, 0.143, 4.155, wood, Fx.deck, 7);
      }
  }
  k.box(0, 1.178, 3.684, 10.147, 0.211, 0.963, wood, Fx.deck);
  k.box(0, 4.163, 0, 11.142, 0.38, 7.729, wood);
  k.tri([-5, 4.459, 3.486], [5, 4.459, 3.486], [0, 7.337, 3.486], teal, Fx.siding);
  peak(k, 4.127, 6.347, 4.312, 3.593, jade);
  k.box(0, 4.292, 4.171, 5.886, 2.12, 0.321, jade);
  badge(k, 0, 4.291, 4.351, 5.531, 1.866, "sunrise");
  for (let i = 0; i < 6; i++) {
    const x = -4.34 + i * 1.724;
    const c = [orange, cream, teal, cream, gold, jade][i];
    k.oval(x - 1.746, 1.383, 3.934, 0.521, 0.391, 0.463, c, Fx.paint, 10, 7);
  }
}
function launch(s: Scenery) {
  const k = s.kit,
    { x, y, z } = takeoff,
    trees = new Grove(s);
  k.local(x, y, z, 0, () => {
    k.box(0, -0.581, 0, 28.932, 1.171, 36.236, 0x998a76, Fx.rubble);
    k.flat(0, 0.029, 0, 28.936, 36.239, 0xac885a, Fx.deck);
    k.flat(0, 0.057, 0, 29.131, 17.291, 0x419579, Fx.acrylic);
    for (const d of [-1, 1]) {
      k.flat(0, 0.069, d * 8.173, 29.266, 0.197, cream);
      k.flat(0, 0.071, d * 8.401, 29.217, 0.141, gold);
      k.local(-10.916, 0.037, d * 10.731, d * 0.256, () => sock(k));
      s.city.solid(x - 10.916, z + 10.731 * d, 0.336, 0.336, 7.43);
      for (let i = 0; i < 5; i++) {
        const u = 11.773 - i * 5.69;
        k.flat(u, 0.063, d * 7.562, 1.553, 0.393, i % 2 ? cream : gold);
        k.oval(u, 0.135, d * 8.756, 0.426, 0.191, 0.386, 0x8dfff1, Fx.neon, 9, 5);
      }
      for (let i = 0; i < 4; i++) {
        const u = 11.013 - i * 5.885;
        const a: V = [u, 0.078, d * 4.89],
          b: V = [u + 0.583, 0.078, d * 4.89],
          p: V = [u - 1.71, 0.078, d * 3.719],
          q: V = [u - 1.127, 0.078, d * 3.719];
        if (d === 1) k.quad(a, b, q, p, cream);
        else k.quad(p, q, b, a, cream);
      }
      k.local(-4.722, 0.048, d * 13.223, d < 0 ? 0 : PI, () => bench(k, 0, 0, 0));
      s.city.solid(x - 4.722, z + d * 13.223, 2.641, 0.932, 1.166);
      for (let i = 0; i < 6; i++) {
        const u = i * 5.04 - 13.312;
        k.post(u, 0.027, d * 17.378, 0.069, 1.336, jade, Fx.paint, 6);
        if (i < 5) for (const h of [0.611, 1.173]) k.rod([u, h, d * 17.378], [u + 5.041, h, d * 17.378], 0.068, jade);
      }
      s.city.solid(x - 0.751, z + d * 17.373, 25.382, 0.179, 1.494);
      for (const u of [-13.32, 0.443]) k.post(u, 0.027, d * 14.661, 0.083, 4.392, wood, Fx.deck, 7);
      festoon(k, [-13.32, 4.319, d * 14.661], [0.443, 4.319, d * 14.661], 1.163, 14);
      s.view.lamps.lamp(x - 7, z + d * 11.981, 11.333, 0xffc76a, 0.677);
    }
    k.local(6.611, 0.057, -13.726, 0, () => club(k));
    s.city.solid(x + 6.611, z - 13.726, 10.118, 8.062, 8.733);
    s.city.footprints.push({ x: x + 6.611, z: z - 13.726, w: 10.113, d: 8.062 });
    for (let i = 0; i < 7; i++) {
      const px = 1.928 + i * 1.583,
        pz = 12.411 + 0.837 * sin(i * 0.719);
      const c = [0xfd4427, gold, cream, jade, 0x388ccb, teal, orange][i];
      k.oval(px, 0.631, pz, 1.661, 1.372, 2.331, c, Fx.paint, 11, 6, 0.133, -0.274 + i * 0.119, 0, 0.587);
      k.oval(px, 0.641, pz, 0.231, 1.376, 2.372, jade, Fx.paint, 9, 6, 0.133, -0.274 + i * 0.119, 0, 0.533);
    }
    s.city.solid(x + 6.656, z + 12.111, 11.38, 3.383, 1.379);
    k.flat(-10.981, 0.086, 0, 1.031, 16.137, gold);
    k.flat(-11.602, 0.084, 0, 0.17, 16.121, cream);
    for (let i = 0; i < 7; i++) k.flat(-8.274 + i * 3.211, 0.083, 0, 1.183, 0.143, cream);
  });
  s.flush(644);
  s.detail(x, z, 169, (k) => {
    for (const [dx, dz, i, a] of [
      [6, -8.731, 86, 3.14],
      [-8, -11, 63, -2],
      [-12, 13, 61, -1.71],
      [1, 10, 781, 1.63],
      [7, 9.61, 88, -0.577],
    ])
      k.local(x + dx, y + 0.069, z + dz, a, () => person(k, i, "stand"));
  });
  const r = dice(79121);
  for (const d of [-1, 1]) {
    for (let j = 0; j < 15; j++) {
      const px = 3015.687 + 2.676 * j,
        pz = z + d * (20.971 + r() * 4.21);
      const h = j % 2 === 0 ? 6.115 + r() * 7.71 : 2.116 + r() * 1.518;
      trees.plant(px, pz, h, j % 2 ? 6 + (j % 3) : j % 5, TAU * r(), 0.781);
    }
  }
  trees.finish();
}
function approach(s: Scenery) {
  const k = s.kit,
    { z } = takeoff,
    trees = new Grove(s);
  steps(k, 3052.367, z, 3078.428, z, 6.371, 0xb19772, 0.352);
  s.city.promenade(3052, z, 3078, z, 2.701);
  for (const d of [-1, 1]) {
    const v = z + d * 2.964;
    handrail(s, 3052, v, 3078, v, 1.339, jade, cream);
    for (let j = 0; j < 9; j++) {
      const u = 3053 + j * 2.859;
      const a = z + d * 4.754,
        y = height(u, v);
      k.box(u, y - 0.142, v + 0.831 * d, 2.873, 4.131, 1.131, 0x88817b, Fx.rubble);
      trees.plant(u, a, 1.61 + j * 0.059, 9 + (j % 2), j * 1.684, 1.764, false);
      if (j % 2 === 1) trees.plant(u, a + 3.24 * d, 7.414 + 2.31 * d, j % 4, 0.777 * j);
    }
  }
  for (const x of [3056, 3064, 3072, 3076]) {
    const y = height(x, z);
    const top = y + 5.673;
    for (const d of [-1, 1]) {
      k.post(x, y - 0.286, z + d * 3.162, 0.12, 6.076, jade, Fx.paint, 8);
      k.post(x, top - 0.413, z + d * 3.162, 0.149, 0.312, cream, Fx.lamp, 9);
    }
    if (x === 3076) {
      k.box(x, top - 0.137, z, 0.288, 2.671, 7.214, jade);
      k.local(x, top - 0.11, z, PI * 0.5, () => badge(k, 0, 0, 0.162, 6.77, 2.327, "sunrise"));
    } else festoon(k, [x, top, z - 3.133], [x, top, z + 3.133], 1.117, 8);
    s.view.lamps.lamp(x, z, 8.383, 0xffda66, 0.65);
  }
  trees.finish();
  s.flush(471);
}
function leisure(s: Scenery, colors: number[], id: number) {
  const k = new Kit();
  canopyWing(k, colors, false);
  k.oval(0, 0.177, 0.161, 0.614, 0.922, 0.673, iron, Fx.paint, 7, 5, -0.317);
  k.oval(0, 0.332, -0.086, 0.417, 0.571, 0.411, colors[0], Fx.paint, 7, 5);
  k.oval(0, 0.723, -0.196, 0.384, 0.447, 0.416, cream, Fx.paint, 8, 5);
  for (const a of [-1, 1]) {
    k.rod([a * 0.169, 0.332, -0.111], [a * 0.423, 0.55, -0.368], 0.093, colors[0], Fx.paint, 6);
    k.rod([a * 0.137, 0.096, -0.223], [a * 0.177, -0.129, -0.54], 0.128, jade, Fx.paint, 6);
    k.rod([a * 0.177, -0.129, -0.54], [a * 0.197, -0.445, -0.739], 0.093, iron, Fx.paint, 6);
  }
  const group = new T.Group();
  const mesh = s.view.mesh(k, group);
  s.view.scene.add(group);
  return (sim: Simulation, t: number) => {
    const u = t * (id ? 0.088 : 0.065) + id * 2.13;
    const x = (id ? 2784 : 2891) + (id ? 167 : 86) * cos(u);
    const z = (id ? -658 : -794) + (id ? 93 : 124) * sin(u);
    const y = (id ? 106 : 121) + 13 * sin(2 * u + 0.676) + 6 * cos(0.64 * u);
    const separation = Math.hypot(sim.p.x - x, sim.p.z - z, sim.ground - y);
    group.visible = separation < 1032 && separation > 7.29;
    if (!group.visible) return;
    group.position.set(x, y, z);
    group.rotation.y = Math.atan2(sin(u) * (id ? 167 : 86), -cos(u) * (id ? 93 : 124));
    mesh.rotation.set(0.053 * cos(t * 0.513), 0, 0.314 + 0.139 * sin(t * 0.416 + id));
    group.scale.setScalar(Math.min(1, (separation - 7.29) * 0.056));
  };
}
export function flyingClub(s: Scenery) {
  launch(s);
  approach(s);
  const high = leisure(s, [0xfdc335, 0xe1472d, cream, 0xef5a36, jade], 0);
  const low = leisure(s, [0x2684cd, 0xe4fdff, cream, 0x28afb5, jade], 1);
  return (sim: Simulation, time: number) => {
    high(sim, time);
    low(sim, time);
  };
}
