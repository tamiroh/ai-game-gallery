import { Grounds } from "./grounds";
import { lifesaver } from "./beacon-quay";
import { telescope } from "./plane-spotting";
import { Fx, type Kit } from "./kit";
import { dice } from "./map";
import type { Scenery } from "./scenery";

const { sin, cos, PI } = Math;
const shell = 0xffeba9,
  iron = 0x13324a,
  teal = 0x16898d,
  brass = 0xe5a349;
function light(k: Kit, d: number) {
  k.post(0, 0.01, 0, 0.321, 0.284, iron, Fx.panel, 10, 0.29);
  k.post(0, 0.289, 0, 0.272, 0.437, teal, Fx.panel, 9, 0.189);
  k.post(0, 0.691, 0, 0.178, 3.694, iron, Fx.paint, 9, 0.082);
  k.post(0, 4.114, 0, 0.194, 0.537, teal, Fx.chrome, 10, 0.317);
  k.post(0, 4.694, 0, 0.294, 0.593, shell, Fx.lamp, 10, 0.372);
  k.post(0, 5.234, 0, 0.491, 0.237, teal, Fx.chrome, 10, 0.241);
  k.oval(0, 5.491, 0, 0.218, 0.399, 0.218, brass, Fx.bronze, 9, 6);
  for (const h of [0.31, 0.721, 3.738, 4.081, 4.631])
    k.post(0, h, 0, h > 4.3 ? 0.379 : h < 0.5 ? 0.309 : 0.198, 0.09, brass, Fx.chrome, 10);
  for (let j = 0; j < 6; j++) {
    const a = (PI * j) / 3;
    k.rod([0.287 * sin(a), 4.661, 0.287 * cos(a)], [0.378 * sin(a), 5.246, 0.378 * cos(a)], 0.028, iron, Fx.panel, 5);
  }
  const w = 1.188 * d;
  k.rod([0, 3.906, 0], [w, 3.906, 0], 0.043, teal, Fx.panel, 6);
  k.rod([0, 4.28, 0], [w * 0.683, 3.906, 0], 0.024, brass, Fx.chrome, 6);
  k.oval(w, 3.906, 0, 0.166, 0.183, 0.166, brass, Fx.chrome, 7, 5);
  k.sheet(
    5,
    12,
    (u, v) => [w * (0.208 + 0.729 * v), 3.907 - 1.667 * u, u * u * 0.129 * sin(v * 3.73 - 0.431)],
    (u, v) => {
      const wave = u + sin(v * 5.234 + u * 1.517) * 0.043;
      if (wave > 0.878 || (wave > 0.654 && wave < 0.722) || wave < 0.059) return shell;
      if (wave > 0.713) return teal;
      if ((u - 0.384) ** 2 * 2.917 + (v - 0.5) ** 2 < 0.108) return brass;
      return d === 1 ? 0x2761a4 : 0xc14133;
    },
    Fx.streamer,
  );
}
export function quayWalk(s: Scenery, x: number, z: number, span: number, yaw: number, seed: number) {
  const g = new Grounds(s, x, z);
  const r = dice(seed);
  const count = Math.round(span / 23.31);
  const step = span / count;
  const side = Math.abs(sin(yaw)) > 0.5;
  const site = (a: number, b: number) => ({ u: a * cos(yaw) + b * sin(yaw), v: b * cos(yaw) - a * sin(yaw) });
  g.draw((k) =>
    k.local(0, 0, 0, yaw, () => {
      k.flat(0, 0.022, 1.555, span, 2.766, 0xb1754c, Fx.deck);
      k.flat(0, 0.036, 2.808, span, 0.147, teal, Fx.panel);
      for (let i = 0; i < count; i++) {
        const u = (i + 0.5) * step - span * 0.5;
        for (let j = -2; j <= 2; j++) {
          const a = u + step * 0.2 * j;
          k.flat(a, 0.038, 1.531, 0.071, 2.627, iron, Fx.chrome);
          for (const v of [0.407, 2.584]) k.post(a, 0.042, v, 0.079, 0.018, brass, Fx.bronze, 6);
        }
        k.local(u - 4.956, 0, 1.472, 0, () => light(k, (i + seed) % 2 ? 1 : -1));
      }
    }),
  );
  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) * step - span * 0.5;
    const lamp = site(t - 4.956, 1.472);
    g.solid(lamp.u, lamp.v, 0.555, 0.555, 5.667);
    const p = site(t - 5.31, 3.753);
    g.lamp(p.u, p.v, 13.164, 0xffd492, 0.588);
    const id = (i + seed) % 6;
    if (id === 0 || id === 4) {
      const { u, v } = site(t + 2.551, 1.302);
      g.detail(u, v, 97, (k) => telescope(k, id === 0 ? 1 : -1), yaw + PI + (r() - 0.5) * 0.839);
      g.solid(u, v, 0.682, 0.734, 1.992);
    } else if (id === 3 || id === 1) {
      const { u, v } = site(t + 1.478, 1.908);
      g.seat(u, v, yaw + PI);
      if (r() < 0.631) g.sitter(u, v, yaw + PI);
    } else {
      const { u, v } = site(t + 1.479, 1.627);
      g.planter(u, v, side ? 1.113 : 4.115, side ? 4.115 : 1.113, teal, id === 2);
    }
    if (i % 2 === 0) {
      const { u, v } = site(t - 2.37, 0.314);
      g.detail(u, v, 99, (k) => lifesaver(k, 0, 1.063, 0, 0), yaw);
      g.solid(u, v, side ? 0.274 : 0.98, side ? 0.98 : 0.274, 1.528);
    }
    if (r() > 0.316) {
      const { u, v } = site(t + step * 0.341, 0.687 + r() * 0.524);
      g.guest(u, v, yaw + (r() - 0.5) * 0.701, 0.024);
      if (id === 0 || id === 2) {
        const q = site(t + step * 0.341 - 0.831, 1.206);
        g.guest(q.u, q.v, yaw - 0.42, 0.024);
      }
    }
  }
  g.finish(327);
}
