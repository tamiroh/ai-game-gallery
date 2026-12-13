import type { Mesh } from "three";
import { photomat } from "./booth";
import { Kit, Fx, type V } from "../kit";
import { TAU, dice } from "../map";
import { Stage, Ink, cable, pose, weather } from "./stage";
import { watch, ivory, red, ink, butter, placard, label } from "./relics";
import { phoneBooth } from "./telephone";
import { alley } from "./catwalk";
import { mailbox } from "./mailbox";
import { heard } from "./memory";

const { sin, cos, PI, abs, floor } = Math;
const wood = 0x916964,
  tar = 0x464351,
  carmine = 0xf63148,
  rail = 0x575e69,
  moss = 0x244449;
const phosphor = 0xff7047,
  blue = 0x63e1ff;

function wheel(s: Stage) {
  const n = 30,
    r = 38.61,
    center = 55.814;
  const root = s.group(98.72, center, -53.682, -1.042);
  const rot = s.group(0, 0, 0, 0, root);
  const point = (a: number, len: number, z: number): V => [len * cos(a), len * sin(a), z];
  const seats: Mesh[] = [];
  const board = s.draw(
    0,
    0,
    0,
    (k) => {
      k.box(0, 0, 0, 3.178, 3.656, 3.28, carmine, Fx.lacquer);
      k.box(0, 1.792, 0, 3.49, 0.271, 3.48, ink);
      k.box(0, -1.526, 0, 3.439, 0.181, 3.48, ivory, Ink.neon);
      k.box(0, 0.19, 0, 3.242, 1.646, 3.313, butter, Ink.luminous);
      for (const d of [-1, 1]) for (const q of [-1, 1]) k.box(1.541 * d, 0.237, 1.579 * q, 0.206, 2.278, 0.213, ink);
      k.post(0, 1.946, 0, 0.19, 1.891, rail);
    },
    0,
    rot,
  );
  for (let i = 0; i < n; i++) {
    const p = point((i * TAU) / n, r - 3.761, 0);
    const seat = i === 0 ? board : s.add(board.geometry, rot);
    seat.position.set(...p);
    seats.push(seat);
  }
  s.draw(
    0,
    0,
    0,
    (k) => {
      for (const sign of [-1, 1]) {
        const z = sign * 3.912;
        for (let j = 0; j < n; j++) {
          const a = (j * TAU) / n,
            b = ((j + 1) * TAU) / n,
            c = (a + b) * 0.5;
          k.rod(point(a, r, z), point(b, r, z), 0.392, red, Fx.paint);
          k.rod(point(a, r + 1.43, z), point(b, r + 1.43, z), 0.164, ivory, Ink.neon);
          k.rod(point(a, r - 3.67, z), point(b, r - 3.67, z), 0.146, phosphor, Ink.luminous);
          k.rod(point(a, r - 3.67, z), point(c, r, z), 0.167, carmine);
          k.rod(point(b, r - 3.67, z), point(c, r, z), 0.167, carmine);
          k.rod(point(a, 1.68, z), point(b, r, z), 0.115, ink);
          k.rod(point(a, 1.68, z), point(a - (1.134 * TAU) / n, r, z), 0.081, phosphor, Ink.shine);
          k.rod(point(a, r, z), point(a, r, -z), 0.221, carmine);
          k.oval(...point(a, r, z), 1.123, 1.116, 1.122, j % 3 ? ivory : blue, Ink.neon, 8, 6);
          if (j % 5 === 0 && heard(s.memory, j / 5))
            k.rod(point(a, 3, z + 0.521), point(a, r, z + 0.521), 0.56, butter, Ink.neon);
        }
      }
    },
    0,
    rot,
  );
  s.draw(
    0,
    0,
    0,
    (k) => {
      for (const d of [-1, 1]) {
        k.post(d * 18, -center, 11, 4, 6, rail, Fx.concrete);
        k.post(d * 18, -center, -11, 4, 6, rail, Fx.concrete);
        for (const q of [-1, 1]) {
          k.rod([d * 18, -center + 5, 11 * q], [0, 0, 6 * q], 1.511, 0x672845, 0, 9, 0.68);
          k.rod([d * 18, -center + 5, 12.6 * q], [0, 0, 6.83 * q], 0.139, phosphor, Ink.neon);
        }
      }
      k.rod([0, 0, -8], [0, 0, 8], 9.74, ink, Ink.shine, 33, 9.742);
      k.ring(0, 0, 8.441, 9.77, 0.574, red, Ink.neon, 48);
      k.ring(0, 0, 8.932, 11.21, 0.27, ivory, Ink.neon, 52);
    },
    0,
    root,
  );
  const pupil = watch(s, 0, 0, 9.247, 10.314, 0, 0xd8491e, root);
  s.each((a) => {
    rot.rotation.z = -0.0177 * a.t - 0.607 * sin(0.171 * a.t) * a.focus;
    for (const seat of seats) {
      seat.rotation.z = -rot.rotation.z;
      const angle = Math.atan2(seat.position.y, seat.position.x);
      const k = -3.851;
      const b = angle + rot.rotation.z;
      seat.rotation.x = sin(b) * 0.196 + k * 0.021;
    }
    pupil.position.z = 9.247 + sin(a.t * 0.643) * 0.441;
    root.position.y = center + sin(0.147 * a.t) * 1.93 + a.focus * 8;
  });
}
function twin(s: Stage) {
  const k = s.k;
  const rng = dice(11697);
  for (let row = 0; row < 3; row++) {
    for (let j = -21; j < 24; j++) {
      const x = 159.2 + row * 49 + rng() * 12,
        z = 31.373 * j;
      const w = 18 + rng() * 11,
        h = rng() ** 2 * 112 + 27,
        d = w * 0.818;
      k.local(x, 0, z, -PI / 2, () => {
        k.box(0, h * 0.5, 0, w, h, d, 0x574751, Fx.concrete);
        k.front(
          0,
          h * 0.5,
          d * 0.5 + 0.04,
          w - 0.137,
          h - 0.314,
          0xe49c75,
          Ink.skyline,
          Math.ceil(w / 2.5),
          Math.ceil(h / 3.639),
        );
        for (const sign of [-1, 1]) {
          k.local(w * sign * 0.501, h * 0.5, 0, (PI / 2) * sign, () =>
            k.front(0, 0, 0, d - 0.083, h - 0.52, 0x8a6b7a, Ink.skyline, Math.ceil(d / 2.667), Math.ceil(h / 3.34)),
          );
        }
        k.box(0, h, 0, w + 0.65, 0.82, d + 0.37, 0xede19e);
        k.box(0, h + 2.361, -0.811, w * 0.324, 4.317, d * 0.55, tar);
        if (j % 4 === 0) {
          k.post(0, h + 4, 0.411, 0.331, 13.17, rail, Fx.chrome);
          k.oval(0, h + 17.632, 0.411, 1.62, 1.41, 1.32, red, Ink.neon);
        }
      });
    }
  }
  s.flush();
}
function palm(k: Kit) {
  for (let i = 0; i < 16; i++) {
    const pt = (q: number): V => [0.018 * q + 0.123 * sin(q * 0.427), q * 0.668, 0.081 * sin(q * 0.378)];
    k.rod(pt(i), pt(i + 1), 0.323 - 0.011 * i, 0x584142, Fx.paint, 8, 0.275 - i * 0.01, false);
  }
  for (let j = 0; j < 15; j++) {
    k.local(0.294, 10.534, 0, j * 2.39996, () => {
      const l = 3.41 + 0.513 * cos(j * 2.4);
      const tilt = 2.916 * sin(0.919 * j);
      const top = (f: number): V => [f * l, 1.635 * sin(f * 2.778) + f * tilt - 0.816 * f * f, -0.46 * f * f];
      k.sheet(
        13,
        4,
        (u, v) => {
          const t = (v - 0.5) * 0.942;
          const p = top(u);
          return [p[0] - 0.242 * abs(t), p[1] - 0.352 * abs(t), p[2] + t * sin(PI * u) ** 0.719];
        },
        (_, v) => (v > 0.48 ? 0x154048 : 0x3a634a),
        Ink.blades,
      );
      for (let a = 0; a < 8; a++) {
        const p = top(a / 8),
          q = top((a + 1) / 8);
        k.rod(p, q, 0.047, moss, Ink.blades, 4, 0.022, false);
        for (const d of [-1, 1])
          k.tri(p, q, [p[0] + 0.47, p[1] - 0.412, p[2] + d * (0.197 + 0.427 * sin(a * 0.392))], moss, Ink.blades);
      }
    });
  }
}
function coast(s: Stage) {
  const k = s.k;
  k.flat(58, -0.009, 0, 870, 1045, 0x2a5367, Ink.water);
  k.flat(-4.11, 0.053, 0, 15.379, 327.1, tar, Ink.asphalt);
  k.flat(-17.387, 0.107, 0, 11.208, 327, 0x978687, Ink.slate);
  k.flat(7.649, 0.107, 0, 8.637, 327, wood, Fx.deck);
  for (const d of [-1, 1]) {
    const x = d < 0 ? -11.65 : 3.267;
    k.box(x, 0.043, 0, 0.291, 0.211, 311, ivory, Fx.concrete);
    k.flat(-4.18 + 0.119 * d, 0.065, 0, 0.081, 319, 0xe39038);
    k.flat(-4.18 + 6.839 * d, 0.066, 0, 0.113, 319, ivory);
    for (let j = -18; j <= 18; j++)
      if (abs(j * 7.484 + 14) > 6) k.flat(-4.18 + d * 3.396, 0.065, j * 7.484, 0.118, 3.087, ivory);
  }
  for (let i = -7; i <= 7; i++)
    for (const z of [-14.413, 39.173]) {
      k.flat(-4.18 + i * 0.931, 0.067, z, 0.437, 4.344, 0xfef4d4, Fx.paint);
    }
  for (const x of [-10.167, 1.317]) {
    for (let i = -2; i <= 3; i++) {
      const z = -28.32 * i + 2;
      k.flat(x, 0.072, z, 0.787, 1.195, ink);
      for (let j = -5; j <= 5; j++) k.flat(x, 0.074, z + 0.095 * j, 0.72, 0.035, rail);
    }
  }
  const trees = [];
  for (let j = -5; j < 6; j++) {
    const z = 8.921 + j * 18.87;
    const x = 4.941;
    if (j !== -1) {
      trees.push(pose(x, 0.061, z, 0.719 * j, 1 + 0.13 * cos(j * 6.3)));
      k.post(x, 0.084, z, 1.116, 0.101, 0xb39c7c, Fx.stone, 16);
      s.post(x, z, 0.443);
    }
    if (j !== -2) {
      const u = 10.047,
        v = z + 7.292;
      k.post(u, 0.105, v, 0.097, 5.124, rail, Fx.chrome, 8, 0.061);
      k.post(u, 0.075, v, 0.214, 0.606, ink);
      k.post(u, 4.606, v, 0.249, 0.727, ivory, Ink.luminous, 8, 0.41);
      k.post(u, 5.347, v, 0.468, 0.294, rail, Fx.paint, 9, 0.157);
      s.post(u, v, 0.173);
      s.light(u, 4.749, v, 12, j % 3 ? 0xffc489 : 0x67e2ff, 4.273, 0.221);
    }
  }
  s.copies(palm, trees);
  for (const [z, v] of [
    [-112, -21.2],
    [-12.8, 112],
  ]) {
    const span = v - z;
    s.wall(11.81, z + span * 0.5, 0.28, span);
    for (let i = 0; i <= span; i += 1.768) k.post(11.81, 0, z + i, 0.056, 1.416, rail, Fx.chrome, 5);
    for (let j = 0; j < 4; j++)
      k.box(11.81, 0.364 + j * 0.331, z + 0.5 * span, j === 3 ? 0.159 : 0.076, 0.066, span, j === 3 ? rail : moss);
    k.box(11.89, -0.658, z + 0.5 * span, 0.286, 1.654, span, 0x725966, Fx.concrete);
  }
  for (let i = -6; i <= 6; i++) {
    const z = 18.36 * i + 2;
    const x = -12.757;
    k.post(x, 0.086, z, 0.173, 12.79, 0x472935, Fx.paint, 9, 0.126);
    for (const y of [9.187, 11.197, 12.086]) k.box(x, y, z, 3.418, 0.141, 0.231, rail);
    s.post(x, z, 0.236);
    for (let j = 0; j < 6; j++) {
      const u = x - 1.334 + 0.53 * j;
      const y = 12.183 - (j % 3 === 1 ? 0.831 : j % 3 === 2 ? 3 : 0);
      cable(k, [u, y, z], [u, y, z + 18.36], 1.1 + 0.125 * j, 0.038, ink, 0, 9);
    }
    if (i % 3 === 0) cable(k, [x, 9.33, z], [32, -1, z - 9.16], 1.323, 0.071, ink, 0, 18);
  }
  s.flush();
}
function store(s: Stage) {
  const k = s.k,
    x = -17.422,
    z = 19;
  const vinyl = label(s, "8 TRACK", "R E C O R D S   &   T A P E S", 0xffbc73, 0x12132a, 5.774, true);
  const shut = label(s, "OPEN", "ALWAYS   CLOSED", 0xe7392c, 0x170c28, 2.9, true);
  s.wall(x - 0.511, z + 5.817, 1.228, 8.437);
  s.wall(x - 0.511, z - 5.817, 1.228, 8.437);
  s.wall(x - 4.839, z, 1.214, 20.32);
  k.local(x, 0.121, z, PI * 0.5, () => {
    k.box(0, 10.337, -6.451, 20.539, 12.817, 13.361, 0xb77c64, Fx.brick);
    k.box(0, 10.337, 0.249, 20.327, 1.679, 0.428, 0x643b49);
    k.box(0, 17.121, -6.451, 21.072, 0.424, 13.718, tar);
    for (let j = -3; j <= 3; j++)
      for (const y of [8.821, 12.851, 15.771]) {
        k.box(j * 2.763, y, 0.279, 1.736, 2.097, 0.198, ink);
        k.front(j * 2.763, y, 0.39, 1.566, 1.947, 0xedb878, Ink.windows, 1, 1);
        k.box(j * 2.763, y - 1.028, 0.344, 2.016, 0.132, 0.527, tar);
        k.box(j * 2.763, y - 1.127, 0.344, 0.828, 0.132, 0.686, rail);
      }
    k.box(0, 5.056, 0.473, 20.82, 3.216, 0.641, 0x101728);
    k.box(0, 5.449, 0.797, 14.217, 2.46, 0.156, 0x292440);
    k.front(0, 5.476, 0.894, 14.112, 2.336, 0xffffff, vinyl);
    for (const d of [-1, 1]) {
      k.box(0, 5.338 + d * 1.336, 0.811, 20.74, 0.071, 0.178, phosphor, Ink.neon);
      k.box(6.022 * d, 1.993, -0.491, 8.399, 4.097, 0.813, 0x25172a);
      k.box(6.052 * d, 1.927, 0.018, 8.12, 3.507, 0.116, 0x764438, Ink.grille);
      k.box(1.833 * d, 1.963, -1.371, 0.211, 4, 4.28, ink);
      k.box(1.774 * d, 1.941, 0.617, 0.097, 3.849, 0.093, phosphor, Ink.strip);
      for (let i = 0; i < 4; i++) {
        k.box(d * (2.429 + i * 1.96), 1.846, 0.246, 0.127, 3.53, 0.467, ink);
      }
      k.box(1.671 * d, 1.714, 0.741, 0.16, 3.354, 0.314, 0x887965, Fx.chrome);
      k.box(1.632 * d, 1.338, 0.957, 0.046, 0.817, 0.186, 0xc6b6af, Fx.chrome);
      k.local(d * 7.713, 1.797, 0.598, 0, () => k.front(0, 0, 0, 2.572, 1.01, 0xffffff, shut));
    }
    k.box(0, 3.733, 0.998, 20.729, 0.272, 2.431, rail);
    k.box(0, 3.575, 2.153, 20.638, 0.066, 0.071, red, Ink.neon);
    k.flat(0, 0.016, -1.341, 4.218, 4.714, red, Ink.carpet);
    k.box(0, 1.857, -3.665, 3.614, 4.067, 0.151, ink);
    k.front(0, 1.957, -3.562, 3.74, 4.208, 0xff3152, Ink.portal);
    for (let j = 0; j < 9; j++) {
      const v = 0.28 - j * 0.441;
      for (const d of [-1, 1]) k.box(1.559 * d, 1.871, v, 0.042, 3.694, 0.042, red, Ink.neon);
      k.box(0, 3.466, v, 3.16, 0.046, 0.033, red, Ink.neon);
    }
    for (let j = 0; j < 3; j++) {
      const u = 8.417 - 1.67 * j;
      k.post(u, 17.36, 0, 0.046, 3.735 + j, rail);
      for (let i = 0; i < 5; i++) k.box(u, 20.27 + j + i * 0.127, 0.118, 0.918 + i * 0.14, 0.044, 0.043, ink);
    }
  });
  s.light(x + 2, 3.564, z, 13, 0xff063b, 5.872, 0.641);
  s.hum(x + 1, z, 23, 57, "reed", 0.927);
  s.door(x - 3.61, z, 2.658, "laundry");
  s.arrival("laundry", x + 2.961, z, PI / 2);
  const disc = s.draw(
    x + 1.402,
    5.71,
    z + 9.36,
    (k) => {
      k.rod([0, 0, -0.212], [0, 0, 0.199], 2.266, 0x37253a, Ink.record, 36);
      k.rod([0, 0, 0.2], [0, 0, 0.227], 0.754, phosphor, Ink.neon, 29, 0.762);
      k.ring(0, 0, 0.216, 2.268, 0.039, red, Ink.neon, 36);
      k.box(0, 0.401, 0.281, 0.814, 0.081, 0.046, ink);
      k.rod([0, 0, 0.251], [0, 0, 0.286], 0.127, ink, Fx.paint, 9, 0.135);
    },
    PI * 0.328,
  );
  s.each((a) => (disc.rotation.z = -a.t * 2.247));
  s.flush();
}

function strip(s: Stage) {
  const k = s.k,
    rng = dice(981);
  const shop = [
    "PULSE",
    "HOTEL O",
    "ROAST",
    "A L O E",
    "BAYWAVE",
    "HOTEL O",
    "PULSE",
    "REWIND",
    "FRUIT",
    "A L O E",
    "ROAST",
    "PULSE",
    "HOTEL O",
  ];
  const base = [0x6c535d, 0x768598, 0x655475, 0x784550, 0x686271, 0x58495b];
  const neon = [0xf83336, 0xff7256, 0x64cbd4, 0xfd984b, 0xc769ab, 0x549bd9];
  for (let i = -7; i <= 6; i++) {
    if (i === 0) continue;
    const x = -17.473,
      z = 19 + i * 20.62,
      h = 2 + floor(rng() ** 2 * 7);
    const col = base[(i + 9) % 6],
      lit = neon[(i + 8) % 6],
      height = h * 3.057 + 5.937;
    const name = i === -1 ? "HOUR  13" : (shop[i + 7] ?? shop[1]);
    const tape = label(s, name, "", lit, ink, 4.97, true);
    s.wall(x - 1, z, 2.229, 20.64);
    k.local(x, 0.093, z, PI / 2, () => {
      k.box(0, height * 0.5, -9.776, 20.563, height, 19.548, col, Fx.brick);
      k.box(0, height, -9.96, 20.976, 0.864, 20.618, ink);
      k.box(0, height + 0.574, -9.96, 21.049, 0.231, 20.731, col);
      k.box(0, height + 2.351, -3.01, 7, 4.28, 5.17, rail, Fx.concrete);
      for (let j = 0; j < h; j++) {
        const y = 7.364 + j * 3.057;
        k.front(0, y, 0.039, 19.667, 2.84, 0x90617f, Ink.skyline, 8, 1);
        k.box(0, y - 1.46, 0.424, 20.568, 0.228, 1.041, col);
        if ((j + i) % 3 === 0) {
          k.box(0, y - 0.432, 0.798, 20.172, 0.057, 0.038, rail);
          for (let a = -15; a <= 15; a++) k.post(a * 0.664, y - 1.311, 0.791, 0.02, 0.891, ink, Fx.chrome, 4);
        }
      }
      k.box(0, 2.406, 0.19, 20.417, 4.917, 0.336, ink);
      k.box(0, 5.059, 0.251, 20.668, 1.699, 0.57, 0x121331);
      k.front(0, 5.121, 0.567, 8.761, 1.643, 0xffffff, tape);
      for (let j = 0; j < 5; j++) {
        k.box(-8 + j * 4, 2.139, 0.397, 3.606, 3.726, 0.087, rail, Ink.grille);
      }
      for (const d of [-1, 1]) {
        k.box(d * 7.736, 5.016, 0.536, 5.24, 0.263, 0.066, lit, Ink.strip);
        k.box(d * 9.433, 2.477, 0.592, 0.229, 4.882, 0.637, col);
      }
      k.box(0, 4.276, 0.881, 20.844, 0.182, 1.873, rail);
      k.box(0, 4.161, 1.817, 20.766, 0.097, 0.07, lit, Ink.neon);
      if (i % 2 === 0) {
        k.box(8.147, 8.882, 1.551, 0.466, 7.641, 2.302, ink);
        k.box(8.147, 8.882, 2.727, 0.184, 7.649, 0.091, lit, Ink.neon);
        for (let q = 0; q < 4; q++) {
          k.local(8.421, 6.361 + q * 1.611, 1.621, PI / 2, () => k.front(0, 0, 0, 2.071, 1.374, lit, Ink.screen));
        }
      }
      if (i === -1 || i === 2) {
        for (let j = 0; j < 2; j++) {
          const u = 4.122 + 2.029 * j;
          k.box(u, 1.362, 1.191, 1.813, 2.734, 1.036, j ? moss : red);
          for (let a = 0; a < 3; a++) {
            k.box(u, 2.443 - 0.441 * a, 1.733, 1.635, 0.386, 0.13, 0xffecbd, Ink.luminous);
            for (let g = -3; g < 4; g++)
              k.post(u + g * 0.206, 2.288 - 0.441 * a, 1.801, 0.059, 0.314, neon[(g + 3) % 6]);
          }
          k.box(u, 0.485, 1.732, 1.269, 0.244, 0.113, ink);
        }
      }
    });
    s.light(x + 1.64, 4.171, z, 14, lit, 4.02, 0.103);
    if (i === -1 || i === 2) s.wall(x + 1.229, z - 5.119, 1.106, 3.934);
    if (abs(i) < 4) {
      const h = 58 + rng() * 52;
      k.box(-43, h / 2, z - 4, 26, h, 27, col, Ink.bricks);
      k.local(-29.99, h / 2, z - 4, PI / 2, () => k.front(0, 0, 0, 26, h, 0x9b6576, Ink.skyline, 9, floor(h / 3.68)));
    }
  }
  s.flush();
  store(s);
}
function quay(s: Stage) {
  const k = s.k;
  const end = 113;
  k.flat((11.78 + end) * 0.5, 0.127, -17, end - 11.772, 8.512, 0x97816f, Fx.deck);
  for (const d of [-1, 1]) {
    const z = -17 + 4.126 * d;
    s.wall((11.74 + end) * 0.5, z, end - 11.74, 0.114);
    k.box((11.741 + end) * 0.5, 1.08, z, 0.011 + end - 11.74, 0.095, 0.107, rail, Fx.chrome);
    for (let j = 12; j < end; j += 3.27) {
      k.post(j, -0.441, z, 0.13, 1.689, 0x715446, Fx.deck, 7);
      k.post(j, 1.157, z, 0.133, 0.139, ink, Fx.chrome, 7);
    }
  }
  s.wall(end + 1.15, -17, 2, 8.163);
  const angle = -PI / 2;
  const mast = (x: number, z: number, c: number) => {
    k.post(x, 0.126, z, 0.14, 5.512, ink);
    k.oval(x, 5.387, z, 1.213, 1.157, 1.21, c, Ink.neon, 12, 7);
    s.post(x, z, 0.151);
    s.light(x, 5.1, z, 11, c, 3.767);
  };
  for (let i = 0; i < 6; i++) mast(16.393 + i * 4.163, -13.719, heard(s.memory, i) ? butter : moss);
  for (let i = 0; i < 3; i++) mast(19.25 + i * 8.114, -20.4, blue);
  k.local(38, 0, -18.61, angle, () => {
    for (const d of [-1, 1]) {
      k.box(1.433 * d, 1.897, 0, 0.43, 3.79, 0.828, 0x71c6dd, Ink.mosaic);
      k.box(1.218 * d, 1.911, 0.172, 0.076, 3.732, 0.086, blue, Ink.neon);
      k.box(1.34 * d, 4.591, 0, 0.198, 1.725, 0.261, ink);
    }
    k.box(0, 3.834, 0, 3.463, 0.253, 0.654, blue, Ink.luminous);
    k.front(0, 1.937, 0, 2.424, 3.67, blue, Ink.portal);
  });
  placard(s, 37.92, 4.744, -18.61, 4.097, 1.193, angle, "POOL", "N O   W A T E R", blue, ink);
  s.light(36.611, 2.124, -18.61, 10, blue, 4.579);
  s.hum(35, -18.49, 31, 55, "swell", 1.132);
  s.door(38, -18.61, 1.83, "pool", undefined, (a) => a.p.z < -17.671);
  s.arrival("pool", 33.31, -18.61, -PI / 2);
  s.arrival("garden", 32.73, -15.34, PI / 2, 0.06);
  s.arrival("relay", 86.316, -15.241, -PI / 2, 0.04);
  for (let i = 0; i < 15; i++) {
    const u = 39.26 + i * 3.412;
    k.flat(u, 0.139, -15.66, 1.537, 0.18, butter, Ink.luminous);
    if (i % 3 === 0) s.light(u, 1.977, -15.66, 11, butter, 2.642);
  }
  s.draw(93, 0.093, -17, (k) => phoneBooth(k), -PI / 2);
  s.door(93, -17, 2.517, "relay");
  s.light(87, 4.191, -17, 23, ivory, 13.91);
  s.hum(93, -17, 58, 54, "bell", 1.14);
}
function avenues(s: Stage) {
  const k = s.k;
  const tile = label(s, "25 : 61", "", 0xff5329, ink, 3.9, true);
  for (let i = 0; i < 5; i++) {
    const z = -53.16 - i * 5.931;
    for (const sign of [-1, 1]) {
      const x = -4.036 + 6.38 * sign;
      k.post(x, 0.088, z, 0.273, 8.333, rail, Ink.grille, 7, 0.237);
      s.post(x, z, 0.317);
      k.rod([x, 5.61, z], [x - sign * 2.812, 8.39, z], 0.151, rail);
      if (i === 0) k.rod([x - 2.07 * sign, 6.62, z], [x - 2.07 * sign, 8.412, z], 0.047, ink);
    }
    k.box(-4.036, 8.46, z, 14.11, 0.491, 0.712, ink);
    k.box(-4.036, 8.191, z, 8.311, 0.083, 0.381, 0x9afee1, Ink.strip);
    s.light(-4.036, 7.761, z, 19, blue, 7.671, 0.21);
  }
  placard(s, -4.036, 6.49, -52.99, 11.073, 2.184, 0, "W E S T", "L A S T    T R A I N", ivory, 0x204642);
  k.front(-4.036, 9.631, -53.208, 6.31, 2.18, 0xffffff, tile);
  for (const dx of [-1, 1]) k.box(-4.036 + dx * 1.152, 0.081, -86, 0.112, 0.138, 68.43, rail, Fx.chrome);
  for (let i = 0; i < 45; i++) k.box(-4.036, 0.074, -54.55 - i * 1.376, 3.066, 0.062, 0.222, 0x372631, Fx.deck);
  s.hum(-5, -63, 47, 36, "motor", 1.418);
  s.hum(-2, -62, 36, 66, "bell", 1.181);
  for (let i = 0; i < 42; i++) {
    const d = i % 2 ? -1 : 1;
    const z = 41 + 2.252 * floor(i * 0.5);
    const u = sin(i * 0.417) * 2.742;
    const x = -4.084 + 7.097 * d + u;
    const y = 3.792 + 0.731 * sin(i * 1.63) + i * 0.139;
    k.post(x, 0.021, z, 0.115, y, 0x312536);
    k.box(x, y, z, 0.823, 2.076, 0.718, ink);
    for (let j = 0; j < 3; j++)
      k.rod(
        [x, y + 0.628 * (j - 1), z - 0.32],
        [x, y + 0.628 * (j - 1), z - 0.461],
        0.264,
        j === 2 ? red : ink,
        j === 2 ? Ink.neon : 0,
        11,
      );
    s.post(x, z, 0.274);
    if (i % 3 === 0) s.light(x, y, z, 16, 0xfb1518, 6.1);
    if (i % 2 === 0) cable(k, [x, y - 0.8, z], [x - 2 * d * 7.097, y + 0.814, z + 0.422], 1.522, 0.039, ink);
  }
  s.wall(-2, -86, 41, 4);
  s.wall(-2, 86, 41, 4);
  s.door(-4, -78, 8.51, "platform");
  s.door(-4, 78, 8.51, "crossing");
  s.arrival("platform", -3.78, -56, PI);
  s.arrival("crossing", -4, 53, 0.033);
  s.hum(-5, 63, 46, 49, "pulse", 1.233);
  s.each((a) => {
    if (a.p.z < -77.32) a.cut("platform");
    if (a.p.z > 77.32) a.cut("crossing");
  });
}

export function shore(s: Stage) {
  const k = s.k;
  s.air = weather({
    zenith: 0x150c2a,
    horizon: 0xfe482f,
    fog: 0x873145,
    ground: 0x130b29,
    skylight: 0x6d779e,
    beam: 0xf56732,
    sun: 0xffc868,
    tint: 0xffb285,
    source: [0.213, 0.242, -1],
    reach: 211,
    reflection: 0,
    sunSize: 0.188,
    moon: 0.903,
    style: 0,
    shimmer: 0.721,
    field: 0.513,
    shine: 0.418,
    haze: 0.996,
    grain: 0.886,
  });
  s.floor = (x, z) => (x > 11.829 && abs(z + 17) < 4.3 ? 0.132 : x <= -11.671 || x >= 3.412 ? 0.11 : 0.053);
  s.spawn = { x: -3.997, z: 32.816, yaw: 0.057, pitch: 0.071 };
  s.arrival("rewind", 4.11, 1.184, 0.501);
  coast(s);
  twin(s);
  strip(s);
  alley(s);
  photomat(s, 5.716, 9.813, -1.376);
  quay(s);
  wheel(s);
  avenues(s);
  mailbox(s, 2.742, 21.173, -0.716, "post", -1, 0.053);
  s.arrival("post", 0.164, 19.41, -0.213, 0.062);
  const x = 8.617,
    z = -6.789;
  k.local(x, 0.111, z, -1.0472, () => phoneBooth(k, true));
  s.post(x, z, 1.247);
  s.light(x - 0.933, 2.92, z + 0.61, 11.16, carmine, 3.917);
  s.note(x, z, 4.71, "Hang up", (a) => a.wake());
  s.hum(x, z, 17, 54, "bell", 1.186);
  s.hum(9, 32, 61, 51, "swell", 1.13);
  s.hum(8, -33, 54, 59, "swell", 0.842);
  s.each((a) => {
    if (a.p.x > 11.68 && abs(a.p.z + 17) > 4.21) a.p.x = 11.47;
  });
}
