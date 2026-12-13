import * as T from "three";
import { Fx, Kit, tone, type V } from "./kit";
import { foundry, keyX, melody, impact, pitches } from "./machine";
import { TAU } from "./map";
import type { Scenery } from "./scenery";
import type { Simulation } from "./simulation";
import { cream } from "./scenery";
import { badge } from "./signs";

const edge = 0xffcf5e,
  brass = 0xc88738,
  copper = 0xbf5b22,
  navy = 0x282443,
  plum = 0x66323a;
const orange = 0xff7132,
  ocean = 0x2debeb,
  scarlet = 0xbc3628,
  linen = 0xffeeb2;
const spectrum = [
  0xff4b54, 0xff6736, 0xf9b524, 0xede132, 0x93db3a, 0x3ed578, 0x11c8d2, 0x298ce4, 0x7c5cf7, 0xcd48d8, 0xf75189,
];
function gear(k: Kit, r: number, n: number, c: number) {
  const bar = r * 0.084;
  const thick = Math.min(0.61, bar * 1.614);
  const spoke = (i: number, d: number, z: number): V => [Math.cos((i * TAU) / n) * d, Math.sin((i * TAU) / n) * d, z];
  for (let i = 0; i < n; i++) {
    const a = (i * TAU) / n;
    const tooth = r + bar * 0.355;
    k.box(tooth * Math.cos(a), tooth * Math.sin(a), 0, bar * 1.433, (2.93 * r) / n, thick, c, Fx.chrome, 0, 0, a);
    for (const d of [0, 0.16]) {
      const rad = r * (0.926 - d * 0.863);
      k.rod(
        spoke(i, rad, 0),
        spoke(i + 1, rad, 0),
        r * (d ? 0.043 : 0.119),
        d ? edge : c,
        Fx.chrome,
        8,
        r * (d ? 0.043 : 0.119),
        false,
      );
    }
    if (i % 4 === 0) {
      k.box(
        r * 0.532 * Math.cos(a),
        r * 0.532 * Math.sin(a),
        0,
        r * 0.791,
        bar * 1.73,
        thick * 0.823,
        c,
        Fx.chrome,
        0,
        0,
        a,
      );
      k.rod(spoke(i, r * 0.932, 0), spoke(i, r * 0.932, bar * 1.741), bar * 0.417, linen, Fx.lamp, 7);
    }
  }
  k.rod([0, 0, -thick], [0, 0, thick], r * 0.223, brass, Fx.chrome, 20);
  k.rod([0, 0, thick * 0.911], [0, 0, thick * 1.31], r * 0.161, navy, Fx.chrome, 8);
}
function barrel(k: Kit) {
  const r = 4.46;
  k.rod([-12.377, 0, 0], [12.377, 0, 0], r, 0x7c3226, Fx.deck, 64);
  for (const side of [-1, 1]) {
    for (const [offset, radius, width, c] of [
      [11.794, r + 0.231, 0.597, brass],
      [12.213, r + 0.342, 0.296, edge],
      [12.334, r - 0.18, 0.527, copper],
      [12.619, 2.16, 0.477, brass],
      [12.856, 1.31, 0.8, plum],
      [13.477, 0.882, 2.19, brass],
    ]) {
      k.rod([(offset - width * 0.5) * side, 0, 0], [(offset + width * 0.5) * side, 0, 0], radius, c, Fx.chrome, 40);
    }
  }
  for (let i = 0; i < 24; i++) {
    const a = (i * TAU) / 24;
    const p: V = [0, r * Math.sin(a), r * Math.cos(a)];
    k.box(0, p[1], p[2], 23.16, 0.079, 0.073, copper, Fx.chrome, -a);
    for (const side of [-1, 1]) {
      k.oval(side * 11.791, p[1] * 1.053, p[2] * 1.053, 0.219, 0.31, 0.31, linen, Fx.lamp, 7, 4);
    }
  }
  for (let i = 0; i < pitches.length; i++) {
    const x = keyX(i);
    k.rod([x - 0.59, 0, 0], [x + 0.59, 0, 0], r + 0.032, brass, Fx.chrome, 48);
    for (const d of [-1, 1]) {
      k.rod([x + d * 0.708 - 0.048, 0, 0], [x + d * 0.708 + 0.048, 0, 0], r + 0.07, edge, Fx.chrome, 48);
    }
  }
  melody.forEach((line, j) => {
    for (const [at, i] of line) {
      const a = (TAU * at) / 8;
      const y = Math.sin(a),
        z = Math.cos(a),
        x = keyX(i) + 0.338 * (1 - 2 * j);
      k.rod([x, y * r, z * r], [x, y * (r + 0.522), z * (r + 0.522)], 0.243, navy, Fx.chrome, 10, 0.186);
      k.oval(x, y * (r + 0.551), z * (r + 0.551), 0.383, 0.486, 0.491, j ? ocean : orange, Fx.lamp, 10, 6);
    }
  });
}

function resonators(k: Kit) {
  k.box(0, 0.561, 0, 43.87, 1.126, 24.13, 0x6a3832, Fx.deck);
  k.box(0, 1.163, 0, 44.17, 0.235, 24.45, edge, Fx.chrome);
  k.box(0, 1.331, 0, 44.11, 0.133, 24.37, plum, Fx.deck);
  for (let i = 0; i < 41; i++) {
    const x = i - 20,
      h = 13.81 + 10.971 * Math.exp(-x * x * 0.018) + 3.57 * Math.cos(x * 0.453);
    k.post(x, 1.371, -10.172, 0.483, h, i % 4 === 0 ? 0xf4c862 : brass, Fx.chrome, 14);
    k.post(x, 1.371 + h, -10.172, 0.561, 0.242, edge, Fx.chrome, 14);
    k.front(x, h - 0.354, -9.688, 0.471 * 0.92, 2.14, navy, Fx.glass);
    k.oval(x, h + 0.202, -9.597, 0.214, 0.234, 0.133, 0xf6bf51, Fx.lamp, 8, 6);
    for (const y of [2.47, 8.644, h - 2.431]) k.post(x, y, -10.172, 0.517, 0.081, copper, Fx.chrome, 12);
  }
  for (const s of [-1, 1]) {
    const x = 13.832 * s;
    k.box(x, 6.531, -3.411, 1.129, 11.367, 2.551, plum, Fx.deck);
    k.box(x, 8.478, -3.382, 1.611, 5.791, 2.141, navy, Fx.panel);
    k.box(x, 10.042, -3.43, 1.826, 0.407, 3.073, edge, Fx.chrome);
    for (const b of [-1, 1])
      k.rod([x, 1.416, -3.533 + b * 4.713], [x, 9.679, -3.416], 0.529, copper, Fx.chrome, 9, 0.311);
    k.box(x, 2.66, 2.39, 1.084, 2.433, 18.14, scarlet, Fx.panel);
    for (const high of [12.4, 14.683, 16.966]) {
      const curve = new T.CatmullRomCurve3([
        new T.Vector3(12.818 * s, high, -7.61),
        new T.Vector3(15.851 * s, high + 1, -6.672),
        new T.Vector3(17.389 * s, high + 0.535, -3.131),
        new T.Vector3(17.515 * s, high - 0.637, 0.664),
        new T.Vector3(15.279 * s, high - 1, 1.447),
      ]);
      k.tube(curve, () => 0.328, brass, Fx.chrome, 23, 11);
    }
    k.box(s * 17.322, 3.132, 3, 6.7, 3.23, 9.32, 0x144253, Fx.panel);
    k.box(s * 17.322, 4.697, 3, 6.92, 0.294, 9.7, edge, Fx.chrome);
    for (let j = 0; j < 6; j++) {
      const q = (14.437 + j * 1.131) * s;
      const h = 4.992 + j * 0.397;
      k.post(q, 4.783, 3.61, 0.374, h, navy, Fx.chrome, 10);
      k.post(q, 4.783 + h, 3.61, 0.389, 0.213, edge, Fx.lamp, 10);
      k.post(q, 4.783 + h + 0.21, 3.61, 0.387, 0.481, brass, Fx.chrome, 10, 0.612);
    }
    for (let j = 0; j < 2; j++) {
      const q = (15.437 + j * 3.269) * s;
      k.post(q, 1.48, 10.081, 0.131, 3.58, brass, Fx.chrome);
      k.post(q, 1.479, 10.081, 0.921, 0.113, navy, Fx.chrome, 12);
      const y = 4.374 + j * 0.684;
      k.rod([q, y, 9.524], [q, y, 11.768], 1.76, j ? 0xc43841 : 0x1da7ad, Fx.paint, 24);
      k.rod([q, y, 11.694], [q, y, 11.811], 1.87, edge, Fx.chrome, 24);
      k.rod([q, y, 11.739], [q, y, 11.839], 1.662, 0xf2d3a6, Fx.paint, 24);
      k.rod([q, y, 11.796], [q, y, 11.847], 0.464, 0x744050, Fx.paint, 16);
      for (let i = 0; i < 14; i++) {
        const u = q + 1.78 * Math.cos((i * TAU) / 14),
          v = y + 1.78 * Math.sin((i * TAU) / 14);
        k.rod([u, v, 9.516], [u, v, 11.931], 0.081, brass, Fx.chrome, 5);
      }
    }
  }
  for (let i = 0; i < pitches.length; i++) {
    const x = keyX(i),
      h = 2.23 - 0.12 * i;
    k.post(x, 1.471, 7.721, 0.58, h, brass, Fx.chrome, 12);
    k.post(x, 1.456, 7.721, 0.671, 0.327, navy, Fx.paint, 12);
    k.rod([x, 1.544, 5.847], [x, 1.544, 10.534], 0.782, 0x924332, Fx.deck, 10);
    k.rod([x, 1.943, 10.44], [x, 1.943, 11.159], 0.921, edge, Fx.chrome, 16);
    k.rod([x, 1.943, 11.159], [x, 1.943, 11.271], 0.746, navy, Fx.paint, 16);
    k.rod([x, 1.943, 11.253], [x, 1.943, 11.294], 0.648, spectrum[i], Fx.lamp, 16);
    for (const d of [-1, 1]) {
      k.post(x + d * 0.767, 1.432, 9.169, 0.211, 2.626, brass, Fx.chrome);
      k.post(x + d * 0.767, 1.432, 4.293, 0.238, 5.191, copper, Fx.chrome);
    }
    k.post(x, 1.467, 2.471, 0.691, 5.271, plum, Fx.paint, 10);
    k.post(x, 1.502, 2.477, 0.374, 5.828, goldPin(i), Fx.chrome, 10);
  }
  for (let j = 0; j < 77; j++)
    k.oval(j * 0.544 - 20.672, 0.761, 12.077, 0.161, 0.177, 0.131, warmLed(j), Fx.lamp, 6, 4);
  k.box(0, 18.221, -8.919, 16.73, 6.117, 0.641, edge, Fx.chrome);
  badge(k, 0, 18.231, -8.447, 16.371, 5.764, "brass");
}
const goldPin = (i: number) => tone(brass, 0.719 + (i % 3) * 0.19);
const warmLed = (i: number) => (i % 2 === 1 ? cream : 0xffb833);

export function automaton(s: Scenery) {
  const show = new T.Group(),
    k = new Kit();
  show.position.set(foundry.x, 0, foundry.z);
  s.view.scene.add(show);
  const attach = (x: number, y: number, z: number) => {
    const mesh = s.view.mesh(k, show);
    mesh.position.set(x, y, z);
    return mesh;
  };
  resonators(k);
  attach(0, 0, 0);
  barrel(k);
  const cylinder = attach(0, 9.631, -4.117);
  const gears: { mesh: T.Mesh; ratio: number }[] = [];
  const beaters: { mesh: T.Mesh; sign: number; snare: boolean }[] = [];
  for (const sign of [-1, 1]) {
    for (const [x, y, size, n, d] of [
      [17.54, 13.18, 3.645, 24, 1],
      [13.814, 17.823, 2.014, 12, -2],
      [18.13, 19.004, 2.097, 16, 1.5],
    ]) {
      gear(k, size, n, d === 1 ? brass : d < 0 ? copper : 0xe7af54);
      const mesh = attach(x * sign, y, 2.079);
      gears.push({ mesh, ratio: d * sign });
    }
    for (let i = 0; i < 2; i++) {
      const c = i ? scarlet : ocean;
      k.rod([0, 0, 0], [0, 2.117, -0.481], 0.117, navy, Fx.chrome, 8, 0.091);
      k.oval(0, 2.111, -0.531, 0.729, 0.759, 0.756, c, Fx.paint, 14, 9);
      k.oval(0, 0, 0, 0.584, 0.584, 0.584, brass, Fx.chrome, 8, 6);
      const x = (15.437 + i * 3.269) * sign;
      const y = 2.263 + i * 0.684;
      beaters.push({ mesh: attach(x, y, 12.751), snare: i === 1, sign });
      k.post(x, 0, 12.751, 0.193, y, navy, Fx.panel);
    }
  }
  attach(0, 0, 0);
  const voices = [0, 1].map((j) => {
    const z = j ? 4.619 : 9.13,
      y = j ? 6.981 : 4.079;
    const keys = pitches.map((_, i) => {
      const d = 4.329 - i * 0.086;
      const c = spectrum[i];
      k.oval(0, 0, 0, 1.973, 0.584, d, tone(c, j ? 0.714 : 1), Fx.paint, 12, 7, 0, 0, 0, 0.272);
      k.box(0, -0.302, 0, 1.882, 0.172, d * 0.976, brass, Fx.chrome);
      k.box(0, -0.203, d * 0.499, 1.72, 0.093, 0.068, c, Fx.lamp);
      for (const s of [-1, 1]) {
        k.post(0, 0.267, s * d * 0.369, 0.094, 0.083, plum, Fx.chrome);
        k.oval(0, 0.347, s * d * 0.369, 0.181, 0.119, 0.161, edge, Fx.chrome, 6, 4);
      }
      return attach(keyX(i), y, z);
    });
    const ballColor = j ? 0x25e9ec : 0xff6113;
    const radius = j ? 0.68 : 0.783;
    k.oval(0, 0, 0, radius * 2, radius * 2, radius * 2, ballColor, Fx.marble, 32, 21);
    k.post(0, -0.094, 0, radius + 0.004, 0.188, cream, Fx.lamp, 32);
    for (const s of [-1, 1]) {
      k.post(0, 0.131 * s - 0.018, 0, radius - 0.003, 0.036, navy, Fx.chrome, 32);
      k.post(0, s * radius * 0.965 - 0.037, 0, 0.234, 0.081, linen, Fx.lamp, 16);
    }
    const ball = attach(0, y, z);
    const markers = Array.from({ length: 2 }, () => {
      k.post(0, 0, 0, 0.681, 0.124, ballColor, Fx.lamp, 20);
      return attach(0, y, z);
    });
    const ring = (color: number, large: boolean) => {
      for (let i = 0; i < 21; i++) {
        const a = (i * TAU) / 21;
        const r = large ? 1.221 : 0.917;
        k.oval(
          r * Math.cos(a),
          r * Math.sin(a) * 0.584,
          r * Math.sin(a) * 0.811,
          0.18,
          0.194,
          0.18,
          color,
          Fx.lamp,
          6,
          4,
        );
      }
      return attach(0, y, z);
    };
    return { ball, keys, z, y, radius, markers, halo: ring(cream, false), sparks: ring(ballColor, true) };
  });
  return (sim: Simulation, time: number) => {
    const p = sim.p;
    show.visible = Math.abs(p.x - foundry.x) < 142 && Math.abs(p.z - foundry.z) < 154 && !sim.flying;
    if (!show.visible) return;
    cylinder.rotation.x = (time * TAU) / 8;
    for (const gear of gears) gear.mesh.rotation.z = ((time * TAU) / 4) * gear.ratio;
    for (const { mesh, sign, snare } of beaters) {
      const period = snare ? 1 : 0.5;
      const phase = (time + (snare ? 0.5 : 0)) / period;
      const q = Math.abs(phase - Math.round(phase));
      mesh.rotation.x = 0.069 + 0.552 * (1 - Math.exp(-q * 13.166)) + 0.033 * sign * Math.sin(time * TAU * 2);
    }
    voices.forEach(({ ball, keys, y, z, radius, halo, sparks, markers }, i) => {
      const { from, to, x, rebound, strike, elapsed } = impact(time, i);
      for (let j = 0; j < keys.length; j++) keys[j].position.y = y - (from === j ? strike * 0.266 : 0);
      ball.position.set(x, y + radius + 0.291 + rebound - 0.266 * strike, z);
      ball.rotation.set(-time * 4.387, time * 1.34, x * -1.115);
      const u = elapsed / 0.377;
      markers[0].position.set(keyX(from), y + 0.278 - 0.266 * strike, z);
      markers[1].position.set(keyX(to), y + 0.298, z);
      markers[0].scale.setScalar(0.483 + 0.545 * Math.exp(-u * 3.617));
      markers[1].scale.setScalar(0.317);
      for (const part of [halo, sparks]) {
        part.visible = u < 1;
        part.position.set(keyX(from), y + 0.388 + 2.11 * u, z);
        const size = part === halo ? 0.616 + u : 0.866 + u;
        part.scale.set(size, Math.max(0.007, 0.547 - u * 0.542), size);
        part.rotation.y = time * 1.99;
      }
    });
  };
}
