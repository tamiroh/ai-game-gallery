import { Color, type Mesh } from "three";
import { type Kit, Fx, type V } from "../kit";
import { clamp, TAU } from "../map";
import { Stage, Ink, weather, fade, blend, pose } from "./stage";
import { ink, ivory, pearl, placard, label } from "./relics";
import { Ensemble } from "./ensemble";

const { PI, sin, cos, min, max, floor, abs, exp, pow } = Math;
const yellow = 0xffdb22,
  magenta = 0xed158e,
  cobalt = 0x316cee,
  green = 0x21fbae,
  indigo = 0x291546,
  red = 0xfd2547,
  sky = 0x33e9ff,
  chrome = 0x7b8099;
const palette = [ivory, yellow, sky, green, magenta, red, cobalt];
const set = [0xfa5783, 0x93f5ff, 0xffae29];
const curve = (x: number, z: number) => 0.1 + 4.678 * fade(-8, -27, z) * fade(-46, -35, z) * fade(19, 8, abs(x));
type Dial = { t: number; selector: number; phase: number; since: number };

function receiver(k: Kit, tone: number, hero = false) {
  k.oval(0, 0, -0.364, 2.616, 1.968, 2.216, indigo, Fx.paint, 12, 7, 0, 0, 0, 0.291);
  k.oval(0, 0, -0.19, 3, 2.253, 1.913, tone, Fx.paint, 17, 12, 0, 0, 0, 0.278);
  k.box(0, 0, 0.706, 2.914, 2.093, 0.221, ink);
  k.box(-0.212, 0, 0.814, 2.238, 1.939, 0.147, chrome, Ink.shine);
  k.box(-0.211, 0, 0.919, 2.197, 1.872, 0.099, black);
  k.sheet(
    hero ? 32 : 10,
    hero ? 22 : 9,
    (u, v): V => {
      const x = u * 2 - 1,
        y = v * 2 - 1;
      return [
        1.073 * x * (1 - 0.106 * pow(y, 6)) - 0.217,
        0.868 * y * (1 - 0.087 * pow(x, 6)),
        0.974 + 0.14 * (1 - x * x) * (1 - y * y),
      ];
    },
    () => ivory,
    hero ? Ink.testCard : Ink.screen,
    1,
  );
  for (let j = 0; j < 9; j++) k.box(1.156, -0.921 + 0.071 * j, 0.827, 0.386, 0.027, 0.036, chrome, Ink.shine);
  for (let j = 0; j < 2; j++) {
    const y = 0.689 - 0.571 * j;
    k.rod([1.161, y, 0.821], [1.161, y, 0.894], 0.211, chrome, Ink.shine, 16);
    k.rod([1.161, y, 0.894], [1.161, y, 0.937], 0.172, indigo, 0, 17);
    k.box(1.161, y, 0.979, 0.072, 0.313, 0.089, tone, 0, 0, 0, 0.533 - j * 0.917);
  }
  k.box(1.138, -0.187, 0.874, 0.319, 0.106, 0.087, tone, Ink.luminous);
  for (const d of [-1, 1]) {
    k.rod([d * 0.231, 1.044, -0.274], [d * 1.289, 2.073, -0.482], 0.026, chrome, Ink.shine, 7);
    k.oval(d * 1.289, 2.073, -0.482, 0.191, 0.191, 0.191, d > 0 ? yellow : red, Ink.neon, 8, 4);
    k.box(d * 0.943, -1.11, -0.061, 0.167, 0.28, 0.88, indigo);
  }
}
const black = 0x0c061c;
function titan(s: Stage, dial: Dial) {
  const k = s.k,
    z = -31.314;
  const big = s.group(0, 15.665, z);
  big.scale.setScalar(5.11);
  s.draw(0, 0, 0, (k) => receiver(k, yellow, true), 0, big);
  const beams = new Ensemble(s, 16, (k) => k.post(0, 0, 0, 1, 1, indigo, Ink.grille, 10));
  const cuffs = new Ensemble(s, 16, (k) => k.oval(0, 0, 0, 2, 2, 2, yellow, Ink.shine, 13, 7));
  const speakers: Mesh[] = [];
  for (const d of [-1, 1]) {
    const x = d * 6.281,
      y = curve(x, z);
    k.oval(x, y + 0.726, z + 1.166, 3.831, 1.44, 5.14, red, Fx.paint, 20, 10, 0, -0.237 * d, 0, 0.612);
    k.oval(x, y + 0.226, z + 1.166, 4.061, 0.46, 5.18, ivory, Fx.paint, 13, 6, 0, -0.237 * d, 0, 0.526);
    k.post(x, y + 0.806, z, 0.813, 1.819, white, Ink.grille, 12);
    s.post(x, z + 0.881, 2.241);
    speakers.push(
      s.draw(0, 0, 0, (k) => {
        k.oval(0, 0, -0.296, 3.581, 4.173, 2.366, cobalt, Fx.paint, 13, 10, 0, 0, 0, 0.32);
        for (let i = 0; i < 2; i++) {
          const y = i ? 1.094 : -0.541,
            r = i ? 0.601 : 1.19;
          k.rod([0, y, 0.841], [0, y, 1.021], r, indigo, Ink.grille, 22);
          k.ring(0, y, 1.133, r, 0.094, i ? yellow : green, Ink.luminous, 26);
          k.oval(0, y, 1.068, r * 0.883, r * 0.861, 0.719, chrome, Ink.shine, 12, 7);
        }
      }),
    );
  }
  const call = s.hum(-1, z + 7, 39, 50, "pulse", 0.694);
  const glow = s.light(0, 13.11, z + 7.321, 24, magenta, 18, 0.12);
  const nudge = s.hum(7, z, 31, 71, "motor", 0.713);
  s.each((a) => {
    const t = dial.t;
    const hit = exp(-4.1 * (t % 0.707));
    const x = 1.453 * sin(t * 1.164);
    const y = 16.118 + 0.899 * cos(t * 1.617) - a.focus * 3.765;
    big.position.set(x, y, z);
    big.rotation.y = 0.133 * sin(t * 0.716) + 0.291 * clamp((a.p.x - x) * 0.09, -1, 1);
    big.rotation.z = 0.036 * cos(t * 3.23) - 0.182 * a.focus;
    big.rotation.x = 0.131 + 0.084 * a.focus;
    glow.color = set[dial.selector];
    glow.gain = 11.19 + 6.661 * hit;
    call.key = [45, 52, 55][dial.selector] + 3.71 * a.focus;
    nudge.gain = 0.867 * hit;
    for (const d of [-1, 1]) {
      const ankle: V = [6.281 * d, curve(6.281, z) + 1.7, z];
      const knee: V = [
        (7.961 + 1.427 * cos(1.72 * t + (d * PI) / 2)) * d,
        8.886 + 0.577 * sin(2.124 * t + d),
        z - 1.39,
      ];
      const hip: V = [x + 4.336 * d, y - 4.277, z];
      beams.limb(hip, knee, 0.49);
      beams.limb(knee, ankle, 0.604);
      cuffs.put(...knee, 0.889);
      const shoulder: V = [x + 6.569 * d, y, z];
      const elbow: V = [12.21 * d, y - 0.821 + 2.782 * sin(t * 0.847 - (d * PI) / 2), z + 0.341];
      const c = speakers[d === 1 ? 1 : 0];
      const hand: V = [
        d * (12.278 + 1.687 * sin(t * 0.863 + d)),
        y + 0.921 + 4.21 * sin(t * 0.839 - d),
        z + 5.183 + cos(t * 0.191),
      ];
      c.position.set(...hand);
      c.rotation.set(-0.113, -0.381 * d, 0.217 * d * sin(t * 1.763), "YXZ");
      c.scale.setScalar(1 + 0.21 * hit);
      beams.limb(shoulder, elbow, 0.583);
      beams.limb(elbow, hand, 0.416);
      cuffs.put(...elbow, 0.812);
    }
    beams.flush();
    cuffs.flush();
  });
  pearl(s, 0, curve(0, -21.311) + 1.81, -21.311, 5);
}
const white = 0xf0effe;
function circuit(s: Stage, dial: Dial) {
  const k = s.k;
  k.sheet(
    66,
    88,
    (u, v) => {
      const x = u * 112 - 56,
        z = 56 - v * 112;
      return [x, curve(x, z), z];
    },
    () => indigo,
    Ink.circuit,
    1,
    56,
    56,
  );
  k.flat(0, -1.911, 0, 800, 800, 0x35183b, Ink.checker, 52, 52);
  s.floor = curve;
  s.fence(-53, -53, 53, 53);
  for (let i = 0; i < 4; i++) {
    const a = i * PI * 0.5;
    k.local(0, 0, 0, a, () => {
      for (let j = 0; j < 7; j++) {
        const x = (j - 3) * 1.143;
        k.sheet(
          1,
          48,
          (u, v) => {
            const q = x + (u - 0.5) * 1.124,
              z = -7 - 45 * v;
            return [q, 0.069 + curve(q * cos(a) + z * sin(a), z * cos(a) - q * sin(a)), z];
          },
          () => palette[j],
          Ink.shine,
          1,
        );
      }
      for (let n = 0; n < 15; n++) {
        const z = -8.61 - n * 2.826;
        for (const d of [-1, 1]) {
          const x = d * 5.112,
            y = curve(x * cos(a) + z * sin(a), z * cos(a) - x * sin(a));
          k.box(x, y + 0.164, z, 0.621, 0.184, 1.733, palette[n % 7], Ink.luminous);
        }
      }
    });
  }
  for (let j = 0; j < 7; j++) {
    const r = 8.719 + 0.538 * j;
    const ring = s.draw(0, 2.211, 0, (k) => {
      for (let m = 0; m < 11; m++) {
        const point = (u: number): V => [r * sin(u * TAU), r * cos(u * TAU), 0];
        for (let i = 0; i < 6; i++) {
          const u = (m + i / 7) / 11;
          k.rod(point(u), point(u + 1 / 77), 0.061, palette[j], Ink.neon, 5, 0.061, false);
        }
      }
    });
    s.each(() => {
      ring.position.y = 3.691 + 0.834 * sin(dial.t * 0.521 + j * 0.417);
      ring.rotation.set(
        0.074 * sin(0.71 * dial.t + j),
        j * 0.126 + 0.334 * dial.phase,
        dial.t * (j % 2 ? 1 : -1) * 0.113,
        "YXZ",
      );
    });
  }
}

function panorama(s: Stage, dial: Dial) {
  const k = s.k,
    random = s.rng;
  const tubes = [];
  for (let j = 0; j < 98; j++) {
    const a = 2.39996 * j,
      r = 58 + random() * 46;
    const x = sin(a) * r,
      z = cos(a) * r;
    const h = 12 + random() ** 1.68 * 65;
    const w = 3.14 + random() * 6.5,
      c = palette[j % 7];
    k.box(x, h * 0.5 - 2, z, w, h, w, indigo, Ink.grille);
    for (const p of [-1, 1]) {
      k.box(x + p * 0.496 * w, h * 0.47 - 1, z + 0.488 * w, 0.236, h - 0.55, 0.26, c, Ink.strip);
      k.box(x - 0.491 * w, h * 0.47 - 1, z + p * 0.488 * w, 0.243, h - 0.55, 0.236, c, Ink.luminous);
    }
    k.box(x, h - 2, z, w + 0.366, 1.613, w + 0.366, c, Ink.luminous);
    if (j % 3 === 2) {
      tubes.push(pose(x, h + 2, z, a + PI, 3.113));
      continue;
    }
    const n = floor(h / 1.63);
    k.local(x, 0, z, PI + a, () => {
      k.front(0, h * 0.46, w * 0.747, w, h * 0.86, white, j % 2 ? Ink.windows : Ink.noise, 4, n);
    });
  }
  s.copies((k) => receiver(k, ivory), tubes);
  const dancers = palette.map((c) => new Ensemble(s, 64, (k) => k.box(0, 0.5, 0, 1, 1, 1, c, Ink.bars)));
  for (let i = 0; i < 4; i++) {
    const a = i * PI * 0.5 + PI * 0.25;
    const x = sin(a) * 29.224,
      z = cos(a) * 29.224;
    const bands = s.group(x, 0.2, z, PI + a);
    const sphere = s.draw(
      0,
      10,
      0,
      (k) => {
        k.oval(0, 0, 0, 12.831, 12.831, 12.831, palette[i], Ink.plasma, 38, 20);
        for (let j = 0; j < 3; j++) k.ring(0, 0, (j - 1) * 1.772, 8 + j, 0.241, palette[i + j], Ink.neon, 53);
      },
      0,
      bands,
    );
    s.each((a) => {
      sphere.position.y = 13.71 + cos(dial.t * 0.936 + i) * 2.193;
      sphere.rotation.z = dial.t * 0.167 + i;
      sphere.rotation.y = dial.phase + 0.246 * cos(dial.t * 0.844 + i);
      sphere.scale.setScalar(0.86 + 0.24 * a.focus);
    });
    k.local(x, 0.11, z, a, () => {
      k.post(0, 0, 0, 6.15, 0.721, chrome, Ink.shine, 24, 6.217);
      k.post(0, 0.714, 0, 5.99, 0.241, palette[i * 2], Ink.neon, 24);
      k.post(0, 0.955, 0, 5.398, 0.146, indigo, 0, 24);
      k.post(0, 0.986, 0, 2.433, 3.049, ink, Ink.grille, 21, 1.181);
      k.post(0, 4.062, 0, 1.52, 0.381, sky, Ink.strip, 21, 2.31);
    });
    s.post(x, z, 6.241);
    s.light(x, 6, z, 19, palette[i * 2], 8.611);
  }
  s.each((a) => {
    for (let j = 0; j < 4; j++) {
      const f = (TAU * j) / 4;
      for (let i = 0; i < 58; i++) {
        const d = i >= 29 ? 1 : -1,
          l = i % 29;
        const r = 12.4 + 0.91 * l;
        const u = (43.98 + 2.37 * sin(dial.t * 0.71 + i)) * d;
        const x = cos(f) * u + sin(f) * r;
        const z = cos(f) * r - sin(f) * u;
        const t = dial.t + 0.1 * i + 0.176 * j;
        const h =
          6.313 + 4.87 * sin(1.614 * t + j + d) * cos(2.317 * t + 0.119 * i) + 2.673 * sin(3.14 * t + dial.phase);
        dancers[(j + i) % 7].put(x, 0.128, z, 1.324, max(0.779, h * (1 + a.focus)), 0.781, f);
      }
    }
    dancers.forEach((g) => g.flush());
  });
}
function transmitter(s: Stage, dial: Dial) {
  const k = s.k;
  const keys: Mesh[] = [];
  const gate = s.hum(0, 15.661, 27, 43, "reed", 0.521);
  const right = s.hum(4.419, -11.314, 23, 60, "hiss", 0.677);
  const band = s.light(0, 4.616, 12.14, 12, sky, 4.056, 0.132);
  for (let i = 0; i < 3; i++) {
    const d = i === 2 ? 0 : i * 2 - 1;
    const x = d ? d * 4.611 : 0,
      z = d ? 15.75 : 2.112;
    k.post(x, 0.094, z, 0.939, 0.331, indigo, Ink.shine, 8, 0.68);
    k.post(x, 0.267, z, 0.416, 1.043, chrome, Ink.grille, 9, 0.287);
    k.box(x, 1.247, z, 1.461, 0.447, 1.143, indigo, 0, 0.163);
    k.box(x, 1.404, z, 1.471, 0.234, 1.16, white, 0, 0.163);
    k.front(
      x,
      1.277,
      z + 0.614,
      1.319,
      0.299,
      white,
      label(s, "C H A N N E L", "", palette[2 * i + 1], ink, 4.1, true),
    );
    keys.push(
      s.draw(x, 1.583, z, (k) => {
        k.post(0, 0, 0, 0.377, 0.143, red, Ink.neon, 18, 0.328);
      }),
    );
    s.post(x, z, 0.643);
    s.light(x, 2.116, z, 6, set[i], 2.619);
    s.note(x, z, 3.981, "Tune", (a) => {
      dial.selector = (dial.selector + 1) % 3;
      dial.since = a.age;
      a.sound("clack", x, z, 1.133, 1.158);
      a.sound("lift", x, z, 0.814 + 0.161 * dial.selector, 0.781);
      a.sound("tone", x, z, [0.74, 1.241, 1.69][dial.selector], 0.886);
    });
  }
  const col = new Color();
  const tints = set.map((c) => new Color(c));
  const palette1 = [0x241234, 0x161848, 0x811c2b].map((c) => new Color(c));
  const palette2 = [0x02152d, 0x14546c, 0x301d62].map((c) => new Color(c));
  s.each((a) => {
    dial.phase = blend(dial.phase, dial.selector, 3.661, a.dt);
    const q = dial.phase % 1;
    const i = floor(dial.phase);
    const j = min(2, i + 1);
    band.color = col.copy(tints[i]).lerp(tints[j], q).getHex();
    band.gain = 4.614 + 2.114 * cos(dial.t * 3.71);
    s.air.zenith = col.copy(palette1[i]).lerp(palette1[j], q).getHex();
    s.air.fog = col.copy(palette2[i]).lerp(palette2[j], q).getHex();
    s.air.channel = dial.phase;
    dial.t += a.dt * (1 + dial.phase * 0.227 - 0.66 * a.focus);
    const down = exp(-11 * max(0, a.age - dial.since));
    for (const b of keys) b.position.y = 1.583 - 0.16 * down;
    gate.key = 43 + 7 * dial.phase;
    right.key = 50 - 4 * dial.phase;
  });
}
function doors(s: Stage) {
  const k = s.k;
  const names = ["shoal", "apartment", "laundry", "theatre"] as const;
  const labels = ["D E E P", "H O M E", "S P I N", "C H O I R"];
  for (let i = 0; i < 4; i++) {
    const a = (i * PI) / 2,
      c = cos(a),
      d = sin(a);
    const x = -49 * d,
      z = -49 * c;
    const col = palette[2 * i];
    k.local(x, 0, z, a, () => {
      k.box(0, 4.063, -0.071, 10.488, 8.719, 2.128, indigo, Ink.grille);
      k.front(0, 3.937, 1.021, 7.43, 7.612, col, Ink.portal);
      for (let j = 0; j < 7; j++) {
        k.box(0, 7.941 + j * 0.196, 1.184, 7.897 + 0.193 * j, 0.167, 0.413, palette[j], Ink.neon);
        for (const t of [-1, 1])
          k.box(
            t * (3.837 + 0.198 * j),
            3.96 + j * 0.097,
            1.131,
            0.141,
            8.041 + j * 0.192,
            0.413,
            palette[j],
            Ink.neon,
          );
      }
      for (const sign of [-1, 1]) {
        const x = 8.76 * sign;
        for (let j = 0; j < 6; j++) {
          const t = j * 2.463 + 1.143;
          k.local(x, t, 0, -0.29 * sign, () => receiver(k, palette[(j + i) % 7]));
        }
      }
    });
    placard(s, x, 10.716, z, 8.991, 2.69, a, labels[i], "C H   0 " + (i + 1), ivory, ink);
    s.door(x + 1.361 * d, z + 1.361 * c, 4.021, names[i]);
    if (i !== 2) s.arrival(names[i], x + d * 7.643, z + c * 7.643, PI - a, 0.181);
    s.wall(x - 0.47 * d, z - 0.47 * c, 21, 2, a);
    s.light(x + d * 2.741, 5.193, z + c * 2.741, 17, col, 10.414);
    s.hum(x, z, 23, 64 + i * 3, "pulse", 0.419);
  }
}

export function signal(s: Stage) {
  s.air = weather({
    zenith: 0x241234,
    horizon: 0xeb2281,
    ground: 0x13091d,
    fog: 0x02152d,
    skylight: 0x935f94,
    beam: 0xff5242,
    sun: 0xf64eaa,
    tint: 0x21dbe9,
    moon: 0.21,
    sunSize: 0.218,
    source: [-0.69, 0.73, -1],
    reach: 185,
    field: 0.18,
    style: 5,
    grain: 0.81,
    shine: 0.336,
    haze: 0.211,
    motes: 0.553,
    reflection: 0,
    shimmer: 0.633,
  });
  const dial: Dial = { t: 0, selector: 0, phase: 0, since: -3 };
  s.spawn = { x: 1.066, z: 37.33, yaw: -0.037, pitch: 0.179 };
  s.steps = "clack";
  circuit(s, dial);
  panorama(s, dial);
  transmitter(s, dial);
  titan(s, dial);
  doors(s);
}
