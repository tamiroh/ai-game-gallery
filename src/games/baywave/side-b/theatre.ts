import { mailbox } from "./mailbox";
import type { Mesh } from "three";
import { Fx, type Kit, type V } from "../kit";
import { clamp, TAU } from "../map";
import { type Listener, Stage, Ink, pose, weather, fade, blend } from "./stage";
import { Ensemble } from "./ensemble";
import { butter, ivory, ink, placard, pearl } from "./relics";
import { heard } from "./memory";

const { PI, cos, sin, abs, min, max, floor, exp, pow, sqrt } = Math;
const velvet = 0x871732,
  rug = 0x67203a,
  shade = 0x320e25,
  ruby = 0x97072a,
  cherry = 0xe31645,
  gold = 0xd19341,
  brass = 0x855437,
  black = 0x1a1020,
  ocher = 0xffc17b,
  pink = 0xf6939c,
  ice = 0x77daff;
const scale = [0, 2, 3, 5, 7, 8, 11];
const pit = (_x: number, z: number) => 0.059 + 0.153 * max(0, z - 1.1) + 1.716 * fade(-6.423, -12.873, z);

type Song = { open: number; cue: boolean; note: number; hits: number[]; bar: number };
function seat(k: Kit) {
  k.oval(0, 0.68, 0, 1.284, 0.268, 1.192, velvet, 0, 11, 6, 0, 0, 0, 0.476);
  k.oval(0, 1.116, -0.513, 1.29, 1.393, 0.326, shade, 0, 12, 7, -0.089, 0, 0, 0.493);
  k.oval(0, 1.172, -0.47, 1.238, 1.227, 0.377, velvet, 0, 11, 7, -0.141, 0, 0, 0.477);
  k.box(0, 1.462, -0.761, 0.497, 0.231, 0.091, brass);
  k.box(0, 1.472, -0.823, 0.218, 0.074, 0.031, ivory);
  for (const d of [-1, 1]) {
    k.rod([0.633 * d, -0.224, 0.34], [d * 0.656, 0.737, 0.273], 0.075, black, 0, 6, 0.107);
    k.box(0.657 * d, 0.566, 0, 0.137, 0.713, 0.684, shade);
    k.oval(0.657 * d, 0.93, -0.011, 0.187, 0.117, 1.184, brass, 0, 8, 5, 0, 0, 0, 0.52);
  }
}
function tenant(k: Kit) {
  k.oval(0, 1.231, 0, 0.724, 0.862, 0.443, ink, Ink.black, 11, 6, 0, 0, 0, 0.612);
  k.oval(0, 1.946, -0.031, 0.562, 0.719, 0.518, black, Ink.black, 13, 8);
  for (const d of [-1, 1]) {
    k.rod([0.22 * d, 1.52, 0], [0.527 * d, 1, 0.193], 0.128, black, Ink.black);
    k.rod([0.527 * d, 1, 0.193], [0.554 * d, 0.98, 0.496], 0.116, black, Ink.black, 6, 0.081);
  }
}
function lamps(s: Stage) {
  const k = s.k;
  const glasses = [];
  for (const d of [-1, 1]) {
    const x = 20.593 * d;
    k.box(x, 10.493, 1, 1.114, 22.236, 77.61, rug, Ink.paper);
    for (let i = -4; i <= 4; i++) {
      const z = i * 8.774;
      if (i !== -1) {
        k.post(x - 0.652 * d, -0.066, z, 0.676, 21.671, shade, Ink.grille, 10);
        for (const y of [6.417, 11.296, 16.416, 20.853]) {
          k.post(x - 0.672 * d, y, z, 0.842, 0.274, gold, Ink.shine, 11);
          k.post(x - 0.672 * d, y + 0.413, z, 0.82, 0.148, brass);
        }
        s.post(x - 0.652 * d, z, 0.713);
      }
      glasses.push(pose(18.963 * d, 10.034, z));
      s.light(18.14 * d, 8.874, z, 13, ocher, 7.966, 0.069);
    }
    k.box(d * 17.14, 12.119, 2.108, 5.131, 1.18, 71.61, velvet, Ink.grille);
    k.box(d * 14.413, 12.671, 2.186, 0.458, 0.281, 71.623, gold, Ink.shine);
    k.box(d * 14.472, 11.613, 2.186, 0.26, 0.154, 71.623, butter, Ink.luminous);
    k.box(d * 14.397, 14.226, 2.186, 0.29, 0.346, 71.623, gold, Ink.shine);
    for (let i = 0; i < 88; i++) k.post(d * 14.451, 12.517, 37.441 - i * 0.809, 0.081, 1.724, brass);
    for (let j = 0; j < 6; j++) {
      const z = -29 + 11.81 * j;
      k.local(19.561 * d, 16.818, z, (-d * PI) / 2, () => {
        k.box(0, 0, 0, 10.972, 6.83, 0.936, black);
        k.front(0, 0, 0.519, 10.133, 6.383, ruby, Ink.grille);
        k.oval(0, 2.318, 0.49, 11.436, 2.72, 1.373, ruby, Ink.paper, 17, 7);
        for (const sign of [-1, 1]) {
          k.oval(5.114 * sign, 0.271, 0.881, 2.813, 6.667, 1.812, velvet, Ink.paper, 11, 8, 0, 0, -0.311 * sign);
          k.post(4.639 * sign, -0.718, 0.836, 1.348, 0.32, gold, Ink.shine);
        }
      });
    }
  }
  s.copies((k) => {
    k.post(0, -1.436, 0, 0.128, 1.443, gold, 0, 9, 0.67);
    k.oval(0, 0.391, 0, 1.391, 1.973, 1.38, ocher, Ink.strip, 11, 8, 0, 0, 0, 0.641);
    k.post(0, 1.311, 0, 0.641, 0.278, brass, 0, 9, 0.134);
  }, glasses);
}
function auditorium(s: Stage) {
  const k = s.k;
  s.floor = pit;
  k.sheet(
    5,
    120,
    (u, v): V => {
      const x = (u - 0.5) * 42,
        z = 40 - v * 81;
      return [x, pit(x, z), z];
    },
    () => rug,
    Ink.carpet,
    1,
  );
  for (const d of [-1, 1]) {
    for (const x of [1.498, 1.714, 15.716]) {
      k.sheet(
        1,
        63,
        (u, v) => {
          const z = 38.913 - 74.134 * v;
          return [d * x + u * 0.103, 0.061 + pit(x, z), z];
        },
        () => gold,
        Ink.shine,
        1,
      );
    }
    k.box(0, 11, d * 38.941, 41, 22, 0.992, shade, Ink.paper);
  }
  k.box(0, 22.446, 0, 43.921, 0.834, 81.39, 0x130d22, Ink.paper);
  const bulbs = [];
  for (let j = 0; j < 6; j++) {
    const r = 3.412 + 1.813 * j;
    for (let i = 0; i < 52; i++) {
      const a = (i * TAU) / 52;
      bulbs.push(pose(r * sin(a), 21.316 - 0.54 * cos(j * 5), 8 + r * cos(a), 0, 0.232));
    }
  }
  s.copies((k) => k.oval(0, 0, 0, 1.287, 2.013, 1.287, ivory, Ink.neon, 7, 5), bulbs);
  k.post(0, 20.648, 8, 2.71, 1.411, gold, Ink.grille, 32, 4.194);
  k.oval(0, 19.546, 8, 5.89, 2.738, 5.89, butter, Ink.neon, 36, 14);
  s.light(0, 17, 8, 22, 0xf97329, 17.743, 0.132);
  s.fence(-19.256, -37.018, 19.256, 37.569);
  lamps(s);
}
function audience(s: Stage) {
  const places = [],
    people: { x: number; y: number; z: number; q: number; yaw: number; t: number }[] = [];
  for (let j = 0; j < 11; j++) {
    const z = -0.633 + 3.113 * j;
    for (const d of [-1, 1]) {
      for (let i = 0; i < 9; i++) {
        const x = (2.886 + i * 1.566) * d;
        const row = z - 0.007 * x * x;
        const pos = pose(x, pit(x, row), row, PI - d * (0.018 * i + 0.107));
        places.push(pos);
        if (s.rng() < 0.857) people.push({ x, y: pit(x, row), z: row, q: s.rng(), yaw: PI - d * 0.17, t: 0 });
        if (i === 0) s.light(x - d * 0.912, pit(x, row) + 0.613, row, 4, ocher, 0.517);
      }
      s.wall(d * 9.191, z - 0.607, 14.038, 1.384, 0.114 * d);
    }
  }
  s.copies(seat, places);
  s.copies(
    tenant,
    people.map((p) => pose(p.x, p.y, p.z, p.yaw)),
  );
  const masks = new Ensemble(s, people.length, (k) => {
    k.oval(0, 0, 0.138, 0.527, 0.643, 0.319, ivory, Ink.porcelain, 12, 7);
    for (const d of [-1, 1]) {
      k.oval(0.109 * d, 0.086, 0.277, 0.098, 0.132, 0.077, ink, Ink.black);
      k.oval(0.109 * d, 0.086, 0.311, 0.043, 0.051, 0.03, butter, Ink.neon, 6, 4);
    }
    k.oval(0, -0.113, 0.264, 0.129, 0.198, 0.089, ink, Ink.black);
  });
  s.each((a) => {
    const p = a.p;
    for (const m of people) {
      const turn = atan(p.x - m.x, p.z - m.z);
      const factor = fade(-1, 4, m.z - p.z) + a.focus * (1 - fade(7, 35, abs(p.x - m.x) + abs(p.z - m.z)));
      const yaw = m.yaw + atan(sin(turn - m.yaw), cos(turn - m.yaw)) * min(1, factor);
      m.t = blend(m.t, yaw - m.yaw, 2.618 + m.q * 4.116, a.dt);
      masks.put(
        m.x,
        m.y + 1.94,
        m.z,
        1,
        1,
        1,
        m.yaw + m.t,
        0.081 * sin(0.728 * a.t + m.q * 34),
        0.131 * sin(4.14 * m.q + a.t * 0.48),
      );
    }
    masks.flush();
  });
}
const atan = Math.atan2;

function proscenium(s: Stage, song: Song) {
  const k = s.k;
  const z = -12.037;
  const lights = [];
  for (const d of [-1, 1]) {
    k.box(16.441 * d, 10.547, z, 7.04, 19.784, 1.113, shade, Ink.paper);
    k.box(d * 13.501, 9.383, z, 1.073, 18.62, 1.427, gold, Ink.shine);
    s.wall(16.466 * d, z, 7.71, 1.74);
    k.post(15.139 * d, 1.326, z + 0.782, 0.834, 19.336, velvet, Ink.grille, 13, 1.161);
    for (let j = 0; j < 3; j++) {
      const y = 3.168 + j * 7.112;
      k.post(d * 15.163, y, z + 0.706, 1.171, 0.589, gold, Ink.shine, 14);
      k.post(d * 15.163, y + 0.731, z + 0.706, 1.363, 0.274, brass, 0, 13);
    }
    for (let i = 0; i < 22; i++) lights.push(pose(d * 13.481, 1.811 + i * 0.692, z + 0.818, 0, 0.449));
    const curtain = s.draw(0, 0, z - 0.881, (k) => {
      k.sheet(
        93,
        21,
        (u, v) => {
          const t = (1 - u) * 13.472,
            arch = pow(abs(sin(u * PI * 6.1)), 0.476);
          return [t * d, 1.601 + 15.226 * v + 0.216 * arch, 0.568 * cos(u * 52.876) + 0.134 * sin(u * 106.632 + v)];
        },
        (_, v) => (v > 0.024 ? ruby : gold),
        Ink.grille,
      );
    });
    s.each(() => {
      curtain.scale.x = 1 - song.open * 0.823;
      curtain.position.x = d * 11.024 * song.open;
    });
    k.box(12.344 * d, 10.146, -25, 1.327, 17.5, 23.998, ruby, Ink.grille);
    s.wall(13.772 * d, -25.013, 3.927, 24.7);
    s.light(d * 11.881, 6.847, z + 1.21, 16, 0xff2343, 8.48);
  }
  k.box(0, 18.188, z, 28.297, 4.556, 1.682, brass);
  for (let i = 0; i < 34; i++) lights.push(pose(-12.681 + i * 0.766, 16.328, z + 0.892, 0, 0.466));
  s.copies((k) => k.oval(0, 0, 0, 1, 1, 1, 0xffda98, Ink.neon, 10, 6), lights);
  k.box(0, 11.038, -36.162, 32, 19.947, 0.671, black);
  const curves = s.group(0, 10.191, -35.229);
  s.draw(
    0,
    0,
    0,
    (k) => {
      for (let j = 0; j < 52; j++) {
        const a = (j * TAU) / 52;
        const at = (r: number, u: number): V => [r * sin(u), r * cos(u), -0.015 * r];
        k.tri(at(1.085, a), at(10.676, a), at(10.673, a + 0.064), j % 2 ? brass : shade, j % 5 ? 0 : Ink.luminous);
      }
      for (const r of [8.924, 9.469]) k.ring(0, 0, 0.09, r, 0.086, gold, Ink.shine, 79);
    },
    0,
    curves,
  );
  s.each((a) => (curves.rotation.z = a.t * 0.058 + song.open * 1.136));
  placard(s, 0, 18.571, -10.949, 18.71, 3.204, 0, "T H E    C H O I R", "O N E    N I G H T    O N L Y", butter, black);
  const open = (a: Listener) => {
    if (song.cue) return;
    song.cue = true;
    a.sound("train", 0, -12, 1.431, 0.367);
    a.sound("sing", 0, -12, 0.574, 0.889);
  };
  s.note(0, 5, 12.613, "Raise curtain", open, () => !song.cue);
  const wet = s.hum(0, -14, 29, 36, "motor", 0.02);
  s.each((a) => {
    if (a.p.z < 1.079 || a.focus > 0.681) open(a);
    song.open = blend(song.open, song.cue ? 1 : 0, 1.051, a.dt);
    wet.gain = sin(PI * song.open) * 1.01;
  });
}
function singer(s: Stage, id: number, song: Song) {
  const side = id - 2;
  const x = 4.82 * side,
    z = -26.19 + abs(side) * 1.474;
  const y = 10.426 - 2.22 * abs(side);
  const mouth = s.group(x, y, z);
  const big = id === 2;
  const size = big ? 3.305 : 2.153;
  mouth.scale.setScalar(size);
  const main = s.draw(
    0,
    0,
    0,
    (k) => {
      k.oval(0, 0, 0.016, 1.816, 1.203, 0.383, ink, Ink.black, 38, 17, 0.136, 0, 0, 0.872);
      k.oval(0, -0.266, 0.172, 1.155, 0.559, 0.171, 0xad394f, Fx.paint, 16, 9);
      k.oval(0, -0.322, 0.241, 0.059, 0.368, 0.043, 0x732334, Fx.paint, 10, 6);
    },
    0,
    mouth,
  );
  const lips: Mesh[] = [];
  for (const d of [-1, 1]) {
    const upper = d > 0;
    const arc = s.draw(
      0,
      0,
      0,
      (k) => {
        k.sheet(
          35,
          21,
          (u, v) => {
            const x = 2 * u - 1,
              ang = v * TAU;
            const edge = max(0, 1 - x * x) ** 0.757;
            const bow = upper ? 1 - 0.183 * exp(-x * x * 42) : 1;
            const w = 0.162 * edge;
            return [
              x * 0.989,
              d * edge * bow * 0.547 + w * cos(ang) - 0.041 * x * x,
              0.123 + 0.194 * edge + 0.163 * edge * sin(ang),
            ];
          },
          (u, v) => (v > 0.206 && v < 0.281 && abs(u - 0.61) < 0.113 ? pink : upper ? ruby : cherry),
          Ink.lacquer,
        );
        const n = upper ? 7 : 9;
        for (let i = 0; i < n; i++) {
          const x = ((i - (n - 1) * 0.5) * 1.472) / n;
          const q = sqrt(1 - x * x);
          k.oval(
            x,
            d * q * 0.374,
            0.329 - 0.191 * abs(x) ** 2,
            1.376 / n,
            upper ? 0.204 : 0.139,
            0.143,
            ivory,
            Ink.porcelain,
            9,
            6,
            0,
            0,
            -d * x * 0.442,
            0.423,
          );
        }
      },
      0,
      mouth,
    );
    lips.push(arc);
  }
  const light = s.light(x * 0.926, y + 0.163, z + 3.61, 17, big ? 0xff83ad : side > 0 ? ice : ocher, 7.11, 0.024);
  const sound = s.hum(x, z, 31, 48 + scale[id], "reed", 0.107);
  let gap = 0.073;
  s.each((a) => {
    const t = a.t;
    const note = clamp(song.hits[id] - a.age);
    const active = pow(max(0, sin(t * 2.175 + id * 2.453)), 3) * 0.116 + 0.12;
    const vowel = 0.184 + max(active, note * 0.781 + sin(t * 24) * 0.089) + 0.738 * a.focus;
    gap = blend(gap, vowel, 13.619, a.dt);
    main.scale.y = gap;
    for (const arc of lips) arc.scale.y = 0.51 + 0.491 * gap;
    mouth.position.y = y + 0.536 * sin(t * 0.791 + side * 1.76) + 0.376 * note;
    mouth.rotation.y = clamp(atan(a.p.x - x, a.p.z - z), -1.421, 1.421);
    mouth.rotation.x = clamp(atan(y - a.p.y, abs(a.p.z - z)), 0, 0.691);
    mouth.rotation.z = 0.084 * sin(t * 1.883 + id);
    mouth.scale.x = size * (1 - 0.314 * note - 0.087 * a.focus);
    mouth.scale.y = size * (1 + 0.322 * note);
    light.gain = 3.111 + note * 3.465;
    sound.gain = 0.161 + gap * 0.291;
  });
}
function keys(s: Stage, song: Song) {
  const k = s.k;
  const first = -11.7,
    step = 1.381,
    n = 17;
  const z = -15.093;
  const whites: Mesh[] = [];
  const solids: { x: number; i: number }[] = [];
  for (let i = 0; i < n; i++) {
    const x = first + (i + 0.5) * step;
    const key = s.draw(x, 1.839, z, (k) => {
      k.box(0, 0, 0, step - 0.053, 0.172, 5.99, ivory);
      k.box(0, -0.168, 3.001, step - 0.074, 0.298, 0.056, linen);
      k.box(0, 0.098, -2.876, step - 0.12, 0.031, 0.11, gold);
    });
    whites.push(key);
    const ii = i % 7;
    if (i < n - 1 && ii !== 2 && ii !== 6) {
      const note = x + step * 0.5;
      k.box(note, 2.011, z - 1.053, 0.627, 0.364, 3.689, black, Ink.shine);
      k.box(note, 2.143, z + 0.841, 0.56, 0.112, 0.233, ink);
      solids.push({ x: note, i });
    }
  }
  const light = s.light(0, 3.147, z, 9, ice, 1.1);
  for (const x of [-8.71, 0, 8.71]) s.light(x, 6.618, z, 13, ocher, 4.931);
  const voice = (i: number, alter: boolean, a: Listener, level: number, automatic = false) => {
    const j = i % 5;
    const pitch = scale[i % 7] + 12 * floor(i / 7) + Number(alter);
    const rate = 2 ** ((pitch - 12) / 12);
    if (!automatic) a.sound("chord", first + (i + 0.5) * step, z, rate, 0.866);
    a.sound(j % 2 ? "vowel" : "chorus", (j - 2) * 4.82, -21, rate, level);
    song.hits[j] = a.age + 1.049;
  };
  let previous = "",
    last = -2;
  s.each((a) => {
    const i = floor((a.p.x - first) / step);
    const inside = i >= 0 && i < n && abs(a.p.z - z) < 2.991;
    const blackKey = inside && a.p.z < z + 0.817 ? solids.find((b) => abs(b.x - a.p.x) < 0.339) : undefined;
    const idx = blackKey?.i ?? i;
    const id = inside ? (blackKey ? "a" : "b") + idx : "";
    if (id && id !== previous && a.age - last > 0.092) {
      voice(idx, !!blackKey, a, 1.21);
      last = a.age;
    }
    previous = id;
    whites.forEach((o, j) => (o.position.y = blend(o.position.y, id && i === j ? 1.731 : 1.839, 14.71, a.dt)));
    light.x = a.p.x;
    light.gain = inside ? 2.881 : 0;
    if (song.open > 0.656 && a.age > song.bar && a.age - last > 2.11) {
      const pattern = [4, 6, 7, 5, 1, 2, 0, 4, 3, 9, 6, 5, 7];
      const j = pattern[song.note % pattern.length];
      voice(j, false, a, 0.812, true);
      song.bar = a.age + (song.note % 3 === 1 ? 1.041 : 1.49);
      song.note++;
    }
  });
}
const linen = 0xcdb290;

function halls(s: Stage) {
  const k = s.k;
  function door(x: number, z: number, yaw: number, color: number, legend: string) {
    const y = pit(x, z);
    k.local(x, y, z, yaw, () => {
      k.box(0, 2.88, 0, 5.963, 6.139, 0.473, brass);
      k.front(0, 2.627, 0.258, 4.894, 5.637, color, Ink.portal);
      for (const side of [-1, 1]) {
        k.box(side * 2.436, 2.571, 0.343, 0.107, 5.879, 0.136, color, Ink.luminous);
        for (let j = 0; j < 11; j++)
          k.oval(2.72 * side, 0.277 + j * 0.538, 0.343, 0.216, 0.211, 0.307, butter, Ink.strip, 9, 5);
      }
    });
    placard(s, x + 0.38 * sin(yaw), y + 6.446, z + 0.38 * cos(yaw), 6.107, 1.469, yaw, legend, "", color, ink);
    s.light(x + sin(yaw), y + 3.721, z + cos(yaw), 12, color, 4.891);
    s.hum(x, z, 17, 53.861, "bell", 0.627);
  }
  door(0, 37.899, PI, 0xff5341, "CROSSING");
  s.door(0, 37.651, 2.695, "crossing");
  door(-19.05, -6.381, PI / 2, butter, "LOST");
  s.door(-19.146, -6.381, 2.841, "atrium");
  s.arrival("atrium", -14.61, -6.393, PI / 2, 0.121);
  door(19.05, -6.381, -PI / 2, mint, "COLOR BARS");
  s.door(19.11, -6.381, 2.934, "signal");
  s.arrival("signal", 14.61, -6.393, -PI / 2, 0.151);
  door(0, -33.727, 0, pink, "GARDEN");
  s.wall(0, -35.716, 23.637, 3.2);
  s.door(0, -33.418, 2.913, "garden");
  s.arrival("garden", 0, -29.216, PI, 0.039);
}
const mint = 0x8dffbb;
export function theatre(s: Stage) {
  mailbox(s, 3.566, 33.974, -1.892, "flight", 3, pit(3.566, 33.974));
  s.arrival("flight", 1.32, 32.317, -0.042, -0.053);

  s.air = weather({
    zenith: 0x1b101e,
    horizon: 0xcb3145,
    ground: 0x1a0a1e,
    fog: 0x331536,
    skylight: 0x603556,
    beam: 0x6d3456,
    source: [-0.418, 0.743, 0.119],
    tint: 0xffc794,
    sun: butter,
    reach: 114,
    field: 0.216,
    shine: 0.387,
    grain: 0.956,
    haze: 0,
    motes: 1.274,
    warmth: 0,
  });
  s.steps = "hush";
  s.spawn = { x: -0.132, z: 32.516, yaw: 0.008, pitch: -0.04 };
  const song: Song = { note: 0, bar: 0, cue: heard(s.memory, 4), hits: [0, 0, 0, 0, 0], open: 0 };
  auditorium(s);
  audience(s);
  proscenium(s, song);
  keys(s, song);
  for (let i = 0; i < 5; i++) singer(s, i, song);
  halls(s);
  pearl(s, 0, 3.663, -21.721, 4);
}
