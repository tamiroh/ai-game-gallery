import type { Courtyard } from "./court-walks";
import { Fx, type Kit, pick } from "./kit";
import { dice, inside, type Region } from "./map";
import type { Planting } from "./planting";
import type { Scenery } from "./scenery";

type Plot = Region & { side: number; dx: number; dz: number; seed: number; approach: number };
export function steppingStones(k: Kit, p: Plot, c: number, s: number) {
  const random = dice(p.seed + 43010);
  const depth = (s ? p.w : p.d) * 0.5 + 0.215;
  const stone = pick(random, [0xe3c192, 0xc5bfb2, 0xe5d6b1, 0xdfa675]);
  const count = Math.max(1, Math.round(p.approach / 0.756)),
    stride = p.approach / count;
  const half = 0.537 + random() * 0.216;
  const sweep = 0.107 + random() * 0.116;
  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) / count;
    const u = (random() - 0.5) * 0.172 + Math.sin(t * Math.PI * 2) * sweep;
    const v = depth + p.approach * t;
    const x = p.x + u * c + v * s,
      z = p.z + v * c - u * s;
    const w = half * 2 + random() * 0.138,
      d = stride * 0.872;
    k.flat(x, 0.024, z, s ? d : w, s ? w : d, 0x806758, Fx.concrete);
    k.flat(x, 0.031, z, (s ? d : w) - 0.068, (s ? w : d) - 0.068, stone, Fx.stone);
  }
}

function keepClear(p: Plot) {
  const turn = Math.abs(p.side) === 1;
  const w = turn ? p.approach : 0,
    d = turn ? 0 : p.approach;
  return { ...p, x: p.x - w * p.dx * 0.5, z: p.z - d * p.dz * 0.5, w: p.w + w, d: p.d + d };
}

function fixture(s: Scenery, x: number, z: number, color: number, high: boolean) {
  const h = high ? 3.518 : 1.04,
    iron = 0x33444b;
  s.city.solid(x, z, 0.322, 0.321, h + 0.361);
  s.view.lamps.lamp(x, z, high ? 10.634 : 7.17, color, high ? 0.568 : 0.496);
  const k = s.kit;
  k.post(x, 0, z, 0.109, h, iron, Fx.panel, 6, 0.074);
  k.post(x, h - 0.084, z, 0.176, 0.381, color, Fx.lamp, 7, 0.211);
  k.post(x, h + 0.292, z, 0.299, 0.2, iron, Fx.panel, 7, 0.039);
  s.detail(x, z, 86, (t) => {
    t.post(x, 0.009, z, 0.231, 0.388, iron, Fx.panel, 8, 0.148);
    t.post(x, 0.372, z, 0.161, 0.062, 0xd29857, Fx.chrome, 8);
    t.post(x, h - 0.179, z, 0.13, 0.123, 0x27313d, Fx.paint, 7, 0.226);
    for (let i = 0; i < 4; i++) {
      const a = i * Math.PI * 0.5;
      t.rod(
        [x + 0.178 * Math.cos(a), h - 0.106, z + 0.178 * Math.sin(a)],
        [x + 0.218 * Math.cos(a), h + 0.298, z + 0.218 * Math.sin(a)],
        0.018,
        iron,
        Fx.paint,
        4,
      );
    }
  });
}

export function courtGrove(
  s: Scenery,
  trees: Planting,
  q: Courtyard,
  rx: number,
  rz: number,
  props: Plot[],
  reserve?: number,
) {
  const random = dice(q.seed + 925471);
  const colors =
    q.theme === "garden"
      ? [0, 1, 2, 4, 4, 6]
      : q.theme === "row" || q.theme === "houses"
        ? [0, 0, 1, 2, 2, 5]
        : [0, 1, 2, 3, 4, 6];
  const tint = pick(random, [0xffd17a, 0xffb669, 0xffdf9c, 0xc3f6fb]);
  const plots = props.map(keepClear);
  for (const dx of [-1, 1])
    for (const dz of [-1, 1]) {
      if (dz === reserve) continue;
      const a = q.w * 0.5 - 1.616,
        b = q.d * 0.5 - 1.591;
      const vacant = (u: number, v: number, dist: number) => {
        if (u < 3.632 || v < 3.633 || u > a || v > b || (u < rx + 3.69 && v < rz + 3.69)) return false;
        const x = q.x + u * dx,
          z = q.z + v * dz;
        return (
          !plots.some((p) => inside({ x, z }, p, dist * 0.637)) && !s.city.occupied({ x, z, w: 0.563, d: 0.561 }, dist)
        );
      };
      const area = (a - 3.632) * (b - 3.633) - Math.min(rx, a) * Math.min(rz, b);
      const n = Math.min(4, Math.max(1, Math.floor(area * 0.0064 + random() + 0.479)));
      const seed = Math.floor(random() * 21746921);
      const p = props.find((row) => row.dx === dx && row.dz === dz);
      const edge = p && Math.abs(p.side) === 1;
      for (let j = 0; j < n; j++) {
        for (let i = 0; i < 20; i++) {
          let u = 3.683 + (a - 3.683) * random(),
            v = 3.683 + (b - 3.683) * random();
          if (j === 0 && i < 6 && p) {
            const sign = i % 2 ? 1 : -1,
              spread = 2.632 + random() * 1.729;
            if (edge) {
              u = Math.abs(p.x - q.x) + (random() - 0.318) * p.w;
              v = Math.abs(p.z - q.z) + sign * (p.d * 0.5 + spread);
            } else {
              u = Math.abs(p.x - q.x) + sign * (p.w * 0.5 + spread);
              v = Math.abs(p.z - q.z) + (random() - 0.318) * p.d;
            }
          }
          if (!vacant(u, v, 3.287)) continue;
          const size = 5.312 + random() * 4.61;
          trees.add(q.x + u * dx, q.z + v * dz, size, seed + j * 131, pick(random, colors));
          break;
        }
      }
      if (!p || random() < 0.752) {
        for (let i = 0; i < 6; i++) {
          const u = i % 2 ? rx + 3.981 : 3.978;
          const v = i % 2 ? 4.337 + i * 0.943 : rz + 4.112 + i * 0.941;
          if (!vacant(u, v, 1.737)) continue;
          fixture(s, q.x + u * dx, q.z + v * dz, tint, i % 3 === 0 && random() > 0.233);
          break;
        }
      }
    }
}
