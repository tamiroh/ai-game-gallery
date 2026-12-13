import * as T from "three";
import { Fx, Kit, tone, type V } from "./kit";
import { bandstand, dice, TAU, type Point } from "./map";
import { cream, iron, wood, type Scenery } from "./scenery";

const scarlet = 0xcd3036,
  gold = 0xffb84e,
  black = 0x322139;
function robe(k: Kit, style: number) {
  const fabric = [0x325ca7, 0x0b8075, 0xb43467, 0x732b67][style];
  const sash = style % 2 ? scarlet : gold;
  const skin = [0xfeb577, 0xb86a46, 0xe99357, 0xffbf93][style];
  k.post(0, 0.191, 0, 0.263, 0.833, fabric, Fx.paint, 10, 0.194);
  k.post(0, 0.236, 0, 0.266, 0.064, sash, Fx.paint, 10, 0.264);
  k.oval(0, 1.138, 0, 0.491, 0.597, 0.396, fabric, Fx.paint, 9, 5, 0, 0, 0, 0.621);
  k.post(0, 0.901, 0, 0.228, 0.213, sash, Fx.paint, 10);
  k.post(0, 0.988, 0, 0.235, 0.026, cream, Fx.paint, 10);
  k.box(0, 1.039, 0.217, 0.33, 0.214, 0.155, sash);
  for (let i = 0; i < 9; i++) {
    const a = i * 2.3999,
      y = 0.357 + i * 0.056,
      r = 0.271 - y * 0.076;
    k.oval(r * Math.sin(a), y, r * Math.cos(a), 0.064, 0.059, 0.064, cream, Fx.paint, 6, 4);
  }
  k.box(0.024, 1.259, -0.185, 0.052, 0.356, 0.043, sash, Fx.paint, 0, 0, -0.564);
  k.box(-0.027, 1.257, -0.182, 0.056, 0.353, 0.042, cream, Fx.paint, 0, 0, 0.54);
  k.post(0, 1.277, 0, 0.091, 0.267, skin);
  k.oval(0, 1.619, 0, 0.374, 0.419, 0.381, skin, Fx.paint, 9, 6);
  k.oval(0, 1.697, 0.043, 0.404, 0.359, 0.391, black, Fx.paint, 9, 6, 0, 0, 0, 0.788);
  k.oval(0, 1.864, 0.104, 0.257, 0.224, 0.249, black, Fx.paint, 8, 5);
  k.oval(0.171, 1.757, 0.068, 0.17, 0.157, 0.083, scarlet, Fx.paint, 7, 5);
  for (const side of [-1, 1]) {
    k.oval(0.073 * side, 1.614, -0.183, 0.032, 0.043, 0.026, black, Fx.paint, 6, 4);
    k.oval(0.172 * side, 1.607, 0.016, 0.076, 0.196, 0.153, black, Fx.paint, 7, 5);
  }
}
function fanArm(k: Kit, style: number, side: number) {
  const fabric = [0x325ca7, 0x0b8075, 0xb43467, 0x732b67][style];
  const skin = [0xfeb577, 0xb86a46, 0xe99357, 0xffbf93][style];
  k.rod([0, 0, 0], [side * 0.086, -0.277, -0.223], 0.124, fabric, Fx.paint, 7, 0.146);
  k.box(side * 0.075, -0.257, -0.142, 0.174, 0.307, 0.274, fabric, Fx.paint, 0.131);
  k.rod([side * 0.086, -0.277, -0.223], [side * 0.079, -0.348, -0.45], 0.067, skin, Fx.paint, 7, 0.056);
  k.oval(side * 0.081, -0.351, -0.462, 0.132, 0.139, 0.136, skin, Fx.paint, 7, 4);
  if (side < 0) return;
  k.rod([0.079, -0.472, -0.474], [0.087, -0.113, -0.459], 0.022, wood);
  k.oval(0.089, -0.021, -0.457, 0.452, 0.429, 0.037, cream, Fx.paint, 12, 6);
  k.oval(0.089, -0.02, -0.483, 0.279, 0.271, 0.026, scarlet, Fx.paint, 10, 6);
  for (let j = -3; j <= 3; j++)
    k.rod([0.084, -0.211, -0.431], [0.096 + 0.052 * j, 0.094 - 0.011 * j * j, -0.432], 0.009, wood, Fx.paint, 4);
}
function dancers(s: Scenery) {
  const group = new T.Group();
  group.position.set(bandstand.x, 0.035, bandstand.z);
  s.view.scene.add(group);
  const dancers = 12;
  const k = new Kit(),
    r = dice(88243),
    base = new T.Object3D(),
    limb = new T.Object3D();
  const batch = () => {
    const instanced = new T.InstancedMesh(k.build(), s.view.material, dancers);
    instanced.instanceMatrix.setUsage(T.DynamicDrawUsage);
    instanced.layers.enable(1);
    instanced.frustumCulled = false;
    group.add(instanced);
    return instanced;
  };
  const patterns = Array.from({ length: 4 }, (_, style) => {
    robe(k, style);
    const body = batch();
    const arms = [-1, 1].map((side) => {
      fanArm(k, style, side);
      return batch();
    });
    const phases = Array.from({ length: dancers }, () => [r() * 0.476, r() * 0.244 + 0.806, r() - 0.5]);
    return { body, arms, phases };
  });
  k.post(0, 0, 0, 0.084, 0.324, cream, Fx.paint, 6);
  k.oval(0, 0.042, -0.071, 0.163, 0.091, 0.322, wood, Fx.paint, 7, 4, 0, 0, 0, 0.67);
  k.oval(0, 0.087, -0.058, 0.144, 0.102, 0.247, cream, Fx.paint, 7, 4);
  const feet = new T.InstancedMesh(k.build(), s.view.material, dancers * 8);
  feet.instanceMatrix.setUsage(T.DynamicDrawUsage);
  feet.frustumCulled = false;
  group.add(feet);
  return (time: number, p: Point) => {
    group.visible = (p.x - bandstand.x) ** 2 + (p.z - bandstand.z) ** 2 < 142 ** 2;
    if (!group.visible) return;
    patterns.forEach(({ body, arms, phases }, style) => {
      phases.forEach(([lag, size, offset], j) => {
        const idx = 4 * j + style;
        const phase = time * Math.PI * 2 + lag;
        const inner = idx < 20;
        const radius = (inner ? 9.48 : 14.32) + offset + 0.092 * Math.sin(phase * 0.5);
        const speed = 0.463;
        const angle = (inner ? idx / 20 : (idx - 20) / 28) * TAU - (time * speed) / radius;
        const sway = Math.sin(phase);
        const y = 0.052 + 0.032 * Math.cos(phase * 2);
        const turn = angle + 1.15 + 0.401 * Math.sin(phase * 0.25);
        base.position.set(radius * Math.sin(angle), y, radius * Math.cos(angle));
        base.rotation.set(-0.026, turn, sway * 0.063, "YXZ");
        base.scale.setScalar(size);
        base.updateMatrix();
        body.setMatrixAt(j, base.matrix);
        arms.forEach((arm, n) => {
          const side = n * 2 - 1;
          limb.position.set(0.199 * side, 1.331, 0);
          limb.rotation.set(
            0.631 + 0.437 * Math.sin(phase * 0.5) * side + 0.338 * Math.cos(phase * 0.25),
            -0.332 * side,
            0.421 * side + 0.571 * Math.sin(phase * 0.5),
            "YXZ",
          );
          limb.updateMatrix();
          limb.matrix.premultiply(base.matrix);
          arm.setMatrixAt(j, limb.matrix);
          limb.position.set(
            0.113 * side,
            -y / size + 0.061 * Math.max(0, side * Math.cos(phase)),
            -side * 0.121 * sway,
          );
          limb.rotation.set(0, 0.141 * side, 0);
          limb.updateMatrix();
          limb.matrix.premultiply(base.matrix);
          feet.setMatrixAt(2 * idx + n, limb.matrix);
        });
      });
      for (const o of [body, ...arms]) o.instanceMatrix.needsUpdate = true;
    });
    feet.instanceMatrix.needsUpdate = true;
  };
}
function taiko(k: Kit) {
  const dark = tone(wood, 0.548);
  k.rod([0, 0.27, 0], [0, 0.601, 0], 0.443, dark, Fx.paint, 14, 0.526);
  k.rod([0, 0.609, 0], [0, 0.935, 0], 0.526, wood, Fx.paint, 14, 0.459);
  k.post(0, 0.921, 0, 0.469, 0.084, cream, Fx.paint, 14);
  k.post(0, 0.214, 0, 0.452, 0.091, cream, Fx.paint, 14);
  for (let i = 0; i < 16; i++) {
    const a = (TAU * i) / 16;
    k.rod(
      [0.445 * Math.cos(a), 0.274, 0.445 * Math.sin(a)],
      [0.527 * Math.cos(a + 0.191), 0.604, 0.527 * Math.sin(a + 0.191)],
      0.022,
      gold,
      Fx.paint,
      4,
    );
    k.rod(
      [0.527 * Math.cos(a + 0.191), 0.604, 0.527 * Math.sin(a + 0.191)],
      [0.462 * Math.cos(a), 0.924, 0.462 * Math.sin(a)],
      0.018,
      cream,
      Fx.paint,
      4,
    );
    k.oval(0.446 * Math.cos(a), 1.012, 0.446 * Math.sin(a), 0.044, 0.044, 0.044, iron, Fx.paint, 6, 4);
  }
  for (const side of [-1, 1]) k.box(0.18 * side, 0.121, 0, 0.127, 0.247, 0.389, wood);
}
function musicians(s: Scenery) {
  const k = new Kit(),
    group = new T.Group();
  group.position.set(bandstand.x, 3.594, bandstand.z);
  s.view.scene.add(group);
  const beats: ((t: number) => void)[] = [];
  for (let i = 0; i < 4; i++) {
    const player = new T.Group();
    player.rotation.y = i * Math.PI * 0.5;
    group.add(player);
    k.local(0, 0, -3.193, 0, () => taiko(k));
    k.local(0, 0, -2.394, 0, () => robe(k, i));
    s.view.mesh(k, player);
    for (const side of [-1, 1]) {
      const joint: V = [side * 0.245, 1.303, -2.395];
      k.rod([0, 0, 0], [side * 0.102, -0.243, -0.192], 0.103, scarlet);
      k.rod([side * 0.102, -0.243, -0.192], [0, -0.104, -0.414], 0.076, 0xf2b370);
      k.rod([0, -0.06, -0.29], [side * -0.166, -0.291, -0.858], 0.026, cream);
      const arm = s.view.mesh(k, player);
      arm.position.set(...joint);
      beats.push((t) => {
        const strike = Math.cos(t * Math.PI * 4 + (side * Math.PI) / 2 - Math.PI / 2);
        arm.rotation.x = 0.881 - 0.836 * strike;
      });
    }
  }
  return (t: number, p: Point) => {
    group.visible = Math.hypot(p.x - bandstand.x, p.z - bandstand.z) < 179;
    if (group.visible) for (const beat of beats) beat(t);
  };
}
export function bonDance(s: Scenery) {
  const dance = dancers(s),
    play = musicians(s);
  return (time: number, p: Point) => {
    dance(time, p);
    play(time, p);
  };
}
