import * as T from "three";
import { Kit, Fx } from "./kit";
import { metal, pipe } from "./wind-up";
import { paint } from "./comet-floor";
import { comet, crankAngle } from "./coast-walk";
import { raisedLetters } from "./raised-letters";
import type { Scenery } from "./scenery";

const { brass, deep, patina, amber, copper } = metal;
const orange = 0xef5021;
const { ink, silver, cream, red } = paint;
const { PI, sin, cos, asin, sqrt } = Math;
const stroke = 0.437,
  rod = 1.334,
  axis = 1.118,
  pitch = 0.923,
  shift = 0.101,
  lean = PI / 6,
  cap = 2.407;
const pins = [0, 2, 1, 1, 2, 0];
function crank(k: Kit) {
  for (const d of [-1, 1]) {
    k.rod([d * 0.377, 0, 0], [d * pitch * 0.5, 0, 0], 0.173, silver, Fx.chrome, 14);
    k.rod([d * 0.219, 0, 0], [d * 0.391, 0, 0], 0.233, deep, Fx.lacquer, 18);
    k.box(d * 0.297, 0.235, 0, 0.178, 0.512, 0.337, deep, Fx.lacquer);
    k.rod([d * 0.22, stroke, 0], [d * 0.398, stroke, 0], 0.174, deep, Fx.lacquer, 14);
    k.rod([d * 0.37, stroke, 0], [d * 0.419, stroke, 0], 0.097, brass, Fx.chrome, 8);
    k.oval(d * 0.296, -0.267, 0, 0.193, 0.462, 0.733, patina, Fx.lacquer, 12, 9, 0, 0, 0, 0.483);
  }
  k.rod([-0.241, stroke, 0], [0.241, stroke, 0], 0.116, brass, Fx.chrome, 13);
}
function link(k: Kit) {
  k.box(0, rod * 0.5, 0, 0.129, rod, 0.124, copper, Fx.chrome);
  for (const s of [-1, 1]) {
    k.box(0, rod * 0.5, s * 0.045, 0.164, rod, 0.041, silver, Fx.chrome);
  }
  for (const y of [0, rod]) {
    k.rod([-0.092, y, 0], [0.092, y, 0], 0.18, red, Fx.lacquer, 13);
    k.rod([-0.096, y, 0], [0.096, y, 0], 0.127, brass, Fx.chrome, 13);
  }
}
function piston(k: Kit) {
  k.post(0, -0.032, 0, 0.321, 0.471, silver, Fx.chrome, 21);
  k.post(0, 0.111, 0, 0.337, 0.177, patina, Fx.lacquer, 21);
  for (const y of [0.009, 0.312, 0.387]) {
    k.post(0, y, 0, 0.332, 0.041, brass, Fx.chrome, 21);
  }
  k.rod([-0.347, 0, 0], [0.347, 0, 0], 0.113, deep, Fx.lacquer, 12);
  k.rod([-0.357, 0, 0], [0.357, 0, 0], 0.078, copper, Fx.chrome, 10);
  k.post(0, 0.427, 0, 0.324, 0.033, orange, Fx.lacquer, 21);
}
function casing(k: Kit) {
  k.box(0, 0.148, 0, 5.923, 0.296, 1.677, deep, Fx.lacquer);
  k.box(0, 0.249, 0, 5.964, 0.07, 1.741, brass, Fx.chrome);
  for (const s of [-1, 1]) {
    k.box(0, 0.302, s * 0.652, 5.759, 0.213, 0.284, patina, Fx.lacquer);
    for (let i = -3; i <= 3; i++) {
      const x = i * pitch;
      k.rod([x, 0.347, s * 0.664], [x, axis, 0], 0.096, patina, Fx.lacquer, 8);
      k.rod([x - 0.062, axis, 0], [x + 0.062, axis, 0], 0.219, copper, Fx.chrome, 13);
    }
    k.local(0, axis, 0, 0, () =>
      k.pitch(0, s * lean, () => {
        k.oval(shift * s, cap + 0.221, 0, 5.738, 0.493, 0.951, patina, Fx.lacquer, 24, 10, 0, 0, 0, 0.47);
        k.box(shift * s, cap + 0.421, 0, 5.586, 0.109, 0.776, deep, Fx.lacquer);
        k.box(shift * s, cap + 0.478, 0, 5.316, 0.032, 0.741, brass, Fx.chrome);
        for (const b of [-1, 1]) {
          k.box(shift * s, cap + 0.219, b * 0.449, 5.428, 0.072, 0.069, brass, Fx.chrome);
          k.box(shift * s, cap - 0.071, b * 0.379, 5.418, 0.076, 0.091, silver, Fx.chrome);
          k.box(shift * s, 1.362, b * 0.313, 5.577, 0.045, 0.063, brass, Fx.chrome);
        }
        for (let j = 0; j < 6; j++) {
          k.local(shift * s + (j - 2.5) * pitch, 0, 0, 0, () => {
            k.post(0, cap - 0.096, 0, 0.409, 0.178, copper, Fx.chrome, 18);
            k.post(0, cap - 0.144, 0, 0.416, 0.067, deep, Fx.lacquer, 18);
            for (const dx of [-1, 1])
              for (const dz of [-1, 1]) {
                k.post(dx * 0.312, 1.166, dz * 0.238, 0.023, 1.278, silver, Fx.chrome, 6);
                k.post(dx * 0.312, cap + 0.461, dz * 0.238, 0.05, 0.081, copper, Fx.chrome, 6);
              }
            k.post(0, cap + 0.474, 0, 0.167, 0.172, ink, Fx.lacquer, 12);
            k.post(0, cap + 0.534, 0, 0.121, 0.196, cream, Fx.porcelain, 9);
            pipe(
              k,
              [
                [0, cap + 0.694, 0],
                [0, cap + 0.859, -s * 0.073],
                [0, cap + 0.824, -s * 0.464],
                [0, cap + 0.247, -s * 0.722],
              ],
              0.045,
              0.045,
              orange,
              Fx.lacquer,
              10,
              6,
            );
            pipe(
              k,
              [
                [0, cap + 0.094, 0.327 * s],
                [0, cap + 0.081, 0.734 * s],
                [0.241, cap - 0.007, 0.854 * s],
                [0.462, cap - 0.217, 0.919 * s],
              ],
              0.102,
              0.123,
              silver,
              Fx.chrome,
              10,
              8,
            );
            k.post(0, 1.163, 0, 0.38, 0.063, brass, Fx.chrome, 18);
            k.post(0, 1.218, 0, 0.373, 0.05, patina, Fx.lacquer, 18);
          });
        }
        k.rod([-2.732, cap - 0.248, 0.912 * s], [2.987, cap - 0.248, 0.912 * s], 0.147, brass, Fx.chrome, 14);
        k.rod([-2.797, cap + 0.244, -s * 0.739], [2.821, cap + 0.244, -s * 0.739], 0.092, ink, Fx.lacquer, 11);
      }),
    );
    for (const d of [-1, 1]) {
      k.rod([d * 2.77, 0.316, s * 0.691], [d * 2.819, 2.772, s * 1.161], 0.089, brass, Fx.chrome, 9);
    }
    k.local(0, 0.153, s * 0.861, s > 0 ? 0 : PI, () =>
      raisedLetters(k, "HIBIKI   V12", 0, 0, 0, 0.132, cream, 1.16, Fx.lamp),
    );
  }
}

function flywheel(k: Kit) {
  k.rod([-3.238, 0, 0], [-2.703, 0, 0], 0.172, silver, Fx.chrome, 15);
  k.rod([2.734, 0, 0], [3.231, 0, 0], 0.169, silver, Fx.chrome, 15);
  for (const d of [-1, 1]) {
    k.local(3.126 * d, 0, 0, d * PI * 0.5, () => {
      k.ring(0, 0, 0, 0.694, 0.111, deep, Fx.lacquer, 36);
      k.ring(0, 0, 0.091, 0.713, 0.051, brass, Fx.chrome, 36);
      k.rod([0, 0, -0.106], [0, 0, 0.14], 0.232, copper, Fx.chrome, 18);
      for (let j = 0; j < 8; j++) {
        const a = PI * j * 0.25;
        k.rod([0, 0, 0], [0.694 * cos(a), 0.694 * sin(a), 0], 0.073, j === 0 ? orange : silver, Fx.chrome, 7);
        for (let i = 0; i < 3; i++) {
          const r = a + (i * PI) / 12;
          k.box(0.795 * cos(r), 0.795 * sin(r), 0, 0.084, 0.11, 0.153, brass, Fx.chrome, 0, 0, r);
        }
      }
      k.rod([0, 0, 0.117], [0, 0, 0.182], 0.113, patina, Fx.lacquer, 6);
    });
  }
}
export function motorDrive(s: Scenery, parent: T.Group, level: number) {
  const root = new T.Group(),
    k = new Kit();
  root.position.set(comet.display, level, -comet.gallery);
  root.rotation.y = -PI * 0.5;
  parent.add(root);
  casing(k);
  s.view.mesh(k, root);
  flywheel(k);
  const wheel = s.view.mesh(k, root);
  wheel.position.y = axis;
  const parts = (count: number) => {
    const mesh = new T.InstancedMesh(k.build(), s.view.material, count);
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
    mesh.layers.enable(1);
    mesh.boundingSphere = new T.Sphere(new T.Vector3(0, 2, 0), 5.18);
    root.add(mesh);
    return mesh;
  };
  crank(k);
  const shaft = parts(6);
  link(k);
  const rods = parts(12);
  piston(k);
  const cylinders = parts(12);
  k.post(0, -0.122, 0, 0.357, 0.128, amber, Fx.lamp, 18);
  k.oval(0, -0.089, 0, 0.649, 0.251, 0.654, 0xffea78, Fx.lamp, 12, 6);
  const sparks = parts(12);
  const matrix = new T.Matrix4(),
    scale = new T.Vector3(1, 1, 1);
  return (t: number) => {
    const a = crankAngle(t);
    wheel.rotation.x = a;
    for (let i = 0; i < 6; i++) {
      const x = (i - 2.5) * pitch;
      const angle = a + (pins[i] * PI * 2) / 3;
      shaft.setMatrixAt(i, matrix.makeRotationX(angle).setPosition(x, axis, 0));
      const y = axis + stroke * cos(angle),
        z = stroke * sin(angle);
      for (let j = 0; j < 2; j++) {
        const index = 2 * i + j,
          s = j * 2 - 1,
          tilt = lean * s;
        const along = angle - tilt;
        const off = stroke * sin(along);
        const distance = stroke * cos(along) + sqrt(rod * rod - off * off);
        const dx = x + shift * s;
        rods.setMatrixAt(index, matrix.makeRotationX(tilt - asin(off / rod)).setPosition(dx, y, z));
        cylinders.setMatrixAt(
          index,
          matrix.makeRotationX(tilt).setPosition(dx, axis + distance * cos(tilt), distance * sin(tilt)),
        );
        const power = 0.01 + 0.99 * Math.max(0, cos((along + (i > 2 ? PI * 2 : 0) - 0.662) * 0.5)) ** 26;
        const flame = (2.283 - distance - 0.471) / 0.215;
        scale.set(power, power * flame, power);
        sparks.setMatrixAt(
          index,
          matrix
            .makeRotationX(tilt)
            .scale(scale)
            .setPosition(dx, axis + 2.283 * cos(tilt), 2.283 * sin(tilt)),
        );
      }
    }
    shaft.instanceMatrix.needsUpdate = true;
    rods.instanceMatrix.needsUpdate = true;
    cylinders.instanceMatrix.needsUpdate = true;
    sparks.instanceMatrix.needsUpdate = true;
  };
}
