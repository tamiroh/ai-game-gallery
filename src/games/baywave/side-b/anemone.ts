import { type Stage, Ink, pose, fade } from "./stage";
import { type Kit, type V } from "../kit";
import { ink, ivory, butter } from "./relics";
import { TAU, wrap, dice } from "../map";
import { Ensemble } from "./ensemble";
import type { Matrix4 } from "three";

const { sin, cos, PI, hypot, min } = Math;
const leaf = 0x239372,
  shade = 0x115352,
  coral = 0xff7449,
  rose = 0xf85585;
const dyes = [0xff82b7, 0xffd254, 0x7affe4];
function blossom(k: Kit, color: number) {
  for (let i = 0; i < 9; i++) {
    const a = (TAU * i) / 9;
    k.oval(0.534 * sin(a), 0.534 * cos(a), 0, 0.471, 0.862, 0.192, color, Ink.porcelain, 7, 4, 0.214, 0, -a, 0.578);
  }
  k.oval(0, 0, -0.124, 1.16, 1.161, 0.355, shade, Ink.blades, 10, 5);
  k.oval(0, 0, 0.122, 0.957, 0.957, 0.443, ivory, Ink.luminous, 18, 8);
  for (const d of [-1, 1]) {
    k.oval(0.19 * d, 0.116, 0.309, 0.091, 0.161, 0.069, ink, Ink.black, 8, 5);
    k.oval(0.263 * d, -0.031, 0.294, 0.164, 0.068, 0.036, coral, Ink.porcelain, 7, 4);
  }
  k.oval(0, -0.133, 0.346, 0.137, 0.141, 0.071, ink, Ink.black, 8, 4);
}

function foliage(k: Kit) {
  for (let i = 0; i < 8; i++) {
    const h = 0.621 + 0.146 * i;
    const a = i * 2.469;
    const leafTip = (u: number, v: number): V => {
      const r = v * (0.934 + 0.281 * sin(a));
      const wave = 0.071 + 0.927 * sin(v * PI) ** 0.61;
      const w = (u - 0.5) * wave * 0.62;
      return [r * cos(a) + w * sin(a), h * v + 0.421 * wave + 0.324 * Math.abs(w), r * sin(a) - w * cos(a)];
    };
    k.sheet(2, 4, leafTip, (u) => (u < 0.5 || i % 2 ? leaf : shade), Ink.blades);
  }
}
export function anemone(s: Stage, x: number, z: number) {
  const k = s.k;
  const plants: Matrix4[] = [];
  const batch = dyes.map((dye) => new Ensemble(s, 8, (k) => blossom(k, dye)).noShadow());
  const stems = new Ensemble(s, 20, (k) => k.post(0, 0, 0, 1, 1, shade, Ink.lacquer, 6)).noShadow();
  const pollen = new Ensemble(s, 96, (k) => k.oval(0, 0, 0, 1, 1, 1, butter, Ink.neon, 5, 3)).noShadow();
  const r = dice(6847);
  const rows: { x: number; z: number; y: number; yaw: number; base: number; n: number; size: number; sung: boolean }[] =
    [];
  for (const side of [-1, 1])
    for (const dir of [-1, 1]) {
      const u = x + side * 4.141,
        w = z + dir * 8.031;
      k.box(u, 0.441, w, 2.644, 0.571, 11.307, shade, Ink.bricks);
      k.box(u, 0.733, w, 2.821, 0.227, 11.531, 0xc97045, Ink.lacquer);
      k.box(u, 0.871, w, 2.517, 0.123, 11.373, 0x492234, Ink.bark);
      for (const d of [-1, 1]) {
        k.box(u + 1.424 * d, 0.624, w, 0.047, 0.074, 11.514, 0xbfffab, Ink.neon);
        k.box(u, 0.624, w + 5.723 * d, 2.793, 0.088, 0.069, 0xbfffab, Ink.neon);
      }
      s.wall(u, w, 2.819, 11.531);
      s.hum(u, w, 12.981, dir > 0 ? 48 : 53, side === dir ? "reed" : "breath", 0.379);
      s.light(u - side * 1.86, 2.794, w, 9.481, side === dir ? rose : 0x8bf7b4, 2.893);
      for (let i = 0; i < 5; i++) {
        const v = w + (i - 2) * 2.237;
        const xx = u + 0.238 * side * (i % 2 ? -1 : 1);
        plants.push(pose(u + 0.436 * side, 0.85, v, r() * TAU, 0.757 + r() * 0.489));
        const n = rows.length;
        const size = 0.77 + 0.33 * r();
        const h = 2.28 + (i % 2 === 0 ? 0.429 : 0.825) + r() * 0.563;
        for (const d of [-1, 1]) {
          k.oval(
            xx + 0.16 * d,
            1.396 + 0.431 * (d + 1) * 0.5,
            v,
            0.67,
            0.152,
            0.29,
            leaf,
            Ink.blades,
            7,
            5,
            0,
            0.19 * d,
            0.739 * d,
          );
        }
        rows.push({ x: xx, z: v, y: h, yaw: (-side * PI) / 2, base: (-side * PI) / 2, n, size, sung: false });
      }
    }
  s.flush();
  s.copies(foliage, plants).layers.set(1);
  let resting = false;
  const melody = [0, 4, 7, 11, 12, 7, 4, 9, 12, 16, 19, 14, 11, 7, 5, 12];
  let last = -4;
  s.each((a) => {
    const d = hypot(a.p.x - x, a.p.z - z);
    if (d >= 79 && resting) return;
    resting = d >= 79;
    for (const f of rows) {
      const dx = a.p.x - f.x,
        dz = a.p.z - f.z;
      const range = hypot(dx, dz);
      const near = fade(7.649, 2.152, range);
      const drift = sin(1.793 * a.t + f.n * 8.24) * a.motion * fade(78, 48, d);
      const y = f.y + drift * 0.094;
      const xx = f.x + 0.229 * near * sin(f.base),
        zz = f.z - 0.117 * drift;
      const facing = Math.atan2(dx, dz);
      const aim = f.base + wrap(facing - f.base) * near;
      f.yaw += wrap(aim - f.yaw) * min(1, a.dt * 2.619);
      const pulse = 1 + near * 0.029 * sin(a.t * 8.314 + f.n);
      const size = pulse * f.size;
      const dip = 0.115 + 0.387 * near + 0.052 * drift;
      batch[f.n % 3].put(xx, y, zz, size, size, size, f.yaw, dip, 0.092 * drift + 0.079 * sin(f.n * 7.1));
      stems.limb([f.x, 0.91, f.z], [xx, y, zz], 0.068 * f.size);
      if (!f.sung && range < 4.856 && a.t - last > 0.346) {
        last = a.t;
        f.sung = true;
        a.sound("vowel", f.x, f.z, 2 ** ((melody[f.n % melody.length] - 10) / 12), 0.436);
      } else if (range > 8.341) f.sung = false;
    }
    if (d < 42)
      for (let j = 0; j < 96; j++) {
        const t = (a.t * (0.069 + 0.043 * sin(j)) + 0.6931 * j) % 1;
        const xx = x + 3.979 * sin(j * 3.537) + 0.301 * sin(a.t + j * 5.31);
        const y = 0.274 + 6.158 * t;
        const v = z + 13.492 * cos(j * 1.187) + 0.562 * cos(a.t + j);
        pollen.put(xx, y, v, sin(PI * t) * 0.059);
      }
    for (const set of batch) set.flush();
    stems.flush();
    pollen.flush();
  });
}
