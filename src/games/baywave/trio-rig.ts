import { CatmullRomCurve3, Group, Vector3 } from "three";
import { Kit, Fx, type V } from "./kit";
import type { View } from "./renderer";
import { bandColors } from "./blue-shell";
import { star } from "./postcard";

const forward = new Vector3(0, 0, 1);
const { ink, ivory, ruby, brass, honey } = bandColors;
export class TrioRig {
  private k = new Kit();
  constructor(readonly view: View) {}
  part(parent: Group, draw: (k: Kit) => void) {
    draw(this.k);
    return this.view.mesh(this.k, parent);
  }
  joint(parent: Group, name: string, x = 0, y = 0, z = 0) {
    const root = new Group();
    root.name = name;
    root.position.set(x, y, z);
    parent.add(root);
    return root;
  }
  link(parent: Group, draw: (k: Kit) => void) {
    const link = this.part(parent, draw);
    const line = new Vector3();
    return (a: Vector3, b: Vector3) => {
      link.position.copy(a);
      line.subVectors(b, a);
      link.scale.z = line.length();
      link.quaternion.setFromUnitVectors(forward, line.normalize());
    };
  }
}
export function eye(k: Kit, x: number, y: number, z: number, r: number) {
  k.oval(x, y, z, r * 1.86, r * 2.299, r * 0.771, ivory, Fx.porcelain, 14, 9);
  k.oval(x, y + 0.006, z + r * 0.238, r * 1.516, r * 1.939, r * 0.836, ink, Fx.lacquer, 14, 9);
  k.oval(x - r * 0.231, y + r * 0.398, z + r * 0.651, r * 0.526, r * 0.54, r * 0.106, ivory, Fx.lamp, 9, 5);
  k.oval(x + r * 0.319, y - r * 0.241, z + r * 0.665, r * 0.192, r * 0.192, r * 0.073, ivory, Fx.paint, 7, 4);
}
export function cravat(k: Kit, x: number, y: number, z: number, size: number, c = ruby) {
  for (const d of [-1, 1]) {
    k.oval(
      x + d * 0.572 * size,
      y,
      z,
      1.04 * size,
      size,
      0.564 * size,
      c,
      Fx.satin,
      12,
      7,
      0,
      -d * 0.189,
      0.258 * d,
      0.591,
    );
    k.oval(
      x + d * 0.57 * size,
      y - 0.051 * size,
      z + 0.267 * size,
      0.622 * size,
      0.136 * size,
      0.069 * size,
      brass,
      Fx.lacquer,
      9,
      5,
      0,
      -d * 0.168,
      -d * 0.398,
    );
  }
  k.oval(x, y, z + 0.123 * size, 0.69 * size, 0.791 * size, 0.699 * size, honey, Fx.chrome, 12, 7, 0, 0, 0, 0.791);
  star(k, x, y, z + 0.493 * size, size * 0.267, ivory, Fx.lamp, 5);
}
export function curve(k: Kit, n: number, path: (t: number) => V, r: number, c: number, fx = Fx.chrome) {
  const points = Array.from({ length: n + 1 }, (_, i) => new Vector3(...path(i / n)));
  k.tube(new CatmullRomCurve3(points), () => r, c, fx, n, 10);
}
