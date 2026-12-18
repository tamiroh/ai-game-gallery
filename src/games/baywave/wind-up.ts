import * as T from "three";
import { Fx, type Kit, type V } from "./kit";
import { TAU } from "./map";
import { star } from "./postcard";

export const metal = {
  edge: 0xffcf5e,
  brass: 0xc88738,
  copper: 0xbc602c,
  navy: 0x282443,
  linen: 0xffeeb2,
  amber: 0xffab30,
  patina: 0x145874,
  enamel: 0x1cb8b4,
  deep: 0x18495c,
  sky: 0x68f1ec,
  red: 0xc72945,
  cherry: 0xf04136,
  cord: 0x6b2737,
};
const { edge, brass, navy, linen, copper, amber, red } = metal;
const { cos, sin } = Math;
export function pipe(k: Kit, p: V[], w: number, to: number, c: number, fx = Fx.chrome, steps = 16, n = 9) {
  k.tube(
    new T.CatmullRomCurve3(p.map(([x, y, z]) => new T.Vector3(x, y, z))),
    (a) => w + (to - w) * a,
    c,
    fx,
    steps,
    n,
  );
}
export function boss(k: Kit, r: number, tint = red) {
  k.rod([0, 0, -0.31 * r], [0, 0, 0.056 * r], r, copper, Fx.chrome, 20);
  k.rod([0, 0, 0.044 * r], [0, 0, 0.102 * r], 0.916 * r, edge, Fx.chrome, 20);
  k.rod([0, 0, 0.081 * r], [0, 0, 0.127 * r], 0.828 * r, tint, Fx.lacquer, 22);
  star(k, 0, 0, 0.137 * r, 0.763 * r, linen, Fx.lamp, 6);
  k.oval(0, 0, 0.228 * r, 0.327 * r, 0.327 * r, 0.172 * r, amber, Fx.chrome, 10, 6);
}
export function rivets(k: Kit, y: number, r: number, n: number, size: number, c = brass) {
  for (let i = 0; i < n; i++) {
    const a = (i * TAU) / n;
    k.rod(
      [sin(a) * (r - 0.8 * size), y, cos(a) * (r - 0.8 * size)],
      [sin(a) * (r + 0.439 * size), y, cos(a) * (r + 0.439 * size)],
      size,
      c,
      Fx.chrome,
      6,
    );
  }
}
export function tassel(k: Kit, x: number, y: number, z: number, h: number, tint = red) {
  k.post(x, y - 0.547 * h, z, 0.044 * h, 0.561 * h, edge, Fx.chrome, 6);
  k.oval(x, y - 0.388 * h, z, 0.256 * h, 0.256 * h, 0.256 * h, amber, Fx.chrome, 8, 5);
  k.post(x, y - h, z, 0.231 * h, 0.488 * h, tint, Fx.silk, 10, 0.089 * h);
  k.post(x, y - 0.647 * h, z, 0.156 * h, 0.072 * h, edge, Fx.chrome, 10, 0.147 * h);
}
export function gear(k: Kit, r: number, n: number, c: number) {
  const bar = r * 0.084;
  const thick = Math.min(0.61, bar * 1.614);
  const spoke = (i: number, d: number, z: number): V => [Math.cos((i * TAU) / n) * d, Math.sin((i * TAU) / n) * d, z];
  for (let i = 0; i < n; i++) {
    const a = (i * TAU) / n;
    const tooth = r + bar * 0.355;
    k.box(tooth * Math.cos(a), tooth * Math.sin(a), 0, bar * 1.433, (2.93 * r) / n, thick, c, Fx.chrome, 0, 0, a);
    for (const d of [0, 0.16]) {
      const rad = r * (0.926 - d * 0.863);
      k.rod(
        spoke(i, rad, 0),
        spoke(i + 1, rad, 0),
        r * (d ? 0.043 : 0.119),
        d ? edge : c,
        Fx.chrome,
        8,
        r * (d ? 0.043 : 0.119),
        false,
      );
    }
    if (i % 4 === 0) {
      k.box(
        r * 0.532 * Math.cos(a),
        r * 0.532 * Math.sin(a),
        0,
        r * 0.791,
        bar * 1.73,
        thick * 0.823,
        c,
        Fx.chrome,
        0,
        0,
        a,
      );
      k.rod(spoke(i, r * 0.932, 0), spoke(i, r * 0.932, bar * 1.741), bar * 0.417, linen, Fx.lamp, 7);
    }
  }
  k.rod([0, 0, -thick], [0, 0, thick], r * 0.223, brass, Fx.chrome, 20);
  k.rod([0, 0, thick * 0.911], [0, 0, thick * 1.31], r * 0.161, navy, Fx.chrome, 8);
}
