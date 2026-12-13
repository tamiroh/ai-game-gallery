import { type Scenery, cream } from "./scenery";
import { Kit, Fx } from "./kit";
import { clamp } from "./map";
import type { Simulation } from "./simulation";
import type { Grounds } from "./grounds";

const span = 2.773,
  len = 10.49,
  count = 22,
  edge = count * span * 0.5,
  base = 1289.1;
const centers = [1687.021, 1832.979];
export const pathsOfKeys = centers.map((x) => ({ x, z: base, w: edge * 2, d: len }));
const tones = [0, 2, 4, 5, 7, 9, 11];
const deep = 0x20273f,
  brass = 0xf8ad44,
  aqua = 0x34cbbc;
const keys = centers.flatMap((x) =>
  Array.from({ length: count }, (_, i) => {
    const dx = x + (i + 0.5) * span - edge,
      code = 48 + Math.floor(i / 7) * 12 + tones[i % 7];
    const white = { x: dx, z: base, w: span - 0.071, d: len, code, black: false };
    const sharp = i < count - 1 && i % 7 !== 2 && i % 7 !== 6;
    return sharp
      ? [
          white,
          { x: dx + span * 0.5, z: base - len * 0.217, w: span * 0.534, d: len * 0.561, code: code + 1, black: true },
        ]
      : [white];
  }).flat(),
);
const makeNote = (k: Kit, c: number) => {
  k.oval(-0.147, 0.143, 0.001, 0.391, 0.265, 0.231, c, Fx.neon, 12, 7, 0, 0, 0.311);
  k.rod([0, 0.158, 0], [0, 0.938, 0], 0.041, c, Fx.neon, 8);
  k.rod([0, 0.931, 0], [0.246, 0.746, 0], 0.077, c, Fx.neon, 7, 0.061);
  k.rod([0.246, 0.746, 0], [0.203, 0.517, 0], 0.061, c, Fx.neon, 7, 0.017);
};
function spark(s: Scenery, i: number) {
  const k = new Kit();
  k.flat(0, 0, 0, 1, 1, i % 2 ? 0x55ffee : 0xffb965, Fx.neon);
  const tile = s.view.mesh(k);
  tile.layers.disable(1);
  makeNote(k, i % 2 ? 0xffd274 : 0x58fff1);
  const note = s.view.mesh(k);
  note.layers.disable(1);
  tile.visible = note.visible = false;
  return { note, tile, at: -4, key: keys[0] };
}
export function keywalk(s: Scenery, g: Grounds) {
  const kit = s.kit;
  for (const x of centers) {
    kit.flat(x, 0.061, base, edge * 2 + 0.546, len + 0.721, deep, Fx.tile);
    for (const sign of [-1, 1]) {
      kit.flat(x, 0.074, base + sign * (len * 0.5 + 0.217), edge * 2 + 0.417, 0.193, brass, Fx.lamp);
      for (const a of [-1, 1])
        g.board(x + a * (edge + 1.973), base + sign * 6.613, "piano", sign > 0 ? Math.PI : 0, 3.736, deep, 1.748);
    }
  }
  for (const q of keys) {
    kit.flat(q.x, q.black ? 0.092 : 0.073, q.z, q.w, q.d, q.black ? deep : cream, Fx.acrylic);
    if (q.black) {
      kit.flat(q.x, 0.102, q.z + q.d * 0.5 - 0.083, q.w, 0.167, aqua);
    } else if (q.code % 12 === 0) kit.post(q.x, 0.093, q.z + 3.713, 0.292, 0.019, brass, Fx.chrome, 10);
  }
  s.flush(552, false);
  const particles = Array.from({ length: 8 }, (_, i) => spark(s, i));
  let last = -1;
  const instrument = {
    strike: 0,
    pitch: 60,
    tick: (time: number, sim: Simulation) => {
      const { x, z } = sim.p;
      const near = Math.abs(z - base) <= len * 0.5 && !sim.flying && !sim.afloat && sim.trip === "none";
      let id = -1;
      if (near) {
        for (let j = 0; j < keys.length; j++) {
          const key = keys[j];
          if (Math.abs(x - key.x) < key.w * 0.5 + 0.038 && Math.abs(z - key.z) <= key.d * 0.5 && (key.black || id < 0))
            id = j;
        }
      }
      if (id !== last && id >= 0) {
        const key = keys[id];
        instrument.strike++;
        instrument.pitch = key.code;
        const burst = particles[instrument.strike % particles.length];
        burst.key = key;
        burst.at = time;
      }
      last = id;
      for (const burst of particles) {
        const t = time - burst.at;
        const { key, note, tile } = burst;
        const stay = keys[id] === key && burst === particles[instrument.strike % particles.length];
        note.visible = t >= 0 && t < 1.176;
        tile.visible = t >= 0 && (stay || t < 0.687);
        if (tile.visible) {
          tile.position.set(key.x, key.black ? 0.121 : 0.087, key.z);
          tile.scale.set(key.w, 1, key.d * (stay ? 1 : clamp(1 - t / 0.687)));
        }
        if (note.visible) {
          note.position.set(key.x + 0.512 * Math.sin(t * 3.7), 1.093 + t * 2.846, key.z + Math.sin(3 * t));
          note.scale.setScalar(Math.sin((t * Math.PI) / 1.176) ** 0.419);
          note.rotation.set(0.02, -sim.yaw + Math.PI, 0.316 * Math.cos(t * 7.276), "YXZ");
        }
      }
    },
  };
  return instrument;
}
