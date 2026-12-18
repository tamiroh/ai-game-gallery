import * as T from "three";
import type { Grounds } from "./grounds";
import { Kit, Fx, type V } from "./kit";
import { cream, iron, railColor } from "./scenery";
import { valise } from "./apron";
import { raisedLetters } from "./raised-letters";

const { PI, cos, sin } = Math;
const x = 4.949,
  z = 33.273;
const length = 16.533,
  radius = 1.167,
  width = 0.508;
const trim = 0x233658,
  orange = 0xfe8e32,
  lamp = 0xffde92;
const half = length + radius * PI;

function belt(k: Kit) {
  k.box(0, 0.347, 0, 2 * (radius + width), 0.582, length, railColor, Fx.panel);
  k.box(0, 0.639, 0, 2 * (radius + width), 0.082, length, 0x282533, Fx.rubber);
  k.box(0, 0.762, 0, 2 * (radius - width), 0.211, length, iron, Fx.panel);
  k.box(0, 0.857, 0, 2 * (radius - width) - 0.098, 0.087, length, cream);
  for (const d of [-1, 1]) {
    k.box(d * (radius + width), 0.653, 0, 0.058, 0.103, length, iron, Fx.chrome);
    k.box(d * (radius + width), 0.477, 0, 0.055, 0.044, length, orange);
    k.local(0, 0, (d * length) / 2, d > 0 ? 0 : PI, () => {
      const at = (i: number, y: number, r: number): V => [cos((i * PI) / 24) * r, y, sin((i * PI) / 24) * r];
      for (let j = 0; j < 24; j++) {
        const outer = radius + width;
        const a = at(j, 0.662, outer),
          b = at(j + 1, 0.662, outer);
        k.quad(a, b, at(j + 1, 0.041, outer), at(j, 0.041, outer), railColor, Fx.panel);
        k.quad(
          at(j + 1, 0.68, radius - width),
          at(j + 1, 0.68, outer),
          at(j, 0.68, outer),
          at(j, 0.68, radius - width),
          0x282533,
          Fx.rubber,
        );
        k.tri([0, 0.892, 0], at(j + 1, 0.892, radius - width), at(j, 0.892, radius - width), cream);
        k.quad(
          at(j, 0.894, radius - width),
          at(j + 1, 0.894, radius - width),
          at(j + 1, 0.669, radius - width),
          at(j, 0.669, radius - width),
          iron,
        );
        k.rod(a, b, 0.059, iron, Fx.chrome, 6, 0.059, false);
        k.rod(at(j, 0.477, outer), at(j + 1, 0.477, outer), 0.033, orange, Fx.panel, 5, 0.033, false);
      }
    });
    k.post(0, 0.889, d * 6.68, 0.083, 2.279, railColor, Fx.chrome);
    k.post(0, 3.073, d * 6.68, 0.159, 0.213, trim, Fx.panel);
    k.post(0, 3.262, d * 6.68, 0.124, 0.152, orange, Fx.lamp);
    k.post(0, 0.894, d * 2.112, 0.117, 1.754, trim, Fx.panel);
    k.local(0.0, 2.675, 0, d * PI * 0.5, () => {
      if (d > 0) k.box(0, 0.173, 0, 6.684, 1.357, 0.254, trim);
      k.box(0, -0.549, 0.133, 6.891, 0.101, 0.18, lamp, Fx.lamp);
      raisedLetters(k, "BAG CLAIM", 0, 0.156, 0.164, 0.561, lamp, 1.07, Fx.lamp);
    });
  }
}

function move(m: T.Matrix4, d: number, y: number, dx = 0, twist = 0) {
  const side = d < half ? 1 : -1,
    u = d % half;
  const turning = u > length;
  const a = turning ? (u - length) / radius : 0;
  const px = cos(a) * (radius + dx);
  const pz = turning ? sin(a) * (radius + dx) + length / 2 : u - length / 2;
  m.makeRotationY(-a + (side < 0 ? PI : 0) + twist);
  m.setPosition(px * side, y, pz * side);
}

export function luggageBelt(g: Grounds) {
  const s = g.s;
  g.draw((k) => {
    k.local(x, 0, z, 0, () => belt(k));
    k.box(7.048, 2.534, z, 0.424, 4.956, 25.196, 0x197580, Fx.siding);
    for (const d of [-1, 1]) {
      k.local(6.759, 2.831, z + 5.968 * d, -PI / 2, () => {
        k.box(0, 0, 0, 10.772, 2.377, 0.216, trim, Fx.panel);
        k.front(0, 0, 0.138, 10.392, 2.151, 0xffffff, Fx.directory + (d < 0 ? 15 : 2));
        k.box(0, 1.242, 0.172, 10.832, 0.141, 0.496, lamp, Fx.lamp);
      });
      k.box(x, 0.088, z + d * 10.077, 3.674, 0.02, 0.132, orange);
      k.flat(x - 1.966, 0.088, z + d * 4.982, 0.133, 10.171, orange, Fx.marking);
    }
  });
  g.solid(x, z, (radius + width) * 2 + 0.054, length, 0.902);
  for (const d of [-1, 1]) {
    for (const [u, w] of [
      [0.409, 3.087],
      [1.11, 2.156],
      [1.49, 1.27],
    ])
      g.solid(x, z + (length / 2 + u) * d, w, 0.759, 0.841);
    g.lamp(x, z + 5.186 * d, 9.792, 0xffdf9f, 0.625);
  }
  g.guest(2.379, z + 2.643, -1.467, 0.074);
  g.guest(x - 0.536, z - 10.94, 3.053, 0.074);
  const k = new Kit();
  const group = new T.Group();
  group.position.set(g.x + x, g.base, g.z + z);
  s.view.scene.add(group);
  const batch = (count: number) => {
    const mesh = new T.InstancedMesh(k.build(), s.view.material, count);
    mesh.frustumCulled = false;
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
    group.add(mesh);
    return mesh;
  };
  k.box(0, 0, 0, 0.962, 0.021, 0.049, 0x565661, Fx.rubber);
  const slats = batch(158);
  const cases = Array.from({ length: 7 }, (_, i) => {
    valise(k, 0, 0, 0, i);
    return batch(3);
  });
  const m = new T.Matrix4();
  return (t: number) => {
    group.visible = group.position.distanceToSquared(s.view.camera.position) < 116 ** 2;
    if (!group.visible) return;
    const advance = t * 0.964;
    for (let i = 0; i < slats.count; i++) {
      move(m, ((i * half * 2) / slats.count + advance) % (2 * half), 0.687);
      slats.setMatrixAt(i, m);
    }
    slats.instanceMatrix.needsUpdate = true;
    for (let i = 0; i < cases.length; i++) {
      const mesh = cases[i];
      for (let j = 0; j < 3; j++) {
        const n = i + 7 * j;
        move(
          m,
          (((n + 0.232 * sin(n * 3.189)) * half * 2) / 21 + advance) % (2 * half),
          0.698,
          0.046 * cos(n * 4.667),
          0.36 * sin(n * 2.098),
        );
        mesh.setMatrixAt(j, m);
      }
      mesh.instanceMatrix.needsUpdate = true;
    }
  };
}
