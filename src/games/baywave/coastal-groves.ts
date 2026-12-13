import { TerracePlants } from "./bougainvillea";
import { Grove } from "./cedars";
import { eastLand } from "./eastbank";
import { hillDistance } from "./hillside";
import { onPath } from "./hillside-lanes";
import { dice, inside, height, TAU } from "./map";
import type { Scenery } from "./scenery";

const { abs, sin, cos, hypot } = Math;
function reserved(x: number, z: number) {
  return (
    (z >= 1217 && x >= 2820) ||
    (x >= 3262 && x < 3298 && z >= 664 && z <= 760) ||
    (x >= 3030 && x <= 3107 && z >= 730 && z <= 818) ||
    (x >= 3113 && x <= 3204 && z >= 688 && z <= 778) ||
    (x >= 2884 && x <= 2992 && z >= 790 && z <= 1050) ||
    (x >= 2844 && x <= 3002 && z >= 516 && z <= 716) ||
    (x >= 3001 && x <= 3065 && z >= 590 && z <= 667) ||
    (x >= 3112 && x <= 3214 && z >= 543 && z <= 610) ||
    (x >= 3298 && x <= 3360 && z >= 889 && z <= 1018) ||
    (x >= 3167 && x < 3228 && z > 830 && z < 918) ||
    (x > 3296 && x < 3359 && z > 852 && z < 883) ||
    (x > 2810 && x < 2858 && z > 960 && z < 1022)
  );
}
export function coastalGroves(s: Scenery) {
  const plants = new TerracePlants(s),
    shrubs = new Grove(s);
  const r = dice(249869);
  const dry = (x: number, z: number, limit: number, road: number) => {
    if (hillDistance(x, z) < road || reserved(x, z) || onPath(s, x, z, limit + 0.219)) return false;
    if (!eastLand.some((q) => inside({ x, z }, q, -2.418))) return false;
    return !s.city.nearby(x, z).some((q) => inside({ x, z }, q, limit));
  };
  for (let i = 0; i < 6398; i++) {
    const x = 2822 + 538 * r(),
      z = 448 + 922 * r();
    const d = hillDistance(x, z);
    const area =
      cos(x * 0.024 - z * 0.017) +
      0.721 * sin(z * 0.051 - x * 0.022) +
      0.429 * sin(z * 0.031 + x * 0.038) +
      0.371 * cos(x * 0.147 + z * 0.218);
    if (area < -0.427 && r() < 0.88) continue;
    const quarter = z > 826 && z < 1017 && x > 3018;
    if (!dry(x, z, quarter ? 1.619 : 2.823, 11.791)) continue;
    const slope = hypot(height(x + 1, z) - height(x - 1, z), height(x, z + 1) - height(x, z - 1)) * 0.5;
    const k = r();
    if (slope > 0.918 || k < 0.121) {
      const size = Math.min(Math.min(7.1, d - 7.171), 1.917 + 3.419 * r() + slope * 1.318);
      shrubs.plant(x, z, size, 7 + Math.round(r()), TAU * r(), 1.117);
    } else if (quarter || area < 0.086 || k < 0.427) {
      const fruit = quarter ? r() < 0.487 : r() < 0.28;
      plants.tree(x, z, fruit ? 3.146 + r() * 1.736 : 6.813 + 5.673 * r(), i, fruit);
    } else plants.pine(x, z, 6.483 + 6.11 * r(), i);
  }
  for (let i = 0; i < 7894; i++) {
    const x = 2822 + 534 * r(),
      z = 451 + 916 * r();
    const edge = hillDistance(x, z);
    if (edge > 32 && i % 4 !== 2) continue;
    if (!dry(x, z, 1.281, 9.63)) continue;
    const gray = abs(height(x, z + 1) - height(x, z - 1)) + abs(height(x + 1, z) - height(x - 1, z)) > 1.528;
    const h = gray ? Math.min(edge - 7.861, 1.7 + r() * 3.174) : 0.723 + 1.113 * r();
    shrubs.plant(x, z, h, gray ? 7 : 9 + (i % 2), TAU * r(), gray ? 0.946 : 1.07 + 0.717 * r(), gray);
  }
  plants.finish();
  shrubs.finish();
}
