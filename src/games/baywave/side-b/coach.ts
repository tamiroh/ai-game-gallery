import { Fx, Kit } from "../kit";
import { TAU, dice } from "../map";
import { Ink, type Stage, weather } from "./stage";
import { ink, butter, ivory, red, placard, watch } from "./relics";
import { witness } from "./commuters";
import { phoneBooth } from "./telephone";

const { sin, cos, PI } = Math;
const steel = 0x89979b,
  walnut = 0x663138,
  cream = 0xe6bb92,
  blue = 0x1b4165,
  cyan = 0x77e6ee,
  black = 0x121119;
function seat(k: Kit) {
  k.oval(0, 0.462, 0, 0.683, 0.158, 6.673, walnut, Fx.paint, 10, 7, 0, 0, 0, 0.23);
  k.box(0, 0.231, 0, 0.634, 0.462, 6.655, ink);
  k.box(-0.324, 0.834, 0, 0.153, 0.743, 6.644, walnut);
  k.box(-0.296, 1.233, 0, 0.17, 0.073, 6.688, steel, Fx.chrome);
  for (let j = -4; j <= 4; j++) {
    k.oval(0.052, 0.517, j * 0.74, 0.659, 0.127, 0.731, blue, Fx.paint, 10, 6, 0, 0, 0, 0.35);
    k.oval(-0.256, 0.904, j * 0.74, 0.13, 0.691, 0.728, blue, Fx.paint, 9, 6, 0, 0, 0, 0.39);
  }
  for (const d of [-1, 1]) {
    const z = d * 3.392;
    k.box(0, 0.516, z, 0.684, 0.971, 0.112, cream);
    k.box(0, 1.008, z, 0.668, 0.07, 0.11, ink);
    k.post(0.262, 0.02, z, 0.037, 2.646, steel, Fx.chrome);
    k.post(0.262, 0.445, z, 0.051, 0.937, cyan, Fx.paint);
  }
}
function pull(k: Kit) {
  k.post(0, -0.226, 0, 0.017, 0.218, steel, Fx.chrome, 6);
  k.box(0, -0.097, 0, 0.055, 0.196, 0.044, ink);
  k.ring(0, -0.311, 0, 0.094, 0.024, ivory, Fx.paint, 14);
}
function coachWall(s: Stage, sign: number, z: number) {
  const x = 2.116 * sign;
  const k = s.k;
  k.local(x, 0, z, sign < 0 ? 0 : PI, () => {
    k.box(0, 0.626, 0, 0.137, 1.262, 9.231, cream);
    k.box(0, 2.504, 0, 0.137, 0.746, 9.272, cream);
    k.box(0.074, 1.251, 0, 0.17, 0.081, 9.27, steel, Fx.chrome);
    k.box(0.081, 2.188, 0, 0.16, 0.124, 9.27, steel, Fx.chrome);
    for (let i = -1; i <= 1; i++) {
      const z = i * 2.24;
      k.box(0, 1.726, z - 1.107, 0.171, 0.964, 0.139, iron);
      k.box(0, 1.726, z + 1.107, 0.171, 0.964, 0.139, iron);
      k.box(0.078, 1.843, z, 0.061, 0.033, 2.162, steel, Fx.chrome);
      k.box(-0.029, 1.737, z, 0.041, 0.914, 0.032, steel, Fx.chrome);
    }
    for (const d of [-1, 1]) {
      const z = 4.029 * d;
      k.box(-0.037, 1.621, z, 0.115, 2.689, 1.312, ink);
      k.box(0.079, 1.479, z, 0.071, 2.444, 1.154, steel, Ink.grille);
      for (const q of [-1, 1]) {
        k.box(0.12, 1.7, z + q * 0.271, 0.073, 0.969, 0.453, black);
        k.box(0.164, 1.721, z + q * 0.271, 0.034, 0.924, 0.381, 0x421b30, Ink.glass);
      }
      k.box(0.127, 1.32, z, 0.063, 2.664, 0.051, ink);
      k.box(0.122, 2.455, z, 0.111, 0.114, 1.282, red, Ink.luminous);
      k.box(0.149, 1.11, z, 0.068, 0.222, 1.209, blue);
    }
    k.local(0.433, 0, 0, 0, () => seat(k));
    k.box(0.346, 2.243, 0, 0.614, 0.041, 6.683, walnut);
    k.rod([0.654, 2.296, -3.42], [0.654, 2.296, 3.42], 0.043, steel, Fx.chrome);
    k.rod([1.191, 2.482, -3.444], [1.191, 2.482, 3.444], 0.043, steel, Fx.chrome);
  });
  for (let i = -5; i <= 5; i++) {
    const strap = s.draw(0.924 * sign, 2.486, z + i * 0.613, pull);
    s.each(
      (a) => (strap.rotation.z = 0.132 * sin(2.361 * a.t + z * 0.139) + 0.02 * sin(a.t * 4.871 + i) + 0.359 * a.focus),
    );
  }
  const a = Math.round((z + 50) / 9.26);
  const seats = sign === 1 ? [2, -2, -3] : [1, 0, 3, -2];
  for (const j of seats) {
    const i = a * 4 + j + 8;
    const kind = z > 0 ? "paper" : z < -15 ? "flower" : z < -6 ? "hollow" : j === 2 ? "punch" : "paper";
    if ((a + j) % 4 === 0) continue;
    witness(s, 1.633 * sign, 0.05, z + 0.736 * j, -sign * PI * 0.5, i, kind, true);
  }
}
const iron = 0x445765;
function view(s: Stage) {
  const r = dice(7985),
    k = s.k;
  const palette = [0x352035, 0xa14132, 0x203244, 0x653042, 0x95776b];
  for (const d of [-1, 1])
    for (let j = 0; j < 3; j++) {
      const x = d * (13 + j * 28);
      const gap = [8.481, 13, 23][j];
      const width = gap * 18;
      const loop = s.group(x, 0, 0);
      for (let i = 0; i < 18; i++) {
        const z = gap * (i - 9);
        const q = s.group(0, 0, z, 0, loop);
        const h = 2 + r() * 14;
        s.draw(
          0,
          0,
          0,
          (k) => {
            if (j === 0) {
              k.post(0, -6, 0, 0.147, 20, ink);
              k.box(0, 4.86, 0, 2.641, 0.163, 0.217, black);
              k.rod([-0.836, 4.79, 0], [-0.836, 4.79, gap], 0.04, ink);
              k.rod([0.931, 4.79, 0], [0.931, 4.79, gap], 0.04, ink);
              if (i % 3 === 0) k.local(3, -1, 0, -d * PI * 0.5, () => phoneBooth(k));
            } else {
              k.box(0, h * 0.5 - 5, 0, gap * 0.6, h, gap * 0.874, palette[i % 5], Ink.wall);
              k.local(-d * (gap * 0.301), h * 0.5 - 5, 0, -d * PI * 0.5, () => {
                k.front(0, 0, 0, gap * 0.861, h - 0.27, cream, Ink.skyline, 5, 8);
              });
            }
          },
          0,
          q,
        );
        if (j > 0 && (i + j) % 2 === 0) q.rotation.z = PI;
        s.each((a) => {
          const phase = (i * gap + (a.t * 21.347 + width * 4)) % width;
          q.position.z = phase - width * 0.5;
          q.position.y = sin(a.t * 1.041 + i) * 0.423 + (j > 0 && i % 2 === 0 ? 6.526 : 0);
          if (j === 0) q.rotation.z = -d * a.focus * 0.9;
        });
      }
    }
  k.flat(0, -6, 0, 730, 553, 0xa34037, Ink.wet);
  for (let i = -12; i <= 12; i++) {
    const a = (TAU * i) / 25;
    k.post(92 * cos(a), -11, 92 * sin(a), 1.39, 39, ink, Fx.concrete, 6, 1);
  }
  watch(s, 54, 6, -10, 21.377, -PI / 2, 0x9bd4f2);
}
export function coach(s: Stage) {
  const k = s.k;
  s.air = weather({
    source: [1, 0.188, -0.273],
    horizon: 0xfb7734,
    zenith: 0x381638,
    ground: 0x190e24,
    skylight: 0x747994,
    beam: 0xfc4815,
    fog: 0xc73735,
    shimmer: 0.32,
    current: 0.15,
    reach: 89,
    field: 0.179,
    sunSize: 0.141,
    reflection: 0,
    shine: 0.41,
    haze: 0.783,
  });
  s.spawn = { x: 0, z: 11.29, yaw: 0, pitch: 0 };
  s.arrival("orchard", 0, -24, PI, 0.01);
  s.fence(-1.251, -33.22, 1.251, 22.91);
  s.stride = 0.652;
  s.steps = "hush";
  k.flat(0, 0, -5, 4.523, 55.81, 0x736762, Ink.wet);
  k.box(0, 2.884, -5, 4.574, 0.271, 56, cream, Ink.ceiling);
  for (const x of [-0.58, 0.58]) {
    k.box(x, 2.695, -5, 0.241, 0.103, 55, ivory, Ink.neon);
    k.box(x * 1.84, 2.708, -5, 0.247, 0.113, 55, iron, Fx.paint);
    k.flat(x, 0.009, -5, 0.03, 55, cream);
  }
  for (let i = -3; i < 3; i++) {
    const z = i * 9.28;
    for (const d of [-1, 1]) coachWall(s, d, z);
    for (const q of [-1, 1])
      s.light(0.08, 2.428, z + 2.573 * q, 7.97, i < -1 ? 0xff966c : i > 0 ? 0xffdaa3 : 0x9ad3b9, 1.67, 0.261);
    if (i % 2 !== 0) {
      for (const d of [-1, 1]) k.box(d * 1.441, 1.416, z - 4.644, 1.508, 3.054, 0.231, iron, Fx.panel);
      k.box(0, 2.656, z - 4.644, 4.441, 0.466, 0.293, blue);
      placard(
        s,
        0,
        2.582,
        z - 4.482,
        1.863,
        0.344,
        0,
        i === 1 ? "S U N S E T" : i === -1 ? "M I S S I N G" : "F L O W E R S",
        "",
        i === 1 ? butter : 0xfa4543,
        black,
      );
    }
  }
  k.box(0, 1.41, 23, 4.631, 2.912, 0.461, ink);
  k.local(0, 1.253, 22.73, PI, () => k.front(0, 0, 0, 1.548, 2.445, cyan, Ink.portal));
  placard(s, 0, 2.604, 22.393, 2.321, 0.326, PI, "P L A T F O R M", "", cold, ink);
  k.box(0, 1.238, -32.49, 1.494, 2.487, 0.194, 0xffc574, Ink.luminous);
  s.door(0, 22, 1.48, "platform");
  s.door(0, -32, 1.56, "orchard");
  s.hum(1, 0, 78, 45, "motor", 1.675);
  s.hum(-1, 18, 19, 62, "reed", 0.953);
  s.hum(0, -27, 26, 66, "breath", 1.477);
  s.flush();
  view(s);
  let tick = 0;
  s.each((a) => {
    const n = Math.floor(1.311 * a.t);
    if (tick < n) {
      tick = n;
      a.sound("bump", a.p.x - 1, a.p.z, 1.481 + 0.169 * sin(a.t), 0.423);
      a.sound("clack", a.p.x + 1, a.p.z - 4, 0.541, 0.493);
    }
  });
}
const cold = 0xc1f2af;
