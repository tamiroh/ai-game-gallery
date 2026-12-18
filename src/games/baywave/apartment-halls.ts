import { rear } from "./alley-wall";
import { notice } from "./architecture";
import type { Parcel } from "./facades";
import { Fx, type Kit } from "./kit";
import type { StreetLighting } from "./light";
import { height } from "./map";
import { raisedLetters } from "./raised-letters";
import { backStreet, pavementAt } from "./street-level";
import { cream, iron, railColor, vending, wood } from "./scenery";

const copper = 0xc98945;
const frames = [0x39434d, 0x5a3e3b, 0x1c5558, 0x6a5148, 0x30435d, 0x3b5145];
const stones = [0xedd2b4, 0xafc8c4, 0xdec0a1, 0xbcbfc2, 0xa89b90];
const colors = [0xe57b47, 0x329ba0, 0x44699a, 0xb75349, 0xffac42];
const names = ["MARIS", "OPAL", "IRIS", "LOTUS", "CORAL", "ALBA", "JADE", "PEARL", "BREEZE", "LUNA", "GROVE", "DELTA"];
const { PI, max, min, sin, cos } = Math;
function finish(p: Parcel, office: boolean) {
  const f = p.seed;
  return {
    frame: frames[f % frames.length],
    stone: stones[(f >> 3) % 5],
    paint: colors[(f >> 7) % 5],
    glass: Fx.window + (office ? 16 : 0) + (f % 16),
    door: office ? 0 : (f % 2 ? -1 : 1) * p.width * 0.192,
    lit: office ? 0xb2efff : 0xffc488,
  };
}
type Finish = ReturnType<typeof finish>;

export function entranceLights(p: Parcel, office: boolean, lamps: StreetLighting) {
  const s = finish(p, office);
  const shine = (x: number, z: number, r: number, intensity: number) =>
    lamps.lamp(
      p.x + cos(p.angle) * x + sin(p.angle) * z,
      p.z - sin(p.angle) * x + cos(p.angle) * z,
      r,
      s.lit,
      intensity,
    );
  shine(s.door, p.depth * 0.5 + 1.75, 8.516, 0.548);
  for (const d of [-1, 1]) shine(p.width * d * 0.253, -p.depth * 0.5 - 1.411, 6.524, 0.237);
}

function glassDoors(k: Kit, p: Parcel, t: Finish, office: boolean, detail: boolean) {
  const { door: x, frame, stone, lit, paint } = t,
    at = pavementAt(p);
  const h = max(at(x - 1.743, 0.622), at(x + 1.743, 0.622), at(x, 1.036), at(x)) + 0.132;
  const cap = 3.657 - h;
  const low = min(at(x - 1.982, 1.063), at(x + 1.982, 1.063), at(x, 0.33)) - h - 0.137;
  k.local(x, h, 0, 0, () => {
    if (!detail) {
      k.box(0, low / 2, 0.474, 4.012, -low, 1.143, stone, Fx.cutStone);
      k.box(0, 1.476, 0.091, 3.818, 2.941, 0.217, frame, Fx.panel);
      k.front(
        0,
        1.499,
        0.218,
        3.472,
        2.834,
        0xffffff,
        Fx.shop + (p.seed % 8),
        1,
        1,
        0,
        25 + (p.seed % 4) + (office ? 4 : 0),
      );
      k.box(0, 3.007, 0.581, 4.412, 0.272, 1.808, frame, Fx.panel);
      k.box(0, 3.168, 0.581, 4.506, 0.117, 1.907, stone, Fx.cutStone);
      if (cap > 4.386) k.front(0, (3.55 + cap) * 0.5, 0.123, 3.417, cap - 3.681, stone, Fx.window + 19);
      return;
    }
    for (const d of [-1, 1]) {
      k.box(d * 1.829, 1.423, 0.247, 0.253, 2.844, 0.455, stone, Fx.cutStone);
      k.box(d * 1.837, 1.43, 0.473, 0.061, 2.638, 0.022, paint, Fx.chrome);
      k.box(d * 1.459, 1.435, 0.294, 0.113, 2.801, 0.167, frame, Fx.chrome);
      k.box(0.052 * d, 1.409, 0.268, 0.094, 2.838, 0.138, frame, Fx.chrome);
      k.rod([d * 0.263, 0.854, 0.344], [d * 0.263, 1.678, 0.344], 0.038, copper, Fx.chrome);
      for (const y of [0.855, 1.673]) k.box(d * 0.262, y, 0.296, 0.076, 0.078, 0.138, copper, Fx.chrome);
      k.box(d * 0.776, 0.143, 0.257, 1.323, 0.218, 0.063, railColor, Fx.chrome);
      k.box(d * 0.776, 1.149, 0.276, 1.337, 0.049, 0.075, cream);
      k.box(d * 1.716, 2.828, 1.161, 0.368, 0.061, 0.259, lit, Fx.lamp);
    }
    k.flat(0, 0.019, 0.784, 2.653, 0.484, frame, Fx.wicker);
    k.box(0, 2.384, 0.259, 3.481, 0.086, 0.124, frame, Fx.chrome);
    k.box(0, 2.842, 0.881, 2.786, 0.064, 0.193, lit, Fx.lamp);
    k.box(0, 3.031, 1.519, 3.772, 0.523, 0.133, frame, Fx.panel);
    raisedLetters(k, names[p.seed % names.length], 0, 3.035, 1.601, 0.296, cream, 1.045, Fx.lamp);
    k.box(-1.813, 1.367, 0.482, 0.291, 0.508, 0.087, iron);
    k.front(-1.816, 1.46, 0.532, 0.193, 0.157, 0x58c6da, Fx.glass);
    for (let i = -1; i <= 1; i++)
      k.box(-1.811 + 0.061 * i, 1.273, 0.539, 0.031, 0.082, 0.033, i === 0 ? lit : cream, Fx.lamp);
    if (cap > 5.09) {
      for (let i = -2; i <= 2; i++) k.box(i * 0.537, (cap + 3.371) * 0.5, 0.184, 0.079, cap - 3.387, 0.124, frame);
    }
  });
}
function cornice(k: Kit, x: number, y: number, z: number, w: number, t: Finish, flowers: boolean) {
  k.box(x, y, z, w, 0.163, 0.328, t.frame, Fx.panel);
  k.box(x, y + 0.087, z, w + 0.028, 0.066, 0.388, t.stone, Fx.cutStone);
  if (!flowers) return;
  const num = max(2, Math.ceil(w / 0.72));
  k.box(x, y + 0.258, z + 0.062, w * 0.956, 0.346, 0.381, wood, Fx.woodgrain);
  k.box(x, y + 0.413, z + 0.067, w * 0.987, 0.081, 0.407, copper, Fx.chrome);
  for (let i = 0; i < num; i++) {
    const u = x + ((i - (num - 1) / 2) * w * 0.851) / num;
    k.oval(
      u,
      y + 0.447 + 0.081 * Math.sin(x + i),
      z + 0.073,
      0.739,
      0.399,
      0.373,
      i % 2 ? 0x48753b : 0x6b993f,
      Fx.leaf,
      6,
      4,
      0.059,
      0,
      i,
    );
    if (i % 2) k.oval(u + 0.103, y + 0.603, z + 0.213, 0.216, 0.183, 0.188, i % 3 ? 0xea6969 : 0xffc741, Fx.leaf, 6, 4);
  }
}
function casements(k: Kit, span: number, t: Finish, base: number, tag: number, store: boolean, detail: boolean) {
  const { frame, stone, glass } = t;
  const h = store ? 2.751 : 2.467;
  const mid = base + (store ? 1.639 : 1.893);
  const top = mid + h * 0.5,
    bottom = mid - h * 0.5;
  if (!detail) {
    if (store) k.front(0, mid, 0.094, span, h, 0xffffff, Fx.shop + (tag % 8), 1, 1, 0, 1 + (tag % 24));
    else k.front(0, mid, 0.063, span, h, stone, glass, 1, 1, tag % 9);
    if (base < -2.092) k.front(0, (top + 3.747) * 0.5, 0.088, span, 3.461 - top, stone, glass);
    return;
  }
  for (const d of [-1, 1]) {
    k.box(d * span * 0.477, mid, 0.103, 0.134, h + 0.154, 0.207, frame, Fx.panel);
    if (store) k.box((d * span) / 6, mid, 0.164, 0.085, h + 0.081, 0.177, frame);
  }
  if (!store) {
    k.box(0, mid, 0.119, 0.098, h, 0.173, frame);
    k.box(0, mid + 0.466, 0.139, span * 0.969, 0.069, 0.196, frame);
  }
  k.box(0, top, 0.134, span + 0.036, 0.131, 0.312, stone, Fx.cutStone);
  cornice(k, 0, bottom, 0.152, span + 0.078, t, !store && tag % 3 !== 2);
  if (store) k.box(0, top - 0.099, 0.23, span - 0.203, 0.056, 0.099, t.lit, Fx.lamp);
  if (base < -0.965) {
    k.box(0, 3.431, 0.124, span, 0.127, 0.275, frame, Fx.panel);
    if (base > -2.092)
      for (let j = -2; j <= 2; j++) k.box(span * j * 0.17, top * 0.5 + 1.717, 0.132, 0.071, 3.36 - top, 0.168, frame);
  }
}
function front(k: Kit, p: Parcel, t: Finish, office: boolean, detail: boolean) {
  const at = pavementAt(p);
  glassDoors(k, p, t, office, detail);
  for (const d of [-1, 1]) {
    const start = t.door + d * 2.271,
      end = d * (p.width * 0.5 - 0.399);
    const count = max(1, Math.round(Math.abs(end - start) / (office ? 5.153 : 3.911)));
    const slot = (end - start) / count;
    for (let i = 0; i < count; i++) {
      const x = start + (i + 0.5) * slot,
        b = Math.abs(slot) * 0.459;
      const y = max(at(x - b, 0.11), at(x + b, 0.11)) + 0.097;
      k.local(x, 0, 0, 0, () => casements(k, b * 2, t, y, p.seed + i + (d + 1) * 3, office, detail));
    }
    if (detail) {
      const sign = t.door === 0 ? -1 : Math.sign(-t.door);
      if (d !== sign || p.seed % 7 < 4) continue;
      const x = p.width * 0.379 * d,
        z = 0.247;
      const y = max(at(x - 0.661, z + 0.397), at(x + 0.661, z + 0.397), at(x, z)) + 0.053;
      const low = min(at(x - 0.67, z + 0.72), at(x + 0.67, z + 0.72), at(x, z - 0.331)) - 0.079;
      k.box(x, (y + low) * 0.5, z, 1.487, y - low, 0.883, t.stone, Fx.stone);
      vending(k, x, y, z, 0, p.seed % 2 === 0);
    }
  }
}
function sideWindows(k: Kit, p: Parcel, s: Finish, office: boolean, d: number, detail: boolean) {
  const angle = p.angle + (PI / 2) * d;
  const right = p.width / 2 + 0.183;
  const at = (u: number, v = 0) =>
    height(p.x + cos(angle) * u + sin(angle) * (right + v), p.z - sin(angle) * u + cos(angle) * (right + v)) - p.y;
  const end = p.depth * 0.5;
  for (const side of [-1, 1]) {
    const count = end < 8 ? 1 : 2;
    const limit = end * 0.252;
    const span = (end - 0.45 - limit) / count;
    for (let i = 0; i < count; i++) {
      const u = side * (limit + (i + 0.5) * span);
      const w = span - 0.238,
        base = max(at(u - w * 0.48), at(u + w * 0.48)) + 0.036;
      k.local(u, 0, 0, 0, () =>
        casements(k, w, s, base, p.seed + d + side + 4 + i, office && p.seed % 3 === 2, detail),
      );
    }
  }
  const w = end * 0.344;
  const h = max(at(-0.47 * w, 0.31), at(0.47 * w, 0.31), at(0, 0.31)) + 0.059;
  if (!detail) {
    k.front(0, 1.857 + h / 2, 0.245, w, 3.562 - h, s.frame, Fx.panel);
    k.front(0, h + 1.748, 0.253, w * 0.67, 1.831, s.stone, Fx.shutter);
    return;
  }
  for (const a of [-1, 1]) {
    k.box(a * w * 0.451, 1.963 + h / 2, 0.281, 0.103, 3.713 - h, 0.227, s.stone, Fx.chrome);
    k.box(a * w * 0.343, h + 1.764, 0.33, 0.057, 1.946, 0.126, s.frame);
  }
  k.box(0, h + 2.587, 0.313, w * 0.857, 0.085, 0.266, s.stone, Fx.cutStone);
  k.box(0, h + 1.765, 0.316, w * 0.843, 0.062, 0.159, s.frame, Fx.panel);
  notice(k, 0, h + 1.823, 0.42, 1.332, 0.633, p.seed % 2 === 0 ? 5 : 27);
  if (h < -1.171) {
    for (let j = 0; j < 5; j++) k.box(0, 2.741 - j * 0.227, 0.313, w * 0.683, 0.156, 0.151, s.frame, Fx.panel);
  }
}
export function entranceLevel(k: Kit, p: Parcel, office: boolean, detail: boolean) {
  const t = finish(p, office),
    f = p.depth * 0.5 + 0.162;
  k.local(0, 0, f, 0, () => front(k, p, t, office, detail));
  k.local(0, 0, -f, PI, () => {
    if (!office) backStreet(k, p, t.stone, t.paint, t.glass, detail);
    else rear(k, p.width, p.seed, p.seed % 24, detail ? "detail" : "base", p.zone);
  });
  for (const d of [-1, 1])
    k.local(d * (p.width * 0.5 + 0.183), 0, 0, (d * PI) / 2, () => sideWindows(k, p, t, office, d, detail));
}
