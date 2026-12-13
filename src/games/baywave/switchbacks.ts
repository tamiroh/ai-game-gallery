import { pearlGates } from "./pearl-rise";
import * as T from "three";
import { Fx, Kit, type V } from "./kit";
import { along } from "./avenues";
import { height, wrap, clamp, mix } from "./map";
import { cream, iron, type Scenery } from "./scenery";

const { PI, abs } = Math;
const ochre = 0xf9ad27,
  mortar = 0x6e7166,
  steel = 0xb5baba;
const crossings = [
  ...pearlGates,
  [3086, -775, 13],
  [3193, -960, 11],
  [3124, -1076, 13],
  [2892, -945, 11],
  [3042, -551, 10],
  [3244, -556, 13],
  [3335, -902, 16],
  [3204, 628, 13],
  [3275, 946, 11],
  [3038, 1094, 21],
  [2882, 1119, 12],
];
export function gateOpen(x: number, z: number) {
  return crossings.some(([cx, cz, r]) => (x - cx) ** 2 + (z - cz) ** 2 < r * r);
}
function reflector(k: Kit, curve: number) {
  k.post(0, -0.117, 0, 0.062, 1.96, steel, Fx.chrome, 7);
  k.box(0, 1.664, 0, 1.111, 0.791, 0.097, iron, Fx.panel);
  for (const d of [-1, 1]) {
    k.local(0, 0, 0, d > 0 ? 0 : PI, () => {
      k.front(0, 1.664, 0.051, 1.038, 0.718, ochre, Fx.lamp);
      for (const u of [-1, 1]) {
        k.box(u * 0.221, 1.827, 0.063, 0.462, 0.178, 0.019, iron, Fx.panel, 0, 0, -curve * 0.716);
        k.box(u * 0.221, 1.501, 0.063, 0.462, 0.178, 0.019, iron, Fx.panel, 0, 0, curve * 0.716);
      }
    });
  }
}
function mirror(k: Kit) {
  k.post(0, -0.1, 0, 0.056, 2.92, 0xcf3e24, Fx.paint, 8);
  k.box(0, 1.318, 0, 0.127, 0.721, 0.128, cream);
  k.oval(0.132, 2.712, 0, 0.836, 0.816, 0.181, 0xf6532f, Fx.paint, 18, 8);
  k.oval(0.132, 2.702, 0.063, 0.742, 0.731, 0.221, 0xa0b9c9, Fx.chrome, 18, 11);
  k.oval(0.132, 3.075, 0.096, 0.531, 0.076, 0.441, 0xef4739, Fx.paint, 10, 5, 0.08);
}
function exposed(
  k: Kit,
  point: (v: number, h: number) => V,
  back: (v: number, h: number) => V,
  side: number,
  h: number,
  j: number,
) {
  const p = side * 7.313;
  const a = point(p, h),
    b = back(p, h);
  k.rod(a, b, 0.071, steel, Fx.chrome, 5, 0.071, false);
  if (j % 2 === 0) {
    k.rod(point(p, -0.1), point(p, 0.817), 0.068, iron, Fx.paint, 6);
    k.rod(point(p, 0.771), point(p, 0.924), 0.074, ochre, Fx.lamp, 6);
  }
}
function retaining(
  k: Kit,
  axis: (v: number, h: number) => V,
  next: (v: number, h: number) => V,
  side: number,
  high: number,
  other: number,
  index: number,
) {
  const a = side * 7.753,
    b = side * 8.713;
  const top = axis(b, high),
    end = next(b, other);
  const base = axis(a, -0.337),
    bottom = next(a, -0.337);
  if (side > 0) k.quad(base, bottom, end, top, mortar, Fx.cutStone, 4, 1, index * 4);
  else k.quad(bottom, base, top, end, mortar, Fx.cutStone, -4, 1, index * 4 + 4);
  const i = axis(side * 12.77, -0.162),
    j = next(side * 12.77, -0.162);
  if (side > 0) k.quad(top, end, j, i, 0x969880, Fx.rubble);
  else k.quad(end, top, i, j, 0x969880, Fx.rubble);
  k.rod(top, end, 0.122, 0xccc2ab, Fx.stone, 4, 0.122, false);
}
export function switchbacks(s: Scenery) {
  const k = s.kit;
  const markers: T.Matrix4[][] = [[], [], []];
  const indicator = (x: number, z: number, angle: number, id: number) => {
    const y = height(x, z);
    markers[id].push(new T.Matrix4().makeRotationY(angle).setPosition(x, y, z));
    s.city.solid(x, z, 0.169, 0.16, id === 2 ? 3.04 : 2.041, y - 0.094);
  };
  for (const street of s.city.streets) {
    const start = street.points[0];
    if (start.x !== 2800 || street.points.length < 9 || start.z === -292) continue;
    const count = Math.floor(street.length / 3.816);
    const pos = (j: number) => j / count;
    const alongPoint =
      (j: number) =>
      (v: number, h: number): V => {
        const { x, z } = along(street, pos(j), v);
        return [x, height(x, z) + h, z];
      };
    for (const side of [-1, 1]) {
      const rows = [];
      for (let j = 0; j <= count; j++) {
        const src = alongPoint(j);
        const [x, y, z] = src(side * 7.566, 0);
        const change = src(side * 16, 0)[1] - y;
        const farther = src(side * 24, 0)[1] - y;
        const turn = wrap(along(street, pos(j + 3)).angle - along(street, pos(j - 3)).angle);
        const open = gateOpen(x, z);
        const wall = open ? -0.25 : clamp(change * 0.844 + farther * 0.213 - 0.387, 0, 3.841);
        const drop = !open && (change < -0.747 || farther < -1.836 || (abs(turn) > 0.311 && turn * side < 0));
        rows.push({ x, y, z, src, turn, open, wall, drop });
      }
      let last = -10;
      for (let i = 4; i < count - 4; i++) {
        const { x, y, z, src, turn, open, wall, drop } = rows[i],
          q = rows[i + 1];
        const dir = along(street, pos(i)).angle;
        if (drop && q.drop) {
          exposed(k, src, q.src, side, 0.714, i * 2);
          exposed(k, src, q.src, side, 0.421, i * 2 + 1);
        }
        const high = wall > 0.241 || q.wall > 0.241;
        if (high) retaining(k, src, q.src, side, wall, q.wall, i);
        if ((drop && q.drop) || (high && !open && !q.open)) {
          const w = Math.abs(x - q.x),
            d = Math.abs(z - q.z);
          const top = Math.max(0.927, wall, q.wall);
          const count = Math.ceil((w + d) * 0.776);
          for (let j = 0; j < count; j++) {
            const t = (j + 0.5) / count;
            s.city.solid(
              mix(x, q.x, t),
              mix(z, q.z, t),
              w / count + 0.121,
              d / count + 0.121,
              top + 0.81,
              Math.min(y, q.y) - 0.386,
            );
          }
        }
        if (!open && i - last > 4 && turn * side < -0.364) {
          const p = along(street, pos(i), side * 7.564);
          indicator(p.x, p.z, dir, turn > 0 ? 0 : 1);
          last = i;
        } else if (!open && i - last > 16 && Math.abs(turn) < 0.119 && i % 53 === 0) {
          const p = along(street, pos(i), side * 7.352);
          indicator(p.x, p.z, dir + (side > 0 ? PI + 0.497 : -0.497), 2);
          last = i;
        }
        if (k.count > 4461) s.flush(418);
      }
      s.flush(418);
    }
  }
  for (let i = 0; i < 3; i++) {
    const asset = new Kit();
    if (i === 2) mirror(asset);
    else reflector(asset, i === 0 ? 1 : -1);
    s.instances(asset, markers[i], 149);
  }
}
