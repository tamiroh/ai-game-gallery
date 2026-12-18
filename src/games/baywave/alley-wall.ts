import type { StreetLighting } from "./light";
import type { Parcel } from "./facades";
import { flyer, notice } from "./architecture";
import type { BuildingZone } from "./avenues";
import { Fx, type Kit, pick, tone } from "./kit";
import { dice } from "./map";
import { cream, iron, railColor, wood } from "./scenery";

const brass = 0xd99542,
  ink = 0x28283a,
  paper = 0xfde5be,
  lamp = 0xffdca3;
const paints = [0x136968, 0xb7442b, 0x315584, 0x986047, 0x3c734c, 0x764570, 0xc87922];
const chalk = [0xa5bcb8, 0xbdb7a7, 0xbca08d, 0xc1bfaf, 0xb8c5ce];
const frames = [0x303a53, 0x393032, 0x37474c, 0x254e5f, 0x51364b, 0x293e37];
const families = [
  "gallery",
  "shutter",
  "window",
  "bulletin",
  "store",
  "bakery",
  "plants",
  "cinema",
  "window",
  "shutter",
  "store",
  "gallery",
] as const;
type Family = (typeof families)[number];
const waterfront: Family[] = ["gallery", "plants", "bakery", "store", "window", "cinema"];
type Pass = "base" | "detail" | "both";
type Style = {
  seed: number;
  sign: number;
  main: Family;
  edge: number;
  frame: number;
  paint: number;
  accent: number;
  door: number;
  lighting: number;
  at: number;
  board: number;
  pass: Pass;
};
function design(seed: number, sign: number, pass: Pass, zone?: BuildingZone): Style {
  const r = dice(Math.imul(7431, seed));
  const door = Math.floor(r() * 4);
  let main = pick(r, families);
  if (zone === "coast" && main === "shutter") main = r() < 0.5 ? "bakery" : "plants";
  else if (zone === "coast" && main === "cinema") main = waterfront[seed % waterfront.length];
  else if (zone === "campus" && main === "store") main = "bulletin";
  else if (zone === "neon" && main === "window") main = "cinema";
  const edge = Math.floor(r() * 6);
  return {
    seed,
    sign: sign % 24,
    main,
    edge,
    frame: pick(r, frames),
    paint: pick(r, chalk),
    accent: pick(r, paints),
    door,
    lighting: zone === "neon" ? pick(r, [0x98faff, 0xff82b1, 0xffbe69]) : lamp,
    at: r() < 0.47 ? 1 : -1,
    board: Math.floor(r() * 24),
    pass,
  };
}
export function patioLights(lights: StreetLighting, p: Parcel, sign: number, service: boolean) {
  const { x, z, width: w, angle, depth, zone } = p;
  const sn = Math.sin(angle),
    cs = Math.cos(angle);
  const wash = (u: number, d: number, r: number, tint: number, power: number) => {
    lights.lamp(x + u * cs + d * sn, z + d * cs - u * sn, r, tint, power);
  };
  const half = depth * 0.5;
  if (zone !== "campus") {
    const color =
      zone === "neon"
        ? [0xff6856, 0x63c3ff, 0xf059cd, 0xffca71, 0x6afaff][sign % 5]
        : [0xffb86b, 0xffcb86, 0xffcf92, 0xacf7ff][sign % 4];
    const count = Math.max(1, Math.round(w / 7.257));
    for (let j = 0; j < count; j++) {
      const u = ((j + 0.5 - count * 0.5) * w) / count;
      wash(u, half + 1.525, 6.531, color, zone === "neon" ? 0.296 : 0.159);
    }
  }
  if (service) {
    wash((p.seed % 2 ? 1 : -1) * w * 0.337, -half - 1.352, 4.784, 0xffb161, 0.317);
    return;
  }
  const s = design(p.seed + 9, sign, "base", zone);
  const lit = s.main === "bakery" || s.main === "store" || s.main === "plants";
  const spill = s.main === "window" || s.main === "shutter" ? 0.116 : lit ? 0.381 : 0.226;
  const tint = zone === "neon" ? s.lighting : lit ? 0xffae63 : 0xffcf8d;
  for (const d of [-1, 1]) wash(d * w * 0.101, -half - 1.398, 5.781, tint, spill);
  wash(-s.at * w * 0.328, -half - 1.27, 4.632, s.lighting, 0.296);
  if (s.edge < 2) wash(s.at * w * 0.338, -half - 0.911, 3.531, lamp, 0.16);
}
function entrance(k: Kit, w: number, s: Style) {
  const { frame, accent, paint, door, lighting: lit, pass } = s;
  const double = door === 2 || door === 3;
  const span = Math.min(w * 0.84, double ? 2.738 : 1.851);
  const tint = door === 1 ? paint : accent;
  if (pass !== "detail") {
    k.front(0, 1.358, 0.091, span, 2.72, frame, Fx.panel);
    k.front(0, 1.307, 0.101, span - 0.281, 2.438, tint, door === 3 ? Fx.woodgrain : Fx.panel);
    if (double) k.front(0, 1.674, 0.114, span - 0.408, door === 3 ? 1.031 : 1.444, 0x4d7a82, Fx.glass);
  }
  if (pass === "base") return;
  for (const d of [-1, 1]) {
    k.box(d * (span * 0.5 - 0.049), 1.352, 0.112, 0.129, 2.708, 0.208, frame, Fx.chrome);
    if (double) {
      k.box(0.052 * d, 1.361, 0.132, 0.093, 2.486, 0.119, frame);
      k.box(d * 0.208, 1.249, 0.204, 0.063, 0.583, 0.119, brass, Fx.chrome);
      k.box(d * 0.243 * span, 0.327, 0.124, span * 0.409, 0.179, 0.054, railColor, Fx.chrome);
    }
  }
  if (!double) {
    if (door === 1) {
      k.rod([0, 1.922, 0.102], [0, 1.922, 0.149], 0.379, frame, Fx.chrome, 16);
      k.rod([0, 1.922, 0.147], [0, 1.922, 0.161], 0.307, 0x4a6873, Fx.glass, 16);
    } else {
      k.box(0, 1.932, 0.109, span * 0.613, 0.604, 0.08, frame);
      k.front(0, 1.932, 0.155, span * 0.55, 0.512, 0x425563, Fx.glass);
      for (let i = -1; i <= 1; i++) k.box(i * 0.223, 1.932, 0.163, 0.032, 0.529, 0.04, frame);
    }
    k.box(-0.339, 1.136, 0.162, 0.281, 0.06, 0.112, cream, Fx.chrome);
    k.box(0, 0.296, 0.126, span - 0.326, 0.329, 0.056, railColor, Fx.chrome);
    notice(k, 0.013, 1.378, 0.167, 0.517, 0.244, 4);
  } else {
    k.box(0, 0.917, 0.146, span - 0.173, 0.089, 0.126, frame);
    if (door === 3) k.box(0, 2.177, 0.152, span - 0.153, 0.094, 0.134, frame);
  }
  k.box(0, 0.094, 0.178, span + 0.086, 0.194, 0.351, tone(paint, 0.756), Fx.cutStone);
  k.box(0, 2.711, 0.321, span + 0.309, 0.142, 0.916, frame, Fx.panel, 0.087);
  k.box(0, 2.61, 0.587, span * 0.691, 0.087, 0.152, lit, Fx.lamp);
  if (w > 3.402) {
    const v = -(span * 0.5 + 0.258) * s.at;
    k.box(v, 1.526, 0.093, 0.241, 0.476, 0.164, frame);
    k.front(v, 1.591, 0.183, 0.16, 0.144, 0x8bd1e6, Fx.glass);
    k.box(v, 1.402, 0.193, 0.071, 0.07, 0.035, lit, Fx.lamp);
  }
}
function awning(k: Kit, w: number, s: Style, stripes: boolean) {
  const { frame, accent, lighting: lit } = s;
  k.box(0, 3.156, 0.349, w + 0.191, 0.198, 0.789, frame, Fx.panel);
  k.box(0, 3.041, 0.565, w - 0.222, 0.056, 0.161, lit, Fx.lamp);
  if (!stripes) return;
  const pieces = 2 * Math.floor(w / 1.361) + 1;
  for (let j = 0; j < pieces; j++) {
    const x = w * ((j + 0.5) / pieces - 0.5);
    const c = j % 2 ? paper : accent;
    k.box(x, 3.373, 0.377, w / pieces + 0.004, 0.063, 0.933, c, Fx.paint, 0.489);
    k.front(x, 3.024, 0.807, w / pieces, 0.299, c);
    k.local(x, 3.024, 0.807, Math.PI, () => k.front(0, 0, 0.018, w / pieces, 0.299, c));
  }
}
function gallery(k: Kit, w: number, s: Style) {
  const n = Math.max(1, Math.round(w / 4.978));
  const pitch = w / n,
    h = Math.min(2.298, (pitch - 0.18) * 0.5),
    span = Math.min(h * 2, pitch - 0.18);
  const { paint, frame, pass, board, sign } = s;
  if (pass !== "detail") {
    k.front(0, 1.728, 0.084, w, 2.59, frame, Fx.panel);
    for (let i = 0; i < n; i++) {
      const x = (i - (n - 1) / 2) * pitch;
      const art = (board + i * 7) % 13;
      const key = i === 0 && sign === 4 ? 9 : i === 0 && sign === 2 ? 12 : art < 9 ? 10 + art : 11 + art;
      notice(k, x, 1.738, 0.118, span, h, key);
    }
  }
  if (pass === "base") return;
  for (let i = 0; i < n; i++) {
    const x = (i - (n - 1) / 2) * pitch;
    for (const d of [-1, 1]) {
      k.box(x, 1.741 + d * (0.5 * h + 0.047), 0.134, span + 0.15, 0.092, 0.16, paint, Fx.chrome);
      k.box(x + d * (span * 0.5 + 0.036), 1.731, 0.14, 0.081, h + 0.11, 0.123, paint, Fx.chrome);
    }
  }
  k.box(0, 0.418, 0.136, w + 0.138, 0.148, 0.299, frame);
  awning(k, w, s, false);
}
function notices(k: Kit, w: number, s: Style) {
  const cell = s.main === "cinema" ? 1.522 : 1.202;
  const n = Math.max(2, Math.floor(w / cell));
  const interval = w / n;
  const cinema = s.main === "cinema";
  const h = Math.min(cinema ? 2.266 : 1.671, (interval - 0.126) * 1.473);
  if (s.pass !== "detail") {
    k.front(0, 1.754, 0.071, w, 2.477, cinema ? s.frame : 0xb08a57, cinema ? Fx.panel : Fx.woodgrain);
    for (let j = 0; j < n; j++) {
      const x = (j + 0.5 - 0.5 * n) * interval;
      const i = (s.board + j * 7) % 24;
      const art = cinema ? [17, 3, 1, 19, 4, 21, 15, 23, 13][(s.seed + j) % 9] : i;
      const rise = cinema ? 0 : 0.196 * Math.cos(j * 3.42 + s.seed);
      flyer(k, x, 1.793 + rise, 0.111, h * 0.683, h, art);
    }
  }
  if (s.pass === "base") return;
  for (const d of [-1, 1]) {
    k.box(0, 1.766 + d * 1.226, 0.097, w + 0.153, 0.137, 0.228, s.frame);
    k.box(w * 0.5 * d, 1.768, 0.106, 0.143, 2.55, 0.213, s.frame);
  }
  for (let j = 0; j < n; j++) {
    const x = (j + 0.5 - 0.5 * n) * interval;
    if (cinema) {
      k.box(x - interval * 0.5, 1.754, 0.142, 0.087, 2.303, 0.17, brass, Fx.chrome);
      for (const d of [-1, 1]) k.box(x, 1.725 + d * 1.148, 0.177, interval * 0.87, 0.058, 0.082, s.lighting, Fx.lamp);
    } else {
      const top = 2.623 + 0.196 * Math.cos(j * 3.42 + s.seed);
      k.box(x, top - 0.021, 0.136, 0.235, 0.083, 0.049, cream);
      k.box(x, top - 1.758, 0.124, 0.234, 0.082, 0.033, cream);
    }
  }
  awning(k, w, s, false);
}
function shipping(k: Kit, w: number, s: Style) {
  const n = Math.max(1, Math.floor(w / 3.928));
  const pitch = w / n;
  for (let i = 0; i < n; i++) {
    const x = (i - (n - 1) / 2) * pitch;
    if (s.pass !== "detail") k.front(x, 1.561, 0.079, pitch - 0.149, 3.104, s.paint, Fx.shutter);
    if (s.pass === "base") continue;
    k.box(x, 3.254, 0.187, pitch, 0.317, 0.342, s.frame, Fx.panel);
    k.box(x, 0.137, 0.111, pitch - 0.155, 0.114, 0.1, iron);
    k.box(x, 0.981, 0.104, pitch - 0.172, 0.277, 0.046, s.accent);
    k.box(x, 1.178, 0.104, pitch - 0.172, 0.073, 0.054, s.accent);
    k.box(x, 0.419, 0.153, 0.557, 0.061, 0.124, railColor, Fx.chrome);
    for (const d of [-1, 1]) {
      k.box(x + (pitch * 0.5 - 0.069) * d, 1.642, 0.153, 0.133, 3.206, 0.233, s.frame);
      k.front(x + d * pitch * 0.317, 2.127, 0.129, 0.632, 0.331, 0x31425c, Fx.glass);
    }
    notice(k, x, 2.134, 0.132, 1.77, 0.859, i % 2 ? 16 : 5);
  }
  if (s.pass === "base") return;
  k.box(0, 3.092, 0.293, w - 0.389, 0.064, 0.099, s.lighting, Fx.lamp);
}
function flowers(k: Kit, x: number, z: number, y: number, w: number, s: Style) {
  const n = Math.ceil(w / 0.601),
    pot = s.seed % 3 ? wood : s.frame;
  k.box(x, y, z, w, 0.23, 0.302, pot, Fx.woodgrain);
  k.box(x, y + 0.084, z, w + 0.032, 0.052, 0.35, tone(pot, 1.337), Fx.panel);
  for (let j = 0; j < n; j++) {
    const u = x + w * ((j + 0.5) / n - 0.5);
    k.oval(
      u,
      y + 0.176 + 0.11 * Math.cos(s.seed + j * 1.236),
      z,
      0.716,
      0.436,
      0.313,
      (j + s.seed) % 3 ? 0x4e8039 : 0x869835,
      Fx.leaf,
      6,
      4,
      0.02,
      0,
      j * 0.821,
    );
    if (j % 3 !== 2)
      k.oval(
        u + 0.047,
        y + 0.318 + 0.113 * Math.cos(s.seed + j * 1.236),
        z + 0.076,
        0.189,
        0.188,
        0.123,
        j % 3 ? 0xffb437 : 0xff7178,
        Fx.leaf,
        5,
        3,
      );
  }
}
function display(k: Kit, w: number, s: Style) {
  const { pass, accent, sign, frame, main, lighting: lit, seed } = s;
  const shop = main === "store" || main === "bakery";
  const food = main === "bakery";
  const bloom = main === "plants";
  const n = Math.max(1, Math.ceil(w / (shop ? 6.311 : 4.325)));
  const sill = bloom ? 0.998 : shop ? (food ? 0.808 : 0.371) : 1.012;
  const span = w / n;
  const base = food ? [1, 2, 6, 7, 11][seed % 5] : sign;
  if (pass !== "detail") {
    k.front(0, (sill + 3.052) * 0.5, 0.071, w, 3.052 - sill, frame, Fx.panel);
    if (shop || bloom)
      k.front(
        0,
        (sill + 3.077) * 0.5,
        0.103,
        w - 0.192,
        3.077 - sill,
        0xffffff,
        Fx.shop + (seed % 8),
        n,
        1,
        0,
        bloom ? 18 : base + 1,
      );
    else k.front(0, 1.883, 0.102, w - 0.147, 2.624, s.paint, Fx.window + 16 + (seed % 8), n);
    if (shop) k.front(0, sill * 0.52, 0.163, w, sill, accent, Fx.woodgrain);
  }
  if (pass === "base") return;
  const height = 3.079 - sill;
  for (let j = 0; j < n; j++) {
    const x = span * (j + 0.5 - n * 0.5);
    if (!shop) {
      k.box(x, 2.482, 0.166, span - 0.16, 0.079, 0.154, frame, Fx.panel);
      k.box(x, 1.965, 0.17, 0.088, 2.109, 0.162, frame);
    }
    if (bloom) {
      flowers(k, x, 0.209, sill - 0.097, span - 0.239, s);
      for (const d of [-1, 1]) k.box(x + d * span * 0.377, 1.963, 0.204, 0.326, 2.193, 0.161, accent, Fx.shutter);
    } else if (!shop && j % 2 === 0) {
      for (let l = -3; l <= 3; l++) k.box(x + l * span * 0.121, 1.306, 0.236, 0.036, 0.769, 0.048, frame);
      k.box(x, 1.686, 0.234, span, 0.044, 0.08, frame);
    } else if (food) {
      if (j === 0) notice(k, x + span * 0.289, 1.55, 0.194, 1.241, 0.789, base <= 6 ? 6 : 7);
      else {
        for (let i = 0; i < 3; i++) {
          const u = x + 0.456 + i * 0.271;
          k.post(u, sill + 0.066, 0.236, 0.116, 0.35 + 0.052 * i, i === 1 ? s.accent : s.paint, Fx.porcelain, 8);
          k.post(u, sill + 0.407 + 0.052 * i, 0.236, 0.122, 0.049, frame, Fx.chrome, 8);
        }
      }
      k.post(x - 0.817, sill + 0.027, 0.236, 0.194, 0.244, frame, Fx.chrome, 8);
      k.oval(x - 0.82, sill + 0.287, 0.235, 0.316, 0.214, 0.322, cream, Fx.chrome, 9, 5);
    }
  }
  for (let j = 0; j <= n; j++) {
    const x = span * (j - n * 0.5);
    k.box(x, sill + height * 0.5, 0.162, 0.137, height, 0.192, frame, Fx.panel);
    if (j !== n && shop)
      for (let d = 1; d <= 2; d++)
        k.box(x + (span * d) / 3, sill + height * 0.52, 0.147, 0.091, height * 0.94, 0.123, frame);
  }
  k.box(0, sill, 0.21, w + 0.157, 0.172, 0.444, bloom ? wood : s.paint, Fx.cutStone);
  awning(k, w, s, bloom || food || (shop && seed % 2 === 0));
  if (food || (shop && !bloom)) {
    k.box(0, 3.542, 0.595, 3.877, 0.779, 0.556, frame);
    k.front(0, 3.553, 0.887, 3.722, 0.731, 0xffffff, Fx.sign + base);
    k.box(0, 3.148, 0.909, 3.864, 0.059, 0.081, lit, Fx.lamp);
  }
}
function meters(k: Kit, w: number, s: Style) {
  const c = s.paint;
  k.box(0.011, 1.427, 0.123, 0.899, 1.136, 0.237, c, Fx.panel);
  for (const d of [-1, 1]) {
    const x = 0.201 * d;
    k.post(x, 0.097, 0.11, 0.053, 0.874, iron, Fx.paint, 6);
    k.box(x, 1.621, 0.239, 0.239, 0.357, 0.147, s.frame);
    k.front(x, 1.684, 0.317, 0.176, 0.136, 0xa7ccc0, Fx.glass);
  }
  for (let i = 0; i < 5; i++) k.box(0, 1.024 + i * 0.067, 0.251, 0.639, 0.031, 0.072, iron);
  if (w > 3.37) {
    for (const d of [-1, 1]) {
      const x = d * w * 0.329;
      k.box(x, 2.445, 0.102, w * 0.256, 0.781, 0.203, s.frame);
      for (let j = 0; j < 7; j++) k.box(x, 2.107 + j * 0.114, 0.236, w * 0.236, 0.061, 0.146, c, Fx.paint, 0.357);
    }
  }
  notice(k, 0, 1.161, 0.309, 0.53, 0.277, 27);
}
function mail(k: Kit, w: number, s: Style) {
  const n = Math.max(2, Math.floor(w / 0.697));
  k.box(0, 1.458, 0.102, w + 0.06, 1.683, 0.199, s.frame, Fx.panel);
  const group = w / n;
  for (let i = 0; i < n; i++) {
    const x = (i + 0.5 - n / 2) * group;
    for (let j = 0; j < 4; j++) {
      const y = 0.874 + j * 0.395;
      k.front(x, y, 0.213, group - 0.031, 0.371, (j + 3 * i + s.seed) % 5 === 0 ? s.accent : s.paint, Fx.panel);
      k.front(x, y + 0.047, 0.221, group * 0.656, 0.063, ink);
      k.front(x + 0.057, y - 0.063, 0.229, 0.184, 0.046, cream);
    }
  }
  k.box(0, 2.336, 0.193, w + 0.157, 0.137, 0.41, s.frame, Fx.chrome);
  k.box(0, 2.217, 0.269, w - 0.163, 0.045, 0.092, s.lighting, Fx.lamp);
}
function returnWall(k: Kit, w: number, s: Style) {
  const { edge, pass } = s;
  if (edge < 2 && w > 2.553) {
    if (pass === "base") return;
    mail(k, w, s);
  } else if (edge < 4 || w < 2.3) {
    if (pass === "base") return;
    meters(k, w, s);
  } else {
    if (pass !== "detail") k.front(0, 1.944, 0.08, w, 2.237, s.paint, Fx.window + 4 + (s.seed % 4), 1);
    if (pass === "base") return;
    for (const d of [-1, 1]) {
      k.box(0, 1.94 + d * 0.798, 0.123, w, 0.127, 0.209, s.frame);
      k.box(d * 0.479 * w, 1.942, 0.163, 0.176, 1.673, 0.244, s.frame);
    }
    if (edge === 5) flowers(k, 0, 0.196, 1.028, w - 0.113, s);
  }
}
export function rear(k: Kit, width: number, seed: number, brand: number, pass: Pass = "both", zone?: BuildingZone) {
  const s = design(seed, brand, pass, zone);
  const full = width > 10.52;
  const w = full ? width * 0.436 : width * 0.493;
  const side = full ? width * 0.328 : width * 0.29;
  const t = full ? 0 : -width * 0.15 * s.at;
  if (pass !== "detail") {
    k.front(0, 0.226, 0.034, width - 0.037, 0.492, tone(s.frame, 1.231), Fx.cutStone);
    k.front(0, 3.528, 0.034, width - 0.042, 0.443, s.frame, Fx.panel);
  }
  if (pass !== "base") {
    for (const d of [-1, 1]) {
      k.box(width * 0.481 * d, 1.959, 0.044, 0.27, 3.933, 0.237, s.paint, Fx.cutStone);
      if (full) k.box(width * 0.243 * d, 1.937, 0.036, 0.157, 3.901, 0.185, s.frame, Fx.panel);
    }
    k.box(0, 3.809, 0.135, width - 0.101, 0.161, 0.313, s.frame, Fx.panel);
    if (seed % 2) k.box(0, 3.701, 0.184, width - 0.131, 0.063, 0.072, s.accent, Fx.lacquer);
  }
  k.local(side * s.at, 0.018, 0, 0, () => entrance(k, Math.max(1.82, width * 0.204), s));
  if (full) k.local(-s.at * width * 0.338, 0, 0, 0, () => returnWall(k, width * 0.177, s));
  k.local(t, 0, 0, 0, () => {
    switch (s.main) {
      case "gallery":
        return gallery(k, w, s);
      case "bulletin":
      case "cinema":
        return notices(k, w, s);
      case "shutter":
        return shipping(k, w, s);
      default:
        return display(k, w, s);
    }
  });
}
