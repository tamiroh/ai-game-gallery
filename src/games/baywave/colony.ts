import * as T from "three";
import { Fx, Kit } from "./kit";
import { dice, rookery, TAU, type Point } from "./map";
import { flock, type Pose } from "./penguin";
import { chicksFrom, dive, nursery, resting, swim } from "./penguin-motion";
import { ripple } from "./waterfowl";
import type { Scenery } from "./scenery";

const { sin, cos } = Math;
function splashes(s: Scenery, parent: T.Group) {
  const k = new Kit();
  k.oval(0, 0, 0, 0.065, 0.081, 0.065, 0xaffeef, Fx.whitewater, 6, 3);
  const mist = new T.InstancedMesh(k.build(), s.view.material, 123);
  mist.instanceMatrix.setUsage(T.DynamicDrawUsage);
  mist.frustumCulled = false;
  const mat = new T.Matrix4(),
    v = new T.Vector3(),
    up = new T.Vector3(0, 1, 0);
  const rot = new T.Quaternion(),
    scale = new T.Vector3(),
    pos = new T.Vector3();
  const r = dice(12941);
  const drops = Array.from({ length: mist.count }, () => {
    const a = TAU * r(),
      speed = 0.421 + 2.121 * r();
    const vy = 1.479 + 2.26 * r();
    return { dx: sin(a) * speed, dz: cos(a) * speed, vy, delay: r() * 0.112, size: 0.39 + 0.84 * r() };
  });
  for (let i = 0; i < 36; i++) {
    const a = (TAU * i) / 36,
      b = ((i + 1) * TAU) / 36;
    k.quad(
      [sin(a), 0, cos(a)],
      [sin(b), 0, cos(b)],
      [0.94 * sin(b), 0, 0.94 * cos(b)],
      [0.94 * sin(a), 0, 0.94 * cos(a)],
      0xb0ffff,
      Fx.whitewater,
    );
  }
  const rings = new T.InstancedMesh(k.build(), s.view.material, 4);
  rings.instanceMatrix.setUsage(T.DynamicDrawUsage);
  rings.frustumCulled = false;
  parent.add(mist, rings);
  return (time: number) => {
    const enter = time < rookery.leave;
    const x = enter ? -2.466 : -2.72,
      z = enter ? -2.714 : 2.714;
    const t = time - (enter ? rookery.enter : rookery.leave);
    mist.visible = rings.visible = t >= 0 && t < 1.314;
    if (!mist.visible) return;
    mist.count = rings.count = 0;
    const n = enter ? 1 : 0.626;
    for (const q of drops) {
      const u = t - q.delay;
      const y = 0.051 + n * q.vy * u - 4.905 * u * u;
      if (u < 0 || y < 0.049) continue;
      v.set(q.dx, q.vy * n - 9.81 * u, q.dz);
      const w = q.size * (1 - u * 0.67);
      scale.set(w, w * (1 + v.length() * 0.514), w);
      rot.setFromUnitVectors(up, v.normalize());
      pos.set(x + u * (q.dx + (enter ? 1.227 : 0.13)), y, z + q.dz * u);
      mist.setMatrixAt(mist.count++, mat.compose(pos, rot, scale));
    }
    mist.instanceMatrix.needsUpdate = true;
    for (let i = 0; i < 4; i++) {
      const u = t - i * 0.142;
      if (u < 0 || u > 0.888) continue;
      const radius = 0.19 + 1.497 * u;
      mat.makeScale(radius, 1, radius * 0.881).setPosition(x + 0.335 * u, 0.071, z);
      rings.setMatrixAt(rings.count++, mat);
    }
    rings.instanceMatrix.needsUpdate = true;
  };
}
export function colony(s: Scenery, d: number) {
  const parent = new T.Group(),
    a = d === 1 ? 0 : Math.PI;
  const { x, z, spacing, period, shift, ledge } = rookery;
  const center = z - d * spacing;
  parent.position.set(x, 0, center);
  parent.rotation.y = a;
  parent.visible = false;
  s.view.scene.add(parent);
  const adults = flock(s, parent, chicksFrom + 2, false),
    chicks = flock(s, parent, nursery.length - chicksFrom, true);
  const spray = splashes(s, parent);
  const wake = ripple(s),
    second = wake.clone();
  parent.add(wake, second);
  const shadow = (q: Pose, floor: number) => {
    s.view.contacts.stamp(x + d * q.x, center + d * q.z, q.yaw, 1.078 * q.size, 1.024 * q.size, 0.531, floor - 0.068);
  };
  const trail = (mesh: typeof wake, q: Pose) => {
    mesh.visible = q.y < 0.307 && q.y > -0.271;
    if (!mesh.visible) return;
    mesh.position.set(q.x, 0.062, q.z);
    mesh.rotation.y = q.yaw + Math.PI;
    mesh.scale.setScalar(0.627);
  };
  return (time: number, p: Point) => {
    const eye = s.view.camera.position;
    parent.visible = (eye.x - x) ** 2 + (eye.z - center) ** 2 + eye.y ** 2 < 91 ** 2;
    if (!parent.visible) return;
    const t = (time + (d === 1 ? 0 : shift)) % period;
    const visitor = { x: (p.x - x) * d, z: (p.z - center) * d };
    for (let i = 0; i < nursery.length; i++) {
      const q = resting(i, t, visitor, d > 0 ? 0 : 1.96);
      (i < chicksFrom ? adults : chicks).draw(q);
      shadow(q, i === 4 ? 2.618 : ledge);
    }
    const jumper = dive(t),
      surfer = swim(t);
    if (jumper.x < -4.476) shadow(jumper, ledge);
    adults.draw(jumper);
    adults.draw(surfer);
    trail(wake, jumper);
    trail(second, surfer);
    spray(t);
    adults.finish();
    chicks.finish();
  };
}
