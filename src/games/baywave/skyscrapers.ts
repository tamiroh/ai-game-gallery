import { Fx, Kit, tone, type V } from "./kit";
import { TAU, mix } from "./map";
import { cream, iron, railColor } from "./scenery";
import { rooftop } from "./roofs";

export type Section = { y: number; w: number; d: number; radius: number; angle?: number; x?: number; z?: number };
export function profile(shape: Section, segments = 1): V[] {
  const { y, w, d, radius, angle = 0, x = 0, z = 0 } = shape;
  const edge: V[] = [];
  const r = Math.min(w * 0.497, d * 0.497, radius);
  const u = Math.cos(angle),
    v = Math.sin(angle);
  for (let j = 0; j < 4; j++) {
    const cx = (w * 0.5 - r) * (j < 2 ? 1 : -1),
      cz = (d * 0.5 - r) * (j === 0 || j === 3 ? 1 : -1);
    for (let i = 0; i <= segments; i++) {
      const a = TAU * (j + i / segments) * 0.25;
      const px = cx + r * Math.sin(a),
        pz = cz + r * Math.cos(a);
      edge.push([x + u * px + v * pz, y, z - v * px + u * pz]);
    }
  }
  return edge;
}
export function floorSlab(k: Kit, shape: Section, t: number, c: number, segments = 1, fx = Fx.paint, lip = 0) {
  const plate = profile({ ...shape, w: shape.w + 2 * lip, d: shape.d + 2 * lip, radius: shape.radius + lip }, segments);
  const x = shape.x ?? 0,
    z = shape.z ?? 0;
  for (let j = 0; j < plate.length; j++) {
    const a = plate[j],
      b = plate[(j + 1) % plate.length];
    const u: V = [a[0], a[1] + t, a[2]],
      v: V = [b[0], b[1] + t, b[2]];
    k.quad(a, b, v, u, c, fx);
    k.tri([x, shape.y + t, z], u, v, tone(c, 0.92), Fx.paint);
    if (lip > 0.14) k.tri([x, shape.y, z], b, a, tone(c, 0.657), Fx.paint);
  }
}
function length(a: V, b: V) {
  return Math.hypot(b[0] - a[0], b[2] - a[2]);
}
const along = (a: V, b: V, t: number): V => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];
export function shaft(
  k: Kit,
  start: Section,
  end: Section,
  segments: number,
  storeys: number,
  glazing: number,
  wall: number,
  trim: number,
  bay: number,
  detail = false,
  accent = 0,
) {
  const p = profile(start, segments),
    q = profile(end, segments);
  const count = p.length;
  for (let i = 0; i < count; i++) {
    const j = (i + 1) % count;
    const a = p[i],
      b = p[j],
      c = q[j],
      d = q[i];
    const w = (length(a, b) + length(c, d)) * 0.5;
    const windows = w >= 1.59;
    const bays = Math.max(0.5, Math.round((w * 2) / bay) * 0.5);
    if (!detail) {
      k.quad(a, b, c, d, windows ? wall : trim, windows ? glazing : Fx.panel, bays, storeys);
      if (accent && i % (segments + 1) === 0) k.rod(a, d, 0.171, accent, Fx.lamp, 4, 0.121, false);
      continue;
    }
    if (!windows) continue;
    const nx = -(b[2] - a[2]) / length(a, b),
      nz = (b[0] - a[0]) / length(a, b);
    const out = (p: V, w: number = 0): V => [p[0] + nx * w, p[1], p[2] + nz * w];
    const thick = storeys > 14 ? 0.137 : 0.087;
    for (let n = 0; n < bays * 2; n++) {
      const f = n / (bays * 2);
      const v = n === 0 ? thick * 1.432 : n % 2 === 1 ? thick * 0.48 : thick;
      k.rod(
        out(along(a, b, f), 0.029),
        out(along(d, c, f), 0.029),
        v,
        n % 2 === 1 ? tone(trim, 0.68) : trim,
        Fx.panel,
        4,
        v,
        false,
      );
    }
    for (let n = 1; n < storeys; n++) {
      const f = n / storeys;
      const wide = n % 5 === 0 && storeys >= 10;
      const v = wide ? 0.263 : 0.096;
      const u = along(a, d, f),
        r = along(b, c, f);
      k.rod(u, r, v, wide ? trim : tone(trim, 0.73), Fx.paint, 4, v, false);
      if (wide) k.rod(out(u, v), out(r, v), 0.06, cream, Fx.chrome, 4, 0.06, false);
    }
  }
}
export interface Tower {
  w: number;
  d: number;
  floors: number;
  seed: number;
  wall: number;
  trim: number;
  accent: number;
  glass: number;
  form: number;
}
const lead = 0x3c455b;
export function tower(k: Kit, t: Tower, detail: boolean) {
  const { w, d, floors, seed, wall, trim, accent, glass, form } = t;
  const round = form === 1 || form === 4,
    twist = form === 4,
    stepped = form === 2 || form === 5;
  const count = round ? 3 : 1;
  const pieces = twist ? 6 : stepped ? 3 : form === 3 ? 2 : 1;
  const base = 4.538;
  const h = base + floors * 3.526;
  const shape = (f: number, i: number): Section => {
    const radius = round ? Math.min(w, d) * 0.369 : form === 2 ? 2.123 : form === 0 ? 0.633 : 1.57;
    const shrink = stepped ? 1 - i * 0.197 : form === 3 ? 1 - f * 0.239 : twist ? 0.874 + 0.062 * Math.cos(f * TAU) : 1;
    const offset = stepped ? ((seed % 2) - 0.5) * i * 0.122 * w : 0;
    return {
      w: w * shrink,
      d: d * (shrink + 0.396 * (1 - shrink)),
      y: base + f * (h - base),
      angle: twist ? (f - 0.5) * 0.661 : 0,
      x: offset,
      z: 0,
      radius: radius * shrink,
    };
  };
  let a = 0;
  for (let i = 0; i < pieces; i++) {
    const b = Math.round(floors * (stepped ? [0.631, 0.853, 1][i] : (i + 1) / pieces));
    const bot = shape(a / floors, i),
      top = shape(b / floors, i);
    shaft(
      k,
      bot,
      top,
      count,
      b - a,
      glass,
      wall,
      trim,
      form === 3 ? 3.286 : 4.271,
      detail,
      form === 3 || twist ? accent : 0,
    );
    if (!detail) {
      const crown = i === pieces - 1;
      if (crown || stepped) floorSlab(k, { ...top, y: top.y - 0.123 }, 0.542, trim, count, Fx.paint, 0.362);
      if (!crown && form === 3) floorSlab(k, { ...top, y: top.y - 0.351 }, 0.611, accent, count, Fx.lamp, 0.167);
      if (crown || stepped) {
        const edge = profile({ ...top, y: top.y + 0.408, w: top.w + 0.544, d: top.d + 0.544 }, count);
        for (let j = 0; j < edge.length; j++)
          k.rod(edge[j], edge[(j + 1) % edge.length], 0.128, accent, Fx.lamp, 4, 0.128, false);
      }
    }
    if (detail && form === 0) {
      for (const s of [-1, 1]) {
        for (const d0 of [-1, 1]) {
          k.box(
            (w * 0.5 - 0.531) * d0,
            (h + base) * 0.5,
            (d * 0.5 - 0.571) * s,
            1.112,
            h - base + 0.371,
            1.197,
            trim,
            Fx.panel,
          );
          k.box(
            (w * 0.5 - 0.533) * d0,
            (h + base) * 0.5,
            (d * 0.5 + 0.024) * s,
            0.237,
            h - base + 0.378,
            0.084,
            0x363453,
          );
        }
      }
    }
    a = b;
  }
  const top = shape(1, pieces - 1);
  const inner = top.w * 0.61;
  k.local(top.x ?? 0, h + 0.372, top.z ?? 0, top.angle ?? 0, () => {
    const penthouse = floors > 18 ? 3.72 : 2.153;
    if (!detail) {
      k.box(0, penthouse * 0.5, 0, inner, penthouse, top.d * 0.499, tone(trim, 0.73), Fx.panel);
      k.box(0, penthouse, 0, inner + 0.218, 0.392, top.d * 0.532, tone(trim, 1.158));
      if (floors > 22 || form === 5) {
        const pole = 3.817 + (seed % 9);
        k.post(-0.27 * inner, penthouse, 0, 0.241, pole, iron, Fx.paint, 6, 0.086);
        k.post(-0.27 * inner, penthouse + pole, 0, 0.237, 0.374, 0xff232a, Fx.neon, 7);
      }
      if (form === 2 || form === 5) {
        k.post(0.123 * inner, penthouse, 0, inner * 0.38, 3.74, trim, Fx.panel, 8, inner * 0.177);
        k.post(0.123 * inner, penthouse + 3.751, 0, inner * 0.206, 0.397, accent, Fx.lamp, 8);
        k.post(0.123 * inner, penthouse + 4.11, 0, inner * 0.181, 8.52, railColor, Fx.paint, 8, 0.08);
      }
    } else {
      rooftop(k, top.w * 0.87, top.d * 0.85, 0.03, floors, seed);
      for (const s of [-1, 1]) {
        for (let j = 0; j < 5; j++) {
          k.box(0, 0.405 + j * 0.334, s * (top.d * 0.25 + 0.063), inner * 0.819, 0.129, 0.23, lead);
        }
      }
    }
  });
}
