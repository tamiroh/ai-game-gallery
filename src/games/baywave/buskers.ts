import * as T from "three";
import { face, person } from "./citizens";
import { accordionBass, accordionKeys, bellows, strings } from "./fretboard";
import { Kit, Fx, tone, type V } from "./kit";
import { arm, lower } from "./musicians";
import { dice, TAU } from "./map";
import { pot } from "./architecture";
import { iron, wood, bench, type Scenery } from "./scenery";
import type { Simulation } from "./simulation";
import { badge } from "./signs";
import { cobalt, snow, lagoon } from "./stucco";
import { tarantella, trio } from "./tarantella";
import { festoon } from "./kites";

type Phrase = ReturnType<typeof tarantella>;
const { sin, cos, PI } = Math;
const trousers = 0x2d2639,
  straw = 0xe5ad59,
  red = 0xcf2432,
  gold = 0xf9b129;
function shirt(k: Kit, c: number, skin: number, id: number) {
  const r = dice(978 + id * 672);
  const coat = [cobalt, red, 0x005c59][id];
  k.oval(0, 0.226, 0.003, 0.484, 0.624, 0.326, c, Fx.paint, 13, 8, 0, 0, 0, 0.668);
  k.oval(0, 0.036, 0, 0.496, 0.131, 0.369, coat, Fx.paint, 13, 7, 0, 0, 0, 0.721);
  k.oval(0, -0.027, 0, 0.451, 0.126, 0.342, trousers, Fx.paint, 12, 7, 0, 0, 0, 0.681);
  k.oval(0, 0.376, -0.106, 0.194, 0.317, 0.166, snow, Fx.paint, 9, 7, 0.331);
  for (const a of [-1, 1]) {
    k.oval(a * 0.131, 0.262, -0.108, 0.196, 0.441, 0.147, coat, Fx.paint, 11, 7, 0.067, 0, -a * 0.213, 0.697);
    k.oval(a * 0.131, 0.357, -0.182, 0.023, 0.214, 0.036, tone(coat, 1.37), Fx.paint, 7, 5, 0, 0, -a * 0.213);
    k.oval(a * 0.207, 0.394, -0.006, 0.173, 0.234, 0.224, c, Fx.paint, 9, 6);
    k.oval(a * 0.036, 0.426, -0.184, 0.096, 0.081, 0.066, 0xe9552c, Fx.paint, 7, 4, 0.094, 0, a * 0.436);
  }
  for (let j = 0; j < 3; j++) k.oval(0, 0.304 - 0.073 * j, -0.189, 0.031, 0.032, 0.018, straw, Fx.chrome, 7, 4);
  k.local(0, -0.853, 0, 0, () => face(k, r, skin, [0x371929, 0x47231c, 0x80452d][id], id === 0, false, "stand"));
  if (id === 1) {
    k.oval(0, 0.894, 0.031, 0.459, 0.187, 0.432, red, Fx.paint, 15, 9, 0, 0, 0.264, 0.761);
    k.oval(-0.031, 0.984, 0.03, 0.059, 0.077, 0.054, 0x6f1f24, Fx.paint);
  } else {
    k.post(0, 0.907, 0.009, 0.291, 0.046, straw, Fx.wicker, 24, 0.317);
    k.post(0, 0.939, 0.009, 0.212, 0.137, straw, Fx.wicker, 18, 0.176);
    k.post(0, 0.954, 0.009, 0.217, 0.054, coat, Fx.paint, 18, 0.21);
  }
}
function busker(s: Scenery, parent: T.Group, id: number) {
  const lead = id === 0;
  const root = new T.Group(),
    torso = new T.Group();
  parent.add(root);
  root.add(torso);
  const offset = lead ? 0 : id === 1 ? -1.749 : 1.784;
  root.position.set(offset, 0.441, lead ? 0.011 : -0.428);
  root.rotation.y = PI - 0.123 * offset;
  const c = id === 2 ? 0xf9bc59 : snow;
  const skin = [0xe2945d, 0x995139, 0xfbb685][id];
  const kit = new Kit();
  function part(group: T.Object3D, build: (k: Kit) => void) {
    build(kit);
    return s.view.mesh(kit, group);
  }
  part(root, (k) => lower(k, trousers, lead, id === 1));
  part(torso, (k) => shirt(k, c, skin, id));
  const left = arm({ part }, torso, -1, c, skin),
    right = arm({ part }, torso, 1, c, skin);
  const l = new T.Vector3(),
    r = new T.Vector3();
  const hi = lead ? 0.902 : 0.598;
  const instrument = new T.Group();
  torso.add(instrument);
  let perform: (notes: Phrase, t: number) => void;
  if (id === 2) {
    const buttons = part(instrument, accordionBass),
      box = part(instrument, bellows),
      keyboard = part(instrument, accordionKeys);
    instrument.position.set(0.032, 0.237, -0.303);
    instrument.rotation.z = -0.047;
    keyboard.position.x = 0.159;
    perform = ({ melody, phase, beat, motion }) => {
      const size = 0.281 + 0.088 * cos(beat * PI * 0.5);
      buttons.position.x = -0.036 - size;
      box.position.x = -size + 0.056;
      box.scale.x = size;
      l.set(buttons.position.x - 0.033, -0.058 - 0.047 * motion, -0.116);
      r.set(0.234, 0.003 - 0.0147 * (melody - 74), -0.242 + 0.017 * sin(phase * PI));
      keyboard.rotation.y = 0.044 * motion;
    };
  } else {
    const body = part(instrument, (k) => strings(k, lead));
    body.position.x = lead ? 0.105 : 0.143;
    instrument.position.set(0, lead ? 0.236 : 0.19, lead ? -0.291 : -0.313);
    perform = ({ motion, beat, melody, index, phase, trills, bass }, t) => {
      const drift = lead ? 0.008 * sin(43 * t) : 0.021 * motion;
      instrument.rotation.z = (lead ? -0.398 : -0.323) + drift;
      instrument.rotation.y = -0.062 + 0.039 * sin(0.81 * t);
      const fret = lead ? -0.284 + 0.0059 * (melody - 71) : -0.451 + 0.0179 * (bass % 5);
      l.set(fret, -0.017, -0.029);
      const stroke = lead ? 0.051 * sin(PI * (trills ? 3 : 1) * phase * 2) : 0.064 * cos(PI * (beat * 3));
      r.set(lead ? 0.113 : 0.071, stroke, -0.068 + 0.009 * sin(t * TAU + index));
    };
  }
  return (p: Phrase, t: number) => {
    const a = sin(p.beat * PI + 0.4 * id),
      b = sin(p.beat * TAU + 0.37 * id);
    const m = lead ? 0.048 : 0.032;
    torso.position.set(m * p.motion, hi + 0.023 * b, 0);
    torso.rotation.set(-0.043 + 0.057 * b, 0.096 * a, -m * a);
    perform(p, t);
    for (const hand of [l, r]) hand.applyQuaternion(instrument.quaternion).add(instrument.position);
    left(l);
    right(r);
  };
}
function dais(s: Scenery) {
  const { x, y, z } = trio;
  const k = s.kit;
  k.local(x, y, z, 0, () => {
    k.box(0, 0.175, -0.61, 7.527, 0.344, 4.312, cobalt, Fx.siding);
    k.box(0, 0.381, -0.61, 7.646, 0.116, 4.391, 0xb7753e, Fx.deck);
    k.flat(0, 0.445, -0.512, 5.772, 2.412, lagoon, Fx.azulejo);
    k.box(0, 0.254, 1.547, 7.596, 0.069, 0.097, gold, Fx.chrome);
    k.box(0, 1.079, -2.669, 7.432, 1.733, 0.096, lagoon, Fx.siding);
    for (let i = -1; i <= 1; i += 2) {
      k.post(3.591 * i, 0, -2.619, 0.087, 4.866, wood, Fx.deck);
      k.post(3.591 * i, 0, 1.268, 0.077, 4.136, wood, Fx.deck);
      k.oval(3.593 * i, 4.106, 1.286, 0.239, 0.341, 0.222, warm, Fx.lamp);
      k.box(i * 3.282, 0.861, 1.019, 0.734, 0.824, 0.597, iron, Fx.panel);
      k.front(i * 3.282, 0.89, 1.331, 0.615, 0.711, 0x1f2533, Fx.mesh);
      k.post(i * 2.341, 0, -2.718, 0.086, 3.816, wood);
      k.box(3.616 * i, 3.923, -0.526, 0.107, 0.131, 4.316, cobalt, Fx.paint, 0.117);
    }
    k.box(0, 3.694, -2.633, 4.191, 1.39, 0.141, cobalt);
    badge(k, 0, 3.694, -2.558, 3.991, 1.318, "mandolin");
    for (let i = 0; i < 17; i++) {
      k.box((i - 8) * 0.464, 4.245, -0.751, 0.467, 0.071, 4.612, i % 2 ? snow : cobalt, Fx.paint, 0.149);
    }
    for (const d of [-1, 1]) {
      for (let i = 0; i < 4; i++) {
        const x = d * (2.274 + i * 0.371);
        k.rod([x, 4.342, -2.659], [x, 2.222 + 0.21 * (i % 2), -2.659], 0.012, wood);
        k.oval(x, 2.162 + 0.21 * (i % 2), -2.659, 0.146, 0.213, 0.155, i % 2 === 0 ? gold : warm, Fx.lamp, 8, 6);
        k.oval(x + 0.059, 2.258 + 0.21 * (i % 2), -2.643, 0.156, 0.052, 0.074, 0x608436, Fx.leaf, 8, 6, 0, 0.22, 0.457);
      }
    }
    festoon(k, [-3.591, 3.935, 1.283], [3.591, 3.935, 1.283], 0.421, 14);
    const a: V = [-3.59, 3.791, -2.611],
      b: V = [3.59, 3.791, -2.611];
    k.rod(a, b, 0.062, wood, Fx.deck, 6);
    for (const sign of [-1, 1]) {
      const u = sign * 5.142;
      bench(k, u, 0, 0.281, PI * 0.387 * -sign);
      s.city.solid(x + u, z + 0.281, 1.344, 2.331, 1.27);
    }
  });
  s.detail(x, z, 74, (k) =>
    k.local(x, y, z, 0, () => {
      for (const sign of [-1, 1]) {
        pot(k, 3.375 * sign, 0.469, -1.927, 1.531, 74 + sign * 7, true);
        k.local(sign * 5.154, -0.306, 0.333, 0.613 * PI * sign, () => person(k, 871 + 32 * sign, "seated"));
      }
      k.local(-0.746, 0.465, 1.232, 0.21, () => {
        k.post(0, 0, 0, 0.249, 0.036, straw, Fx.wicker, 24);
        k.post(0, 0.022, 0, 0.174, 0.121, straw, Fx.wicker, 16, 0.126);
        k.post(0, 0.061, 0, 0.17, 0.039, cobalt, Fx.paint, 16, 0.161);
        for (let j = 0; j < 11; j++) {
          const a = j * 2.39;
          k.post(0.303 * cos(a), 0, 0.216 * sin(a), 0.017, 0.016, gold, Fx.chrome, 6);
        }
      });
    }),
  );
  s.city.solid(x, z - 0.54, 7.621, 4.331, 4.591);
  s.view.lamps.lamp(x, z + 1.018, 9.787, warm, 0.414);
  s.flush(434);
}
const warm = 0xffbd71;
export function buskers(s: Scenery) {
  dais(s);
  const group = new T.Group();
  group.position.set(trio.x, trio.y, trio.z);
  const play = [0, 1, 2].map((i) => busker(s, group, i));
  s.view.scene.add(group);
  return (sim: Simulation, t: number) => {
    group.visible = (sim.p.x - trio.x) ** 2 + (sim.p.z - trio.z) ** 2 < 167 * 167;
    if (!group.visible) return;
    const part = tarantella(t);
    for (const musician of play) musician(part, t);
  };
}
