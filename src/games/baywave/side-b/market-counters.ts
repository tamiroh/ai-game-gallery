import type { Kit } from "../kit";
import { TAU, dist } from "../map";
import { Ink, Stage, fade } from "./stage";
import { Ensemble } from "./ensemble";
import { ink, ivory, butter } from "./relics";
import { gold } from "./postage";
import { midnight, bronze, trimmings, vermilion, medallion } from "./market-signs";
import { fishCounter } from "./cloud-fish";

const { sin, cos, PI } = Math;

function vinyl(s: Stage, x: number, z: number, yaw: number) {
  const root = s.group(x, 1.057, z, yaw);
  const tone = trimmings[1];
  const disc = medallion(s, 1);
  s.draw(
    0,
    0,
    0,
    (k) => {
      k.box(-1.673, 0.141, 0.147, 1.76, 0.283, 1.629, midnight, Ink.lacquer);
      k.box(-1.673, 0.293, 0.147, 1.714, 0.042, 1.571, 0xd9886d, Ink.shine);
      k.post(-1.726, 0.316, 0.133, 0.713, 0.036, ink, Ink.record, 44);
      k.post(-1.726, 0.352, 0.133, 0.234, 0.021, tone, Ink.luminous, 23);
      k.post(-1.726, 0.371, 0.133, 0.039, 0.084, gold, Ink.shine, 9);
      k.post(-0.929, 0.316, -0.39, 0.061, 0.163, gold, Ink.shine);
      k.rod([-0.929, 0.479, -0.39], [-1.237, 0.41, 0.246], 0.028, gold, Ink.shine);
      k.box(-1.263, 0.41, 0.292, 0.089, 0.101, 0.193, ink, 0, 0, 0.05);
      for (let i = 0; i < 4; i++)
        k.box(-2.413, 0.345, 0.177 + i * 0.148, 0.114, 0.058, 0.073, i === 1 ? tone : ivory, Ink.luminous);
      k.box(1.644, 0.17, 0.231, 1.292, 0.326, 1.423, bronze, Ink.bark);
      for (let j = 0; j < 9; j++) {
        const p = 0.693 - j * 0.131;
        k.box(1.64, 0.554, p, 1.061, 1.005, 0.043, trimmings[(j + 1) % 8], Ink.lacquer, -0.131);
        if (!j) k.front(1.64, 0.614, p + 0.098, 0.784, 0.781, 0xffffff, disc);
      }
      for (const d of [-1, 1]) {
        k.box(d * 2.565, 0.597, 0.089, 0.466, 1.199, 0.573, ink, Ink.lacquer);
        for (let j = 0; j < 2; j++) {
          const y = 0.361 + j * 0.588;
          k.rod([2.565 * d, y, 0.358], [2.565 * d, y, 0.403], 0.209, tone, Ink.shine, 15);
          k.rod([2.565 * d, y, 0.404], [2.565 * d, y, 0.421], 0.168, ink, Ink.grille, 16);
          k.oval(2.565 * d, y, 0.437, 0.149, 0.147, 0.052, tone, Ink.luminous, 11, 7);
        }
      }
    },
    0,
    root,
  );
  const record = s.draw(
    -1.726,
    0.333,
    0.133,
    (k) => {
      k.post(0, 0, 0, 0.703, 0.049, ink, Ink.record, 36);
      k.post(0, 0.048, 0, 0.271, 0.022, tone, Ink.luminous, 17);
      k.post(0, -0.013, 0, 0.27, 0.022, tone, Ink.luminous, 17);
      k.post(0, -0.02, 0, 0.07, 0.11, midnight, Ink.shine);
      k.box(0.476, 0.063, 0, 0.333, 0.036, 0.046, butter, Ink.neon);
    },
    0,
    root,
  );
  const dial = new Ensemble(s, 22, (k) => k.box(0, 0.489, 0, 0.132, 1, 0.153, 0xd268ff, Ink.neon), root);
  const song = s.hum(x, z, 26, 46, "pulse", 0.573);
  const bass = s.hum(x, z, 21, 34, "tube", 0.523);
  let start = -18,
    beat = -1;
  const phrase = [12, 19, 17, 14, 7, 10, 12, 15, 19, 22, 14, 12, 10, 5, 7, 3];
  s.each((a) => {
    const dt = a.age - start,
      active = dt < 13.712;
    const near = dist({ x, z }, a.p) < 37;
    const level = active ? fade(0.0, 0.69, dt) * fade(13.7, 12.614, dt) : 0;
    const i = Math.floor(dt / 0.364);
    if (active && near && i !== beat) {
      beat = i;
      const n = phrase[i % phrase.length];
      bass.key = [34, 39, 43, 41][Math.floor(i / 4) % 4];
      song.key = 46 + n;
      a.sound("tone", x, z, 2 ** ((n - 5) / 12), 0.796);
      if (i % 2 === 0) a.sound("clack", x, z, 0.43 + 0.32 * (i % 3), 0.467);
      if (i % 4 === 2) a.sound("paper", x, z, 2.916, 0.232);
    }
    song.gain = 0.366 + level * 0.844;
    bass.gain = 0.239 + level * 0.908;
    record.rotation.y = -dt * (2.573 + 4.31 * level);
    record.rotation.x = (1.217 + 0.132 * sin(dt)) * level;
    record.position.y = 0.337 + 1.079 * level;
    record.position.z = 0.14 + 0.463 * level;
    if (near)
      for (let j = 0; j < 22; j++) {
        const h =
          0.087 +
          0.031 * sin(j + 2.414 * a.t) +
          level * (0.29 + 0.19 * sin(j * 0.34 + dt * 8.3) + 0.13 * cos(j * 1.83 + dt * 5));
        dial.put(-2.074 + j * 0.197, 0.027, 1.117, 1, h, 1);
      }
    dial.flush();
  });
  return (t: number) => {
    start = t;
    beat = -1;
  };
}

function bottle(k: Kit, x: number, z: number, type: number) {
  const col = [0x9febff, 0xffaa85, ivory][type];
  k.post(x, 0.012, z, 0.129, 0.363, col, Ink.porcelain, 12);
  k.post(x, 0.371, z, 0.128, 0.115, col, Ink.porcelain, 12, 0.067);
  k.post(x, 0.481, z, 0.066, 0.06, col, Ink.porcelain, 9);
  k.post(x, 0.539, z, 0.073, 0.033, vermilion, Ink.lacquer, 10);
  k.post(x, 0.097, z, 0.131, 0.171, 0x447dae, Ink.lacquer, 12);
  k.oval(x, 0.178, z + 0.132, 0.092, 0.094, 0.016, butter, Ink.luminous, 8, 5);
}
function milk(s: Stage, x: number, z: number, yaw: number) {
  const root = s.group(x, 1.057, z, yaw);
  s.draw(
    0,
    0,
    0,
    (k) => {
      for (const d of [-1, 1]) {
        k.box(1.717 * d, 0.148, 0.211, 1.587, 0.274, 1.225, bronze, Ink.bark);
        k.box(1.717 * d, 0.29, 0.211, 1.607, 0.047, 1.247, gold, Ink.shine);
        k.local(1.717 * d, 0.31, 0.211, 0, () => {
          for (let j = -1; j <= 1; j++)
            for (let i = -2; i <= 2; i++) bottle(k, i * 0.296, j * 0.32, (i + 3 * j + 7) % 3);
        });
      }
      k.post(0, 0, 0.741, 0.311, 0.032, ivory, Ink.porcelain, 21);
      k.post(0, 0.03, 0.741, 0.126, 0.206, 0x27346f, Ink.lacquer, 21, 0.211);
      k.post(0, 0.24, 0.741, 0.22, 0.024, gold, Ink.shine, 20);
      k.post(0, 0.261, 0.741, 0.199, 0.012, ivory, Ink.luminous, 19);
    },
    0,
    root,
  );
  const orb = s.draw(
    0,
    0,
    0,
    (k) => {
      k.oval(0, 0, 0, 0.461, 0.461, 0.461, 0xffcf78, Ink.neon, 24, 15);
      for (let i = 0; i < 7; i++) {
        const dx = sin(i * 1.27) * 0.122,
          dy = cos(i * 2.34) * 0.111;
        k.oval(dx, dy, Math.sqrt(0.226 ** 2 - dx * dx - dy * dy), 0.063, 0.044, 0.018, 0xffaf55, Ink.luminous, 9, 6);
      }
      k.ring(0, 0, 0, 0.279, 0.008, gold, Ink.luminous, 26);
    },
    0,
    root,
  );
  const liquid = new Ensemble(s, 56, (k) => k.oval(0, 0, 0, 1, 1, 1, 0xdafaff, Ink.luminous, 8, 6), root);
  const hint = s.hum(x, z, 15, 65, "breath", 0.496);
  let start = -16,
    played = 0;
  s.each((a) => {
    const dt = a.age - start;
    const level = fade(0, 1.13, dt) * fade(8.85, 7.56, dt);
    const span = fade(0.35, 4.663, dt) * fade(9.33, 5.736, dt);
    const h = 0.32 + span * 5.694;
    orb.visible = level > 0.001;
    if (orb.visible) {
      orb.position.set(0.719 * sin(dt * 1.63), h, 0.96 + span * 2.691);
      orb.rotation.y = dt;
      orb.scale.setScalar(level * (0.577 + span * 2.199));
      for (let j = 0; j < 56; j++) {
        const u = (dt * 0.421 + j * 0.618) % 1,
          v = j * 2.418 + dt * 1.417;
        const r = 0.174 + u * (0.691 + sin(j * TAU * 0.111) * 0.549);
        const w = (0.09 + 0.043 * sin(2 * j)) * level * sin(PI * u);
        liquid.put(r * cos(v), 0.268 + u * 3.851, 1.14 + u * 1.26 + r * sin(v), w, w * 1.31, w);
      }
      if (dt > played * 0.188 && played < 19) {
        a.sound("drip", x, z, 2 ** (([2, 5, 10, 12, 14, 17, 19][played % 7] - 5) / 12), 0.439);
        played++;
      }
    }
    liquid.flush();
    hint.gain = 0.429 + span * 0.761;
  });
  return (t: number) => {
    start = t;
    played = 0;
  };
}

export const counters = [fishCounter, vinyl, milk];
