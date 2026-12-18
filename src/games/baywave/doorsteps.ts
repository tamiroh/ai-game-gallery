import type { Parcel } from "./facades";
import { Fx, type V } from "./kit";
import { height } from "./map";
import type { Scenery } from "./scenery";

const colors = [0xc2ada1, 0xc4ad97, 0xc4b29d, 0xbba89f, 0xb8aca6];
export function doorsteps(s: Scenery, p: Parcel, avenue: boolean) {
  if (p.zone === "villas" || p.zone === "village") return;
  const k = s.kit;
  const steep = p.drop > 0.351;
  for (let face = 0; face < 4; face++) {
    const a = p.angle + (face * Math.PI) / 2,
      sn = Math.sin(a),
      cs = Math.cos(a),
      radius = (face % 2 ? p.width : p.depth) * 0.5,
      span = face % 2 ? p.depth : p.width;
    const x0 = p.x + sn * radius,
      z0 = p.z + cs * radius;
    if (s.ground.at({ x: x0 + sn * 0.93, z: z0 + cs * 0.93 }) !== "grass") continue;
    const wide = face === 0 && avenue;
    const walk = wide ? 2.622 : face % 2 ? 0.741 : 1.491;
    const width = span + (face % 2 ? 0 : 1.481);
    const along = Math.ceil(width / (steep ? 1.181 : 3.733));
    const lift = 0.0132 + [0.009, 0.0008, 0.0051, 0.003][face] + (p.seed % 7) * 0.00037;
    const pt = (u: number, v: number, rise = 0): V => {
      const h = (u - 0.5) * width;
      const x = x0 + h * cs + v * sn,
        z = z0 - h * sn + v * cs;
      return [x, height(x, z) + lift + rise, z];
    };
    const c = colors[(p.seed + face) % colors.length];
    k.sheet(
      along,
      steep && walk > 1.55 ? 2 : 1,
      (u, v) => pt(u, walk - v * (walk + 0.055)),
      () => c,
      face === 0 ? Fx.tile : Fx.concrete,
      1,
    );
    if (face % 2 === 1) continue;
    const edge = wide ? walk - 0.307 : walk - 0.104;
    k.sheet(
      along,
      1,
      (u, v) => pt(u, edge - 0.105 * v, 0.008),
      () => (wide ? 0x866e68 : 0x877b71),
      Fx.stone,
      1,
    );
    if (!wide) continue;
    for (const d of [-1, 1]) {
      const center = 0.5 + d * 0.363;
      k.quad(
        pt(center - 0.339 / width, 0.851, 0.013),
        pt(center + 0.339 / width, 0.851, 0.013),
        pt(center + 0.339 / width, 0.477, 0.013),
        pt(center - 0.339 / width, 0.477, 0.013),
        0x707375,
        Fx.drain,
      );
    }
  }
}
