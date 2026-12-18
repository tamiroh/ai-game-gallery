import * as T from "three";
import { Fx, Kit } from "./kit";
import { type Scenery } from "./scenery";

const ink = 0x253148,
  navy = 0x283b52,
  plume = 0xffedd4,
  bill = 0xf78a27,
  saffron = 0xffb222;
const gray = 0x8b909d,
  down = 0xaeb1bc;
function body(k: Kit, chick: boolean) {
  const c = chick ? gray : navy;
  k.oval(0, 0, -0.039, chick ? 0.72 : 0.568, 0.922, 0.58, c, Fx.paint, 17, 11, -0.104, 0, 0, 0.935);
  k.oval(
    0,
    -0.073,
    0.064,
    chick ? 0.651 : 0.518,
    0.817,
    0.495,
    chick ? down : plume,
    Fx.paint,
    17,
    11,
    0.012,
    0,
    0,
    0.94,
  );
  k.oval(0, -0.274, -0.249, 0.254, 0.131, 0.502, c, Fx.paint, 10, 6, 0.418);
  if (!chick) {
    k.oval(0, 0.26, 0.121, 0.393, 0.299, 0.292, 0xffcb4c, Fx.paint, 13, 8, -0.131);
    k.oval(0, 0.172, 0.147, 0.441, 0.279, 0.271, plume, Fx.paint, 13, 8, -0.154);
    for (const d of [-1, 1])
      k.oval(d * 0.162, 0.305, 0.119, 0.089, 0.309, 0.142, 0xff8e1c, Fx.paint, 10, 7, 0.292, -d * 0.17, d * 0.181);
  }
}
function face(k: Kit, chick: boolean) {
  const r = chick ? 1.177 : 1;
  k.oval(0, 0.021, 0, 0.472 * r, 0.468 * r, 0.479 * r, ink, Fx.paint, 18, 11, 0.032, 0, 0, 0.94);
  for (const d of [-1, 1]) {
    if (chick) {
      k.oval(d * 0.104, 0.009, 0.117, 0.266, 0.353, 0.289, plume, Fx.paint, 13, 9, 0.061, 0, -d * 0.163);
      k.oval(d * 0.146, -0.101, 0.089, 0.278, 0.196, 0.25, plume, Fx.paint, 11, 6, -0.088);
    } else {
      k.oval(d * 0.192, -0.069, -0.009, 0.112, 0.235, 0.191, saffron, Fx.paint, 14, 7, 0.226, -d * 0.123, d * 0.346);
      k.oval(d * 0.202, -0.022, -0.032, 0.084, 0.144, 0.157, bill, Fx.paint, 9, 6);
      k.oval(d * 0.139, 0.064, 0.163, 0.118, 0.119, 0.116, 0xf1b452, Fx.paint, 9, 6);
    }
  }
  const tip = chick ? 0x715348 : 0xe67521;
  k.rod([0, -0.012, 0.182], [0, -0.018, 0.355], 0.082, tip, Fx.paint, 10, 0.037);
  k.rod([0, -0.018, 0.355], [0, -0.055, 0.425], 0.038, tip, Fx.paint, 9, 0.009);
  if (!chick)
    for (const d of [-1, 1])
      k.oval(d * 0.061, -0.027, 0.27, 0.024, 0.044, 0.149, bill, Fx.paint, 9, 5, 0.062, -d * 0.297);
}
function eye(k: Kit, chick: boolean) {
  for (const d of [-1, 1]) {
    const u = (chick ? 0.141 : 0.151) * d,
      z = chick ? 0.249 : 0.192;
    k.oval(u, 0, z, 0.086, 0.091, 0.084, 0x121422, Fx.lacquer, 10, 7);
    k.oval(u + 0.01, 0.016, z + 0.037, 0.024, 0.027, 0.022, plume, Fx.lamp, 7, 4);
  }
}
function flipper(k: Kit, chick: boolean) {
  k.oval(0, -0.178, 0, 0.145, 0.547, 0.251, chick ? gray : ink, Fx.paint, 12, 8, 0.159);
  k.oval(0, -0.367, -0.047, 0.118, 0.354, 0.179, chick ? gray : navy, Fx.paint, 10, 7, 0.344);
  k.oval(0, -0.207, 0.051, 0.094, 0.359, 0.145, chick ? down : plume, Fx.paint, 12, 6, 0.163);
}
function foot(k: Kit, chick: boolean) {
  const c = chick ? ink : bill;
  k.post(0, 0.019, 0, 0.062, 0.186, c, Fx.paint, 7);
  k.oval(0, 0.046, 0.066, 0.179, 0.087, 0.283, c, Fx.paint, 10, 5, -0.018);
  for (let i = -1; i <= 1; i++) {
    k.oval(0.064 * i, 0.043, 0.145, 0.062, 0.068, 0.171, c, Fx.paint, 8, 5, 0.067, i * 0.28);
    k.oval(0.086 * i, 0.035, 0.222 - 0.012 * Math.abs(i), 0.034, 0.046, 0.047, ink, Fx.paint, 6, 4, 0.148);
  }
}

export type Pose = {
  x: number;
  y: number;
  z: number;
  yaw: number;
  pitch: number;
  roll: number;
  turn: number;
  nod: number;
  look: number;
  wing: number;
  swing: number;
  blink: number;
  gape: number;
  stride: number;
  kick: number;
  size: number;
};
export function flock(s: Scenery, parent: T.Group, count: number, chick: boolean) {
  const k = new Kit(),
    trunk = new T.Object3D(),
    head = new T.Object3D(),
    part = new T.Object3D();
  const batches: T.InstancedMesh[] = [];
  const mesh = (size = count) => {
    const m = new T.InstancedMesh(k.build(), s.view.material, size);
    m.instanceMatrix.setUsage(T.DynamicDrawUsage);
    m.boundingSphere = new T.Sphere(new T.Vector3(), 25);
    m.layers.enable(1);
    batches.push(m);
    parent.add(m);
    return m;
  };
  body(k, chick);
  const chest = mesh();
  face(k, chick);
  const skull = mesh();
  eye(k, chick);
  const eyes = mesh();
  k.oval(0, -0.008, 0.087, 0.116, 0.055, 0.207, chick ? ink : bill, Fx.paint, 10, 6, 0.106);
  const jaw = mesh();
  foot(k, chick);
  const feet = mesh(count * 2);
  flipper(k, chick);
  const wings = mesh(count * 2);
  const put = (m: T.InstancedMesh, index: number, base: T.Object3D) => {
    part.updateMatrix();
    part.matrix.premultiply(base.matrix);
    m.setMatrixAt(index, part.matrix);
  };
  let index = 0;
  return {
    draw(q: Pose) {
      const i = index++;
      trunk.rotation.set(q.pitch, q.yaw, q.roll, "YXZ");
      trunk.position.set(q.x, q.y, q.z);
      trunk.scale.setScalar(q.size);
      trunk.updateMatrix();
      chest.setMatrixAt(i, trunk.matrix);
      head.position.set(0, 0.421, 0.069);
      head.rotation.set(q.nod, q.turn, q.look, "YXZ");
      head.updateMatrix();
      head.matrix.premultiply(trunk.matrix);
      skull.setMatrixAt(i, head.matrix);
      part.position.set(0, 0.064, 0);
      part.rotation.set(0, 0, 0);
      part.scale.set(1, q.blink, 1);
      put(eyes, i, head);
      part.position.set(0, -0.079, 0.184);
      part.rotation.x = q.gape;
      part.scale.setScalar(1);
      put(jaw, i, head);
      for (const d of [-1, 1]) {
        const j = 2 * i + (d + 1) * 0.5;
        part.position.set(d * (chick ? 0.319 : 0.254), 0.181, -0.046);
        part.rotation.set(0.211 + q.swing, 0, d * q.wing, "ZXY");
        put(wings, j, trunk);
        part.position.set(d * 0.119, -0.532 + 0.068 * Math.max(0, q.stride * d), 0.027 + 0.107 * d * q.kick);
        part.rotation.set(d * 0.184 * q.stride, d * 0.153, 0);
        put(feet, j, trunk);
      }
    },
    finish() {
      for (const batch of batches) batch.instanceMatrix.needsUpdate = true;
      index = 0;
    },
  };
}
