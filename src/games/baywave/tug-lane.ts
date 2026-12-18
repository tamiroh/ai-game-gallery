import { bagExchange } from "./bag-exchange";
import { dolly, tractor } from "./apron";
import { apronLoop, lanePoint, type BaggageRun } from "./baggage-run";
import { Fx, Kit } from "./kit";
import { type Point } from "./map";
import { type Scenery } from "./scenery";

const { sin, cos } = Math;
const cream = 0xfff2d4,
  amber = 0xfbb32c,
  navy = 0x24324c,
  red = 0xfc4b21;
function markings(s: Scenery) {
  const k = s.kit;
  const edge = (u: number, offset: number, y: number) => {
    const { x, z } = lanePoint(u * apronLoop, offset);
    return [x, y, z] as [number, number, number];
  };
  k.sheet(
    124,
    1,
    (u, v) => edge(u, (v - 0.5) * 5.91, 0.052),
    () => 0x797777,
    Fx.concrete,
    2,
  );
  for (const d of [-1, 1])
    k.sheet(
      124,
      1,
      (u, v) => edge(u, d * 2.691 + 0.145 * v, 0.063),
      () => cream,
      Fx.paint,
      2,
    );
  for (let i = 0; i < 26; i++) {
    const { x, z, yaw } = lanePoint((apronLoop * i) / 26);
    k.local(x, 0.068, z, -yaw, () => {
      if (i % 13 === 2 || i % 13 === 8) {
        for (const d of [-1, 1]) k.local(d * 0.401, 0, 0, d * 0.631, () => k.flat(0, 0, 0, 0.231, 1.533, amber));
      } else k.flat(0, 0, 0, 0.129, 1.355, cream);
    });
  }
  for (const x of [829.367, 862.952]) {
    for (let i = -2; i <= 2; i++) k.flat(x + i * 0.849, 0.076, -79.903, 0.503, 2.828, cream);
  }
  s.flush(311, false);
}
export function tugLane(s: Scenery) {
  markings(s);
  const transfer = bagExchange(s);
  const views = [0, 1, 2].map((i) => {
    const k = new Kit();
    for (const detail of [false, true]) {
      if (!i) tractor(k, detail);
      else dolly(k, 1, i - 1, detail);
    }
    for (const d of [-1, 1]) {
      if (!i) {
        k.box(d * 0.792, 0.522, 0, 0.073, 0.176, 3.236, cream);
        for (let a = 0; a < 5; a++)
          k.box(-0.423 + 0.212 * a, 0.539, -1.649, 0.09, 0.31, 0.024, navy, Fx.paint, 0, 0, -0.487);
      } else {
        k.box(d * 0.416, 0.706, 1.269, 0.441, 0.103, 0.058, red, Fx.lamp);
        k.box(d * 0.711, 1.115, 0, 0.056, 0.083, 2.347, amber);
        for (const q of [-0.92, 0, 0.92]) k.box(d * 0.679, 1.061, q, 0.038, 0.876, 0.041, navy);
      }
    }
    if (i === 2) {
      k.box(0, 1.424, 0, 1.387, 0.097, 1.382, navy, Fx.chrome);
      for (const d of [-1, 1]) k.box(d * 0.693, 1.43, 0, 0.036, 0.107, 1.427, amber);
    }
    return s.view.mesh(k);
  });
  const l = new Kit();
  l.oval(0, 0, 0, 0.215, 0.189, 0.215, 0xffde53, Fx.neon, 8, 5);
  const light = s.view.mesh(l, views[0]);
  light.position.set(-0.541, 2.241, 0.132);
  return (train: BaggageRun, t: number, eye: Point) => {
    transfer(train, eye);
    light.visible = sin(t * 13.441) > 0.118;
    for (const [i, unit] of train.tow.entries()) {
      const m = views[i],
        { x, z, yaw } = unit;
      m.visible = (x - eye.x) ** 2 + (z - eye.z) ** 2 < 217 ** 2;
      if (!m.visible) continue;
      m.position.set(x, 0.056, z);
      m.rotation.y = -yaw;
      s.view.contacts.stamp(x, z, -yaw, i ? 2.441 : 2.963, i ? 3.331 : 4.758, 0.619, 0.081);
      for (const a of [-1, 1]) {
        const along = a * (i ? 0.771 : 1.075);
        s.view.contacts.stamp(x + along * sin(yaw), z - along * cos(yaw), -yaw, 2.348, 0.982, 0.437, 0.083);
      }
    }
  };
}
