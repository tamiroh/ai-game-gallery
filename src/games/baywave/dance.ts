import { bachiLift, odoriStep } from "./bon-odori";
import * as T from "three";
import { Fx, Kit, tone, type V } from "./kit";
import { bandstand, dice, TAU, type Point } from "./map";
import { cream, iron, wood, type Scenery } from "./scenery";

const scarlet = 0xcd3036,
  gold = 0xffb84e,
  black = 0x322139;
function petals(k: Kit, y: number, r: number, c: number) {
  const point = (a: number, t: number): V => {
    const h = y + r * t * Math.cos(a);
    return [r * t * Math.sin(a), h, 0.2533 - (h - 0.191) * 0.0788];
  };
  for (let j = 0; j < 5; j++) {
    const a = (TAU * j) / 5;
    k.quad(point(a, 0.029), point(a + 0.54, 0.626), point(a, 1), point(a - 0.54, 0.626), c);
  }
}
function robe(k: Kit, style: number) {
  const fabric = [0x325ca7, 0x0b8075, 0xb43467, 0x732b67][style];
  const sash = style % 2 ? scarlet : gold;
  const skin = [0xfeb577, 0xb86a46, 0xe99357, 0xffbf93][style];
  k.post(0, 0.191, 0, 0.263, 0.833, fabric, Fx.paint, 10, 0.194);
  k.post(0, 0.236, 0, 0.266, 0.064, sash, Fx.paint, 10, 0.264);
  k.oval(0, 1.138, 0, 0.491, 0.597, 0.396, fabric, Fx.paint, 9, 5, 0, 0, 0, 0.621);
  k.post(0, 0.901, 0, 0.228, 0.213, sash, Fx.paint, 10);
  k.post(0, 0.988, 0, 0.235, 0.026, cream, Fx.paint, 10);
  const bow = tone(sash, 1.154);
  for (const sign of [-1, 1]) {
    k.oval(sign * 0.118, 1.042, 0.236, 0.233, 0.196, 0.128, bow, Fx.paint, 6, 4, 0, 0, sign * 0.271, 0.62);
    k.box(sign * 0.089, 0.915, 0.232, 0.103, 0.217, 0.051, sash, Fx.paint, 0, 0, sign * 0.49);
    k.rod([sign * 0.051, 1.035, 0.309], [sign * 0.191, 1.077, 0.298], 0.011, cream, Fx.paint, 4);
  }
  k.box(0, 1.035, 0.292, 0.097, 0.095, 0.082, cream);
  for (let i = 0; i < 10; i++)
    k.local(0, 0, 0, (TAU * i) / 10, () => {
      const place = 0.385 + ((i * 3 + style) % 4) * 0.042;
      petals(k, place, 0.065, cream);
      petals(k, place + 0.269, 0.046, style % 2 ? sash : 0xffd0b2);
    });
  k.box(0.024, 1.259, -0.185, 0.052, 0.356, 0.043, sash, Fx.paint, 0, 0, -0.564);
  k.box(-0.027, 1.257, -0.182, 0.056, 0.353, 0.042, cream, Fx.paint, 0, 0, 0.54);
  k.post(0, 1.277, 0, 0.091, 0.267, skin);
  k.oval(0, 1.619, 0, 0.374, 0.419, 0.381, skin, Fx.paint, 9, 6);
  k.oval(0, 1.697, 0.043, 0.404, 0.359, 0.391, black, Fx.paint, 9, 6, 0, 0, 0, 0.788);
  if (style === 1) {
    for (const d of [-1, 1]) k.oval(0.134 * d, 1.784, 0.138, 0.184, 0.187, 0.183, black, Fx.paint, 7, 5);
  } else if (style === 3) {
    k.oval(0, 1.645, 0.127, 0.402, 0.342, 0.247, black, Fx.paint, 8, 5, 0, 0, 0, 0.673);
    k.oval(0, 1.799, -0.111, 0.331, 0.124, 0.172, black, Fx.paint, 8, 4, 0, 0, 0.08);
  } else {
    k.oval(0, 1.864, 0.104, 0.257, 0.224, 0.249, black, Fx.paint, 8, 5);
    k.post(0, 1.821, 0.112, 0.133, 0.042, sash, Fx.paint, 9);
  }
  const c = style % 2 ? 0xffc747 : 0xff586f;
  for (let i = 0; i < 5; i++)
    k.oval(
      0.175 + 0.055 * Math.cos((i * TAU) / 5),
      1.76 + 0.055 * Math.sin((i * TAU) / 5),
      0.003,
      0.082,
      0.081,
      0.069,
      c,
      Fx.paint,
      5,
      3,
    );
  k.oval(0.176, 1.76, -0.016, 0.064, 0.064, 0.083, cream, Fx.paint, 5, 4);
  k.rod([0.133, 1.692, 0.014], [0.189, 1.887, 0.039], 0.011, gold, Fx.paint, 4);
  k.oval(0.189, 1.9, 0.039, 0.05, 0.061, 0.055, scarlet, Fx.paint, 5, 3);
  for (const side of [-1, 1]) {
    k.rod([0, 1.534, -0.177], [side * 0.034, 1.546, -0.173], 0.008, 0x8e342e, Fx.paint, 5);
    k.oval(0.106 * side, 1.577, -0.145, 0.05, 0.023, 0.029, tone(skin, 0.908), Fx.paint, 6, 3, 0, -0.417 * side);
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
export function festivalGuest(k: Kit, style: number) {
  robe(k, style);
  for (const side of [-1, 1]) {
    k.local(0.113 * side, 0, side * 0.063, side * 0.219, () => sandals(k));
    k.local(0.199 * side, 1.331, 0, side < 0 ? 0.11 : -0.18, () => {
      k.pitch(0, side < 0 ? -0.459 : 0.236 + 0.149 * style, () => fanArm(k, style, side));
    });
  }
}
function sandals(k: Kit) {
  k.post(0, 0, 0, 0.084, 0.324, cream, Fx.paint, 6);
  k.oval(0, 0.042, -0.071, 0.163, 0.091, 0.322, wood, Fx.paint, 7, 4, 0, 0, 0, 0.67);
  k.oval(0, 0.087, -0.058, 0.144, 0.102, 0.247, cream, Fx.paint, 7, 4);
  for (const d of [-1, 1]) k.rod([0, 0.132, -0.157], [d * 0.074, 0.093, -0.037], 0.013, scarlet, Fx.paint, 4);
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
    const phases = Array.from({ length: dancers }, (_, j) => {
      const lag = r() * 0.476,
        size = r() * 0.244 + 0.806;
      return { lag, size, position: odoriStep(4 * j + style, r() - 0.5, lag, size) };
    });
    return { body, arms, phases };
  });
  sandals(k);
  const feet = new T.InstancedMesh(k.build(), s.view.material, dancers * 8);
  feet.instanceMatrix.setUsage(T.DynamicDrawUsage);
  feet.frustumCulled = false;
  group.add(feet);
  return (time: number, p: Point) => {
    group.visible = (p.x - bandstand.x) ** 2 + (p.z - bandstand.z) ** 2 < 142 ** 2;
    if (!group.visible) return;
    patterns.forEach(({ body, arms, phases }, style) => {
      phases.forEach(({ lag, size, position }, j) => {
        const idx = 4 * j + style;
        const phase = time * Math.PI * 2 + lag;
        const { x, y, z, turn } = position(time);
        s.view.contacts.stamp(bandstand.x + x, bandstand.z + z, turn, 1.107 * size, 1.21 * size, 0.466, -0.021);
        base.position.set(x, y, z);
        base.rotation.set(-0.026, turn, Math.sin(phase) * 0.063, "YXZ");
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
          const foot = position(time, side);
          s.view.contacts.stamp(
            bandstand.x + foot.x - 0.057 * Math.sin(foot.turn) * size,
            bandstand.z + foot.z - 0.057 * Math.cos(foot.turn) * size,
            foot.turn,
            0.312 * size,
            0.527 * size,
            0.638 * (1 - foot.y / 0.089),
            -0.031,
          );
          limb.position.set(foot.x, foot.y, foot.z);
          limb.rotation.set(0, foot.turn, 0);
          limb.scale.setScalar(size);
          limb.updateMatrix();
          limb.scale.setScalar(1);
          feet.setMatrixAt(2 * idx + n, limb.matrix);
        });
      });
      for (const o of [body, ...arms]) o.instanceMatrix.needsUpdate = true;
    });
    feet.instanceMatrix.needsUpdate = true;
  };
}
export function taiko(k: Kit) {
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
    for (const side of [-1, 1]) k.local(side * 0.149, 0, -2.39 + side * 0.075, side * 0.32, () => sandals(k));
    s.view.mesh(k, player);
    for (const side of [-1, 1]) {
      const joint: V = [side * 0.245, 1.303, -2.395];
      k.rod([0, 0, 0], [side * 0.102, -0.243, -0.192], 0.103, scarlet);
      k.rod([side * 0.102, -0.243, -0.192], [0, -0.104, -0.414], 0.076, 0xf2b370);
      k.rod([0, -0.06, -0.29], [side * -0.166, -0.291, -0.858], 0.026, cream);
      const arm = s.view.mesh(k, player);
      arm.position.set(...joint);
      beats.push((t) => {
        arm.rotation.x = bachiLift(t, side);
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
