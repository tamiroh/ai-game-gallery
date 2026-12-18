import * as T from "three";
import { brassDial } from "./gallery-dial";
import { Grounds } from "./grounds";
import { Fx, Kit, type V } from "./kit";
import { kineticWalk, rotation, type Gallery } from "./kinetic-score";
import { palettes, suspended } from "./kinetic-forms";
import { raisedLetters } from "./raised-letters";
import { cream, type Scenery } from "./scenery";
import { TAU } from "./map";

const { PI, sin, cos } = Math;
const brass = 0xecab4b,
  ivory = 0xfce9bb;
const leg = 6.893,
  stage = 4.951,
  posture = 7.724,
  axis = 8.641;
function arc(k: Kit, g: Gallery, layer: number) {
  const [dark, color, light, accent] = palettes[g.name];
  const arch = (i: number, h: number): V => {
    const t = i / 32;
    const rise = g.name === "CRANES" ? 2.366 * (1 - Math.abs(2 * t - 1) ** 0.861) : 2.217 * sin(PI * t);
    return [(2 * t - 1) * leg, posture - 2.221 + h + rise, leg];
  };
  for (let j = 0; j < 32; j++) {
    k.rod(arch(j, 0), arch(j + 1, 0), 0.143, dark, Fx.lacquer, 7, 0.143, false);
    k.rod(arch(j, -0.124), arch(j + 1, -0.124), 0.047, light, Fx.lamp, 6, 0.047, false);
    k.rod(arch(j, 0.394), arch(j + 1, 0.394), 0.061, brass, Fx.chrome, 6, 0.061, false);
    k.rod(arch(j, 0.086), arch(j + 1, 0.346), 0.024, color, Fx.lacquer, 5, 0.028, false);
    if (j > 0 && j % 4 === 0) k.oval(...arch(j, 0.397), 0.266, 0.366, 0.266, j % 8 ? accent : light, Fx.lamp, 8, 5);
  }
  const beam = (i: number): V => {
    const t = i / 13;
    return [0, posture + 0.357 + (axis - posture - 0.357) * sin(t * PI * 0.5), leg * (1 - t)];
  };
  for (let j = 0; j < 13; j++) k.rod(beam(j), beam(j + 1), 0.083, brass, Fx.chrome, 7, 0.083, false);
  k.post(0, posture - 0.093, leg, 0.129, 0.532, dark, Fx.lacquer, 8);
  k.rod([0, posture + 0.179, leg], [0.601, posture + 0.116, leg], 0.05, brass, Fx.chrome, 5);
  for (let j = 1; j <= 4; j++) {
    const a = beam(j * 3);
    k.rod(a, [a[2], a[1], 0], 0.046, j % 2 ? color : brass, Fx.lacquer, 6);
  }
  k.rod([leg, 5.689, leg], [leg * 0.573, 8.219, leg * 0.573], 0.075, dark, Fx.lacquer, 7);
  k.rod([leg * 0.573, 8.219, leg * 0.573], [0, axis, 0], 0.054, brass, Fx.chrome, 6);
  k.rod([leg, 6.732, leg], [leg * 0.573, 8.219, leg * 0.573], 0.041, light, Fx.lamp, 5);
  if (layer % 2 === 0) {
    for (const sign of [-1, 1]) {
      k.rod(arch(16 + 3 * sign, 0.061), [sign * 1.119, 6.849, leg], 0.031, brass, Fx.chrome, 6);
    }
    k.box(0, 6.651, leg, 3.764, 0.899, 0.233, dark, Fx.lacquer);
    for (const d of [-1, 1]) k.box(0, 6.651 + d * 0.411, leg, 3.934, 0.066, 0.266, brass, Fx.chrome);
    for (const a of [0, PI])
      k.local(0, 6.651, leg, a, () => raisedLetters(k, g.name, 0, 0, 0.132, 0.428, ivory, 0.991, Fx.lamp));
  }
}

function plinth(k: Kit, g: Gallery) {
  const [dark, color, light, accent, glow] = palettes[g.name];
  k.box(0, 0.148, 0, 4.548, 0.282, 4.548, dark, Fx.marble);
  k.box(0, 0.321, 0, 4.423, 0.101, 4.423, brass, Fx.chrome);
  k.box(0, 0.383, 0, 4.286, 0.051, 4.286, accent, Fx.tile);
  k.post(1.187, 0.334, 1.187, 0.584, 0.339, dark, Fx.marble, 10, 0.461);
  k.post(1.187, 0.621, 1.187, 0.478, 0.143, brass, Fx.chrome, 10, 0.423);
  k.post(1.187, 0.721, 1.187, 0.334, 4.711, color, Fx.lacquer, 10, 0.237);
  for (let i = 0; i < 6; i++) {
    const x = sin((i * TAU) / 6),
      z = cos((i * TAU) / 6);
    k.rod(
      [1.187 + 0.323 * x, 0.886, 1.187 + 0.323 * z],
      [1.187 + 0.238 * x, 5.149, 1.187 + 0.238 * z],
      0.028,
      i % 2 ? light : brass,
      i % 2 ? Fx.lamp : Fx.chrome,
      5,
    );
  }
  k.post(1.187, 5.104, 1.187, 0.303, 0.279, brass, Fx.chrome, 10, 0.456);
  k.post(1.187, 5.341, 1.187, 0.415, 1.479, dark, Fx.lacquer, 10, 0.114);
  k.oval(1.187, 6.861, 1.187, 0.617, 0.887, 0.617, light, Fx.facet, 10, 7);
  k.post(1.187, 7.192, 1.187, 0.144, 0.357, brass, Fx.chrome, 7, 0.023);
  k.local(-0.755, 0, -0.755, 0, () => {
    k.post(0, 0.379, 0, 1.167, 0.266, color, Fx.marble, 18, 0.986);
    k.post(0, 0.643, 0, 0.994, 0.052, light, Fx.lamp, 18);
    k.post(0, 0.691, 0, 0.963, 0.307, dark, Fx.marble, 18, 0.839);
    k.post(0, 0.957, 0, 0.881, 0.154, brass, Fx.chrome, 18, 0.753);
    k.post(0, 1.096, 0, 0.756, 0.163, color, Fx.marble, 18, 0.61);
    k.post(0, 1.193, 0, 0.5, 0.132, light, Fx.lamp, 18, 0.329);
    k.post(0, 1.285, 0, 0.217, 1.251, brass, Fx.chrome, 10, 0.064);
  });
  for (const d of [-1, 1]) {
    k.local(1.474 * d, 0.411, -1.474 * d, 0, () => {
      for (let j = 0; j < 11; j++) {
        const a = j * 2.38;
        const x = 0.501 * sin(a),
          z = 0.441 * cos(a);
        k.oval(x, 0.154, z, 0.66, 0.438, 0.771, j % 2 ? 0x468543 : 0x1a674c, Fx.leaf, 6, 4, 0.176, 0, j);
        k.oval(x, 0.378, z, 0.369, 0.241, 0.371, j % 3 ? glow : cream, Fx.leaf, 7, 4);
        k.oval(x, 0.477, z, 0.134, 0.113, 0.135, 0xffcf69, Fx.lamp, 6, 4);
      }
    });
  }
}

function frame(g: Grounds, q: Gallery) {
  const [base, , light, accent] = palettes[q.name];
  g.draw((k) => {
    k.post(0, 7.563, 0, 0.32, 1.307, brass, Fx.chrome, 14);
    k.post(0, 8.561, 0, 0.664, 0.36, base, Fx.lacquer, 14, 0.349);
    k.oval(0, 9.092, 0, 0.593, 0.731, 0.593, light, Fx.lamp, 12, 7);
    k.post(0, 9.421, 0, 0.139, 0.583, brass, Fx.chrome, 8, 0.026);
    k.post(0, 6.883, 0, 0.162, 0.819, base, Fx.lacquer, 9);
    k.oval(0, 6.492, 0, 1.571, 1.456, 1.571, accent, Fx.facet, 14, 9);
    k.oval(0, 6.284, 0, 1.296, 1.453, 1.296, light, Fx.lamp, 14, 9);
    k.post(0, 5.394, 0, 0.063, 0.272, brass, Fx.chrome, 9, 0.349);
  });
  for (let i = 0; i < 4; i++) {
    const a = PI * 0.5 * i,
      s = sin(a),
      c = cos(a);
    const step = leg - 1.187;
    const dx = Math.round(c + s),
      dz = Math.round(c - s);
    g.draw((k) =>
      k.local(0, 0, 0, a, () => {
        arc(k, q, i);
        k.local(step, 0, step, 0, () => plinth(k, q));
      }),
    );
    g.solid(step * dx, step * dz, 4.554, 4.554, 1.399);
    g.solid(leg * dx, leg * dz, 0.677, 0.677, 5.711, 1.399);
    g.solid(stage * dx, stage * dz, 1.743, 1.741, 2.341, 1.397);
    g.lamp(3.803 * dx, 3.803 * dz, 7.339, i % 2 ? light : accent, 0.402);
  }
}

function carousel(g: Grounds, q: Gallery) {
  const [base, color, light, accent] = palettes[q.name];
  const view = g.s.view,
    root = new T.Group(),
    wheel = new T.Group();
  root.position.set(g.x, g.base, g.z);
  const dial = brassDial(g, q);
  root.name = "Gallery " + q.name;
  root.visible = false;
  view.scene.add(root);
  root.add(wheel);
  const k = new Kit();
  const m = q.arms,
    reach = 3.628;
  const artwork: { art: T.Mesh; a: number; dir: number; shown: boolean }[] = [];
  const high = 7.374;
  k.post(0, 7.276, 0, 0.45, 0.337, base, Fx.lacquer, 14, 0.568);
  for (let j = 0; j < m; j++) {
    const a = (TAU * j) / m,
      drop = 1.651 + 0.769 * ((j + 1) % 3) * 0.673,
      h = high - drop;
    const u = reach * sin(a),
      v = reach * cos(a);
    k.local(0, high, 0, a, () => {
      k.rod([0, 0.078, 0], [0, 0, reach], 0.069, color, Fx.lacquer, 7);
      k.rod([0, 0.222, 0.47], [0, 0.055, reach], 0.028, brass, Fx.chrome, 6);
      k.oval(0, 0, reach, 0.243, 0.243, 0.243, light, Fx.lamp, 8, 5);
      k.post(0, -drop, reach, 0.023, drop, brass, Fx.chrome, 6);
      k.oval(0, -drop + 0.961, reach, 0.132, 0.251, 0.132, accent, Fx.lamp, 7, 5);
    });
    const next = ((j + 1) * TAU) / m;
    k.rod([u, high, v], [reach * sin(next), high, reach * cos(next)], 0.037, brass, Fx.chrome, 6);
    const form = new Kit();
    suspended(form, q, j);
    const art = view.mesh(form, wheel);
    art.position.set(u, h, v);
    art.scale.setScalar(j % 2 ? 0.788 : 0.915);
    artwork.push({ art, a, dir: j % 2 ? 1 : -1, shown: false });
  }
  view.mesh(k, wheel);
  for (let j = 0; j < 4; j++) {
    const a = PI * (j * 0.5 + 0.25);
    suspended(k, q, j);
    const art = view.mesh(k, root);
    art.position.set(Math.SQRT2 * stage * sin(a), 2.388, Math.SQRT2 * stage * cos(a));
    art.scale.setScalar(1.068);
    artwork.push({ art, a: a + PI, dir: j % 2 ? 1 : -1, shown: true });
  }
  return (t: number) => {
    root.visible = root.position.distanceToSquared(view.camera.position) < 248 ** 2;
    const spin = rotation(q, t);
    dial(t, spin, root.visible);
    if (!root.visible) return;
    wheel.rotation.y = spin;
    for (const { art, a, dir, shown } of artwork) {
      const turn = shown ? spin * dir : 0;
      const wave = sin(a + spin * 2) * 0.091;
      const roll = q.name === "BREEZE" ? spin * dir * 3 : q.name === "DAWN" ? spin * dir : wave;
      art.rotation.set(wave, a + turn + (shown ? 0 : 0.181 * cos(spin + a)), roll, "YXZ");
    }
  };
}

function borders(g: Grounds, q: Gallery) {
  const [dark, color, light, accent] = palettes[q.name];
  const half = q.name === "DAWN" ? 16 : 21.611;
  const city = g.s.city;
  for (const dx of [-1, 1])
    for (const dz of [-1, 1]) {
      const z = 10.451 * dz,
        x = 5.377 * dx,
        a = -dx * PI * 0.5;
      g.draw((k) => {
        k.flat(x, 0.018, z, 6.438, 4.482, dark, Fx.marble);
        k.flat(x, 0.026, z, 6.251, 4.262, 0xbca58a, Fx.tile);
        for (const sign of [-1, 1]) k.flat(x, 0.035, z + sign * 1.849, 6.256, 0.126, accent, Fx.marble);
      });
      g.seat(x, z, a);
      if ((q.arms * dx + dz) % 4 !== 0) g.sitter(x, z, a);
      if (!city.occupied({ x: g.x + dx * 7.213, z: g.z + z, w: 1.331, d: 3.674 }, 0.619))
        g.planter(dx * 7.213, z, 1.211, 3.643, color, true);
      const u = dx * 6.791,
        v = dz * (half - 1.017);
      if (!city.occupied({ x: g.x + u, z: g.z + v, w: 3.117, d: 3.116 }, 1.46)) g.tree(u, v, 6.6, q.arms % 2 ? 4 : 6);
      const p = dx * 3.661,
        h = dz * (half - 0.914);
      if (!city.occupied({ x: g.x + p, z: g.z + h, w: 0.492, d: 0.496 }, 1.433)) g.post(p, h, dark, light, 3.269);
      if (half > 17 && !city.occupied({ x: g.x + dx * 5.53, z: g.z + 16.791 * dz, w: 2.768, d: 3.783 }, 1.157)) {
        g.planter(dx * 5.53, 16.791 * dz, 2.71, 3.769, color, true);
      }
    }
  g.lamp(0, 0, 6.581, light, 0.147);
}

export function kineticGallery(s: Scenery) {
  const updates = kineticWalk.map((q) => {
    const g = new Grounds(s, q.x, q.z);
    frame(g, q);
    borders(g, q);
    const update = carousel(g, q);
    g.finish(433);
    return update;
  });
  return (time: number) => {
    for (const tick of updates) tick(time);
  };
}
