import { Matrix4 } from "three";
import type { Kit, V } from "../kit";
import { clamp, dist, wrap } from "../map";
import { Ink, Stage, weather, pose, fade, blend, wash, cable } from "./stage";
import { ink, red, ivory, butter, label, watch } from "./relics";
import { letter, mailbox } from "./mailbox";
import { gold } from "./postage";
import { Ensemble } from "./ensemble";
import { shower } from "./weather";

const { sin, cos, PI, abs, min, max, floor } = Math;
const jade = 0x256663,
  plaster = 0x97ae86,
  pine = 0x185148,
  wood = 0x3c2222,
  mahogany = 0x733531,
  brass = 0xbf8c50,
  blood = 0x981419,
  exit = 0x78ffbb,
  flax = 0xebdaac,
  slate = 0x22192b,
  brassLight = 0xfda138;
const span = 40,
  mid = 2.5,
  which = 3;
type Loop = { laps: number; alarm: number; red: number; beat: number; open: number };

function facade(s: Stage) {
  const k = s.k,
    places = [],
    alley = [];
  for (let i = -13; i <= 13; i++) places.push(pose(0, 0, i * 5 + 2.5));
  s.copies((k) => {
    k.box(-2.949, 2.094, 0, 0.21, 4.33, 5.03, pine, Ink.bricks);
    k.box(-2.811, 2.627, 0, 0.071, 3.24, 5.018, plaster, Ink.damask);
    k.box(0, 4.163, 0, 6.113, 0.219, 5.012, 0xab9d7e, Ink.ceiling);
    k.box(0, 3.973, 2.476, 5.94, 0.193, 0.136, wood);
    for (const d of [-1, 1]) {
      k.box(2.823 * d, 0.54, 0, 0.203, 1.049, 5.012, jade, Ink.grille);
      k.box(d * 2.693, 0.178, 0, 0.197, 0.291, 5.011, wood);
      k.box(d * 2.643, 0.308, 0, 0.173, 0.052, 5.011, brass, Ink.shine);
      k.box(d * 2.672, 1.053, 0, 0.243, 0.146, 5.011, pine, Ink.lacquer);
      k.box(d * 2.678, 0.931, 0, 0.268, 0.044, 5.011, brass, Ink.shine);
      k.box(d * 2.717, 3.727, 0, 0.254, 0.192, 5.014, wood);
      k.box(d * 2.798, 3.906, 0, 0.423, 0.182, 5.017, pine, Ink.lacquer);
      k.box(d * 2.711, 2.003, 2.476, 0.236, 4.026, 0.167, jade, Ink.lacquer);
      k.box(d * 2.617, 2.154, 2.474, 0.089, 2.926, 0.028, brass);
      k.rod([2.391 * d, 3.831, -2.51], [2.391 * d, 3.831, 2.54], 0.076, jade, Ink.shine, 7);
      k.rod([2.181 * d, 3.953, -2.51], [2.181 * d, 3.953, 2.54], 0.042, 0x423444, Ink.shine, 7);
      k.rod([2.342 * d, 3.943, 1.497], [2.342 * d, 3.899, 1.676], 0.141, brass, Ink.lacquer, 7);
    }
    k.box(0.573, 3.766, 0.514, 1.93, 0.061, 0.481, pine, Ink.lacquer);
    k.box(0.573, 3.628, 0.514, 1.866, 0.201, 0.447, 0xc0ad87, Ink.grille);
    k.box(0.573, 3.503, 0.514, 1.851, 0.06, 0.46, wood);
    for (const e of [-1, 1]) {
      k.rod(
        [-0.31, 3.476, 0.51 + e * 0.114],
        [1.469, 3.476, 0.51 + e * 0.114],
        0.054,
        e === 1 ? 0xaeffe0 : 0xf0ffd9,
        Ink.neon,
      );
      k.rod([0.58 + e * 0.767, 3.74, 0.51], [0.58 + e * 0.767, 4.262, 0.51], 0.027, ink);
    }
    k.box(2.823, 3.589, 0, 0.31, 0.283, 4.881, wood);
    k.box(2.811, 1.287, 0, 0.241, 0.438, 5.03, jade, Ink.bricks);
    k.box(2.751, 1.523, 0, 0.387, 0.144, 5.016, wood, Ink.lacquer);
    k.local(2.871, 2.513, 0, -PI / 2, () => k.front(0, 0, 0, 5.01, 1.933, 0xabc3bf, Ink.misted));
    for (let j = -1; j <= 1; j++) {
      const z = 1.243 * j;
      k.box(2.756, 2.512, z, 0.166, 1.989, 0.095, wood, Ink.lacquer);
      k.box(2.661, 2.512, z, 0.042, 1.989, 0.017, brass, Ink.shine);
    }
    k.box(2.787, 3.072, 0, 0.164, 0.065, 4.919, wood);
    k.box(2.736, 2.51, 2.419, 0.442, 2.221, 0.634, pine, Ink.lacquer);
    k.rod([2.436, 1.332, -2.51], [2.436, 1.332, 2.51], 0.071, brass, Ink.shine, 9);
    for (const n of [-1, 1]) {
      k.rod([2.437, 1.321, 1.671 * n], [2.777, 1.183, 1.671 * n], 0.049, brass, Ink.shine);
    }
    k.box(-2.834, 1.119, 1.837, 0.328, 1.617, 0.621, red, Ink.lacquer);
    k.box(-2.619, 1.119, 1.837, 0.136, 1.374, 0.491, wood);
    for (let j = -4; j <= 4; j++) k.box(-2.52, 1.12 + j * 0.118, 1.831, 0.071, 0.044, 0.456, brass, Ink.shine);
  }, places);
  k.flat(0, -0.018, 0, 7.081, 149, 0x703e32, Ink.asphalt);
  k.flat(0, 0.014, 0, 3.776, 149, 0x871a2f, Ink.runner);
  for (const d of [-1, 1]) {
    k.flat(1.904 * d, 0.016, 0, 0.024, 149, brass, Ink.shine);
    k.flat(1.853 * d, 0.018, 0, 0.034, 149, ink);
    k.flat(1.791 * d, 0.019, 0, 0.033, 149, brass, Ink.shine);
  }
  s.fence(-2.614, -64, 2.417, 64, 3.718);
  s.flush();
  for (let i = 0; i < 4; i++) {
    for (let j = -11; j <= 11; j++) {
      const size = 1.1 + 0.36 * sin(5 * j + i);
      const x = 15 + i * 15,
        z = j * 8;
      const y = -16 + 5 * cos(j * PI * 0.2 + i * 0.764);
      if (i % 2) alley.push(pose(x, y, z, -1.463, size));
      else alley.push(pose(x, -y, z, -PI / 2, size).multiply(new Matrix4().makeRotationZ(PI)));
    }
  }
  s.copies((k) => {
    k.box(0, 16, 0, 7.61, 32, 7.91, 0x472837, Ink.bricks);
    k.front(0, 16, 4.038, 7.471, 31.97, 0x996742, Ink.windows, 4, 12);
    for (let i = 0; i < 11; i++) {
      const y = 0.91 + i * 2.694;
      k.box(0, y, 4.26, 7.461, 0.213, 1.66, 0x627986, Ink.bricks);
      k.box(0, y + 0.774, 4.951, 7.413, 0.078, 0.117, brass, Ink.lacquer);
      for (const d of [-1, 1]) k.box(2.941 * d, y + 0.684, 4.481, 0.914, 1.117, 0.611, 0x425162, Ink.grille);
      if (i % 2 === 0) k.front(0, y - 0.211, 4.39, 3.817, 0.061, i % 3 ? 0xf53b27 : butter, Ink.luminous);
    }
  }, alley);
  for (let i = 0; i < 11; i++) {
    const x = 3.77 + 0.36 * i,
      y = 3.93 - i * 0.12;
    for (let j = -4; j <= 4; j++)
      cable(k, [x, y, j * 16], [x, y, (j + 1) * 16], 1.212 + 0.816 * sin(i * 2), 0.018 + (i % 3) * 0.008, ink);
  }
  shower(s, 6, 0, 6, 101, 1320);
}

function suite(k: Kit) {
  k.box(0, 1.604, 0, 2.096, 3.261, 0.324, wood, Ink.lacquer);
  k.box(0, 1.562, 0.151, 1.824, 3.072, 0.123, mahogany, Ink.bark);
  for (const y of [0.644, 1.79, 2.634]) {
    const h = y < 1 ? 1.011 : y < 2 ? 0.937 : 0.577;
    k.box(0, y, 0.197, 1.581, h, 0.077, wood, Ink.lacquer);
    k.box(0, y, 0.244, 1.497, h - 0.069, 0.046, 0x873634, Ink.bark);
    k.box(0, y, 0.283, 1.319, h - 0.231, 0.052, mahogany, Ink.bark);
  }
  for (const d of [-1, 1]) {
    k.box(0.977 * d, 1.605, 0.153, 0.166, 3.291, 0.246, pine, Ink.lacquer);
    k.box(d * 0.911, 1.609, 0.304, 0.024, 3.188, 0.021, brass, Ink.shine);
  }
  k.box(0, 3.228, 0.237, 2.288, 0.167, 0.36, wood, Ink.lacquer);
  k.box(0, 3.286, 0.422, 2.233, 0.049, 0.091, brass, Ink.shine);
  k.box(0.724, 1.339, 0.327, 0.197, 0.486, 0.093, brass, Ink.shine);
  k.oval(0.724, 1.392, 0.433, 0.183, 0.181, 0.176, gold, Ink.shine, 11, 8);
  k.rod([0, 1.868, 0.277], [0, 1.868, 0.386], 0.102, brass, Ink.shine, 13);
  k.rod([0, 1.868, 0.347], [0, 1.868, 0.391], 0.079, ink, Ink.black, 15);
  k.box(0, 0.692, 0.328, 0.913, 0.241, 0.081, brass, Ink.shine);
  k.box(0, 0.719, 0.373, 0.793, 0.077, 0.021, ink, Ink.black);
  k.box(0, 0.813, 0.414, 0.984, 0.074, 0.232, gold, Ink.shine, -0.076);
  k.box(0, 0.083, 0.296, 1.821, 0.073, 0.039, ink, Ink.black);
  k.box(-1.516, 2.981, 0.011, 0.551, 0.158, 0.71, wood, Ink.lacquer);
  k.post(-1.53, 2.651, 0.184, 0.16, 0.401, brass, Ink.shine);
  k.oval(-1.531, 2.761, 0.318, 0.413, 0.484, 0.431, brassLight, Ink.luminous, 17, 9);
  k.oval(-1.53, 2.762, 0.427, 0.461, 0.399, 0.417, butter, Ink.neon, 13, 7);
}
function doors(s: Stage, l: Loop) {
  const k = s.k;
  const labels = ["401", "402", "403", "405", "406", "407", "408", "409"].map((n) =>
    label(s, n, "", butter, slate, 2.66, true),
  );
  const empty = label(s, "000", "", ivory, blood, 2.66, true);
  const symbol = label(s, "ROOF", "", slate, exit, 3.61, true);
  const trim = [],
    frames = [];
  for (let i = -8; i < 16; i++) {
    const z = 17.5 - i * 5,
      index = (i + 8) % 8;
    const special = index === which;
    const near = i >= 0 && i < 8;
    const x = -2.687;
    const plate = s.draw(
      x + 0.353,
      2.663,
      z,
      (k) => k.front(0, 0, 0.008, 1.163, 0.451, 0xffffff, labels[index]),
      PI / 2,
    );
    const omen = s.draw(x + 0.361, 2.663, z, (k) => k.front(0, 0, 0.008, 1.167, 0.453, 0xffffff, empty), PI / 2);
    const glow = s.draw(x + 0.333, 0.081, z, (k) => k.front(0, 0, 0, 1.763, 0.047, red, Ink.neon), PI / 2);
    const lock = { at: -26, reply: 0 };
    if (!near || !special) frames.push(pose(x, 0, z, PI / 2));
    const clap = near ? s.light(-1.97, 2.743, z + 1.49, 4.012, brassLight, 3.249, 0.063) : undefined;
    if (i >= -2 && i < 10) {
      const neon = s.light(0.46, 3.181, z + 0.426, 6.719, 0xbaffe3, 2.489, 0.011);
      const f = s.hum(0.51, z, 7.171, 44 + (i % 2), "motor", 0.231);
      s.each((a) => {
        const flash = sin(3.14 * i + 5.1 * a.t);
        const flutter = (i % 4 === 0 ? max(0, flash) ** 14 : 0) * 0.66;
        neon.gain = (2.86 - 1.52 * l.red) * (1 - a.motion * 0.69 * flutter);
        neon.color = wash(0xb3ffd4, 0xff531f, l.red);
        f.gain = 0.221 + 0.114 * flutter + 0.264 * l.red;
      });
    }
    if (near) {
      const eye = watch(s, x + 0.364, 1.861, z, 0.314, PI / 2, red);
      const knock = s.note(
        x,
        z,
        2.742,
        special ? "Room 000" : "Knock",
        (a) => {
          lock.at = a.age;
          lock.reply = 1;
          a.sound("knock", x, z, 1, 0.821);
          if (special) {
            l.open = a.age;
            a.sound("hinge", x, z, 0.771, 0.818);
          } else l.alarm = a.age;
        },
        (a) => (a.p.x < -0.32 || special) && l.open < 0,
      );
      s.approach(knock, 1.109);
      s.each((a) => {
        const d = a.age - lock.at;
        const awake = fade(0.711, 1.417, d) * fade(5.117, 2.61, d);
        const there = special && abs(a.p.z - z) < 5.13;
        eye.visible = (awake > 0.011 || there || (a.focus > 0.66 && l.laps > 0)) && l.open < 0;
        eye.position.x = x + 0.431 + 0.08 * awake;
        eye.scale.x = 0.197 + 0.166 * awake + 0.137 * (there ? 1 : 0);
        if (lock.reply > 0 && d > 0.592 + 0.219 * lock.reply) {
          a.sound("knock", lock.reply === 3 ? 1.926 : x, z, 1.013 - lock.reply * 0.128, 0.76);
          lock.reply = lock.reply === 3 ? 0 : lock.reply + 1;
        }
        if (clap) {
          clap.gain = 2.446 + awake * 2.736 + Number(there) * 5.277;
          clap.color = there ? 0xf71417 : brassLight;
        }
      });
    }
    if (special && near) {
      const hinge = s.group(x, 0, z + 1.053, PI / 2);
      s.draw(1.053, 0, 0, suite, 0, hinge);
      k.local(x + 0.017, 0, z, PI / 2, () => {
        k.front(0, 1.599, 0.018, 2.188, 3.214, 0x5076d8, Ink.staticHole);
        k.front(0, 2.122, 0.066, 1.416, 0.446, 0xffffff, symbol);
        for (const d of [-1, 1]) {
          k.box(1.123 * d, 1.627, 0.081, 0.128, 3.32, 0.121, blood, Ink.lacquer);
          k.box(1.064 * d, 1.631, 0.218, 0.017, 3.28, 0.071, red, Ink.neon);
        }
      });
      const slit = s.hum(-2.627, z, 9.217, 32, "breath", 1.143);
      s.each((a) => {
        const open = l.open < 0 ? 0 : fade(0, 1.174, a.age - l.open);
        const drift = 1.378 * open;
        hinge.rotation.y = PI / 2 - drift;
        slit.gain = 0.216 + 1.739 * a.focus + open;
        if (open > 0.993) a.cut("pendulum");
      });
    }
    s.each((a) => {
      const sealed = l.open < 0 || !special || !near;
      const overdue = l.laps >= 2 || special;
      const now = overdue || a.focus > 0.747;
      omen.visible = now && sealed;
      plate.visible = !now && sealed;
      glow.visible = sealed && (overdue || special || a.age - lock.at < 0.217);
    });
    if ((i + 8) % 4 === 2) trim.push(pose(0, 0, z));
  }
  s.copies(suite, frames);
  const badge = label(s, "401   –   409", "", ivory, pine, 4.814, true);
  s.copies((k) => {
    k.box(0, 3.09, 0, 2.549, 0.643, 0.211, brass, Ink.shine);
    k.front(0, 3.09, 0.137, 2.436, 0.528, 0xffffff, badge);
    k.local(0, 0, 0, PI, () => k.front(0, 3.09, 0.137, 2.436, 0.528, 0xffffff, badge));
    for (const d of [-1, 1]) k.post(d * 0.911, 3.291, 0, 0.031, 0.89, ink);
  }, trim);
  s.flush();
}

function lost(s: Stage, l: Loop) {
  const k = s.k,
    z = -15.437;
  const gate = s.group(0, 0, z);
  const tile = label(s, "000", "", ink, flax, 2.947, true);
  const exitTile = label(s, "NIGHT POST", "", ivory, pine, 5.016, true);
  s.draw(
    0,
    0,
    0,
    (k) => {
      k.box(0, 1.938, 0, 5.671, 4.117, 0.516, slate, Ink.damask);
      k.box(0, 1.768, 0.279, 2.267, 3.561, 0.314, brass, Ink.lacquer);
      k.front(0, 1.673, 0.464, 2.013, 3.29, red, Ink.portal);
      k.front(0, 2.34, 0.502, 1.336, 0.483, 0xffffff, tile);
      for (const d of [-1, 1]) {
        k.box(d * 1.031, 1.651, 0.437, 0.067, 3.321, 0.112, red, Ink.neon);
        k.oval(d * 1.782, 2.571, 0.381, 0.471, 0.694, 0.721, red, Ink.neon, 12, 8);
      }
    },
    0,
    gate,
  );
  const light = s.light(0, 2, z + 1, 8, red, 0);
  s.door(0, z + 0.513, 1.909, "pendulum", undefined, () => l.laps >= 2);
  s.note(
    0,
    z,
    3.991,
    "Room 000",
    (a) => a.cut("pendulum"),
    () => l.laps >= 2,
  );
  s.wall(0, z, 5.71, 1.13, 0, () => l.laps >= 2);
  s.each((a) => {
    gate.visible = l.laps >= 2;
    light.gain = gate.visible ? 5.611 + 0.681 * cos(a.t * 3.147) : 0;
  });
  mailbox(s, 1.846, 18.411, PI + 0.29);
  k.local(0, 0, 18.343, PI, () => {
    k.box(-1.42, 2.917, 0, 1.941, 0.407, 0.111, wood);
    k.front(-1.42, 2.916, 0.071, 1.864, 0.338, 0xffffff, exitTile);
    k.rod([-0.737, 2.979, 0], [-0.737, 4.213, 0], 0.024, brass);
  });
  s.flush();
}
function porter(s: Stage, l: Loop) {
  const root = s.group(0, 0, 0);
  const bag = s.group(0, 1.246, 0, 0, root);
  const tag = label(s, "DO NOT", "DISTURB", ivory, blood, 1.227, true);
  const sticker = label(s, "H B K", "000", pine, ivory, 1.117, true);
  s.draw(
    0,
    0,
    0,
    (k) => {
      k.oval(0, 0, 0, 1.796, 1.271, 0.821, 0x603226, Ink.bark, 16, 10, 0, 0, 0, 0.235);
      k.oval(0, 0, -0.011, 1.843, 1.314, 0.076, brass, Ink.lacquer, 16, 12, 0, 0, 0, 0.232);
      for (const d of [-1, 1]) {
        const x = d * 0.551;
        k.oval(x, 0, 0, 0.194, 1.314, 0.853, 0x301529, Ink.lacquer, 12, 9, 0, 0, 0, 0.147);
        k.box(x, -0.278, 0.432, 0.189, 0.251, 0.051, brass, Ink.shine);
        k.box(x, -0.231, 0.462, 0.133, 0.079, 0.041, ink);
        k.oval(x, -0.321, 0.481, 0.047, 0.048, 0.02, gold, Ink.luminous);
        k.post(x * 0.49, 0.597, 0, 0.054, 0.241, brass, Ink.shine, 9);
        for (const j of [-1, 1]) {
          k.oval(0.78 * d, 0.554 * j, 0, 0.241, 0.236, 0.843, brass, Ink.shine, 12, 8, 0, 0, 0, 0.467);
          k.oval(0.809 * d, 0.546 * j, 0.421, 0.064, 0.071, 0.047, gold, Ink.shine);
        }
      }
      k.rod([-0.271, 0.843, 0], [0.271, 0.843, 0], 0.074, wood, Ink.lacquer, 10);
      k.oval(0, 0.076, 0.406, 0.711, 0.649, 0.191, slate, Ink.black, 14, 10);
      k.ring(0, 0.077, 0.512, 0.351, 0.022, brass, Ink.shine, 24);
      k.front(-0.477, 0.21, 0.454, 0.498, 0.372, 0xffffff, tag);
      k.front(0.483, -0.031, 0.464, 0.374, 0.319, 0xffffff, sticker);
      k.local(0, 0, 0, PI, () => k.front(0, 0.013, 0.469, 0.827, 0.716, 0xffffff, sticker));
      for (let i = -5; i <= 5; i++) {
        k.rod(
          [i * 0.062, -0.344, 0.417],
          [i * 0.052, -0.425 + 0.002 * i * i, 0.472],
          0.021,
          ivory,
          Ink.porcelain,
          6,
          0.007,
        );
      }
    },
    0,
    bag,
  );
  const eye = watch(s, 0, 0.081, 0.473, 0.351, 0, gold, bag);
  const hinge = s.draw(
    0.312,
    -0.501,
    0.437,
    (k) => {
      k.ring(0, 0, 0, 0.126, 0.018, gold, Ink.shine, 14);
      k.box(0, -0.251, 0, 0.052, 0.328, 0.037, brass, Ink.shine);
      k.box(0.061, -0.373, 0, 0.125, 0.061, 0.041, butter, Ink.luminous);
    },
    0,
    bag,
  );
  const arms = new Ensemble(s, 12, (k) => k.post(0, 0, 0, 1, 1, 0xe8d9bc, Ink.porcelain, 9, 0.821), root);
  const joints = new Ensemble(s, 12, (k) => k.oval(0, 0, 0, 0.156, 0.153, 0.139, wood, Ink.lacquer, 9, 7), root);
  const boots = new Ensemble(
    s,
    6,
    (k) => {
      k.oval(0, 0.111, 0.049, 0.241, 0.192, 0.441, mahogany, Ink.lacquer, 11, 8, 0, 0, 0, 0.658);
      k.oval(0, 0.058, 0.064, 0.254, 0.078, 0.459, ink, Ink.shine, 11, 7, 0, 0, 0, 0.473);
      k.post(0, 0.166, 0, 0.101, 0.101, brass, Ink.shine);
    },
    root,
  );
  const lit = s.light(1, 1.274, 1, 4.731, 0xff7558, 1.272);
  const tick = s.hum(1, 1, 7.417, 61, "pulse", 0.691);
  const barrier = s.post(1, 0, 0.662, () => l.laps === 0);
  const sign = letter(s, 0, 0.88, 0.253, 0.381, bag);
  let clock = 0,
    react = -14,
    ring = 0;
  const touch = s.note(
    1,
    0,
    2.289,
    "Read the tag",
    (a) => {
      react = a.age;
      a.sound("paper", a.p.x, a.p.z, 0.616, 0.91);
      a.whisper(l.laps ? "There was only one floor." : "The handwriting is mine.", 4.661);
    },
    () => l.open < 0,
  );
  s.each((a) => {
    const upsideDown = l.laps === 1;
    const f = fade(6, 2, dist(a.p, barrier));
    const stop = fade(2.917, 0.161, a.age - react);
    clock += a.dt * (1 - 0.937 * max(a.focus, stop));
    const run = clock * 0.271;
    const x = 1.189 + 0.247 * sin(run * 2.76) - 2.416 * Number(upsideDown);
    const z = 2.714 + 7.481 * sin(run);
    const pulse = clock * 8.927;
    const h = 1.203 + 0.137 * cos(pulse * 2) + f * 0.316;
    root.position.set(x, upsideDown ? 4.047 : 0.016, z);
    root.rotation.z = upsideDown ? PI : 0;
    bag.position.y = h;
    const yaw = Math.atan2((upsideDown ? -1 : 1) * (a.p.x - x), a.p.z - z);
    bag.rotation.y += clamp(wrap(yaw - bag.rotation.y), -3.726 * a.dt, 3.726 * a.dt);
    bag.rotation.z = 0.047 * sin(pulse) + (0.191 + 0.471 * stop) * f;
    bag.rotation.x = -0.211 * f + 0.041 * sin(pulse * 2);
    eye.scale.x = 0.318 + 0.148 * stop;
    hinge.rotation.z = 0.61 * sin(clock * 6.776) + f * 0.56;
    lit.x = tick.x = touch.x = barrier.x = x;
    lit.z = tick.z = touch.z = barrier.z = z;
    lit.y = upsideDown ? 2.56 : 1.427;
    tick.gain = 0.391 + stop * 0.813;
    sign.visible = stop > 0.056;
    sign.position.y = 1.137 + 0.081 * sin(a.t * 4.75);
    for (let j = 0; j < 6; j++) {
      const d = j % 2 ? 1 : -1,
        side = floor(j / 2) - 1;
      const angle = pulse + side * PI * 0.68 + (d < 0 ? 0 : PI);
      const up = clamp(cos(angle));
      const dir = sin(angle);
      const base: V = [d * 0.381, h - 0.412, 0.173 * side];
      const heel: V = [d * (0.753 + 0.153 * cos(j)), 0.143 + 0.222 * up, 0.743 * side - 0.304 * dir * cos(run)];
      const knee: V = [d * (1.036 + 0.11 * dir), h + 0.162 + 0.19 * up, 0.37 * side - 0.136 * dir];
      arms.limb(base, knee, 0.079);
      arms.limb(knee, heel, 0.064);
      joints.put(...knee, 1);
      joints.put(...base, 0.94);
      boots.put(heel[0], heel[1] - 0.142, heel[2], 1, 1, 1, d * 0.46, 0.33 * dir);
    }
    arms.flush();
    joints.flush();
    boots.flush();
    if (floor(pulse / PI) > ring) {
      ring++;
      if (f > 0.11) a.sound(ring % 3 ? "clack" : "bump", x, z, 1.29 + 0.121 * sin(clock * 13), f * 0.336);
    }
  });
}

export function corridor(s: Stage) {
  const l: Loop = { laps: 0, alarm: -11, red: 0, beat: -1, open: -1 };
  s.air = weather({
    zenith: 0x090818,
    horizon: 0x841b24,
    ground: 0x130b17,
    skylight: 0x315547,
    fog: 0x1b151d,
    beam: 0x453034,
    tint: 0xff993b,
    sun: 0xff9228,
    source: [0.913, 0.47, -0.119],
    style: 12,
    reach: 46,
    reflection: 0,
    field: 0.718,
    shine: 0.437,
    haze: 0.267,
    shimmer: 0.371,
    warmth: 0.191,
    grain: 1.211,
    motes: 0.413,
  });
  s.spawn = { x: -0.139, z: 15.432, yaw: -0.091, pitch: 0.023 };
  s.arrival("pendulum", -0.537, mid, -1.284, 0.06);
  s.steps = "step";
  s.floor = () => 0.019;
  facade(s);
  doors(s, l);
  lost(s, l);
  porter(s, l);
  const echo = s.hum(-1.393, mid, 41, 30, "swell", 0.81);
  let near = false;
  s.each((a) => {
    const p = a.p;
    if (l.open < 0 && abs(p.z) > span * 0.5) {
      p.z += p.z > 0 ? -span : span;
      l.laps = min(2, l.laps + 1);
      l.alarm = a.age;
      a.sound("back", p.x - 2.18, p.z, 0.61, 0.747);
      a.sound("knock", p.x - 2.18, p.z, 0.551, 0.871);
      if (l.laps === 1) a.whisper("The luggage got here first.", 4.016);
    }
    if (!near && abs(p.z - mid) < 4.918) {
      near = true;
      a.sound("knock", -2.317, mid, 0.81, 0.917);
      a.sound("wire", -2.316, mid, 0.247, 0.357);
    }
    const fear = fade(3.719, 0, a.age - l.alarm);
    const goal = clamp(l.laps * 0.434 + 0.361 * fear + 0.217 * a.focus);
    l.red = blend(l.red, goal, 1.166, a.dt);
    s.air.channel = l.red;
    s.air.fog = wash(0x111221, 0x610819, l.red);
    echo.key = 36 - 6.864 * l.red;
    echo.gain = 0.724 + 0.736 * l.red;
    const beat = floor(a.age / 4.776);
    if (beat !== l.beat) {
      l.beat = beat;
      a.sound(beat % 2 ? "knock" : "coo", -2.64, p.z - 7.232, 0.583 + 0.143 * sin(beat), 0.614);
    }
  });
}
