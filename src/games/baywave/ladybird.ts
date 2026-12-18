import * as T from "three";
import { Fx, Kit, tone, type V } from "./kit";
import type { Grounds } from "./grounds";
import { poppyPhase } from "./poppy-music";
import { TAU } from "./map";

const { PI, sin, cos } = Math;
const gold = 0xf7a82c,
  honey = 0xffc75a,
  midnight = 0x251c36,
  dark = 0x151029,
  pale = 0xfff4d8,
  steel = 0x375065,
  red = 0xe72825;

function elytron(k: Kit, d: number) {
  const point = (u: number, v: number, extra = 0): V => {
    const b = v * PI,
      a = (u * PI) / 2;
    const taper = 1 - 0.135 * cos(b);
    return [
      d * (0.028 + sin(a) * (1.846 + extra) * sin(b) * taper),
      cos(a) * (1.731 + extra) * sin(b),
      cos(b) * (2.206 + extra) - 1.691,
    ];
  };
  k.sheet(
    16,
    32,
    (u, v) => point(u, v),
    (u, v) => tone(red, 0.914 + 0.211 * sin(PI * v) - 0.047 * cos(PI * u)),
    Fx.lacquer,
  );
  for (let i = 0; i < 32; i++) {
    for (const a of [0, 1]) {
      k.rod(
        point(a, i / 32),
        point(a, (i + 1) / 32),
        a ? 0.043 : 0.027,
        a ? gold : midnight,
        Fx.chrome,
        6,
        undefined,
        false,
      );
    }
  }
  for (const [x, y, w, h] of [
    [0.292, 0.251, 0.164, 0.061],
    [0.773, 0.32, 0.152, 0.073],
    [0.389, 0.478, 0.141, 0.067],
    [0.777, 0.559, 0.148, 0.067],
    [0.213, 0.697, 0.157, 0.077],
    [0.697, 0.764, 0.162, 0.069],
  ]) {
    const spot = (t: number, r: number) => point(x + w * cos(t) * r, y + h * sin(t) * r, 0.028);
    k.sheet(
      18,
      4,
      (u, v) => spot(u * TAU, 0.01 + 0.99 * v),
      () => dark,
      Fx.lacquer,
    );
    for (let n = 0; n < 18; n++) {
      k.rod(spot((n * TAU) / 18, 1), spot(((n + 1) * TAU) / 18, 1), 0.017, midnight, Fx.paint, 6, undefined, false);
    }
  }
}
function flightWing(k: Kit, d: number) {
  const wing = (u: number, v: number): V => {
    const w = 0.069 + 0.796 * Math.pow(Math.max(0, sin(v * PI)), 0.613) * (0.571 + 0.962 * v);
    return [d * (v * 0.684 + u * w), 0.093 * sin(v * PI) - u * u * w * 0.096 + 0.079 * sin(v * 13.638), -4.517 * v];
  };
  k.sheet(
    10,
    16,
    (u, v) => wing(2 * u - 1, v),
    (u, v) => tone(u < 0.5 ? 0x78dabb : 0x74bfcd, 0.734 + 0.377 * v),
    Fx.artGlass,
  );
  for (const side of [-1, 1]) {
    for (let i = 0; i < 16; i++)
      k.rod(wing(side, i / 16), wing(side, (i + 1) / 16), 0.032, gold, Fx.chrome, 6, 0.032, false);
    for (let j = 1; j < 6; j++) k.rod(wing(0, j / 7 - 0.093), wing(side, (j + 0.411) / 7), 0.021, gold, Fx.chrome, 6);
  }
  for (let i = 0; i < 16; i++) {
    k.rod(wing(0, i / 16), wing(0, (i + 1) / 16), 0.044, gold, Fx.chrome, 7, 0.043, false);
    if (i % 3 === 2) k.oval(...wing(0, i / 16), 0.151, 0.114, 0.146, honey, Fx.lamp, 8, 6);
  }
}
function insect(k: Kit) {
  k.oval(0, 0.747, -0.243, 3.559, 1.148, 4.167, midnight, Fx.lacquer, 25, 12);
  k.oval(0, 0.829, -0.361, 3.705, 0.329, 4.199, steel, Fx.panel, 25, 9);
  k.oval(0, 1.215, 1.153, 2.843, 1.691, 1.776, dark, Fx.lacquer, 18, 11);
  k.oval(0, 1.03, 1.816, 2.137, 1.531, 1.604, midnight, Fx.lacquer, 18, 12);
  for (const d of [-1, 1]) {
    k.oval(0.874 * d, 1.531, 1.538, 0.934, 0.738, 0.637, pale, Fx.porcelain, 13, 8, 0.319, d * 0.21, 0.076 * d);
    k.local(d * 0.491, 1.139, 2.489, d * 0.197, () => {
      k.oval(0, 0, 0, 0.528, 0.599, 0.334, pale, Fx.porcelain, 13, 9);
      k.oval(-d * 0.042, -0.035, 0.134, 0.333, 0.436, 0.204, dark, Fx.lacquer, 12, 8);
      k.oval(0.011, 0.073, 0.221, 0.126, 0.151, 0.043, pale, Fx.lamp, 10, 6);
      k.oval(-0.117, -0.113, 0.221, 0.053, 0.064, 0.035, 0x7fdbef, Fx.lamp, 7, 5);
    });
    k.oval(d * 0.738, 0.831, 2.321, 0.284, 0.16, 0.148, 0xff7551, Fx.lamp, 10, 5, 0.107, d * 0.53);
    k.rod([0, 0.812, 2.572], [d * 0.169, 0.831, 2.553], 0.024, gold, Fx.chrome, 8);
    k.rod([d * 0.169, 0.831, 2.553], [d * 0.231, 0.899, 2.554], 0.024, gold, Fx.chrome, 8, 0.012);
    for (let i = 0; i < 3; i++) {
      const z = 1.126 - i * 1.371;
      const p: V = [d * (1.801 - i * 0.021), 0.704, z + 0.117 - 0.151 * i];
      const q: V = [d * (2.252 - i * 0.161), 0.102, z + 0.319 - 0.214 * i];
      k.rod([d * 0.816, 0.558, z * 0.74], p, 0.111, steel, Fx.chrome, 10, 0.087);
      k.oval(...p, 0.311, 0.297, 0.312, gold, Fx.chrome, 10, 7);
      k.rod(p, q, 0.084, steel, Fx.chrome, 8, 0.066);
      k.oval(...q, 0.446, 0.179, 0.336, midnight, Fx.lacquer, 10, 7, 0, d * (1 - i) * 0.527);
    }
    for (let i = 0; i < 4; i++)
      k.oval(
        d * (1.295 + 0.311 * sin((PI * i) / 3)),
        0.707,
        0.631 - i * 0.669,
        0.186,
        0.176,
        0.172,
        honey,
        Fx.lamp,
        9,
        6,
      );
    k.oval(d * 1.151, 0.863, 0.965, 0.566, 0.513, 0.471, gold, Fx.chrome, 10, 7);
  }
}
function antenna(k: Kit, d: number) {
  const pt = (v: number): V => [d * v * 0.792, 1.438 * v - 0.427 * v * v, 0.797 * v * v];
  for (let i = 0; i < 9; i++) k.rod(pt(i / 9), pt((i + 1) / 9), 0.049, midnight, Fx.chrome, 7, 0.049, false);
  k.oval(...pt(1), 0.318, 0.324, 0.321, honey, Fx.lamp, 12, 8);
  k.oval(...pt(0.906), 0.171, 0.177, 0.169, gold, Fx.chrome, 9, 5);
}
export function ladybird(g: Grounds) {
  const root = new T.Group(),
    body = new T.Group();
  root.position.set(g.x, g.base + 4.527, g.z);
  g.s.view.scene.add(root);
  root.add(body);
  root.rotation.x = 0.334;
  body.rotation.y = -0.215;
  const k = new Kit();
  insect(k);
  g.s.view.mesh(k, body);
  const pivot = (x: number, y: number, z: number, build: () => void) => {
    const joint = new T.Group();
    joint.position.set(x, y, z);
    body.add(joint);
    build();
    g.s.view.mesh(k, joint);
    return joint;
  };
  const parts = [-1, 1].map((d) => ({
    d,
    rod: pivot(0.585 * d, 1.631, 1.994, () => antenna(k, d)),
    wing: pivot(0.195 * d, 1.012, 1.077, () => flightWing(k, d)),
    shell: pivot(0, 1.018, 1.113, () => elytron(k, d)),
  }));
  g.s.airspace.reserve(g.x, g.z, g.base + 10.118);
  return (t: number) => {
    root.visible = root.position.distanceToSquared(g.s.view.camera.position) < 289 ** 2;
    if (!root.visible) return;
    const { reveal, extend, beat, angle } = poppyPhase(t);
    for (const { d, rod, wing, shell } of parts) {
      rod.rotation.z = d * (0.129 * sin(t * 1.931 + d) + 0.194 * reveal);
      rod.rotation.x = 0.193 * sin(t * 2.117 + d);
      shell.rotation.set(0.432 * reveal, -d * reveal * 0.747, 0.176 * d * reveal, "YXZ");
      wing.rotation.set(
        0.056 + extend * 0.067 + beat * 0.223 * angle,
        -d * (extend * 1.311 + 0.018),
        d * 0.127 * extend,
        "YXZ",
      );
      wing.scale.set(0.673 + 0.327 * extend, 1, 0.621 + 0.379 * extend);
      wing.visible = reveal > 0.001;
    }
  };
}
