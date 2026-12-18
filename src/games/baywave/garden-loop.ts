import { bench } from "./scenery";
import { Fx, type Kit, type V } from "./kit";
import { promenadeRadius, type Park } from "./garden-plan";
import { Grounds } from "./grounds";
import type { Courtyard } from "./court-walks";
import { dice, dist, TAU, type Point } from "./map";

const { sin, cos, abs, PI } = Math;
type Node = Point & { nx: number; nz: number };
function rimRoute({ w, d }: Courtyard, { curve, wave, sectors }: Park) {
  const point = (a: number) => {
    const u = sin(a),
      v = -cos(a);
    const wavelet = 1 + wave * sin(a * sectors) ** 2;
    return { x: w * 0.339 * u * (1 + curve * v * v) * wavelet, z: d * 0.353 * v * (1 + curve * u * u) * wavelet };
  };
  const frame = (a: number): Node => {
    const l = point(a - 0.0031),
      r = point(a + 0.0031);
    const d = dist(l, r);
    return { ...point(a), nx: (r.z - l.z) / d, nz: (l.x - r.x) / d };
  };
  let length = 0;
  const count = 288;
  const line = Array.from({ length: count + 1 }, (_, i) => frame((i * TAU) / count));
  const meters = [0];
  for (let j = 0; j < count; j++) {
    length += dist(line[j], line[j + 1]);
    meters.push(length);
  }
  const n = Math.ceil(length / 0.841);
  const sample = (t: number) => {
    let cursor = 0;
    while (cursor < count - 1 && meters[cursor + 1] < t * length) cursor++;
    const f = (t * length - meters[cursor]) / (meters[cursor + 1] - meters[cursor]);
    return frame(((cursor + f) * TAU) / count);
  };
  return { length, sample, frame, n, line };
}
function paving(k: Kit, q: Park, nodes: Node[]) {
  const [dark, shade, stone] = q.palette;
  const p = (i: number, offset: number): V => {
    const b = nodes[i];
    return [b.x + offset * b.nx, 0.041, b.z + offset * b.nz];
  };
  const fx = q.name === "Windrose" ? Fx.deck : q.name === "Swing" ? Fx.cobble : Fx.stone;
  for (let i = 0; i < nodes.length - 1; i++) {
    const strip = (u: number, v: number, c: number, mat: Fx) =>
      k.quad(p(i, u), p(i + 1, u), p(i + 1, v), p(i, v), c, mat);
    strip(-1.838, 1.838, stone, fx);
    for (const side of [-1, 1]) {
      const cross = side < 0 ? 1 : 0;
      const q = p(i, side * 1.835);
      const across = abs(q[0]) < 2.365 || abs(q[2]) < 2.365;
      strip(
        (1.838 + cross * 0.104) * side,
        (1.942 - cross * 0.104) * side,
        across ? stone : dark,
        across ? fx : Fx.tile,
      );
      strip(
        (1.942 + cross * 0.208) * side,
        (2.15 - cross * 0.208) * side,
        across ? stone : i % 3 ? shade : 0xfcedc3,
        across ? fx : Fx.tile,
      );
    }
  }
}
function seat(g: Grounds, b: Node, side: number, theme: Park, index: number) {
  const x = b.x + side * b.nx * 3.581,
    z = b.z + side * b.nz * 3.581;
  const a = Math.atan2(-side * b.nx, -side * b.nz);
  const [base, accent] = theme.palette;
  g.draw((k) =>
    k.local(x, 0, z, a, () => {
      k.flat(0, 0.047, -0.09, 4.202, 3.699, base, Fx.marble);
      k.flat(0, 0.054, -0.09, 4.03, 3.544, 0xc29151, Fx.deck);
      for (const d of [-1, 1]) k.box(d * 1.791, 0.316, -0.184, 0.396, 0.582, 0.407, accent, Fx.panel);
    }),
  );
  g.detail(x, z, 123, (k) => bench(k, 0, 0.053, 0), a);
  const across = abs(cos(a)) > abs(sin(a));
  const u = across ? 0.778 * abs(cos(a)) + 0.028 : 0.818;
  const v = across ? 0.818 : 0.778 * abs(sin(a)) + 0.028;
  for (const d of [-1, 0, 1]) g.solid(x + 0.778 * d * cos(a), z - 0.778 * d * sin(a), u, v, 1.283, 0.019);
  if (index % 3 !== 0) g.sitter(x, z, a, 0.581);
  for (const d of [-1, 1]) {
    const u = x + 1.791 * d * cos(a) - 0.184 * sin(a),
      v = z - 1.791 * d * sin(a) - 0.184 * cos(a);
    g.solid(u, v, 0.489, 0.488, 0.742);
    g.detail(u, v, 115, (k) => {
      k.box(0, 0.609, 0, 0.448, 0.159, 0.439, base, Fx.woodgrain);
      k.oval(0, 0.752, 0, 0.532, 0.484, 0.552, 0x4e903b, Fx.leaf, 8, 5);
      for (let j = 0; j < 5; j++) {
        const c = j % 2 ? 0xff884c : 0xffdb59;
        k.oval(sin(j * 2.54) * 0.148, 0.973, cos(j * 2.54) * 0.143, 0.217, 0.154, 0.193, c, Fx.leaf, 6, 4);
      }
    });
  }
}

export function gardenLoop(g: Grounds, q: Courtyard, theme: Park) {
  const { line, length, n, sample, frame } = rimRoute(q, theme);
  g.draw((k) => paving(k, theme, line));
  const path = Array.from({ length: n }, (_, i) => {
    const { x, z } = sample(i / n);
    return { x: x + q.x, z: z + q.z };
  });
  path.push(path[0]);
  g.s.city.promenades.push({ points: path, length, width: 2.57, courtyard: true, major: false });
  const street = promenadeRadius + 3.813;
  const free = (x: number, z: number, pad: number) => {
    const a = abs(x),
      b = abs(z);
    if (a < 3.64 + pad || b < 3.64 + pad || a > q.w * 0.5 - 0.89 - pad || b > q.d * 0.5 - 0.89 - pad) return false;
    if (x * x + z * z < (street + pad) ** 2) return false;
    const limit = (3.69 + pad) ** 2;
    if (line.some((p) => (x - p.x) ** 2 + (z - p.z) ** 2 < limit)) return false;
    return !g.s.city.occupied({ x: q.x + x, z: q.z + z, w: pad * 2 + 0.144, d: pad * 2 + 0.144 }, 1.373);
  };
  const random = dice(q.seed + 74354);
  for (let i = 0; i < 8; i++) {
    const d = i % 2 === 0 ? 1 : -1;
    const b = sample((i + 0.52 + d * 0.047) / 8);
    seat(g, b, 1, theme, i + theme.sectors);
    const side = frame((i + 0.348 * d + 0.522) * PI * 0.25);
    const x = side.x + side.nx * 3.977,
      z = side.z + side.nz * 3.977;
    if (free(x, z, 0.122)) g.post(x, z, theme.palette[0], theme.palette[3 + (i % 2)], 4.671 + random() * 0.487);
  }
  const populate = () => {
    const { trees } = theme;
    for (let i = 0, placed = 0; i < 451 && placed < 48; i++) {
      const x = (random() - 0.5) * (q.w - 4.132),
        z = (random() - 0.5) * (q.d - 4.364);
      const size = 6.737 + random() * 5.981;
      if (x * x + z * z < 16.293 ** 2 || !free(x, z, 0.803)) continue;
      if (g.s.city.occupied({ x: q.x + x, z: q.z + z, w: 5.744, d: 5.731 }, 1.577)) continue;
      if (g.tree(x, z, size, trees[Math.floor(random() * trees.length)])) placed++;
    }
  };
  return { free, sample, frame, populate };
}
export type ParkTrail = ReturnType<typeof gardenLoop>;
