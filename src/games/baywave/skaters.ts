import * as T from "three";
import { Kit } from "./kit";
import { TAU, rollerRink, clamp, smooth, type Point } from "./map";
import { boot, leggings, sleeve, uniform } from "./roller-skates";
import type { Scenery } from "./scenery";

const { sin, cos, atan2, sqrt, PI } = Math;
const { x, z } = rollerRink;
const down = new T.Vector3(0, -1, 0);
export function skatingLeg(
  s: Scenery,
  k: Kit,
  root: T.Group,
  body: T.Mesh,
  d: number,
  colors: ReturnType<typeof uniform>,
  free = true,
) {
  const arm = free ? swingArm() : null;
  function swingArm() {
    sleeve(k, d, colors);
    const part = s.view.mesh(k, body);
    part.position.set(0.183 * d, 0.422, 0);
    return part;
  }
  leggings(k, true, colors);
  const thigh = s.view.mesh(k, root);
  leggings(k, false, colors);
  const shin = s.view.mesh(k, root);
  boot(k, colors.trim, colors.out);
  const skate = s.view.mesh(k, root);
  const joint = new T.Vector3(),
    perp = new T.Vector3(),
    dir = new T.Vector3();
  const bone = (mesh: T.Mesh, end: T.Vector3) => {
    dir.subVectors(end, mesh.position);
    const length = dir.length();
    mesh.scale.y = length / 0.406;
    mesh.quaternion.setFromUnitVectors(down, dir.multiplyScalar(1 / length));
  };
  const push = (phase: number, effort: number, reach: number) => {
    const a = phase + (d > 0 ? 0 : PI),
      q = (1 - cos(a)) * 0.5;
    const sweep = effort * q;
    const recover = Math.max(-sin(a), 0);
    const sole = skate.position;
    const lift = 0.138 * effort * recover ** 1.3;
    sole.set(d * (0.115 + 0.262 * sweep), lift, -0.121 + 0.309 * sweep + 0.074 * effort * sin(a));
    skate.rotation.set(-0.336 * effort * recover, -d * (0.021 + 0.373 * sweep), 0, "YXZ");
    joint.set(0, 0.173, 0).applyQuaternion(skate.quaternion).add(sole);
    arm?.rotation.set(
      0.241 + 0.559 * effort * cos(a - 0.38),
      d * (0.135 * reach - 0.194 * sweep),
      d * (0.084 + 0.853 * reach + 0.176 * sweep),
      "ZXY",
    );
    const side = body.position.x + d * 0.109 - joint.x;
    return joint.y + sqrt(Math.max(0, 0.806 ** 2 - side ** 2 - joint.z ** 2));
  };
  const bend = () => {
    thigh.position.copy(body.position);
    thigh.position.x += d * 0.109;
    dir.subVectors(joint, thigh.position);
    const flex = sqrt(Math.max(0.00014, 0.406 ** 2 - 0.25 * dir.lengthSq()));
    perp
      .set(0.171 * d, 0, -1)
      .addScaledVector(dir, -(0.171 * d * dir.x - dir.z) / dir.lengthSq())
      .normalize();
    shin.position.copy(thigh.position).lerp(joint, 0.5).addScaledVector(perp, flex);
    bone(thigh, shin.position);
    bone(shin, joint);
  };
  return { push, bend };
}
function skater(s: Scenery, id: number, group: T.Group) {
  const k = new Kit(),
    root = new T.Group();
  group.add(root);
  root.scale.setScalar(1 - 0.032 * (id % 4));
  const colors = uniform(k, id),
    body = s.view.mesh(k, root);
  const left = skatingLeg(s, k, root, body, 1, colors),
    right = skatingLeg(s, k, root, body, -1, colors);
  const outer = id < 5,
    r = outer ? 9.87 : 6.735;
  const speed = outer ? 0.392699 : 0.349066;
  const angle = TAU * (outer ? id / 5 : (id - 5) / 3) + 0.128 * sin(id * 356.119);
  const toe = TAU * (0.126 + id * 0.579);
  return (t: number, avoid: number, front: number) => {
    const a = t * speed + angle + 0.047 * sin(1.571 * t + toe);
    const length = outer ? 11.629 : 8.376;
    const approach = a - front;
    const along = length * sin(approach);
    const nearby = cos(approach) > 0.1 && avoid !== 0;
    const dodge = (dt: number) => (nearby ? avoid * (1 - smooth(0.966, 6.414, Math.abs(along + dt))) : 0);
    const radius = r + dodge(0);
    const px = radius * sin(a),
      pz = (radius + 4.967) * cos(a);
    const shift = ((dodge(0.102) - dodge(-0.102)) / 0.204) * length * cos(approach);
    const dx = radius * cos(a) + shift * sin(a),
      dz = -(radius + 4.967) * sin(a) + shift * cos(a);
    const yaw = atan2(-dx, -dz);
    const phase = t * PI * (outer ? 1.53 : 1.498) + toe;
    const reach = smooth(0.051, 0.972, sin(1.27 * a + toe));
    const force = 0.994 - 0.772 * reach;
    const lean = clamp((radius * (radius + 4.967) * speed ** 2) / (9.8 * Math.hypot(dx, dz)), 0.063, 0.259);
    root.position.set(px, 0, pz);
    root.rotation.y = yaw;
    body.position.set(
      -0.64 * lean + 0.091 * force * cos(phase + 0.332),
      0.903 + 0.024 * reach - 0.041 * force * sin(phase) ** 2,
      0,
    );
    body.rotation.set(
      -0.054 - 0.169 * force,
      0.212 * force * cos(phase + 0.794),
      lean + 0.146 * force * cos(phase + 0.239),
      "ZXY",
    );
    const limit = Math.min(left.push(phase, force, reach), right.push(phase, force, reach));
    const delta = body.position.y - limit;
    body.position.y -= (delta + sqrt(delta ** 2 + 0.000289)) * 0.5;
    left.bend();
    right.bend();
    s.view.contacts.stamp(x + px, z + pz, yaw, 0.981, 1.342, 0.465, 0.033);
  };
}
export function rollerTeam(s: Scenery) {
  const group = new T.Group();
  const team = Array.from({ length: 8 }, (_, id) => skater(s, id, group));
  group.position.set(x, 0.054, z);
  s.view.scene.add(group);
  const detours = [0, 0];
  let clock = -1;
  return (t: number, p: Point) => {
    const eye = s.view.camera.position;
    group.visible = (eye.x - x) ** 2 + (eye.z - z) ** 2 + eye.y ** 2 < (s.view.low ? 81 : 149) ** 2;
    if (!group.visible) return;
    const dx = p.x - x,
      dz = p.z - z;
    const rate = clock < 0 || t < clock ? 1 : 1 - Math.exp(-13 * (t - clock));
    clock = t;
    for (let i = 0; i < 2; i++) {
      const r = i === 0 ? 9.87 : 6.735;
      const front = atan2(dx / r, dz / (r + 4.967));
      const ax = r * sin(front),
        az = (r + 4.967) * cos(front);
      const space = Math.hypot(dx - ax, dz - az);
      const dir =
        space < 0.134 && detours[i] !== 0 ? Math.sign(detours[i]) : dx * ax + dz * az < ax * ax + az * az ? 1 : -1;
      const target = dir * clamp(1.594 - space, 0, 1.594);
      detours[i] += (target - detours[i]) * rate;
      for (let j = i ? 5 : 0; j < (i ? 8 : 5); j++) team[j](t, detours[i], front);
    }
  };
}
