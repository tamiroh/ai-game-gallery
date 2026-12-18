import * as T from "three";
import { Kit, Fx } from "./kit";
import { dessert } from "./luna-desserts";
import type { PrismHall } from "./prism-hall";
import { raisedLetters } from "./raised-letters";

const { PI, cos, sin } = Math;
const width = 6.947,
  radius = 0.583,
  half = width + radius * PI;
const x = 10.989,
  z = -15.638;
const rose = 0xc72e61,
  petal = 0xfc93ac,
  milk = 0xffe7c7,
  berry = 0xdd4166,
  gold = 0xecac4d,
  aqua = 0x2daab8,
  belt = 0x742640;
function base(k: Kit) {
  for (const [y, h, r, c, fx] of [
    [0.042, 0.179, 0.936, belt, Fx.panel],
    [0.217, 0.764, 0.972, berry, Fx.siding],
    [0.247, 0.121, 0.991, gold, Fx.chrome],
    [0.871, 0.069, 0.994, milk, Fx.lamp],
    [0.928, 0.133, 1.038, petal, Fx.lacquer],
    [1.058, 0.097, 1.082, milk, Fx.marble],
    [1.152, 0.028, 0.942, belt, Fx.rubber],
    [1.177, 0.064, 0.198, milk, Fx.porcelain],
    [1.225, 0.057, 0.176, gold, Fx.chrome],
  ]) {
    k.box(0, y + 0.5 * h, 0, width, h, r * 2, c, fx);
    for (const d of [-1, 1]) k.post((d * width) / 2, y, 0, r, h, c, fx, 36);
  }
  for (const d of [-1, 1]) {
    k.box(0, 1.164, d * 0.99, width, 0.066, 0.047, gold, Fx.chrome);
    for (const side of [-1, 1]) {
      let a = 0;
      for (let i = 1; i <= 9; i++) {
        const b = (i * PI) / 18;
        k.rod(
          [side * (width / 2 + 0.99 * sin(a)), 1.164, d * 0.99 * cos(a)],
          [side * (width / 2 + 0.99 * sin(b)), 1.164, d * 0.99 * cos(b)],
          0.031,
          gold,
          Fx.chrome,
          7,
          0.031,
          false,
        );
        a = b;
      }
    }
    k.box(d * 2.473, 0.609, 0.978, 1.963, 0.378, 0.121, rose, Fx.lacquer);
    for (let j = -2; j <= 2; j++) {
      k.rod(
        [d * 2.473 + j * 0.385, 0.61, 1.016],
        [d * 2.473 + j * 0.385, 0.61, 1.053],
        0.121,
        j % 2 ? petal : milk,
        Fx.paint,
        16,
      );
      k.rod(
        [d * 2.473 + j * 0.385, 0.61, 1.051],
        [d * 2.473 + j * 0.385, 0.61, 1.068],
        0.053,
        j % 2 ? rose : aqua,
        Fx.lacquer,
        12,
      );
    }
  }
  k.box(0, 0.594, 0.987, 2.999, 0.571, 0.099, belt, Fx.lacquer);
  raisedLetters(k, "LUNA", 0, 0.609, 1.073, 0.365, milk, 1.172, Fx.lamp);
  for (const d of [-1, 1]) k.rod([d * 1.209, 0.609, 0.995], [d * 1.209, 0.609, 1.081], 0.071, gold, Fx.lamp, 12);
}
function pose(m: T.Matrix4, walk: number, y: number) {
  const turn = walk % (half * 2),
    u = turn % half;
  const side = turn >= half ? -1 : 1;
  const angle = Math.max(0, u - width) / radius;
  const px = Math.min(u, width) - width * 0.5 + sin(angle) * radius;
  m.makeRotationY(angle + (side < 0 ? PI : 0));
  m.setPosition(side * px, y, side * radius * cos(angle));
}
export function lunaCounter(g: PrismHall) {
  g.draw((k) => k.local(x, 0, z, 0, () => base(k)));
  g.solid(x, z, width + 2.16, 2.142, 1.92);
  const group = new T.Group();
  const center = g.site.point(x, z);
  group.rotation.y = g.site.angle;
  group.position.set(center.x, 0, center.z);
  g.s.view.scene.add(group);
  const k = new Kit();
  const batch = (n: number) => {
    const mesh = new T.InstancedMesh(k.build(), g.s.view.material, n);
    mesh.frustumCulled = false;
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
    group.add(mesh);
    return mesh;
  };
  const sets = Array.from({ length: 6 }, (_, j) => {
    dessert(k, j);
    return batch(3);
  });
  k.box(0, 0, 0, 0.027, 0.004, 0.674, petal, Fx.lacquer);
  const slats = batch(96);
  const m = new T.Matrix4();
  const scale = new T.Vector3(0.854, 0.808, 0.854);
  return (t: number) => {
    group.visible = group.position.distanceToSquared(g.s.view.camera.position) < (g.s.view.low ? 30 : 51) ** 2;
    if (!group.visible) return;
    const offset = ((t % 32) * half) / 16;
    for (let i = 0; i < slats.count; i++) {
      pose(m, offset + (2 * half * i) / slats.count, 1.184);
      slats.setMatrixAt(i, m);
    }
    slats.instanceMatrix.needsUpdate = true;
    for (let i = 0; i < sets.length; i++) {
      const mesh = sets[i];
      for (let j = 0; j < mesh.count; j++) {
        pose(m, offset + (2 * half * (i + sets.length * j)) / (mesh.count * sets.length), 1.188);
        mesh.setMatrixAt(j, m.scale(scale));
      }
      mesh.instanceMatrix.needsUpdate = true;
    }
  };
}
