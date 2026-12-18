import { Fx, tone, type Kit, type V } from "./kit";
import { floorSlab, profile, shaft, type Section } from "./skyscrapers";
import { type Block, type Lot, TAU, mix } from "./map";
import { cream, iron, shrub } from "./scenery";
import { rooftop } from "./roofs";
const { PI, sin, cos, min } = Math;
const bronze = 0xc78a46,
  gold = 0xf3b953,
  amber = 0xffd176,
  linen = 0xf2dec2,
  ink = 0x203951,
  zinc = 0x7b91a5,
  steel = 0x425569;
const white = 0xeff9f6,
  green = 0x207971;

type Style = "terraced" | "deco" | "hotel" | "sail" | "gallery" | "frame" | "drum" | "prism";
const plan: Record<string, Style[]> = {
  "6,1": ["terraced", "prism", "hotel", "frame"],
  "6,2": ["gallery", "frame", "terraced", "gallery"],
  "6,3": ["frame", "gallery", "deco", "hotel"],
  "6,4": ["hotel", "sail", "terraced", "gallery"],
  "7,0": ["gallery", "prism", "terraced", "drum"],
  "7,1": ["drum", "gallery", "frame", "terraced"],
  "7,2": ["frame", "terraced", "prism", "gallery"],
  "7,3": ["hotel", "terraced", "frame", "drum"],
  "7,4": ["deco", "gallery", "drum", "terraced"],
  "8,0": ["terraced", "sail", "frame", "hotel"],
  "8,2": ["gallery", "deco", "terraced", "frame"],
  "8,3": ["prism", "frame", "terraced", "drum"],
  "8,4": ["terraced", "prism", "hotel", "sail"],
};
function style(l: Lot, b: Block) {
  const zone = plan[b.i + "," + b.j];
  return zone?.[Number(l.x > b.x) + 2 * Number(l.z > b.z)] ?? "gallery";
}
export function podium(l: Lot, b: Block) {
  return l.style === "office" ? (b.kind === "arcade" ? 4 : l.levels < 11 ? 2 : 3) : l.levels;
}
interface Finish {
  wall: number;
  metal: number;
  glow: number;
  finish: number;
}
const finishes: Record<Style, Finish> = {
  deco: { wall: 0xc2af8c, metal: 0x395b61, glow: amber, finish: linen },
  terraced: { wall: 0x94b7ac, metal: 0x24675f, glow: 0xc6ffba, finish: 0xe2cda7 },
  hotel: { wall: 0x87a9c1, metal: 0x25638e, glow: 0xffb28a, finish: 0xf6eadd },
  drum: { wall: 0x598099, metal: 0x143e65, glow: 0x83ebfa, finish: 0xc1dadc },
  sail: { wall: 0x97c4d3, metal: 0x346f9b, glow: 0x99edff, finish: 0xf1f5ed },
  prism: { wall: 0x7778a5, metal: 0x343758, glow: 0xff83af, finish: 0xabaac5 },
  gallery: { wall: 0x907878, metal: 0x80504c, glow: amber, finish: 0xd7ad7e },
  frame: { wall: 0x6d95b8, metal: 0x1f475b, glow: 0xa6d7ff, finish: 0xd7d7c8 },
};
function outline(k: Kit, p: Section, segments: number, offset: number, width: number, c: number, fx = Fx.paint) {
  const ring = profile({ ...p, w: p.w + offset * 2, d: p.d + offset * 2, radius: p.radius + offset }, segments);
  for (let i = 0; i < ring.length; i++) k.rod(ring[i], ring[(i + 1) % ring.length], width, c, fx, 4, width, false);
}
function rails(k: Kit, p: Section, n: number) {
  const track = profile({ ...p, w: p.w - 0.447, d: p.d - 0.447, radius: p.radius - 0.126 }, n);
  for (let j = 0; j < track.length; j++) {
    const [u, y, v] = track[j],
      [x, , z] = track[(j + 1) % track.length];
    const length = Math.hypot(x - u, z - v);
    k.rod([u, y + 1, v], [x, y + 1, z], 0.064, cream, Fx.chrome, 4, 0.064, false);
    for (let b = 0; b < length; b += 2.361)
      k.post(mix(u, x, b / length), y, mix(v, z, b / length), 0.038, 1.01, steel, Fx.paint, 4);
  }
}
function spire(k: Kit, x: number, y: number, z: number, h: number) {
  k.post(x, y, z, 0.291, h * 0.69, zinc, Fx.paint, 7, 0.163);
  k.post(x, y + h * 0.67, z, 0.139, h * 0.33, white, Fx.paint, 6, 0.051);
  k.post(x, y + h * 0.31, z, 0.467, 0.163, iron, Fx.paint, 7);
  k.post(x, y + h * 0.682, z, 0.24, 0.282, 0xff5329, Fx.neon, 7);
  k.post(x, y + h, z, 0.213, 0.378, 0xff331b, Fx.neon, 8);
}
function beacon(k: Kit, w: number, d: number, long: boolean) {
  const radius = min(w, d) * 0.344;
  for (let i = 0; i < 3; i++) {
    const r = radius * (1 - 0.19 * i);
    k.post(0, 2.311 * i, 0, r, 2.37, i === 0 ? ink : green, Fx.panel, 8, r * 0.964);
    k.post(0, 2.311 * i + 2.221, 0, r + 0.081, 0.214, i === 1 ? amber : gold, i === 1 ? Fx.lamp : Fx.bronze, 8);
    for (let j = 0; j < 8; j++) {
      const a = (TAU * j) / 8;
      k.post(r * sin(a), i * 2.311, r * cos(a), 0.147, 2.441, linen, Fx.panel, 5);
    }
  }
  k.post(0, 6.957, 0, radius * 0.59, 3.911, green, Fx.panel, 8, 0.381);
  for (const d of [-1, 1])
    for (const v of [-1, 1]) k.post(d * 0.861, 6.951, v * 0.861, 0.124, 3.299, amber, Fx.lamp, 6);
  spire(k, 0, 10.742, 0, long ? 10.1 : 4.72);
}
function sail(k: Kit, w: number, d: number, f: Finish, accent: number) {
  const h = 4.301 + 0.467 * w;
  const peak = (x: number) => 1.161 + h * (x / w + 0.5);
  k.local(0, 0, 0, accent % 2 ? PI : 0, () => {
    for (const sign of [-1, 1]) {
      const z = d * 0.378 * sign;
      const edge = (x: number): V => [x, peak(x), z];
      const a = w * 0.392;
      k.quad([-a * sign, 0, z], [a * sign, 0, z], edge(a * sign), edge(-a * sign), f.wall, Fx.glass);
      k.rod(edge(-a), edge(a), 0.312, white, Fx.paint, 6, 0.312, false);
      for (let j = 0; j <= 8; j++) {
        const x = a * (j * 0.25 - 1);
        k.box(x, peak(x) * 0.5, z, 0.201, peak(x), 0.348, j === 8 ? f.glow : f.finish, j === 8 ? Fx.lamp : Fx.paint);
      }
      k.box(a * sign, peak(a * sign) * 0.5, 0, 0.223, peak(a * sign), 2 * Math.abs(z), f.metal, Fx.panel);
      k.rod(edge(-a), [a, 0.44, z + 0.141 * sign], 0.143, f.finish, Fx.chrome, 6);
    }
    const p = (dx: number, dz: number): V => [dx * w * 0.398, peak(dx * w * 0.398), dz * d * 0.379];
    k.quad(p(-1, 1), p(1, 1), p(1, -1), p(-1, -1), f.finish, Fx.panel);
    spire(k, 0.376 * w, peak(0.376 * w), 0.182 * d, 6.823);
  });
}
function terrace(k: Kit, w: number, d: number, pool: boolean, detail: boolean) {
  if (pool) {
    const x = -0.074 * w,
      z = 0.155 * d;
    k.box(x, 0.279, z, 0.612 * w, 0.607, d * 0.33, cream, Fx.tile);
    k.flat(x, 0.593, z, w * 0.585, d * 0.304, 0x48cef1, Fx.pond);
    if (detail) {
      for (let i = -1; i <= 1; i++) {
        const z = d * 0.171 + i * 1.341;
        k.box(w * 0.318, 0.242, z, 1.712, 0.281, 0.716, linen);
        k.box(w * 0.371, 0.631, z, 0.807, 0.12, 0.692, white, Fx.paint, 0, 0, 0.967);
        k.post(-w * 0.409, 0.024, z, 0.055, 0.981, steel, Fx.chrome, 5);
      }
    }
  } else {
    for (const d0 of [-1, 1]) {
      const x = w * 0.284 * d0;
      k.box(x, 0.351, 0, w * 0.082, 0.713, d * 0.761, linen, Fx.stone);
      k.box(x, 0.921, 0, w * 0.078, 0.642, d * 0.75, 0x527237, Fx.leaf);
      if (detail)
        for (let i = 0; i < 4; i++) {
          const z = d * (i - 1.5) * 0.194;
          k.post(x, 0.714, z, 0.107, 1.537, 0x674437, Fx.bark, 5);
          shrub(k, x, 1.633, z, 1.857, 1.626, 1.653);
        }
    }
  }
  if (!detail) {
    k.box(0, 1.28, -d * 0.251, w * 0.321, 2.673, d * 0.167, steel, Fx.panel);
    k.box(0, 2.674, -d * 0.251, w * 0.351, 0.244, d * 0.199, linen, Fx.stone);
    for (let i = -1; i <= 1; i++) {
      const x = (i - 0.32) * w * 0.168;
      k.post(x, 0, -d * 0.081, 0.049, 2.114, steel, Fx.chrome, 6);
      k.post(x, 2.169, -d * 0.081, 1.312, 0.571, i % 2 ? 0xff6e55 : white, Fx.paint, 9, 0.126);
    }
  }
}

function ribs(k: Kit, start: Section, end: Section, form: Style, f: Finish, levels: number) {
  const { w, d, y } = start,
    h = end.y - y;
  for (let i = 0; i < 4; i++) {
    const width = i % 2 ? d : w,
      depth = i % 2 ? w : d;
    const extent = width * 0.5 - start.radius;
    const higher = i % 2 ? end.w : end.d;
    k.local(0, 0, 0, (i * PI) / 2, () => {
      const z = depth / 2 + 0.096;
      if (form === "frame") {
        const n = Math.max(1, Math.round(levels / 4));
        for (let j = 0; j < n; j++) {
          const bottom = y + (h * j) / n,
            top = y + (h * (j + 1)) / n;
          const sign = j % 2 ? -1 : 1;
          k.rod([sign * extent, bottom, z], [-sign * extent, top, z], 0.338, f.finish, Fx.panel, 6, 0.338, false);
          k.rod(
            [sign * extent, bottom, z + 0.213],
            [-sign * extent, top, z + 0.213],
            0.092,
            f.glow,
            Fx.lamp,
            4,
            0.092,
            false,
          );
          if (j > 0) k.box(0, bottom, z, 2 * extent, 0.537, 0.323, f.metal);
        }
        for (const s of [-1, 1]) k.box(s * extent, y + h * 0.5, z, 0.724, h, 0.627, f.finish, Fx.panel);
      } else if (form === "deco" || form === "gallery") {
        const n = Math.max(3, Math.floor(extent / 1.323));
        for (let j = 0; j <= n; j++) {
          const x = extent * ((j / n) * 2 - 1);
          const thick = j === 0 || j === n;
          const rise = form === "deco" ? 0.459 + h * 0.044 : 0;
          k.box(
            x,
            y + (h + rise) * 0.5,
            z,
            thick ? 0.784 : 0.429,
            h + rise,
            thick ? 0.668 : 0.432,
            f.finish,
            Fx.cutStone,
          );
          k.box(
            x,
            y + h * 0.5,
            z + (thick ? 0.341 : 0.222),
            thick ? 0.312 : 0.161,
            h * 0.966,
            0.094,
            thick && form === "deco" ? bronze : f.metal,
            Fx.bronze,
          );
          if (rise)
            k.box(
              x,
              end.y + rise - 0.136,
              z,
              thick ? 0.881 : 0.619,
              0.513,
              thick ? 0.817 : 0.581,
              j % 2 ? gold : f.glow,
              j % 2 ? Fx.bronze : Fx.lamp,
            );
        }
      } else if (form === "sail") {
        for (let j = -2; j <= 2; j++) {
          const x = extent * j * 0.45;
          k.rod(
            [x, y, z],
            [x * (i % 2 ? end.d / d : end.w / w), end.y, higher * 0.5 + 0.11],
            0.262,
            f.finish,
            Fx.panel,
            5,
            0.146,
            false,
          );
        }
      }
    });
  }
}
function floodlit(k: Kit, top: Section, tint: number, wide: boolean, ring: boolean) {
  const r = min(top.w, top.d) * 0.357;
  k.post(0, 0, 0, r, 2.726, ink, Fx.panel, 16, r * 0.987);
  k.post(0, 2.658, 0, r * 1.044, 0.222, tint, Fx.lamp, 16);
  k.post(0, 2.953, 0, r * 0.597, 1.428, zinc, Fx.paint, 12);
  if (ring) {
    const p = (j: number, y: number, w: number): V => [w * sin((TAU * j) / 32), y, w * cos((TAU * j) / 32)];
    for (let j = 0; j < 32; j++) {
      k.rod(p(j, 6.06, r), p(j + 1, 6.06, r), 0.266, tint, Fx.lamp, 6, 0.266, false);
      k.rod(p(j, 5.571, r), p(j + 1, 5.571, r), 0.214, steel, Fx.paint, 6, 0.214, false);
      if (j % 4 === 0) k.rod(p(j, 5.657, r), p(j, 2.527, r * 0.832), 0.177, zinc, Fx.paint, 6);
    }
  }
  if (wide) spire(k, 0, 4.229, 0, ring ? 13.781 : 8.41);
}
export function highRise(k: Kit, l: Lot, b: Block, glass: number, detail = false) {
  const { levels, seed, w, d } = l;
  const form = style(l, b),
    low = podium(l, b);
  const f = finishes[form];
  const h = low * 3.25 + 0.69,
    upper = levels - low;
  const tall = levels >= 18;
  const round = form === "drum" || form === "hotel";
  const n = round ? (form === "drum" ? 4 : 3) : 1;
  const size = min(w, d);
  const pieces =
    form === "prism" ? 3 : form === "terraced" ? Math.min(3, Math.ceil(upper * 0.365)) : form === "deco" ? 3 : 1;
  const wall = tone(f.wall, 0.874 + 0.0417 * (seed % 6));
  const trim = tone(f.metal, 1.014 + 0.09 * (seed % 4));
  const accent = b.kind === "arcade" ? [0xff7167, 0x86fff5, 0xb19bea][seed % 3] : f.glow;
  const floor = (u: number) => h + 3.25 * u + 0.441;
  const band = (i: number, t: number): Section => {
    const step = i / Math.max(1, pieces - 1);
    const phase = t / upper;
    const shrink =
      form === "deco"
        ? 0.394 * step
        : form === "sail"
          ? 0.237 * phase
          : form === "terraced"
            ? 0.379 * step
            : form === "drum"
              ? 0.043 * cos(phase * PI)
              : 0;
    const angle = form === "prism" ? (0.5 - phase) * 0.397 : 0;
    const width = (form === "hotel" ? 0.868 : form === "prism" ? 0.844 : 0.959) - shrink;
    const depth = (form === "hotel" ? 0.869 : form === "prism" ? 0.873 : 0.952) - shrink * 0.817;
    const r =
      form === "drum" ? 0.445 : form === "hotel" ? 0.303 : form === "prism" ? 0.219 : form === "sail" ? 0.139 : 0.067;
    return {
      y: floor(t),
      w: w * width,
      d: d * depth,
      radius: size * r * (1 - shrink),
      x: form === "terraced" ? w * shrink * (seed % 2 ? 0.41 : -0.41) : 0,
      z: form === "terraced" ? d * shrink * 0.27 : 0,
      angle,
    };
  };
  if (!detail) {
    k.box(0, h + 0.102, 0, w + 0.399, 0.438, d + 0.396, trim, Fx.panel);
    k.box(0, h + 0.369, 0, w + 0.668, 0.182, d + 0.642, f.finish, Fx.cutStone);
    k.flat(0, h + 0.467, 0, w - 0.533, d - 0.533, steel, Fx.stone);
  }
  let previous = 0;
  for (let i = 0; i < pieces; i++) {
    const crown = i === pieces - 1;
    const step = form === "deco" ? [0.698, 0.886, 1][i] : (i + 1) / pieces;
    const b = Math.min(upper - (pieces - i - 1), Math.max(previous + 1, Math.round(upper * step)));
    const a = band(i, previous),
      top = band(i, b);
    const floors = b - previous;
    const tint = form === "deco" && i > 0 ? tone(wall, 0.836) : wall;
    const panel = form === "gallery" ? Fx.window + (seed % 16) : glass;
    shaft(
      k,
      a,
      top,
      n,
      floors,
      panel,
      tint,
      trim,
      form === "hotel" ? 3.946 : 4.521,
      detail,
      !detail && form === "prism" ? accent : 0,
    );
    if (!detail) {
      ribs(k, a, top, form, f, floors);
      if (form === "hotel") {
        for (let j = 0; j < floors; j++) {
          const slab = { ...a, y: a.y + j * 3.25 - 0.104 };
          floorSlab(k, slab, 0.269, f.finish, n, Fx.paint, 1.006);
          outline(k, { ...slab, y: slab.y + 0.993 }, n, 0.94, 0.113, trim);
          if ((j + 1) % 4 === 0) outline(k, { ...slab, y: slab.y - 0.121 }, n, 0.992, 0.063, amber, Fx.lamp);
        }
      }
      if (form === "drum") {
        for (let j = 1; j < floors; j += 3) {
          const u = j / floors,
            band = { ...a, y: a.y + 3.25 * j, w: mix(a.w, top.w, u), d: mix(a.d, top.d, u) };
          floorSlab(k, band, 0.398, trim, n, Fx.paint, 0.33);
          outline(k, { ...band, y: band.y + 0.159 }, n, 0.387, 0.103, f.finish);
        }
      }
      const lip = round ? 0.885 : 0.522;
      floorSlab(k, { ...top, y: top.y - 0.216 }, 0.582, f.finish, n, Fx.paint, lip);
      if (form !== "gallery") outline(k, { ...top, y: top.y + 0.043 }, n, lip + 0.063, 0.089, accent, Fx.lamp);
    }
    if (detail && (form === "hotel" || form === "terraced")) rails(k, { ...top, y: top.y + 0.413 }, n);
    k.local(top.x ?? 0, top.y + 0.366, top.z ?? 0, top.angle ?? 0, () => {
      if (!crown) {
        if (form === "terraced" && !detail) {
          const x = (seed % 2 ? -1 : 1) * (top.w / 2 - 1.127);
          k.box(x, 0.346, 0, 1.138, 0.632, top.d * 0.714, linen, Fx.stone);
          k.box(x, 0.919, 0, 1.007, 0.666, top.d * 0.701, 0x50813e, Fx.leaf);
          for (const s of [-1, 0, 1]) shrub(k, x, 1.197, s * top.d * 0.25, 1.811, 1.638, 2.647);
        }
        return;
      }
      if (form === "hotel" || form === "terraced") terrace(k, top.w, top.d, form === "hotel", detail);
      else if (!detail) {
        if (form === "deco") beacon(k, top.w, top.d, tall);
        else if (form === "sail") sail(k, top.w, top.d, f, seed);
        else if (form === "drum" || form === "prism") floodlit(k, top, accent, tall, form === "drum");
        else {
          k.box(0, 1.548, 0, top.w * 0.482, 3.17, top.d * 0.457, trim, Fx.panel);
          k.box(0, 3.213, 0, top.w * 0.497, 0.331, top.d * 0.492, f.finish, Fx.panel);
          if (tall) spire(k, 0, 3.376, 0, 11.187);
        }
      } else if (form === "gallery" || form === "frame") rooftop(k, top.w * 0.971, top.d * 0.945, 0.035, levels, seed);
    });
    previous = b;
  }
}
