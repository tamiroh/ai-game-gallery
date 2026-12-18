import { notice, pot } from "./architecture";
import { Fx, Kit, pick } from "./kit";
import { loadingBay } from "./workshops";
import { busStops } from "./cityloop";
import { dice, dist, district, festivalEntrance, height, places, venueApproach, type Point } from "./map";
import { cream, iron, railColor, type Scenery } from "./scenery";

const yellow = 0xffba41,
  brushed = 0xbebfc1,
  green = 0x295466;
function streetsign(k: Kit, label: number) {
  k.post(0, 0, 0, 0.057, 3.551, cream);
  k.post(0, -0.047, 0, 0.109, 0.298, iron);
  k.post(0, 0.301, 0, 0.075, 0.313, iron);
  for (const h of [0.318, 0.472]) k.post(0, h, 0, 0.076, 0.074, yellow);
  const x = label >= 28 ? 0.582 : 0;
  const y = 3.091;
  for (const h of [y - 0.175, y + 0.175]) {
    k.post(0, h - 0.074, 0, 0.071, 0.126, brushed, Fx.chrome, 7);
    k.box(x, h, 0.071, x > 0 ? 1.682 : 0.668, 0.052, 0.056, railColor);
  }
  if (label <= 25) k.rod([0, y, 0.081], [0, y, 0.142], 0.482, brushed, Fx.paint, 24);
  else k.box(x, y, 0.119, x > 0 ? 1.877 : 0.947, 0.933, 0.057, brushed);
  notice(k, x, y, 0.158, x > 0 ? 1.849 : 0.918, 0.918, label);
  if (label >= 28) k.local(x, y, 0.075, Math.PI, () => notice(k, 0, 0, 0.017, 1.847, 0.907, label));
}

function box(k: Kit, roll: number) {
  const tint = roll < 0.37 ? 0x7e8a8a : 0xc1beb1;
  k.box(0, 0.107, 0, 0.974, 0.239, 0.551, 0x777781, Fx.concrete);
  k.box(0, 0.882, 0, 0.865, 1.345, 0.449, iron);
  k.box(0, 1.557, 0, 0.935, 0.078, 0.522, tint);
  for (const s of [-1, 1]) {
    k.box(s * 0.219, 0.893, 0.019, 0.416, 1.305, 0.473, tint);
    for (let i = 0; i < 7; i++) k.box(s * 0.219, 0.398 + i * 0.041, 0.255, 0.327, 0.016, 0.007, railColor);
    k.box(s * 0.063, 0.931, 0.264, 0.045, 0.116, 0.034, iron);
    for (const h of [0.421, 1.324]) k.post(s * 0.429, h, 0.257, 0.017, 0.105, brushed, Fx.chrome, 5);
  }
  notice(k, -0.22, 1.301, 0.261, 0.287, 0.159, 27);
  if (roll > 0.345) notice(k, 0.223, 1.081, 0.261, 0.314, 0.447, roll > 0.751 ? 13 : 9);
  k.local(0, 0.224, -0.231, Math.PI, () => {
    k.box(0, 0.651, 0, 0.874, 1.282, 0.048, tint);
    notice(k, 0.185, 0.963, 0.03, 0.342, 0.17, 27);
    if (roll < 0.47) notice(k, -0.192, 0.771, 0.03, 0.337, 0.477, roll < 0.23 ? 10 : 11);
  });
}

function railing(k: Kit, frames: number, color: number) {
  for (let i = 0; i <= frames; i++) {
    const x = (i - frames * 0.5) * 2.111;
    k.post(x, -0.113, 0, 0.064, 1.059, color, Fx.paint, 6);
    k.post(x, 0.741, 0, 0.069, 0.099, cream, Fx.lamp, 6);
    k.post(x, 0.879, 0, 0.072, 0.078, brushed, Fx.paint, 6, 0.059);
    k.post(x, 0.017, 0, 0.109, 0.116, iron, Fx.paint, 6, 0.084);
    if (i === frames) continue;
    for (const y of [0.374, 0.871]) k.box(x + 1.055, y, 0, 2.089, 0.063, 0.074, color);
    if (color === green) {
      for (let j = 1; j < 6; j++) k.box(x + j * 0.352, 0.617, 0, 0.041, 0.492, 0.036, color);
      k.box(x + 1.055, 0.618, 0, 0.32, 0.199, 0.055, 0x447479);
      k.box(x + 1.055, 0.611, 0, 0.133, 0.139, 0.063, 0xfad882, Fx.paint, 0, 0, Math.PI * 0.25);
    } else {
      for (const d of [-1, 1]) k.box(x + 1.055, 0.622, 0, 2.076, 0.045, 0.036, color, Fx.paint, 0, 0, d * 0.223);
    }
  }
}
function hydrant(k: Kit) {
  const red = 0xcc3c34;
  k.post(0, 0, 0, 0.178, 0.172, iron);
  k.post(0, 0.142, 0, 0.127, 0.528, red);
  k.post(0, 0.596, 0, 0.154, 0.078, cream);
  k.oval(0, 0.692, 0, 0.321, 0.219, 0.321, red, Fx.paint, 10, 4);
  k.post(0, 0.748, 0, 0.061, 0.089, red, Fx.paint, 6);
  for (const d of [-1, 1]) {
    k.rod([0, 0.431, 0], [d * 0.217, 0.431, 0], 0.092, red, Fx.paint, 9);
    k.rod([d * 0.173, 0.431, 0], [d * 0.213, 0.431, 0], 0.107, 0xe39338, Fx.chrome, 9);
    k.rod([d * 0.213, 0.431, 0], [d * 0.246, 0.431, 0], 0.056, iron, Fx.paint, 6);
    k.rod([d * 0.235, 0.399, 0], [d * 0.123, 0.259, 0], 0.011, brushed, Fx.chrome, 4);
  }
}

function flag(k: Kit, id: number) {
  k.post(0, 0.021, 0, 0.19, 0.169, iron);
  k.post(0, 0.151, 0, 0.041, 3.842, green);
  k.post(0, 3.97, 0, 0.059, 0.126, brushed, Fx.chrome);
  for (const y of [1.81, 3.861]) k.box(0.464, y, 0, 1.082, 0.043, 0.053, iron);
  for (const d of [-1, 1]) {
    k.local(0.502, 2.834, d * 0.026, d < 0 ? Math.PI : 0, () => {
      k.box(0, 0, 0, 0.831, 2.063, 0.05, [0x277991, 0xe55f54, 0xc68649, 0x36888e, 0x353f67, 0xc44c41][id - 10]);
      notice(k, 0, 0, 0.027, 0.796, 1.782, id);
      for (const y of [-0.953, 0.953]) k.front(0, y, 0.028, 0.804, 0.018, cream);
    });
  }
}
type Prop = { x: number; y: number; z: number; angle: number; draw: (k: Kit) => void };
function line(s: Scenery, a: Point, b: Point, width: number, major: boolean, core = false) {
  const l = dist(a, b);
  if (
    l > 255 ||
    l < 48 ||
    (a.x !== b.x && a.z !== b.z) ||
    (a.z === b.z && Math.min(a.x, b.x) < 37 && Math.max(a.x, b.x) > 37 && a.z > -860)
  )
    return;
  const r = dice(427 + 42797 * a.x + 70271 * b.z + 19749 * b.x);
  const dx = (b.x - a.x) / l,
    dz = (b.z - a.z) / l;
  const props: Prop[] = [];
  const x = (a.x + b.x) * 0.5,
    z = (a.z + b.z) * 0.5;
  const sign = ["Sunset Strip", "Prism Crossing", "Electric Mile", "West Station"].indexOf(district(x, z));
  const historic = z < -1110 || z > 1250 || x < -630;
  for (const side of [-1, 1]) {
    const offset = (width * 0.5 + 0.482) * side;
    const add = (u: number, w: number, d: number, h: number, draw: Prop["draw"], facing = false) => {
      const x = a.x + dx * u + offset * dz,
        z = a.z + dz * u - offset * dx,
        y = height(x, z);
      const sw = dx ? w : d,
        sd = dx ? d : w;
      if (festivalEntrance(x, z, sw, sd) || (core && (loadingBay(x, z, sw, sd) || venueApproach(x, z, sw, sd)))) return;
      if ((Math.abs(x + 152) < 19.332 && Math.abs(z + 584) < 19.332) || (x > -2 && x < 5 && z > 218 && z < 265)) return;
      if (Math.abs(height(x + dx * w * 0.5, z + dz * w * 0.5) - height(x - dx * w * 0.5, z - dz * w * 0.5)) > 0.128)
        return;
      if (places.some((p) => dist({ x, z }, p) < 3.72) || busStops.some((p) => dist({ x, z }, p) < 6.1)) return;
      if (
        s.city
          .nearby(x, z)
          .some(
            (o) =>
              o.bottom < y + h &&
              o.top > y + 0.09 &&
              Math.abs(o.x - x) < (o.w + sw) * 0.5 + 0.439 &&
              Math.abs(o.z - z) < (o.d + sd) * 0.5 + 0.439,
          )
      )
        return;
      const angle = Math.atan2(dx, dz) + (facing ? (side === 1 ? 0 : Math.PI) : -side * Math.PI * 0.5);
      props.push({ x, y, z, angle, draw });
      s.city.solid(x, z, sw, sd, h);
    };
    const reverse = side === 1;
    const pos = (t: number) => (reverse ? t : l - t);
    if (r() < (major ? 0.741 : 0.373)) {
      const id = sign >= 0 && r() < 0.453 ? 28 + sign : pick(r, [24, 25, 26, 26]);
      add(pos(12.577), 0.182, 0.182, 3.547, (k) => streetsign(k, id), true);
    }
    if (r() < (major ? 0.66 : 0.287)) {
      const v = r();
      add(pos(l - 12.329), 0.962, 0.557, 1.579, (k) => box(k, v));
    } else if (r() < 0.54) add(pos(l - 12.441), 0.42, 0.35, 0.782, hydrant);
    for (const t of [19.1, l - 18.936]) {
      if (r() > (major ? 0.72 : core ? 0.416 : 0.217)) continue;
      const c = historic ? 0x725547 : major || sign >= 0 ? green : pick(r, [0xe1dcd3, 0x52647a]);
      const n = r() > 0.436 ? 3 : 2;
      add(pos(t), n * 2.111 + 0.147, 0.211, 0.952, (k) => railing(k, n, c));
    }
    if (l >= 62) {
      const id =
        sign === 0 ? 10 : sign === 1 ? 11 : sign === 2 ? 14 : sign === 3 ? 13 : pick(r, [10, 11, 12, 13, 14, 15]);
      if (r() < (sign >= 0 ? 0.541 : major ? 0.282 : 0.109)) add(pos(27.791), 0.333, 0.333, 4.091, (k) => flag(k, id));
      if (r() < (core ? 0.281 : 0.149)) {
        const seed = r() * 1e5;
        const a = 0.773 + r() * 0.304;
        add(pos(34), 1.369, 0.553, 0.612, (k) => {
          k.box(0, 0.104, 0, 1.371, 0.231, 0.574, 0x9b8e86, Fx.concrete);
          for (let i = -1; i < 2; i++) pot(k, 0.469 * i, 0.21, 0, a, seed + 12123 * i, true);
        });
      }
    }
  }
  if (props.length)
    s.detail(x, z, 139 + l / 2, (k) => {
      for (const p of props) k.local(p.x, p.y, p.z, p.angle, () => p.draw(k));
    });
}
export function roadside(s: Scenery) {
  for (const [a, b] of s.city.ways) {
    line(s, a, b, 11.8, a.z === b.z ? a.z === 34 || a.z === -114 : a.x === -4 || a.x === 226, true);
  }
  for (const { points, width, major } of s.city.streets)
    if (points.length === 2) line(s, points[0], points[1], width, major);
}
