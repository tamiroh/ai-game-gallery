import * as T from "three";
import { Grounds } from "./grounds";
import { Fx, Kit, type V } from "./kit";
import { jellySites } from "./moon-jellies";
import { TAU } from "./map";
import { cream, type Scenery } from "./scenery";

const { cos, sin, PI } = Math;
const steel = 0x174168,
  jade = 0x188286,
  indigo = 0x33224e,
  coral = 0xf05232,
  gold = 0xe69a32,
  lamp = 0xffdd92;
const lanterns = [0x10ceed, 0xff3e74, 0x2bc58a, 0xff8221, 0x8171ff];
function dome(color: number, simple: boolean) {
  const k = new Kit();
  k.sheet(
    simple ? 24 : 48,
    simple ? 7 : 14,
    (s, t) => {
      const a = TAU * s;
      const r = (0.011 + 1.839 * sin(t * 1.872)) * (1 - 0.021 * t * cos(12 * a));
      return [-r * sin(a), -0.321 - 1.614 * (1 - cos(t * 1.871)) + 0.157 * t * t * cos(a * 12), r * cos(a)];
    },
    () => color,
    Fx.moonBell,
  );
  k.rod([0, 0, 0], [0, -0.388, 0], 0.117, indigo, Fx.moonBell, 8, 0.219);
  k.rod([0, -0.224, 0], [0, -0.437, 0], 0.319, gold, Fx.moonBell, 12, 0.587);
  k.oval(0, -1.841, 0, 2.632, 0.748, 2.641, 0xfcd278, Fx.moonBell, 16, 7, 0, 0, 0, 0.747);
  for (let i = 0; i < 12; i++) {
    if (simple && i % 2) continue;
    const a = ((i + 0.5) * TAU) / 12;
    const length = 1.988 + 0.822 * cos(4 * a + 0.77) + 0.424 * sin(5 * a);
    const width = (i % 3 === 0 ? 0.393 : 0.211) * (simple ? 1.28 : 1);
    k.sheet(
      simple ? 1 : 3,
      simple ? 5 : 15,
      (u, t) => {
        const twist = a + (1.079 + (i % 4) * 0.257) * t;
        const r = 1.556 - 0.445 * t + 0.166 * sin(7 * t + a);
        const b = a + 0.079 * sin(a + 6.33 * t);
        const x = width * (u - 0.5) * (1 + 0.196 * sin(17 * t + i));
        return [
          r * sin(b) + x * cos(twist),
          -2.079 - length * t + 0.069 * sin(8.598 * t) * u,
          r * cos(b) + x * sin(twist),
        ];
      },
      (_, v) => (i % 3 === 2 ? lamp : v > 0.979 ? cream : color),
      Fx.moonSilk,
    );
  }
  if (!simple)
    for (let i = 0; i < 5; i++) {
      const a = (i * TAU) / 5;
      k.sheet(
        3,
        14,
        (u, t) => {
          const angle = a + 3 * t;
          const r = 0.413 + 0.237 * sin(5 * t) + 0.096 * cos(27 * t);
          const w = 0.427 * (u - 0.5);
          return [sin(angle) * r + w * cos(angle), -1.892 - t * 3.166, cos(angle) * r - w * sin(angle)];
        },
        (_, t) => (t > 0.771 ? lamp : color),
        Fx.moonSilk,
      );
    }
  return k.build();
}
function arch(g: Grounds, j: number) {
  g.draw((k) => {
    for (const d of [-1, 1]) {
      const x = 5.565 * d;
      k.post(x, 0, 0, 0.471, 0.389, steel, Fx.panel, 10, 0.39);
      k.post(x, 0.38, 0, 0.39, 0.724, jade, Fx.lacquer, 10, 0.311);
      k.post(x, 1.096, 0, 0.313, 0.144, gold, Fx.chrome, 10);
      k.post(x, 1.239, 0, 0.253, 4.179, steel, Fx.lacquer, 10, 0.161);
      k.post(x, 4.392, 0, 0.241, 0.227, coral, Fx.lamp, 9, 0.318);
      k.oval(x, 5.144, 0, 0.689, 1.19, 0.698, d === 1 ? lamp : 0x74eada, Fx.lamp, 9, 7, 0, 0, 0, 0.737);
      for (const y of [4.694, 5.572]) k.post(x, y, 0, 0.407, 0.144, steel, Fx.chrome, 10);
      k.post(x, 5.635, 0, 0.306, 0.601, jade, Fx.panel, 9, 0.177);
      const p = (u: number, dz: number = 0, h = 0): V => [
        x * cos((u * PI) / 2),
        6.178 + 3.069 * sin((u * PI) / 2) + h,
        dz,
      ];
      for (let i = 0; i < 10; i++) {
        const a = i / 10,
          b = (i + 1) / 10;
        k.rod(p(a), p(b), 0.123, steel, Fx.lacquer, 8);
        for (const v of [-1, 1]) {
          k.rod(p(a, 0.222 * v, 0.406), p(b, 0.222 * v, 0.406), 0.066, j % 3 ? jade : coral, Fx.lacquer, 6);
          k.rod(p(a), p(b, v * 0.222, 0.406), 0.038, gold, Fx.chrome, 6);
        }
        k.oval(...p(a), 0.247, 0.237, 0.281, lamp, Fx.lamp, 7, 4);
      }
      const u = (Math.acos(3.476 / 5.565) * 2) / PI;
      k.rod(p(u), [d * 3.476, 7.681, 0], 0.047, gold, Fx.chrome, 6);
      g.solid(x, 0, 0.851, 0.858, 6.267);
    }
    k.rod([0, 9.259, 0], [0, 8.951, 0], 0.106, steel, Fx.panel, 7);
  });
}
export function moonLights(s: Scenery) {
  const rows = lanterns.map(() => [] as T.Matrix4[]);
  for (const [i, site] of jellySites.entries()) {
    const g = new Grounds(s, site.x, site.z);
    arch(g, i);
    for (const d of [-1, 0, 1]) {
      const color = (i * (d ? 2 : 3) + (d < 0 ? 1 : d > 0 ? 3 : 0)) % lanterns.length;
      const scale = d ? 0.569 + 0.108 * (i % 2) : 0.962 + 0.051 * (i % 3);
      const transform = new T.Matrix4().makeRotationY(0.886 * i + 2.44 * d);
      transform.scale(new T.Vector3(scale, scale, scale));
      transform.setPosition(site.x + d * 3.476, d ? 7.681 : 8.966, site.z);
      rows[color].push(transform);
      g.lamp(4.208 * d, 0, 9.317, lanterns[color], d ? 0.411 : 0.649);
    }
    g.finish(492);
  }
  rows.forEach((sites, i) => s.instances(dome(lanterns[i], false), sites, 398, dome(lanterns[i], true), 91));
}
