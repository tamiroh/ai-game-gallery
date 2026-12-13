import { bluffs } from "./headlands";
import { Kit, Fx, tone, pick, type V } from "./kit";
import { dice, height, TAU, mix, smooth } from "./map";
import type { Scenery } from "./scenery";
import * as T from "three";

const { sin, cos, round, hypot } = Math;
const shelves = [
  [0, 0],
  [0.018, 0.129],
  [0.107, 0.256],
  [0.224, 0.308],
  [0.286, 0.331],
  [0.401, 0.346],
  [0.443, 0.489],
  [0.587, 0.483],
  [0.654, 0.532],
  [0.687, 0.667],
  [0.819, 0.751],
  [0.872, 0.839],
  [0.934, 0.916],
  [1, 1],
];
function outcrop(edge: (typeof bluffs)[number], j: number, i: number): V {
  const [x, z, u, v] = edge[j];
  const level = height(x, z) - 0.019;
  const [drop, depth] = shelves[i];
  const strength = sin(Math.PI * drop);
  const offset =
    cos(0.391 * j + 0.016 * i) * 0.047 +
    0.049 * sin(j * 2.34 + 0.199 * i) +
    0.098 * sin(0.054 * j + 0.172 * i) +
    0.047 * cos(0.785 * j + 0.86 * i);
  const d = depth + strength * offset;
  const t =
    drop +
    strength * (0.023 * sin(j * 0.261 + i * 0.034) + 0.046 * cos(j * 0.118 + i * 0.317) + 0.011 * cos(j * 1.317));
  return [mix(x, u, d), mix(level, -2.281, t), mix(z, v, d)];
}
function crag(index: number) {
  const k = new Kit(),
    r = dice(29182 + index * 641);
  const c = [0x756658, 0xc7a785, 0xaf8b6a, 0x8b7874][index];
  for (let j = 0; j < (index % 2 ? 4 : 2); j++) {
    const a = j * 2.37,
      w = 1.794 - j * 0.261;
    k.oval(
      0.463 * sin(a),
      -0.107 * j,
      0.283 * cos(a),
      w,
      1.083 + r() - 0.277 * j,
      w * (0.696 + 0.324 * r()),
      tone(c, 0.906 + 0.166 * r()),
      Fx.limestone,
      8,
      6,
      r() * 0.534 - 0.267,
      a,
      0.524 * r() - 0.262,
      0.517,
    );
  }
  return k.build();
}
function succulent(index: number) {
  const k = new Kit(),
    r = dice(7134 + index);
  for (let i = 0; i < 6; i++) {
    const a = i * 2.38;
    k.oval(
      0.731 * sin(a),
      -0.354 + 0.636 * r(),
      0.757 * cos(a),
      1.43,
      0.96,
      1.19,
      pick(r, [0x788a31, 0x9dad53, 0x4b6b2b, 0x75922a]),
      Fx.leaf,
      7,
      4,
      0.275,
      a,
    );
  }
  return k.build();
}
export function cliffs(s: Scenery) {
  const k = s.kit,
    r = dice(21399);
  const pieces = [crag(0), crag(1), crag(2), crag(3), succulent(4), succulent(5)];
  for (const edge of bluffs) {
    const south = edge[0][1] > 0;
    for (let i = 0; i < edge.length - 1; i += 66) {
      const n = Math.min(66, edge.length - i - 1);
      const cells = pieces.map(() => [] as T.Matrix4[]);
      const index = (u: number) => i + round(n * u);
      k.sheet(
        n,
        shelves.length - 1,
        (u, v) => outcrop(edge, index(u), round(v * (shelves.length - 1))),
        (u, v) => {
          const j = index(u),
            toneColor = 0.852 + 0.092 * cos(0.821 * j) + 0.214 * sin(0.116 * j + 4.3 * v) + 0.048 * sin(2.266 * j + v);
          const hue = south ? 0xd7c098 : 0xb1987f;
          return tone(v < 0.071 ? 0x83903e : v > 0.911 ? 0x75625a : hue, toneColor);
        },
        Fx.limestone,
      );
      const place = (id: number, point: V, scale: number, aspect: number) => {
        const m = new T.Matrix4().makeRotationY(TAU * r());
        m.scale(new T.Vector3(scale, scale * aspect, scale));
        m.setPosition(...point);
        cells[id].push(m);
      };
      for (let j = i; j < i + n; j++) {
        const [x, z, u, v] = edge[j];
        const d = hypot(u - x, v - z);
        const y = height(x, z);
        const size = smooth(0, 23, d);
        if (d < 2.313) continue;
        if (r() < 0.731) {
          place(r() < 0.44 ? 3 : 0, [u, -2.12, v], 0.617 + size * 2.323 * r(), 0.333 + 0.948 * r());
        }
        if (y < 1.58) continue;
        if (r() < 0.513) place(4 + round(r()), outcrop(edge, j, 1 + round(r() * 2)), 0.826 + r() * 1.74, 0.844);
        if (r() < 0.217) place(4 + round(r()), outcrop(edge, j, 6), 1.883 + r() * 1.243, 0.74);
        if (r() < 0.287 && y > 7) {
          const scale = (1.973 + 4.178 * r()) * Math.min(size, y * 0.075);
          place(r() < 0.5 ? 1 : 2, outcrop(edge, j, 4 + round(r() * 5)), scale, 0.83 + 1.613 * r());
        }
      }
      for (let a = 0; a < cells.length; a++) s.instances(pieces[a], cells[a], a < 4 ? 617 : 335);
      s.flush(1153);
    }
  }
}
