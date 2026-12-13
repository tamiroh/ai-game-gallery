import type { V } from "../kit";
import { TAU } from "../map";
import { type Stage, Ink, fade, pose } from "./stage";
import { butter, ivory, ink } from "./relics";
import type { Matrix4 } from "three";

const { PI, abs, atan2, cos, sin, hypot, round } = Math;
const x0 = 137,
  orbit = 16,
  width = 5.6,
  ascent = 13.9,
  top = 2 * ascent,
  west = x0 - orbit;
const centers = [-43, -139];
const iron = 0x293659,
  plum = 0x5b2451,
  warm = 0xf88247,
  frost = 0x49ffe2;
const colors = [warm, frost];

function attachment(s: Stage, level: () => number, posts: Matrix4[], start: number, side: number, light: number) {
  const k = s.k;
  const n = 64;
  const on = (step: number, out: number, dy = 0): V => {
    const a = (step * TAU) / n,
      r = orbit + out;
    return [x0 - r * cos(a), (ascent * step) / n + dy, start - r * sin(a) * side];
  };
  const join = (p: V, q: V, h: number) => {
    const dx = q[0] - p[0],
      dz = q[2] - p[2];
    const active = () => Math.abs(level() - h) < (h < 4 ? 4 : 2.718);
    s.wall((p[0] + q[0]) / 2, (p[2] + q[2]) / 2, hypot(dx, dz) + 0.083, 0.169, atan2(-dz, dx), active);
  };
  for (let i = 0; i < n * 2; i++) {
    const y = ((i + 0.5) * ascent) / n;
    const a = side > 0 ? i : i + 1,
      b = side > 0 ? i + 1 : i;
    const floor = i % 8 === 0 ? 0xd67559 : side === 1 ? 0xc09779 : 0x829da4;
    k.quad(on(a, width / 2), on(a, -width / 2), on(b, -width / 2), on(b, width / 2), floor, Ink.mosaic, 6, 2);
    k.quad(
      on(b, width / 2, -0.51),
      on(b, -width / 2, -0.51),
      on(a, -width / 2, -0.51),
      on(a, width / 2, -0.51),
      iron,
      Ink.ceiling,
    );
    for (const d of [-1, 1]) {
      const r = width * 0.5 * d;
      const p = on(i, r),
        q = on(i + 1, r);
      join(p, q, y);
      const bottom = i < 18 ? -y - 0.327 : -0.531;
      const v = d > 0 ? b : a,
        w = d > 0 ? a : b;
      k.quad(on(v, r, bottom), on(w, r, bottom), on(w, r, 0.116), on(v, r, 0.116), plum, Ink.bricks);
      k.rod(on(i, r, 0.162), on(i + 1, r, 0.162), 0.127, iron, Ink.lacquer, 5, 0.127, false);
      k.rod(on(i, r, 0.963), on(i + 1, r, 0.963), 0.078, light, Ink.neon, 6, 0.078, false);
      k.rod(on(i, r, 0.524), on(i + 1, r, 0.524), 0.038, iron, Ink.shine, 4, 0.038, false);
      posts.push(pose(...p));
      const strip = d * (width * 0.5 - 0.521);
      k.quad(
        on(a, strip + 0.061, 0.009),
        on(a, strip - 0.061, 0.009),
        on(b, strip - 0.061, 0.009),
        on(b, strip + 0.061, 0.009),
        ivory,
        Ink.luminous,
      );
    }
    if (i === 18) {
      const p = on(i, width / 2),
        q = on(i, -width / 2);
      const base = (m: V): V => [m[0], -0.02, m[2]];
      k.quad(base(p), base(q), q, p, iron, Ink.wall);
      k.quad(base(q), base(p), p, q, iron, Ink.wall);
      const [x, , z] = on(i, 0);
      s.wall(x, z, width, 0.173, (side * TAU * i) / n, () => level() < 1.937);
    }
  }
  for (let i = 1; i < 8; i++) {
    const [x, , z] = on(i * 8, -3.163);
    k.post(x, -0.38, z, 0.262, ascent * (i / 8 + 1) + 0.228, iron, Ink.lacquer, 8);
    k.post(x, 0, z, 0.447, 0.738, plum, Ink.porcelain, 9);
    s.post(x, z, 0.407);
  }
  const sign = side === 1 ? 1 : -1;
  for (const d of [-1, 1]) {
    const x = west + (d * width) / 2;
    k.post(x, -0.226, start, 0.281, 3.642, plum, Ink.lacquer, 8);
    k.post(x, 2.394, start, 0.341, 1.18, light, Ink.neon, 8);
    k.box(x, 0.086, start + 6.12 * side, 0.161, 0.266, 12.44, plum, Ink.grille);
    k.box(x, 0.196, start + 6.12 * side, 0.073, 0.124, 12.44, light, Ink.neon);
    s.post(x, start, 0.312, () => level() < 2);
    for (let i = 1; i <= 4; i++) k.flat(x - d * 0.216, 0.019, start + sign * i * 1.817, 0.27, 0.263, ivory, Ink.neon);
  }
  s.light(west, 2.771, start, 12.477, light, 4.021);
  s.hum(west, start, 32, side > 0 ? 52 : 53, "bell", 0.457);
  s.flush();
}

function transit(s: Stage) {
  const k = s.k;
  let elevation = 0;
  const below = s.floor;
  const posts: Matrix4[] = [];
  centers.forEach((start, i) => attachment(s, () => elevation, posts, start, 1 - i * 2, colors[i]));
  const span = centers[0] - centers[1],
    mid = centers[0] - span / 2;
  k.box(west, top - 0.377, mid, width, 0.741, span, iron, Ink.wall);
  k.flat(west, top + 0.004, mid, width, span, 0xa06158, Ink.mosaic, 7, 114);
  for (const d of [-1, 1]) {
    const x = west + width * d * 0.5;
    s.wall(x, mid, 0.166, span, 0, () => elevation > top - 2.62);
    k.box(x, top + 0.162, mid, 0.207, 0.31, span, plum, Ink.lacquer);
    k.box(x, top + 0.967, mid, 0.148, 0.142, span, ivory, Ink.neon);
    k.box(x, top + 0.523, mid, 0.081, 0.084, span, iron);
    k.box(x, top - 0.584, mid, 0.238, 0.247, span, colors[d === 1 ? 0 : 1], Ink.neon);
    k.flat(x - d * 0.522, top + 0.016, mid, 0.133, span, ivory, Ink.luminous);
    for (let i = 1; i < 64; i++) posts.push(pose(x, top, centers[1] + 1.5 * i));
    for (const center of centers) {
      k.post(x, top - 0.57, center, 0.217, 9.471, iron, Ink.lacquer);
      k.post(x, top + 8.87, center, 0.257, 0.731, butter, Ink.neon);
    }
    const catenary = (u: number): V => [x, top + 2.63 + 24.68 * (u - 0.5) ** 2, centers[0] - u * span];
    for (let j = 0; j < 32; j++) {
      const g = catenary(j / 32),
        h = catenary((j + 1) / 32);
      k.rod(g, h, 0.114, plum, Ink.shine, 6, 0.114, false);
      k.rod(g, [x, top, g[2]], 0.05, iron, Ink.shine, 5, 0.05, false);
      k.oval(...g, 0.282, 0.282, 0.281, j % 2 ? frost : warm, Ink.neon, 6, 3);
    }
  }
  s.copies((k) => k.box(0, 0.473, 0, 0.098, 0.986, 0.096, iron, Ink.lacquer), posts).layers.set(1);
  s.flush();
  s.floor = (x, z, h) => {
    if (abs(x - west) < width / 2 && z <= centers[0] && z >= centers[1] && abs(h - top) < 1.61) return top;
    for (let i = 0; i < centers.length; i++) {
      const dx = x0 - x,
        dz = (centers[i] - z) * (1 - 2 * i);
      if (abs(hypot(dx, dz) - orbit) > width / 2 + 0.044) continue;
      const y = (atan2(dz, dx) / TAU) * ascent;
      const level = y + round((h - y) / ascent) * ascent;
      if (level >= 0 && level <= top && abs(h - level) < 1.584) return level;
    }
    return below(x, z, h);
  };
  s.hum(west, mid, 42, 66, "swell", 0.434);
  s.each(({ p }) => {
    elevation = p.y - 1.617;
  });
}

function orrery(s: Stage, z: number, index: number) {
  const k = s.k,
    accent = colors[index],
    base = index === 0 ? 0xff7936 : 0x4fffea;
  const ring = (a: number, r: number, y: number): V => [x0 + r * cos(a), y, z + r * sin(a)];
  for (let j = 0; j < 12; j++) {
    const a = (TAU * j) / 12;
    const [x, , u] = ring(a, 9.84, 0);
    k.post(x, -0.32, u, 0.53, 32.122, plum, Ink.grille, 8, 0.291);
    k.post(x, 0, u, 0.793, 2.76, iron, Ink.bricks, 8, 0.686);
    k.post(x, 2.34, u, 0.72, 0.216, accent, Ink.neon, 10);
    k.post(x, 5.864, u, 0.616, 0.481, 0xac6754, Ink.shine, 8);
    k.post(x, 26.019, u, 0.441, 0.292, ivory, Ink.neon, 8);
    k.rod(ring(a, 9.84, 27.36), ring(a, 6.238, 31.342), 0.178, iron, Ink.shine);
    k.rod(ring(a, 9.84, 26.022), ring(a + PI / 6, 9.84, 31.274), 0.098, iron, Ink.lacquer, 6);
    s.post(x, u, 0.74);
    for (const y of [5.623, 26.414, 31.575]) {
      k.rod(ring(a, 9.84, y), ring(a + PI / 6, 9.84, y), 0.278, iron, Ink.lacquer, 7);
      k.rod(ring(a, 9.84, y + 0.354), ring(a + PI / 6, 9.84, y + 0.354), 0.107, accent, Ink.neon, 7);
    }
  }
  k.post(x0, 31.444, z, 10.098, 1.251, iron, Ink.grille, 40, 10.496);
  k.post(x0, 32.689, z, 10.568, 0.451, accent, Ink.neon, 40);
  k.post(x0, 33.134, z, 9.862, 0.916, plum, Ink.porcelain, 40, 6.753);
  const sphere = s.draw(x0, 46, z, (k) => {
    k.oval(0, 0, 0, 20.643, 20.643, 20.643, base, Ink.planet, 48, 28);
  });
  const crown = s.draw(x0, 46, z, (k) => {
    for (const r of [11.913, 12.617, 14.778]) {
      k.ring(0, 0, 0, r, r === 12.617 ? 0.262 : 0.123, r === 12.617 ? accent : ivory, Ink.neon, 76);
    }
    for (let i = 0; i < 16; i++) {
      const a = (TAU * i) / 16;
      k.oval(14.788 * cos(a), 14.788 * sin(a), 0, 0.471, 0.481, 0.467, butter, Ink.neon, 8, 4);
    }
    k.oval(-13.473, 0, 0, 3.77, 3.77, 3.77, index === 0 ? frost : warm, Ink.planet, 18, 12);
  });
  const chimes = s.draw(x0, 0, z, (k) => {
    for (let j = 0; j < 27; j++) {
      const a = (TAU * j) / 27,
        x = 7.312 * cos(a),
        q = 7.312 * sin(a);
      const y = 3.854 + 1.881 * cos(a * 4.03) + 4.97 * (1 + sin(a * 2.93));
      k.post(x, y + 4, q, 0.038, 24 - y, ink, Ink.shine, 4);
      k.post(x, y, q, 0.364, 4.317, index === 0 ? 0xba583d : 0x206368, Ink.shine, 8);
      k.post(x, y + 0.247, q, 0.374, 0.493, accent, Ink.neon, 8);
      k.oval(x, y - 0.254, q, 0.402, 0.71, 0.393, butter, Ink.neon, 7, 4);
    }
  });
  s.light(x0, 5.41, z, 18, accent, 6.724);
  s.light(x0, 34.68, z, 31, accent, 14.645);
  s.hum(x0, z, 64, index ? 48 : 45, "swell", 0.673);
  const singer = s.hum(x0, z, 26, index ? 59 : 57, "reed", 0.531);
  let last = -1;
  s.each(({ t, p, sound, focus }) => {
    const u = t * 0.14 + index * PI;
    const amount = fade(38, 12, hypot(x0 - p.x, z - p.z));
    sphere.position.y = crown.position.y = 46 + 0.718 * sin(u + 0.453) + 0.689 * focus;
    crown.rotation.y = u * 0.413;
    crown.rotation.x = PI * 0.35 + 0.33 * sin(u * 0.58);
    crown.rotation.z = u * 0.913;
    chimes.rotation.y = 0.073 * t;
    singer.key = (index ? 59 : 57) + 12 * fade(3, 25, p.y);
    const beat = Math.floor(t * 0.67);
    if (last !== beat && amount > 0.081) {
      const [x, , q] = ring(u * 3.69, 9, 0);
      last = beat;
      sound("glass", x, q, 2 ** ([0, 2, 7, 12, 4, 11, 7][beat % 7] / 12) * (0.81 + 0.23 * index), 0.483 * amount);
    }
  });
  s.flush();
}
export function spiral(s: Stage) {
  transit(s);
  centers.forEach((z, i) => orrery(s, z, i));
}
