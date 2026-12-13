import { TAU } from "../map";
import type { V, Kit } from "../kit";
import { Ink, Stage, fade, blend, pose, weather, cable } from "./stage";
import { ink, red, butter, ivory, watch, label, placard } from "./relics";
import { mailbox, badge, letter } from "./mailbox";
import { gold, mail, insignia, hex } from "./postage";
import { shaft } from "./shaft";
import { Ensemble } from "./ensemble";

const { sin, cos, PI, floor } = Math;
const milk = 0xffe7bd,
  iron = 0x293443,
  tooth = 0x526472,
  shale = 0x15333d,
  tin = 0xa2a79f;
const paint = [0x00d9ff, 0xff2581, 0xffd918];
const keys = ["Cyan", "Magenta", "Yellow"];
type Press = { colors: number; heat: number; pulse: number; slip: number; spun: number };
const point = (a: number, r: number, z: number): V => [cos(a) * r, sin(a) * r, z];
const at = [
  [-10.831, 2.713],
  [0, -6.118],
  [10.831, 2.713],
];

export function page(s: Stage, j: number) {
  return s.signs.tile("paper-" + j, (c, w, h) => {
    const dark = "#21192d";
    c.fillStyle = "#f2deb5";
    c.fillRect(0, 0, w, h);
    c.strokeStyle = dark;
    c.lineWidth = 2;
    c.strokeRect(8, 8, 240, 240);
    c.fillStyle = dark;
    c.textAlign = "center";
    c.font = "bold 37px Georgia,serif";
    c.fillText("The Fold", 128, 40);
    c.font = "bold 11px monospace";
    c.fillText("LATE EDITION     /     NO. 0" + (j + 1), 128, 55);
    c.fillRect(12, 59, 232, 4);
    c.font = "bold 25px Arial,sans-serif";
    c.fillText(["SKY ON STRIKE", "LOST AT SEA", "SLEEP SOLD OUT", "CITY FOLDS UP"][j], 128, 86, 229);
    c.fillStyle = hex([paint[0], paint[1], paint[2], 0xd0a6f4][j]);
    c.fillRect(14, 94, 145, 94);
    insignia(c, j, 82, 141, 93, dark, "#f2deb5");
    c.fillStyle = dark;
    for (let i = 0; i < 20; i++) c.fillRect(166, 97 + i * 4.6, 29 + s.rng() * 44, 2);
    for (let j = 0; j < 3; j++) {
      const x = 14 + j * 77;
      c.fillRect(x, 195, 69, 5);
      for (let i = 0; i < 9; i++) c.fillRect(x, 204 + i * 4.6, 34 + s.rng() * 36, 1.8);
    }
  });
}

function gear(k: Kit, r: number, n: number, col: number) {
  k.ring(0, 0, 0, r * 0.78, r * 0.116, col, Ink.lacquer, n * 2);
  k.ring(0, 0, 0.111, r * 0.829, r * 0.046, tin, Ink.shine, n * 2);
  k.rod([0, 0, -0.47], [0, 0, 0.47], r * 0.239, col, Ink.lacquer, 16);
  k.rod([0, 0, 0.47], [0, 0, 0.571], r * 0.121, tin, Ink.shine, 8);
  for (let i = 0; i < n; i++) {
    const a = (i * TAU) / n;
    k.box(...point(a, r * 0.904, 0), r * 0.187, (r * 3.13) / n, r * 0.22, col, Ink.lacquer, 0, 0, a);
    if (i % 3 === 0) {
      k.rod(point(a, r * 0.183, 0), point(a, r * 0.724, 0), r * 0.046, col, Ink.lacquer, 7);
      k.oval(...point(a, r * 0.768, r * 0.149), r * 0.098, r * 0.098, r * 0.04, ivory, Ink.shine, 7, 5);
    }
  }
}

function roller(s: Stage) {
  const k = s.k;
  const pages = [0, 1, 2, 3].map((j) => page(s, j));
  for (const [x, y, r, n, sign] of [
    [0, 3.141, 3.126, 24, 1],
    [2.413, 7.723, 2.317, 18, -1],
    [-2.187, 8.896, 2.551, 18, 1],
    [0.74, 13.261, 2.793, 24, -1],
  ]) {
    const cogs = [0x315979, iron].map((color) => new Ensemble(s, 6, (k) => gear(k, r, n, color)));
    s.each((a) => {
      const turn = (sign * a.t * 12.31) / n;
      for (const d of [-1, 1]) {
        for (let m = 0; m < 5; m++)
          cogs[m % 2].put(d * 15.846, y, 9 * m - 24 + d * x, 1, 1, 1, -d * PI * 0.5, 0, turn + m * 0.456);
      }
      cogs.forEach((batch) => batch.flush());
    });
  }
  const rows = [],
    sheets: ReturnType<Stage["group"]>[] = [];
  for (const d of [-1, 1]) {
    const x = d * 23.774;
    k.box(x, 13.77, 0, 1.31, 29.46, 64, shale, Ink.bricks);
    k.box(x * 0.861, 12.561, 0, 1.251, 26.237, 63, iron, Ink.grille);
    for (let j = -3; j <= 3; j++) {
      const z = 8 * j;
      rows.push(pose(18.844 * d, 0, z, -d * PI * 0.5));
      k.box(0, 17.411, z, 43.778, 0.622, 0.744, shale, Ink.lacquer);
      for (const r of [-1, 1]) {
        cable(k, [20.51 * d, 12.61, z], [r * 5.117, 17.711, z + 0.23], 2.437, 0.076, ink);
        k.box(5.913 * r, 17.719, z, 0.374, 4.914, 0.464, tin);
      }
      const sheet = s.group(16.511 * d, 14.761, z + 0.254, -d * PI * 0.5);
      sheets.push(sheet);
      const n = (j + 3 + (d === 1 ? 2 : 0)) % 4;
      s.draw(
        0,
        0,
        0,
        (k) => {
          for (let i = 0; i < 3; i++) {
            k.box(0, -1.719 - 3.297 * i, 0, 2.314, 3.341, 0.042, milk);
            k.front(0, -1.719 - 3.297 * i, 0.033, 2.337, 3.293, 0xffffff, pages[(n + i) % 4]);
          }
          k.rod([-1.621, 0.014, 0], [1.621, 0.014, 0], 0.196, iron, Ink.shine, 10);
        },
        0,
        sheet,
      );
    }
    s.wall(d * 16.419, 0, 1.92, 61.321);
    for (let j = -2; j <= 2; j++) {
      k.box(d * 14.311, 0.328, j * 9, 1.941, 0.691, 8.711, red, Ink.lacquer);
      k.box(d * 14.311, 0.711, j * 9, 1.924, 0.136, 8.711, milk, Ink.paper);
      for (let i = 0; i < 11; i++) k.box(d * 14.311, 0.793, j * 9 - 3.963 + i * 0.761, 1.919, 0.078, 0.111, iron);
    }
    s.wall(d * 14.421, 0, 2.236, 46.725);
  }
  s.copies((k) => {
    k.box(0, 8.849, 0, 1.427, 17.713, 1.556, 0x84304b, Ink.lacquer);
    k.box(0, 17.131, 1.217, 2.323, 0.612, 4.301, tooth, Ink.shine);
    for (let i = 0; i < 3; i++) {
      const h = 5.5 * i;
      k.box(0, h + 1.513, 0, 1.72, 0.344, 1.756, iron, Ink.grille);
      k.box(0, h + 3.733, 0.823, 0.817, 3.331, 0.374, tin);
      k.front(0, h + 3.733, 1.028, 0.423, 2.776, butter, Ink.strip);
    }
  }, rows);
  s.each((a) => {
    sheets.forEach((sheet, i) => {
      sheet.rotation.x = 0.241 * sin(a.t * 0.918 + i * 1.461);
      sheet.rotation.z = 0.137 * sin(a.t * 1.127 + i * 2.752);
    });
  });
  k.box(0, 21.537, 0, 52, 0.961, 68, shale, Ink.ceiling);
  k.box(0, 11.327, 26.718, 48, 23.772, 0.739, tooth, Ink.bricks);
  k.box(0, 11.327, -29.718, 48, 23.772, 0.739, tooth, Ink.bricks);
  for (let j = -2; j <= 2; j++) {
    const z = j * 10.711;
    for (const d of [-1, 1]) {
      const x = 5.836 * d;
      k.box(x, 14.34, z, 8.117, 0.261, 0.511, ivory, Ink.luminous);
      for (const t of [-1, 1]) k.post(x + 3.241 * t, 14.471, z, 0.061, 6.596, tin);
      const o = s.group(x, 14.13, z, 0);
      o.rotation.x = 1.421;
      shaft(s, o, 19, 0.531, 4.71, butter, 0.138);
    }
  }
  for (let i = 0; i < 3; i++) {
    const x = (i - 1) * 4.281;
    k.rod([x, 0.32, -24], [x, 0.32, 25.618], 2.069, iron, Ink.grille, 24);
    k.box(x, 2.013, 0, 4.393, 0.407, 54, shale, Ink.lacquer);
  }
  k.flat(0, 2.232, 0, 32.817, 58.921, iron, Ink.mosaic, 33, 59);
  s.floor = () => 2.246;
  for (let i = -4; i <= 4; i++) {
    const z = i * 5.783;
    k.flat(0, 2.247, z, 27.539, 0.061, ink);
    for (const d of [-1, 1]) {
      k.flat(13.384 * d, 2.251, z, 0.193, 5.787, gold, Ink.luminous);
      k.flat(9.061 * d, 2.251, z, 0.074, 5.787, tin, Ink.shine);
      k.flat(4.713 * d, 2.251, z, 0.096, 5.787, tin, Ink.shine);
    }
  }
  s.fence(-14.192, -28.843, 14.192, 25.716);
  s.flush();
}

function inkwell(s: Stage, press: Press, index: number) {
  const k = s.k;
  const [x, z] = at[index];
  const base = 2.249,
    dye = paint[index],
    bit = 1 << index;
  const name = keys[index],
    angle = index === 1 ? 0 : Math.sign(-x) * 0.491;
  const root = s.group(x, base, z, angle);
  const cap = label(s, name.toUpperCase(), "", ink, milk, 3.471, true);
  const hue = label(s, name.slice(0, 1), "", dye, ink, 1, true);
  s.draw(
    0,
    0,
    0,
    (k) => {
      k.post(0, 0, 0, 2.261, 0.631, iron, Ink.lacquer, 12);
      k.post(0, 0.471, 0, 2.188, 0.711, shale, Ink.grille, 12, 1.923);
      k.post(0, 1.161, 0, 2.146, 0.234, dye, Ink.spot, 21);
      k.post(0, 1.382, 0, 2.189, 0.313, iron, Ink.shine, 19);
      k.post(0, 1.62, 0, 1.147, 9.226, tooth, Ink.grille, 19);
      k.post(0, 10.261, 0, 2.316, 0.534, iron, Ink.lacquer, 19);
      k.post(0, 10.742, 0, 2.169, 0.173, dye, Ink.spot, 19);
      k.post(0, 10.883, 0, 2.146, 0.513, shale, Ink.lacquer, 19, 1.17);
      k.post(0, 11.267, 0, 0.711, 7.913, tooth, Ink.shine, 13);
      k.box(0, 2.248, 1.842, 3.421, 1.121, 0.561, iron, Ink.lacquer);
      k.front(0, 2.236, 2.133, 3.131, 0.921, 0xffffff, cap);
      k.box(0, 9.173, 1.331, 2.116, 2.236, 0.611, dye, Ink.spot);
      k.front(0, 9.187, 1.661, 1.94, 1.967, 0xffffff, hue);
      for (const dir of [-1, 1]) {
        k.post(2.037 * dir, 1.647, 0, 0.169, 8.661, gold, Ink.shine);
        k.post(2.332 * dir, 2.781, 0, 0.044, 6.237, dye, Ink.spot);
        k.post(1.814 * dir, 2.316, 1.163, 0.08, 6.317, tin, Ink.lacquer);
        k.post(1.961 * dir, 6.271, 0, 0.331, 1.173, iron, Ink.lacquer);
        for (let i = 0; i < 8; i++) {
          k.box(dir * 1.637, 3.118 + i * 0.651, 0.913, 0.411, 0.092, 0.11, i % 2 ? ivory : dye, i % 2 ? 0 : Ink.spot);
        }
      }
      k.box(0, 0.673, 2.284, 1.724, 1.336, 1.113, shale, Ink.lacquer);
      k.post(0, 1.332, 2.416, 0.646, 0.229, iron, Ink.shine, 24);
    },
    0,
    root,
  );
  const lever = s.draw(
    0,
    1.53,
    2.416,
    (k) => {
      k.post(0, 0, 0, 0.531, 0.391, dye, Ink.spot, 21);
      k.post(0, 0.379, 0, 0.491, 0.071, dye, Ink.lacquer, 21, 0.431);
    },
    0,
    root,
  );
  const fluid = s.draw(
    0,
    1.647,
    0,
    (k) => {
      k.post(0, 0, 0, 1.481, 8.771, dye, Ink.lacquer, 27);
      for (let i = 0; i < 39; i++) {
        const a = (i * TAU) / 39,
          r = 0.211 + 0.089 * sin(7.565 * i);
        k.oval(1.377 * sin(a), 4.614 + 0.819 * ((i % 7) - 3), 1.377 * cos(a), r, r * 3, r, dye, Ink.spot);
      }
    },
    0,
    root,
  );
  const eye = watch(s, 0, 5.627, 1.714, 1.726, 0, dye, root);
  const cast = s.light(x + sin(angle) * 3, 5.913, z + cos(angle) * 3, 13, dye, 5.928);
  const pad = s.hum(x, z, 16, 46 + [0, 7, 11][index], "motor", 0.919);
  const down = () => index !== 1 || press.heat < 0.69;
  s.post(x, z, 2.316, down);
  const sx = x + 2.62 * sin(angle),
    sz = z + 2.62 * cos(angle);
  s.post(sx, sz, 0.747, down);
  const toward = (v: number): V => [x * (1 - v), 2.267, (z - 2.14) * (1 - v) - 18 * v];
  for (let i = 0; i < 28; i++) k.rod(toward(i / 28), toward((i + 1) / 28), 0.117, dye, Ink.lacquer, 6);
  let hit = -12;
  const streak = new Ensemble(s, 23, (k) => k.oval(0, 0, 0, 0.212, 0.13, 0.211, dye, Ink.spot, 7, 5));
  s.note(
    sx,
    sz,
    4.861,
    "Print " + name.toLowerCase(),
    (a) => {
      press.colors ^= bit;
      hit = press.pulse = a.age;
      a.sound("stamp", x, z, 0.673 + index * 0.146, 1.086);
      a.sound("vowel", x, z, [0.717, 1.071, 1.343][index], 0.946);
    },
    (a) => down() && a.age - hit > 0.526,
  );
  s.each((a) => {
    if (index === 1) root.position.y = base + 8.331 * fade(0.426, 1, press.heat);
    const f = Math.max(fade(2.62, 0.14, a.age - hit), fade(10, 2, Math.hypot(a.p.x - x, a.p.z - z)), 0.5 * press.heat);
    lever.position.y = 1.53 - 0.336 * f + 0.073 * (1 - f) * sin(3.119 * a.t);
    fluid.scale.y = 0.313 + 0.687 * f + 0.036 * sin(a.t * 1.437 + index);
    cast.gain = 2.03 + f * 6.1;
    pad.gain = 0.31 + 0.831 * f;
    eye.position.y = 5.671 + 0.561 * sin(a.t * 0.941 + index) + f * 0.841;
    eye.rotation.z = 0.171 * sin(a.t * 0.811) + TAU * f;
    if (f > 0.01)
      for (let i = 0; i < 23; i++) {
        const u = (i / 23 + a.t * 0.412) % 1;
        if (u < f) streak.put(...toward(u), 1.23);
      }
    streak.flush();
  });
}

function paperMill(s: Stage, press: Press) {
  const k = s.k,
    z = -21.141;
  const plate = badge(s, 3, mail[3].color, ink);
  const roll = s.group(0, 7.814, z);
  const sheets = page(s, 3);
  for (const d of [-1, 1]) {
    const x = d * 5.633;
    k.box(x, 7.529, z, 2.34, 11.581, 7.36, shale, Ink.lacquer);
    k.box(x, 6.413, z + 3.811, 2.01, 7.341, 0.217, iron, Ink.grille);
    k.box(x, 7.317, z + 3.927, 0.214, 7.436, 0.138, gold, Ink.luminous);
    s.wall(x, z, 2.364, 7.976);
    for (const y of [3.521, 10.681]) {
      const wheel = s.draw(x, y, z + 4.061, (k) => gear(k, 1.481, 12, d > 0 ? red : teal));
      s.each(() => {
        wheel.rotation.z = d * press.spun;
      });
    }
  }
  for (const dir of [-1, 1]) {
    const plane = s.draw(
      0,
      dir * 4.186,
      0,
      (k) => {
        k.rod([-5.31, 0, 0], [5.31, 0, 0], 1.781, milk, Ink.paper, 32);
        for (let n = 0; n < 32; n++) {
          const u = (n * TAU) / 32;
          k.rod(
            [-5.17, 1.77 * sin(u), 1.77 * cos(u)],
            [5.17, 1.77 * sin(u), 1.77 * cos(u)],
            0.048,
            iron,
            Ink.lacquer,
            5,
          );
        }
      },
      0,
      roll,
    );
    s.each(() => {
      plane.rotation.x = dir * press.spun;
    });
  }
  for (let i = 0; i < 3; i++) {
    k.rod([i * 3 - 3, 13.514, z], [i * 3 - 3, 17.956, z], 0.417, paint[i], Ink.shine, 8);
  }
  placard(s, 0, 11.334, z + 1.849, 8.972, 1.996, 0, "AIR MAIL", "", ivory, ink);
  k.box(0, 6.273, z, 8.886, 7.39, 1.71, iron, Ink.lacquer);
  k.front(0, 6.342, z + 0.939, 8.361, 7.122, mail[3].color, Ink.portal);
  k.front(0, 6.213, z + 1.009, 3.271, 3.271, 0xffffff, plate);
  const cover = s.draw(0, 6.414, z + 1.137, (k) => {
    k.front(0, 0, 0, 7.987, 8.166, 0xffffff, sheets);
  });
  s.wall(0, z, 9.17, 2.13);
  const parcel = letter(s, 0, 4.716, z + 3.21, 1.434);
  const gate = s.light(0, 6.38, z + 4.091, 13, mail[3].color, 2.131);
  const sound = s.hum(0, z, 31, 42, "motor", 1.04);
  s.door(0, z + 3.471, 2.277, "flight");
  s.each((a) => {
    const t = a.age - press.pulse;
    const depth = a.p.z;
    const dye = depth > 12 ? 0 : depth > 7 ? 1 : depth > 0 ? 5 : 7;
    s.air.channel = dye ^ press.colors;
    press.heat = blend(press.heat, fade(11.5, 2.91, depth), 4.183, a.dt);
    const boost = fade(0.97, 0.034, t);
    press.spun += a.dt * (0.587 + 1.137 * press.heat + boost * 2.431);
    gate.gain = 1.943 + press.heat * 5.417;
    sound.gain = 0.516 + press.heat * 0.681;
    cover.position.y = 6.414 + press.heat * 4.431;
    cover.scale.y = 1 - press.heat;
    cover.visible = press.heat < 0.991;
    parcel.visible = press.heat > 0.53;
    parcel.position.y = 4.773 + 0.221 * sin(a.t * 2.416);
    const m = floor(press.spun * 1.21);
    if (m !== press.slip) {
      press.slip = m;
      a.sound(m % 2 ? "clack" : "stamp", 0, z, m % 2 ? 0.58 : 0.762, 0.511);
    }
  });
}

const teal = 0x1c7d89;

export function press(s: Stage) {
  const state: Press = { colors: 0, heat: s.from === "flight" ? 1 : 0, pulse: -12, slip: 0, spun: 0 };
  s.air = weather({
    zenith: 0x151626,
    horizon: 0x47414d,
    ground: 0x2a2536,
    skylight: 0x957f92,
    beam: 0xe3ad69,
    sun: 0xe17950,
    tint: 0xc18363,
    source: [0.287, 1, 0.161],
    reach: 98,
    reflection: 2.238,
    style: 9,
    channel: state.colors,
    grain: 0.937,
    shine: 0.286,
    field: 0.267,
    haze: 0.461,
    current: 0.211,
    shimmer: 0.471,
    motes: 0.039,
  });
  s.spawn = { x: 0, z: 19.473, yaw: 0.007, pitch: 0.194 };
  s.arrival("flight", 0, -15.131, PI, 0.172);
  s.steps = "clack";
  roller(s);
  for (let i = 0; i < 3; i++) inkwell(s, state, i);
  paperMill(s, state);
  mailbox(s, 3.411, 21.613, PI - 0.217, "post", -1, 2.24);
  s.light(0, 8.921, 11.314, 21, 0xffab64, 7.111);
  s.hum(11, 10, 31, 45, "pulse", 0.72);
  s.hum(-11, 10, 31, 51, "hiss", 0.57);
}
