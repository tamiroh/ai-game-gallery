import type { Mesh } from "three";
import type { Kit, V } from "../kit";
import { TAU, dist } from "../map";
import { Stage, Ink, type Lamp, pose, weather, fade, blend, cable } from "./stage";
import { Ensemble } from "./ensemble";
import { butter, ink, ivory, placard } from "./relics";
import { phoneBooth, receiver } from "./telephone";

const { sin, cos, PI, abs, max } = Math;
const grey = 0x574a6a,
  burgundy = 0x65103b,
  lead = 0x23213a,
  gold = 0xfba049,
  copper = 0xb25e45;
const blush = 0xffaec3,
  sea = 0x68d8d2,
  scarlet = 0xec2034,
  lavender = 0x9e9dff,
  white = 0xfffaf1;
const colors = [scarlet, butter, 0x84e286, sea, lavender, blush];
const scale = [0, 7, 3, 12, -2, 5, 7, 12, 14, 19, 17, 15, 19, 24];
const booth = { x: 0, z: -23.476 };
type Dawn = { called: number; time: number; light: number; sky: number; end: boolean };

function mix(a: number, b: number, t: number) {
  const channel = (n: number) => Math.round(((a >> n) & 255) * (1 - t) + ((b >> n) & 255) * t);
  return (channel(16) << 16) | (channel(8) << 8) | channel(0);
}
function spire(k: Kit, x: number, z: number) {
  for (const dx of [-1, 1])
    for (const dz of [-1, 1]) {
      k.rod([x + dx * 5, 0, z + dz * 5], [x + dx * 0.66, 28, z + dz * 0.66], 0.56, lead, Ink.shine, 6, 0.28);
      for (let i = 0; i < 8; i++) {
        const y = i * 3.5,
          w = 5 - i * 0.542,
          r = w - 0.542;
        k.rod([x + dx * w, y, z + dz * w], [x - dx * r, y + 3.5, z + dz * r], 0.151, copper, 0, 5);
      }
    }
  k.post(x, 23, z, 0.863, 22, lead);
  for (let j = 0; j < 19; j++)
    k.post(x, 25 + j, z, 0.666 - j * 0.023, 0.536, j % 2 ? white : scarlet, Ink.luminous, 7, 0.6 - j * 0.023);
  k.post(x, 25.3, z, 3.12, 2.8, copper, Ink.shine, 25, 5.93);
  k.post(x, 28, z, 5.741, 1.731, burgundy, Ink.windows, 25, 5.82);
  k.post(x, 29.648, z, 5.938, 1.67, lead, 0, 25, 2.37);
  for (const y of [28, 29.744]) k.post(x, y, z, 6.031, 0.28, butter, Ink.luminous, 25);
  k.oval(x, 44.7, z, 0.98, 0.98, 0.98, scarlet, Ink.neon);
}
function horizon(s: Stage, h: Dawn) {
  const city = s.group(0, 0, -143);
  const k = s.k;
  const rnd = s.rng;
  s.draw(
    0,
    0,
    0,
    (k) => {
      spire(k, -44, 3);
      for (let j = 0; j < 105; j++) {
        const x = (j % 2 ? 1 : -1) * (27 + 177 * rnd());
        const z = (rnd() - 0.5) * 54;
        const w = 4.04 + rnd() * 8.214,
          y = 2 + rnd() ** 2 * 21.07;
        const c = [lead, grey, burgundy, 0x425163][j % 4];
        k.box(x, y * 0.499, z, w, y, w, c, Ink.windows);
        k.box(x, y, z, w * 1.037, 0.51, w * 1.028, ink);
        k.box(x, y + 1, z, w * 0.691, 2.14, w * 0.573, c);
        if (j % 5 === 0) k.post(x, y, z, 0.22, 4.2, scarlet, Ink.luminous, 6);
      }
      for (let j = -10; j <= 10; j++) {
        k.box(j * 14, 1, 46, 1.021, 8, 1.26, lead);
        k.box(j * 14, 5, 46, 14.101, 0.723, 1.272, lead);
        k.box(j * 14, 5.366, 46.6, 14.101, 0.113, 0.188, gold, Ink.luminous);
        cable(k, [j * 14, 9, 46], [(j + 1) * 14, 9, 46], 0.61, 0.078, lead);
        k.post(j * 14, 5, 46, 0.117, 4, lead);
      }
    },
    0,
    city,
  );
  const tram = s.draw(
    0,
    6.409,
    46,
    (k) => {
      for (let j = -2; j <= 2; j++) {
        const x = j * 10.781;
        k.box(x, 0, 0, 10.609, 2.21, 2.33, burgundy);
        k.box(x, -0.34, 0, 10.663, 0.27, 2.396, gold, Ink.luminous);
        k.box(x, 1.062, 0, 10.687, 0.34, 2.395, lead);
        for (let i = 0; i < 8; i++) k.front(x - 4.411 + i * 1.263, 0.386, 1.182, 1.1, 0.86, butter, Ink.luminous);
      }
    },
    0,
    city,
  );
  const wheel = s.draw(
    53,
    16.713,
    48,
    (k) => {
      for (const d of [-1, 1]) {
        k.ring(0, 0, d, 15.483, 0.27, burgundy, Ink.shine, 52);
        k.ring(0, 0, d, 14.411, 0.12, blush, Ink.luminous, 52);
      }
      k.rod([0, 0, -2], [0, 0, 2], 1.729, butter, Ink.neon, 18);
      for (let j = 0; j < 32; j++) {
        const angle = (TAU * j) / 32;
        const x = 15.468 * cos(angle),
          y = 15.468 * sin(angle);
        k.rod([0, 0, 1], [x, y, 1], 0.096, grey);
        k.oval(x, y, 0, 1.49, 1.49, 1.94, colors[j % 6], Ink.luminous, 7, 5);
      }
    },
    -0.409,
    city,
  );
  s.draw(
    53,
    16.713,
    48,
    (k) => {
      for (const d of [-1, 1]) k.rod([0, 0, 1.78], [d * 8.23, -18, 1.78], 0.47, burgundy);
    },
    -0.409,
    city,
  );
  for (const d of [-1, 1])
    for (let j = 0; j <= 23; j++) {
      const x = d * (65 + 37 * rnd()),
        z = rnd() * 180 - 84;
      k.box(x, 0, z, 17, rnd() * 31, 13, grey, Ink.windows);
    }
  s.each((a) => {
    tram.position.x = ((a.t * 8.12 + 76) % 320) - 160;
    wheel.rotation.z = a.t * 0.089;
    city.position.y = -11.73 + 9.62 * fade(34, -17, a.p.z) + 2.11 * h.light;
  });
}

function flower(k: Kit, col: number) {
  k.rod([0, -0.063, 0], [0.047, 0.791, 0], 0.011, 0x2b4a45, 0, 4, 0.007);
  k.oval(0.047, 0.762, 0, 0.062, 0.12, 0.061, burgundy, 0, 5, 4);
  for (let j = 0; j < 6; j++) {
    k.local(0.047, 0.788, 0, (TAU * j) / 6, () => {
      const p: V = [0, 0, 0],
        b: V = [0, 0.184, 0.183],
        e: V = [0, 0.062, 0.14];
      const a: V = [-0.031, 0.145, 0.097],
        c: V = [0.031, 0.145, 0.097];
      for (const d of [a, c]) {
        k.tri(p, b, d, col, Ink.luminous);
        k.tri(p, d, b, col, Ink.luminous);
        k.tri(d, b, e, col, Ink.luminous);
        k.tri(e, b, d, col, Ink.luminous);
      }
      k.rod([0, 0.075, 0.046], [0.047, 0.276, 0.226], 0.0051, col, Ink.luminous, 3, 0.0031, false);
      k.rod([0.041, 0.268, 0.222], [0.061, 0.281, 0.239], 0.0094, butter, Ink.neon, 3);
    });
  }
}
function wildflowers(s: Stage, h: Dawn) {
  const rnd = s.rng;
  for (let j = 0; j < 3; j++) {
    const places = [];
    for (let i = 0; i < (j === 0 ? 712 : 284); i++) {
      const z = 84 * rnd() - 41;
      const d = i % 2 ? 1 : -1;
      const x = d * (2.989 + 36.21 * rnd() ** 2 + 1.91 * sin(z * 0.178) ** 2);
      if (abs(z - booth.z) < 5.8 && abs(x) < 6) continue;
      const r = 0.51 + 0.73 * rnd();
      places.push(pose(x, 0, z, TAU * rnd(), r));
    }
    s.copies((k) => flower(k, [0xff1741, 0xff7142, 0xffeece][j]), places);
  }
  const groups = colors.map(
    (color) =>
      new Ensemble(s, 54, (k) => {
        const a: V = [0, 0, -0.086],
          b: V = [0.047, 0.036, 0.028],
          d: V = [-0.047, 0.036, 0.028],
          e: V = [0, 0.037, 0.089];
        k.quad(a, b, e, d, color, Ink.luminous);
        k.quad(d, e, b, a, color, Ink.luminous);
      }),
  );
  s.each((a) => {
    const lift = 1.339 + 14.66 * h.light + 1.727 * a.focus;
    for (let i = 0; i < 324; i++) {
      const q = i * 6.28172 + a.t * (0.1 + 0.031 * sin(i));
      const c = i * 2.123 + a.t * 0.31;
      const u = (1 + sin(i * 125.45 + a.t * 0.171)) * 0.5;
      const x = 32.3 * sin(i * 2.256) + 2.9 * cos(c);
      const z = 41.46 * cos(i * 17.258) + 2.79 * sin(c);
      const y = 0.19 + u * u * lift;
      const size = 0.352 + 0.671 * sin(i) ** 2;
      groups[i % 6].put(x, y, z, size, size, size, q, c, cos(i + a.t * 0.672));
    }
    for (const group of groups) group.flush();
  });
}
function tolls(s: Stage, h: Dawn) {
  const k = s.k;
  const accent: Mesh[] = [];
  const keys: number[] = [];
  const lamps: Lamp[] = [];
  const pedal = Array(14).fill(0);
  for (let j = 0; j < 14; j++) {
    const z = 28.917 - j * 3.66;
    const col = colors[j % 6];
    const tile = s.draw(0, 0, z, (k) => {
      k.box(0, -0.183, 0, 3.251, 0.428, 1.292, 0x593744, Ink.shine);
      k.box(0, 0.031, 0, 3.146, 0.057, 1.21, col, Ink.luminous);
      k.box(0, 0.061, 0, 2.918, 0.033, 1.062, 0xfaddbb, Ink.porcelain);
      for (const d of [-1, 1]) k.box(1.273 * d, 0.086, 0, 0.048, 0.032, 0.786, copper, Ink.shine);
      for (let m = 0; m <= j % 6; m++)
        k.box((m - (j % 6) * 0.5) * 0.209, 0.088, 0, 0.108, 0.026, 0.237, burgundy, Ink.shine);
    });
    accent.push(tile);
    keys.push(z);
    lamps.push(s.light(0, 0.71, z, 4.937, col, 0.561));
  }
  for (const d of [-1, 1]) {
    for (let j = 0; j < 9; j++) {
      const z = 35.9 - 8.012 * j,
        x = d * 22.18;
      const top = 7.8 + sin(j + 1) * 1.58;
      k.post(x, -0.237, z, 0.233, top + 0.29, lead, Ink.bark, 9, 0.177);
      if (j < 8) {
        for (const q of [-1, 1]) {
          k.box(x + q * 1.191, top - 0.066, z, 0.158, 0.379, 0.199, lavender, Ink.luminous);
          cable(k, [x + q * 1.191, top, z], [x + q * 1.191, 7.8 + sin(j + 2) * 1.58, z - 8.012], 0.431, 0.037, lead);
        }
      }
      k.box(x, top - 0.191, z, 3.134, 0.157, 0.19, lead);
      s.post(x, z, 0.23);
    }
  }
  s.each((a) => {
    for (let i = 0; i < 14; i++) {
      const hit = abs(keys[i] - a.p.z) < 0.963 && abs(a.p.x) < 1.92;
      const moment = hit ? 1 : 0;
      if (hit && pedal[i] < 0.046 && !h.end) a.sound("glass", 0, keys[i], 2 ** ((scale[i] - 5) / 12), 0.61);
      pedal[i] = blend(pedal[i], moment, moment ? 16 : 3.118, a.dt);
      accent[i].position.y = 0.031 + 0.033 * sin(i + a.t * 1.014) - pedal[i] * 0.072 - h.light * 0.61;
      lamps[i].gain = (0.173 + pedal[i] * 0.896) * (1 - h.light);
    }
  });
}

function telephoneSky(s: Stage, h: Dawn) {
  const k = s.k;
  const handset = s.draw(0, 18.414, -67.173, (k) => {
    receiver(k, 0, 0, 0, 73.516, scarlet, true);
    for (const d of [-1, 1]) {
      const x = 10.597 * d;
      k.post(x, -4.348, 0, 3.674, 0.581, lead, Ink.grille, 19, 3.69);
      k.post(x, -4.455, 0, 2.837, 0.128, ink, Ink.record, 19);
      for (let i = 0; i < 18; i++) {
        const a = (TAU * i) / 18;
        k.post(x + cos(a) * 2.186, -4.533, sin(a) * 2.186, 0.174, 0.099, gold, Ink.luminous, 5);
      }
    }
  });
  const wire = new Ensemble(s, 248, (k) => k.post(0, 0, 0, 1, 1, burgundy, Ink.lacquer, 6, 1));
  const clouds = [];
  for (let i = 0; i < 71; i++) {
    const x = (i % 2 ? 1 : -1) * (19 + 54 * s.rng()),
      z = 45 - 120 * s.rng(),
      y = 11 + 38 * s.rng();
    clouds.push(pose(x, y, z, s.rng() * 2, 1.1 + 4 * s.rng()));
  }
  s.copies((k) => receiver(k, 0, 0, 0, 1.53, blush, true), clouds);
  for (const d of [-1, 1])
    for (const j of [-1, 1]) {
      k.post(d * 8, -0.061, j * 42.591, 0.178, 2.176, lead, Ink.shine);
      k.oval(d * 8, 2.147, j * 42.591, 0.491, 0.586, 0.491, butter, Ink.luminous);
    }
  s.each((a) => {
    const x = 1.674 * sin(a.t * 0.188) - 2.74 * h.sky;
    const y = 17.751 + 1.563 * sin(a.t * 0.341) - 1.716 * a.focus + 47.417 * h.sky;
    const angle = 0.11 * sin(a.t * 0.19);
    const roll = 0.144 * sin(a.t * 0.278);
    handset.position.set(x, y, -67.173);
    handset.rotation.set(0.239 + 0.376 * h.light, angle, roll, "YXZ");
    let last: V = [x + 10.2, y + 1.3 + 10.2 * roll, -67.173 - 10.2 * angle];
    for (let j = 1; j <= 248; j++) {
      const u = j / 248;
      const spin = u * TAU * 19.1;
      const r = 0.997 * fade(0, 0.04, u);
      const end: V = [
        x + 10.2 + 21.7 * sin(u * 2.91) + 17.4 * u + cos(spin) * r,
        y + 1.3 + 10.2 * roll - 8.411 * sin(4.3 * u) + u * 47.121 + sin(spin) * r,
        -67.173 - 10.2 * angle + 41.31 * u + cos(spin) * r,
      ];
      wire.limb(last, end, 0.194);
      last = end;
    }
    wire.flush();
  });
}
function birds(s: Stage, h: Dawn) {
  const k = s.k;
  for (let j = 0; j < 6; j++) {
    const d = j % 2 ? 1 : -1;
    const col = colors[j];
    const bird = s.group(0, 0, 0);
    s.draw(
      0,
      0,
      0,
      (k) => {
        k.oval(0, 0, 0.061, 0.43, 0.508, 1.181, col, Ink.lacquer, 8, 6);
        k.oval(0, 0.144, -0.286, 0.549, 0.529, 0.54, 0xf9d3bf, Ink.porcelain, 8, 5);
        k.rod([0, 0.089, -0.463], [0, 0.104, -0.927], 0.117, gold, Ink.luminous, 5, 0.008);
        for (const a of [-1, 1]) {
          k.oval(a * 0.191, 0.18, -0.457, 0.087, 0.091, 0.096, ink, Ink.black);
          k.rod([0, 0, 0.32], [a * 0.202, 0.1, 0.811], 0.086, col, Ink.neon, 5, 0.031);
        }
      },
      0,
      bird,
    );
    const wings = [-1, 1].map((b) =>
      s.draw(
        b * 0.134,
        0,
        0,
        (k) => {
          for (let m = 0; m < 6; m++) {
            const l = 1.345 - 0.134 * m;
            k.rod(
              [0, 0, -0.18 + 0.099 * m],
              [b * l, -0.13, 0.248 + m * 0.119],
              0.129,
              m === 0 || m > 3 ? col : ivory,
              Ink.luminous,
              5,
              0.019,
            );
          }
        },
        0,
        bird,
      ),
    );
    const light = s.light(0, 2.4, 0, 5.67, col, 0.361);
    const perch = booth.z + 9.661 + 8.732 * Math.floor(j / 2);
    const postX = d * 3.041;
    k.post(postX, 0, perch, 0.067, 1.412, lead, 0, 7);
    k.post(postX, 1.321, perch, 0.355, 0.143, col, Ink.luminous, 9);
    s.post(postX, perch, 0.164);
    s.hum(postX, perch, 13, 54 + scale[j], "bell", 0.463);
    let takeoff = 0;
    s.each((a) => {
      const t = a.t;
      const delta = Math.hypot(a.p.x - postX, a.p.z - perch);
      const up = fade(7, 2.47, delta);
      const start = h.time - 0.58 * j;
      const wind = fade(0.021, 3.18, start);
      if (delta < 4.582 && takeoff < 0.04 && !h.end) a.sound("wing", postX, perch, 0.7 + 0.083 * j, 0.427);
      takeoff = blend(takeoff, max(up, wind), 2.67, a.dt);
      const dial = t * (0.677 + 0.104 * wind) + (j * TAU) / 6;
      const spread = 3.991 + 2.714 * wind;
      const rise = max(wind, takeoff);
      const x = postX + takeoff * sin(t * 0.581 + j) * 1.237;
      const z = perch + cos(j + t * 0.684) * takeoff;
      const y = 1.736 + (0.044 + 0.374 * rise) * sin(t * 2.92 + j) + takeoff * 1.03;
      const summit = fade(3.6, 9.614, h.time);
      bird.position.set(
        x + (sin(dial) * spread - x) * wind,
        y + wind * (2.411 + sin(t * 2.11 + j) * 0.619 + summit * (7.639 + j)),
        z + (booth.z - 3.818 + cos(dial) * spread - z - 28 * summit) * wind,
      );
      bird.rotation.y = PI - d * 0.641 + 0.247 * sin(j + t * 1.314) + (dial + PI * 0.5) * wind;
      bird.rotation.z = rise * 0.267 * sin(dial);
      wings[0].rotation.z = 0.831 + (-0.851 + 0.738 * cos(t * 8.3 + j)) * rise;
      wings[1].rotation.z = -wings[0].rotation.z;
      light.x = bird.position.x;
      light.y = bird.position.y;
      light.z = bird.position.z;
    });
  }
}

function firstCall(s: Stage, h: Dawn) {
  const phone = s.draw(booth.x, 0.011, booth.z, (k) => phoneBooth(k));
  const glow = s.light(0, 2.756, booth.z + 1.427, 12, butter, 0.612, 0.133);
  s.wall(booth.x, booth.z, 1.964, 1.896);
  s.hum(0, booth.z, 42, 60, "tube", 0.654);
  s.hum(0, 38, 36, 48, "swell", 0.984);
  const call = s.note(
    0,
    booth.z,
    5.716,
    "Return call",
    (a) => {
      h.called = a.age;
      h.end = true;
      a.sound("clack", 0, booth.z, 0.891, 0.713);
      a.sound("back", 0, booth.z, 1.193, 0.554);
    },
    () => !h.end,
  );
  s.approach(call, 1.718);
  s.note(
    0,
    booth.z,
    200,
    "Wake up",
    (a) => a.complete(),
    () => h.end && h.time > 0.677,
  );
  let mark = -1,
    ring = -1;
  s.each((a) => {
    if (!h.end) {
      const n = Math.floor(a.age / 4.742);
      if (dist(a.p, booth) < 30 && n !== ring) {
        ring = n;
        a.sound("bell", 0, booth.z, 1.066, 0.874);
      }
      return;
    }
    const t = h.time;
    glow.gain = 0.612 + 0.931 * fade(0.51, 1.713, t) - 1.377 * fade(1.713, 3.881, t);
    if (t > 0.42 && mark < 0) {
      a.sound("hush", 0, booth.z, 0.783, 0.851);
      mark = 0;
    }
    const i = Math.floor((t - 0.76) / 0.592);
    if (i >= 0 && i >= mark && i < scale.length) {
      mark = i + 1;
      const note = scale[i];
      a.sound("glass", undefined, undefined, 2 ** ((note - 9) / 12), 0.731);
      if (i % 3 === 0) a.sound("sing", undefined, undefined, 2 ** ((note - 12) / 12), 0.627);
    }
    phone.position.y = 0.011 - 3.481 * fade(0.477, 3.117, t);
    s.air.moon = 0.869 * (1 - h.light);
    s.air.warmth = 0.613 - 0.357 * h.light;
    s.air.sunSize = 0.218 - 0.147 * h.sky;
    s.air.shine = 0.337 - 0.133 * h.light;
    s.air.source[1] = 0.169 + 0.192 * h.sky;
    s.air.motes = 0.872 + h.sky;
    s.air.haze = 0.779 - 0.358 * h.light;
    s.air.ground = mix(0x410e3d, 0x304472, h.light);
    s.air.fog = mix(0xbc5964, 0xffc9a3, h.light);
    s.air.beam = mix(0xff8541, 0xffdd9e, h.light);
    s.air.skylight = mix(0xa67497, 0xbcd8fd, h.light);
    s.air.horizon = mix(0xfca958, 0xffba9e, h.light);
    s.air.zenith = mix(0x321459, 0x356bb3, h.light);
    s.air.sun = mix(0xffb25e, 0xffdc99, h.light);
    if (t > 10.36) a.complete();
  });
}
export function morning(s: Stage) {
  s.air = weather({
    zenith: 0x321459,
    horizon: 0xfca958,
    fog: 0xbc5964,
    ground: 0x410e3d,
    skylight: 0xa67497,
    beam: 0xff8541,
    tint: 0xffc287,
    sun: 0xffb25e,
    source: [-0.011, 0.169, -1],
    reach: 251,
    sunSize: 0.218,
    moon: 0.869,
    field: 0.351,
    haze: 0.779,
    shimmer: 0.91,
    shine: 0.337,
    warmth: 0.613,
    grain: 0.57,
    reflection: 0,
    current: 0.324,
    style: 0,
    motes: 0.872,
  });
  const h: Dawn = { called: -1, time: 0, light: 0, sky: 0, end: false };
  s.spawn = { x: 0, z: 33.514, yaw: 0, pitch: 0.075 };
  s.k.flat(0, 0, 0, 548, 547, 0x765382, Ink.water);
  s.fence(-47.51, -47.861, 47.51, 43.096);
  s.steps = "splash";
  s.each((a) => {
    if (h.end) {
      h.time = a.age - h.called;
      h.light = fade(1.054, 7.941, h.time);
      h.sky = fade(3.061, 9.597, h.time);
    }
  });
  horizon(s, h);
  wildflowers(s, h);
  telephoneSky(s, h);
  tolls(s, h);
  birds(s, h);
  firstCall(s, h);
  const k = s.k;
  k.local(0, 0, 40.373, PI, () => {
    k.front(0, 1.893, 0, 3.182, 3.877, 0xba6259, Ink.tunnel);
    for (const d of [-1, 1]) {
      k.box(d * 1.751, 2.107, 0, 0.43, 4.296, 0.19, ink);
      for (let j = 0; j < 9; j++) k.box(d * 1.771, 0.219 + j * 0.467, 0.112, 0.183, 0.248, 0.036, butter, Ink.luminous);
    }
    k.box(0, 4.018, 0, 3.591, 0.488, 0.227, ink);
  });
  placard(s, 0, 4.625, 40.326, 3.864, 0.931, PI, "R E W I N D", "", ivory, ink);
  s.door(0, 40.24, 2.371, "archive", undefined, () => !h.end);
}
