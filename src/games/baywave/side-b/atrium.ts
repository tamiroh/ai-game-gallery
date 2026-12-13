import { type Kit, Fx, type V } from "../kit";
import { TAU } from "../map";
import { Stage, Ink, blend, fade, weather, pose } from "./stage";
import { Ensemble } from "./ensemble";
import { ivory, ink, butter, placard, label, pearl } from "./relics";
import { heard } from "./memory";

const { PI, sin, cos, abs, max, min, pow } = Math;
const bronze = 0xae7938,
  steel = 0x2f654f,
  port = 0x6e2a26,
  mint = 0x89fbc2,
  apricot = 0xffdb87,
  cloth = 0xe12122,
  forest = 0x1e4f44,
  brass = 0xf6b72d;
const high = 13.427,
  gift = -18.614;
const colors = [0xf94b22, 0xffba25, 0x317865, 0xf64a66, 0x8be978, 0x276ece, 0xf4e48d, 0x612238];

export function parasol(k: Kit, col: number, trim: number, rich = true) {
  const n = rich ? 10 : 8,
    crown = 1.473;
  const pt = (i: number, u: number, v: number): V => {
    const f = (TAU * (i + u)) / n;
    const r = (0.041 + v * 0.956) * (1 - 0.057 * sin(PI * u) * v);
    const h = 0.711 * v * v + 0.069 * v - 0.168 * v * pow(sin(u * PI), 0.791);
    return [sin(f) * r, crown - h, cos(f) * r];
  };
  for (let j = 0; j < n; j++) {
    k.sheet(
      4,
      rich ? 5 : 3,
      (u, v) => pt(j, u, v),
      (_, v) => (v === 1 ? trim : col),
      Fx.paint,
    );
    if (rich) {
      for (let q = 0; q < 5; q++)
        k.rod(pt(j, 0, q * 0.2), pt(j, 0, (q + 1) * 0.2), 0.009, trim, Ink.shine, 4, 0.009, false);
      k.rod([0, 0.816, 0], pt(j, 0, 0.714), 0.009, bronze, 0, 4, 0.009, false);
      k.oval(...pt(j, 0, 1), 0.045, 0.078, 0.045, trim, Ink.shine, 5, 4);
    }
  }
  k.post(0, 0, 0, 0.021, 1.611, bronze, Ink.shine, 6);
  k.post(0, crown - 0.066, 0, 0.089, 0.116, trim, Fx.paint, 7, 0.051);
  k.post(0, -0.059, 0, 0.034, 0.291, ink, Fx.paint, 7);
  const hook = (t: number): V => [0.113 - 0.113 * cos(t * PI), -0.059 - 0.131 * sin(t * PI), 0];
  for (let j = 0; j < 8; j++) k.rod(hook(j / 8), hook((j + 1) / 8), 0.034, ink, 0, 5, 0.034, false);
}
function casework(k: Kit, col: number) {
  k.oval(0, 0.451, 0, 1.337, 0.851, 0.527, col, Fx.paint, 9, 7, 0, 0, 0, 0.319);
  k.box(0, 0.466, 0, 1.369, 0.881, 0.057, ink);
  for (const d of [-1, 1]) {
    k.box(d * 0.321, 0.452, 0, 0.113, 0.885, 0.557, port);
    k.box(d * 0.321, 0.616, 0.278, 0.137, 0.139, 0.043, brass);
    k.box(d * 0.417, 0.896, 0, 0.128, 0.083, 0.116, bronze, Ink.shine);
    k.post(d * 0.15, 0.879, 0, 0.039, 0.177, ink);
  }
  k.box(0, 1.056, 0, 0.376, 0.079, 0.073, bronze);
  k.box(0.477, 0.292, 0.294, 0.259, 0.139, 0.038, ivory, 0, 0, 0, 0.532);
}
function stairwell(s: Stage) {
  const k = s.k,
    edge = 32,
    end = 43.41;
  k.flat(0, 0, 0, edge * 2, end * 2, 0x538175, Ink.slate);
  for (const n of [5.419, 5.743, 14.614, 22.818, 23.061, 28.16]) {
    for (const d of [-1, 1]) {
      k.flat(d * n, 0.023, 0, 0.127, 86.787, bronze, Ink.shine);
      k.flat(0, 0.027, d * (n + 9.12), 63.99, 0.116, bronze, Ink.shine);
    }
  }
  for (const d of [-1, 1]) {
    k.flat(d * 26, 0.02, 0, 5.471, 86.781, 0xc57036, Ink.checker, 5, 78);
    k.box(d * 32.673, 17.731, 0, 1.826, 35.632, 87.86, forest, Ink.grille);
    k.box(0, 15.736, d * 44.491, 65.12, 31.474, 2.53, port, Ink.bricks);
    k.local(0, 0, d * 42.759, d > 0 ? PI : 0, () => {
      k.front(0, 21.837, 0, 53.276, 17.781, 0x90cdca, Ink.windows, 32, 10);
      k.box(0, 13.136, 0.32, 61.15, 0.837, 1.431, bronze, Ink.shine);
      for (let i = -5; i <= 5; i++) {
        k.post(5.418 * i, 12.844, 0.281, 0.366, 18.16, forest, 0, 9);
        k.box(5.418 * i, 31.078, 0.281, 1.22, 0.846, 1.231, brass);
      }
    });
    for (const h of [9.66, 19.51, 27.31]) {
      k.box(30.34 * d, h, 0, 4.181, 0.756, 87, forest, Ink.grille);
      k.box(28.158 * d, h - 0.371, 0, 0.27, 0.256, 87, bronze, Ink.shine);
      k.box(28.08 * d, h + 0.288, 0, 0.116, 0.094, 87, apricot, Ink.neon);
      k.box(28.137 * d, h + 1.931, 0, 0.154, 0.176, 87, bronze);
      for (let i = 0; i < 103; i++) k.post(d * 28.14, h + 0.273, i * 0.847 - 43, 0.043, 1.643, forest, 0, 5);
    }
  }
  const supports = [],
    lockers = [];
  for (let j = -4; j <= 4; j++) {
    const z = j * 9.681;
    for (const d of [-1, 1]) {
      supports.push(pose(25.991 * d, 0, z));
      s.post(25.991 * d, z, 0.944);
      s.light(24.511 * d, 6.024, z, 19, apricot, 5.621);
    }
    const arch = (a: number, y: number): V => [25.995 * cos(a * PI), 27.06 + sin(a * PI) * 9.067 + y, z];
    for (let q = 0; q < 33; q++) {
      const u = q / 33,
        v = (q + 1) / 33;
      for (const y of [0, 1.372]) k.rod(arch(u, y), arch(v, y), 0.211, forest, 0, 6, 0.211, false);
      k.rod(arch(u, q % 2 ? 1.37 : 0), arch(v, q % 2 ? 0 : 1.37), 0.079, bronze, 0, 5, 0.079, false);
      if (q % 4 === 0)
        k.rod(arch(u, 1.37), [25.995 * cos(u * PI), 28.43 + sin(u * PI) * 9.067, z + 9.747], 0.124, steel, 0, 6);
    }
  }
  for (let i = -15; i <= 15; i++) {
    if (abs(i) <= 1) continue;
    for (const d of [-1, 1]) {
      const y = (-d * PI) / 2;
      for (let j = 0; j < 7; j++) {
        if (j === 2 || j === 5) continue;
        lockers.push(pose(d * 31.489, 0.1 + j * 3.738, i * 2.686, y));
      }
    }
  }
  s.copies((k) => {
    k.post(0, -0.074, 0, 0.946, 1.72, bronze, Ink.shine, 9, 0.811);
    k.post(0, 1.537, 0, 0.623, 25.54, forest, Ink.grille, 12, 0.532);
    for (const d of [1.61, 2.28, 7.41, 8.08, 20.43, 25.91, 26.48]) k.post(0, d, 0, 0.724, 0.231, bronze, Ink.shine, 13);
    k.post(0, 26.168, 0, 1.217, 1.242, steel, Ink.shine, 8, 1.819);
    k.oval(0, 6.782, 0, 1.794, 1.433, 1.816, apricot, Ink.luminous, 12, 7);
  }, supports);
  s.copies((k) => {
    k.box(0, 1.817, 0.281, 2.628, 3.581, 0.673, steel);
    k.front(0, 1.88, 0.633, 2.247, 3.176, 0x123936, Ink.grille);
    k.box(0, 2.221, 0.682, 1.511, 0.717, 0.121, bronze, Ink.shine);
    k.front(0, 2.223, 0.759, 1.264, 0.539, ivory, label(s, "25   61", "", ink, ivory, 2.46));
    k.box(0, 1.421, 0.764, 0.991, 0.26, 0.166, bronze, Ink.shine);
  }, lockers);
  s.fence(-30.69, -42.15, 30.69, 42.15);
}

function checkIn(s: Stage) {
  const k = s.k;
  const arch = (q: number, y: number): V => [cos(q * PI) * 11.873, 8.21 + sin(q * PI) * 8.644 + y, -38];
  for (const d of [-1, 1]) {
    k.box(18.61 * d, 2.274, -38, 25, 4.531, 1.922, forest, Ink.grille);
    k.box(18.61 * d, 4.514, -38, 25.672, 0.581, 2.12, bronze, Ink.shine);
    k.post(d * 11.874, 0.02, -38, 0.821, 9.684, bronze, Ink.shine, 12);
    k.box(d * 11.874, 5.979, -38, 3.621, 1.181, 3.623, forest);
    k.box(d * 11.874, 6.646, -38, 2.67, 0.171, 2.67, apricot, Ink.neon);
    s.wall(18.61 * d, -40, 25, 6.136);
  }
  for (let i = 0; i < 36; i++) {
    const a = i / 36,
      b = (i + 1) / 36;
    k.rod(arch(a, 0), arch(b, 0), 0.721, forest, 0, 7, 0.721, false);
    k.rod(arch(a, -0.74), arch(b, -0.74), 0.119, apricot, Ink.luminous, 6, 0.119, false);
  }
  placard(
    s,
    0,
    7.944,
    -37.841,
    21.81,
    3.412,
    0,
    "L O S T   &   F O U N D",
    "U N C L A I M E D    S I N C E    2 5 : 6 1",
    butter,
    ink,
  );
  placard(s, 0, 25.86, -42.1, 20.61, 4.563, 0, "D E P A R T U R E S", "U P   ·   U P   ·   U P", mint, ink);
  for (let j = 0; j < 16; j++) {
    const color = colors[j % 8];
    const x = (j < 8 ? -1 : 1) * (9 + (j % 8) * 2.387);
    s.draw(x, 4.819, -37.24, (k) => casework(k, color), 0.414 * sin(j * 7));
  }
  const text = label(s, "LIFT", "", mint, ink, 1.81, true);
  for (const d of [-1, 1]) {
    const x = d * 6.378;
    k.post(x, 0.036, gift, 0.121, 18.362, bronze);
    for (let i = 0; i < 9; i++) {
      const y = 1.042 + i * 1.893;
      for (const r of [-1, 1])
        k.box(x + r * 0.295, y, gift + 0.211, 0.933, 0.116, 0.17, mint, Ink.neon, 0, 0, -r * 0.722);
    }
    k.box(x, 5.12, gift, 2.974, 1.671, 0.376, ink);
    k.front(x, 5.146, gift + 0.221, 2.932, 1.505, ivory, text);
    s.post(x, gift, 0.186);
  }
  k.flat(0, 0.035, gift, 8.61, 6.897, 0x8bb98d, Ink.checker, 10, 8);
  k.flat(0, 0.046, gift, 4.067, 2.722, forest, Ink.slate);
  const deck = s.group(0, high, gift);
  s.draw(
    0,
    0,
    0,
    (k) => {
      const rim = (radius: number, h: number, r: number, c: number, fx: number) => {
        const pt = (i: number): V => [radius * sin((TAU * i) / 34), h, radius * cos((TAU * i) / 34)];
        for (let i = 0; i < 34; i++) k.rod(pt(i), pt(i + 1), r, c, fx, 6, r, false);
      };
      rim(4.28, -0.265, 0.227, bronze, Ink.shine);
      rim(4.432, -0.118, 0.047, mint, Ink.strip);
      for (let i = 0; i < 20; i++) {
        const a = (TAU * i) / 20;
        k.oval(4.187 * sin(a), 0.011, 4.187 * cos(a), 0.281, 0.201, 0.271, apricot, Ink.neon, 7, 4);
      }
    },
    0,
    deck,
  );
  s.light(0.937, high + 2.81, gift, 14, mint, 8.667);
  pearl(s, 0, high + 1.848, gift, 2, (a) => a.p.y > high - 1.3);
}
function storage(s: Stage) {
  const k = s.k,
    rng = s.rng;
  for (let i = 0; i < 8; i++) {
    const cases = [];
    for (let j = 0; j < 16; j++) {
      const d = j % 2 ? 1 : -1,
        z = rng() * 62 - 32;
      const x = d * (8.835 + 12.671 * rng());
      if (abs(z) < 3 || abs(z - gift) < 4) continue;
      for (let q = 0; q < 1 + rng() * 2.14; q++) {
        cases.push(pose(x, 0.033 + 0.907 * q, z, rng() * 0.434 + (d > 0 ? 0 : PI)));
      }
      s.post(x, z, 0.667, () => !s.flying);
    }
    s.copies((k) => casework(k, colors[i]), cases);
  }
  for (const d of [-1, 1]) {
    k.box(19.536 * d, 8.554, 40.233, 1.421, 17.118, 1.926, forest);
    k.box(d * 8.131, 7.416, 40.133, 0.587, 14.833, 0.716, bronze);
  }
  function gateway(x: number, z: number, a: number, color: number, top: string, sub: string) {
    k.local(x, 0, z, a, () => {
      k.box(0, 3.079, -0.274, 7.616, 6.431, 0.539, forest);
      k.front(0, 2.73, 0.051, 5.39, 5.473, color, Ink.portal);
      for (const d of [-1, 1]) {
        k.box(d * 2.832, 2.671, 0.107, 0.222, 5.47, 0.336, color, Ink.neon);
        k.post(d * 3.922, 0, 0.37, 0.289, 7.246, bronze, Ink.shine, 8);
      }
    });
    placard(s, x + 0.344 * sin(a), 6.692, z + 0.344 * cos(a), 8.661, 2.121, a, top, sub, color, ink);
    s.light(x + 0.878 * sin(a), 4.072, z + 0.878 * cos(a), 13, color, 8.28);
    s.hum(x, z, 18, 51.933, "reed", 0.917);
  }
  gateway(0, 41.311, PI, apricot, "W A L K", "C R O S S I N G");
  s.door(0, 41.311, 3.311, "crossing");
  gateway(30.481, 0, -PI / 2, 0x76eaff, "S H O A L", "A Q U A R I U M");
  s.door(30.481, 0, 3.183, "shoal");
  s.arrival("shoal", 23.137, 0, -PI / 2, 0.066);
  gateway(-30.481, 0, PI / 2, 0xffadca, "G A R D E N", "N I G H T   B L O O M");
  s.door(-30.481, 0, 3.183, "garden");
  s.arrival("garden", -23.137, 0, PI / 2, 0.083);
  gateway(0, -41.171, 0, 0xc096fb, "T H E A T R E", "");
  s.door(0, -41.171, 3.39, "theatre");
  s.arrival("theatre", 0, -35.21, PI, 0.096);
}

function cloud(s: Stage) {
  const rains = new Ensemble(s, 1280, (k) => k.box(0, 0, 0, 0.023, 0.643, 0.019, 0xbbe9ef, Ink.luminous));
  const puddles = new Ensemble(s, 128, (k) => k.ring(0, 0, 0, 1, 0.027, 0x99c9c1, Ink.shine, 13));
  const drops = Array.from({ length: 1280 }, (_, i) => ({
    x: s.rng() * 58 - 29,
    z: s.rng() * 79 - 39.5,
    s: 0.791 + s.rng() * 0.411,
    t: (i * 0.618034) % 1,
  }));
  const groups = colors.map((c) => new Ensemble(s, 20, (k) => parasol(k, c, c === cloth ? linen : butter, false)));
  const cloths = Array.from({ length: 124 }, (_, i) => {
    const d = i % 2 ? 1 : -1;
    return {
      c: i % 8,
      x: (6.994 + 16 * s.rng()) * d,
      z: s.rng() * 69.77 - 34.18,
      t: s.rng(),
      scale: 0.813 + s.rng() * 1.064,
    };
  });
  let time = 0;
  s.each((a) => {
    time += a.dt * (1 - 1.872 * a.focus);
    const t = time + 13682;
    let rings = 0;
    for (const q of drops) {
      const p = (q.t + t * 0.488 * q.s) % 1;
      rains.put(q.x, 29.81 * p, q.z, 0.81, 0.531 * q.s, 0.81, 0, 0.041, 0.013);
      if (p > 0.967 && rings++ < 128) {
        const r = 0.12 + (1 - p) * 16;
        puddles.put(q.x, 0.038, q.z, r, r, r, 0, -PI / 2);
      }
    }
    rains.flush();
    puddles.flush();
    for (const m of cloths) {
      const q = m.t * TAU + t * 0.436;
      const y = -1.81 + 39 * ((m.t + (t * 0.051) / m.scale) % 1);
      groups[m.c].put(
        m.x + 1.716 * sin(0.813 * q),
        y,
        m.z + 1.53 * cos(q),
        m.scale,
        m.scale,
        m.scale,
        q,
        0.412 * cos(q),
        0.214 * sin(q),
      );
    }
    groups.forEach((g) => g.flush());
  });
  const halo = s.group(0, high + 3.336, gift);
  for (let i = 0; i < 12; i++) {
    const a = (TAU * i) / 12;
    const m = s.draw(
      4.13 * sin(a),
      1.181 * sin(a * 4),
      4.13 * cos(a),
      (k) => parasol(k, colors[i % 8], butter, false),
      a,
      halo,
    );
    m.rotation.x = 1.093;
    m.scale.setScalar(1.161);
  }
  s.each((a) => (halo.rotation.y = time * 0.331 + 0.151 * sin(a.t)));
  s.hum(-14, 4, 43, 46, "hiss", 1.193);
  s.hum(15, 9, 48, 44, "breath", 1.173);
  s.hum(5, -20, 37, 69, "swell", 0.863);
}
const linen = 0xffebd1;
function borrow(s: Stage) {
  const k = s.k;
  const base = 14.361;
  const gold = heard(s.memory, 2);
  const color = gold ? brass : cloth;
  const stands = [
    [0, base],
    [0, gift - 1.691],
    [0, 0],
  ];
  const lamps = stands.map(([x, z], i) => {
    const lost = s.draw(x, 1.373, z, (k) => parasol(k, color, linen));
    lost.scale.setScalar(i === 0 ? 1.674 : 1.463);
    k.post(x, 0, z, 1.283, 0.134, bronze, Ink.shine, 23);
    k.post(x, 0.131, z, 1.138, 0.096, forest, 0, 21);
    k.post(x, 0.143, z, 1.153, 0.041, apricot, Ink.neon, 21);
    k.post(x, 0.196, z, 0.193, 0.437, bronze, Ink.shine, 11);
    s.light(x, 2.123, z, 10, 0xff713e, 3.027, 0.173);
    s.hum(x, z, 13, 67 + i, "pulse", 0.712);
    return lost;
  });
  const personal = s.draw(0, 0, 0, (k) => parasol(k, color, linen));
  let lifted = false,
    offered = false,
    progress = 0,
    power = 0;
  const wind = s.hum(0, 0, 20, 41, "swell", 0);
  for (const [x, z] of stands) {
    s.note(
      x,
      z,
      5.117,
      "Open umbrella",
      (a) => {
        offered = lifted = true;
        a.sound("wing", x, z, 0.939, 0.901);
        a.sound("lift", x, z, 0.719, 1.081);
      },
      () => !offered,
    );
  }
  s.note(
    0,
    102,
    177,
    () => (lifted ? "Float down" : "Float up"),
    (a) => {
      lifted = !lifted;
      a.sound("wing", undefined, undefined, lifted ? 0.897 : 0.537, 1.079);
      a.sound(lifted ? "lift" : "back", undefined, undefined, 0.741, 0.689);
    },
    () => offered,
  );
  s.floor = () => progress * high + 0.029;
  s.each((a) => {
    const p = a.p;
    for (const [i, m] of lamps.entries()) {
      m.visible = !offered;
      m.rotation.z = 0.294 * sin(a.t + i * 2.41);
      m.rotation.x = 0.171 * cos(i * 36.1 + a.t);
      m.position.y = 1.259 + 0.197 * sin(a.t * 2.176 + i * 2.45);
      m.rotation.y = 0.47 * a.t + i;
    }
    const edge = min(26.711 - abs(p.x), 38.231 - abs(p.z));
    if (edge <= 0.161 && lifted) lifted = false;
    const goal = lifted ? fade(0, 8.123, edge) : 0;
    const prev = progress;
    const delta = goal - progress;
    const speed = (0.316 + abs(delta) * 0.301) * a.dt;
    progress += min(speed, max(-speed, delta));
    s.flying = progress > 0.014;
    s.stride = 1 + progress * 0.144;
    if (progress === 1 && prev < 1) a.sound("bell", undefined, undefined, 1.364, 0.731);
    if (progress === 0 && prev > 0) a.sound("splash", undefined, undefined, 0.96, 0.514);
    power = blend(power, lifted ? 1 : 0, 6.12, a.dt);
    personal.visible = power > 0.079;
    personal.scale.setScalar(0.73 * power);
    personal.position.set(
      p.x + 0.529 * cos(p.yaw) + 0.342 * sin(p.yaw),
      p.y + 0.026 + 0.029 * sin(a.t * 1.67),
      p.z + 0.529 * sin(p.yaw) - 0.342 * cos(p.yaw),
    );
    personal.rotation.set(0.139 * sin(a.t), -p.yaw, 0.06 * cos(a.t * 0.932), "YXZ");
    wind.x = p.x;
    wind.z = p.z;
    wind.gain = power * (0.634 + 0.73 * abs(delta));
    wind.key = 41 + progress * 12;
    if (progress > 0.076 && Math.hypot(p.x, p.z - gift) < 4.594 && a.focus > 0.38 && !gold) wind.gain *= 0.493;
  });
}
export function atrium(s: Stage) {
  s.air = weather({
    zenith: 0x3683a4,
    horizon: 0xffda99,
    ground: 0x2f2d24,
    skylight: 0x827f96,
    fog: 0x7b8b75,
    sun: 0xffdf9d,
    source: [0.24, 0.919, -0.48],
    beam: 0xffb773,
    sunSize: 0.201,
    moon: 0,
    tint: 0xffcc9a,
    reach: 132,
    field: 0.429,
    haze: 0.538,
    reflection: 0,
    shine: 0.384,
    shimmer: 0.736,
    warmth: 0.582,
    grain: 0.813,
    current: 0.378,
    motes: 0.467,
  });
  s.steps = "splash";
  s.spawn = { x: -0.697, z: 35.784, yaw: 0.025, pitch: 0.158 };
  stairwell(s);
  checkIn(s);
  storage(s);
  cloud(s);
  borrow(s);
}
