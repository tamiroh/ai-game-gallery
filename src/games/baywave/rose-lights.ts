import * as T from "three";
import { type Grounds } from "./grounds";
import { Fx, Kit, tone, type V } from "./kit";
import { brilliant } from "./iris";
import { TAU, dice } from "./map";

const { sin, cos, PI } = Math;
const brass = 0xeeac42,
  white = 0xffebcb,
  honey = 0xffc963;
const layers = [
  { n: 10, r: 0.713, y: 6.533, size: 2.956, tilt: 0.251, arc: 1.218, c: 0xe62c5d },
  { n: 8, r: 0.519, y: 6.178, size: 2.447, tilt: 0.185, arc: 0.932, c: 0xff607a },
  { n: 6, r: 0.388, y: 5.803, size: 1.992, tilt: 0.127, arc: 0.601, c: 0xff975c },
];
function petal(id: number) {
  const { size: l, c, n } = layers[id];
  const k = new Kit(),
    width = ((l * PI) / n) * 0.978;
  const rim = (u: number, t: number): V => {
    const v = t * (1 - 0.173 * u * u);
    const w = width * (0.101 + 0.916 * Math.pow(sin(t * PI * 0.947), 0.491) * (0.362 + 1.104 * t));
    return [u * w, -l * v, 0.189 * l * sin(PI * v) - w * (u * u * 0.218 + u * 0.122) * t + 0.254 * l * v ** 7];
  };
  k.sheet(
    14,
    16,
    (u, t) => rim(u * 2 - 1, t),
    (u, t) => tone(c, 0.681 + 0.217 * t + 0.281 * sin(u * PI)),
    Fx.facet,
  );
  for (let j = 0; j < 18; j++) {
    const a = j / 18,
      b = (j + 1) / 18;
    for (const side of [-1, 1]) {
      k.rod(rim(side, a), rim(side, b), 0.023, brass, Fx.chrome, 6, 0.023, false);
      k.rod(rim(0.884 * side, a), rim(0.884 * side, b), 0.011, white, Fx.lamp, 5, 0.011, false);
      if (j % 3 === 1) {
        const p = rim(side * 0.687, a);
        k.oval(...p, 0.063, 0.082, 0.063, honey, Fx.lamp, 8, 6);
      }
    }
    k.rod(rim(0, a), rim(0, b), 0.016, brass, Fx.chrome, 5, 0.016, false);
  }
  for (let j = 0; j < 12; j++)
    k.rod(rim(j / 6 - 1, 1), rim((j + 1) / 6 - 1, 1), 0.021, honey, Fx.lamp, 6, 0.021, false);
  k.rod([-0.147, 0, 0], [0.147, 0, 0], 0.081, brass, Fx.chrome, 10);
  return k.build();
}

function spindle(k: Kit) {
  k.post(0, 4.491, 0, 0.061, 5.486, brass, Fx.chrome, 10);
  for (const { r, y } of layers) {
    k.post(0, y - 0.079, 0, r, 0.174, brass, Fx.chrome, 32);
    k.post(0, y - 0.033, 0, r + 0.008, 0.087, white, Fx.lamp, 32);
  }
  k.oval(0, 6.686, 0, 1.412, 0.582, 1.429, 0x12877a, Fx.facet, 20, 10);
  k.oval(0, 7.217, 0, 0.599, 0.694, 0.612, white, Fx.lamp, 16, 8);
  k.post(0, 7.429, 0, 0.316, 0.244, brass, Fx.chrome, 14, 0.118);
  k.post(0, 4.453, 0, 0.227, 0.429, brass, Fx.chrome, 10, 0.094);
  const joint: V = [0, 9.775, 4.161];
  for (let j = 0; j < 8; j++) {
    const a = (TAU * j) / 8;
    k.local(0, 0, 0, a, () => {
      k.rod([0, 7.538, 0.116], joint, 0.022, brass, Fx.chrome, 6);
      k.rod([0, 7.535, 0.126], [0, 7.382, 2.368], 0.019, brass, Fx.chrome, 6);
      k.rod([0, 7.373, 2.362], joint, 0.02, brass, Fx.chrome, 6);
      for (let i = 0; i < 5; i++) {
        const v = i / 5;
        k.oval(
          0,
          7.373 + v * (joint[1] - 7.373),
          2.362 + v * (joint[2] - 2.362),
          0.151,
          0.159,
          0.151,
          i % 2 ? white : honey,
          Fx.lamp,
          8,
          5,
        );
      }
      const y = 4.042 + 0.169 * (j % 2);
      k.rod([0, 5.698, 0.306], [0, y, 0.379], 0.019, honey, Fx.chrome, 6);
      k.oval(0, y, 0.379, 0.151, 0.249, 0.154, honey, Fx.lamp, 8, 6);
      k.rod([0, 6.947, 0.353], [0, 7.334, 1.718], 0.063, 0x138867, Fx.lacquer, 9, 0.024);
      k.oval(0, 7.122, 0.995, 0.541, 0.207, 1.452, 0x45c577, Fx.facet, 10, 7, -0.291);
    });
  }
  k.oval(0, 4.296, 0, 0.458, 0.44, 0.452, white, Fx.lamp, 12, 8);
  k.local(0, 4.066, 0, 0, () => brilliant(k, 0.393, 0xff4663, 12));
}

export function hangingRose(g: Grounds) {
  const { view } = g.s;
  g.draw(spindle);
  g.solid(0, 0, 1.351, 1.351, 5.279, 4.321);
  g.lamp(0, 0, 8.7, 0xff9d86, 0.572);
  const batches = layers.map(({ n, y, r, size }, i) => {
    const mesh = new T.InstancedMesh(petal(i), view.material, n);
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
    mesh.position.set(g.x, y, g.z);
    mesh.layers.enable(1);
    mesh.boundingSphere = new T.Sphere(new T.Vector3(), size + r + 1);
    view.scene.add(mesh);
    return mesh;
  });
  const m = new T.Object3D();
  return (t: number) => {
    const show = view.camera.position.distanceToSquared(batches[0].position) < 336 ** 2;
    const phase = (t * TAU) / 32;
    batches.forEach((mesh, i) => {
      mesh.visible = show;
      if (!show) return;
      const { r, n, arc, tilt } = layers[i];
      const lift = 0.5 - 0.5 * cos(phase - i * 0.389);
      for (let j = 0; j < n; j++) {
        const a = phase * 0.5 + i * 0.453 + (TAU * j) / n;
        m.position.set(sin(a) * r, 0, cos(a) * r);
        m.rotation.set(-tilt - arc * lift - 0.057 * sin(a * 2 - phase * 3), a, 0.118, "YXZ");
        m.updateMatrix();
        mesh.setMatrixAt(j, m.matrix);
      }
      mesh.instanceMatrix.needsUpdate = true;
    });
  };
}

export function driftingPetals(g: Grounds) {
  const n = 135,
    r = dice(677);
  const k = new Kit();
  const pt = (u: number, v: number): V => [
    (u - 0.5) * (0.132 * sin(PI * v) + 0.018),
    0.023 * cos(TAU * u) - 0.031 * sin(PI * v),
    v * 0.145 - 0.072,
  ];
  k.sheet(4, 4, pt, (u, v) => tone(0xff859d, 0.693 + 0.452 * sin(u * PI) + 0.083 * v), Fx.paint);
  const mesh = new T.InstancedMesh(k.build(), g.s.view.material, n);
  mesh.position.set(g.x, 0, g.z);
  mesh.boundingSphere = new T.Sphere(new T.Vector3(0, 2, 0), 22);
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
  const seeds = Array.from({ length: n }, () => ({
    x: r() * 4.814 - 2.412,
    z: (r() > 0.5 ? 1 : -1) * (7.796 + r() * 10.431),
    a: TAU * r(),
    f: r(),
    size: 0.514 + r() * 0.526,
    rate: 0.1 + 0.132 * r(),
  }));
  g.s.view.scene.add(mesh);
  const m = new T.Object3D();
  return (t: number) => {
    mesh.visible = g.s.view.camera.position.distanceToSquared(mesh.position) < 82 ** 2;
    if (!mesh.visible) return;
    seeds.forEach(({ x, z, a, f, size, rate }, j) => {
      const h = (f + t * rate) % 1;
      const u = t * 3.643 + a,
        drift = Math.min(h, 0.812);
      const y = 0.078 + 4.379 * Math.max(0, 1 - h / 0.812);
      const flutter = Math.min(1, (y - 0.078) * 5);
      const scale = size * Math.min(1, h * 22, (1 - h) * 11);
      const lift = flutter * 0.087 * sin(u * 1.89);
      m.position.set(x + drift * 1.06 + 0.614 * flutter * sin(u), y + lift, z + 0.621 * cos(u * 0.636) * flutter);
      m.rotation.set(0.981 * flutter * sin(u * 1.41), a + flutter * h * 6.144, flutter * (a + h * 22.478), "YXZ");
      m.scale.setScalar(scale);
      m.updateMatrix();
      mesh.setMatrixAt(j, m.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  };
}
