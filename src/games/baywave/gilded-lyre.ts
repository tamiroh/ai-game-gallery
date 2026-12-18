import { CatmullRomCurve3, Vector3 } from "three";
import { Fx, type Kit, type V, tone } from "./kit";
import { workshop } from "./walnut-case";
import { raisedLetters } from "./raised-letters";
import { star } from "./postcard";

const { sin, PI } = Math;
const { gold, light, pine, fern, glass, rose, ivory } = workshop;
const wire = 0xffda84;

export function lyre(k: Kit) {
  const arm = [
    [0, 0.246],
    [1.099, 0.432],
    [1.647, 0.988],
    [1.68, 1.586],
    [1.397, 2.442],
    [1.464, 3.167],
    [1.782, 3.576],
    [1.929, 3.824],
    [1.731, 4.043],
    [1.487, 3.947],
    [1.577, 3.772],
  ];
  for (const d of [-1, 1]) {
    const ribs = new CatmullRomCurve3(arm.map(([x, y]) => new Vector3(d * x, y, 0)));
    k.tube(ribs, (t) => 0.083 + 0.111 * (1 - t), gold, Fx.chrome, 54, 12);
    const inner = new CatmullRomCurve3(arm.map(([x, y]) => new Vector3(d * x, y, 0.113)));
    k.tube(inner, () => 0.032, light, Fx.lamp, 48, 7);
    const outer = new CatmullRomCurve3(arm.map(([x, y]) => new Vector3(d * x, y, -0.113)));
    k.tube(outer, () => 0.032, light, Fx.lamp, 48, 7);
    k.oval(1.588 * d, 3.76, 0, 0.219, 0.236, 0.303, glass, Fx.lamp, 11, 8);
    k.oval(d * 1.427, 3.142, 0, 0.443, 0.456, 0.452, light, Fx.chrome, 14, 9);
    for (const z of [-0.23, 0.23]) k.oval(1.427 * d, 3.142, z, 0.252, 0.257, 0.136, rose, Fx.lacquer, 13, 7);
  }
  k.rod([-1.449, 3.151, 0], [1.449, 3.151, 0], 0.101, gold, Fx.chrome, 12);
  for (let i = -5; i <= 5; i++) {
    const x = 0.216 * i;
    k.post(x, 0.621, 0, 0.019, 2.548, i % 2 ? ivory : wire, Fx.lamp, 6);
    k.post(x, 3.166, 0, 0.04, 0.211, light, Fx.chrome, 7);
    k.oval(x, 3.38, 0, 0.109, 0.087, 0.156, light, Fx.chrome, 8, 5, 0, 0.822 * i);
  }
  k.oval(0, 0.476, 0, 2.92, 0.914, 0.681, gold, Fx.chrome, 21, 10);
  for (const d of [-1, 1])
    k.local(0, 0.422, 0.181 * d, d < 0 ? PI : 0, () => {
      k.oval(0, 0, 0, 2.618, 0.741, 0.422, fern, Fx.lacquer, 24, 11);
      for (const x of [-1, -0.74, -0.466, 0.466, 0.74, 1])
        k.box(x, 0.057, 0.202, 0.059, 0.49 - 0.26 * Math.abs(x), 0.059, wire, Fx.lamp);
      k.rod([0, 0.016, 0.179], [0, 0.016, 0.251], 0.328, rose, Fx.lacquer, 20);
      k.ring(0, 0.016, 0.249, 0.32, 0.028, light, Fx.chrome, 24);
      star(k, 0, 0.019, 0.26, 0.24, ivory, Fx.lamp, 5);
    });
}
function feather(k: Kit, d: number, j: number) {
  const length = 4.941 - 0.633 * j,
    base = 1.536 + 0.197 * j;
  const head = 1.379 - 0.274 * j;
  const y0 = 1.53 - 0.292 * j;
  const tip: V = [d * (base + length), y0 + head, 0];
  const point = (p: number, u: number): V => {
    const curve = p * p;
    const x = base + length * p;
    const w = 0.647 * sin(p * PI) ** 0.693;
    return [d * x, y0 + head * curve + w * u - 0.089 * sin(PI * p), 0];
  };
  const c = [glass, fern, rose, pine][j];
  k.sheet(
    21,
    4,
    (u, v) => point(u, v - 0.5),
    (_, v) => tone(c, 0.727 + 0.433 * v),
    Fx.lacquer,
  );
  for (let i = 0; i < 18; i++) {
    for (const a of [-0.5, 0.5])
      k.rod(point(i / 18, a), point((i + 1) / 18, a), 0.036, light, Fx.chrome, 6, 0.036, false);
  }
  for (let i = 1; i <= 7; i++) {
    const [x, y] = point((i + 0.078) / 8, 0.071);
    const w = 0.163 - 0.044 * Math.abs(i - 4) * 0.61;
    k.oval(x, y, 0, w, w, 0.16, i % 2 ? wire : ivory, Fx.lamp, 7, 5);
  }
  k.oval(...tip, 0.169, 0.19, 0.158, wire, Fx.lamp, 8, 5);
}
export function crest(k: Kit) {
  k.box(0, 0, 0, 12.445, 0.346, 0.732, pine, Fx.lacquer);
  k.box(0, 0.144, 0, 11.457, 0.084, 0.826, gold, Fx.chrome);
  for (const d of [-1, 1]) {
    for (const x of [2.716, 3.961, 5.427]) {
      k.post(x * d, 0.138, 0, 0.069, 0.68 + (x - 2) * 0.389, light, Fx.chrome, 7);
    }
    for (let j = 0; j < 4; j++) feather(k, d, j);
  }
  lyre(k);
}
export function windSign(k: Kit) {
  raisedLetters(k, "SECOND WIND", 0, 0, 0.04, 0.704, light, 1.169, Fx.lamp);
  for (const d of [-1, 1]) {
    k.rod([d * 5.384, 0, 0], [d * 5.384, 0, 0.092], 0.451, gold, Fx.chrome, 18);
    k.rod([d * 5.384, 0, 0.089], [d * 5.384, 0, 0.125], 0.381, rose, Fx.lacquer, 18);
    star(k, 5.384 * d, 0, 0.129, 0.313, ivory, Fx.lamp, 6);
    for (let j = -1; j <= 1; j++) {
      const w = 1.371 - 0.49 * Math.abs(j);
      k.box((5.939 + w * 0.5) * d, 0.252 * j, 0.043, w, 0.084, 0.094, j === 0 ? light : glass, Fx.lamp);
    }
  }
}
