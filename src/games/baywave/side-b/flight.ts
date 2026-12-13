import type { V } from "../kit";
import { TAU, clamp, wrap, dist } from "../map";
import { Ink, Stage, fade, pose, weather, type Listener } from "./stage";
import { ink, ivory, red, butter, placard } from "./relics";
import { letter, mailbox, badge, postmark } from "./mailbox";
import { mail, gold, enamel, pearlWhite } from "./postage";
import { crane, carp, district, dyes } from "./folds";
import { Ensemble } from "./ensemble";
import { page } from "./press";

const { PI, cos, sin, atan2, hypot, abs } = Math;
const paper = 0xffe3ae,
  plum = 0x5c2851,
  azure = 0x3476b8;
const low = 34,
  high = -66,
  top = 11;
const start = { x: -2.66, z: 39.8 },
  finish = { x: 4.917, z: -69.18 };
const cross = (z: number) => clamp((low - z) / (low - high));
const wind = (t: number) => 9.681 * sin(t * TAU) * sin(t * PI);
const rise = (t: number) => top * fade(0, 1, t) + 3.23 * sin(3 * t * PI) * sin(t * PI);
const width = (t: number) => 3.291 + 4.671 * (1 - fade(0.002, 0.114, t) * fade(0.998, 0.886, t));
function strip(t: number, side = 0, dy = 0): V {
  return [wind(t) + side, rise(t) + dy, low + (high - low) * t];
}
function ribbon(s: Stage) {
  const k = s.k,
    sidePosts = [],
    bits = 80;
  const pages = mail.map((_, id) => page(s, id));
  for (let i = 0; i < bits; i++) {
    const t = i / bits,
      u = (i + 1) / bits;
    const left = width(t),
      right = width(u);
    k.quad(strip(t, -left), strip(t, left), strip(u, right), strip(u, -right), i % 2 ? paper : pearlWhite, Ink.paper);
    if (i % 5 === 1) {
      const pos = (a: number, b: number) => strip(t + (b * 3) / bits, (a - 0.5) * 2.884, 0.012);
      k.sheet(1, 6, pos, () => 0xffffff, pages[((i - 1) / 5) % 4], 1);
    }
    for (const dir of [-1, 1]) {
      const pt = (v: number, d: number, h = 0): V => strip(v, dir * (width(v) - d), h);
      const a = pt(t, 0.202),
        b = pt(u, 0.202),
        dx = b[0] - a[0],
        dz = a[2] - b[2];
      s.wall((a[0] + b[0]) * 0.5, (a[2] + b[2]) * 0.5, 0.057, hypot(dx, dz) + 0.072, -atan2(dx, dz));
      k.quad(pt(t, 0), pt(u, 0), pt(u, 0, -0.128), pt(t, 0, -0.128), i % 2 ? enamel : red, Ink.lacquer);
      k.rod(pt(t, 0.141, 0.02), pt(u, 0.141, 0.02), 0.026, plum, Ink.lacquer, 4);
      for (let j = 0; j < 2; j++) {
        const f = (j * 0.417 + 0.104) / bits;
        const c = pt(t + f, 0.161, 0.014),
          d = pt(t + f + 0.253 / bits, 0.161, 0.014);
        const e = pt(t + f + 0.629 / bits, 0.718, 0.014),
          g = pt(t + f + 0.376 / bits, 0.718, 0.014);
        const col = (i + j) % 2 ? azure : red;
        k.quad(c, d, e, g, col, Ink.paper);
        k.quad(g, e, d, c, col, Ink.paper);
      }
      if (i % 5 === 0) {
        sidePosts.push(pose(...pt(t, 0.188), (dir * PI) / 2));
        if (i % 10 === 0) s.light(...pt(t, 0.627, 0.463), 8.317, i % 20 ? butter : 0xff71ab, 2.61);
      }
    }
  }
  s.copies((k) => {
    k.post(0, 0, 0, 0.122, 0.371, plum, Ink.lacquer);
    k.post(0, 0.361, 0, 0.071, 0.643, red, Ink.lacquer);
    k.oval(0, 1.072, 0, 0.336, 0.613, 0.339, butter, Ink.neon, 9, 8);
    k.post(0, 1.324, 0, 0.117, 0.067, plum, Ink.shine);
  }, sidePosts);
  const door = badge(s, 3, ivory, plum);
  for (const dir of [-1, 1]) {
    const z = dir > 0 ? low : high,
      y = dir > 0 ? 0 : top;
    k.box(0, y - 0.288, z + dir * 8, 16, 0.574, 16, paper, Ink.paper);
    for (let i = 0; i < 6; i++)
      k.box(
        0.117 * sin(i * 6.111),
        y - 0.671 - i * 0.184,
        z + dir * 8,
        16 + i * 0.122,
        0.179,
        16,
        i % 2 ? dyes[i] : ivory,
        Ink.paper,
        0,
        0.016 * sin(i * 3.7),
      );
    for (const d of [-1, 1]) {
      k.flat(d * 7.647, y + 0.002, z + dir * 8, 0.183, 15.97, plum);
      k.flat(d * 7.228, y + 0.003, z + dir * 8, 0.042, 15.97, plum);
      for (let i = 0; i < 13; i++) {
        k.box(
          d * 7.457,
          y + 0.006,
          z + dir * (0.713 + i * 1.19),
          0.342,
          0.022,
          0.64,
          i % 2 ? red : azure,
          Ink.paper,
          0,
          -0.393,
        );
      }
    }
    k.flat(0, y + 0.005, z + dir * 6.036, 3.891, 3.891, 0xffffff, door);
  }
  s.fence(-13.912, -82, 13.912, 50);
  for (const d of [-1, 1]) for (const z of [42, -74]) s.wall(8.744 * d, z, 1.716, 16);
  s.flush();
}

function gate(s: Stage) {
  const k = s.k;
  k.local(0, 0, 49.447, PI, () => {
    k.box(0, 2.626, 0, 5.641, 5.477, 0.437, plum, Ink.lacquer);
    k.front(0, 2.481, 0.234, 3.935, 4.899, 0xd9aaff, Ink.staticHole);
    for (const d of [-1, 1]) {
      k.post(d * 2.435, -0.06, 0.426, 0.243, 6.471, azure, Ink.lacquer, 11);
      k.oval(d * 2.445, 6.511, 0.428, 0.723, 0.767, 0.735, red, Ink.luminous);
    }
  });
  placard(s, 0, 5.418, 48.886, 5.526, 1.016, PI, "THE PRESS", "", plum, butter);
  s.door(0, 48.914, 2.018, "press");
  s.wall(0, 49.413, 5.731, 0.913);
  mailbox(s, 5.662, 44.532, -0.883);
  const z = -80.232,
    x = -5.128;
  k.box(x, top + 2.567, z, 4.413, 5.644, 0.313, ink, Ink.lacquer);
  k.front(x, top + 2.481, z + 0.176, 3.933, 4.89, red, Ink.staticHole);
  for (const d of [-1, 1]) {
    for (let n = 0; n < 4; n++) {
      k.oval(
        x + d * (2.131 - 0.218 * n),
        top + 3.583,
        z + 0.483,
        0.513,
        4.644,
        0.486,
        n % 2 ? red : 0x9c1429,
        Ink.cloth,
        14,
        10,
        0,
        0,
        d * 0.151,
      );
    }
    for (let j = 0; j < 10; j++)
      k.oval(x + d * 1.949, top + 0.193 + j * 0.481, z + 0.782, 0.153, 0.162, 0.167, butter, Ink.neon);
  }
  placard(s, x, top + 5.219, z + 0.814, 4.991, 1.06, 0, "THEATRE", "", ivory, plum);
  s.door(x, z + 0.414, 1.867, "theatre", undefined, () => !s.seated);
  s.wall(x, z, 4.781, 0.713);
  s.arrival("theatre", -4.81, -76.317, 1.613, 0.157);
  mailbox(s, 5.914, -77.848, -1.17, "post", -1, top, () => !s.seated);
  s.light(-4.71, top + 3.517, -77.153, 8.811, red, 3.47);
}
function flightPath(t: number): V {
  const f = sin(PI * t);
  return [
    start.x + (finish.x - start.x) * t - 9.55 * sin(t * TAU) * f,
    0.817 + top * fade(0, 1, t) + f * (14.88 + 3.711 * sin(3 * PI * t)),
    start.z + (finish.z - start.z) * t,
  ];
}
function glider(s: Stage) {
  const returnTrip = s.from === "theatre";
  const bird = crane(s, 0, 0, 0, 1.279);
  let from = Number(returnTrip),
    boarding = -1,
    heading = from * PI,
    lastBeat = -1;
  const before = { x: 0, y: 0, z: 0, yaw: 0, pitch: 0, angle: 0 };
  const rush = s.hum(start.x, start.z, 26, 55, "swell", 0.22);
  const mark = s.light(start.x, 2.334, start.z, 5.644, 0xff875c, 2.631);
  function land(a: Listener) {
    s.seated = false;
    from = 1 - from;
    boarding = -1;
    const p = a.p;
    p.x = from ? 2.41 : -0.192;
    p.z = from ? -70.281 : 41.317;
    p.y = from ? top + 1.617 : 1.617;
    p.yaw = from ? -0.258 : 0.024;
    p.pitch = from ? 0.295 : 0.14;
    p.lean = 0;
    rush.gain = 0.229;
    a.sound("paper", p.x, p.z, 0.791, 0.746);
    a.sound("box", p.x, p.z, from ? 1.197 : 0.684, 0.931);
    a.whisper(from ? "The wind is hungry." : "One way to fold a city.", 3.5);
  }
  const note = s.note(
    0,
    0,
    5.183,
    () => (boarding < 0 ? "Ride the crane" : "Land now"),
    (a) => {
      if (boarding >= 0) {
        land(a);
        return;
      }
      boarding = a.age;
      lastBeat = -1;
      Object.assign(before, a.p, { angle: bird.rotation.y });
      s.seated = true;
      a.sound("wing", bird.position.x, bird.position.z, 0.618, 1.167);
      a.sound("paper", bird.position.x, bird.position.z, 0.916, 0.803);
    },
  );
  s.post(start.x, start.z, 0.574, () => boarding < 0 && !from);
  s.post(finish.x, finish.z, 0.574, () => boarding < 0 && !!from);
  s.each((a) => {
    const d = from ? -1 : 1,
      p = a.p;
    const time = a.age - boarding;
    const u = boarding < 0 ? 0 : fade(0.731, 17.989, time);
    const t = from + d * u,
      f = sin(PI * t);
    const [x, y, z] = flightPath(t);
    const flutter = 0.141 * sin(a.t * 2.768 + 0.927);
    const next = flightPath(t + 0.003);
    const yaw = atan2(next[0] - x, z - next[2]) + from * PI;
    const incline = 0.386 * f * cos(PI * t * 2.97);
    bird.position.set(x, y + flutter, z);
    bird.rotation.y =
      boarding < 0
        ? -yaw + 0.218 * sin(a.t * 0.664) + 0.824 * d
        : -yaw + wrap(before.angle + yaw) * fade(0.86, 0, time);
    bird.rotation.x = incline * 0.45 * d;
    bird.rotation.z = -0.218 * sin(t * TAU) * f + 0.037 * cos(a.t * 3.624);
    rush.x = mark.x = note.x = x;
    rush.z = mark.z = note.z = z;
    mark.y = y + 2.76;
    if (boarding < 0) {
      heading = yaw;
      return;
    }
    const board = fade(0, 0.902, time);
    p.x = before.x + (x - before.x) * board;
    p.z = before.z + (z - before.z) * board;
    const eye = y + 2.641 + flutter * 0.57 * a.motion;
    p.y = before.y + (eye - before.y) * board;
    if (time < 0.903) {
      p.yaw = wrap(before.yaw + board * wrap(yaw - before.yaw));
      p.pitch = before.pitch + (-0.122 - before.pitch) * board;
    } else {
      p.yaw = wrap(p.yaw + wrap(yaw - heading) * (a.motion ? 0.87 : 0.3));
      p.pitch = clamp(p.pitch, -1.141, 1.191);
    }
    p.lean = bird.rotation.z * a.motion * 0.391 * board;
    heading = yaw;
    note.x = p.x;
    note.z = p.z;
    rush.gain = 0.28 + 1.84 * f;
    const beat = Math.floor(1.203 * time);
    if (beat !== lastBeat) {
      lastBeat = beat;
      if (!(beat % 2)) a.sound("wing", x, z, 0.697 + f * 0.286, 0.417 + f * 0.416);
      const key = [0, 7, 12, 9, 14, 12, 7, 5, 2, 9, 12, 19, 17, 9, 7, 12, 14, 12, 7, 9, 5, 2][beat];
      if (key !== undefined) a.sound("box", x, z, 2 ** ((key - 12) / 12), 0.46 + 0.286 * f);
    }
    if ((!a.motion && time > 1.041) || u >= 1) land(a);
  });
}

function address(s: Stage) {
  const k = s.k,
    at = { x: 0.157, z: -77.811 };
  const fish = carp(s, -8.841, top + 8, -92.111, 7.38, 0xe62440, -0.491, true);
  k.local(at.x, top, at.z, 0, () => {
    k.post(0, 0.014, 0, 1.744, 0.186, plum, Ink.lacquer, 13);
    k.post(0, 0.18, 0, 1.438, 0.136, butter, Ink.shine, 12);
    k.post(0, 0.307, 0, 1.117, 0.891, enamel, Ink.lacquer, 8, 0.747);
    k.post(0, 1.184, 0, 0.897, 0.142, gold, Ink.shine, 12);
    k.post(0, 1.326, 0, 0.617, 0.044, ink, Ink.staticHole, 19);
    k.front(0, 0.786, 1.034, 0.591, 0.591, 0xffffff, badge(s, 3, plum, butter));
    for (let j = 0; j < 12; j++) {
      const a = (j * TAU) / 12;
      k.post(1.566 * cos(a), 0.194, 1.566 * sin(a), 0.039, 0.061, red, Ink.neon);
    }
  });
  const parcel = letter(s, at.x, top + 1.937, at.z, 0.836);
  postmark(s, 3, at.x, top + 1.918, at.z);
  s.post(at.x, at.z, 1.318);
  const horn = s.hum(at.x, at.z, 29, 45, "tube", 0.919);
  const beacon = s.light(at.x, top + 4.161, at.z, 17.442, 0xffaa71, 4.725, 0.029);
  const stream = new Ensemble(s, 121, (k) => {
    k.box(0, 0, 0, 0.536, 0.441, 0.022, ivory, Ink.luminous);
    k.front(0, 0, 0.015, 0.426, 0.113, red);
  });
  let sent = -1,
    arrived = false;
  const fishNote = s.note(
    at.x,
    at.z,
    4.218,
    "Feed the wind",
    (a) => {
      sent = a.age;
      arrived = false;
      a.sound("wing", at.x, at.z, 0.731, 1);
      a.sound("lift", at.x, at.z, 0.882, 0.783);
    },
    (a) => !s.seated && (sent < 0 || a.age - sent > 6.391),
  );
  s.approach(fishNote, 3.98);
  s.each((a) => {
    const t = a.t,
      u = sent < 0 ? -1 : a.age - sent;
    const f = fade(0, 2.161, u);
    const gasp = fade(0.581, 2.11, u) * fade(3.971, 2.161, u);
    const near = fade(21, 4, dist(a.p, at));
    fish.position.y = top + 10.841 + 1.113 * sin(t * 0.872) - 0.938 * near - 0.61 * gasp;
    fish.position.x = -8.623 + 0.918 * sin(t * 0.567);
    fish.rotation.z = 0.042 * sin(t * 1.217) - 0.074 * gasp;
    fish.rotation.y = -0.517 + 0.074 * sin(t * 0.511);
    fish.scale.y = 7.38 + 1.897 * gasp;
    const cx = fish.position.x + 10.996 * cos(fish.rotation.y);
    const cy = fish.position.y + 10.996 * sin(fish.rotation.z);
    const cz = fish.position.z - 10.996 * sin(fish.rotation.y);
    parcel.visible = f < 1 && (sent >= 0 || !s.memory.postmarks.includes(3));
    parcel.position.set(
      at.x + (cx - at.x) * f + sin(f * TAU) * 0.77,
      top + 2.168 + (cy - top - 2.168) * f + 0.174 * cos(t * 2.881) + 2.196 * sin(f * PI),
      at.z + (cz - at.z) * f,
    );
    parcel.rotation.y = sin(t * 0.973) * 0.347 + f * TAU;
    parcel.rotation.z = 0.166 * sin(t * 1.316) + f * 0.36;
    beacon.gain = 4.79 + 7.98 * gasp;
    horn.gain = 0.667 + 0.843 * near;
    if (sent >= 0 && f >= 1 && !arrived) {
      arrived = true;
      a.mark(3);
      a.sound("coo", cx, cz, 0.734, 0.88);
      a.sound("chord", at.x, at.z, 1.194, 0.884);
    }
    if (s.memory.postmarks.includes(3)) {
      for (let j = 0; j < 121; j++) {
        const h = (t * 0.104 + j / 121) % 1;
        if (sent >= 0 && h * 7.134 > u - 2.164) continue;
        const a = j * 5.412 + h * 9,
          r = 1.17 + h * 13.136;
        stream.put(
          cx + r * sin(a),
          cy + 18 * h + sin(a),
          cz + cos(a) * r,
          0.526 + h,
          0.627 + h,
          0.843,
          a * 0.53,
          a * 0.81,
          t * 1.093 + j,
        );
      }
    }
    stream.flush();
  });
}

function stations(s: Stage) {
  const k = s.k;
  const chimes = [2, 5, 7, 9, 12, 14, 17, 19, 21];
  let last = -1;
  for (const [i, tone] of chimes.entries()) {
    const t = (i + 1) / 10,
      d = i % 2 ? 1 : -1;
    const [x, y, z] = strip(t, (width(t) - 0.289) * d);
    const sail = crane(s, x, y + 2, z, 0.38, dyes[i % 6]);
    k.post(x, y, z, 0.043, 1.911, plum, Ink.shine);
    k.oval(x, y + 1.888, z, 0.223, 0.219, 0.223, butter, Ink.neon);
    let away = false;
    s.each((a) => {
      const changed = a.p.z < z !== away;
      away = a.p.z < z;
      if (changed && a.age > 1 && last !== i && !s.seated) {
        last = i;
        a.sound("box", x, z, 2 ** ((tone - 12) / 12), 0.767);
        a.sound("paper", x, z, 1 + d * 0.26, 0.563);
      }
      const f = fade(9, 2, abs(z - a.p.z));
      const v = a.t * 0.818 + i;
      sail.position.set(
        x - f * d * 2.117,
        y + 2.231 + f * 1.617 + 0.214 * cos(3 * v) + a.focus * 2 * f,
        z + 0.697 * f * sin(v),
      );
      sail.rotation.y = 0.714 * d + v;
    });
  }
}

export function flight(s: Stage) {
  s.air = weather({
    zenith: 0x282249,
    horizon: 0xff934d,
    ground: 0x955579,
    skylight: 0x9782b3,
    beam: 0xffca94,
    fog: 0xda7165,
    source: [0.171, 0.254, -1],
    sunSize: 0.171,
    style: 10,
    reach: 166,
    field: 0.413,
    haze: 0.414,
    shine: 0.244,
    shimmer: 0.51,
    warmth: 0.83,
    grain: 0.898,
    motes: 0.271,
  });
  s.steps = "hush";
  s.spawn = { x: 0, z: 45.487, yaw: -0.061, pitch: 0.106 };
  s.floor = (_, z) => rise(cross(z));
  district(s);
  ribbon(s);
  gate(s);
  glider(s);
  stations(s);
  address(s);
  s.light(0, 5.219, 38, 18.53, butter, 3.416);
  s.hum(0, 39, 36, 50, "breath", 0.644);
  s.hum(0, -18, 83, 45, "hiss", 0.516);
}
