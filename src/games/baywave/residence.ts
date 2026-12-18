import { drying } from "./cloth";
import type { Parcel } from "./facades";
import { roofRise } from "./roofs";
import { pot } from "./architecture";
import { Fx, tone, type Kit } from "./kit";
import { height, type Block, type Lot } from "./map";
import { cream, iron, type Scenery } from "./scenery";

const { cos, sin, PI, max, min } = Math;
const brass = 0xe3a25c,
  trim = 0x69403b;
const doors = [0x923941, 0x385670, 0x13756d, 0x605d42, 0xca8543, 0x484159];

export function residential(b: Block) {
  return b.kind === "hills" || b.kind === "homes";
}
function porch(k: Kit, at: (x: number, z?: number) => number, seed: number, roof: number, detail: boolean) {
  const color = doors[seed % doors.length],
    wood = seed % 4 === 0 ? 0x4c3842 : trim;
  const sill = max(at(-0.862, 0.106), at(0.862, 0.106), at(0, 1.03)) + 0.133;
  const cap = sill + 2.627;
  const floor = min(at(-1.039, 1.507), at(1.039, 1.507), at(0)) - 0.137;
  if (!detail) {
    k.box(0, (sill + floor) * 0.5, 0.562, 2.062, sill - floor, 1.207, 0x978e81, Fx.cutStone);
    k.box(0, sill + 1.228, 0.091, 1.961, 2.465, 0.162, wood, Fx.woodgrain);
    k.box(0, sill + 1.153, 0.189, 1.391, 2.311, 0.12, color, Fx.siding);
    k.box(0, cap + 0.11, 0.758, 3.659, 0.225, 1.754, roof, Fx.roof, 0.109);
    k.box(0, cap - 0.107, 1.491, 3.456, 0.149, 0.123, wood);
    for (const d of [-1, 1]) {
      const x = d * 1.542,
        y = at(x, 1.491) - 0.056;
      k.box(x, (cap + y) * 0.5, 1.491, 0.133, cap - y, 0.131, wood);
    }
    return;
  }
  for (let j = 0; j < 2; j++) {
    const top = sill - 0.142 * (j + 1),
      z = 1.308 + j * 0.303;
    if (top < floor + 0.01) break;
    k.box(0, (top + floor) * 0.5, z, 2.036, top - floor, 0.324, 0xb6ac96, Fx.stone);
    k.flat(0, top + 0.013, z, 2.059, 0.322, 0xcbbfa5, Fx.tile);
  }
  k.flat(0, sill + 0.011, 0.752, 1.278, 0.655, 0x5d625e, Fx.wicker);
  for (const d of [-1, 1]) {
    const x = d * 1.542,
      y = at(x, 1.491);
    k.box(x, y + 0.174, 1.491, 0.173, 0.405, 0.166, 0x93837d, Fx.cutStone);
    k.box(d * 0.812, sill + 1.273, 0.178, 0.182, 2.079, 0.123, 0x89b4bc, Fx.glass);
    k.box(d * 1.273, cap - 0.056, 0.789, 0.114, 0.139, 1.388, wood);
    k.box(d * 0.467, sill + 1.433, 0.254, 0.09, 1.425, 0.059, brass);
  }
  k.front(0, sill + 1.531, 0.254, 0.822, 1.114, 0x6c929a, Fx.glass);
  for (const y of [0.97, 1.532, 2.108]) k.box(0, sill + y, 0.279, 0.919, 0.051, 0.067, wood);
  k.box(0.495, sill + 1.065, 0.31, 0.089, 0.353, 0.094, brass, Fx.chrome);
  k.box(0.374, sill + 1.119, 0.371, 0.257, 0.056, 0.062, brass, Fx.chrome);
  k.box(1.249, sill + 1.83, 0.144, 0.261, 0.483, 0.282, iron);
  k.box(1.249, sill + 1.835, 0.179, 0.292, 0.353, 0.287, 0xffd188, Fx.lamp);
  k.box(-1.362, sill + 1.579, 0.106, 0.517, 0.254, 0.12, wood);
  for (let i = 0; i < 4; i++) {
    const dx = -1.516 + i * 0.098;
    k.box(dx, sill + 1.578, 0.173, 0.049, 0.083 + 0.041 * ((seed + i) % 3), 0.016, cream);
  }
  const box = 1.956;
  const y = at(box, 0.952);
  k.post(box, y - 0.096, 0.952, 0.069, 1.174, iron, Fx.paint, 6);
  k.box(box, y + 1.041, 0.952, 0.637, 0.409, 0.359, seed % 4 ? 0xd84132 : color, Fx.panel);
  k.box(box, y + 1.259, 0.952, 0.708, 0.081, 0.471, iron, Fx.panel, 0.083);
  k.front(box, y + 1.112, 1.141, 0.462, 0.061, 0x362c35);
  k.front(box, y + 0.952, 1.142, 0.251, 0.086, cream);
  if (seed % 3) pot(k, -1.948, at(-1.948, 0.747), 0.747, 1.06, seed, true);
}
function sillBox(k: Kit, x: number, y: number, w: number, c: number, id: number) {
  k.box(x, y - 0.157, 0.289, w, 0.362, 0.507, c, Fx.woodgrain);
  k.box(x, y - 0.069, 0.294, w + 0.066, 0.077, 0.539, 0xce9565);
  const n = Math.floor(w / 0.241);
  for (let j = 0; j < n; j++) {
    const a = x + w * ((j + 0.5) / n - 0.5);
    k.oval(a, y + 0.051, 0.268, 0.366, 0.374, 0.413, j % 2 ? 0x619347 : 0x48552d, Fx.leaf, 5, 3);
    if (j % 4 === 0) continue;
    const dye = [0xff6081, 0xf1a63f, 0xf4dcb9, 0xdf4681][(id + j) % 4];
    k.oval(a + 0.048, y + 0.204, 0.332, 0.154, 0.135, 0.162, dye, Fx.leaf, 5, 3);
  }
}
function windowBay(
  k: Kit,
  x: number,
  street: number,
  w: number,
  paint: number,
  seed: number,
  facade: number,
  detail: boolean,
) {
  const frame = seed % 3 ? cream : iron;
  const y = street + 1.831;
  if (!detail) {
    k.front(x, y, 0.061, w, 2.738, paint, facade, 1);
    if (street < -3.118) k.front(x, y + 2.994, 0.069, w * 0.846, 2.742, paint, facade, 1, 1, 2, 1);
    return;
  }
  const h = facade % 8 === 5 ? 0.967 : 0.731;
  const shutter = seed % 5 === 0,
    flower = seed % 3 === 2;
  k.box(x, y + h + 0.102, 0.133, w + 0.082, 0.113, 0.275, frame);
  k.box(x, y - h - 0.091, 0.152, w + 0.053, 0.107, 0.318, frame);
  const extent = w * (facade % 8 === 4 ? 0.409 : 0.451);
  for (const d of [-1, 1]) {
    k.box(x + extent * d, y, 0.114, 0.096, h * 2 + 0.16, 0.14, frame);
    if (shutter) {
      const offset = x + d * (extent + 0.271);
      k.box(offset, y, 0.127, 0.412, h * 2 + 0.184, 0.155, doors[seed % 6], Fx.siding);
      for (const dir of [-1, 1]) k.box(offset, y + dir * h * 0.696, 0.218, 0.419, 0.087, 0.044, trim);
    }
  }
  k.box(x, y, 0.142, 0.134, h * 2 + 0.14, 0.192, frame);
  if (flower) sillBox(k, x, y - h - 0.126, w * 0.676, trim, seed);
  else if (seed % 2) {
    k.box(x, y + h + 0.157, 0.329, w + 0.12, 0.127, 0.682, doors[seed % 6], Fx.siding, 0.234);
    k.box(x, y + h + 0.038, 0.649, w + 0.148, 0.146, 0.104, doors[seed % 6]);
  }
}
function clothes(k: Kit, width: number, seed: number) {
  const w = width * 0.469;
  const paint = doors[(seed + 4) % 6];
  k.box(0, 4.072, 0.642, w, 0.149, 1.377, 0xab8a6a, Fx.deck);
  k.box(0, 4.669, 1.281, w, 0.086, 0.082, paint);
  k.box(0, 4.302, 1.273, w, 0.251, 0.086, paint, Fx.panel);
  const n = Math.round(w / 0.412);
  for (let j = 0; j <= n; j++) k.box(w * (j / n - 0.5), 4.479, 1.277, 0.057, 0.479, 0.062, paint);
  for (const d of [-1, 1]) {
    for (const v of [0.121, 1.218]) k.box(d * (w * 0.5 - 0.089), 4.426, v, 0.073, 0.633, 0.082, paint);
    k.box(d * (w * 0.5 - 0.089), 4.672, 0.659, 0.088, 0.078, 1.26, paint);
    k.box(d * (w * 0.5 - 0.158), 5.197, 0.943, 0.048, 2.194, 0.053, iron);
    k.box(d * (w * 0.5 - 0.158), 6.255, 0.524, 0.048, 0.047, 1.045, iron);
  }
  k.box(0, 6.238, 0.964, w - 0.194, 0.036, 0.038, iron);
  if (seed % 4 === 1) return;
  for (let i = 0; i < 4; i++) {
    const dye = [0x68b2ce, 0xffeca6, 0xe4d5ed, 0xe76764, cream, 0x677bae][(i + seed) % 6];
    const a = (i - 1.5) * w * 0.21,
      h = 1.125 + 0.159 * Math.cos(i + seed);
    const x = a + 0.107 * Math.sin(6.1 * i + 0.071 * seed);
    const shirt = (i + seed) % 2;
    if (shirt) {
      k.box(x, 6.113, 0.966, 0.034, 0.215, 0.035, iron);
    } else for (const d of [-1, 1]) k.box(x + 0.295 * d, 6.241, 0.968, 0.049, 0.139, 0.093, brass);
    const top = shirt ? 6.07 : 6.249;
    drying(k, x, top, 0.955, shirt ? 0.709 : 0.726, h, dye, !!shirt);
  }
}

export function upperPorch(k: Kit, p: Parcel, roof: number, detail: boolean) {
  const { seed, width: w, depth, floors } = p;
  const kind = seed % 11;
  if (kind >= 7) return;
  const screen = kind === 1 || kind === 3;
  const width = kind < 2 ? w * 0.764 : w * 0.383;
  const x = kind < 2 ? 0 : w * 0.228 * (seed % 2 === 1 ? 1 : -1);
  const a = kind < 2 || floors === 2 ? 0 : seed % 2;
  const y = 3.466 + a * 3.529;
  const trim = kind === 6 ? 0xe9cd98 : seed % 3 === 1 ? 0xe5ded2 : doors[(seed + 4) % 6];
  const back = depth / 2;
  k.local(x, y, back, 0, () => {
    if (kind === 6) {
      if (!detail) return;
      for (let i = 0; i < 4; i++) {
        const z = 0.051 + i * 0.176;
        k.box(0, 2.988 - i * 0.077, z, width + 0.432, 0.061, 0.168, roof, Fx.siding, 0.238);
      }
      for (const d of [-1, 1])
        k.rod([d * width * 0.448, 2.353, 0.017], [d * width * 0.448, 2.776, 0.532], 0.069, cream, Fx.woodgrain, 5);
      return;
    }
    const depth = kind === 5 ? 0.764 : 1.171;
    const solid = screen || kind === 4;
    if (!detail) {
      k.box(0, -0.039, depth * 0.5, width, 0.171, depth + 0.091, 0xaf967b, Fx.deck);
      k.box(0, 0.491, depth, width, 0.876, 0.138, solid ? trim : 0x80b2c1, solid ? Fx.siding : Fx.glass);
      k.box(0, 0.948, depth, width + 0.162, 0.124, 0.222, trim, Fx.panel);
      return;
    }
    const n = Math.ceil(width / (screen ? 0.237 : 1.296));
    for (let i = 0; i <= n; i++) {
      const dx = (i / n - 0.5) * (width - 0.136);
      k.box(dx, 0.422, depth + 0.036, 0.069, 1.022, 0.131, screen ? roof : iron, Fx.panel);
    }
    for (const side of [-1, 1]) {
      const edge = side * (width * 0.5 - 0.071);
      k.box(edge, 0.921, depth * 0.493, 0.111, 0.131, depth, trim, Fx.panel);
      k.box(
        edge,
        0.433,
        depth * 0.494,
        0.069,
        0.803,
        depth - 0.062,
        solid ? trim : 0x70a6ad,
        solid ? Fx.siding : Fx.glass,
      );
      k.rod([edge, -0.408, 0.131], [edge, -0.107, depth * 0.823], 0.066, roof, Fx.woodgrain, 6);
    }
    if (kind === 0 || kind === 3) {
      for (const side of [-1, 1])
        k.box(width * side * 0.483, 1.483, depth - 0.022, 0.088, 3.061, 0.093, trim, Fx.panel);
      k.box(0, 3.032, depth * 0.58, width + 0.302, 0.126, depth * 1.314, roof, Fx.roof, 0.146);
      k.box(0, 2.903, depth * 1.205, width + 0.36, 0.155, 0.085, trim);
    }
    if (seed % 3 !== 1)
      k.local(0, 0, depth - 0.095, 0, () => sillBox(k, width * 0.167, 0.986, width * 0.344, 0x755044, seed));
  });
}

export function gableWindows(
  k: Kit,
  p: Parcel,
  side: number,
  paint: number,
  roof: number,
  glass: number,
  detail: boolean,
) {
  const { x, z, angle, width, depth: d, seed, y } = p;
  const a = angle + (side * PI) / 2;
  const u = cos(a),
    v = sin(a);
  const street = (t: number) =>
    height(x + u * t + v * (width * 0.5 + 0.121), z - v * t + u * (width * 0.5 + 0.121)) - y;
  const style = (seed + side * 5) % 7;
  const trim = style < 2 ? 0xe4d2ae : style < 4 ? 0x6b4c39 : roof;
  const columns = d > 13.7 ? 3 : 2;
  const w = (d - 0.653) / columns;
  const half = min(1.854, w * 0.36);
  const edge = 3.171;
  for (let i = 0; i < columns; i++) {
    const dx = (i + 0.5 - columns / 2) * w;
    const at = max(street(dx - half), street(dx + half), street(dx));
    const tint = tone(paint, style % 2 ? 0.782 : 0.89);
    const serial = seed + i * 13 + side * 17;
    const floor = min(at + 0.241, edge - 2.806);
    const n = 1 + Math.floor(Math.max(0, (edge - at - 2.681) / 2.872));
    const cell = min(3.482, (edge - at) / n);
    if (!detail) {
      k.front(dx, at - 0.137, 0.007, w + 0.005, 1.314, tint, style % 3 === 1 ? Fx.brick : Fx.cutStone);
      if (n > 1) k.front(dx, at + cell, 0.018, w + 0.011, 0.227, trim, Fx.woodgrain);
    }
    for (let j = 0; j < n; j++) {
      const fitted = serial % 5 === 1 && j === 0;
      const bay = half * (fitted ? 0.761 : 1),
        h = fitted ? 0.633 : cell * 0.897;
      const cy = at + (j + 0.551) * cell + (fitted ? 0.524 : 0);
      if (!detail) {
        k.front(dx, cy, 0.031, bay * 2, h, paint, glass, 1, 1, i + side, j);
        continue;
      }
      const glassH = h * (glass % 8 === 5 ? 0.353 : 0.261);
      const sill = cy - glassH - 0.075,
        cap = cy + glassH + 0.045;
      k.box(dx, sill, 0.105, 2 * bay + 0.094, 0.144, 0.267, 0xd5c1ac, Fx.cutStone);
      k.box(dx, cap, 0.059, 2 * bay + 0.177, 0.124, 0.143, trim);
      k.box(dx, cy, 0.067, 0.089, 2 * glassH, 0.081, trim);
      if (!fitted && serial % 4 === 2 && j === 0) sillBox(k, dx, sill - 0.072, 1.447 * bay, trim, serial);
      if (!j && serial % 3 === 1) {
        for (const sign of [-1, 1])
          k.box(dx + sign * bay, cy, 0.103, 0.419, 2 * glassH + 0.043, 0.176, doors[serial % 6], Fx.shutter);
      }
      if (serial % 4 === 3) {
        k.box(dx, cap + 0.057, 0.274, 2 * bay + 0.213, 0.099, 0.617, roof, Fx.roof, 0.221);
        k.box(dx, cap - 0.034, 0.546, 2 * bay + 0.197, 0.086, 0.066, trim);
      }
      if (!j && serial % 7 === 3) {
        const vent = dx - bay * 0.52;
        k.box(vent, floor + 0.237, 0.103, 0.817, 0.291, 0.172, iron, Fx.panel);
        for (let i = -1; i <= 1; i++)
          k.box(vent, floor + 0.237 + i * 0.074, 0.206, 0.69, 0.035, 0.057, 0xa19689, Fx.panel, 0.411);
      }
    }
  }
  if (!detail) return;
  const eave = p.floors * 3.282 + 0.697;
  const base = street((d / 2 - 0.286) * Math.sign(side));
  const pipe = (d / 2 - 0.286) * Math.sign(side);
  k.post(pipe, base - 0.163, 0.121, 0.089, eave - base + 0.163, 0x625353, Fx.chrome, 6);
  for (let t = base + 0.477; t < eave; t += 2.28) k.post(pipe, t, 0.121, 0.113, 0.123, 0xddba8c, Fx.chrome, 7);
  for (const sign of [-1, 1]) {
    const a = sign * (d / 2 - 0.056);
    const ground = street(a) - 0.173;
    k.box(a, (eave + ground) / 2, 0.028, 0.192, eave - ground, 0.17, trim, Fx.woodgrain);
  }
  const vhigh = roofRise(d, seed);
  const span = min(d * 0.197, 2.476);
  k.box(0, eave + vhigh * 0.369, 0.03, span, 0.785, 0.114, roof, Fx.woodgrain);
  for (let j = -2; j <= 2; j++)
    k.box(0, eave + vhigh * 0.369 + 0.131 * j, 0.103, span - 0.18, 0.073, 0.126, cream, Fx.woodgrain, 0.37);
}

export function doorPosition({ entrance, seed, width }: Parcel) {
  return entrance ?? (seed % 5 < 2 && width > 9.656 ? 0 : width * 0.257 * (seed % 2 ? -1 : 1));
}
export function cottageFront(k: Kit, p: Parcel, paint: number, roof: number, glass: number, detail: boolean) {
  const { x, z, y, angle, depth, width: w, seed } = p;
  const u = cos(angle),
    v = sin(angle);
  const street = (a: number, b = 0) => height(x + u * a + v * (depth / 2 + b), z - v * a + u * (depth / 2 + b)) - y;
  const door = doorPosition(p),
    centered = door === 0;
  const sign = centered ? (seed % 2 ? -1 : 1) : Math.sign(door);
  const count = w > 10.16 || centered ? 2 : 1;
  for (let j = 0; j < count; j++) {
    const q = centered ? (j ? 0.314 : -0.314) : count === 1 ? -0.211 * sign : -0.313 * sign * j;
    const a = q * w;
    const span = min(count === 1 ? 0.363 : 0.228, 3.373 / w) * w;
    const floor = max(street(a - span * 0.43), street(a + span * 0.43));
    windowBay(k, a, floor, span, paint, seed + j + 61, glass, detail);
  }
  const at = (a: number, b = 0) => street(a + door, b);
  const bottom = min(at(-0.971, 1.024), at(0.971, 1.024), at(0)) - 0.196;
  const level = max(at(-0.789, 0.312), at(0.789, 0.312), at(0, 0.962)) + 0.138;
  const shade = doors[seed % doors.length];
  const frame = seed % 5 ? trim : iron;
  const width = w > 11.322 ? 2.862 : 2.175;
  k.local(door, level, 0, 0, () => {
    if (!detail) {
      k.box(0, (bottom - level) * 0.5, 0.411, 1.945, level - bottom, 0.954, 0xab9e8b, Fx.cutStone);
      k.box(0, 1.239, 0.104, 1.821, 2.521, 0.175, frame, Fx.woodgrain);
      k.box(0, 1.182, 0.198, 1.414, 2.38, 0.172, shade, Fx.siding);
      k.box(0, 2.691, 0.663, width, 0.174, 1.416, roof, Fx.roof, 0.113);
      if (level < -2.432) k.front(0, 3.941, 0.064, 2.256, 2.189, paint, glass);
      return;
    }
    for (let i = 0; i < 2; i++) {
      const step = -0.121 * (i + 1),
        d = 0.984 + i * 0.244;
      const foot = min(at(-0.937, d + 0.115), at(0.937, d + 0.115)) - level - 0.074;
      if (step > foot + 0.027) k.box(0, (step + foot) / 2, d, 1.895, step - foot, 0.263, 0xbcac95, Fx.stone);
    }
    k.flat(0, 0.016, 0.597, 1.163, 0.476, seed % 3 === 0 ? 0xc47644 : 0x4c6556, Fx.wicker);
    k.box(0, 2.603, 1.334, width + 0.06, 0.16, 0.122, frame, Fx.woodgrain);
    k.box(0, 2.54, 1.125, 0.921, 0.051, 0.112, 0xffd380, Fx.lamp);
    const n = 1 + (seed % 4);
    for (let j = 0; j < n; j++) {
      const a = ((j + 0.5) / n - 0.5) * 1.206;
      k.front(a, 1.717, 0.291, 1.061 / n, 1.011, 0x477486, Fx.glass);
    }
    k.box(0, 1.714, 0.301, 1.226, 0.054, 0.034, frame);
    k.box(0.467, 0.965, 0.32, 0.073, 0.419, 0.092, brass, Fx.chrome);
    k.box(0.36, 1.038, 0.38, 0.243, 0.055, 0.092, brass, Fx.chrome);
    for (const t of [-1, 1]) k.rod([t * 0.852, 1.999, 0.111], [t * 0.852, 2.523, 1.092], 0.051, frame, Fx.woodgrain, 6);
    k.box(sign * 0.998, 1.692, 0.179, 0.201, 0.34, 0.219, iron, Fx.panel);
    k.box(sign * 0.998, 1.691, 0.218, 0.209, 0.211, 0.238, cream, Fx.lamp);
    k.box(sign * 1.062, 1.226, 0.133, 0.273, 0.361, 0.166, iron, Fx.panel);
    k.box(sign * 1.062, 1.246, 0.231, 0.168, 0.11, 0.057, brass, Fx.chrome);
    if (w > 9.344) {
      const a = -1.334 * sign;
      k.box(a, 1.119, 0.177, 0.62, 0.483, 0.306, seed % 3 ? 0xb4382b : shade, Fx.lacquer);
      k.front(a, 1.212, 0.337, 0.453, 0.049, 0x402f33);
      k.front(a, 1.043, 0.338, 0.319, 0.101, cream);
      if (seed % 4 === 3) pot(k, a, at(a, 0.37) - level, 0.37, 0.571, seed + 37, true);
    }
    if (level < -1.196 && level >= -2.432) {
      k.box(0, 3.298, 0.167, 1.837, 0.53, 0.137, iron);
      k.front(0, 3.298, 0.249, 1.694, 0.413, 0x739299, Fx.glass);
      for (const d of [-1, 1]) k.box(d * 0.341, 3.299, 0.259, 0.064, 0.498, 0.061, cream);
    }
  });
}

export function cottageRear(
  k: Kit,
  plot: Parcel,
  wall: number,
  roof: number,
  glass: number,
  detail: boolean,
  porchY = 4.072,
) {
  const { x, y, z, width: w, depth, angle, seed } = plot;
  const u = cos(angle),
    v = sin(angle);
  const at = (a: number, b = 0) => height(x - u * a - v * (depth / 2 + b), z + v * a - u * (depth / 2 + b)) - y;
  const sign = seed % 2 ? 1 : -1;
  const door = w * (seed % 4 < 2 ? 0.262 * sign : 0);
  const sill = max(at(door - 0.673), at(door + 0.673), at(door, 0.645)) + 0.176;
  const color = doors[(seed + 7) % doors.length];
  const side = door ? -sign : sign;
  const mid = door === 0 ? w * 0.292 * side : w * 0.259 * side;
  const windows = door === 0 ? [mid, -mid] : [mid, 0];
  for (const [i, a] of windows.entries()) {
    const ground = max(at(a - w * 0.084), at(a + w * 0.084));
    windowBay(k, a, ground, w * (i === 1 ? 0.196 : 0.234), wall, seed + i, glass, detail);
  }
  if (!detail) {
    k.box(door, sill + 1.228, 0.064, 1.724, 2.514, 0.128, trim, Fx.woodgrain);
    k.box(door, sill + 1.173, 0.119, 1.519, 2.367, 0.128, color, Fx.siding);
    k.box(door, sill + 2.611, 0.37, 2.364, 0.141, 1.217, roof, Fx.roof, 0.114);
    return;
  }
  const low = min(at(door, 0.904), at(door - 0.79), at(door + 0.79)) - 0.147;
  k.box(door, (low + sill) * 0.5, 0.401, 1.821, sill - low, 0.921, 0xb49b8b, Fx.cutStone);
  k.flat(door, sill + 0.008, 0.481, 1.632, 0.682, 0xe0b181, Fx.deck);
  const count = 1 + (seed % 3);
  for (let j = 0; j < count; j++) {
    const xx = door + ((j + 0.5) / count - 0.5) * 1.223;
    k.front(xx, sill + 1.677, 0.187, 1.118 / count, 1.124, 0x446071, Fx.glass);
  }
  for (const h of [1.145, 2.198]) k.box(door, sill + h, 0.194, 1.339, 0.061, 0.055, 0xc38958, Fx.woodgrain);
  k.box(door + 0.576, sill + 0.922, 0.219, 0.061, 0.296, 0.074, brass, Fx.chrome);
  k.box(door - 0.717, sill + 2.441, 0.241, 0.274, 0.231, 0.278, 0xffcb69, Fx.lamp);
  k.box(door - 0.714, sill + 2.57, 0.245, 0.317, 0.068, 0.321, iron);
  const p = door - 1.229 * side;
  pot(k, p, at(p, 0.398), 0.398, 0.789 + (seed % 6) * 0.065, seed + 51, true);
  k.local(0, porchY - 4.072, 0, 0, () => {
    if (seed % 5 < 3) clothes(k, w, seed + 2);
    else for (const a of [-0.273, 0.273]) sillBox(k, w * a, 4.127, w * 0.28, trim, seed + 1);
  });
  if (seed % 3 !== 1) {
    const x = side * w * 0.429;
    k.box(x, 1.337 + at(x), 0.141, 0.579, 0.686, 0.233, iron, Fx.panel);
    k.box(x, 1.361 + at(x), 0.246, 0.513, 0.589, 0.067, seed % 3 === 0 ? cream : color, Fx.panel);
    k.front(x, 1.478 + at(x), 0.288, 0.394, 0.081, 0x38313d);
  }
}

export function residence(
  k: Kit,
  b: Block,
  l: Lot,
  side: number,
  paint: number,
  roof: number,
  facade: number,
  detail = false,
) {
  const a = side * PI * 0.5,
    face = side === l.face;
  const half = (side % 2 ? l.w : l.d) * 0.5,
    w = side % 2 ? l.d : l.w;
  const px = l.x + sin(a) * half,
    pz = l.z + cos(a) * half;
  const at = (x: number, z = 0) => height(px + cos(a) * x + sin(a) * z, pz - sin(a) * x + cos(a) * z) - l.base;
  const seed = l.seed + side * 193;
  const minY = min(at(-w / 2), at(w / 2)) - 0.213;
  if (!detail) {
    const wall = l.seed % 3 ? Fx.siding : Fx.brick;
    k.front(0, (minY + 3.942) * 0.5, 0.014, w, 3.942 - minY, tone(paint, 0.91), wall);
    const bands = side % 2 ? 1 : 5;
    for (let j = 0; j < bands; j++) {
      const x = w * ((j + 0.5) / bands - 0.5);
      const h = max(at(x - (w * 0.5) / bands), at(x + (w * 0.5) / bands)) + 0.354;
      k.front(x, (h + minY) * 0.5, 0.043, w / bands, h - minY, tone(paint, 0.679), Fx.brick);
    }
    k.box(0, 3.868, 0.067, w, 0.156, 0.271, tone(paint, 0.67));
  }
  if (face) porch(k, at, seed, roof, detail);
  else if (detail && (seed % 3 === 0 || side === (l.z < b.z ? 0 : 2))) {
    if (seed % 4 || l.style === "flat") clothes(k, w, seed);
    else k.box(0, 3.917, 0.219, w, 0.108, 0.468, cream);
  }
  const rear = side === (l.z < b.z ? 0 : 2);
  if (!face && rear) {
    if (!detail) {
      k.box(0, at(0) + 1.386, 0.081, 1.915, 2.788, 0.124, trim);
      k.front(0, at(0) + 1.499, 0.154, 1.723, 2.242, 0x5f8c9c, Fx.glass);
    } else {
      k.box(0, at(0) + 1.541, 0.176, 0.081, 2.482, 0.074, cream);
      k.box(0, at(0) + 2.85, 0.519, 2.458, 0.127, 1.137, roof, Fx.roof, 0.121);
      const y = at(0) + 0.212;
      k.box(0, y - 0.465, 0.496, 2.411, 0.931, 0.974, trim, Fx.woodgrain);
      k.box(0, y, 0.496, 2.541, 0.066, 1.062, 0xc98959, Fx.deck);
    }
  }
  for (const d of [-1, 1]) {
    const x = d * w * 0.302;
    const t = max(at(x - w * 0.097), at(x + w * 0.097));
    windowBay(k, x, t, w * 0.232, paint, seed + d, facade, detail);
    if (detail) {
      const dx = d * (w / 2 - 0.105),
        y = at(dx) - 0.138;
      k.box(dx, (3.899 + y) * 0.5, 0.079, 0.182, 3.899 - y, 0.167, tone(paint, 0.669), Fx.woodgrain);
    }
  }
  if (!face && !rear) windowBay(k, 0, max(at(-w * 0.087), at(w * 0.087)), w * 0.211, paint, seed, facade, detail);
}
export function doorways(s: Scenery, b: Block) {
  for (const l of b.lots) {
    if (l.venue !== undefined) continue;
    const a = l.face * PI * 0.5,
      nx = sin(a),
      nz = cos(a);
    const half = (l.face % 2 ? l.w : l.d) * 0.5;
    const x = l.x + nx * (half + 0.732),
      z = l.z + nz * (half + 0.732);
    s.view.lamps.lamp(x, z, 6.4, 0xffc477, 0.423);
    s.city.solid(x, z, l.face % 2 ? 1.437 : 3.264, l.face % 2 ? 3.264 : 1.437, 2.639);
    const rear = l.z < b.z ? 1 : -1;
    s.city.solid(l.x, l.z + rear * (l.d * 0.5 + 0.529), 2.438, 1.049, 0.231);
  }
}
