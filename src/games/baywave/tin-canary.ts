import * as T from "three";
import { type Kit, Fx, tone } from "./kit";
import { star } from "./postcard";
import type { Scenery } from "./scenery";
import { metal, boss } from "./wind-up";

const { edge, brass, red, deep, linen, navy, amber, copper, cherry } = metal;
const { sin, cos } = Math;
export const plumage = [0xf7a11b, 0x10b9ba, 0xe44e48];
const shades = [0xea4833, 0x166dab, 0x913672];
export function chick(k: Kit, i: number) {
  const c = plumage[i];
  for (const d of [-1, 1]) {
    k.post(d * 0.261, 0, 0.079, 0.087, 0.573, brass, Fx.chrome, 8);
    for (let j = -1; j <= 1; j++)
      k.oval(d * 0.261 + j * 0.123, 0.075, 0.191, 0.151, 0.16, 0.504, amber, Fx.chrome, 10, 6, 0, j * 0.328);
  }
  for (const j of [-1, 0, 1])
    k.oval(0.198 * j, 1.027, -0.856, 0.392, 1.422, 0.213, shades[i], Fx.lacquer, 11, 7, -1.006, 0.157 * j, -0.35 * j);
  k.oval(0, 0.943, -0.077, 1.657, 1.556, 1.566, c, Fx.lacquer, 24, 14);
  k.oval(0, 0.83, 0.304, 1.434, 1.179, 1.049, linen, Fx.porcelain, 18, 13);
  k.post(0, 1.23, 0.082, 0.8, 0.178, red, Fx.lacquer, 20, 0.851);
  k.post(0, 1.26, 0.082, 0.819, 0.047, edge, Fx.chrome, 20, 0.846);
  k.oval(0, 1.936, 0.126, 1.966, 1.763, 1.713, c, Fx.lacquer, 24, 15);
  k.local(0, 1.173, 0.863, 0, () => boss(k, 0.207, deep));
  for (const d of [-1, 1]) {
    k.local(0.463 * d, 1.971, 0.844, d * 0.423, () => {
      k.oval(0, 0, 0, 0.591, 0.623, 0.291, linen, Fx.porcelain, 16, 9);
      k.oval(0, 0.012, 0.043, 0.499, 0.526, 0.337, navy, Fx.lacquer, 16, 9);
      k.oval(-0.063, 0.082, 0.207, 0.129, 0.117, 0.058, 0xffffff, Fx.lamp, 8, 5);
      k.oval(d * 0.172, -0.272, -0.018, 0.299, 0.153, 0.169, cherry, Fx.lacquer, 11, 6);
    });
    k.rod([0.756 * d, 2.049, 0.041], [0.999 * d, 2.049, 0.041], 0.236, brass, Fx.chrome, 12);
    k.rod([0.998 * d, 2.049, 0.041], [1.042 * d, 2.049, 0.041], 0.166, navy, Fx.lacquer, 8);
    k.oval(0.233 * d, 1.117, 0.7, 0.613, 0.303, 0.192, shades[i], Fx.satin, 11, 6, 0, 0, 0.172 * d);
  }
  k.oval(0, 1.838, 1.094, 0.597, 0.237, 0.641, amber, Fx.chrome, 14, 8, 0.021);
  k.oval(0, 1.757, 1.039, 0.453, 0.071, 0.433, navy, Fx.lacquer, 12, 7);
  for (const j of [0, 1, 2])
    k.oval(
      (j - 1) * 0.252,
      2.806 - 0.112 * Math.abs(j - 1),
      0.092,
      0.316,
      0.733,
      0.322,
      shades[i],
      Fx.lacquer,
      12,
      9,
      -0.437,
      0,
      -0.638 * (j - 1),
    );
}
export function feathers(k: Kit, i: number, d: number) {
  const c = plumage[i],
    t = shades[i];
  for (let j = 0; j < 4; j++) {
    const a = j * 0.273 + 0.188;
    const x = d * 0.593 * sin(a),
      z = -0.223 + 0.19 * j;
    k.oval(
      x,
      -0.419 * cos(a),
      z,
      0.256,
      1.083 + (j === 2 ? 0.193 : 0),
      0.305,
      tone(t, 0.806 + j * 0.107),
      Fx.lacquer,
      10,
      7,
      0,
      0,
      d * a,
    );
  }
  k.oval(0.235 * d, -0.083, 0.11, 0.651, 1.002, 0.797, c, Fx.chrome, 14, 9, 0, 0, 0.643 * d);
  k.rod([0, 0, 0.076], [0, 0, 0.444], 0.252, brass, Fx.chrome, 12);
  star(k, 0, 0, 0.454, 0.217, edge, Fx.lamp, 5);
}
export function canary(s: Scenery, k: Kit, parent: T.Group, i: number) {
  const bird = new T.Group();
  parent.add(bird);
  chick(k, i);
  s.view.mesh(k, bird);
  k.oval(0, -0.034, 0.164, 0.532, 0.164, 0.609, copper, Fx.chrome, 14, 7);
  const beak = s.view.mesh(k, bird);
  beak.position.set(0, 1.731, 0.942);
  const wings = [-1, 1].map((d) => {
    feathers(k, i, d);
    const wing = s.view.mesh(k, bird);
    wing.position.set(0.793 * d, 1.077, 0.11);
    return { wing, d };
  });
  return (phase: number, y: number) => {
    const breath = Math.exp(-12 * (1 - cos(phase - 0.189)));
    bird.position.y = y;
    bird.rotation.y = 0.357 * sin(phase + 2.09 * i) + (1 - i) * 0.174;
    bird.rotation.x = -0.092 * breath;
    beak.rotation.x = 0.083 + breath * 0.662;
    for (const { wing, d } of wings) wing.rotation.z = d * (0.445 + 0.458 * cos(phase) + 0.643 * breath);
  };
}
