import * as T from "three";
import { Kit } from "./kit";
import { elephant } from "./machine";
import { TAU } from "./map";
import type { Scenery } from "./scenery";
import { dial, pointers } from "./foundry-dial";
import { gear, metal, boss } from "./wind-up";
import { footX, footZ, hull, neck, shoulders, canopy, carillon, key, tail } from "./elephant-shell";
import { mask, fan, iris } from "./elephant-mask";
import { trunk, callStrength, nod } from "./elephant-trunk";

const { PI, sin, cos, exp } = Math;
function drives(s: Scenery, k: Kit, root: T.Group, d: number) {
  const axle = new T.Group();
  root.add(axle);
  axle.position.set(d * 5.449, 7.844, 0);
  axle.rotation.y = (d * PI) / 2;
  gear(k, 2.013, 24, metal.brass);
  k.local(0, 0, 0.426, 0, () => boss(k, 0.583, metal.red));
  const drive = s.view.mesh(k, axle);
  const wheels = [-1, 1].map((f) => {
    gear(k, 1.342, 16, metal.edge);
    const pinion = s.view.mesh(k, axle);
    pinion.position.set(f * 3.219, -1.376, 0);
    const phase = Math.atan2(-1.376, f * 3.219) * 2.5 + PI / 16;
    return { pinion, phase };
  });
  return (t: number) => {
    const a = (TAU * t * d) / 6;
    drive.rotation.z = a;
    for (const { pinion, phase } of wheels) pinion.rotation.z = phase - 1.5 * a;
  };
}
export function brassElephant(s: Scenery, parent: T.Group) {
  const k = new Kit(),
    root = new T.Group(),
    head = new T.Group();
  root.position.set(elephant.x - parent.position.x, 0, elephant.z - parent.position.z);
  root.rotation.y = PI;
  root.add(head);
  head.position.set(0, shoulders, neck);
  parent.add(root);
  dial(k);
  s.view.mesh(k, root);
  pointers(k);
  const hand = s.view.mesh(k, root);
  hull(k);
  k.local(0, 0, -1.791, 0, () => canopy(k));
  s.view.mesh(k, root);
  carillon(k);
  const pipes = s.view.mesh(k, root);
  pipes.position.set(0, 14.491, -1.791);
  mask(k);
  s.view.mesh(k, head);
  const animate = trunk(s, k, root, head);
  key(k);
  const handle = s.view.mesh(k, root);
  handle.position.set(0, 8.638, -8.014);
  handle.rotation.order = "YXZ";
  handle.rotation.y = PI;
  tail(k);
  const braid = s.view.mesh(k, root);
  braid.position.set(0, 6.916, -7.728);
  braid.rotation.order = "YXZ";
  braid.rotation.y = PI;
  const sides = [-1, 1].map((d) => {
    for (const f of [-1, 1]) {
      const x = elephant.x + d * footX,
        z = elephant.z + f * footZ;
      s.city.solid(x, z, 3.721, 2.37, 6.49, 0);
      s.city.solid(x, z, 2.667, 3.713, 6.5, 0);
    }
    fan(k, d);
    const ear = s.view.mesh(k, head);
    ear.position.set(2.708 * d, 0, 0.114);
    iris(k);
    const pupil = s.view.mesh(k, head);
    pupil.rotation.y = 0.659 * d;
    pupil.position.set(d * 2.561, 0.246, 2.929);
    const gears = drives(s, k, root, d);
    return { d, ear, pupil, gears };
  });
  s.city.solid(elephant.x, elephant.z, 8.953, 12.874, 9.767, 4.173);
  s.city.solid(elephant.x, elephant.z - 7.921, 6.154, 3.964, 8.963, 6.106);
  s.view.lamps.lamp(elephant.x, elephant.z, 12.533, 0xffc146, 0.753);
  s.view.lamps.lamp(elephant.x, elephant.z - 10.411, 13.726, 0x7cffff, 0.43);
  return (t: number) => {
    const v = callStrength(t);
    nod(t, v, head.rotation);
    animate(t);
    const q = (t * PI) / 2;
    braid.rotation.z = 0.436 * sin(2 * q - 0.463) + 0.154 * sin(q);
    handle.rotation.z = -q / 4 + 0.071 * sin(2 * q);
    pipes.rotation.y = 0.5 * q;
    hand.rotation.y = -q / 4;
    const blink = 1 - 0.988 * exp(-156 * (sin(q + 0.256) + 0.193) ** 2);
    for (const { d, ear, pupil, gears } of sides) {
      gears(t);
      ear.rotation.y = d * (0.239 + 0.229 * sin(2 * q - 0.491 + 0.14 * d) - 0.137 * v);
      ear.rotation.z = d * (0.02 + 0.083 * cos(2 * q - 0.711) + 0.073 * v);
      pupil.scale.y = blink;
      pupil.position.y = 0.216 + 0.093 * sin(q - 0.173);
    }
  };
}
