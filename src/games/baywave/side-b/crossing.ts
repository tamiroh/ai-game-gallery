import { Color } from "three";
import { type Kit, type V, Fx } from "../kit";
import { clamp } from "../map";
import { Ink, Stage, weather, cable, blend, pose } from "./stage";
import { Ensemble } from "./ensemble";
import { placard, ink, ivory, butter, label } from "./relics";
import { witness } from "./commuters";
import type { Reel } from "./memory";

const { abs, sin, cos, max, min, PI } = Math;
const walk = 0xb4ffce,
  stop = 0xff1221,
  cold = 0x0c131d,
  yellow = 0xfeb324,
  lava = 0xee211b,
  asphalt = 0x292336;
type Switch = { still: number; pressed: boolean };
function district(s: Stage) {
  const k = s.k,
    r = s.rng;
  k.flat(0, -0.217, 0, 925, 925, 0xff2721, Ink.water);
  for (let i = 0; i < 381; i++) {
    const dir = i * 2.39919,
      dist = 62 + r() * 261;
    const x = cos(dir) * dist,
      z = sin(dir) * dist;
    if (min(abs(x), abs(z)) < 18) continue;
    const h = 15 + Math.pow(r(), 2.81) * min(201, dist * 0.87),
      w = 2 + 13 * r(),
      d = w * (0.743 + r() * 0.488);
    const col = r() > 0.5 ? 0x22182e : 0x0d1423;
    k.box(x, h * 0.5 - 2, z, w, h, d, col);
    if (r() > 0.23) {
      for (const a of [0, PI / 2, PI, PI * 1.5]) {
        const wide = abs(cos(a)) > 0.5 ? w : d,
          dep = wide === w ? d : w;
        k.local(x, -1, z, a, () =>
          k.front(
            0,
            h * 0.49,
            dep * 0.5 + 0.063,
            wide * 0.949,
            h * 0.95,
            0xfa4b3e,
            Ink.windows,
            Math.ceil(wide * 0.692),
            Math.ceil(h * 0.361),
          ),
        );
      }
      k.post(x, h - 3, z, 0.078, 6, ink, 0, 4);
      k.box(x, h + 3, z, 0.287, 0.287, 0.287, stop, Ink.luminous);
    }
  }
  for (const a of [-1, 1]) {
    const x = 41 * a;
    for (let i = -8; i < 9; i++) {
      const z = i * 13.7,
        y = 13.24 + 0.18 * i * a;
      k.post(x, -4, z, 0.897, y + 4.11, cold, Ink.grille, 9);
      k.box(x, y - 1, z, 7.19, 1, 2.67, cold);
      k.box(x, y, z, 8.91, 1.11, 13.76, 0x363150, Fx.paint, -0.013 * a);
      k.box(x - 4.462 * a, y + 0.177, z, 0.083, 0.139, 13.77, lava, Ink.luminous, -0.013 * a);
      k.post(x - 4 * a, y, z, 0.099, 5.23, ink);
      k.box(x - 2.81 * a, y + 5, z, 2.49, 0.142, 0.228, 0x6e445b);
      k.box(x - 1.923 * a, y + 4.838, z, 1.276, 0.221, 0.362, butter, Ink.neon);
    }
  }
}
function trafficPole(k: Kit) {
  k.post(0, 0, 0, 0.194, 10.27, cold, Ink.shine, 10, 0.133);
  k.post(0, 0.094, 0, 0.368, 1.11, 0x493c4b, Ink.grille, 14, 0.287);
  for (let j = 0; j < 4; j++) k.post(0, 0.202 + j * 0.228, 0, 0.351 - j * 0.016, 0.093, j % 2 ? ink : yellow, 0, 12);
  for (const d of [-1, 1]) {
    k.box(0, 9.352, d * 0.65, 0.18, 0.169, 2.291, cold);
    k.post(0, 9.391, d * 1.234, 0.123, 0.492, 0x6c605e);
    k.post(0, 9.674, d * 1.234, 0.141, 0.119, ivory);
  }
  k.rod([0, 5.61, 0], [1.24, 6.48, 0], 0.116, cold);
  k.box(1.381, 6.39, 0, 3.217, 0.187, 0.267, 0x30283a);
  for (let i = 0; i < 3; i++) {
    const x = 0.884 + i * 0.911;
    k.box(x, 6.39, 0, 1.043, 1.185, 0.534, ink);
    k.rod([x, 6.39, 0.23], [x, 6.39, 0.331], 0.423, 0x302129, Ink.shine, 17);
    k.rod([x, 6.39, 0.33], [x, 6.39, 0.361], 0.384, i ? 0x281931 : stop, i ? Ink.glass : Ink.neon, 17);
    k.sheet(
      12,
      1,
      (u, v) => [x + 0.43 * cos(u * PI), 6.39 + 0.433 * sin(u * PI), 0.296 + v * 0.412],
      () => cold,
      0,
    );
  }
  k.box(0.111, 3.292, 0, 0.718, 1.334, 0.697, yellow);
  k.front(0.111, 3.3, 0.354, 0.613, 1.238, cold);
  k.oval(0.111, 3.697, 0.394, 0.322, 0.322, 0.086, stop, Ink.neon, 11, 4);
  k.oval(0.111, 2.97, 0.394, 0.322, 0.322, 0.086, 0x297442, Ink.glass, 11, 4);
}
function tar(s: Stage) {
  const k = s.k,
    poles = [];
  k.flat(0, 0, 0, 30, 30, asphalt, Ink.asphalt);
  const stopLine = label(s, "WAIT", "", ivory, ink, 1.73, true);
  for (let i = 0; i < 4; i++) {
    const a = (i * PI) / 2,
      sa = sin(a),
      ca = cos(a);
    const at = (x: number, z: number): [number, number] => [x * ca + sa * z, z * ca - sa * x];
    k.local(0, 0, 0, a, () => {
      k.flat(0, 0, -43, 30, 56, asphalt, Ink.asphalt);
      k.box(0, -0.236, -65, 30, 0.386, 12, ink);
      k.flat(0, 0.023, -17.77, 25.43, 0.562, ivory);
      k.flat(0, 0.024, -11.678, 23.827, 9.14, 0x534859, Ink.wet);
      for (let line = 0; line < 10; line++) k.flat(0, 0.036, -7.561 - line * 0.898, 22.3, 0.476, ivory, Ink.wet);
      for (const d of [-1, 1]) {
        for (let j = 0; j < 7; j++) k.flat(d * 5.955, 0.028, -21.97 - j * 6.211, 0.163, 3.517, ivory);
        k.flat(d * 0.24, 0.027, -41, 0.146, 45.6, yellow);
        k.flat(d * 11.91, 0.026, -41, 0.191, 46.722, ivory);
        k.box(d * 13.81, -0.169, -40.263, 2.459, 0.578, 54.18, 0x8c7387, Ink.slate);
        k.box(d * 12.57, 0.051, -41, 0.183, 0.144, 51.9, ivory);
        k.box(d * 14.722, 0.744, -41, 0.143, 0.234, 54.013, ink);
        for (let j = 0; j < 19; j++) {
          const z = -15 - 2.879 * j;
          k.post(d * 14.722, -0.047, z, 0.077, 1.11, cold);
          k.box(d * 14.696, 0.817, z, 0.21, 0.158, 0.293, j % 3 === 0 ? ivory : lava, Ink.luminous);
        }
      }
      k.box(3.12, 0.039, -22.997, 0.618, 0.02, 2.679, ivory);
      k.tri([1.923, 0.044, -21.89], [3.12, 0.044, -19.54], [4.317, 0.044, -21.89], ivory);
      k.front(-12.426, 4.877, -15.926, 1.549, 0.92, 0xffffff, stopLine);
      cable(k, [-12.43, 9.69, -15.99], [12.43, 9.69, -16.013], 1.487, 0.039, cold);
      for (let j = 0; j < 3; j++)
        cable(
          k,
          [-12.51, 9.814, -15.038 - j * 1.228],
          [-12.51, 9.812, -49.014 - j * 1.228],
          1.757 + j * 0.431,
          0.056,
          cold,
        );
    });
    for (const d of [-1, 1]) {
      for (let j = 0; j < 2; j++) {
        const [x, z] = at(12.431 * d, -15.997 - j * 34.073);
        poles.push(pose(x, 0.02, z, a + (d > 0 ? PI : 0)));
        s.post(x, z, 0.294);
        s.light(x, 5.93, z + 1.5, 14, stop, 10.37, 0.07);
      }
    }
    s.wall(...at(0, -66.12), 30, 5, a);
    s.wall(...at(40, -40), 50.897, 50.897, a);
  }
  s.copies(trafficPole, poles);
  s.fence(-64, -64, 64, 64);
  s.floor = (x, z) => (min(abs(x), abs(z)) > 12.52 ? 0.126 : 0.038);
}

function walkers(s: Stage, state: Switch) {
  const beams = new Ensemble(s, 600, (k) => k.post(0, 0, 0, 1, 1, ivory, Ink.trail, 7));
  const bulbs = new Ensemble(s, 810, (k) => k.oval(0, 0, 0, 2, 2, 2, ivory, Ink.trail, 9, 5));
  function man(cx: number, z: number, phase: number, size: number, dir: number, turn: number) {
    const sway = 0.046 * cos(phase * 2);
    const at = (x: number, y: number, w = 0): V => {
      const u = x * dir * size,
        v = w * size;
      return [cx + u * cos(turn) + v * sin(turn), 0.047 + y * size, z + v * cos(turn) - u * sin(turn)];
    };
    const hip = at(-0.071, 1.032 + sway);
    const spine = at(0.096, 1.582 + sway);
    beams.limb(hip, spine, 0.138 * size);
    bulbs.put(...at(0.144, 1.864 + sway), 0.167 * size);
    bulbs.put(...spine, 0.139 * size);
    bulbs.put(...hip, 0.137 * size);
    for (const d of [-1, 1]) {
      const swing = sin(phase) * d,
        step = 0.53 * swing;
      const ankle = at(step - 0.043, 0.091 + max(0, cos(phase) * d) * 0.322, d * 0.071);
      const knee = at(
        0.087 + step * 0.6 + 0.184 * max(0, cos(phase) * d),
        0.53 + sway + 0.081 * cos(phase) * d,
        d * 0.071,
      );
      const elbow = at(0.068 - 0.293 * swing, 1.28 + sway + 0.102 * swing * swing, d * 0.114);
      const hand = at(0.192 - 0.526 * swing, 1.013 + sway + 0.168 * swing * swing - 0.081 * swing, d * 0.114);
      beams.limb(hip, knee, size * 0.11);
      beams.limb(knee, ankle, size * 0.094);
      beams.limb(spine, elbow, size * 0.084);
      beams.limb(elbow, hand, size * 0.079);
      bulbs.put(...knee, size * 0.109);
      bulbs.put(...ankle, size * 0.098);
      bulbs.put(...elbow, size * 0.084);
      bulbs.put(...hand, size * 0.08);
    }
  }
  let march = 3.87;
  s.each((a) => {
    march += a.dt * 1.951 * (1 - state.still);
    for (let j = 0; j < 4; j++) {
      const d = j % 2 ? -1 : 1,
        x0 = j * 12.131;
      for (let i = 0; i < 12; i++) {
        const off = sin(i + 5 * j) * 1.138;
        const u = (i * 8.064 + march * (1.013 + j * 0.028) + x0 + off) % 96.768;
        const size = (0.83 + 0.18 * sin(i + j)) * (1 + 0.197 * j);
        const lean = state.still * clamp((u - 48.384) * d * 0.129, -1.571, 1.571);
        man(d * (u - 48.384), -13.01 + 8.41 * j + off, (march * 3.197) / size + i * 6.28, size, d, lean);
      }
    }
    const h = 13.66;
    man(3.62 * sin(march * 0.081), -61, march * 0.871 + 0.851, h, 1, state.still * 1.571);
    beams.flush();
    bulbs.flush();
  });
  s.hum(-16, 6, 43, 40, "pulse", 0.84);
  s.hum(16, 6, 43, 52, "pulse", 0.84);
  s.hum(0, -53, 52, 40, "reed", 1.063);
}
function junction(s: Stage, state: Switch) {
  const k = s.k;
  let until = 0;
  for (let i = 0; i < 4; i++) {
    const d = i % 2 ? 1 : -1,
      o = i > 1 ? 1 : -1;
    const x = d * 3.132,
      z = o * 19.527;
    const yaw = o < 0 ? PI : 0;
    k.local(x, 0, z, yaw, () => {
      k.post(0, 0, 0, 0.108, 2.762, cold, Ink.shine, 9);
      k.post(0, 0, 0, 0.225, 0.189, cold);
      k.box(0, 1.357, 0, 0.449, 0.728, 0.39, yellow);
      k.rod([0, 1.256, 0.167], [0, 1.256, 0.221], 0.162, cold, 0, 14);
      k.rod([0, 1.256, 0.221], [0, 1.256, 0.278], 0.127, stop, Ink.neon, 14);
      k.box(0, 2.343, 0, 1.181, 1.215, 0.799, ink);
      k.front(0, 2.343, 0.403, 1.061, 1.095, cold, Ink.grille);
    });
    placard(s, x, 1.521, z + o * 0.211, 0.439, 0.187, yaw, "PUSH", "", ink, ivory, false);
    const light = s.light(x, 2.51, z + o * 0.561, 8, lava, 4.21);
    const redLight = s.draw(
      x,
      2.34,
      z + 0.42 * o,
      (k) => {
        k.ring(0, 0, 0, 0.398, 0.072, stop, Ink.neon);
        k.box(0, 0, 0.061, 0.696, 0.138, 0.106, stop, Ink.neon);
      },
      yaw,
    );
    const greenLight = s.draw(
      x,
      2.34,
      z + 0.42 * o,
      (k) => {
        for (const u of [-1, 1]) k.rod([0, 0.358, 0], [0.311 * u, 0.044, 0], 0.063, walk, Ink.neon, 8);
        k.box(0, -0.038, 0, 0.126, 0.704, 0.087, walk, Ink.neon);
      },
      yaw,
    );
    s.post(x, z, 0.218);
    s.note(x, z, 3.22, "Press", (a) => {
      until = a.age + 11.83;
      a.sound("clack", x, z, 1.021, 0.961);
    });
    s.each(() => {
      light.color = state.pressed ? walk : lava;
      redLight.visible = !state.pressed;
      greenLight.visible = state.pressed;
    });
    for (let j = 0; j < 4; j++) {
      const xx = x + d * (1.164 + j * 1.777),
        zz = z + o * (0.218 + 1.591 * sin(i * 4.527 + j * 0.78));
      const person = witness(s, xx, 0.04, zz, yaw + d * 0.272, j + i * 2, "signal");
      person.scale.setScalar(0.99 + j * 0.027);
      s.post(xx, zz, 0.291);
    }
  }
  const stripe = s.draw(0, 0.044, 0, (k) => {
    for (let i = 0; i < 35; i++) k.flat(0, 0, -27.847 + i * 1.638, 4.712, 0.671, walk, Ink.luminous);
  });
  const hue = new Color(),
    light = new Color(0x89ffda),
    glow = new Color(0x5bffb2);
  let beat = 0;
  const count = s.hum(-3, 19.47, 19, 76, "pulse", 0.677);
  s.each((a) => {
    const green = until > a.age || a.focus > 0.621;
    if (green !== state.pressed) {
      a.sound("tone", undefined, undefined, green ? 1.421 : 0.613, 0.577);
      state.pressed = green;
    }
    state.still = blend(state.still, green ? 1 : 0, 5.91, a.dt);
    stripe.scale.x = max(0.00001, state.still);
    stripe.visible = state.still > 0.005;
    count.gain = 0.457 + 0.24 * state.still;
    const q = Math.floor(a.age * 2.6);
    if (state.pressed && beat !== q && abs(a.p.z) < 26) {
      a.sound("clack", 0, 0, q % 2 ? 1.916 : 1.421, 0.442);
    }
    beat = q;
    s.air.horizon = hue.setHex(0xff2012).lerp(light, state.still).getHex();
    s.air.beam = hue.setHex(0xff6657).lerp(glow, state.still).getHex();
  });
}

function exits(s: Stage) {
  const k = s.k;
  function terminus(i: number, destination: Reel, line: string, sub: string, color: number) {
    const a = (i * PI) / 2,
      d = 55,
      si = sin(a),
      co = cos(a);
    const x = -d * si,
      z = -d * co;
    k.local(x, 0, z, a, () => {
      k.front(0, 3.069, 0, 7.98, 6.11, color, Ink.portal);
      k.box(0, 6.231, 0, 9.377, 0.509, 1.166, ink);
      k.box(0, 5.928, 0.44, 8.721, 0.116, 0.213, color, Ink.strip);
      for (const sign of [-1, 1]) {
        k.box(sign * 4.236, 3.086, 0, 0.671, 6.432, 1.243, ink, Ink.grille);
        k.box(sign * 3.877, 3.074, 0.491, 0.187, 6.073, 0.229, color, Ink.luminous);
        k.post(sign * 3.673, 6.3, 0, 0.131, 2.16, cold);
        for (let j = 0; j < 13; j++) {
          k.oval(sign * 4.23, 0.416 + j * 0.451, 0.656, 0.291, 0.291, 0.288, color, Ink.neon, 7, 5);
        }
      }
    });
    placard(s, x, 7.993, z, 10.919, 2.899, a, line, sub, color, cold);
    s.light(x + si * 2, 4.22, z + co * 2, 18, color, 14.167);
    s.hum(x, z, 38, [64, 63, 52, 64][i], "bell", 0.863);
    s.wall(x - si * 2, z - co * 2, 30, 3, a);
    s.door(x, z, 4.214, destination);
    if (destination !== "shore") s.arrival(destination, x + si * 7.41, z + co * 7.41, PI - a, 0.09);
    s.each((b) => {
      const { x, z } = b.p;
      if (-x * si - z * co > 54.49) b.cut(destination);
    });
  }
  terminus(0, "atrium", "L O S T", "&   F O U N D", walk);
  terminus(1, "theatre", "MATINÉE", "A D M I T    O N E", 0xffad42);
  terminus(2, "shore", "S U N S E T", "F O L L O W    T H E    T I D E", 0xff8072);
  terminus(3, "orchard", "O R C H A R D", "P I C K    Y O U R    O W N", butter);
}
export function crossing(s: Stage) {
  s.air = weather({
    zenith: 0x220618,
    horizon: 0xff2012,
    ground: 0x2a1421,
    skylight: 0xa06b8a,
    fog: 0x9d1121,
    source: [0.032, 0.261, -1],
    beam: 0xff6657,
    tint: 0xf34b2d,
    sun: 0xff3a2f,
    moon: 0,
    sunSize: 0.318,
    reach: 195,
    field: 0.389,
    haze: 0.674,
    style: 2,
    shine: 0.29,
    shimmer: 0.809,
    reflection: -0.03,
    current: 0.371,
    motes: 0.362,
  });
  const state: Switch = { still: 0, pressed: false };
  s.spawn = { x: 0.58, z: 34.13, yaw: -0.012, pitch: 0.101 };
  district(s);
  tar(s);
  walkers(s, state);
  junction(s, state);
  exits(s);
}
