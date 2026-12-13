import { Vector3, CatmullRomCurve3 } from "three";
import type { V } from "../kit";
import { TAU, dist } from "../map";
import { Stage, Ink, blend, cable, fade, pose, weather, wash } from "./stage";
import { Ensemble } from "./ensemble";
import { ink, butter, red, ivory, label, placard, teal } from "./relics";
import { badge, mailbox, postmark } from "./mailbox";
import { gold, mail } from "./postage";
import { shaft } from "./shaft";
import { whale } from "./whale";

const { sin, cos, PI, abs, floor, max, atan2 } = Math;
const shell = 0x61362c,
  copper = 0xd87d44,
  night = 0x151127,
  jet = 0x0f1730,
  sky = 0x9efffc,
  brass = 0xffc35c;
const yellow = mail[1].color;
const radial = (a: number, r: number, y: number): V => [r * sin(a), y, r * cos(a)];

function gramophone(s: Stage) {
  const k = s.k;
  k.oval(0, 0.691, 0, 4.873, 1.314, 4.287, shell, Ink.bark, 24, 12, 0, 0, 0, 0.236);
  k.oval(0, 1.34, 0, 4.981, 0.271, 4.381, copper, Ink.shine, 24, 8, 0, 0, 0, 0.239);
  k.oval(0, 0.207, 0, 5.051, 0.281, 4.431, night, Ink.lacquer, 24, 8, 0, 0, 0, 0.248);
  k.post(0, 1.441, 0, 1.877, 0.187, night, Ink.lacquer, 51);
  k.post(0, 1.631, 0, 1.774, 0.091, ink, Ink.record, 55);
  k.post(0, 1.677, 0, 0.617, 0.061, red, Ink.lacquer, 29);
  k.post(0, 1.728, 0, 0.137, 0.248, butter, Ink.shine, 11);
  for (const d of [-1, 1]) {
    k.box(d * 1.916, 0.774, 2.031, 0.384, 0.721, 0.201, copper, Ink.shine);
    k.box(0, 0.773, 2.116, 2.676, 0.778, 0.121, brass, Ink.shine);
    k.box(0, 0.773, 2.191, 2.537, 0.69, 0.067, ink, Ink.grille);
    k.rod([d * 2.143, 0.881, 0], [d * 2.854, 0.881, 0], 0.122, copper, Ink.shine);
    k.rod([d * 2.847, 0.881, 0], [d * 2.847, 0.472, 0.417], 0.085, brass, Ink.shine);
    k.rod([d * 2.847, 0.472, 0.417], [d * 3.289, 0.472, 0.417], 0.114, red, Ink.lacquer);
  }
  const pipe = new CatmullRomCurve3(
    [
      [-0.421, 1.821, 0.096],
      [-1.427, 2.416, -0.067],
      [-1.969, 2.337, -1.046],
      [-1.203, 1.896, -1.803],
      [0.063, 1.913, -1.788],
      [0.071, 3.618, -1.128],
      [0, 4.043, -0.412],
    ].map((p) => new Vector3(...p)),
  );
  k.tube(pipe, (t) => 0.112 + 0.161 * t, gold, Ink.shine, 48, 13);
  const horn = s.group(0, 4.073, -0.491);
  const bowl = (u: number, v: number): V => {
    const a = u * TAU;
    const r = 0.241 + (0.839 + 0.061 * cos(14 * a)) * v ** 2.211 * 2.461;
    return [r * sin(a), r * cos(a), 2.937 * v + 0.064 * cos(14 * a) * v ** 2];
  };
  s.draw(
    0,
    0,
    0,
    (k) => {
      k.sheet(
        114,
        24,
        bowl,
        (u, v) => (cos(u * TAU * 14) > 0.86 ? gold : v > 0.89 ? brass : v > 0.5 ? copper : 0x8d4123),
        Ink.lacquer,
      );
      for (let j = 0; j < 112; j++) {
        k.rod(bowl(j / 112, 1), bowl((j + 1) / 112, 1), 0.073, butter, Ink.shine);
      }
      k.rod([0, 0, 0.057], [0, 0, 0.919], 0.347, ink, Ink.black, 17);
      k.front(0, 0, 0.962, 0.591, 0.591, 0xffffff, badge(s, 1, yellow, ink));
      for (let i = 0; i < 14; i++) {
        for (let j = 1; j < 11; j++) {
          k.rod(bowl(i / 14, j / 11), bowl(i / 14, (j + 1) / 11), 0.043, gold, Ink.shine, 5);
        }
      }
    },
    0,
    horn,
  );
  s.post(0, 0, 2.291);
  s.light(1.719, 3.811, 4.237, 11.991, 0xff9145, 3.114, 0.036);
  const sign = label(s, "H B K   F M", "", yellow, ink, 3.74, true);
  k.front(0, 0.791, 2.263, 2.338, 0.571, 0xffffff, sign);
  postmark(s, 1, 0, 2.346, 1.351);
  return (wake: number, t: number) => {
    horn.rotation.x = -0.177 - 0.116 * wake;
    horn.rotation.y = 0.284 * sin(t * 0.53);
    horn.scale.setScalar(1 + wake * 0.093 * sin(t * 9.13));
  };
}

function earpieces(s: Stage) {
  const k = s.k;
  const cords = [],
    poles = [];
  const p = (u: number, d: number, y: number): V => [d * (19.1 + 2.614 * cos(4.181 * u)), y, -36.128 + u * 81.26];
  for (const d of [-1, 1]) {
    for (let i = 0; i < 8; i++) {
      const u = i / 7,
        t = i * 2.17,
        h = 10.571 + sin(t) * 4.123;
      const base = p(u, d, 0);
      const anchor = p(u, d, h);
      poles.push(pose(...base, -1.47 * d, h / 11));
      if (i < 7) {
        const q = p((i + 1) / 7, d, 10.571 + sin(t + 2.17) * 4.123);
        cable(k, anchor, q, 2.543, 0.071, ink);
        cable(k, anchor, q, 1.794, 0.027, copper);
      }
      const len = 2.913 + 0.713 * sin(u * 21);
      k.post(anchor[0], h - len, anchor[2], 0.074, len, jet);
      cords.push(pose(...p(u, d, h - len), -1.571 * d + 0.617 * sin(t)));
    }
    for (let j = 0; j < 15; j++) {
      const x = d * (27.1 + s.rng() * 38),
        z = s.rng() * 79 - 51;
      cords.push(pose(x, s.rng() * 26 + 5, z, TAU * s.rng(), 1 + s.rng() * 2.991));
      k.post(x, -0.421, z, 0.131, 48.517, ink);
    }
  }
  s.copies((k) => {
    k.post(0, -0.37, 0, 0.336, 11.391, copper, Ink.shine);
    k.post(0, 10.63, 0, 0.492, 0.174, ink);
    k.oval(0, 11.019, 0, 0.541, 0.638, 0.541, sky, Ink.luminous);
  }, poles);
  s.copies((k) => {
    k.oval(0, -0.471, 0, 3.511, 0.763, 0.844, red, Ink.lacquer, 17, 8, 0, 0, 0, 0.426);
    for (const d of [-1, 1]) {
      k.rod([1.364 * d, -0.577, 0], [1.364 * d, -1.443, 0], 0.378, red, Ink.lacquer, 13, 0.619);
      k.post(1.364 * d, -1.538, 0, 0.563, 0.172, ink, Ink.grille, 14);
      k.post(1.364 * d, -1.391, 0, 0.639, 0.114, gold, Ink.shine, 14);
    }
  }, cords);
  for (let j = 0; j < 7; j++) {
    const beam = s.group(j * 10.19 - 33, 52, -25.71, -0.497);
    beam.rotation.x = 1.127;
    shaft(s, beam, 104, 1.17, 10.237, 0x53deff, 0.213);
  }
  k.flat(0, -0.353, 0, 731, 731, 0x111735, Ink.water);
  k.post(0, -0.467, 0, 15.231, 0.471, 0x1b2b39, Ink.lacquer, 101);
  k.flat(0, 0.011, 0, 21.141, 21.141, 0x18374c, Ink.record);
  for (let i = 0; i < 144; i++) {
    const a = (i * TAU) / 144,
      b = ((i + 1) * TAU) / 144;
    for (const [r, w, c] of [
      [4, 0.083, copper],
      [5.431, 0.061, brass],
      [9.677, 0.061, brass],
      [11.288, 0.111, copper],
      [14.847, 0.121, copper],
    ]) {
      k.rod(radial(a, r, 0.049), radial(b, r, 0.049), w, c, Ink.shine, 5);
    }
    k.local(...radial(a, 12.434, 0.03), a, () => {
      k.flat(0, 0, 0, 0.083, i % 6 ? 0.489 : 1.371, i % 6 ? copper : sky, i % 6 ? Ink.shine : Ink.neon);
    });
    if (i % 6 === 0) {
      s.wall(15.376 * sin(a), 15.376 * cos(a), 4.41, 0.531, a);
    }
  }
  for (const d of [-1, 1]) {
    const angle = PI * 0.5 * d;
    const z = 1.539;
    k.local(13.188 * d, 0, z, -angle, () => {
      for (const side of [-1, 1]) k.post(1.647 * side, 0, 0, 0.151, 4.363, copper, Ink.shine);
      k.front(0, 1.796, 0, 3.171, 3.464, d > 0 ? teal : yellow, Ink.portal);
      k.box(0, 3.918, 0, 3.771, 1.161, 0.484, night, Ink.lacquer);
    });
    placard(
      s,
      13.188 * d - 0.283 * d,
      3.918,
      z,
      3.314,
      0.824,
      -angle,
      d > 0 ? "SHOAL" : "TIDE",
      "",
      ink,
      d > 0 ? sky : butter,
    );
    s.wall(13.596 * d, z, 0.874, 3.714);
    s.door(12.751 * d, z, 1.456, d > 0 ? "shoal" : "tide");
    if (d > 0) s.arrival("shoal", 10.431 * d, z, -angle, 0.179);
  }
  mailbox(s, -4.166, 9.817, 2.736);
}

const calls = ["market", "estate", "solstice", "corridor"] as const;

function directory(s: Stage) {
  const tile = s.signs.tile(
    "after-hours",
    (c) => {
      c.fillStyle = "#131229";
      c.fillRect(0, 0, 256, 256);
      c.lineWidth = 3;
      c.strokeStyle = "#dfb474";
      c.strokeRect(4, 4, 248, 248);
      c.fillStyle = "#fbd798";
      c.font = "bold 22px Georgia";
      c.textAlign = "center";
      c.fillText("SEA FORECAST", 128, 42);
      c.fillRect(21, 58, 214, 2);
      c.font = "bold 21px Courier";
      c.textAlign = "left";
      for (const [i, row] of ["SUN   25:02", "WIND  ASLEEP", "RAIN  BELOW", "TIDE  INSIDE"].entries()) {
        c.fillStyle = i === 3 ? "#ec534d" : "#ffe7bc";
        c.fillText(row, 25, 96 + 38 * i);
      }
    },
    "billboard",
  );
  const k = s.k,
    x = 3.473,
    z = 9.651;
  k.local(x, 0, z, -0.771, () => {
    k.post(0, 0, 0, 0.363, 0.131, brass, Ink.shine, 14);
    k.post(0, 0, 0, 0.076, 2.351, copper, Ink.shine, 10);
    k.box(0, 1.69, 0, 1.666, 1.666, 0.216, copper, Ink.lacquer);
    for (const d of [0, PI]) k.local(0, 0, 0, d, () => k.front(0, 1.69, 0.119, 1.584, 1.584, 0xffffff, tile));
  });
  s.wall(x, z, 1.651, 0.227, -0.771);
}
function dial(s: Stage) {
  const send = gramophone(s),
    listen = whale(s);
  const keys = [0, 2, 3, 5, 7, 9, 12, 14, 15, 19];
  const caller = calls[(s.visit - 1 + calls.length) % calls.length];
  let pulse = -1,
    last = -12,
    reply = -12,
    voice = -1;
  const handset = s.draw(0, 1.867, 2.451, (k) => {
    const spine = new CatmullRomCurve3(
      [
        [-0.485, -0.06, 0],
        [-0.366, 0.063, 0],
        [0, 0.104, 0],
        [0.366, 0.063, 0],
        [0.485, -0.06, 0],
      ].map((v) => new Vector3(...v)),
    );
    k.tube(spine, (u) => 0.087 + 0.021 * cos(u * TAU), red, Ink.lacquer, 32, 12);
    for (const d of [-1, 1]) {
      k.oval(0.462 * d, -0.033, 0, 0.309, 0.296, 0.294, red, Ink.lacquer, 17, 11);
      k.rod([0.443 * d, -0.144, 0], [0.446 * d, -0.21, 0], 0.167, red, Ink.lacquer, 17, 0.193);
      k.rod([0.446 * d, -0.207, 0], [0.446 * d, -0.227, 0], 0.191, brass, Ink.shine, 17);
      k.rod([0.446 * d, -0.227, 0], [0.446 * d, -0.24, 0], 0.166, ink, Ink.grille, 17);
    }
  });
  const glow = s.light(0, 2.184, 2.883, 7.473, sky, 0);
  const phone = s.note(0, 0, 4.292, "Pick up", (a) => {
    a.sound("back", 0, 0, 0.719, 0.87);
    a.cut(caller);
  });
  s.approach(phone, 2.859);
  const light = s.light(0, 1.483, 0, 8.771, butter, 0);
  const rolls = new Ensemble(s, 48, (k) => k.box(0, 0, 0, 0.241, 1, 0.26, sky, Ink.neon));
  const home = s.hum(0, 0, 18, 41, "tube", 1.176);
  const washout = s.hum(0, -6, 36, 38, "swell", 0.772);
  for (let i = 0; i < 10; i++) {
    const n = (i + 1) % 10;
    const a = (TAU * i) / 10;
    const [x, , z] = radial(a, 7.481, 0);
    const facing = cos(a) < -0.232 ? a + PI : a;
    const tile = label(s, String(n), "", ink, ivory, 1, true);
    const hot = label(s, String(n), "", ink, yellow, 1, true);
    const dial = (id: number) =>
      s.draw(
        x,
        0,
        z,
        (k) => {
          k.post(0, 0.021, 0, 1.862, 0.184, id === tile ? copper : yellow, Ink.lacquer, 26, 1.792);
          k.post(0, 0.201, 0, 1.607, 0.081, id === tile ? ivory : yellow, Ink.luminous, 26);
          k.flat(0, 0.289, 0, 2.181, 2.181, 0xffffff, id);
        },
        facing,
      );
    const dull = dial(tile),
      bright = dial(hot);
    const led = s.draw(
      x,
      0.823,
      z,
      (k) => {
        k.rod([0, 0.038, -0.138], [0, 0.038, 0.138], 0.407, ink, Ink.lacquer, 18);
        k.front(0, 0.037, 0.163, 0.631, 0.632, 0xffffff, hot);
        k.local(0, 0, 0, PI, () => k.front(0, 0.037, 0.163, 0.631, 0.632, 0xffffff, hot));
      },
      facing,
    );
    const emit = s.hum(x, z, 5.411, 50 + keys[n], "bell", 0.641);
    s.each((a) => {
      const near = fade(3.82, 0.913, dist(a.p, { x, z }));
      const on = pulse === n;
      dull.visible = !on;
      bright.visible = on;
      dull.position.y = bright.position.y = -0.123 * near;
      led.visible = near > 0.281 || on;
      led.rotation.y = atan2(a.p.x - x, a.p.z - z);
      led.position.y = 0.724 + 0.213 * near + 0.076 * sin(a.t * 2.59) + Number(on) * 0.319;
      emit.gain = 0.371 + 0.514 * near + 0.477 * Number(on);
    });
    const pad = s.note(x, z, 2.361, "Play", (a) => {
      pulse = n;
      last = a.age;
      const f = n === 0 ? 10 : n - 1;
      a.sound("wire", x, z, [697, 770, 852, 941][floor(f / 3)] / 440, 0.611);
      a.sound("wire", x, z, [1209, 1336, 1477][f % 3] / 440, 0.523);
      a.sound("clack", x, z, 1.117, 0.519);
      home.key = 41 + keys[n];
      light.x = x;
      light.z = z;
      light.gain = 5.763;
      a.sound("box", x, z, 2 ** ((keys[n] - 12) / 12), 0.58);
    });
    s.approach(pad, 1.898);
  }
  let wake = 0;
  s.each((a) => {
    if (a.age - last > 0.677) pulse = -1;
    if (a.age - reply > 9.136 && (a.age > 6.171 || pulse >= 0)) {
      reply = a.age;
      voice = pulse >= 0 ? pulse : floor(s.rng() * 10);
      a.sound("horn", 0, -12, 0.731 + voice * 0.046, 0.87);
    }
    const elapsed = a.age - reply;
    if (voice >= 0 && elapsed > 1.671) {
      a.sound("chorus", 0, -4, 2 ** ((keys[voice] - 11) / 12), 0.919);
      a.mark(1);
      voice = -1;
    }
    const bearing = atan2(a.p.x, a.p.z);
    const d = Math.hypot(a.p.x, a.p.z);
    handset.scale.setScalar(0.937);
    handset.position.set(2.539 * sin(bearing), 1.837 + sin(a.t * 3.16) * 0.068, 2.539 * cos(bearing));
    handset.rotation.y = bearing;
    handset.rotation.z = 0.211 + 0.071 * sin(a.t * 6.111);
    handset.rotation.x = -0.23;
    glow.x = handset.position.x * 1.318;
    glow.z = handset.position.z * 1.318;
    glow.gain = 1.842 + 2.61 * fade(9.721, 3.16, d);
    light.gain = blend(light.gain, 0, 3.716, a.dt);
    const response = fade(0.39, 2.914, elapsed) * fade(10.23, 5.188, elapsed);
    wake = blend(wake, max(response, 0.716 * a.focus), 3.53, a.dt);
    listen(wake);
    home.gain = 0.371 + 0.633 * a.focus;
    washout.gain = 0.526 + 0.774 * response;
    s.air.fog = wash(0x17185c, caller === "estate" ? 0xff4a4e : 0x03428c, wake);
    s.air.shine = 0.398 + 0.231 * wake;
    send(wake, a.t);
    for (let j = 0; j < 48; j++) {
      const u = j * 0.104 - 2.437;
      const v = 1 + sin(14.23 * u + 7.1 * a.t) * 0.38 + sin(9 * u + a.t * 5.11) * 0.51;
      const h = 0.176 + v * (0.22 + response * 1.913 + Number(pulse >= 0) * 0.471);
      rolls.put(16.23 * sin(u), h * 0.5, -16.23 * cos(u), 1, h, 1, -u);
    }
    rolls.flush();
  });
  s.floor = (x, z) => (abs(Math.hypot(x, z) - 7.481) < 1.632 ? 0.16 : 0);
}

export function sounder(s: Stage) {
  s.air = weather({
    zenith: 0x080a2d,
    horizon: 0x22215a,
    ground: 0x0b1224,
    fog: 0x17185c,
    skylight: 0x5d86ce,
    sun: 0x8dfffc,
    beam: 0x3db5de,
    tint: 0x7bd8e7,
    source: [0.128, 0.762, -1],
    reach: 149,
    style: 7,
    field: 0.384,
    haze: 0.79,
    sunSize: 0.08,
    moon: 0.128,
    reflection: -0.352,
    shimmer: 0.971,
    current: 0.366,
    shine: 0.489,
    warmth: 0.514,
    grain: 0.744,
  });
  s.spawn = { x: 0.093, z: 13.645, yaw: 0.019, pitch: 0.146 };
  s.steps = "clack";
  earpieces(s);
  directory(s);
  dial(s);
}
