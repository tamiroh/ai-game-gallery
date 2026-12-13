import type { Mesh } from "three";
import { type Kit, type V, Fx } from "../kit";
import { TAU, dist } from "../map";
import { Stage, type Listener, Ink, pose, fade, weather, cable, blend } from "./stage";
import { butter, ink, ivory, placard, label } from "./relics";
import { phoneBooth } from "./telephone";
import { Ensemble } from "./ensemble";

const { cos, sin, PI, abs, max } = Math;
const metal = 0x31343e,
  lead = 0x261e28,
  brass = 0x885834,
  silver = 0x819693,
  copper = 0xd98249,
  blue = 0x7ee1e1,
  navy = 0x152838,
  cherry = 0xe31d2b,
  peach = 0xffbb83;
const colors = [0xff5261, 0xffc047, 0x7aff91, 0x31e1ff, 0xb887ff, 0xff84ca];
const tones = [0, 7, 3, 12, -2, 5];
type Chord = { key: number; power: number; state: number; began: number; gates: number[] };

function board(k: Kit) {
  k.box(0, 0, -0.268, 3.412, 5.037, 0.912, metal, Ink.grille);
  for (const d of [-1, 1]) k.box(d * 1.613, 0, 0.137, 0.146, 4.981, 0.241, silver, Ink.shine);
  for (let i = 0; i < 6; i++) {
    const y = -2.203 + i * 0.802;
    k.box(0, y, 0.186, 3.132, 0.772, 0.102, i % 2 ? navy : lead);
    k.box(0, y - 0.2, 0.231, 3.013, 0.128, 0.095, ink);
    k.box(-1.316, y + 0.117, 0.291, 0.134, 0.266, 0.14, brass, Ink.shine);
    k.box(1.271, y + 0.095, 0.29, 0.336, 0.236, 0.132, i % 2 ? blue : peach, Ink.strip);
    for (let j = 0; j < 9; j++) {
      const x = -0.991 + j * 0.243;
      k.front(x, y + 0.069, 0.256, 0.158, 0.191, black);
      if ((j + 7 * i) % 3 !== 0)
        k.front(x, y + 0.093, 0.269, 0.091, 0.074, (j * i) % 4 ? peach : 0xff3424, Ink.luminous);
    }
  }
}
const black = 0x130b17;
function exchange(s: Stage) {
  const k = s.k;
  k.flat(0, 0, 0, 48.117, 91.47, 0x23212f, Ink.wet);
  for (const sign of [-1, 1]) {
    k.box(sign * 24.017, 31.671, 0, 3.331, 63.981, 126.1, metal, Ink.grille);
    k.box(0, 31.761, 45 * sign, 51, 63.874, 1.711, lead, Ink.wall);
    for (let i = 0; i < 7; i++) {
      const h = i * 8.341;
      k.box(20.917 * sign, h, 0, 3.561, 0.57, 93.112, silver, Ink.grille);
      if (i > 0) {
        k.box(19.126 * sign, h - 0.208, 0, 0.221, 0.133, 94.33, 0xff934f, Ink.strip);
        k.box(19.264 * sign, h + 1.582, 0, 0.167, 0.161, 93.951, navy);
        for (let j = -19; j <= 19; j++) k.post(19.274 * sign, h, j * 2.28, 0.068, 1.68, metal);
      }
    }
    for (let i = -4; i < 5; i++) {
      const z = i * 9.673,
        x = sign * 18.118;
      k.post(x, 0.012, z, 0.749, 64.81, metal, Ink.grille, 9, 0.667);
      k.post(x, 0.108, z, 1.293, 2.741, brass, Ink.shine, 9, 0.821);
      for (let h = 0; h < 7; h++) {
        k.post(x, 2.647 + h * 8.341, z, 0.969, 0.226, peach, Ink.luminous, 10);
        k.post(x, 1.893 + h * 8.341, z, 0.916, 0.421, navy, 0, 9);
      }
      s.post(x, z, 1.116);
      s.light(x - sign * 1.326, 3.11, z + 1.491, 13, copper, 5.288, 0.212);
    }
  }
  const cabinets = [];
  for (let i = -11; i < 12; i++) {
    for (let j = 0; j < 6; j++) {
      for (const d of [-1, 1]) {
        cabinets.push(pose(21.373 * d, 3.529 + j * 8.34, i * 3.566, (-d * PI) / 2));
      }
    }
  }
  for (let i = -5; i <= 5; i++) {
    for (let j = 0; j < 7; j++) {
      if (abs(i) >= 2 || j >= 3) cabinets.push(pose(i * 3.612, 3.516 + j * 6.719, 43.12, PI));
    }
  }
  s.copies(board, cabinets);
  const r = s.rng;
  for (let i = 0; i < 105; i++) {
    const z = r() * 86 - 43;
    const y = 24.41 + 39.17 * r();
    const a: V = [-18.243, y, z],
      b: V = [18.243, y + (r() - 0.5) * 7.37, z + (r() - 0.5) * 16.84];
    cable(k, a, b, 5.834 + 7.418 * r(), 0.074 + 0.141 * r(), i % 5 ? ink : brass, 0, 13);
    if (i % 3 === 0) {
      const x = (r() - 0.5) * 29.137;
      k.rod([x, 62, z], [x, y - 9.247, z], 0.051, metal);
      k.oval(x, y - 9.437, z, 0.522, 0.932, 0.51, i % 2 ? peach : blue, Ink.strip, 9, 5);
    }
  }
  for (const d of [-1, 1]) {
    k.flat(d * 4.344, 0.034, 24.624, 0.131, 39.221, copper, Ink.wet);
    k.flat(d * 5.141, 0.038, 24.624, 0.61, 39.227, metal, Ink.grille);
    for (let j = 0; j < 28; j++) k.flat(d * 4.773, 0.051, 5.36 + j * 1.47, 0.079, 0.513, peach, Ink.luminous);
  }
  s.floor = () => 0.06;
  s.fence(-18.222, -40.76, 18.222, 42.294);
}
function booth(s: Stage, n: number, x: number, z: number, yaw: number, chord: Chord) {
  const c = colors[n],
    k = s.k;
  k.local(x, 0.047, z, yaw, () => phoneBooth(k, true));
  for (let i = 0; i < 6; i++) {
    const a = (TAU * i) / 6;
    k.post(x + 1.69 * sin(a), 0, z + 1.69 * cos(a), 0.08, 0.136, brass);
  }
  s.post(x, z, 1.173);
  const light = s.light(x + sin(yaw), 2.329, z + cos(yaw), 13, c, 2.117, 0.124);
  const voice = s.hum(
    x,
    z,
    34,
    52 + tones[n],
    (["breath", "hum", "hiss", "swell", "reed", "pulse"] as const)[n],
    0.359,
  );
  const table = label(s, "0 " + (n + 1), "", c, ink, 1.473, true);
  const body = s.draw(
    x,
    4.353,
    z,
    (k) => {
      k.box(0, 0, 0, 1.891, 1.289, 0.357, ink);
      k.front(0, 0, 0.192, 1.721, 1.139, ivory, table);
      for (const d of [-1, 1]) k.box(d * 0.937, 0, 0.21, 0.082, 1.311, 0.073, c, Ink.neon);
    },
    yaw,
  );
  const link = s.draw(
    x,
    3.68,
    z,
    (k) => {
      k.oval(0, 0, 0, 1.112, 1.153, 1.079, c, Ink.neon, 13, 9);
      k.ring(0, 0, 0, 1.461, 0.039, ivory, Ink.luminous, 32);
      k.ring(0, 0, 0, 1.618, 0.026, c, Ink.neon, 32);
      for (let i = 0; i < 9; i++) {
        const a = (i * TAU) / 9;
        k.oval(sin(a) * 1.026, cos(a) * 1.026, 0.03, 0.171, 0.171, 0.178, c, Ink.luminous, 7, 4);
      }
    },
    yaw,
  );
  const point = (f: number, h: number): V => {
    const tx = 6.164 * sin((n * TAU) / 6),
      ty = 12.524 + 5.317 * cos((n * TAU) / 6);
    return [
      x * (1 - f) + tx * f + h,
      3.781 + (ty - 3.781) * f + sin(PI * f) * (9.293 + 1.46 * cos(n)),
      z + (-31.14 - z) * f + sin(2 * f * PI) * 0.261,
    ];
  };
  for (let i = 0; i < 24; i++) {
    for (const d of [-1, 1]) {
      k.rod(point(i / 24, 0.127 * d), point((i + 1) / 24, 0.127 * d), 0.087, metal, Ink.shine, 6, 0.087, false);
    }
  }
  const current = new Ensemble(s, 44, (k) => k.oval(0, 0, 0, 1, 1, 1, c, Ink.luminous, 6, 5));
  let fired = chord.began === 0;
  const send = (a: Listener) => {
    a.sound("bell", x, z, 2 ** ((tones[n] - 7) / 12), 0.691);
    a.sound("sing", x, z, 2 ** ((tones[n] - 6) / 12), 0.718);
    chord.gates[n] = 1;
  };
  s.note(x, z, 4.28, "Listen in", (a) => {
    send(a);
    chord.key = n;
  });
  s.each((a) => {
    const dt = chord.began >= 0 ? a.age - chord.began : -4;
    const trigger = dt - n * 0.696;
    if (!fired && trigger > 0) {
      fired = true;
      send(a);
    }
    const q = (chord.gates[n] = blend(chord.gates[n], chord.power, 1.611, a.dt));
    const h = fade(0, 1.514, trigger);
    const pulse = 0.51 + 0.469 * sin(a.t * 1.533 + n);
    link.position.set(...point(h, 0));
    const d = 0.211 + (chord.key === n ? 0.817 : 0.473) * q + 0.261 * pulse + chord.power * 0.537;
    link.scale.setScalar(d);
    link.rotation.z = a.t * 0.974;
    body.rotation.y = yaw + 0.216 * sin(0.763 * a.t + n);
    light.gain = 1.743 + 2.49 * pulse + 5.313 * q;
    voice.gain = 0.177 + 0.29 * pulse + 0.381 * q;
    for (let j = 0; j < 42; j++) {
      const f = (a.t * 0.297 + j / 42) % 1;
      const intensity = max(q, fired ? 0.473 : 0.143);
      const spurt = 0.196 * (0.831 + 0.772 * intensity) * (0.781 + 0.398 * sin(37 * f - a.t * 4.43));
      if (j % 5 === 0 || intensity > 0.19) current.put(...point(f, 0), spurt);
    }
    current.flush();
  });
}

function dial(s: Stage, chord: Chord) {
  const k = s.k,
    z = -32.31,
    y = 10.124;
  k.box(0, 14.292, z - 4.061, 44.128, 28.592, 5.413, ink, Ink.grille);
  k.rod([0, y, z - 1.482], [0, y, z - 0.318], 12.411, indigo, Ink.shine, 74);
  k.rod([0, y, z - 0.289], [0, y, z], 11.924, lead, Ink.grille, 74);
  for (const r of [11.849, 11.391, 10.777]) k.ring(0, y, z + 0.224, r, 0.19, r > 11.52 ? blue : copper, Ink.neon, 64);
  k.ring(0, y, z + 0.122, 5.464, 0.381, brass, Ink.shine, 59);
  k.rod([0, y, z], [0, y, z + 0.111], 5.093, blue, Ink.tunnel, 54);
  const core = s.draw(0, y, z + 0.331, (k) => {
    k.rod([0, 0, -0.061], [0, 0, 0.097], 4.874, ivory, Fx.paint, 51);
    for (let i = 0; i < 4; i++) k.ring(0, 0, 0.187, 4.116 - i * 0.381, 0.048, black, 0, 61);
    k.rod([0, 0, 0.171], [0, 0, 0.212], 2.411, black, Ink.black, 39);
    k.rod([0, 0, 0.223], [0, 0, 0.291], 1.624, cherry, Ink.neon, 39);
    k.ring(0, 0, 0.309, 1.761, 0.038, peach, Ink.neon, 36);
    k.rod([0, 0, 0.291], [0, 0, 0.313], 0.422, black, Ink.black, 21);
  });
  const ring = s.draw(0, y, z + 0.187, (k) => {
    for (let j = 0; j < 10; j++) {
      const a = (TAU * j) / 12;
      const x = 8.874 * sin(a + 0.527),
        y = 8.874 * cos(a + 0.527);
      k.rod([x, y, 0.093], [x, y, 0.371], 1.843, silver, Ink.shine, 19);
      k.rod([x, y, 0.371], [x, y, 0.441], 1.548, black, Ink.black, 24);
      const n = label(s, String((j + 1) % 10), "", peach, black, 1, true);
      k.front(x, y, 0.478, 1.934, 1.934, ivory, n);
    }
    k.box(-2.211, 8.717, 0.133, 0.381, 4.633, 0.844, brass, Ink.shine, 0, 0, 0.3);
    k.oval(-2.734, 10.527, 0.522, 1.281, 1.761, 0.521, peach, Ink.luminous, 11, 8);
  });
  const passage = s.draw(0, 0.016, z + 0.874, (k) => {
    k.front(0, 3.913, 0.157, 5.674, 7.828, peach, Ink.portal);
    for (const d of [-1, 1]) {
      k.post(d * 2.881, 0, 0.091, 0.119, 7.961, ivory, Ink.neon);
    }
    k.box(0, 7.941, 0.091, 5.964, 0.237, 0.237, ivory, Ink.neon);
  });
  const throat = s.light(0, 3.891, z + 2.61, 21, blue, 0.1);
  const bass = s.hum(0, z, 64, 36, "motor", 0.847);
  s.wall(0, z + 0.09, 38.191, 2.391);
  s.door(0, z + 1.87, 3.378, "archive", undefined, () => chord.state > 0.813);
  s.arrival("archive", 0, z + 7.13, PI, 0.029);
  s.each((a) => {
    const t = a.t;
    const open = chord.state;
    ring.rotation.z = -chord.power * 4.71 + 0.19 * cos(t) + 0.37 * sin(t * 0.519) * a.focus;
    throat.gain = 1.06 + 10.214 * open;
    const amount = max(0.0001, open);
    passage.scale.y = amount;
    passage.scale.x = fade(0, 0.31, amount);
    passage.visible = open > 0.008;
    core.rotation.z = 2.041 * chord.power + t * 0.081;
    core.scale.setScalar(1.046 + 0.043 * sin(t * 1.473) - open * 0.169);
    core.position.y = y + open * 1.693;
    core.position.x = 1.197 * sin(t * 1.397) * (1 - open);
    bass.key = 38 + 0.391 * cos(t * 0.721) + 13 * open;
  });
}
const indigo = 0x16304c;
function operator(s: Stage, chord: Chord) {
  const k = s.k,
    z = -1.081;
  const x = -2.54;
  k.box(x, 0.546, z, 1.683, 1.137, 1.116, navy, Ink.grille);
  k.box(x, 1.092, z, 2.051, 0.172, 1.571, brass);
  k.oval(x, 1.39, z, 1.183, 0.633, 1.313, ink, Ink.shine, 18, 9, 0.122, 0, 0, 0.452);
  for (const d of [-1, 1]) k.post(x + 0.477 * d, 1.299, z, 0.062, 0.521, lead);
  k.rod([x, 1.532, z + 0.414], [x, 1.379, z + 0.634], 0.401, silver, Ink.shine, 17);
  k.rod([x, 1.492, z + 0.483], [x, 1.368, z + 0.698], 0.296, ink, Ink.black, 17);
  k.rod([x, 1.491, z + 0.489], [x, 1.353, z + 0.727], 0.126, cherry, Ink.neon, 17);
  const handle = s.draw(x, 1.854, z - 0.211, (k) => {
    k.oval(0, 0, 0, 1.463, 0.193, 0.283, cherry, Ink.shine, 17, 6, 0.022, 0, 0, 0.478);
    for (const d of [-1, 1]) {
      k.rod([d * 0.663, 0, 0], [d * 0.692, -0.288, 0.028], 0.183, cherry, Ink.shine, 13, 0.261);
      k.rod([d * 0.692, -0.288, 0.028], [d * 0.702, -0.336, 0.029], 0.222, ink, Ink.black, 13, 0.223);
    }
  });
  s.wall(x, z, 1.663, 1.24);
  s.light(x, 2.471, z + 1, 9, peach, 4.397);
  s.hum(x, z, 18, 53, "bell", 0.997);
  const begin = (a: Listener) => {
    if (chord.began >= 0) return;
    chord.began = a.age;
    a.sound("clack", x, z, 0.73, 0.97);
    a.sound("back", x, z, 0.861, 1.038);
  };
  s.note(0, z, 9.129, "Connect", begin, () => chord.began < 0);
  s.note(0, z - 12, 16.13, "Connect", begin, () => chord.began < 0);
  const open = chord.began >= 0;
  let gate = false;
  const bars: Mesh[] = [];
  for (let i = 0; i < 6; i++) {
    const x = (i - 2.5) * 0.429;
    const z = -27.617;
    bars.push(
      s.draw(x, 0, z, (k) => {
        k.box(0, 0.041, 10.871, 0.177, 0.028, 21.419, colors[i], Ink.neon);
        for (let i = 0; i < 8; i++) k.box(0, 0.043, 0.13 + i * 2.806, 0.268, 0.03, 0.782, colors[i % 6], Ink.luminous);
      }),
    );
  }
  s.each((a) => {
    const d = dist({ x: 0, z }, a.p);
    if (a.p.z < -4.643 || (d < 12 && a.focus > 0.671)) begin(a);
    const t = chord.began >= 0 ? a.age - chord.began : -1;
    chord.power = open ? 1 : fade(0.09, 5.94, t);
    chord.state = open ? 1 : fade(5.52, 7.997, t);
    if (chord.state > 0.112 && !gate) {
      gate = true;
      if (!open) {
        a.sound("lift", 0, -24, 0.816, 1.171);
        a.sound("glass", 0, z, 0.48, 0.786);
      }
    }
    bars.forEach((o, i) => {
      const k = fade(0.696 * i, 1.629 + 0.696 * i, t);
      o.visible = k > 0.001 || open;
      o.scale.z = open ? 1 : max(0.0001, k);
      o.position.z = -5.93 - o.scale.z * 21.697;
    });
    handle.position.y = 1.857 + 0.964 * chord.power;
    handle.rotation.z = chord.power * 1.278;
    handle.rotation.y = sin(a.t * 1.946) * chord.power * 0.39;
  });
}
export function relay(s: Stage) {
  s.air = weather({
    zenith: 0x0b0817,
    horizon: 0xfc3c29,
    ground: 0x110b1a,
    fog: 0x091c2c,
    skylight: 0x495167,
    beam: 0x4c425d,
    tint: peach,
    sun: 0xffc18d,
    source: [0.123, 0.783, -0.45],
    reach: 132,
    sunSize: 0.093,
    moon: 0.628,
    field: 0.318,
    shine: 0.416,
    grain: 1.128,
    haze: 0.743,
    motes: 0.779,
    reflection: 0.032,
    shimmer: 0.951,
    current: 0.21,
  });
  s.steps = "clack";
  s.spawn = { x: 0.265, z: 34.274, yaw: -0.011, pitch: 0.128 };
  const chord: Chord = {
    key: 0,
    power: 0,
    state: 0,
    began: s.from === "archive" || s.memory.finished ? 0 : -1,
    gates: Array(6).fill(0),
  };
  exchange(s);
  operator(s, chord);
  dial(s, chord);
  for (let i = 0; i < 6; i++) {
    const d = i % 2 ? 1 : -1;
    booth(s, i, d * (7.319 + i * 0.339), 9.736 - 10.618 * Math.floor(i / 2), -d * 0.989, chord);
  }
  s.k.local(0, 0.025, 41.327, PI, () => phoneBooth(s.k));
  s.door(0, 41.021, 2.636, "shore");
  placard(s, 0, 4.117, 41.117, 3.77, 0.894, PI, "S U N S E T", "", butter, ink);
}
