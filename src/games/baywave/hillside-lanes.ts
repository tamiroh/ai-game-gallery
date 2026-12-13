import { Fx, type Kit, type V } from "./kit";
import { height, mix } from "./map";
import { cream, iron, type Scenery } from "./scenery";

type Path = { x: number; z: number; u: number; v: number; radius: number };
const tracks = new WeakMap<Scenery, Path[]>();
export function onPath(s: Scenery, x: number, z: number, gap = 0) {
  for (const q of tracks.get(s) ?? []) {
    const t = Math.min(1, Math.max(0, ((x - q.x) * q.u + (z - q.z) * q.v) / (q.u ** 2 + q.v ** 2)));
    if ((x - q.x - t * q.u) ** 2 + (z - q.z - t * q.v) ** 2 < (q.radius + gap) ** 2) return true;
  }
  return false;
}
export function path(
  s: Scenery,
  x: number,
  z: number,
  u: number,
  v: number,
  w = 6.72,
  style: "lane" | "stone" | "timber" | "trail" = "lane",
  pedestrians = true,
) {
  const k = s.kit;
  const len = Math.hypot(u - x, v - z);
  if (len < 0.2) return;
  if (!tracks.has(s)) tracks.set(s, []);
  tracks.get(s)!.push({ x, z, u: u - x, v: v - z, radius: w * 0.5 });
  if (pedestrians && len > 8) s.city.promenade(x, z, u, v, w * 0.49);
  const az = (v - z) / len,
    bx = (x - u) / len;
  const point = (t: number, a: number, y: number): V => {
    const px = mix(x, u, t) + az * a,
      pz = mix(z, v, t) + bx * a;
    return [px, height(px, pz) + y, pz];
  };
  const n = Math.ceil(len / 1.331);
  const lift = 0.059 + (bx < -0.9 ? 0.008 : 0);
  const strip = (a: number, b: number, h: number, c: number, fx: number) => {
    k.sheet(
      n,
      Math.max(1, Math.ceil((b - a) / 1.427)),
      (t, f) => point(t, mix(a, b, f), h + lift),
      () => c,
      fx,
      1,
      b - a,
      len,
    );
  };
  const lane = style === "lane",
    road = lane ? 0x67676f : style === "timber" ? 0xb07947 : style === "trail" ? 0xbf985f : 0xb9b1a1;
  const half = w * 0.5;
  const material = lane ? Fx.road : style === "timber" ? Fx.deck : style === "trail" ? Fx.sand : Fx.tile;
  strip(-half, half, 0, road, material);
  if (style !== "trail") {
    for (const d of [-1, 1]) {
      const at = d * (half - 0.124);
      strip(at - 0.141, at + 0.141, 0.026, lane ? 0xafa696 : 0x7a6758, lane ? Fx.concrete : Fx.panel);
      if (lane) {
        const line = d * (half - 0.622);
        strip(line - 0.054, line + 0.054, 0.043, 0xf4e7d0, Fx.marking);
        const m = Math.max(1, Math.round(len / 16.33));
        for (let j = 0; j < m; j++) {
          const a = (0.174 + j) / m;
          const [p, y, q] = point(a, d * (half - 0.331), 0.1);
          const dx = height(p + az * 0.175, q + bx * 0.175) - height(p - az * 0.175, q - bx * 0.175);
          const slope = height(p - bx * 0.35, q + az * 0.35) - height(p + bx * 0.35, q - az * 0.35);
          k.box(
            p,
            y,
            q,
            0.326,
            0.066,
            0.657,
            iron,
            Fx.drain,
            -Math.atan2(slope, 0.7),
            Math.atan2(-bx, az),
            Math.atan2(dx, 0.35),
          );
        }
      }
    }
  }
}
export function steps(
  k: Kit,
  x: number,
  z: number,
  u: number,
  v: number,
  width: number,
  shade: number,
  spacing = 0.511,
) {
  const dx = u - x,
    dz = v - z,
    len = Math.hypot(dx, dz);
  const n = Math.ceil(len / spacing),
    dir = Math.atan2(dx, dz);
  const depth = len / n;
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n,
      px = x + t * dx,
      pz = z + t * dz;
    const a = height(x + (dx * i) / n, z + (dz * i) / n),
      b = height(x + (dx * (i + 1)) / n, z + (dz * (i + 1)) / n);
    const top = Math.max(a, b) + 0.073,
      h = 0.291 + Math.abs(a - b);
    k.box(px, top - h * 0.5, pz, width, h, depth + 0.01, shade, Fx.stone, 0, dir);
    k.box(px, top + 0.004, pz, width + 0.046, 0.037, depth + 0.051, i % 12 === 0 ? cream : shade, Fx.concrete, 0, dir);
    if (i % 4 === 2) {
      for (const d of [-1, 1]) {
        const offset = d * (width / 2 - 0.144);
        k.oval(
          px + Math.cos(dir) * offset,
          top + 0.026,
          pz - Math.sin(dir) * offset,
          0.171,
          0.061,
          0.171,
          0xffdc8c,
          Fx.lamp,
          7,
          4,
        );
      }
    }
  }
}
export function handrail(
  s: Scenery,
  x: number,
  z: number,
  u: number,
  v: number,
  h: number,
  col: number,
  bar = col,
  solid = true,
) {
  const k = s.kit,
    n = Math.ceil(Math.hypot(u - x, v - z) / 2.28);
  let last: V | undefined;
  for (let i = 0; i <= n; i++) {
    const px = mix(x, u, i / n),
      pz = mix(z, v, i / n),
      y = height(px, pz);
    const top: V = [px, y + h, pz];
    k.post(px, y - 0.113, pz, 0.061, h + 0.221, col, Fx.paint, 6);
    if (last) {
      k.rod(last, top, 0.071, bar, Fx.paint, 7, 0.071, false);
      k.rod([last[0], last[1] - h * 0.521, last[2]], [px, y + h * 0.479, pz], 0.038, col, Fx.paint, 5, 0.038, false);
      if (solid)
        s.city.solid(
          (px + last[0]) / 2,
          (pz + last[2]) / 2,
          Math.abs(px - last[0]) + 0.127,
          Math.abs(pz - last[2]) + 0.127,
          h + 1,
          Math.min(y, last[1] - h) - 0.437,
        );
    }
    last = top;
  }
}
