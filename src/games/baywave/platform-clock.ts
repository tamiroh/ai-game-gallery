import * as T from "three";
import { Fx, Kit, type V } from "./kit";
import type { Scenery } from "./scenery";
import { TAU, clamp, dice } from "./map";
import { wisteria } from "./machine";
const { cos, sin, PI } = Math;
const brass = 0xe59836,
  jade = 0x13464f,
  rose = 0xc6334f,
  cream = 0xffe8be,
  ink = 0x291d3a;
const y = 5.29;
function housing(k: Kit) {
  k.box(0, 0, 0, 2.047, 2.15, 2.047, jade, Fx.lacquer);
  k.post(0, 1.181, 0, 0.342, 1.114, brass, Fx.chrome, 14, 0.103);
  for (const d of [-1, 1]) {
    k.box(0, 1.097 * d, 0, 2.427, 0.126, 2.424, brass, Fx.chrome);
    k.box(0, 1.184 * d, 0, 2.273, 0.081, 2.276, jade, Fx.lacquer);
    for (const e of [-1, 1]) {
      k.post(d * 1.017, -1.089, e * 1.017, 0.091, 2.147, brass, Fx.chrome, 7);
      k.oval(d * 1.044, -1.22, e * 1.044, 0.232, 0.363, 0.232, 0xffbd42, Fx.lamp, 9, 5);
      k.rod([d * 0.936, 1.207, e * 0.939], [d * 0.213, 2.391, e * 0.223], 0.043, brass, Fx.chrome, 6);
    }
  }
  k.post(0, 1.856, 0, 0.112, 5.56, jade, Fx.panel, 8);
  for (let i = 0; i < 4; i++)
    k.local(0, 0, 0, i * PI * 0.5, () => {
      k.rod([0, 0, 1.012], [0, 0, 1.108], 1.006, ink, Fx.lacquer, 32);
      k.rod([0, 0, 1.107], [0, 0, 1.135], 0.911, cream, Fx.lamp, 32);
      k.ring(0, 0, 1.121, 0.934, 0.041, brass, Fx.chrome, 32);
      k.rod([0, 0, 1.117], [0, 0, 1.262], 0.062, brass, Fx.chrome, 10);
      for (let j = 0; j < 60; j++) {
        const a = (j * TAU) / 60;
        const p = (r: number): V => [sin(a) * r, cos(a) * r, 1.147];
        k.rod(p(0.843), p(j % 5 ? 0.792 : 0.631), j % 5 ? 0.011 : 0.036, j % 15 ? ink : rose, Fx.paint, 5);
      }
    });
}
function drifts(s: Scenery, parent: T.Group) {
  const k = new Kit(),
    r = dice(773);
  for (const d of [-1, 1]) {
    k.oval(
      0.024 * d,
      0,
      0,
      0.064,
      0.013,
      0.122,
      d > 0 ? 0xffdae8 : 0xe6baff,
      Fx.paint,
      6,
      3,
      0.14,
      d * 0.227,
      d * 0.451,
    );
  }
  const points = Array.from({ length: 206 }, (_, i) => ({
    x: (r() - 0.5) * 3.177 + (i % 2 ? 3.838 : -3.838),
    z: (r() - 0.5) * 5.174 + (i & 2 ? 2.831 : -2.831),
    y: 3.146 + r() * 2.224,
    v: 0.124 + r() * 0.116,
    a: r() * TAU,
    w: r() * 0.72 + 0.671,
  }));
  const petals = new T.InstancedMesh(k.build(), s.view.material, points.length);
  petals.frustumCulled = false;
  const pose = new T.Object3D();
  parent.add(petals);
  return (t: number) => {
    points.forEach(({ a, x, y: h, z, v, w }, i) => {
      const u = (a + t * v) % 1,
        p = sin(12.9 * u + a),
        q = cos(24.26 * u + 2.121 * a);
      pose.position.set(
        x + u * (x > 0 ? -2.283 : 2.283) + p * 0.517 + 0.125 * q,
        h * (1 - u) - y + 0.066 * q,
        z + 0.662 * cos(a + 7 * u) + 0.043 * q,
      );
      pose.rotation.set(0.644 * p + u * 8.9, a + 11.544 * u, 2.178 * u + 0.476 * q);
      pose.scale.setScalar(w * clamp(Math.min(u, 1 - u) * 15));
      pose.updateMatrix();
      petals.setMatrixAt(i, pose.matrix);
    });
    petals.instanceMatrix.needsUpdate = true;
  };
}
export function stationClock(s: Scenery) {
  const { x, z } = wisteria;
  const root = new T.Group(),
    k = new Kit();
  root.position.set(x, y, z);
  s.view.scene.add(root);
  housing(k);
  s.view.mesh(k, root);
  const sweep = [false, true].map((minute) => {
    const len = minute ? 0.778 : 0.526;
    const z = minute ? 1.229 : 1.182;
    k.rod([0, -0.129, z], [0, len, z], minute ? 0.044 : 0.061, minute ? rose : ink, Fx.lacquer, 7, 0.018);
    k.oval(0, len * 0.777, z, 0.12, 0.147, 0.033, minute ? rose : ink, Fx.paint, 7, 4);
    const m = new T.InstancedMesh(k.build(), s.view.material, 4);
    m.frustumCulled = false;
    root.add(m);
    return m;
  });
  k.post(0, -0.687, 0, 0.034, 0.723, brass, Fx.chrome, 8);
  k.rod([0, -0.696, -0.089], [0, -0.696, 0.089], 0.272, brass, Fx.chrome, 20);
  k.oval(0, -0.696, 0, 0.414, 0.415, 0.22, rose, Fx.lacquer, 16, 9);
  k.ring(0, -0.696, 0.114, 0.112, 0.024, cream, Fx.lamp, 14);
  k.ring(0, -0.696, -0.114, 0.112, 0.024, cream, Fx.lamp, 14);
  const pendulum = s.view.mesh(k, root);
  pendulum.position.y = -1.217;
  const updatePetals = drifts(s, root),
    matrix = new T.Matrix4(),
    face = new T.Matrix4();
  return (hour: number, t: number) => {
    root.visible = root.position.distanceToSquared(s.view.camera.position) < 116 * 116;
    if (!root.visible) return;
    sweep.forEach((m, j) => {
      matrix.makeRotationZ((-hour * TAU) / (j ? 1 : 12));
      for (let i = 0; i < 4; i++) m.setMatrixAt(i, face.makeRotationY(i * PI * 0.5).multiply(matrix));
      m.instanceMatrix.needsUpdate = true;
    });
    pendulum.rotation.z = 0.572 * cos(PI * t);
    updatePetals(t);
  };
}
