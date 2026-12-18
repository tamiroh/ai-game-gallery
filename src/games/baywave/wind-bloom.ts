import * as T from "three";
import type { Grounds } from "./grounds";
import { Kit, Fx, type V, tone } from "./kit";
import { TAU } from "./map";
import { cream } from "./scenery";

const { sin, cos, PI } = Math;
const navy = 0x294058,
  gold = 0xe7a636,
  aqua = 0x178778;
const colors = [0xf4492e, 0xf45b31, 0xfaa627, 0xffdb3c, 0xf6aa2c, 0xef5848];
const marine = [0x1676b2, 0x17a5aa, 0x8cc568, 0xaade50, 0x15aba4, 0x226baf];

function blades(g: Grounds, root: T.Group, r: number, n: number, side: number, far = false) {
  const k = new Kit();
  for (let j = 0; j < n; j++) {
    const a = (j * TAU) / n;
    const pt = (t: number, u: number): V => {
      const theta =
        a +
        side * (0.41 * t + 0.16 * sin(PI * t) + ((u * PI) / n) * (0.131 + 0.787 * sin(PI * Math.pow(t, 1.54)) ** 0.68));
      const range = 0.484 + (r - 0.484) * t;
      const z = 0.24 * sin(t * PI) * (2 * u + 1.055) + 0.041 * t;
      return [sin(theta) * range, cos(theta) * range, z * side];
    };
    const c = (side > 0 ? colors : marine)[j % 6];
    k.sheet(
      far ? 2 : 8,
      far ? 7 : 13,
      (u, v) => pt(v, u * 2 - 1),
      (u) => tone(c, 0.771 + u * 0.317),
      Fx.lacquer,
    );
    if (far) {
      k.sheet(
        1,
        6,
        (u, v) => {
          const p = pt(v, 1),
            q = pt(v, -1);
          const f = u * 0.087;
          return [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f, p[2] + (q[2] - p[2]) * f + 0.024 * side];
        },
        () => cream,
        Fx.lamp,
      );
      continue;
    }
    k.rod([0, 0, 0], pt(0.162, 0), 0.097, gold, Fx.chrome, 8, 0.057);
    for (let i = 0; i < 14; i++) {
      const p = i / 14,
        d = (i + 1) / 14;
      k.rod(pt(p, 1), pt(d, 1), 0.029, cream, Fx.lamp, 5, 0.029, false);
      k.rod(pt(p, -1), pt(d, -1), 0.042, gold, Fx.chrome, 6, 0.042, false);
    }
    k.oval(...pt(1, 0), 0.153, 0.15, 0.15, gold, Fx.chrome, 8, 5);
  }
  k.rod([0, 0, -0.166], [0, 0, 0.166], 0.916, aqua, Fx.lacquer, 22, 0.753);
  k.rod([0, 0, 0.16 * side], [0, 0, 0.289 * side], 0.683, gold, Fx.chrome, 20, 0.619);
  k.oval(0, 0, 0.284 * side, 1.08, 1.08, 0.26, 0xffcd3f, Fx.lamp, 16, 9, PI / 2);
  for (let i = 0; i < 9; i++) {
    const a = (TAU * i) / 9;
    k.oval(0.731 * sin(a), 0.731 * cos(a), 0.146 * side, 0.091, 0.095, 0.1, cream, Fx.chrome, 6, 4);
  }
  const mesh = g.s.view.mesh(k, root);
  mesh.position.z = 0.739 * side;
  return mesh;
}

export function windBloom(g: Grounds) {
  const x = 820.622,
    z = 601.239,
    h = 8.533,
    angle = 0.194;
  const root = new T.Group();
  root.position.set(x, h, z);
  root.rotation.y = angle;
  g.s.view.scene.add(root);
  const front = blades(g, root, 4.144, 12, 1);
  const back = blades(g, root, 5.731, 18, -1);
  const frontFar = blades(g, root, 4.144, 12, 1, true);
  const backFar = blades(g, root, 5.731, 18, -1, true);
  g.draw((k) =>
    k.local(x, 0, z, angle, () => {
      k.post(0, 0.009, 0, 5.628, 0.023, 0xd28a4b, Fx.cobble, 64);
      k.post(0, 0.029, 0, 5.199, 0.012, 0xffde99, Fx.tile, 64);
      k.post(0, 0.039, 0, 4.968, 0.009, 0xb45a38, Fx.tile, 64);
      for (let i = 0; i < 36; i++) {
        const a = (i * TAU) / 36;
        k.oval(
          4.688 * sin(a),
          0.051,
          4.688 * cos(a),
          0.172,
          0.011,
          0.353,
          i % 3 === 0 ? cream : gold,
          Fx.tile,
          7,
          4,
          0,
          a,
        );
      }
      k.post(0, 0.042, 0, 1.437, 0.316, 0xcc8b5b, Fx.cutStone, 20, 1.222);
      k.post(0, 0.349, 0, 1.221, 0.112, gold, Fx.chrome, 20);
      k.post(0, 0.453, 0, 1.113, 0.571, navy, Fx.panel, 20, 0.738);
      k.post(0, 0.806, 0, 0.541, h - 0.737, aqua, Fx.lacquer, 16, 0.176);
      for (let i = 0; i < 13; i++)
        k.post(
          0,
          1.019 + i * 0.559,
          0,
          0.557 - 0.0276 * i,
          0.113,
          i % 3 === 0 ? cream : gold,
          i % 3 === 0 ? Fx.lamp : Fx.chrome,
          13,
        );
      k.rod([0, h, -0.754], [0, h, 0.742], 0.329, navy, Fx.chrome, 16);
      for (const d of [-1, 1]) {
        k.rod([0, h, -0.429 * d], [0, 4.447, 0], 0.126, gold, Fx.chrome, 8, 0.067);
        for (let i = -2; i <= 2; i++) {
          const a = i * 0.326 + d * 1.571;
          k.rod(
            [0.644 * sin(a), 0.21, 0.644 * cos(a)],
            [1.129 * sin(a), 2.327 - 0.238 * Math.abs(i), 1.129 * cos(a)],
            0.078,
            navy,
            Fx.lacquer,
            7,
            0.038,
          );
          k.oval(
            1.142 * sin(a),
            2.318 - 0.236 * Math.abs(i),
            1.142 * cos(a),
            0.206,
            0.282,
            0.198,
            i % 2 ? aqua : gold,
            Fx.chrome,
            8,
            4,
            0.073,
            a,
            0.196,
          );
        }
      }
    }),
  );
  g.solid(x, z, 2.519, 2.466, 2.331);
  g.solid(x, z, 0.731, 0.663, h + 0.316);
  g.s.airspace.reserve(x, z, h + 5.82);
  g.lamp(x, z, 12.377, 0xffc158, 0.438);
  for (const d of [-1, 1]) {
    g.seat(x + 6.493 * d, z, (-d * PI) / 2);
    if (d < 0) g.sitter(x + 6.452 * d, z - 0.642, (-d * PI) / 2);
    g.post(x + 6.727 * d, z + 2.496 * d, navy, 0xffc866, 4.031);
    g.planter(x + 7.839 * d, z, 1.026, 4.556, 0xc58253, true);
  }
  return (time: number) => {
    const dist = root.position.distanceToSquared(g.s.view.camera.position);
    root.visible = dist < 492 ** 2;
    if (!root.visible) return;
    const phase = time * 0.336 + 0.177 * sin(0.41 * time) + 0.361 * sin(0.24 * time);
    front.visible = back.visible = dist < 103 ** 2;
    frontFar.visible = backFar.visible = !front.visible;
    frontFar.rotation.z = front.rotation.z = phase;
    backFar.rotation.z = back.rotation.z = -phase * 0.671 + 0.043 * sin(0.714 * time);
  };
}
