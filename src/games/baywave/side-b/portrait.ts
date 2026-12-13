import { TAU, clamp } from "../map";
import { arm, body, head, lowerLeg, upperLeg } from "../rider";
import { Ink, Stage, fade, type Eye } from "./stage";
import { type Reel, spins } from "./memory";
import { counterCat } from "./countercat";
import { cloudFish } from "./cloud-fish";
import { crane } from "./folds";
import { letter } from "./mailbox";
import { lantern } from "./lantern";
import { ink, ivory, butter, watch, label } from "./relics";
import { cup } from "./kettle";
import type { V } from "../kit";
import type { Object3D } from "three";

const { PI, sin, cos, atan, max, abs } = Math;
const z = -13.481,
  mint = 0x6afadc,
  red = 0xed3038,
  gold = 0xe4974e;

function mark(s: Stage) {
  const k = s.k;
  const at = (a: number, r: number): V => [sin(a) * r, 0.022, z + cos(a) * r];
  for (let i = 0; i < 80; i++) {
    const a = (TAU * i) / 80;
    const b = (TAU * (i + 1)) / 80;
    for (const r of [1.631, 1.816]) {
      k.quad(at(a, r), at(a, r + 0.039), at(b, r + 0.039), at(b, r), r < 1.8 ? red : ivory, Ink.luminous);
    }
    k.local(...at(a, 1.739), a, () => k.flat(0, 0, 0, 0.042, i % 4 ? 0.049 : 0.109, gold, Ink.luminous));
  }
  for (const d of [-1, 1]) {
    k.box(0, 0.021, z, 0.683, 0.021, 0.109, butter, Ink.neon, 0, d * PI * 0.25);
    for (let i = 0; i < 3; i++)
      k.box(d * 0.179, 0.026, z + 2.419 + 0.632 * i, 0.454, 0.037, 0.077, mint, Ink.luminous, 0, -d * 0.471);
  }
  const sign = label(s, "PORTRAIT", "S T A N D   O N   X", ink, ivory, 2.691, true);
  const board = s.draw(
    3.782,
    0.023,
    z + 0.211,
    (k) => {
      k.post(0, 0, 0, 0.441, 0.107, ink, Ink.lacquer, 16);
      k.post(0, 0.089, 0, 0.053, 1.671, gold, Ink.shine);
      k.box(0, 1.413, 0, 1.751, 0.723, 0.107, red, Ink.lacquer);
      k.front(0, 1.411, 0.066, 1.624, 0.596, 0xffffff, sign);
      k.ring(0, 2.301, 0, 0.341, 0.023, red, Ink.neon, 31);
      k.box(0, 2.313, 0, 0.074, 0.421, 0.071, ivory, Ink.neon);
      for (const d of [-1, 1]) k.box(d * 0.096, 2.171, 0, 0.046, 0.267, 0.054, ivory, Ink.luminous, 0, 0, -d * 0.861);
    },
    -0.443,
  );
  s.post(3.782, z + 0.211, 0.286);
  return board;
}
function traveler(s: Stage, people: Object3D) {
  const rider = s.group(0, 0.01, z, 0.082, people);
  rider.scale.setScalar(1.087);
  const chest = s.draw(0, 0.866, 0, body, 0, rider);
  const face = s.draw(0, 0.697, -0.018, (k) => head(k, false), 0, chest);
  const hands = [-1, 1].map((d) => {
    const limb = s.draw(d * 0.211, 0.421, -0.008, (k) => arm(k, d, false), 0, chest);
    const leg = s.draw(d * 0.107, 0.856, 0.024, upperLeg, 0, rider);
    leg.rotation.z = d * 0.104;
    leg.rotation.x = d * 0.096 + 0.088;
    const boot = s.draw(0, -0.412, 0, (k) => lowerLeg(k, d), -d * 0.092, leg);
    boot.rotation.x = -0.13;
    return limb;
  });
  s.each((a) => {
    const sway = sin(a.t * 1.869);
    chest.rotation.z = 0.026 * sway + 0.064;
    face.rotation.y = 0.093 + 0.09 * cos(a.t);
    face.rotation.z = -0.173 + 0.094 * sin(a.t * 0.927) - 0.143 * a.focus;
    face.rotation.x = 0.027 * cos(a.t * 1.317) - 0.181;
    hands[0].rotation.set(0.364, 0, -2.368 + 0.274 * sin(a.t * 5.145) - a.focus * 0.314, "ZXY");
    hands[1].rotation.set(0.391, 0.184, 0.238 + 0.083 * sway + a.focus * 2.179, "ZXY");
  });
}
function snowGuest(s: Stage, people: Object3D) {
  s.draw(
    -0.992,
    0.017,
    z + 0.263,
    (k) => {
      k.oval(0, 0.419, 0, 1.039, 0.947, 1.026, 0xffeee2, Ink.porcelain, 20, 11);
      k.oval(0, 0.791, 0, 0.86, 0.218, 0.861, red, Ink.pattern, 19, 8);
      k.oval(0.24, 0.611, 0.36, 0.131, 0.403, 0.157, red, Ink.pattern, 16, 8, 0.179, 0, 0.171);
      k.oval(0, 1.128, 0, 0.908, 0.87, 0.859, ivory, Ink.porcelain, 23, 16);
      for (const d of [-1, 1]) {
        k.oval(0.168 * d, 1.166, 0.385, 0.069, 0.097, 0.049, ink, Ink.black);
        k.rod([d * 0.417, 0.547, 0.003], [d * 0.756, 0.817, 0], 0.029, ink, Ink.bark, 7, 0.021);
        k.rod([d * 0.662, 0.736, 0.004], [d * 0.662, 0.889, 0.051], 0.022, ink, Ink.bark, 7, 0.013);
        k.oval(d * 0.253, 1.069, 0.346, 0.118, 0.051, 0.049, 0xff7758, Ink.luminous);
      }
      k.rod([0, 1.109, 0.388], [-0.087, 1.036, 0.742], 0.073, 0xe65324, Ink.luminous, 11, 0.018);
      for (let j = 0; j < 2; j++) k.oval(0, 0.343 + j * 0.214, 0.494, 0.082, 0.082, 0.068, ink, Ink.lacquer);
      k.post(0.034, 1.468, 0, 0.311, 0.337, 0x16777d, Ink.lacquer, 20, 0.261);
      k.post(0.034, 1.461, 0, 0.336, 0.083, mint, Ink.luminous, 20);
    },
    PI - 0.252,
    people,
  );
}
function guests(s: Stage, people: Object3D) {
  const m = s.memory;
  const been = (room: Reel) => spins(m, room) > 0;
  if (been("market")) {
    const cat = counterCat(s, 0.943, 0.027, z + 0.161, PI + 0.289, 0.742, m.tolls & 1 ? 0 : 3);
    people.add(cat.root);
  }
  if (been("post")) {
    const bird = letter(s, 0.781, 1.919, z + 0.107, 0.394, people);
    s.each((a) => {
      bird.rotation.y = PI + 0.547;
      bird.position.y = 2.007 + 0.061 * sin(a.t * 2.143);
      bird.rotation.z = 0.134 * sin(a.t * 3.141);
    });
  }
  if (m.lantern) {
    const lamp = s.draw(-0.571, 1.537, z - 0.027, (k) => lantern(k, mint), PI - 0.219, people);
    lamp.scale.setScalar(0.169);
    s.each((a) => {
      lamp.position.y = 1.381 + 0.123 * sin(a.t * 2.36);
      lamp.rotation.z = 0.21 * sin(a.t * 2.517);
    });
  }
  if (been("globe")) snowGuest(s, people);
  if (been("flight")) {
    const bird = crane(s, -1.187, 1.944, z - 0.207, 0.157, ivory, people);
    s.each((a) => {
      bird.rotation.y = -0.671;
      bird.position.y = 1.978 + 0.079 * sin(a.t * 2.11);
    });
  }
  if (been("kettle")) {
    s.draw(0.486, 0.014, z - 0.277, (k) => cup(k, 0, 0, 0, 0.164, 0.231, -0.22, mint, 0x153051), 0.618, people);
  }
  if (been("sounder") || m.tolls & 1) {
    const fish = s.draw(-0.631, 0.751, z - 0.443, (k) => cloudFish(k, 0xff8132), -0.237, people);
    fish.scale.setScalar(0.301);
    s.each((a) => {
      fish.position.y = 0.672 + 0.093 * cos(2.714 * a.t);
      fish.rotation.z = 0.123 * sin(3.14 * a.t);
    });
  }
  const lost = s.group(-0.541, 0, z + 0.987, PI, people);
  s.draw(
    0,
    0,
    0,
    (k) => {
      k.oval(0, 1.237, 0, 0.826, 2.336, 0.561, ink, Ink.black, 23, 14, 0, 0, 0.16);
      k.oval(0, 2.5, 0, 0.859, 1.066, 0.94, ink, Ink.black, 24, 14);
      k.ring(0, 2.483, -0.319, 0.891, 0.013, red, Ink.neon, 39);
      for (const d of [-1, 1]) {
        k.rod([d * 0.347, 1.868, 0], [d * 0.566, 0.09, -0.064], 0.126, ink, Ink.black, 7, 0.03);
      }
    },
    0,
    lost,
  );
  watch(s, 0, 2.493, 0.469, 0.263, 0, red, lost);
  s.each((a) => {
    lost.visible = a.focus > 0.236;
    lost.position.y = -3.57 * (1 - fade(0.234, 0.932, a.focus)) + 0.06 * sin(1.723 * a.t);
    lost.rotation.z = 0.061 * sin(2.467 * a.t);
  });
}

export function portrait(s: Stage) {
  const board = mark(s);
  const people = s.group(0, 0, 0);
  traveler(s, people);
  guests(s, people);
  const key = s.light(-1.682, 2.339, z - 1.801, 6.524, 0xffc487, 0);
  const fill = s.light(1.943, 1.544, z - 1.183, 4.462, 0x98f7ff, 0);
  const rim = s.light(-0.833, 2.424, z + 1.739, 5.691, 0xfe544e, 1.146);
  let began = 0,
    previous: Eye | undefined,
    clicked = false;
  s.note(
    0,
    z,
    3.169,
    "Group portrait",
    (a) => {
      previous = { ...a.p };
      s.seated = s.portrait = true;
      began = a.age;
      clicked = false;
      a.sound("clack", undefined, undefined, 1.355, 0.643);
    },
    () => !s.seated,
  );
  s.note(
    0,
    z,
    24,
    "Leave portrait",
    (a) => {
      if (!previous) return;
      Object.assign(a.p, previous);
      s.portrait = s.seated = false;
      previous = undefined;
      a.whisper("");
      a.sound("paper", undefined, undefined, 0.847, 0.853);
    },
    () => s.portrait,
  );
  s.each((a) => {
    board.visible = !s.portrait;
    people.visible = s.portrait;
    if (!s.portrait) {
      fill.gain = key.gain = 0;
      rim.gain = 1.046;
      return;
    }
    const span = max(0.304, s.aspect);
    const upright = fade(1.371, 0.51, span);
    const height = max(3.379, 4.117 / span);
    const d = max(4.31, height * 0.492);
    const extra = clamp((1.34 - span) * 1.062);
    const t = a.age - began;
    const pullback = a.motion * (1 - fade(0, 0.714, t));
    const shutter = a.motion * fade(0.041, 0, abs(t - 0.857));
    a.p.yaw = PI;
    a.p.lean = 0;
    a.p.pitch = 0.012 + upright * 0.036;
    a.p.x = 0;
    a.p.y = 1.277 + 0.111 * upright;
    a.p.z = z - d - 0.23 * pullback;
    a.p.fov = (2 * atan(height / (2 * d)) * 180) / PI - 18.89 * extra + 9.854 * a.focus;
    if (!clicked && t > 0.85) {
      clicked = true;
      a.sound("shutter", undefined, undefined, 0.991, 0.861);
      s.ripple(0, z, a.t, 0.521);
    }
    const fadeIn = fade(-0.184, 0.614, t);
    key.gain = fadeIn * (2.386 + shutter * 2.518) * (1 - 0.821 * a.focus);
    fill.gain = fadeIn * 1.742 * (1 - 0.614 * a.focus);
    rim.gain = 1.63 + 0.57 * a.focus;
  });
}
