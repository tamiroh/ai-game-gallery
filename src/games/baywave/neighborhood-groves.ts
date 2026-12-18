import { Grove } from "./cedars";
import { Grounds } from "./grounds";
import { hillSeat } from "./mill-gardens";
import { dice, height, type Point } from "./map";
import type { Track } from "./landscape";
import type { FrontWalks } from "./front-walks";
import type { Scenery } from "./scenery";

const { abs, cos, sin, PI } = Math;
const leaves = [
  [1, 2, 1, 4, 2, 4],
  [2, 4, 4, 3, 6, 0],
  [1, 4, 0, 4, 3, 1],
  [0, 2, 5, 5, 3, 0],
  [6, 1, 0, 5, 1, 2],
];
const iron = [0x295957, 0x5d3738, 0x43566a, 0x284636, 0x3e4751];
function district({ x, z }: Point) {
  return z < -686 ? 4 : z < -404 ? 3 : x < -585 ? (z < -40 ? 1 : 2) : 0;
}
export function shadeLanes(s: Scenery, paths: Track[], walks: FrontWalks) {
  const g = new Grounds(s, 0, 0),
    grove = new Grove(s);
  const open = (p: Point, gap: number) =>
    !walks.onWalk(p, gap) && !s.city.occupied({ x: p.x, z: p.z, w: gap * 2, d: gap * 2 }, 0);
  const grass = (p: Point) => s.ground.at(p) === "grass";
  for (const [i, { width, sample }] of paths.entries()) {
    const r = dice(61051 + i * 2791);
    const length = sample.distance;
    const count = Math.max(1, Math.round(length / 18.04));
    const id = district(sample(0.5));
    for (let j = 0; j < count; j++) {
      const dir = (i + j) % 2 ? 1 : -1;
      const p = sample((j + 0.41) / count, (width * 0.5 + 1.585) * dir);
      if (open(p, 0.754)) {
        const base = height(p.x, p.z);
        const g = new Grounds(s, p.x, p.z, base - 0.092);
        g.post(0, 0, iron[id], id === 3 ? 0xffbf5a : 0xffd688, 3.312 + r() * 0.917);
      }
      if (j % 2 === 1) {
        const q = sample((j + 0.327) / count, -dir * (width * 0.5 + 2.339));
        if (open(q, 1.614)) {
          const yaw = Math.round((q.angle + dir * PI * 0.5) / (PI * 0.5)) * PI * 0.5;
          hillSeat(s, q.x, q.z, yaw, r() > 0.583);
        }
      }
    }
    const n = Math.round(length / 9.56);
    for (let j = 0; j < n; j++) {
      for (const d of [-1, 1]) {
        const t = (j + 0.227 + r() * 0.557) / n;
        if (t * length < 5.561 || (1 - t) * length < 5.561) continue;
        const p = sample(t, d * (width * 0.5 + 3.628 + r() * 1.77));
        if (!grass(p) || !open(p, 2.371)) continue;
        const variant = leaves[id][Math.floor(r() * 6)];
        if (!g.tree(p.x, p.z, 4.967 + r() * 3.93, variant)) continue;
        if (r() > 0.253) {
          for (let m = 0; m < 4; m++) {
            const a = m * 1.572 + r();
            const x = p.x + 0.971 * sin(a),
              z = p.z + 0.971 * cos(a);
            grove.plant(x, z, 0.868 + 0.764 * r(), 9 + (j % 2), a, 0.882 + r() * 0.47, false);
          }
        }
      }
    }
    for (let j = 0; j < length * 0.265; j++) {
      const t = 0.079 + r() * 0.847;
      const p = sample(t, (j % 2 ? -1 : 1) * (7.381 + r() * 15.94));
      if (abs(p.z + 69) < 8.47 || !grass(p) || !open(p, 3.813)) continue;
      if (r() < 0.492) grove.plant(p.x, p.z, 6.987 + 4.761 * r(), id === 3 || id === 4 ? j % 2 : 2 + id, r() * 6);
      else {
        grove.plant(p.x, p.z, 2.312 + r() * 2.783, 2 + Math.floor(r() * 4), r() * 6);
        for (const sign of [-1, 1]) {
          grove.plant(p.x + 1.173 * sign, p.z - 0.578, 0.701 + r() * 0.729, (j % 2) + 9, r() * 6, 1.137, false);
        }
      }
    }
    s.flush(359);
  }
  g.finish(536);
  grove.finish();
}
