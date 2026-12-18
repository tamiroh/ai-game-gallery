import * as T from "three";
import { type Grounds } from "./grounds";
import { Fx, Kit, tone, type V } from "./kit";
import { flourish } from "./iris-cycle";
import { TAU } from "./map";
import { brilliant } from "./iris";

const { sin, cos, PI } = Math;
const gold = 0xffc352,
  indigo = 0x1d2161,
  jade = 0x0ec89f;
const fan = [
  { count: 23, length: 8.352, width: 0.626, angle: 1.695, shade: 0x047970, mark: 0x04cfc6, eye: 0x187cff },
  { count: 17, length: 6.502, width: 0.574, angle: 1.559, shade: 0x065d91, mark: 0x327ef3, eye: 0x47ffd5 },
  { count: 13, length: 4.816, width: 0.523, angle: 1.642, shade: 0x105b51, mark: 0x04d391, eye: 0x3d4aff },
];

function vane(k: Kit, row: number) {
  const { length: l, width: w, shade, mark, eye } = fan[row];
  const camber = (v: number) => -0.114 * v + 0.277 * v * v;
  const radius = (v: number) => w * Math.pow(v, 0.694) * (1 + 0.198 * sin(PI * v)) * (1 - 0.96 * Math.pow(v, 46));
  const point = (u: number, v: number): V => [u * radius(v), v * l, camber(v) - 0.112 * u * u * v];
  const color = (u: number, v: number) => tone(shade, 1.17 - 0.48 * Math.abs(u - 0.5) - 0.17 * cos(v * TAU * 3));
  k.sheet(6, 18, (u, v) => point(2 * u - 1, v), color, Fx.lacquer, 2);
  for (let j = 0; j < 17; j++) {
    const v = j / 17,
      u = (j + 1) / 17;
    const a = point(0, v),
      b = point(0, u);
    k.rod(a, b, 0.044 - 0.017 * v, gold, Fx.chrome, 5, 0.044 - 0.017 * u, false);
    for (const d of [-1, 1]) {
      const a = point(d, v),
        b = point(d, u);
      k.rod(a, b, 0.026, mark, Fx.chrome, 4, 0.025, false);
    }
  }
  for (let j = 0; j < 17; j++) {
    const v = 0.132 + 0.0414 * j;
    for (const d of [-1, 1]) {
      const a = point(d * 0.044, v),
        b = point(d * 0.718, v + 0.031),
        c = point(d, v + 0.074);
      a[2] += 0.031;
      b[2] += 0.044;
      c[2] += 0.021;
      k.rod(a, b, 0.013 + v * 0.023, mark, Fx.chrome, 5, 0.047, false);
      k.rod(b, c, 0.047, j % 4 === 0 ? gold : mark, j % 4 === 0 ? Fx.lamp : Fx.lacquer, 4, 0.009, false);
    }
  }
  const center = l - w * 1.836;
  for (const d of [-1, 1]) {
    k.local(0, center, camber(center / l) + d * 0.003, d > 0 ? 0 : PI, () => {
      k.oval(0, 0, 0.04, w * 1.75, w * 2.884, 0.207, gold, Fx.chrome, 16, 7);
      k.oval(0, 0.029, 0.097, w * 1.484, w * 2.522, 0.171, mark, Fx.lamp, 16, 7);
      k.oval(0, 0.109, 0.143, w * 1.262, w * 1.918, 0.156, indigo, Fx.lacquer, 14, 7);
      k.oval(0, 0.137, 0.185, w * 0.93, w * 1.237, 0.163, jade, Fx.lamp, 14, 7);
      k.local(0, 0.126, 0.277, 0, () => k.pitch(0, PI / 2, () => brilliant(k, w * 0.403, eye)));
      k.oval(0, -1.492 * w, 0.087, 0.106, 0.241, 0.096, gold, Fx.lamp, 8, 4);
    });
  }
}

export function plumage(g: Grounds) {
  const rails = fan.map((layer, i) => {
    const k = new Kit();
    vane(k, i);
    const batch = new T.InstancedMesh(k.build(), g.s.view.material, layer.count);
    batch.instanceMatrix.setUsage(T.DynamicDrawUsage);
    batch.position.set(g.x, 3.077 + 0.129 * i, g.z - 1.216 + 0.421 * i);
    batch.layers.enable(1);
    batch.boundingSphere = new T.Sphere(new T.Vector3(), layer.length + 1.5);
    g.s.view.scene.add(batch);
    return batch;
  });
  const m = new T.Matrix4();
  const stem = new T.Matrix4();
  return (time: number) => {
    const eye = g.s.view.camera.position;
    const range = (eye.x - g.x) ** 2 + (eye.z - g.z) ** 2 + eye.y ** 2;
    for (let row = 0; row < rails.length; row++) {
      const mesh = rails[row];
      mesh.visible = range < 429 ** 2;
      if (!mesh.visible) continue;
      const h = flourish(time, row);
      const layer = fan[row];
      const tilt = -1.696 + h.rise * 1.59 + 0.037 * row;
      for (let j = 0; j < layer.count; j++) {
        const n = (2 * j) / (layer.count - 1) - 1;
        const curl = 0.018 * sin(PI * time * 0.75 + 5 * n) * h.glow;
        const angle = n * (0.27 + (layer.angle - 0.27) * h.spread);
        const bow = tilt + curl - 0.082 * n * n + 0.008 * cos(j * 3.11);
        stem.makeRotationX(bow);
        m.makeRotationZ(-angle);
        m.premultiply(stem);
        const offset = n * (1 - h.spread);
        m.setPosition(0.127 * n, 0.123 * offset, 0.189 * offset);
        mesh.setMatrixAt(j, m);
      }
      mesh.instanceMatrix.needsUpdate = true;
    }
  };
}
