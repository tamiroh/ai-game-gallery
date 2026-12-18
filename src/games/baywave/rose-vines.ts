import * as T from "three";
import { type Grounds } from "./grounds";
import { Fx, Kit, tone, type V } from "./kit";
import { dice, TAU } from "./map";

const { sin, cos, PI } = Math;
const colors = [0xe82f58, 0xff829e, 0xffdaac, 0xf55338];
const leaf = [0x266640, 0x317743, 0x689431];
function bloom(c: number, near: boolean) {
  const k = new Kit();
  if (!near) {
    k.oval(0, 0.217, 0, 1.946, 1.261, 1.91, c, Fx.leaf, 6, 4);
    k.oval(0, 0.836, 0, 0.866, 0.641, 0.894, tone(c, 0.683), Fx.paint, 5, 3);
    return k.build();
  }
  k.oval(0, 0.067, 0, 1.448, 0.986, 1.277, tone(c, 0.684), Fx.leaf, 8, 5);
  k.oval(0, 0.663, 0, 0.596, 0.647, 0.688, tone(c, 0.722), Fx.paint, 8, 5);
  for (let j = 0; j < 14; j++) {
    const s = j / 13;
    const point = (u: number, v: number): V => {
      const a = (u - 0.5) * 1.396 + 0.242 * v;
      const r = (0.123 + 0.813 * s) * (0.661 + v * 0.463) + 0.076 * v * v - 0.162 * sin(PI * v);
      const curl = 0.317 * cos(a * 2.86 - 0.15);
      return [sin(a) * r * (1.11 - 0.22 * v), -0.213 + (1.158 - 0.694 * s * s + curl) * v, cos(a) * r];
    };
    k.local(0, 0, 0, j * 2.4, () =>
      k.sheet(3, 2, point, (u, v) => tone(c, 0.731 + 0.264 * v + 0.163 * s + 0.061 * sin(j + u * 3)), Fx.paint),
    );
  }
  return k.build();
}

export class RoseVines {
  private random = dice(41463);
  private poses = colors.map(() => [] as T.Matrix4[]);
  private leaves = leaf.map(() => [] as T.Matrix4[]);
  private work = new T.Object3D();
  constructor(readonly g: Grounds) {}
  flower(
    x: number,
    y: number,
    z: number,
    r: number,
    index: number,
    tilt = 0.882,
    a = this.random() * TAU,
    pitch = this.random() * tilt,
  ) {
    const m = this.work;
    m.position.set(this.g.x + x, y, this.g.z + z);
    m.rotation.set(pitch, a, (this.random() - 0.5) * tilt, "YXZ");
    m.scale.setScalar(r);
    m.updateMatrix();
    this.poses[index].push(m.matrix.clone());
  }
  green(x: number, y: number, z: number, w: number, rot: number) {
    const m = this.work;
    m.position.set(this.g.x + x, y, this.g.z + z);
    m.rotation.set(this.random() * 0.643 - 0.291, rot, this.random() * 0.673 - 0.349, "YXZ");
    m.scale.set(w * 1.277, w * 0.839, w);
    m.updateMatrix();
    this.leaves[Math.floor(this.random() * leaf.length)].push(m.matrix.clone());
  }
  strand(path: (t: number) => V, count: number, kind: number, w: number) {
    this.g.draw((k) => {
      const r = this.random;
      for (let i = 0; i < count; i++) {
        const a = path(i / count),
          b = path((i + 1) / count);
        k.rod(a, b, 0.057, 0x285238, Fx.paint, 5, 0.059, false);
        const [x, y, z] = path((i + 0.429) / count);
        this.green(x, y, z, w * (0.847 + r() * 0.267), TAU * r());
        const angle = i * 2.4 + r() * 0.522,
          below = y > 2.557;
        const spread = w * 0.529;
        const dx = cos(angle),
          dz = sin(angle);
        const lift = below ? -0.202 + r() * 0.396 : 0.107 + r() * 0.242;
        this.flower(
          x + spread * dx,
          y + w * lift,
          z + spread * dz,
          w * (0.355 + r() * 0.181),
          r() > 0.826 ? (kind + 1) % 4 : kind,
          0.627,
          PI / 2 - angle,
          PI / 2 - lift * 1.816,
        );
      }
    });
  }
  finish() {
    this.poses.forEach((spots, i) => {
      if (spots.length) this.g.s.instances(bloom(colors[i], true), spots, 126, bloom(colors[i], false), 16, false);
    });
    this.leaves.forEach((spots, i) => {
      if (!spots.length) return;
      const k = new Kit();
      k.oval(0, 0, 0, 1, 1, 1, leaf[i], Fx.leaf, 5, 3);
      const proxy = k.build();
      k.oval(0, 0, 0, 1.012, 0.818, 0.969, leaf[i], Fx.leaf, 6, 4);
      for (let j = 0; j < 5; j++)
        k.local(0, 0, 0, (j * TAU) / 5, () => {
          const p = (u: number, v: number): V => [
            (u - 0.5) * (0.376 * sin(v * PI) + 0.02),
            v * 0.281 + 0.163 * sin(v * PI) - 0.122 * Math.abs(u - 0.5),
            0.143 + v * 0.584,
          ];
          k.sheet(2, 2, p, (_u, v) => tone(leaf[i], 0.87 + 0.382 * v), Fx.leaf);
        });
      this.g.s.instances(k, spots, 181, proxy, 24);
    });
  }
}
