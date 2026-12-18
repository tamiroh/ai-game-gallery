import * as T from "three";
import { person } from "./citizens";
import { type Grounds } from "./grounds";
import { Fx, Kit, type V } from "./kit";
import { dice, smooth, shipLift, type Point } from "./map";
import type { Contacts } from "./shade";
import { iron, cream } from "./scenery";

const { PI, sin } = Math;
const mask = 0x242e41,
  honey = 0xffad17,
  red = 0xc23424,
  silver = 0x9ba7ac;
const deck = 5.642,
  arcX = 3.883,
  arcY = deck + 1.201,
  arcZ = 3.192;
function technician(k: Kit) {
  person(k, 1739, "serve", false, "crew");
  k.oval(0, 1.534, -0.167, 0.481, 0.493, 0.266, mask, Fx.rubber, 12, 8, 0.223, 0, 0, 0.438);
  k.box(0, 1.577, -0.29, 0.347, 0.177, 0.101, 0x7b675f, Fx.paint, 0.223);
  k.box(0, 1.573, -0.318, 0.27, 0.116, 0.062, 0x214e61, Fx.glass, 0.223);
  for (const d of [-1, 1]) {
    k.rod([0.24 * d, 1.109, -0.294], [0.192 * d, 1.161, -0.492], 0.091, 0x994e28, Fx.lacquer, 8, 0.082);
    k.oval(0.192 * d, 1.164, -0.476, 0.167, 0.184, 0.172, 0xc6894a, Fx.paint, 9, 6);
  }
  k.rod([-0.217, 1.156, -0.462], [0.254, 1.156, -0.462], 0.043, iron, Fx.chrome, 7);
  k.rod([0, 1.153, -0.366], [0, 1.207, -0.621], 0.081, red, Fx.lacquer, 10, 0.049);
  k.rod([0, 1.184, -0.577], [0, 1.201, -0.844], 0.033, honey, Fx.chrome, 8, 0.022);
  for (let i = 0; i < 14; i++) {
    const p = (t: number): V => [-1.132 * t, 1.168 - 1.061 * sin(t * 2.027), -0.39 + 0.582 * t];
    k.rod(p(i / 14), p((i + 1) / 14), 0.022, mask, Fx.rubber, 5, 0.022, false);
  }
  k.box(-1.166, 0.276, 0.186, 0.618, 0.494, 0.518, red, Fx.panel);
  k.box(-1.166, 0.533, 0.187, 0.381, 0.064, 0.116, mask);
}
export function slipway(g: Grounds) {
  const x = 5.166,
    z = 3.411;
  g.solid(x, z, 2.087, 3.268, deck + 1.106);
  g.draw((k) => {
    for (const d of [-1, 1]) {
      const u = x + 0.892 * d,
        v = z + 1.406 * d;
      for (const n of [-1, 1]) {
        const a = x + n * 0.892;
        k.post(a, 0, v, 0.18, 0.134, iron, Fx.chrome, 8);
        k.post(a, 0.089, v, 0.069, deck + 0.946, silver, Fx.chrome, 8);
        for (const i of [0, 1]) {
          const h = 0.21 + i * 2.687;
          k.rod([u, h, z + 1.406 * n], [u, h + 2.704, z - 1.406 * n], 0.048, silver, Fx.chrome, 6);
          k.rod([a, h, v], [x - 0.892 * n, h + 2.704, v], 0.038, iron, Fx.chrome, 6);
        }
      }
      for (const y of [deck + 0.532, deck + 1.044]) {
        k.box(x, y, v, 1.946, 0.073, 0.091, honey);
        if (d === 1) k.box(u, y, z, 0.089, 0.081, 2.937, honey);
      }
      k.box(x + 0.331 * d, 2.987, z + 1.569, 0.06, 5.941, 0.131, honey);
    }
    for (const y of [0.176, 2.831, deck - 0.121]) {
      k.box(x, y, z, 2.045, 0.186, 3.064, iron, Fx.panel);
      k.box(x, y + 0.108, z, 2.051, 0.055, 3.073, honey);
    }
  });
  g.detail(x, z, 132, (k) => {
    k.local(arcX + 0.844 - x, deck, arcZ - z, PI / 2, () => technician(k));
    for (let i = 0; i < 17; i++) k.box(0, 0.277 + 0.326 * i, 1.564, 0.684, 0.051, 0.086, silver, Fx.chrome);
    for (const d of [-1, 1]) {
      k.box(d * 0.933, 1.187, 0, 0.084, 0.412, 2.781, honey);
      k.box(0, 1.187, d * 1.389, 1.753, 0.417, 0.082, cream);
      for (let i = -3; i <= 3; i++) k.box(0.974 * d, 1.19, 0.379 * i, 0.027, 0.392, 0.186, mask, Fx.paint, 0.343);
    }
  });
}
export function weld(g: Grounds) {
  const view = g.s.view,
    k = new Kit();
  k.rod([0, -0.05, 0], [0, 0.038, 0], 0.012, 0xff7414, Fx.neon, 5, 0.019);
  k.rod([0, 0.017, 0], [0, 0.057, 0], 0.022, 0xffea68, Fx.neon, 5, 0.012);
  const r = dice(313511),
    marks = Array.from({ length: 61 }, () => ({
      phase: r() * 0.746,
      life: 0.433 + r() * 0.541,
      vx: r() * 0.638 - 0.573,
      vy: -0.161 - r() * 1.86,
      vz: r() * 3.137 - 1.574,
      size: 0.459 + r() * 0.82,
    }));
  const m = new T.InstancedMesh(k.build(), view.material, marks.length);
  m.instanceMatrix.setUsage(T.DynamicDrawUsage);
  m.frustumCulled = false;
  m.visible = false;
  view.scene.add(m);
  k.oval(0, 0, 0, 0.147, 0.128, 0.161, 0xe5ffff, Fx.neon);
  for (let j = 0; j < 5; j++) k.box(0, 0, 0, 0.019, 0.446, 0.022, 0x7fdfff, Fx.neon, (PI * j) / 5);
  const flash = view.mesh(k);
  const tip = new T.Vector3(g.x + arcX, arcY, g.z + arcZ);
  flash.position.copy(tip);
  const pose = new T.Object3D(),
    up = new T.Vector3(0, 1, 0),
    velocity = new T.Vector3();
  return (time: number, eye: Point, shades: Contacts) => {
    const near = (eye.x - g.x) ** 2 + (eye.z - g.z) ** 2 < 109 ** 2;
    m.visible = flash.visible = false;
    if (!near) return;
    shades.stamp(g.x, g.z, 0, 15.66, 31.39, 0.353, 0.064);
    m.count = 0;
    const t = time % 16;
    for (const [start, duration] of shipLift.welds) {
      const q = t - start;
      if (q < 0 || q > duration + 1) continue;
      if (q < duration) {
        flash.visible = true;
        flash.scale.setScalar(
          (1.062 + 0.148 * sin(t * 77) + 0.152 * sin(t * 40)) *
            smooth(0, 0.087, q) *
            smooth(duration, duration - 0.097, q),
        );
        flash.rotation.x = t * 1.26;
        const light = view.light.readingLight.value;
        if (light.w === 0) light.set(tip.x + 0.193, tip.y - 0.056, tip.z, 0.711 * flash.scale.x);
      }
      for (const pt of marks) {
        const age = (q + pt.phase) % pt.life;
        if (age > q || q - age > duration) continue;
        velocity.set(pt.vx, pt.vy - 9.81 * age, pt.vz);
        const size = pt.size * (1 - age / pt.life);
        pose.position.set(tip.x + age * pt.vx, tip.y + age * (pt.vy - 4.905 * age), tip.z + age * pt.vz);
        pose.scale.set(size, size * velocity.length() * 0.611, size);
        pose.quaternion.setFromUnitVectors(up, velocity.normalize());
        pose.updateMatrix();
        m.setMatrixAt(m.count++, pose.matrix);
      }
    }
    if (m.count) {
      m.visible = true;
      m.instanceMatrix.needsUpdate = true;
    }
  };
}
