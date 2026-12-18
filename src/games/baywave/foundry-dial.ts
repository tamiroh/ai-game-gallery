import { type Kit, type V, Fx } from "./kit";
import { TAU } from "./map";
import { metal } from "./wind-up";

const { sin, cos, PI } = Math;
const { edge, brass, red, navy, deep, enamel, linen, amber, copper } = metal;
function arc(k: Kit, inner: number, outer: number, c: number, fx = Fx.lacquer) {
  const p = (i: number, r: number): V => [r * sin((i * TAU) / 128), 0.033, r * cos((i * TAU) / 128)];
  for (let i = 0; i < 128; i++) k.quad(p(i, inner), p(i, outer), p(i + 1, outer), p(i + 1, inner), c, fx);
}
export function dial(k: Kit) {
  for (const [a, b, c, f] of [
    [1.576, 1.733, edge, Fx.chrome],
    [1.733, 1.888, red, Fx.lacquer],
    [1.888, 2.121, brass, Fx.chrome],
    [7.939, 8.061, copper, Fx.chrome],
    [8.061, 8.213, edge, Fx.chrome],
    [8.213, 8.413, deep, Fx.lacquer],
    [8.413, 9.717, navy, Fx.lacquer],
    [9.717, 9.834, brass, Fx.chrome],
    [9.834, 10.899, red, Fx.lacquer],
    [10.899, 11.174, brass, Fx.chrome],
    [11.174, 12.667, deep, Fx.lacquer],
    [12.667, 12.772, edge, Fx.chrome],
    [12.772, 12.939, navy, Fx.lacquer],
    [12.939, 13.174, brass, Fx.chrome],
  ])
    arc(k, a, b, c, f);
  k.post(0, 0.019, 0, 1.574, 0.013, deep, Fx.lacquer, 44);
  for (let i = 0; i < 64; i++)
    k.local(0, 0, 0, (i * TAU) / 64, () => {
      const long = i % 4 === 0;
      const r = long ? 11.852 : 11.557;
      k.flat(
        0,
        0.044,
        r,
        long ? 0.117 : 0.074,
        long ? 1.245 : 0.61,
        i % 2 ? brass : linen,
        i % 2 ? Fx.chrome : Fx.lamp,
      );
      k.flat(0, 0.044, 10.326, 0.094, 0.931, copper, Fx.chrome);
      const point = (w: number, z: number): V => [w, 0.043, z];
      for (const d of [-1, 1]) {
        const x = 0.311 * d;
        const a = point(0, 8.598),
          b = point(x, 9.089),
          c = point(0, 9.614);
        k.tri(a, d > 0 ? c : b, d > 0 ? b : c, d > 0 ? amber : enamel, Fx.lacquer);
        if (!long) continue;
        k.tri(
          point(0, d > 0 ? 1.48 : 0.136),
          point(d * 0.217, 0.652),
          point(0, d > 0 ? 0.136 : 1.48),
          d > 0 ? edge : copper,
          Fx.chrome,
        );
        k.tri(
          point(0, d > 0 ? 14.19 : 13.173),
          point(d * 0.319, 13.173),
          point(0, d > 0 ? 13.173 : 14.19),
          d > 0 ? edge : copper,
          Fx.chrome,
        );
      }
      if (i % 2 === 0)
        k.local(0, 0, 0, PI / 64, () => k.post(0, 0.036, 10.34, 0.229, 0.014, i % 4 ? amber : linen, Fx.lamp, 8));
    });
}
export function pointers(k: Kit) {
  for (let i = 0; i < 4; i++)
    k.local(0, 0, 0, (i * PI) / 2, () => {
      k.flat(0, 0.056, 9.418, 0.069, 2.29, i % 2 ? linen : amber, Fx.lamp);
      for (const d of [-1, 1])
        k.tri(
          [0, 0.056, d > 0 ? 11.864 : 10.028],
          [0.323 * d, 0.056, 10.365],
          [0, 0.056, d > 0 ? 10.028 : 11.864],
          i % 2 ? linen : amber,
          Fx.lamp,
        );
    });
}
