import { Grounds } from "./grounds";
import { Fx, type Kit, type V } from "./kit";
import { dive } from "./penguin-motion";
import { walkway } from "./landscape";
import { dice, rookery, TAU } from "./map";
import type { Scenery } from "./scenery";
import { raisedLetters } from "./raised-letters";

const { cos, sin, PI } = Math;
const snow = 0xf1fffa,
  ice = 0xbce8ec,
  lagoon = 0x218399,
  dark = 0x164366,
  sun = 0xffb332,
  peach = 0xe86142;
const { x, z, spacing, ledge } = rookery;
function shelf(k: Kit, u: number, v: number, r: number, h: number, seed: number) {
  const rand = dice(seed),
    n = 10;
  const offset = rand() * TAU;
  const corners = Array.from({ length: n }, (_, i) => {
    const a = (TAU * i) / n + offset;
    const radius = r * (0.887 + 0.178 * rand());
    return [radius * sin(a), radius * cos(a), rand() * 0.173];
  });
  const p = (i: number, t: number, y: number): V => {
    const [dx, dz, a] = corners[i % n];
    return [u + dx * t, y - 0.168 * a, v + dz * t];
  };
  for (let i = 0; i < n; i++) {
    const j = i + 1,
      face = i % 2 ? 0x7798ba : 0x597ea4;
    k.quad(p(i, 1, 0.169), p(j, 1, 0.169), p(j, 0.911, h * 0.762), p(i, 0.911, h * 0.762), face, Fx.frost);
    k.quad(
      p(i, 0.911, h * 0.762),
      p(j, 0.911, h * 0.762),
      p(j, 0.759, h - 0.153),
      p(i, 0.759, h - 0.153),
      ice,
      Fx.frost,
    );
    k.quad(p(i, 0.759, h - 0.153), p(j, 0.759, h - 0.153), p(j, 0.674, h), p(i, 0.674, h), snow, Fx.porcelain);
    k.tri(p(i, 0.674, h), p(j, 0.674, h), [u, h, v], snow, Fx.frost);
  }
}
function floe(k: Kit, d: number) {
  k.box(0, 0.008, 0, 29.291, 0.047, 11.676, lagoon, Fx.limestone);
  k.flat(0, 0.044, 0, 29.117, 11.393, 0x1a9cba, Fx.pond);
  k.box(-9.422, ledge / 2, 0, 10.082, ledge, 11.313, 0x76afcd, Fx.cutStone);
  k.box(-9.499, ledge - 0.068, 0, 10.488, 0.135, 11.293, ice, Fx.frost);
  k.flat(-9.514, ledge + 0.008, 0, 10.374, 11.127, 0xd1e3ec, Fx.frost);
  shelf(k, -12.197, 0.495, 2.071, 2.618, 419);
  shelf(k, -10.12, -0.316, 1.336, 1.957, 819);
  shelf(k, -11.071, -1.473, 0.998, 1.238, 55);
  shelf(k, -13.733, -2.682, 0.795, 1.317, 421);
  shelf(k, -13.781, 3.334, 0.756, 0.889, 13);
  shelf(k, -8.857, 0.713, 0.859, 1.193, 884);
  const rand = dice(1901 + d * 427);
  for (let i = 0; i < 17; i++) {
    const t = i / 16;
    if ((t > 0.176 && t < 0.393) || (t > 0.615 && t < 0.814)) continue;
    const r = 0.411 + rand() * 0.397;
    const v = (t - 0.5) * 10.51;
    k.oval(
      -4.366,
      0.235,
      v,
      r,
      0.552 + rand() * 0.284,
      r + 0.231,
      i % 3 ? 0x668ab3 : 0x325071,
      Fx.frost,
      7,
      5,
      0,
      rand(),
      0.1,
      0.735,
    );
    if (!(i % 2)) k.oval(-4.359, 0.524, v, r + 0.067, 0.113, r + 0.147, ice, Fx.paint, 7, 4);
  }
  for (const o of [-1, 1]) {
    const u = 14.588 * o;
    k.box(u, 0.227, 0, 0.443, 0.511, 11.871, dark, Fx.azulejo);
    k.box(u, 0.486, 0, 0.485, 0.071, 11.867, sun, Fx.bronze);
    k.box(u, 0.543, 0, 0.526, 0.068, 11.89, ice, Fx.lamp);
    k.box(u, 0.638, 0, 0.55, 0.136, 11.972, snow, Fx.limestone);
    const v = 5.756 * o;
    k.box(0, 0.247, v, 28.901, 0.511, 0.411, lagoon, Fx.azulejo);
    k.box(0, 0.49, v, 28.816, 0.083, 0.462, sun, Fx.bronze);
    k.box(0, 0.557, v, 28.85, 0.057, 0.486, ice, Fx.lamp);
    k.box(0, 0.642, v, 28.796, 0.123, 0.544, snow, Fx.limestone);
    for (let j = -6; j <= 6; j++) {
      k.box(2.219 * j, 0.114, v + o * 0.198, 0.231, 0.176, 0.097, dark);
      k.box(2.219 * j, 0.227, v + o * 0.203, 0.224, 0.081, 0.109, d === 1 ? sun : peach, Fx.lamp);
    }
  }
}
function steps(k: Kit) {
  const print = (x: number, z: number, yaw: number, size: number) => {
    const c = 0x95b7ce;
    k.local(x, ledge + 0.012, z, yaw, () => {
      k.oval(0, 0, 0, 0.153 * size, 0.009, 0.191 * size, c, Fx.frost, 7, 4);
      for (let i = -1; i <= 1; i++) {
        k.oval(
          0.055 * i * size,
          0.002,
          (0.069 - 0.014 * Math.abs(i)) * size,
          0.042 * size,
          0.012,
          0.155 * size,
          c,
          Fx.frost,
          6,
          4,
          0,
          0.432 * i,
        );
      }
    });
  };
  for (let i = 0; i < 20; i++) {
    const q = dive((12.638 + i * 0.304) % rookery.period);
    const d = i % 2 === 1 ? 1 : -1;
    print(q.x + 0.128 * d * cos(q.yaw), q.z - 0.128 * d * sin(q.yaw), q.yaw + 0.172 * d, 1);
  }
  for (const d of [-1, 1])
    for (let i = 0; i < 7; i++) {
      const x = -9.973 + d * (0.083 + 0.121 * i),
        z = d * (2.691 + 0.142 * i) + 0.059 * (i % 2);
      print(x, z, d < 0 ? -0.76 : 2.347, 0.66);
    }
  for (const d of [-1, 1])
    for (let i = 0; i < 10; i++) {
      const x = -13.668 + 0.971 * i,
        z = d * (5.329 + 0.123 * sin(i * 3.032));
      k.oval(x, 0.592, z, 1.216, 0.221 + 0.103 * cos(i * 8.63), 0.561, ice, Fx.frost, 9, 5, 0, 0.083);
    }
}
function rail(k: Kit) {
  for (let i = 0; i < 4; i++) {
    const horizontal = i % 2 === 0;
    const length = horizontal ? 29.172 : 11.512;
    const count = horizontal ? 12 : 5;
    k.local(0, 0, 0, i * PI * 0.5, () => {
      const z = horizontal ? 5.756 : 14.588;
      for (let j = 0; j <= count; j++) {
        const x = length * (j / count - 0.5);
        k.post(x, 0.687, z, 0.075, 0.308, dark, Fx.chrome, 7);
        k.post(x, 0.705, z, 0.089, 0.077, sun, Fx.bronze, 7);
        k.post(x, 0.944, z, 0.086, 0.094, sun, Fx.bronze, 7);
      }
      k.rod([-length * 0.503, 1.044, z], [length * 0.503, 1.044, z], 0.056, dark, Fx.chrome, 8);
    });
  }
}
function arch(k: Kit) {
  for (const side of [-1, 1]) {
    const u = side * 2.772;
    k.box(u, 2.108, 0, 0.209, 4.216, 0.268, dark, Fx.panel);
    k.box(u, 0.351, 0, 0.556, 0.716, 0.631, lagoon, Fx.azulejo);
    k.box(u, 0.716, 0, 0.497, 0.092, 0.551, sun, Fx.chrome);
    k.box(u, 3.907, 0, 0.361, 0.428, 0.49, lagoon, Fx.panel);
    k.rod([u, 2.643, 0], [u * 0.737, 3.742, 0], 0.087, sun, Fx.bronze, 8);
    k.oval(u, 4.298, 0, 0.434, 0.667, 0.434, snow, Fx.lamp, 9, 6);
  }
  k.box(0, 4.133, 0, 5.411, 0.927, 0.262, dark, Fx.panel);
  for (const d of [-1, 1]) {
    k.box(0, 4.133 + d * 0.481, 0, 5.561, 0.086, 0.336, lagoon);
    k.local(0, 4.102, d * 0.162, d > 0 ? 0 : PI, () => {
      raisedLetters(k, "PENGUIN POINT", 0, 0.033, 0, 0.417, snow, 0.934, Fx.lamp);
      for (let i = -4; i <= 4; i++) k.box(0.561 * i, -0.333, 0, 0.153, 0.049, 0.049, sun, Fx.lamp);
    });
  }
}
export function penguinPool(s: Scenery) {
  const g = new Grounds(s, x, z);
  g.draw((k) => {
    k.flat(0, 0.013, 0, 38.874, 41.224, 0x96a097, Fx.tile);
    for (const d of [-1, 1]) {
      k.local(0, 0, -spacing * d, d === 1 ? 0 : PI, () => floe(k, d));
      k.local(17.042 * d, 0, 0, (d * PI) / 2, () => arch(k));
      g.solid(0, -spacing * d, 29.691, 12.01, 1.114);
      for (const o of [-1, 1]) g.solid(17.042 * d, o * 2.772, 0.634, 0.556, 4.591);
    }
  });
  walkway(
    s,
    [
      [231.256, z],
      [248, z],
      [267, z],
      [276.105, z],
    ],
    5.019,
    Fx.deck,
    0xa9674e,
    0.076,
  );
  for (const d of [-1, 1]) {
    g.lamp(16.881 * d, 0, 10.922, 0x95ffff, 0.699);
    g.detail(0, -spacing * d, 96, rail);
    g.detail(0, -spacing * d, 55, steps, d === 1 ? 0 : PI);
    for (const u of [-10.82, 0, 10.82])
      g.lamp(u, -spacing * d, u ? 11.792 : 12.512, u === 0 ? 0x4bdedd : 0xace2ff, 0.731);
    for (const v of [-1, 1]) {
      g.post(15.534 * d, 14.765 * v, dark, sun, 4.443);
      g.planter(17.266 * d, 9.717 * v, 1.669, 7.116, 0x437388, true);
      g.seat(12.428 * d, 19.487 * v, v > 0 ? PI : 0);
      if (d === v) g.sitter(12.428 * d, 19.487 * v, v > 0 ? PI : 0);
      g.planter(6.468 * d, 19.528 * v, 4.164, 1.483, lagoon, true);
      g.guest(10.416 * d, 15.716 * v, v > 0 ? 0.13 : 3.02);
    }
  }
  g.finish(339);
}
