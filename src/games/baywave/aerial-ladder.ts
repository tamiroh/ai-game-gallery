import * as T from "three";
import { person } from "./citizens";
import type { Grounds } from "./grounds";
import { Kit, Fx } from "./kit";
import { liftBase, lengths, ladderPose } from "./ladder-motion";
import { cream, iron } from "./scenery";
import { raisedLetters } from "./raised-letters";

const { PI } = Math;
const red = 0xd61d15,
  silver = 0xb9c3be,
  steel = 0x6c8292,
  orange = 0xffab1c,
  black = 0x25293a;
function pivot(k: Kit) {
  k.post(0, -1.227, 0, 1.041, 0.211, silver, Fx.chrome, 19);
  k.post(0, -1.053, 0, 0.982, 0.156, red, Fx.lacquer, 19);
  k.box(0, -0.836, 0, 2.271, 0.217, 2.117, red, Fx.lacquer);
  k.box(0, -0.472, -0.852, 1.799, 0.913, 0.414, iron, Fx.panel);
  for (const d of [-1, 1]) {
    k.box(d * 0.944, -0.389, 0, 0.188, 0.992, 0.934, red, Fx.lacquer);
    k.rod([d * 0.746, 0, 0], [d * 1.086, 0, 0], 0.287, red, Fx.lacquer, 12);
    k.rod([d * 1.073, 0, 0], [d * 1.141, 0, 0], 0.211, steel, Fx.chrome, 12);
    k.rod([d * 1.139, 0, 0], [d * 1.157, 0, 0], 0.131, orange, Fx.chrome, 6);
  }
}
function section(k: Kit, i: number) {
  const length = lengths[i],
    span = 0.774 - i * 0.139,
    base = -0.36 + i * 0.127,
    top = 0.424 - i * 0.119;
  const tint = i === 0 ? red : i === 1 ? cream : silver;
  const segments = 18 - 2 * i;
  for (const d of [-1, 1]) {
    const x = span * d;
    for (const y of [base, top]) k.box(x, y, length * 0.5, 0.093, 0.117, length + 0.08, tint, Fx.lacquer);
    for (let j = 0; j < segments; j++) {
      const odd = j % 2;
      k.rod(
        [x, odd ? top : base, (j * length) / segments],
        [x, odd ? base : top, ((j + 1) * length) / segments],
        0.032,
        i === 2 ? orange : silver,
        Fx.chrome,
        5,
      );
    }
    for (const z of [0.137, length - 0.103]) {
      k.box(x, 0, z, 0.113, top - base + 0.043, 0.121, iron, Fx.chrome);
      k.box(x, top - 0.044, z, 0.137, 0.109, 0.141, orange, Fx.lamp);
    }
  }
  for (let j = 0; j < segments + 7; j++) {
    const z = 0.107 + (j * (length - 0.214)) / (segments + 6);
    k.rod([-span, base, z], [span, base, z], 0.039, silver, Fx.chrome, 6);
  }
}
function platform(k: Kit) {
  k.rod([-0.864, 0, 0], [0.864, 0, 0], 0.119, black, Fx.chrome, 11);
  k.box(0, -0.174, 0.661, 1.739, 0.138, 1.452, iron, Fx.panel);
  for (const d of [-1, 1]) {
    k.box(0.84 * d, 0.171, 0.681, 0.094, 0.72, 1.397, red, Fx.lacquer);
    k.box(0.856 * d, 0.482, 0.681, 0.123, 0.085, 1.417, cream, Fx.lacquer);
    for (const z of [0.062, 1.252]) {
      k.post(d * 0.842, 0.467, z, 0.049, 0.542, black, Fx.chrome, 7);
      k.oval(d * 0.842, 1.066, z, 0.144, 0.143, 0.142, orange, Fx.lamp, 7, 5);
    }
    k.rod([d * 0.839, 1.021, 0.034], [d * 0.839, 1.021, 1.389], 0.046, silver, Fx.chrome, 7);
  }
  k.box(0, 0.278, 1.331, 1.74, 0.93, 0.146, red, Fx.lacquer);
  k.box(0, 0.653, 1.335, 1.775, 0.073, 0.166, cream, Fx.lacquer);
  k.box(0, -0.079, 1.335, 1.775, 0.059, 0.174, orange, Fx.lamp);
  raisedLetters(k, "FIRE", 0, 0.286, 1.421, 0.247, cream, 1.276, Fx.lamp);
  k.rod([-0.852, 1.021, 1.279], [0.853, 1.021, 1.279], 0.048, silver, Fx.chrome, 7);
  k.local(0.044, -0.111, 0.666, PI + 0.291, () => person(k, 47471, "stand", false, "crew"));
}

export function aerialLadder(g: Grounds) {
  const { view } = g.s,
    k = new Kit();
  const { y, z } = liftBase;
  g.solid(0, z, 2.276, 2.318, 1.96, 1.984);
  g.draw((k) => k.post(0, 2.031, z, 1.143, 0.133, black, Fx.panel, 20));
  pivot(k);
  const hinge = view.mesh(k);
  hinge.position.set(g.x, g.base + y, g.z + z);
  section(k, 0);
  const outer = view.mesh(k, hinge);
  section(k, 1);
  const middle = view.mesh(k, outer);
  section(k, 2);
  const inner = view.mesh(k, outer);
  platform(k);
  const cage = view.mesh(k, outer);
  for (const d of [-1, 1]) {
    k.rod([d * 0.531, 0, 0], [d * 0.531, 0, 1.864], 0.131, red, Fx.lacquer, 11);
    k.rod([d * 0.531, 0, 1.781], [d * 0.531, 0, 1.936], 0.143, iron, Fx.chrome, 11);
    k.rod([d * 0.531, 0, 1.917], [d * 0.531, 0, 2.198], 0.106, silver, Fx.chrome, 10);
  }
  const cylinder = view.mesh(k, hinge);
  cylinder.position.set(0, -0.791, 0.689);
  for (const d of [-1, 1]) {
    k.rod([d * 0.531, 0, -1.953], [d * 0.531, 0, 0.01], 0.083, silver, Fx.chrome, 11);
    k.rod([d * 0.417, 0, 0], [d * 0.641, 0, 0], 0.117, iron, Fx.chrome, 10);
  }
  const ram = view.mesh(k, hinge);
  const camera = view.camera;
  const position = new T.Vector3();
  return (time: number) => {
    hinge.visible = hinge.position.distanceToSquared(camera.position) < 431 ** 2;
    if (!hinge.visible) return;
    const pose = ladderPose(time);
    hinge.rotation.y = pose.pan;
    outer.rotation.x = -pose.tilt;
    middle.position.z = pose.middle;
    inner.position.z = pose.inner;
    cage.position.z = pose.tip;
    cage.rotation.x = pose.tilt;
    position.set(0, -0.378, 3.185).applyQuaternion(outer.quaternion);
    ram.position.copy(position);
    position.sub(cylinder.position);
    ram.rotation.x = cylinder.rotation.x = -Math.atan2(position.y, position.z);
  };
}
