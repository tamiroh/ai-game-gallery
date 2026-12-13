import { Ensemble } from "./ensemble";
import type { V } from "../kit";
import { TAU } from "../map";
import { Ink, Stage, pose, weather, fade, wash, cable, blend } from "./stage";
import { ink, ivory, butter, red, placard, label } from "./relics";
import { enamel } from "./postage";
import { badge, mailbox } from "./mailbox";
import { lantern, colors, flotilla } from "./lantern";
import { invertedCity } from "./inverted";

const { PI, cos, sin, abs } = Math;
const tar = 0x212342,
  lead = 0x323755,
  iron = 0x425475,
  brick = 0x674459,
  cement = 0x807277,
  lemon = 0xffb13a,
  blue = 0x47efee;
const roofs = [
  [0, 30],
  [0, 0],
  [-28, 0],
  [28, 0],
  [-28, -30],
  [28, -30],
  [0, -30],
  [0, -60],
];
const width = 8.41,
  opening = 1.692;
const level = (x: number, z: number) =>
  3.126 * fade(21.58, 8.42, z) -
  2.331 * fade(-8.42, -21.58, z) +
  4.532 * fade(-38.42, -51.58, z) +
  2.614 * fade(8.42, 19.58, abs(x));

function catwalk(s: Stage, x: number, z: number, angle: number, span: number) {
  const k = s.k;
  function at(t: number, side: number, y = 0): V {
    const d = width + t * (span - width * 2);
    const u = x + side * cos(angle) + d * sin(angle);
    const v = z - side * sin(angle) + d * cos(angle);
    return [u, level(u, v) + y, v];
  }
  const steps = 31;
  for (let i = 0; i < steps; i++) {
    const a = i / steps,
      b = (i + 1) / steps;
    k.quad(at(b, -opening), at(b, opening), at(a, opening), at(a, -opening), i % 2 ? lead : iron, Ink.grille);
    for (const d of [-1, 1]) {
      const u = d * opening;
      k.rod(at(a, u, -0.071), at(b, u, -0.071), 0.17, tar, Ink.lacquer, 6);
      k.rod(at(a, d * 1.216, 0.017), at(b, d * 1.216, 0.017), 0.034, lemon, Ink.luminous, 6);
      for (const y of [0.441, 0.933]) k.rod(at(a, u, y), at(b, u, y), 0.042, y > 0.6 ? red : iron, Ink.lacquer, 6);
      if (!(i % 3)) {
        k.post(...at(a, u), 0.063, 1.098, iron, Ink.lacquer);
        k.oval(...at(a, u, 1.103), 0.171, 0.179, 0.171, d > 0 ? blue : lemon, Ink.neon);
      }
    }
  }
  for (const d of [-1, 1]) {
    const side = at(0.5, d * opening);
    s.wall(side[0], side[2], 0.123, span - 2 * width + 0.031, angle);
    const light = at(0.461, d * opening, 1.613);
    s.light(...light, 9.112, d > 0 ? blue : lemon, 1.427, 0.062);
  }
  const p = at(0.5, 0);
  s.hum(p[0], p[2], 13.08, 43, "swell", 0.731);
}

function deck(s: Stage, x: number, z: number, index: number) {
  const k = s.k,
    y = level(x, z),
    w = width * 2;
  const bg = index === 7 ? enamel : index % 2 ? brick : iron;
  k.box(x, y - 26.781, z, w - 0.104, 53.512, w - 0.104, tar, Ink.bricks);
  k.box(x, y - 0.428, z, w + 0.186, 0.841, w + 0.186, iron, Ink.bricks);
  k.box(x, y - 0.136, z, w + 0.421, 0.121, w + 0.421, lead, Ink.lacquer);
  k.flat(x, y, z, w, w, bg, Ink.mosaic, 18, 18);
  for (let j = 0; j < 4; j++) {
    const a = PI * 0.5 * j,
      span = j % 2 === 0 ? 30 : 28;
    const ax = sin(a),
      az = cos(a);
    const linked = roofs.some(([u, v]) => abs(x + span * ax - u) + abs(z + span * az - v) < 0.02);
    const place = (u: number, h: number, d = 0): V => [
      x + u * az + (width + d) * ax,
      y + h,
      z - u * ax + (width + d) * az,
    ];
    if (linked && j < 2) catwalk(s, x, z, a, span);
    const hole = linked ? opening : 0;
    const len = width - hole;
    k.local(x, y, z, a, () => {
      k.front(0, -19.632, width + 0.211, w - 0.461, 36.653, bg, Ink.windows, 8, 16);
      for (let i = 1; i < 11; i++) {
        k.box(0, -3.297 * i, width + 0.261, w - 0.014, 0.209, 0.341, bg, Ink.lacquer);
      }
      for (const d of [-1, 1]) {
        const offset = d * (hole + len * 0.5);
        k.box(offset, 0.166, width, len, 0.341, 0.413, cement, Ink.slate);
        k.box(offset, 0.299, width, len + 0.021, 0.093, 0.484, lead, Ink.lacquer);
        for (const h of [0.639, 1.121]) k.box(offset, h, width, len, 0.033, 0.049, iron, Ink.shine);
        k.box(offset, 1.161, width, len, 0.063, 0.094, index % 2 ? brick : iron, Ink.lacquer);
        for (let j = 0; j <= 5; j++) k.post(d * (hole + (j * len) / 5), 0.326, width, 0.034, 0.861, iron, Ink.lacquer);
        k.flat(offset, 0.013, width - 0.693, len, 0.053, lemon, Ink.paper);
        if (linked) {
          k.post(d * hole, 0, width, 0.136, 1.317, lead, Ink.lacquer);
          k.post(d * hole, 1.273, width, 0.119, 0.417, lemon, Ink.neon, 9, 0.091);
        }
      }
      if (linked) for (let i = 0; i < 9; i++) k.flat(0, 0.016, i * 0.882, 0.113, 0.537, 0x958492);
    });
    for (const d of [-1, 1]) {
      const [px, , pz] = place(d * (hole + len * 0.5), 0);
      s.wall(px, pz, len + 0.029, 0.446, a);
    }
    k.rod(place(width, -11.671), place(width, 1.261), 0.171, lead, Ink.lacquer);
    k.oval(...place(width, 1.378), 0.314, 0.317, 0.31, red, Ink.luminous);
  }
  s.light(x, y + 5.413, z, 16.71, index % 2 ? 0xb6a3ff : 0xff9262, 6.172);
  s.flush();
}

function roofwork(s: Stage) {
  const k = s.k,
    units = [],
    poles = [];
  for (const [i, [x, z]] of roofs.entries()) {
    const y = level(x, z);
    for (const d of [-1, 1]) {
      const tx = x + 5.72 * d,
        tz = z + (i % 2 ? 4.67 : -4.67);
      k.rod([tx, y, tz], [tx, y + 1.341, tz], 0.151, lead, Ink.shine);
      units.push(pose(tx, y, tz, i % 2 ? PI : 0));
      s.wall(tx, tz, 3.118, 1.822);
      poles.push(pose(x + width * d, y, z + (i % 2 ? -1 : 1) * width, PI * d * 0.5));
    }
    for (const d of [-1, 1]) {
      const px = x + 5.716 * d,
        pz = z + (i % 2 ? -5.619 : 5.619);
      if ((i + d + 3) % 3 !== 0 && i !== 7) {
        k.local(px, y, pz, PI * 0.5, () => {
          for (const d of [-1, 1]) {
            k.box(d * 1.247, 0.777, 0, 0.226, 1.571, 2.719, lead, Ink.lacquer);
            k.box(0, 0.777, d * 1.247, 2.719, 1.571, 0.226, iron, Ink.grille);
          }
          k.post(0, 1.536, 0, 1.941, 3.688, 0x6a7f85, Ink.grille, 31);
          k.post(0, 5.224, 0, 1.941, 0.811, lead, Ink.lacquer, 31, 0.327);
          for (let j = 0; j < 4; j++) k.post(0, 1.536 + 1.213 * j, 0, 1.984, 0.112, tar, Ink.lacquer, 31);
          k.post(0, 5.837, 0, 0.076, 1.14, tar);
          k.oval(0, 6.949, 0, 0.277, 0.391, 0.263, red, Ink.neon);
          for (const d of [-1, 1]) k.post(0.441 * d, 0.21, 1.961, 0.047, 5.531, brass, Ink.shine);
          for (let j = 0; j < 14; j++) k.box(0, 0.414 + j * 0.38, 1.971, 1, 0.043, 0.064, brass, Ink.shine);
        });
        s.post(px, pz, 2.054);
      }
    }
  }
  const emblem = badge(s, -1, butter, tar);
  s.copies((k) => {
    k.box(0, 1.066, 0, 2.881, 1.743, 1.347, 0x727680, Ink.slate);
    k.box(0, 1.949, 0, 3.079, 0.073, 1.484, 0xaa9b94);
    for (const d of [-1, 1]) {
      k.box(d * 1.132, 0.146, 0, 0.218, 0.314, 1.196, lead);
      k.rod([d * 0.696, 1.011, 0.648], [d * 0.696, 1.011, 0.703], 0.611, tar, Ink.grille, 19);
      k.ring(d * 0.696, 1.011, 0.714, 0.623, 0.044, iron, Ink.shine, 21);
      k.front(0.696 * d, 1.011, 0.746, 0.911, 0.911, 0xffffff, emblem);
      for (let i = -4; i <= 4; i++) {
        const w = 1.143 - 0.039 * i * i;
        k.box(0.696 * d, 1.012 + i * 0.127, 0.784, w, 0.026, 0.036, iron);
      }
    }
  }, units);
  s.copies((k) => {
    k.post(0, 0, 0, 0.123, 10.917, iron, Ink.lacquer, 9, 0.083);
    for (let i = 0; i < 4; i++) {
      k.box(0, 6.13 + i * 1.267, 0, 2.117, 0.111, 0.211, tar, Ink.lacquer);
      for (const d of [-1, 1]) {
        k.post(d * 0.893, 6.136 + i * 1.267, 0, 0.117, 0.366, i % 2 ? red : ivory, Ink.porcelain);
      }
    }
    k.oval(0, 10.989, 0, 0.171, 0.239, 0.172, red, Ink.neon);
  }, poles);
  for (const d of [-1, 1]) {
    for (const z of [0, -30]) {
      for (let i = 0; i < 4; i++) {
        const p = (d2: number): V => [
          d * width + 28 * d * d2,
          level(d * 28 * d2, z) + 6.442 + i * 1.267,
          z + (i % 2 ? 1 : -1) * 0.893 + (z ? -1 : 1) * width,
        ];
        cable(k, p(0), p(1), 4.717 + 0.613 * sin(i * 3.1), 0.033, ink);
      }
    }
  }
  s.flush();
}
const brass = 0xad7356;
function aerial(s: Stage, d: number) {
  const x = d * 28,
    y = level(x, 0),
    k = s.k;
  const side = d > 0 ? "East" : "West";
  const bit = d < 0 ? 1 : 2,
    on = () => !!(s.memory.frequency & bit);
  const color = d < 0 ? colors[1] : colors[0],
    tune = d < 0 ? 0.749 : 1;
  k.post(x, y, 0, 2.17, 0.443, iron, Ink.lacquer, 21, 1.849);
  k.post(x, y + 0.419, 0, 1.849, 0.136, color, Ink.luminous, 18);
  k.post(x, y + 0.522, 0, 1.631, 2.184, tar, Ink.grille, 13, 1.371);
  k.post(x, y + 2.68, 0, 1.384, 0.323, brick, Ink.lacquer, 19);
  k.post(x, y + 2.842, 0, 0.567, 6.173, lead, Ink.lacquer, 12);
  for (let i = 0; i < 8; i++) {
    const a = (i * TAU) / 8;
    k.rod(
      [x + 1.452 * sin(a), y + 1.746, 1.452 * cos(a)],
      [x + 0.286 * sin(a), y + 8.416, 0.286 * cos(a)],
      0.077,
      brick,
      Ink.lacquer,
      7,
    );
    k.post(x + 1.413 * sin(a), y + 0.511, 1.413 * cos(a), 0.149, 1.96, brick, Ink.lacquer, 7);
    k.post(x + 1.413 * sin(a), y + 2.414, 1.413 * cos(a), 0.111, 0.211, color, Ink.neon);
  }
  for (const yaw of [(-d * PI) / 2, PI, 0]) {
    k.local(x, y, 0, yaw, () => {
      k.box(0, 1.734, 1.638, 1.676, 0.823, 0.213, iron, Ink.lacquer);
      k.front(0, 1.723, 1.774, 1.513, 0.628, 0xffffff, label(s, side.toUpperCase(), "", ink, color, 2.413, true));
      k.box(0, 1.171, 1.881, 1.721, 0.416, 0.424, lead, Ink.grille);
      k.post(0, 1.317, 1.966, 0.214, 0.217, color, Ink.neon, 17);
    });
  }
  s.post(x, 0, 2.146);
  const head = s.group(x, y + 8.854, 0);
  const disc = s.draw(
    0,
    0,
    0,
    (k) => {
      const dish = (a: number, r: number): V => [r * sin(a), r * cos(a), 0.112 * r * r];
      k.sheet(
        64,
        26,
        (u, v) => dish(u * TAU, 0.436 + v * 5.173),
        (u, v) => (v < 0.031 || v > 0.961 ? color : Math.round(u * 16) % 2 ? cement : 0xb0b9bc),
        Ink.mosaic,
        2,
        32,
        14,
      );
      for (let i = 0; i < 24; i++) {
        const a = (i * TAU) / 24;
        for (let j = 0; j < 7; j++) k.rod(dish(a, 0.811 * j), dish(a, 0.811 * (j + 1)), 0.054, tar, Ink.lacquer, 7);
        if (!(i % 3)) k.rod(dish(a, 3.84), [0, 0, 4.831], 0.079, iron, Ink.shine, 6);
        k.oval(...dish(a, 5.604), 0.227, 0.214, 0.233, color, Ink.neon);
      }
      k.rod([0, 0, -1.614], [0, 0, 0.584], 1.176, iron, Ink.lacquer, 18);
      k.rod([0, 0, 0.561], [0, 0, 4.711], 0.281, brick, Ink.lacquer);
      k.ring(0, 0, 3.558, 5.614, 0.131, color, Ink.neon, 48);
      k.oval(0, 0, 4.724, 1.31, 1.33, 1.38, ivory, Ink.luminous, 19, 11);
    },
    0,
    head,
  );
  const arcs = new Ensemble(s, 4, (k) => k.ring(0, 0, 0, 1, 0.009, color, Ink.luminous, 43), disc);
  const glow = s.light(x - 2.316 * d, y + 5.414, 0, 20.11, color, 7.614, 0.057);
  const field = s.hum(x, 0, 29, d === 1 ? 47 : 40, "reed", 0.776);
  let phase = Number(on()),
    last = -6;
  const receiver = s.note(x, 0, 5.719, "Call the sky", (a) => {
    s.memory.frequency ^= bit;
    last = a.age;
    a.save();
    a.sound("lure", x, 0, tune, 1.314);
    a.sound("wire", x, 0, tune * 0.5, 0.749);
  });
  s.approach(receiver, 4.726);
  s.each((a) => {
    const u = a.t;
    phase = blend(phase, Number(on()), 1.214, a.dt);
    const v = a.age - last;
    head.rotation.y = -d * (1.244 - phase * 0.812 + 0.316 * sin(0.371 * u)) - 0.182 * phase;
    head.rotation.x = -0.169 - 0.711 * phase + 0.111 * sin(u * 0.467);
    disc.rotation.z = u * (0.113 + 0.231 * phase);
    glow.gain = 8.65 + phase * 4.891 + fade(3, 0, v) * 9.116;
    field.gain = 0.762 + phase * 0.341;
    field.key = (d === 1 ? 47 : 40) + phase * 5;
    if (phase > 0.1)
      for (let j = 0; j < 4; j++) {
        const q = (j / 4 + u * 0.291) % 1;
        const size = 1.197 + q * 7.186;
        arcs.put(0, 0, 5 + q * 12, size, size, size);
      }
    arcs.flush();
  });
}

function leads(s: Stage) {
  const k = s.k;
  for (const d of [-1, 1]) {
    const on = () => !!(s.memory.frequency & (d < 0 ? 1 : 2));
    const col = d === 1 ? colors[0] : colors[1];
    const lines = new Ensemble(s, 96, (k) => k.oval(0, 0, 0, 0.199, 0.124, 0.228, col, Ink.neon, 7, 5));
    const nodes: V[] = [
      [0.102 * d, 0, 0],
      [28 * d, 0, 0],
      [28 * d, 0, -30],
      [0.66 * d, 0, -30],
      [0.66 * d, 0, -60.213],
    ];
    const curve = (n: number, u: number): V => {
      const a = nodes[n],
        b = nodes[n + 1];
      const x = a[0] + u * (b[0] - a[0]) + 0.067 * sin(32 * u);
      const z = a[2] + u * (b[2] - a[2]) + 0.061 * cos(31 * u);
      return [x, level(x, z) + 0.077, z];
    };
    for (let n = 0; n < 4; n++) {
      for (let i = 0; i < 44; i++)
        k.rod(curve(n, i / 44), curve(n, (i + 1) / 44), 0.047, n === 0 ? col : red, Ink.lacquer, 5);
    }
    s.each((a) => {
      const ready = on();
      for (let n = ready ? 1 : 0; n < (ready ? 4 : 1); n++)
        for (let i = 0; i < 25; i++) {
          const t = (i / 25 + a.t * 0.103) % 1;
          lines.put(...curve(n, t), 0.716 + 0.38 * sin(i * 1.844 + 2.131 * a.t));
        }
      lines.flush();
    });
  }
  const y = level(0, 0);
  for (const d of [-1, 1]) {
    k.post(3.721 * d, y, -3.214, 0.143, 5.772, lead, Ink.grille, 12);
    for (let i = 0; i < 4; i++) k.post(3.721 * d, y + i * 0.511, -3.214, 0.157, 0.226, butter);
    k.oval(3.724 * d, y + 5.887, -3.214, 0.277, 0.371, 0.278, red, Ink.luminous);
    s.post(3.721 * d, -3.214, 0.194);
  }
  k.box(0, y + 5.318, -3.214, 7.664, 0.181, 0.211, lead);
  for (const angle of [0, PI]) {
    for (const d of [-1, 1]) {
      const left = cos(angle) * d < 0;
      placard(
        s,
        1.78 * d,
        y + 4.448,
        -3.214 + 0.133 * cos(angle),
        3.538,
        1.221,
        angle,
        d < 0 ? (left ? "←  WEST" : "WEST  →") : left ? "←  EAST" : "EAST  →",
        "",
        ink,
        d < 0 ? colors[1] : colors[0],
      );
    }
  }
  s.flush();
}

function thread(s: Stage) {
  const z = -60.721,
    y = level(0, z),
    k = s.k,
    m = s.memory;
  k.post(0, y, z, 2.316, 0.337, iron, Ink.grille, 22, 2.156);
  k.post(0, y + 0.306, z, 2.071, 0.202, brick, Ink.lacquer, 22, 1.91);
  k.post(0, y + 0.477, z, 1.891, 0.073, blue, Ink.luminous, 22);
  k.post(0, y + 0.511, z, 1.866, 0.172, lead, Ink.grille, 22);
  s.post(0, z, 2.194);
  for (const d of [-1, 1]) {
    k.post(d * 3.523, y, z, 0.137, 9.671, brick, Ink.lacquer, 12);
    k.box(d * 3.521, y + 8.722, z, 3.714, 0.114, 0.118, lead);
    k.rod([d * 3.521, y + 6.936, z], [d * 4.978, y + 8.722, z], 0.079, lead, Ink.shine);
    k.oval(d * 3.521, y + 9.751, z, 0.271, 0.379, 0.271, red, Ink.neon);
    s.post(d * 3.521, z, 0.161);
    for (let j = -2; j <= 2; j++) {
      const x = 3.521 * d + 0.617 * j;
      k.post(x, y + 8.712, z, 0.114, 0.324, ivory, Ink.porcelain, 9);
      cable(k, [x, y + 8.977, z], [d * 22 + j * 1.4, y + 32.17, z - 23], 4.371 + j * 0.311, 0.047, ink);
      if (j < 1) cable(k, [x, y + 8.977, z], [x + 1.033, y + 9.641, z - 21], 4.291 + j * 0.127, 0.03, ink);
    }
    const enabled = () => !!(m.frequency & (d > 0 ? 2 : 1));
    const col = colors[d > 0 ? 0 : 1];
    const bulb = s.draw(1.417 * d, y + 1.056, z + 1.14, (k) => {
      k.post(0, -0.31, 0, 0.277, 0.363, tar, Ink.lacquer, 14);
      k.oval(0, 0.084, 0, 0.493, 0.466, 0.497, col, Ink.neon, 12, 9);
    });
    s.each((a) => {
      bulb.position.y = y + 1.056 + Number(enabled()) * (0.843 + 0.161 * sin(4.2 * a.t));
    });
  }
  k.box(0, y + 7.691, z, 7.316, 0.311, 0.316, lead, Ink.lacquer);
  placard(s, 0, y + 7.734, z + 0.227, 5.21, 1.213, 0, "LOST  +  FOUND", "", ink, butter);
  const net = s.group(0, y + 0.673, z);
  s.draw(
    0,
    0,
    0,
    (k) => {
      for (let j = 0; j < 18; j++) {
        const a = (j * TAU) / 18;
        const pt = (t: number): V => {
          const q = a + t * 0.841 * sin(j * 4.113);
          const r = 1.743 - 0.719 * t * t;
          return [sin(q) * r, t * 5.461, r * cos(q)];
        };
        for (let i = 0; i < 12; i++) k.rod(pt(i / 12), pt((i + 1) / 12), 0.022, j % 2 ? red : ink, Ink.lacquer, 5);
      }
      k.post(0, 5.417, 0, 1.13, 0.227, iron, Ink.lacquer, 18);
    },
    0,
    net,
  );
  const jelly = s.draw(0, y + 3.712, z, (k) => lantern(k, blue));
  const light = s.light(0, y + 4.181, z + 1.716, 17.561, blue, 7.411);
  const noise = s.hum(0, z, 23, 47, "breath", 0.91);
  let freed = m.lantern ? -10 : Infinity;
  const jellyfish = s.note(
    0,
    z,
    5.961,
    () => (m.lantern ? "Recall the light" : "Touch the light"),
    (a) => {
      m.lantern = true;
      m.lit = true;
      a.save();
      freed = a.age;
      a.sound("lure", 0, z, 0.676, 1.217);
      a.sound("paper", 0, z, 0.581, 0.821);
    },
    (a) => !m.lantern || a.age - freed > 5.863,
  );
  if (!m.lantern) s.approach(jellyfish, 4.48);
  s.each((a) => {
    const u = a.age - freed;
    const rise = fade(0, 2.131, u);
    const setting = fade(2.164, 5.239, u);
    net.scale.y = 1 - 0.987 * rise;
    net.visible = rise < 0.986;
    const theta = 0.573 * a.t;
    jelly.position.y = y + 3.91 + 0.239 * sin(a.t * 2.11) + 1.716 * rise;
    jelly.position.z = z + 0.911 * rise;
    jelly.rotation.z = 0.117 * sin(theta);
    jelly.rotation.y = 0.387 * sin(0.673 * theta);
    jelly.scale.setScalar(0.847 + 0.296 * rise - 0.996 * setting);
    jelly.visible = u < 5;
    light.gain = 6.912 + rise * 5.817 - setting * 11.31;
    noise.gain = 1.13 - setting * 0.82;
  });
  mailbox(s, 5.627, z + 2.647, -1.423, "post", -1, y);
}

export function pendulum(s: Stage) {
  s.air = weather({
    zenith: 0x081233,
    horizon: 0xab3b56,
    ground: 0x130f30,
    skylight: 0x4775a1,
    beam: 0x856cac,
    fog: 0x4e255a,
    tint: 0x52ccdc,
    source: [-0.543, -0.423, -1],
    sunSize: 0.213,
    style: 13,
    reach: 171,
    field: 0.317,
    haze: 0.671,
    shine: 0.47,
    grain: 0.969,
    motes: 0.742,
  });
  s.spawn = { x: 0, z: 34.116, yaw: 0.041, pitch: 0.239 };
  s.floor = level;
  s.steps = "clack";
  invertedCity(s);
  roofs.forEach(([x, z], index) => deck(s, x, z, index));
  roofwork(s);
  leads(s);
  aerial(s, -1);
  aerial(s, 1);
  thread(s);
  flotilla(s);
  const k = s.k;
  k.box(0, 2.732, 37.944, 5.613, 5.681, 0.713, tar, Ink.mosaic);
  k.local(0, 0, 37.437, PI, () => {
    k.front(0, 2.591, 0, 3.761, 5.31, red, Ink.portal);
    k.front(0, 2.622, 0.063, 2.31, 0.939, 0xffffff, label(s, "000", "", butter, tar, 2.46, true));
  });
  for (const d of [-1, 1]) k.post(d * 2.134, 0, 37.411, 0.063, 5.711, red, Ink.neon);
  s.wall(0, 37.839, 5.776, 0.916);
  s.door(0, 37.21, 1.963, "corridor");
  mailbox(s, 3.691, 33.131, -1.026);
  s.each((a) => {
    const dusk = 0.719 + 0.493 * sin(a.t * 0.163) + 0.56 * a.focus;
    s.air.channel = blend(s.air.channel, dusk, 0.819, a.dt);
    s.air.fog = wash(0x4e255a, 0x304581, 0.5 * s.air.channel);
  });
}
