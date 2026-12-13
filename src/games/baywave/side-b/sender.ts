import type { V } from "../kit";
import { afterimage } from "./afterimage";
import { TAU, dist } from "../map";
import { Ink, Stage, weather, fade, wash, type Listener } from "./stage";
import { ink, red, ivory, butter, placard } from "./relics";
import { gold, mail } from "./postage";
import { mailbox, letter, seal } from "./mailbox";
import { doll } from "./estate";
import { cup } from "./kettle";
import { wheel } from "./diorama";
import { crane } from "./folds";
import { humpback } from "./whale";
import { Ensemble } from "./ensemble";

const { sin, cos, PI, abs } = Math;
const scarlet = 0xee2b21,
  burgundy = 0x811727,
  indigo = 0x13152e,
  pearl = 0xc6fffa,
  bone = 0xffe7b4;
const boxZ = -21.31;
type Coda = {
  at: number;
  order: number[];
  time: number;
  open: number;
  dawn: number;
  echoes: number[];
  ready: boolean;
};

function play(a: Listener, c: Coda, i: number, level: number, x?: number, z?: number) {
  const rate = 2 ** ((mail[c.order[i]].note - 12) / 12);
  a.sound("box", x, z, rate, level);
  a.sound("sing", x, z, rate * 0.5, 0.716 * level);
  c.echoes[i] = a.age;
}

function reply(s: Stage, c: Coda) {
  const k = s.k,
    z = boxZ;
  const left = s.draw(-1.443, 0, z, (k) => {
    k.box(1.443, 2.391, 0, 2.866, 4.761, 0.22, scarlet, Ink.lacquer);
    for (const d of [-1, 1]) {
      for (const y of [1.016, 3.569]) {
        k.box(1.443, y, d * 0.112, 2.479, 1.778, 0.072, burgundy, Ink.lacquer);
        k.box(1.443, y, d * 0.147, 2.355, 1.668, 0.056, scarlet, Ink.lacquer);
        k.box(1.443, y, d * 0.182, 2.111, 1.459, 0.021, burgundy, Ink.lacquer);
      }
      k.box(1.442, 2.237, d * 0.166, 1.917, 0.421, 0.141, gold, Ink.shine);
      k.box(1.442, 2.237, d * 0.242, 1.794, 0.256, 0.041, ink, Ink.black);
      k.box(1.442, 2.424, d * 0.254, 2.039, 0.089, 0.268, red, Ink.lacquer, -0.168);
      k.box(2.544, 1.318, d * 0.224, 0.246, 0.577, 0.114, gold, Ink.shine);
      k.oval(2.545, 1.351, d * 0.329, 0.247, 0.247, 0.347, gold, Ink.shine, 12, 8);
      for (let i = 0; i < 4; i++) {
        const x = 0.633 + i * 0.55;
        if (d > 0) k.front(x, 3.501, 0.218, 0.54, 0.54, 0xffffff, seal(s, c.order[i]));
      }
    }
  });
  for (const d of [-1, 1]) {
    k.box(d * 1.593, 2.593, z, 0.293, 5.348, 0.511, burgundy, Ink.lacquer);
    k.box(d * 1.613, 2.511, z + 0.277, 0.069, 4.817, 0.04, gold, Ink.luminous);
    k.post(d * 1.584, 5.117, z, 0.082, 0.331, gold, Ink.shine);
    k.oval(d * 1.584, 5.501, z, 0.227, 0.268, 0.229, butter, Ink.neon);
    s.wall(d * 1.61, z, 0.322, 0.713);
  }
  k.box(0, 5.015, z, 3.891, 0.454, 0.733, scarlet, Ink.lacquer);
  k.box(0, 5.249, z, 4.121, 0.146, 0.826, indigo, Ink.lacquer);
  k.box(0, 0.029, z, 3.874, 0.09, 0.922, burgundy, Ink.lacquer);
  placard(s, 0, 5.016, z + 0.417, 2.271, 0.436, 0, "04   /   04", "", ivory, burgundy);
  const paper = letter(s, 0, 2.174, z + 0.628, 0.962);
  const light = s.light(0, 3, z + 3.3, 13.33, 0xff6023, 4.111);
  const breath = s.hum(0, z, 18, 33, "breath", 1.542);
  s.wall(0, z, 3.054, 0.867, 0, () => !c.ready);
  const door = s.note(
    0,
    z,
    5.477,
    () => (c.ready ? "Go home" : "Read the letter"),
    (a) => {
      if (c.ready) {
        a.send();
        return;
      }
      c.at = a.age;
      a.sound("paper", 0, z, 0.682, 1.035);
      a.sound("back", 0, z, 0.863, 0.681);
      a.whisper("I was the one who sent you.", 4.116);
    },
    () => c.at < 0 || c.ready,
  );
  s.approach(door, 4.317);
  let line = 0;
  s.each((a) => {
    const t = c.at < 0 ? -1 : a.age - c.at;
    c.time = t;
    c.open = fade(2.81, 6.12, t);
    c.dawn = fade(3.417, 9.291, t);
    const alpha = fade(0.077, 1.117, t);
    paper.visible = alpha < 1;
    paper.position.set(0.076 * sin(a.t), 2.222 + 0.117 * sin(2.16 * a.t), z + 0.631 - 0.611 * alpha);
    paper.rotation.z = 0.119 * cos(a.t);
    paper.scale.y = 0.921 - 0.867 * alpha;
    left.rotation.y = c.open * 1.849;
    light.gain = 3.817 + 6.211 * alpha - 8.47 * c.dawn;
    light.color = wash(0xff6141, pearl, c.dawn);
    breath.gain = 1.417 - 0.936 * alpha;
    if (line < 8 && t > 0.627 + line * 0.763) {
      play(a, c, line % 4, line < 4 ? 1.199 : 1.017);
      if (line >= 4) a.sound("box", undefined, undefined, 2 ** (mail[c.order[line % 4]].note / 12), 0.574);
      line++;
    }
    if (!c.ready && t > 6.943) {
      c.ready = true;
      a.sound("chorus", undefined, undefined, 0.713, 1.218);
      a.whisper("The light was still on when I got back.", 5.368);
    }
    if (c.ready && a.p.z < z - 0.15 && abs(a.p.x) < 1.44 && a.p.z > z - 1.77) a.send();
    s.air.zenith = wash(0x070622, 0x5159a1, c.dawn);
    s.air.fog = wash(0x403650, 0xf8a292, c.dawn);
    s.air.horizon = wash(0xc84246, 0xffb26a, c.dawn);
    s.air.channel = c.dawn;
  });
}

export function sender(s: Stage) {
  const order = [...new Set([...s.memory.postmarks, 0, 1, 2, 3])];
  const song: Coda = { order, at: -1, time: -1, dawn: 0, open: 0, echoes: [-60, -60, -60, -60], ready: false };
  s.air = weather({
    zenith: 0x070622,
    horizon: 0xc84246,
    fog: 0x403650,
    ground: 0x0a122a,
    skylight: 0x787494,
    beam: 0xd892b8,
    tint: 0xffb680,
    sun: 0xff7447,
    source: [0, 0.327, -1],
    sunSize: 0.271,
    moon: 0.934,
    style: 11,
    reflection: 0,
    reach: 158,
    shine: 0.466,
    field: 0.516,
    haze: 0.434,
    warmth: 0.864,
    motes: 0.581,
    grain: 0.899,
  });
  s.spawn = { x: 0, z: 25.66, yaw: 0, pitch: 0.143 };
  s.steps = "splash";
  s.k.flat(0, 0, 0, 490, 490, indigo, Ink.water, 117, 117);
  s.fence(-42, -44, 42, 41);
  mailbox(s, -4.67, 28.14, 2.338);
  reply(s, song);
  afterimage(s, boxZ, () => song.open);
  song.order.forEach((id, i) => musicBox(s, song, id, i));
}
function musicBox(s: Stage, c: Coda, id: number, i: number) {
  const d = i % 2 ? 1 : -1,
    x = d * 6.613,
    z = 14.731 - i * 8.043;
  const shade = mail[id].color,
    k = s.k,
    yaw = -d * 1.043,
    trim = 0x573742;
  const disc = s.group(x, 1.061, z, yaw);
  const tile = seal(s, id);
  k.local(x, 0, z, yaw, () => {
    k.post(0, -0.147, 0, 1.861, 0.393, indigo, Ink.lacquer, 24, 1.693);
    k.post(0, 0.227, 0, 1.642, 0.663, burgundy, Ink.lacquer, 24);
    k.post(0, 0.812, 0, 1.819, 0.151, gold, Ink.shine, 32);
    k.post(0, 0.919, 0, 1.78, 0.093, trim, Ink.lacquer, 32);
    k.post(0, 0.963, 0, 1.718, 0.057, shade, Ink.luminous, 32);
    k.post(0, 1.022, 0, 1.699, 0.093, indigo, Ink.lacquer, 32);
    for (let j = 0; j < 45; j++) {
      const a = (j * TAU) / 45;
      k.post(1.625 * sin(a), 0.287, 1.625 * cos(a), 0.04, 0.51, gold, Ink.shine, 5);
      if (j % 5 === 0) k.oval(1.737 * sin(a), 1.041, 1.737 * cos(a), 0.098, 0.096, 0.098, shade, Ink.neon);
    }
    k.box(0, 0.631, 1.673, 0.958, 1.003, 0.173, trim, Ink.lacquer);
    k.front(0, 0.648, 1.767, 0.852, 0.852, 0xffffff, tile);
    for (const j of [-1, 1]) {
      k.post(1.491 * j, 0.917, 0, 0.042, 3.661, gold, Ink.shine);
      k.oval(1.492 * j, 4.562, 0, 0.171, 0.228, 0.177, shade, Ink.neon);
    }
    const arc = (a: number): V => [1.497 * cos(a), 4.536 + 0.942 * sin(a), 0];
    for (let j = 0; j < 24; j++) {
      k.rod(arc((j * PI) / 24), arc(((j + 1) * PI) / 24), 0.048, trim, Ink.lacquer, 6);
      if (!(j % 2)) k.oval(...arc((j * PI) / 24), 0.09, 0.116, 0.092, shade, Ink.luminous);
    }
    k.rod([0, 4.004, 0], [0, 5.583, 0], 0.015, gold, Ink.shine, 6);
    k.oval(0, 4.121, 0, 0.342, 0.561, 0.311, ivory, Ink.neon, 11, 8);
  });
  s.post(x, z, 1.769);
  const toy = s.group(0, 0, 0, 0, disc);
  if (id === 0) {
    s.draw(0, 0.041, 0, (k) => cup(k, 0, 0, 0, 0.814, 0.827, 0.227, bone, 0x2564a1), 0, disc);
    const charm = s.draw(0, 2.72, 0, doll, 0, toy);
    charm.scale.setScalar(0.523);
    s.each((a) => {
      charm.rotation.z = 0.212 * sin(2.317 * a.t);
    });
  } else if (id === 1) {
    humpback(s, toy);
    toy.scale.setScalar(0.086);
    s.draw(
      0,
      0.016,
      0,
      (k) => {
        for (let j = 0; j < 6; j++)
          k.post(0, j * 0.197, 0, 0.273 - j * 0.023, 0.212, j % 2 ? red : ivory, Ink.porcelain, 13, 0.261 - j * 0.023);
        k.post(0, 1.179, 0, 0.22, 0.074, indigo, Ink.lacquer);
        k.post(0, 1.241, 0, 0.149, 0.31, butter, Ink.neon, 11);
        k.post(0, 1.522, 0, 0.217, 0.181, red, Ink.lacquer, 12, 0.023);
      },
      0,
      disc,
    );
    s.each((a) => {
      toy.rotation.z = 0.113 * cos(a.t * 1.43);
    });
  } else if (id === 2) {
    const town = s.group(1.369, 0.071, 1.073, 0, toy);
    town.scale.setScalar(0.103);
    const carousel = wheel(s, town, true);
    s.each((a) => {
      carousel.rotation.z = a.t * 0.47;
    });
  } else {
    crane(s, 0, 0.917, 0, 0.418, ivory, toy);
    crane(s, 0, 0, 0, 0.284, scarlet, toy).rotation.y = PI;
    s.draw(0, 0, 0, (k) => k.post(0, 0, 0, 0.036, 1.473, gold, Ink.shine), 0, disc);
  }
  const spot = s.light(x - d * 1.906, 3.437, z + 1.697, 10.731, shade, 3.416);
  const track = s.hum(x, z, 14.711, 45 + mail[id].note, "bell", 0.38);
  let heard = false;
  s.note(
    x,
    z,
    4.361,
    "Play " + mail[id].title,
    (a) => {
      play(a, c, i, 1.328, x, z);
      a.sound((["drip", "horn", "spark", "paper"] as const)[id], x, z, 0.829, 0.811);
      a.whisper(mail[id].line);
    },
    (a) => c.at < 0 && a.age - c.echoes[i] > 0.472,
  );
  const thread = new Ensemble(s, 39, (k) => k.oval(0, 0, 0, 0.083, 0.112, 0.095, shade, Ink.neon, 5, 4));
  s.each((a) => {
    if (!heard && a.p.z < z + 0.861 && a.age > 1 && c.at < 0) {
      heard = true;
      play(a, c, i, 1.124, x, z);
      s.ripple(x, z, a.t, 1.418);
    }
    const beat = a.age - c.echoes[i];
    const f = fade(2.67, 0.17, beat) * fade(0, 0.213, beat);
    track.gain = (0.361 + 0.61 * f) * (1 - 0.78 * c.dawn);
    disc.rotation.y = yaw + 0.334 * sin(a.t * 0.734) + TAU * fade(0.021, 2.216, beat);
    spot.gain = 2.712 + f * 4.317;
    toy.position.y = [0.441, 2.21, 0, 1.29][id] + 0.512 * f + 0.316 * a.focus + (id === 2 ? 0 : 0.113 * sin(a.t * 2));
    const light = fade(12, 5, dist(a.p, { x, z }));
    for (let j = 0; j < 39; j++) {
      const h = (j / 39 + a.t * 0.171) % 1;
      const r = 1.624 + 0.273 * sin(7 * j + 4 * h) + 0.372 * f;
      const u = j * 1.53 + a.t * (1.12 + 0.091 * i);
      const w = (0.473 + light + 0.613 * f) * sin(h * PI);
      thread.put(x + r * sin(u), 0.01 + h * 5.24, z + r * cos(u), w);
    }
    thread.flush();
  });
}
