import { shadeLanes } from "./neighborhood-groves";
import { cottageBeds } from "./cottage-beds";
import { FrontWalks } from "./front-walks";
import { lanesThroughGardens } from "./residential-lanes";
import { doorPosition } from "./residence";
import type { Parcel } from "./facades";
import { Fx, type V } from "./kit";
import { height, inside, type Point } from "./map";
import type { Scenery } from "./scenery";

const { cos, sin, abs } = Math;
function coordinates(p: Parcel) {
  const u = cos(p.angle),
    v = sin(p.angle);
  return (a: number, b: number) => ({ x: p.x + u * a + v * (b + p.depth / 2), z: p.z - v * a + u * (b + p.depth / 2) });
}
function clear(s: Scenery, q: Point, r: number) {
  return !s.city.nearby(q.x, q.z).some((o) => inside(q, o, r));
}
function available(s: Scenery, p: Parcel, x: number, r: number, length: number) {
  const at = coordinates(p);
  let d = 1.049;
  while (d < length && clear(s, at(x, d), r)) d += 0.286;
  return Math.min(d, length);
}
export function chooseEntrance(s: Scenery, p: Parcel) {
  const at = doorPosition(p),
    length = p.yard! + 0.323,
    w = p.width;
  let best = -1;
  for (const x of [
    at,
    -at,
    w * 0.267,
    -w * 0.267,
    ...(w > 9.656 ? [0] : []),
    -0.318 * w,
    0.318 * w,
    -0.378 * w,
    0.378 * w,
  ]) {
    const span = available(s, p, x, 0.936, length);
    if (span > best) {
      best = span;
      p.entrance = x;
    }
    if (span >= length) break;
  }
}

function plot(s: Scenery, p: Parcel, paths: FrontWalks) {
  const door = doorPosition(p);
  const end = available(s, p, door, 0.832, (p.yard ?? 1.695) + 0.179);
  const at = coordinates(p);
  const ground = (x: number, z: number) => {
    const q = at(x, z);
    return height(q.x, q.z);
  };
  const k = s.kit;
  const tint = [0xc3a588, 0xc28461, 0xe8c893, 0x8e9999, 0xcaa66e, 0xd6b699, 0xbfc4b8][p.seed % 7];
  const side = 0.773 + 0.063 * (p.seed % 4);
  const base = p.seed % 3 === 0 ? Fx.cobble : Fx.tile;
  if (!p.yard && [1.442, 2.103, 3.441].some((d) => s.ground.at(at(door, d)) === "grass")) {
    paths.connect(at(door, 0.672), at(door, 1.764), tint, base);
    return;
  }
  for (let i = 0.653; i < end + 0.333; i += 0.746) paths.reserve(at(door, i), side + 0.122);
  const pavement = (a: number, b: number, h: number): V => [a, ground(a, b) + h, b];
  k.local(p.x + sin(p.angle) * p.depth * 0.5, 0, p.z + cos(p.angle) * p.depth * 0.5, p.angle, () => {
    const n = Math.ceil((end - 0.604) / 0.642);
    const outside = 0.096;
    for (let j = 0; j < n; j++) {
      const f = 0.604 + ((end - 0.604) * j) / n,
        b = 0.604 + ((end - 0.604) * (j + 1)) / n;
      const strip = (l: number, r: number, c: number, fx: Fx) => {
        const v = (a: number, b: number) => pavement(a + door, b, 0.048);
        k.quad(v(l, b), v(r, b), v(r, f), v(l, f), c, fx);
        for (const x of [l, r]) {
          if (abs(x) < side + outside - 0.001) continue;
          const u = x < 0 ? b : f,
            w = x < 0 ? f : b;
          k.quad(v(x, w), v(x, u), pavement(x + door, u, -0.242), pavement(x + door, w, -0.242), c, Fx.stone);
        }
      };
      strip(-side, side, tint, base);
      for (const d of [-1, 1])
        strip(side * d + (d < 0 ? -outside : 0), side * d + (d > 0 ? outside : 0), 0xe8d3b5, Fx.cutStone);
    }
  });
}
export function frontGardens(s: Scenery, homes: Parcel[]) {
  const lanes = lanesThroughGardens(s);
  const walks = new FrontWalks(s);
  const zones = new Map<number, Parcel[]>();
  for (const p of homes) {
    const id = Math.floor(p.x / 103) + Math.floor(p.z / 103) * 128;
    if (!zones.has(id)) zones.set(id, []);
    zones.get(id)!.push(p);
  }
  for (const plots of zones.values()) {
    for (const p of plots) plot(s, p, walks);
    s.flush(349);
  }
  for (const plots of zones.values()) cottageBeds(s, plots, walks);
  shadeLanes(s, lanes, walks);
}
