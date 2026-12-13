import type { Mesh } from "three";
import { type Kit, type V } from "../kit";
import { TAU, places } from "../map";
import { postcard } from "../postcards";
import { cassette } from "../tapes";
import { Stage, Ink, weather, blend, pose, cable } from "./stage";
import { ink, ivory, butter, label, placard } from "./relics";
import { Ensemble } from "./ensemble";

const { cos, sin, PI, abs, min } = Math;
const metal = 0x52716e,
  leather = 0x361628,
  panel = 0x34403d,
  shade = 0x1f2131,
  bronze = 0xcd944e,
  chrome = 0xbcbfa8;
const red = 0xfc2227,
  lime = 0xe7ecac,
  film = 0x93805c,
  sepia = 0xffb478;
const sideX = 6.613,
  stripZ = 31.9;
function sleeves(s: Stage) {
  const k = s.k,
    boxes = [],
    reels: { x: number; z: number; yaw: number; id: number; tape?: Mesh; amount: number; turn: number }[] = [];
  const rack = Math.ceil(places.length / 2);
  for (let i = 0; i < places.length; i++) {
    const d = i % 2 ? 1 : -1,
      j = Math.floor(i / 2);
    const x = d * sideX,
      z = stripZ * (1 - (2 * j) / (rack - 1)),
      yaw = (-d * PI) / 2;
    const found = s.tapes.has(i),
      place = places[i];
    const c = found ? place.color : 0x997982;
    const name = label(
      s,
      String(i + 1).padStart(2, "0") + "   " + (found ? place.name.toUpperCase() : "—"),
      "",
      found ? lime : sepia,
      ink,
      5.23,
      found,
    );
    const w = 2.37;
    boxes.push(pose(x, 0, z, yaw));
    let tape: Mesh | undefined;
    k.local(x, 0, z, yaw, () => {
      k.front(0, 2.316, 0.149, w - 0.138, 0.424, 0xffffff, name);
      for (let a = 0; a < 4; a++)
        k.box(
          -0.716 + a * 0.483,
          0.76,
          0.313,
          0.296,
          0.094,
          0.032,
          a === 0 ? c : metal,
          a === 0 && found ? Ink.luminous : 0,
        );
      k.box(0, 3.061, 0.487, 1.897, 0.084, 0.174, c, found ? Ink.neon : Ink.shine);
      if (!found) {
        k.box(0, 1.578, 0.027, 1.493, 1.054, 0.091, shade);
        k.front(0, 1.579, 0.083, 1.386, 0.794, ink, Ink.grille);
        for (const d of [-1, 1])
          k.rod([0.338 * d, 1.586, 0.068], [0.338 * d, 1.586, 0.189], 0.059, bronze, Ink.shine, 9);
      }
    });
    if (found) {
      tape = s.draw(x - 0.374 * d, 1.583, z, (k) => cassette(k, place.color), yaw);
      s.note(
        x,
        z,
        3.471,
        () => (s.playing?.id === i ? "Stop tape" : "Play backward"),
        (a) => {
          const current = s.playing?.id === i;
          s.playing = current ? undefined : { x, z, id: i };
          a.sound("clack", x, z, current ? 0.78 : 1.05, 0.857);
          if (!current) a.sound("back", x, z, 1.42, 0.653);
        },
      );
    }
    reels.push({ x, z, yaw, id: i, tape, amount: 0, turn: 0 });
  }
  const shelf = sideX + 0.701;
  for (const d of [-1, 1]) {
    s.wall(d * shelf, 0, 2.498, 66.842);
    k.box(d * shelf, 1.664, 0, 1.536, 3.176, 66.629, leather, Ink.grille);
  }
  s.copies((k) => {
    k.box(0, 1.605, -0.174, 2.411, 3.206, 0.291, panel);
    k.box(0, 0.389, 0.087, 2.36, 0.543, 0.339, ink, Ink.grille);
    k.box(0, 0.681, 0.102, 2.367, 0.299, 0.362, bronze, Ink.shine);
    k.box(0, 2.316, 0.058, 2.281, 0.584, 0.127, bronze);
    k.box(0, 2.963, 0.103, 2.424, 0.17, 0.888, panel);
    k.box(0, 1.029, 0.084, 2.329, 0.123, 0.719, metal, Ink.shine);
    for (const d of [-1, 1]) {
      k.box(1.169 * d, 1.671, 0.167, 0.071, 2.989, 0.367, chrome, Ink.shine);
      k.box(d * 0.793, 1.493, 0.149, 0.041, 0.74, 0.219, metal);
      k.box(d * 0.818, 0.376, 0.257, 0.241, 0.138, 0.069, lime);
    }
  }, boxes);
  let t = 0;
  const meter = new Ensemble(s, 19, (k) => k.box(0, 0.5, 0, 0.467, 1, 0.269, lime, Ink.neon));
  const lamp = s.light(0, 1.628, 10, 8, butter, 0);
  s.each((a) => {
    t += a.dt * (s.playing ? 1.9 : -0.9);
    lamp.gain = 0;
    for (const q of reels) {
      if (!q.tape) continue;
      const active = s.playing?.id === q.id;
      q.amount = blend(q.amount, active ? 1 : 0, 4.117, a.dt);
      q.tape.position.x = q.x + sin(q.yaw) * (0.384 + 0.663 * q.amount);
      q.tape.position.y = 1.581 + 0.298 * q.amount + 0.061 * sin(t + q.id);
      q.turn = active ? (q.turn + a.dt * 2.448) % TAU : blend(q.turn, q.turn > PI ? TAU : 0, 4.621, a.dt);
      q.tape.rotation.y = q.yaw + 0.158 * sin(t * 1.137 + q.id) - q.turn;
      if (!active) continue;
      lamp.x = q.x + sin(q.yaw) * 1.841;
      lamp.z = q.z;
      lamp.color = places[q.id].color;
      lamp.gain = 1.129;
      for (let m = -9; m <= 9; m++) {
        const level = 0.071 + 0.301 * abs(sin(t * 3 + m * 0.693)) * abs(sin(0.61 * m + t));
        meter.put(q.x + sin(q.yaw) * 0.557, 0.821, q.z + m * 0.099, 0.111, level, 0.277);
      }
    }
    meter.flush();
  });
}
function spin(k: Kit, c: number) {
  k.rod([0, 0, -0.627], [0, 0, 0.761], 2.91, leather, Ink.record, 43);
  for (const d of [-1, 1]) {
    k.rod([0, 0, d * 0.747], [0, 0, d * 0.817], 3.117, panel, Ink.shine, 47);
    k.ring(0, 0, d * 0.841, 3.077, 0.049, c, Ink.luminous, 46);
    k.rod([0, 0, d * 0.812], [0, 0, d * 0.897], 0.667, bronze, Ink.shine, 21);
    k.rod([0, 0, d * 0.855], [0, 0, d * 0.951], 0.273, c, Ink.neon, 13);
    for (let j = 0; j < 6; j++) {
      const x = sin((TAU * j) / 6) * 1.976,
        y = cos((TAU * j) / 6) * 1.976;
      k.rod([x, y, d * 0.806], [x, y, d * 0.847], 0.781, ink, Ink.black, 15);
      k.ring(x, y, d * 0.848, 0.786, 0.034, chrome, 0, 18);
    }
  }
}
function negatives(s: Stage) {
  const k = s.k;
  const slides = Array.from({ length: 8 }, (_, i) =>
    s.signs.tile(
      "post" + i,
      (c) => {
        c.scale(0.5, 1);
        postcard(c, i);
      },
      "negative",
    ),
  );
  const prints: Mesh[] = [];
  for (let j = 0; j < 7; j++) {
    const z = (j - 3) * 10.528;
    for (const d of [-1, 1]) {
      const x = d * 4.731;
      const yaw = -d * 0.772;
      const photo = s.draw(
        x,
        6.643,
        z,
        (k) => {
          k.box(0, 0, 0, 6.133, 3.973, 0.063, ivory);
          const id = slides[(2 * j + (d > 0 ? 1 : 0)) % 8];
          for (const a of [0, PI])
            k.local(0, 0, 0, a, () => {
              k.front(0, 0.196, 0.043, 5.856, 2.958, ivory, id);
              for (let j = 0; j < 13; j++) k.box(-2.823 + j * 0.469, -1.717, 0.053, 0.157, 0.151, 0.018, lead);
            });
          for (const d of [-1, 1]) {
            k.box(d * 1.961, 2.156, 0, 0.177, 0.749, 0.173, ink);
            k.rod([d * 1.961, 2.229, 0], [d * 1.961, 13.412, 0], 0.027, metal);
          }
        },
        yaw,
      );
      prints.push(photo);
      const rotor = s.draw(12.137 * d, 5.76, z, (k) => spin(k, j % 2 ? red : sepia), (-PI / 2) * d);
      s.each((a) => (rotor.rotation.z = d * (0.133 + 0.083 * sin(j)) * a.t));
      k.box(d * 12.631, 2.26, z, 1.714, 4.52, 2.639, black);
      s.light(x, 5.861, z + 2.19, 13, d < 0 ? red : sepia, 5.073, 0.119);
      if (d < 0) s.hum(x, z, 17, 38 + j * 0.226, "motor", 0.719);
    }
  }
  let phase = 0;
  s.each((a) => {
    phase += a.dt * (s.playing ? -1 : 1);
    prints.forEach((m, i) => {
      const d = i % 2 ? -1 : 1;
      m.rotation.y = 0.736 * d + 0.281 * sin(phase * 0.248 + i * 0.79) + 0.514 * a.focus * d;
      m.rotation.z = 0.103 * sin(phase * 0.691 + i * 3.34);
      m.position.y = 6.55 + 0.527 * cos(phase * 0.47 + i * 2.2) - a.focus * 2.944;
      m.position.x = -d * (4.728 - a.focus * 1.76);
    });
  });
}
const black = 0x110d1f,
  lead = 0x472f29;

export function archive(s: Stage) {
  s.air = weather({
    zenith: 0x120910,
    horizon: 0x541027,
    fog: 0x511f29,
    ground: 0x361220,
    skylight: 0x74585c,
    beam: 0x8d3243,
    tint: 0xffbb8a,
    sun: 0xf9351f,
    source: [0.227, 0.95, -0.18],
    reach: 127,
    sunSize: 0.361,
    moon: 0.211,
    field: 0.18,
    haze: 0.631,
    shimmer: 0.561,
    shine: 0.316,
    warmth: 0.919,
    grain: 1.216,
    current: 0.311,
    motes: 1.35,
    reflection: 0.012,
  });
  s.steps = "clack";
  s.stride = 0.927;
  s.spawn = { x: 0, z: 37.841, yaw: -0.074, pitch: 0.134 };
  s.arrival("morning", 0, -37.441, PI, 0.092);
  s.fence(-6.118, -43.51, 6.118, 43.51);
  sleeves(s);
  negatives(s);
  darkroom(s);
  threading(s);
}
function darkroom(s: Stage) {
  const k = s.k;
  k.flat(0, 0, 0, 31.19, 92.63, 0x30232d, Ink.wet);
  k.box(0, 14.61, 0, 31.66, 0.387, 92, leather, Ink.ceiling);
  for (const d of [-1, 1]) {
    k.box(14.781 * d, 6.938, 0, 0.782, 15.5, 92, ink, Ink.wall);
    k.box(0, 7.01, d * 44.96, 30.38, 14.6, 0.881, lead, Ink.grille);
    k.box(6.416 * d, 3.454, 0, 1.761, 0.231, 67, shade, Ink.shine);
    k.box(6.191 * d, 3.397, 0, 1.428, 0.034, 67, red, Ink.strip);
    k.box(5.836 * d, 0.129, 0, 0.532, 0.25, 67, shade, Ink.grille);
    k.box(5.551 * d, 0.135, 0, 0.057, 0.153, 66.931, red, Ink.luminous);
    k.box(1.68 * d, 0.017, 0, 0.077, 0.025, 86, film, Ink.luminous);
    k.box(1.811 * d, 0.017, 0, 0.071, 0.029, 86, black);
    for (let i = -35; i <= 35; i++) {
      k.flat(1.467 * d, 0.017, i * 1.211, 0.181, 0.436, chrome, Ink.shine);
      k.flat(3.712 * d, 0.016, i * 1.211, 2.976, 0.037, bronze, Ink.shine);
    }
    for (let j = -4; j <= 4; j++) {
      const z = j * 9.749;
      k.post(d * 7.691, 0.011, z, 0.721, 14.72, shade, Ink.grille, 8);
      k.post(d * 7.691, 6.115, z, 0.787, 6.661, red, Ink.luminous, 8);
      k.rod([d * 5.779, 10.619, z], [0, 11.693, z], 0.121, metal);
      cable(k, [d * 8.029, 12, z], [d * 4.716, 13.842, z + 5], 2.7, 0.083, bronze);
      k.flat(d * 5.191, 0.019, z, 0.337, 3.718, lime, Ink.luminous);
      s.light(5.181 * d, 2.832, z, 9, d > 0 ? 0xf95839 : 0xffc069, 3.56, 0.211);
    }
  }
  for (let j = -4; j <= 4; j++) {
    const z = j * 9.749;
    k.box(0, 11.529, z, 15.792, 0.227, 0.424, leather);
    k.post(0, 8.841, z, 0.074, 2.79, copper);
    k.post(0, 8.744, z, 1.494, 0.898, lead, Ink.shine, 17, 0.378);
    k.post(0, 8.568, z, 1.239, 0.191, red, Ink.neon, 17);
    s.light(0, 7.91, z, 21, 0xff3720, 6.923, 0.366);
  }
  for (const d of [-1, 1]) {
    const z = d * 43.678,
      yaw = d < 0 ? 0 : PI;
    k.local(0, 0, z, yaw, () => {
      k.box(0, 3.023, 0, 7.67, 6.37, 1.24, ink);
      k.front(0, 2.947, 0.661, 4.969, 5.874, d > 0 ? 0x65111a : 0xffdfa1, d > 0 ? Ink.tunnel : Ink.tunnelLight);
      for (const b of [-1, 1]) {
        k.box(b * 2.661, 2.996, 0.723, 0.171, 6.128, 0.227, d > 0 ? red : lime, Ink.luminous);
        for (let j = 0; j < 11; j++)
          k.box(b * 3.158, 0.397 + j * 0.519, 0.68, 0.442, 0.251, 0.147, sepia, Ink.luminous);
      }
      k.box(0, 5.96, 0.636, 5.427, 0.151, 0.19, sepia, Ink.luminous);
    });
    placard(
      s,
      0,
      7.893,
      z - 0.821 * d,
      7.218,
      1.144,
      yaw,
      d > 0 ? "E X C H A N G E" : "S U N R I S E",
      "",
      d > 0 ? sepia : lime,
      ink,
    );
    s.light(0, 2.2, z - 2 * d, 18, d > 0 ? red : sepia, 9.17, 0.037);
    s.door(0, z - 0.76 * d, 2.612, d > 0 ? "relay" : "morning");
  }
}
const copper = 0x985336;
function threading(s: Stage) {
  const spool = new Ensemble(s, 110, (k) => k.box(0, 0, 0, 1, 1, 1, 0x100e19, Ink.shine));
  const edge = new Ensemble(s, 110, (k) => k.box(0, 0, 0, 1, 1, 1, 0x592729, Ink.shine));
  const holes = new Ensemble(s, 220, (k) => k.box(0, 0, 0, 0.182, 0.094, 0.188, film, Ink.luminous));
  let length = 0;
  s.each((a) => {
    length += a.dt * (s.playing ? -3.74 : 1.232);
    let prev: V = [0, 0, 0];
    for (let i = 0; i <= 110; i++) {
      const z = -37.4 + i * 0.68;
      const u = z * 0.208 + length * 0.29;
      const r = sin(z * 0.091 + length * 0.071);
      const x = 1.25 * sin(u) + 0.376 * cos(u * 2.1),
        y = 7.381 + 1.17 * r - 2.068 * cos(u * 0.637 + 1) - 1.656 * a.focus;
      const p: V = [x, y + Math.pow(abs(z) / 37.4, 11) * 6.27, z];
      const high = p[1];
      if (i) {
        const dx = x - prev[0],
          dy = high - prev[1],
          yaw = Math.atan2(dx, 0.68);
        const pitch = -Math.atan2(dy, Math.hypot(dx, 0.68));
        const roll = 0.371 * sin(u * 0.756) + 0.461 * r;
        const midX = (x + prev[0]) * 0.5,
          midY = (high + prev[1]) * 0.5;
        const span = Math.hypot(dx, dy, 0.68);
        spool.put(midX, midY, z - 0.34, 1.741, 0.079, span + 0.061, yaw, pitch, roll);
        edge.put(midX, midY - 0.019, z - 0.34, 1.812, 0.073, span + 0.037, yaw, pitch, roll);
        for (const b of [-1, 1]) {
          const h = 0.741 * b;
          holes.put(
            midX + h * cos(roll) * cos(yaw),
            midY - 0.043 + h * sin(roll),
            z - 0.34 - h * cos(roll) * sin(yaw),
            1,
            1,
            1,
            yaw,
            pitch,
            roll,
          );
        }
      }
      prev = p;
    }
    spool.flush();
    edge.flush();
    holes.flush();
    s.air.motes = 0.617 + min(1, abs(a.focus));
  });
}
