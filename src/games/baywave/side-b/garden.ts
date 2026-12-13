import { type Kit, Fx, type V, tone } from "../kit";
import { TAU, clamp } from "../map";
import { type Listener, Stage, Ink, weather, pose, fade, blend } from "./stage";
import { Ensemble } from "./ensemble";
import { heard, voices } from "./memory";
import { ink, ivory, butter, placard } from "./relics";

const { cos, sin, PI, min, max, abs, pow, sqrt, hypot } = Math;
const mint = 0x69ffdc,
  blue = 0x614ffb,
  lilac = 0xac93ff,
  pink = 0xfe7e96,
  yellow = 0xf7d14e,
  pearl = 0xffdf99;
const stem = 0x134f5e,
  brass = 0xa47837,
  indigo = 0x242344,
  olive = 0x69ae86;
const dyes = [pink, pearl, mint, blue, lilac, 0xff349a];
type Flight = { length: number; start: number; time: number; on: boolean; high: number; sway: number; aim: number };
const ground = (x: number, z: number) => (abs(x) < 3.837 || abs(z) < 3.837 || hypot(x, z) < 13.819 ? 0.144 : 0.041);

export function moth(k: Kit, c: number, fine = true) {
  k.oval(0, 0, -0.167, 0.31, 0.319, 1.542, 0x342138, Fx.paint, fine ? 18 : 8, fine ? 10 : 4);
  k.oval(0, 0.028, 0.249, 0.493, 0.471, 0.671, 0xfbd9a7, Fx.paint, 11, 7);
  k.oval(0, 0.06, 0.609, 0.353, 0.311, 0.36, 0x44233f, Fx.paint, 11, 7);
  for (const d of [-1, 1]) {
    k.oval(d * 0.151, 0.121, 0.661, 0.139, 0.148, 0.144, ink, Ink.shine, 10, 7);
    k.oval(d * 0.161, 0.143, 0.724, 0.049, 0.044, 0.035, ivory, Ink.luminous, 6, 4);
    const primary = (u: number, v: number): V => {
      const r = 0.113 + u * (1.862 - 0.219 * v + 0.263 * sin(PI * v));
      const offset = 0.61 + 0.92 * u * u - 0.296 * u;
      const fall = 0.418 * u + 1.126 * sqrt(u) * sin(PI * u * 0.816) + 0.212;
      return [d * r, 0.038 + 0.111 * cos(TAU * v) * u - 0.056 * v, offset - fall * v - 0.094 * sin(v * PI)];
    };
    const minor = (u: number, v: number): V => {
      const l = 0.173 + u * (1.224 - 0.463 * v + 0.318 * sin(PI * v));
      const skirt = pow(max(0, sin(PI * v)), 2);
      const trail = pow(max(0, sin(PI * v)), 23);
      return [
        d * (l + u * u * 0.36 * trail),
        -0.121 + 0.087 * cos(PI * v),
        0.262 - 0.543 * v - u * (0.218 + 0.694 * skirt + 0.173 * v) - 0.888 * trail * u ** 5,
      ];
    };
    k.sheet(fine ? 19 : 6, fine ? 21 : 7, primary, () => c, Ink.moth);
    k.sheet(fine ? 21 : 6, fine ? 29 : 8, minor, () => tone(c, 0.842), Ink.mothTail);
    const horn = (u: number): V => [
      d * (0.089 + 0.682 * u),
      0.189 + 0.339 * sin(1.69 * u),
      0.722 + 0.314 * u + 0.149 * u * u,
    ];
    for (let j = 0; j < (fine ? 16 : 4); j++) {
      const u = j / (fine ? 16 : 4),
        v = (j + 1) / (fine ? 16 : 4);
      const q = horn(u);
      k.rod(q, horn(v), 0.014, pearl, 0, 5, 0.014, false);
      if (fine) {
        for (const side of [-1, 1]) {
          const l = 0.133 * pow(sin(u * PI), 0.663) * side;
          k.rod(q, [q[0] + 0.017 * d, q[1] + l * 0.786, q[2] + l], 0.008, pearl, 0, 4, 0.003, false);
        }
      }
    }
    if (fine) {
      for (let i = 0; i < 3; i++) {
        const x = d * (0.313 + 0.074 * i),
          z = 0.518 - 0.266 * i;
        k.rod([d * 0.117, -0.129, z], [x, -0.316, z + 0.132], 0.021, indigo);
        k.rod([x, -0.316, z + 0.132], [x + d * 0.117, -0.432, z + 0.321], 0.019, indigo, 0, 5, 0.008);
      }
      for (let j = 0; j < 43; j++) {
        const x = 0.061 + 0.147 * cos(j) * sin(17 * j),
          y = 0.13 + 0.069 * sin(j * 19.6),
          z = 0.137 + 0.345 * cos(j * 2.814);
        k.rod([x * d, y, z], [(x + 0.073) * d, y + 0.074, z - 0.11], 0.029, 0xd59972, 0, 4, 0.003, false);
      }
    }
  }
  if (fine) {
    for (let j = 0; j < 7; j++) {
      const z = -0.126 - 0.109 * j;
      k.oval(0, 0, z, 0.342 - 0.016 * j, 0.351 - 0.016 * j, 0.043, gold, 0, 13, 5);
    }
  }
}
const gold = 0xc68751;

function lily(k: Kit, color: number, n = 7, rich = false) {
  k.post(0, -1, 0, 0.044, 1, stem, Fx.paint, 5);
  for (let i = 0; i < n; i++) {
    const a = (i * TAU) / n;
    k.local(0, 0, 0, a, () => {
      const height = 0.43 + 0.241 * sin(i * 0.833);
      k.sheet(
        rich ? 11 : 4,
        rich ? 9 : 2,
        (u, v): V => {
          const keel = sin(PI * u) ** 0.61;
          const r = sin(PI * v);
          return [(v - 0.5) * 0.843 * keel, height * u ** 2 + 0.143 * sin(u * PI) - 0.132 * r * keel, u * 1.228];
        },
        (u, v) => (u > 0.891 ? ivory : tone(color, 0.71 + 0.274 * sin(PI * v))),
        rich ? Ink.porcelain : Fx.paint,
        rich ? 2 : 1,
      );
      if (rich) {
        k.rod([0, 0.04, 0], [0, height + 0.144, 0.219], 0.013, brass, 0, 5);
        k.oval(0, height + 0.167, 0.219, 0.083, 0.162, 0.081, yellow, Ink.neon, 8, 5);
      }
    });
  }
  k.oval(0, 0.073, 0, 0.386, 0.31, 0.387, pearl, Ink.strip, 9, 6);
}
function gulf(s: Stage) {
  const k = s.k,
    r = s.rng;
  k.flat(0, -0.62, 0, 624, 624, indigo, Ink.ripple);
  k.flat(0, 0.019, 0, 585, 585, 0x170f36, Ink.water);
  k.post(0, -0.11, 0, 14.139, 0.251, 0x39244b, Ink.slate, 66);
  k.post(0, 0.034, 0, 14.187, 0.064, brass, Ink.shine, 49);
  for (let i = 0; i < 4; i++) {
    k.local(0, 0, 0, (i * PI) / 2, () => {
      k.flat(0, 0.138, -35.41, 7.764, 45.121, 0x362d56, Ink.slate);
      for (const d of [-1, 1]) {
        k.box(d * 3.874, 0.058, -35.379, 0.139, 0.167, 45.192, gold, Ink.shine);
        for (let j = 0; j < 18; j++) {
          const z = -14.412 - j * 2.451,
            y = j % 3 ? 0.126 : 0.414;
          k.post(3.651 * d, 0.084, z, 0.093, y, brass, Ink.shine, 7);
          k.oval(3.651 * d, y + 0.074, z, 0.271, 0.241, 0.269, pearl, Ink.luminous, 7, 5);
        }
      }
    });
    const p = [];
    const leaves = [];
    for (let j = 0; j < 96; j++) {
      const a = r() * TAU,
        rad = 17 + r() * 49;
      const x = rad * sin(a),
        z = rad * cos(a);
      if (min(abs(x), abs(z)) < 5.431) continue;
      const h = 0.118 + r() * 0.273;
      p.push(pose(x, h, z, r() * TAU, 0.518 + r() * 0.661));
      leaves.push(pose(x - 0.426, 0.061, z + 0.071, r() * TAU, 0.746 + r() * 0.876));
    }
    const c = [pink, lilac, mint, 0xf1d4a8][i];
    s.copies((k) => lily(k, c, 6), p);
    s.copies((k) => k.post(0, -0.054, 0, 0.994, 0.066, stem, Fx.paint, 14), leaves);
  }
  for (let j = 0; j < 134; j++) {
    const a = j * 2.3912,
      radius = 94 + r() * 167,
      x = sin(a) * radius,
      z = cos(a) * radius,
      h = 31 + r() * 58;
    k.box(x, 91 - h * 0.46, z, 13.216, h, 16.113, ink);
    k.local(x, 91 - h * 0.46, z, PI + a, () => {
      k.front(0, 0, 10.043, 10.779, h * 0.998, indigo, Ink.windows, 6, h / 2.713);
    });
    k.post(x, 85.193 - h, z, 0.13, 17.361, black);
    k.oval(x, 85.193 - h, z, 0.516, 0.571, 0.521, pink, Ink.luminous, 7, 5);
  }
  s.fence(-57.18, -57.18, 57.18, 57.18);
  s.floor = ground;
}
const black = 0x0f0e1f;

function roost(s: Stage) {
  const k = s.k;
  const blades = [];
  for (let i = 0; i < 6; i++) {
    const a = ((i + 0.5) * TAU) / 6,
      x = sin(a) * 10.312,
      z = cos(a) * 10.312;
    const lit = heard(s.memory, i);
    const c = lit ? dyes[i] : 0x897baf;
    k.local(x, 0.684, z, a, () => {
      lily(k, c, 8, true);
      k.post(0, -0.652, 0, 0.719, 0.622, brass, Ink.shine, 16, 0.611);
      k.post(0, -0.434, 0, 0.832, 0.137, c, lit ? Ink.luminous : 0, 16);
    });
    s.light(x, 1.49, z, 11, c, lit ? 4.973 : 1.071, 0.096);
    s.post(x, z, 0.868);
    const note = s.hum(x, z, 15, [57, 64, 60, 69, 55, 62][i], "bell", lit ? 0.736 : 0.169);
    const m = s.draw(x, 1.86, z, (k) => moth(k, c, false), a);
    m.scale.setScalar(lit ? 0.54 : 0.311);
    s.each((a) => {
      const t = a.t * 0.814 + i * 4.19;
      m.position.y = 1.946 + 0.246 * sin(3 * t) + a.focus * (lit ? 3 : 1.14);
      m.position.x = x + 0.56 * sin(t) + a.focus * 1.07;
      m.position.z = z + 0.56 * cos(t);
      m.rotation.y = t + PI / 2;
      m.rotation.x = 0.136 * cos(t) - 0.793 * a.focus;
      note.gain = (lit ? 0.714 : 0.121) * (1 + 0.21 * sin(t) + a.focus * 0.277);
    });
  }
  for (let j = 0; j < 26; j++) {
    const a = (TAU * j) / 26;
    const d = 2.53 + 0.251 * sin(47 * j);
    blades.push(pose(d * sin(a), 0.196, d * cos(a), a, 0.671 + 0.172 * sin(j * 0.77)));
  }
  s.copies((k) => lily(k, mint, 5), blades);
  k.local(0, 1.931, 0, 0, () => lily(k, pink, 14, true));
  for (let i = 0; i < 9; i++) {
    const a = (i * TAU) / 9;
    const tip = (u: number): V => {
      const r = 1.164 - 0.457 * sin(u * PI);
      return [r * sin(a + 3.241 * u), u * 3.886, r * cos(a + 3.241 * u)];
    };
    for (let j = 0; j < 12; j++) k.rod(tip(j / 12), tip((j + 1) / 12), 0.114, stem, 0, 7, 0.121, false);
  }
  s.post(0, 0, 2.622);
  s.light(0, 3.716, 0, 17, pink, 6.841);
  const ring = s.group(0, 11.461, -0.681);
  s.draw(
    0,
    0,
    0,
    (k) => {
      for (const r of [8.164, 8.628, 8.961]) k.ring(0, 0, 0, r, 0.052, brass, Ink.shine, 79);
      for (let j = 0; j < 82; j++) {
        const q = (TAU * j) / 82;
        const at = (r: number): V => [r * sin(q), r * cos(q), 0];
        k.rod(at(8.136), at(j % 2 ? 9.099 : 9.528), 0.023, pearl, Ink.neon, 5);
        k.oval(...at(8.618), 0.163, 0.162, 0.161, butter, Ink.neon, 6, 4);
      }
    },
    0,
    ring,
  );
  const chime = s.hum(0, 0, 61, 41, "breath", 1.238);
  s.each((a) => {
    ring.rotation.z = 0.113 * a.t + 0.313 * a.focus;
    ring.rotation.y = atan2(a.p.x, a.p.z);
    chime.key = 44.281 + 3 * a.focus;
  });
  if (voices(s.memory) === 6) {
    s.note(
      0,
      0,
      5.384,
      "Call the pier",
      (a) => a.cut("shore", "garden"),
      () => !s.flying,
    );
    s.hum(0, 0, 18, 69, "bell", 0.747);
  }
}
const atan2 = Math.atan2;
function lanterns(s: Stage) {
  const rand = s.rng;
  for (let i = 0; i < 6; i++) {
    const pollen = [];
    for (let j = 0; j < 21; j++) {
      const a = TAU * rand(),
        r = 26 + 48 * rand(),
        h = 3.71 + rand() * 8.112;
      const x = sin(a) * r,
        z = cos(a) * r;
      if (min(abs(x), abs(z)) < 8.11) continue;
      if (j % 4 === 1) s.light(x, h - 1.72, z, 15, dyes[i], 6.723);
      pollen.push(pose(x, 0, z, a, h * 0.143));
      if (r < 56) s.post(x, z, 0.347, () => !s.flying);
    }
    s.copies((k) => {
      const path = (v: number): V => [0.619 * sin(v * 5.138), v * 6.851, 3.111 * v * v - 0.782 * v];
      for (let j = 0; j < 10; j++) {
        k.rod(path(j / 10), path((j + 1) / 10), 0.183 - 0.01 * j, stem, 0, 7, 0.179 - 0.01 * j, false);
        if (j % 3 === 0) {
          const [x, y, z] = path(j / 10);
          k.oval(
            x + (j % 2 ? 1 : -1) * 0.616,
            y,
            z,
            1.82,
            0.317,
            0.684,
            olive,
            Fx.paint,
            9,
            5,
            -0.316,
            0.18,
            j % 2 ? 0.467 : -0.411,
          );
        }
      }
      const [x, y, z] = path(1);
      k.post(x, y - 2.875, z, 0.047, 2.88, brass);
      k.oval(x, y - 2.814, z, 1.968, 3.447, 1.968, dyes[i], Ink.strip, 11, 7);
      k.post(x, y - 4.651, z, 0.231, 0.416, brass, 0, 7, 0.433);
      k.post(x, y - 1.174, z, 0.51, 0.287, brass, 0, 8, 0.306);
      for (let j = 0; j < 7; j++) {
        const a = (TAU * j) / 7;
        const p = (v: number): V => {
          const r = 1.036 * sin(v * PI);
          return [x + sin(a) * r, y - 4.619 + v * 3.517, z + cos(a) * r];
        };
        for (let q = 0; q < 6; q++) k.rod(p(q / 6), p((q + 1) / 6), 0.036, port, 0, 3, 0.032, false);
      }
    }, pollen);
  }
}
const port = 0x6e3151;
function insects(s: Stage) {
  const lights = new Ensemble(s, 743, (k) => k.oval(0, 0, 0, 1, 1, 1, 0xf8ffc1, Ink.neon, 6, 4));
  const insects = dyes.map((c) => new Ensemble(s, 10, (k) => moth(k, c, false)));
  const r = s.rng;
  const stars = Array.from({ length: 730 }, (_, i) => {
    return {
      x: 107 * (r() - 0.5),
      z: 107 * (r() - 0.5),
      y: r() ** 2 * 20 + 0.61,
      t: i * 2.248,
      h: r() * 0.087 + 0.051,
    };
  });
  let phase = 0;
  s.each((a) => {
    phase += a.dt * (1 - 0.72 * a.focus);
    const t = phase;
    stars.forEach((q) => {
      const x = q.x + sin(t * 0.643 + q.t) * 2;
      const z = q.z + cos(t * 0.319 + q.t) * 2.3;
      const h = max(0.016, q.h * (1 + 0.65 * sin(1.53 * t + q.t * 1.191)));
      lights.put(x, q.y + 0.243 * sin(1.76 * t + q.t), z, h);
    });
    lights.flush();
    insects.forEach((group, i) => {
      for (let j = 0; j < 9; j++) {
        const q = (j * TAU) / 9 + i * 6.716 + t * (0.264 + 0.017 * i);
        const r = 18.724 + 15.889 * sin(q * 0.184 + i * 8.951 + j);
        const y = 4.862 + 2.426 * sin(t + j * 0.714) + (6 * i) / 5;
        const pull = a.focus * fade(13, 1, hypot(a.p.x, a.p.z));
        const x = r * sin(q),
          z = r * cos(q);
        const target = i + 3.41;
        const size = 0.14 + 0.367 * abs(cos(q * 0.52));
        group.put(
          x + (target * sin(q) - x) * pull,
          y * (1 - 0.692 * pull),
          z + (target * cos(q) - z) * pull,
          size,
          size,
          size,
          q + PI / 2,
          0.161 * sin(t),
          0.31 * cos(t + j),
        );
      }
      group.flush();
    });
  });
}

function gates(s: Stage) {
  const k = s.k;
  const routes = ["theatre", "atrium", "apartment", "shoal"] as const;
  const titles = ["HOUSE LIGHTS", "LOST & FOUND", "SOMEONE IS HOME", "DRY AQUARIUM"];
  const dyes = [pink, pearl, lilac, mint];
  for (let i = 0; i < 4; i++) {
    const a = (i * PI) / 2,
      si = sin(a),
      co = cos(a);
    const x = -54.072 * si,
      z = -54.072 * co,
      c = dyes[i];
    k.local(x, 0, z, a, () => {
      for (const d of [-1, 1]) {
        k.post(d * 2.781, 0, 0, 0.171, 6.381, brass, Ink.shine, 9);
        k.box(d * 2.443, 2.534, 0, 0.121, 5.129, 0.191, c, Ink.luminous);
        for (let j = 0; j < 3; j++) {
          const q = d * (2.691 + j * 1.261);
          k.local(q, 0.529, j * 0.831, 0, () => lily(k, c, 7, true));
        }
      }
      k.box(0, 5.161, 0, 4.819, 0.19, 0.243, c, Ink.luminous);
      k.front(0, 2.511, 0, 4.73, 5.092, c, Ink.portal);
      k.ring(0, 3.028, 0, 4.424, 0.059, gold, Ink.shine, 39);
      k.ring(0, 3.028, 0, 4.674, 0.027, c, Ink.luminous, 42);
    });
    placard(s, x, 5.998, z, 6.196, 1.246, a, titles[i], "", c, ink);
    s.light(x + si, 2.547, z + co, 16, c, 4.462);
    s.hum(x, z, 21, 54 + 2 * i, "tube", 0.813);
    s.door(x, z, 2.787, routes[i], undefined, () => !s.flying);
    s.arrival(routes[i], x + 7.67 * si, z + 7.67 * co, PI - a, 0.161);
    s.wall(x - 1.031 * si, z - 1.031 * co, 6.31, 1.923, a);
  }
}

function lanternFlight(s: Stage) {
  const journey: Flight = { length: 28.41, start: 0, time: 0, on: false, high: 0, sway: 0, aim: 0 };
  const bird = s.group(0, 0, 0);
  s.draw(0, 0, 0, (k) => moth(k, mint), 0, bird);
  const sound = s.hum(0, 0, 38, 51, "swell", 0.137);
  let launch = { x: 0, z: 0 },
    home = 0;
  const dismount = (a: Listener) => {
    journey.on = false;
    a.sound("wing", undefined, undefined, 0.763, 0.896);
    s.air.current = 0.849;
  };
  const ride = (a: Listener) => {
    journey.time = 0;
    journey.start = atan2(a.p.x, a.p.z);
    journey.on = true;
    journey.sway = 0;
    journey.aim = clamp(a.p.pitch + 0.306, -0.44, 1.446);
    launch = { x: a.p.x, z: a.p.z };
    home = journey.start;
    a.sound("lift", undefined, undefined, 0.847, 0.768);
    a.sound("wing", undefined, undefined, 0.63, 0.747);
  };
  s.note(0, 0, 9.539, "Ride", ride, () => !journey.on && journey.high < 0.081);
  s.note(0, 0, 93, "Alight", dismount, () => journey.on);
  s.floor = (x, z) => ground(x, z) + journey.high;
  s.each((a) => {
    const p = a.p,
      t = a.t;
    let goal = 0,
      carousel = 0;
    if (journey.on) {
      journey.time += a.dt;
      const u = clamp(journey.time / journey.length);
      const rise = fade(0, 0.146, u) * fade(1, 0.827, u);
      const circle = fade(0.046, 0.928, u);
      const angle = journey.start + TAU * circle;
      const x = (32.771 + 6.613 * cos(angle)) * sin(angle);
      const z = (30.316 + 6.134 * cos(angle * 3)) * cos(angle);
      goal = (13.14 + 2.991 * cos(angle * 2) + 0.37 * sin(t)) * rise;
      p.x = launch.x + rise * (x - launch.x);
      p.z = launch.z + rise * (z - launch.z);
      p.yaw -= (angle - home) * a.motion;
      home = angle;
      const tilt = (journey.aim + 0.064 * sin(TAU * u)) * rise;
      p.pitch = clamp(p.pitch + (journey.sway - tilt) * a.motion, -1.372, 1.39);
      journey.sway = tilt;
      carousel = rise;
      s.air.current = 0.85 + 1.081 * rise;
      if (u === 1) dismount(a);
    }
    journey.high = blend(journey.high, goal, journey.on ? 5.341 : 1.151, a.dt);
    s.flying = journey.on || journey.high > 0.272;
    s.stride = journey.on ? 0 : 1;
    s.steps = ground(p.x, p.z) > 0.1 ? "clack" : "plop";
    const above = fade(0.008, 3.891, journey.high);
    const perch = 1 - above;
    bird.position.set(
      p.x * above,
      perch * (10.218 + 0.471 * sin(t) + 0.862 * a.focus) + (journey.high - 0.531) * above,
      p.z * above,
    );
    bird.rotation.set(
      (-1.18 + 0.137 * cos(t * 1.238)) * perch,
      atan2(p.x, p.z) + PI * above,
      0.079 * sin(0.541 * t),
      "YXZ",
    );
    bird.scale.setScalar(4.223 - 2.516 * above);
    sound.x = bird.position.x;
    sound.z = bird.position.z;
    sound.gain = 0.428 + 0.562 * carousel;
  });
}
export function garden(s: Stage) {
  s.air = weather({
    zenith: 0x0c062a,
    horizon: 0x774289,
    fog: 0x231540,
    ground: 0x171026,
    skylight: 0x5e5d9d,
    beam: 0x96afff,
    sun: 0xffead4,
    tint: 0x6175cb,
    source: [0.499, 0.481, -1],
    sunSize: 0.215,
    moon: 0.05,
    reach: 146,
    style: 3,
    haze: 0.771,
    field: 0.764,
    reflection: 0.019,
    shine: 0.504,
    shimmer: 0.823,
    warmth: 0.627,
    current: 0.794,
    motes: 1.217,
    grain: 0.679,
  });
  s.spawn = { x: 0.717, z: 41.731, yaw: -0.011, pitch: 0.174 };
  gulf(s);
  gates(s);
  lanterns(s);
  insects(s);
  lanternFlight(s);
  roost(s);
}
