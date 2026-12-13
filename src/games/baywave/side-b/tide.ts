import type { V } from "../kit";
import { TAU, clamp, wrap } from "../map";
import { Stage, Ink, cable, fade, pose, weather } from "./stage";
import { Ensemble } from "./ensemble";
import { ivory, ink, butter, label, red, placard } from "./relics";
import { herons } from "./herons";
import { badge, mailbox } from "./mailbox";
import { gold, mail } from "./postage";

const { PI, abs, sin, cos, atan2, floor, min, max } = Math;
const blue = 0x23536b,
  hull = 0xca322d,
  plum = 0x422335,
  iron = 0x302738,
  silver = 0x879aac,
  glass = 0x82fff1,
  wood = 0x79473b,
  rope = 0xb06e4b,
  copper = 0xbe7b3d,
  peach = 0xff9c66;
const tint = mail[1].color;
const start = 34.178,
  end = -112.886,
  length = start - end;
const bend = (p: number) => 12.163 * sin(p * TAU) * sin(p * PI) - 2.937 * sin(p * TAU * 2) * sin(p * PI);
const course = (p: number) => atan2(bend(p + 0.001) - bend(p - 0.001), 0.002 * length);
function path(t: number, side = 0, y = 0): V {
  const a = course(t);
  return [bend(t) + side * cos(a), y, start - length * t + side * sin(a)];
}

function tracks(s: Stage) {
  const k = s.k,
    sleepers = [],
    poles = [],
    cups = [];
  for (let i = -15; i <= 127; i++) {
    const t = i / 127;
    sleepers.push(pose(...path(t, 0, 0.063), -course(t)));
    for (const d of [-1, 1]) {
      k.rod(path(t, 0.818 * d, 0.224), path(t + 1 / 127, 0.818 * d, 0.224), 0.069, iron, Ink.shine, 5);
      k.rod(path(t, 0.818 * d, 0.279), path(t + 1 / 127, 0.818 * d, 0.279), 0.051, 0xb0cedb, Ink.shine, 6);
      if (i % 7 === 0) {
        const [x, , z] = path(t, d * 2.317);
        cups.push(pose(x, 0, z, -course(t)));
        s.post(x, z, 0.191);
        if (i % 14 === 0) s.light(x, 1.416, z, 8.64, d === 1 ? glass : tint, 3.419, 0.042);
      }
    }
    if (i % 14 === 0) {
      const [x, , z] = path(t, -6.338);
      poles.push(pose(x, 0, z, -course(t)));
      s.post(x, z, 0.337);
      if (i < 126)
        for (const p of [-1, 1]) {
          const side = -6.338 + p * 1.496;
          cable(k, path(t, side, 7.84), path(t + 14 / 127, side, 7.84), 1.521, 0.031, iron);
          cable(k, path(t, side, 7.84), path(t + 14 / 127, side, 7.84), 1.958, 0.018, plum);
        }
    }
  }
  for (let i = 0; i < 7; i++) {
    const [x, , z] = path(i * 0.137 + 0.06, 5.531);
    const y = 4.18 + s.rng() * 3.11;
    k.rod([x, 0, z], [x + 1.99, y, z], 0.119, wood, 0, 8);
    k.box(x + 1.99, y - 0.281, z, 3.32, 0.212, 0.144, iron, 0, 0, 0, -0.351);
    s.post(x, z, 0.219);
  }
  for (let i = 0; i < 58; i++) {
    const side = i % 2 ? 1 : -1,
      x = side * (18.11 + s.rng() * 88),
      z = s.rng() * 224 - 157;
    poles.push(pose(x, -s.rng() * 5.14, z, s.rng(), 1 + s.rng() * 0.874));
    if (abs(x) < 74) s.post(x, z, 0.428);
  }
  s.copies((k) => {
    k.box(0, 0, 0, 2.596, 0.21, 0.317, wood, Ink.bark);
    for (const d of [-1, 1]) k.box(d * 0.816, 0.081, 0, 0.421, 0.131, 0.264, iron);
  }, sleepers);
  s.copies((k) => {
    k.post(0, -0.013, 0, 0.181, 0.615, iron, Ink.lacquer);
    k.post(0, 0.61, 0, 0.134, 0.528, hull, Ink.lacquer);
    k.oval(0, 1.181, 0, 0.298, 0.298, 0.296, tint, Ink.neon, 9, 7);
  }, cups);
  s.copies((k) => {
    k.post(0, -0.15, 0, 0.263, 8.117, wood, Ink.bark, 9, 0.141);
    for (const y of [6.351, 7.348]) {
      k.box(0, y, 0, 3.641, 0.241, 0.171, iron);
      for (const d of [-1, 1]) {
        k.rod([0, y - 1.342, 0], [1.596 * d, y, 0], 0.053, iron, Ink.shine, 5);
        for (const v of [0.786, 1.496]) {
          k.post(v * d, y, 0, 0.082, 0.418, white, Ink.porcelain, 7);
          k.post(v * d, y + 0.281, 0, 0.138, 0.061, silver, Ink.shine, 7);
        }
      }
    }
    k.oval(0, 8.041, 0, 0.161, 0.213, 0.161, peach, Ink.neon, 7, 5);
  }, poles);
  s.flush();
}
const white = 0xd3ddce;

function tram(s: Stage) {
  const car = s.group(0, 0, start);
  const tile = label(s, "13", "TIDE", ivory, hull, 1, true);
  const route = label(s, "SEA MAIL", "", iron, butter, 5.4, true);
  s.draw(
    0,
    0,
    0,
    (k) => {
      k.box(0, 0.796, 0, 2.477, 0.269, 3.87, hull, Ink.lacquer);
      k.box(0, 0.612, 0, 2.227, 0.217, 3.511, iron);
      k.flat(0, 0.939, 0, 2.33, 3.772, wood, Ink.bark);
      for (const d of [-1, 1]) {
        k.box(d * 1.137, 0.988, 0, 0.151, 0.229, 3.911, copper, Ink.shine);
        k.box(d * 1.16, 0.629, 0, 0.312, 0.185, 1.221, silver, Ink.grille);
        for (const z of [-1.744, 1.744]) {
          k.post(1.101 * d, 0.861, z, 0.059, 3.167, copper, Ink.shine);
          k.oval(1.101 * d, 3.911, z, 0.141, 0.143, 0.143, ivory, Ink.neon, 8, 5);
          k.box(1.111 * d, 1.473, 0.751 * z, 0.108, 0.142, 0.827, iron);
          k.box(1.103 * d, 1.198, 0.591 * z, 0.052, 0.667, 0.078, iron);
        }
        for (const z of [-1.287, 1.287]) {
          k.rod([d * 0.689, 0.518, z], [d * 0.999, 0.518, z], 0.353, ink, Ink.shine, 14);
          k.rod([d * 0.997, 0.518, z], [d * 1.081, 0.518, z], 0.192, hull, Ink.lacquer, 12);
        }
      }
      for (const dir of [0, PI])
        k.local(0, 0, 0, dir, () => {
          k.box(0, 1.333, 1.767, 2.36, 0.871, 0.264, hull, Ink.lacquer);
          k.box(0, 1.806, 1.767, 2.42, 0.081, 0.279, gold, Ink.shine);
          k.front(0, 1.371, 1.914, 0.836, 0.836, 0xffffff, tile);
          k.box(0, 1.092, 1.592, 1.696, 0.289, 0.627, plum, Ink.lacquer);
          for (const d of [-1, 1]) {
            k.rod([0.793 * d, 1.356, 1.847], [0.793 * d, 1.356, 1.991], 0.199, iron, Ink.shine, 14);
            k.oval(0.793 * d, 1.356, 2.012, 0.269, 0.269, 0.086, butter, Ink.neon, 14, 8);
            k.rod([0.857 * d, 1.757, 1.763], [0.911 * d, 2.152, 1.671], 0.032, gold, Ink.shine);
            k.oval(0.911 * d, 2.152, 1.671, 0.138, 0.157, 0.129, red, Ink.lacquer);
          }
        });
    },
    0,
    car,
  );
  const roof = s.draw(
    0,
    0,
    0,
    (k) => {
      k.oval(0, 3.989, 0, 2.914, 0.476, 4.261, hull, Ink.lacquer, 24, 10, 0, 0, 0, 0.393);
      k.box(0, 3.771, 0, 2.666, 0.084, 4.063, butter, Ink.luminous);
      for (const dir of [0, PI])
        k.local(0, 0, 0, dir, () => {
          k.box(0, 3.428, 1.767, 2.358, 0.543, 0.189, iron);
          k.front(0, 3.426, 1.874, 2.249, 0.469, 0xffffff, route);
        });
      k.rod([0, 4.141, 1.076], [0, 5.091, -0.66], 0.056, iron);
      k.rod([0, 5.091, -0.66], [0, 5.67, 0.731], 0.056, iron);
      k.box(0, 5.67, 0.733, 1.229, 0.087, 0.136, iron);
      k.post(0, 4.113, 1.24, 0.19, 0.113, gold, Ink.shine);
      k.oval(0, 4.271, 1.24, 0.251, 0.233, 0.241, glass, Ink.luminous, 8, 6);
    },
    0,
    car,
  );
  const braces = s.draw(
    0,
    3.837,
    0,
    (k) => {
      for (const d of [-1, 1])
        for (const j of [-1, 1]) {
          k.rod([1.101 * d, 0, 1.744 * j], [1.101 * d, 1, 0.831 * j], 0.043, silver, Ink.shine, 6);
        }
    },
    0,
    car,
  );
  const lamp = s.light(0, 2.68, start, 8.771, 0xffa755, 2.72);
  const hum = s.hum(0, start, 13.433, 48, "motor", 0.419);
  let progress = 0,
    riding = -1,
    direction = 1,
    angle = 0,
    beat = -1,
    last = 0;
  const before = { x: 0, y: 0, z: 0 };
  const block = s.wall(0, start, 2.54, 3.881, 0, () => !s.seated);
  const note = s.note(
    0,
    start,
    5.417,
    () => (riding < 0 ? "Ride the mail car" : "Get off"),
    (a) => {
      if (riding >= 0) {
        const x = car.position.x,
          z = car.position.z,
          side = sin(a.p.yaw - angle) < 0 ? -1 : 1;
        a.p.x = x + cos(angle) * side * 1.849;
        a.p.z = z + sin(angle) * side * 1.849;
        s.move(a.p, 0, 0);
        s.seated = false;
        riding = -1;
        hum.gain = 0.419;
        a.sound("splash", a.p.x, a.p.z, 0.697, 0.67);
        return;
      }
      s.seated = true;
      if (progress >= 0.999) direction = -1;
      if (progress <= 0.001) direction = 1;
      riding = a.age;
      Object.assign(before, a.p);
      a.sound("bell", car.position.x, car.position.z, 0.773, 0.653);
    },
  );
  s.each((a) => {
    const open = riding >= 0 ? fade(0.016, 0.614, a.age - riding) : 0;
    roof.position.y += (open * 1.566 - roof.position.y) * min(1, a.dt * 7.38);
    roof.scale.z = 1 - roof.position.y * 0.391;
    braces.scale.y = max(0.01, roof.position.y);
    braces.visible = roof.position.y > 0.01;
    if (riding < 0) return;
    const t = a.age - riding,
      walk = fade(0, 0.841, t);
    const speed = (1 - 0.4 * a.focus) * fade(0.693, 2.293, t);
    progress = !a.motion && t > 1.162 ? (direction > 0 ? 1 : 0) : clamp(progress + (a.dt * speed * direction) / 18.739);
    const [x, , z] = path(progress);
    const heading = course(progress);
    a.p.yaw += wrap(heading - angle);
    angle = heading;
    car.position.set(x, 0.023 * sin(a.t * 14.61), z);
    car.rotation.y = -angle;
    car.rotation.z = sin(123.71 * progress) * 0.017 * a.motion;
    lamp.x = hum.x = note.x = block.x = x;
    lamp.z = hum.z = note.z = block.z = z;
    block.c = cos(angle);
    block.s = -sin(angle);
    hum.gain = 0.512 + speed * 1.687;
    a.p.x = before.x + (x - before.x) * walk;
    a.p.z = before.z + (z - before.z) * walk;
    a.p.y = before.y + (2.433 - before.y) * walk + 0.033 * sin(a.t * 14.61) * a.motion;
    if (floor(progress * 53) !== beat) {
      beat = floor(progress * 53);
      a.sound("clack", x, z, beat % 2 ? 0.731 : 0.916, 0.264);
    }
    if (a.age - last > 5.926 && speed > 0.53) {
      last = a.age;
      a.sound("train", x, z, 0.671, 0.398);
    }
    if (t > 1.162 && (progress === 1 || progress === 0)) {
      const [px, , pz] = path(progress + direction * 0.023);
      s.seated = false;
      riding = -1;
      direction *= -1;
      a.p.x = px;
      a.p.z = pz;
      hum.gain = 0.419;
      a.sound("box", x, z, 0.761, 0.846);
      a.whisper(progress ? "The sea has a dial tone." : "Last stop.", 4.139);
    }
  });
}

function terminus(s: Stage) {
  const k = s.k,
    z = end - 11.447;
  const shell = (a: number, r: number, d: number): V => [r * cos(a), r * sin(a) + 1.31, z + d];
  for (let j = 0; j < 10; j++) {
    const d = -0.281 + j * 1.863;
    const r = 5.731 - 0.334 * j;
    const arc = (i: number) =>
      shell((i / 34) * PI * 1.29 - 0.43, r + 0.183 * sin(i * 0.244), d + 0.721 * sin(0.266 * i));
    for (let i = 0; i < 34; i++)
      k.rod(arc(i), arc(i + 1), 0.273 - j * 0.013, j % 2 ? white : copper, j % 2 ? Ink.porcelain : Ink.shine, 7);
    if (j % 2 === 0) {
      k.oval(...arc(17), 0.544, 0.519, 0.499, tint, Ink.neon);
      s.light(...arc(17), 13.49, tint, 5.22, 0.053);
    }
  }
  k.box(0, 3.171, z - 1.147, 9.142, 8.399, 0.612, blue, Ink.lacquer);
  k.front(0, 3.371, z - 0.801, 7.571, 7.561, tint, Ink.staticHole);
  k.front(0, 3.236, z - 0.639, 2.617, 2.617, 0xffffff, badge(s, 1, tint, ink));
  placard(s, 0, 6.524, z + 0.616, 5.476, 1.367, 0, "EXCHANGE", "", ink, butter);
  for (const d of [-1, 1]) {
    k.post(4.5 * d, 0, z - 0.41, 0.512, 16.913, iron, Ink.lacquer, 12);
    k.post(4.5 * d, 15.317, z - 0.41, 0.592, 1.219, ivory, Ink.neon, 12);
    k.rod([4.5 * d, 16.8, z - 0.41], [4.5 * d, 20.413, z - 0.41], 0.128, iron, Ink.shine, 7);
    s.wall(d * 4.5, z, 1.121, 3.49);
    for (let j = 0; j < 11; j++) {
      const y = 9.61 + j * 0.347;
      k.box(5.098 * d, y, z - 0.413, 2.17 + 0.941 * sin(j * 0.74), 0.089, 0.138, copper, Ink.shine);
    }
  }
  cable(k, [-4.51, 16.94, z - 0.41], [4.51, 16.94, z - 0.41], 2.493, 0.114, ink);
  const head = s.draw(0, 12.672, z - 0.263, (k) => {
    k.oval(0, 0.027, 0, 6.991, 1.038, 1.133, hull, Ink.lacquer, 21, 12, 0, 0, 0, 0.458);
    for (const d of [-1, 1]) {
      k.box(2.986 * d, -0.538, 0, 0.986, 1.239, 1.096, hull, Ink.lacquer, 0, 0, d * 0.137);
      k.post(2.926 * d, -1.153, 0, 0.917, 0.784, hull, Ink.lacquer, 13, 0.76);
      k.post(2.926 * d, -1.221, 0, 0.831, 0.137, iron, Ink.grille, 16);
    }
  });
  s.hum(0, z, 32, 60, "tube", 1.184);
  s.hum(0, z + 4, 24, 50, "breath", 1.1);
  let last = -2.3;
  s.each((a) => {
    head.rotation.z = sin(a.t * 1.487) * 0.249;
    head.rotation.y = sin(a.t * 0.937) * 0.187;
    if (abs(a.p.z - z) < 26 && a.age - last > 4.721) {
      a.sound("bell", 0, z, 0.53, 0.713);
      last = a.age;
    }
  });
  s.wall(0, z - 0.787, 9.521, 1.132);
  s.door(0, z + 1.764, 2.861, "sounder");
  s.arrival("sounder", 0, z + 6.412, PI, 0.059);
}

function crossing(s: Stage) {
  const k = s.k,
    gaps = [-1, 1];
  k.flat(0, 0, 0, 1091, 1091, 0x142f50, Ink.water);
  for (const d of gaps) {
    for (let j = 0; j < 19; j++) {
      const x = (91 + s.rng() * 41) * d,
        z = -244 + 20.589 * j,
        h = 16 + s.rng() * 75;
      k.oval(x, -6, z, 21 + s.rng() * 36, h, 34.519, 0x393b55, Ink.bark, 10, 6, 0, 0.37, d * 0.19, 0.7);
    }
    for (let i = 0; i < 13; i++) {
      const x = 68 * d,
        z = 42.5 - i * 14.183;
      k.post(x, 0, z, 0.243, 1.813, red, Ink.lacquer);
      k.post(x, 1.723, z, 0.213, 0.138, peach, Ink.neon);
      cable(k, [x, 1.537, z], [x, 1.537, z - 14.183], 0.986, 0.046, rope);
    }
  }
  const trainStop = -5.533;
  k.box(trainStop, 0.092, start + 0.71, 5.893, 0.351, 15.817, wood, Ink.bark);
  for (let j = -12; j <= 12; j++)
    k.box(trainStop, 0.309, start + 0.71 + j * 0.621, 5.911, 0.142, 0.587, j % 3 === 0 ? copper : wood, Ink.bark);
  for (const d of gaps) {
    k.post(-7.593, 0.267, start + d * 6.124, 0.196, 3.781, iron, Ink.lacquer, 8);
    k.oval(-7.593, 4.29, start + d * 6.124, 0.617, 0.926, 0.617, tint, Ink.neon, 14, 8);
    k.box(-7.519, 4.676, start + d * 6.124, 0.927, 0.163, 0.967, hull, Ink.lacquer);
    s.post(-7.593, start + d * 6.124, 0.232);
    s.light(-7.41, 3.871, start + d * 6.124, 12.8, tint, 6.161, 0.042);
  }
  k.post(-5.619, 0.277, 29.137, 0.143, 4.217, iron);
  k.front(-5.619, 3.24, 29.31, 2.02, 2.02, 0xffffff, badge(s, 1, tint, ink));
  placard(s, -5.619, 1.877, 29.23, 3.534, 0.684, 0, "TIDE   /   13", "", ink, tint);
  s.post(-5.619, 29.137, 0.182);
  mailbox(s, -6.263, start + 2.43, 1.179, "post", -1, 0.391);
  s.floor = (x, z) =>
    abs(x + 5.533) < 2.91 && abs(z - start - 0.71) < 7.911
      ? 0.377
      : abs(bend((start - z) / length) - x) < 1.18 && z > end && z < 51
        ? 0.197
        : 0;
  const flies = new Ensemble(s, 123, (k) => {
    for (const d of gaps) {
      k.tri([0, 0, 0], [0.43 * d, 0.134, 0], [0.163 * d, 0, 0.184], ivory, Ink.luminous);
      k.tri([0, 0, 0], [0.163 * d, 0, 0.184], [0.43 * d, 0.134, 0], ivory, Ink.luminous);
    }
  });
  s.each((a) => {
    const h = s.floor(a.p.x, a.p.z, 0);
    s.steps = h > 0.061 ? "clack" : "splash";
    s.stride = h > 0.061 ? 1.297 : 1.186;
    for (let i = 0; i < 123; i++) {
      const t = (i % 6) * 6.173 + a.t * 0.124;
      const r = 9.922 + 12.147 * cos(i * 13.31);
      flies.put(
        22 * sin(t) + r * sin(t + i * 0.161),
        7 + 3.281 * cos(t + i) + 1.124 * sin(a.t + i),
        -33.71 + 44.74 * cos(t) + r * cos(t + i * 0.161),
        1.19,
        1.917 * sin(a.t * 4.61 + i),
        1.341,
        t,
      );
    }
    flies.flush();
  });
}

export function tide(s: Stage) {
  s.air = weather({
    zenith: 0x090f34,
    horizon: 0xac79af,
    ground: 0x171734,
    skylight: 0x6b78a3,
    beam: 0xffb07b,
    sun: 0xffc08c,
    tint: 0xb1e0fd,
    fog: 0x483778,
    source: [0.143, 0.313, -1],
    sunSize: 0.236,
    moon: 0.73,
    reflection: 0,
    reach: 237,
    style: 6,
    haze: 0.541,
    field: 0.417,
    shimmer: 0.914,
    current: 0.529,
    shine: 0.514,
    grain: 0.703,
    warmth: 0.417,
  });
  s.spawn = { x: 2.217, z: 48.617, yaw: -0.127, pitch: 0.214 };
  s.fence(-67.996, -133, 67.995, 59.827);
  s.hum(-19, 17, 106, 43, "swell", 0.793);
  s.hum(17, -43, 93, 57, "swell", 0.687);
  crossing(s);
  tracks(s);
  terminus(s);
  herons(s);
  tram(s);
}
