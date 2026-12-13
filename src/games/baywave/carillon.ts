import * as T from "three";
import { Fx, Kit, tone, type V } from "./kit";
import { TAU, clamp } from "./map";
import { cream, type Scenery } from "./scenery";
import { clockTower } from "./visits";

const gold = 0xeab659,
  plum = 0x482c36,
  bronze = 0xae6d31,
  steel = 0x4e4955,
  honey = 0xffca63;
function castBell(k: Kit, size: number, body: number) {
  const profile = [
    [0.08, 0.046],
    [0.402, 0.092],
    [0.484, 0.174],
    [0.484, 0.232],
    [0.523, 0.36],
    [0.59, 0.583],
    [0.704, 0.79],
    [0.819, 0.898],
    [0.892, 0.956],
    [0.902, 0.989],
    [0.808, 1],
    [0.771, 0.955],
    [0.593, 0.821],
    [0.466, 0.624],
    [0.392, 0.37],
    [0.117, 0.21],
  ];
  for (let j = 1; j < profile.length; j++) {
    const [r1, h1] = profile[j - 1],
      [r2, h2] = profile[j];
    const r = size * 0.576;
    k.rod(
      [0, -h2 * size, 0],
      [0, -h1 * size, 0],
      r2 * r,
      j === 9 || j === 2 ? gold : j > 9 ? tone(body, 0.537) : body,
      Fx.chrome,
      28,
      r * r1,
      false,
    );
  }
  for (const [y, r, d] of [
    [0.256, 0.491, 0.049],
    [0.566, 0.598, 0.031],
    [0.813, 0.764, 0.039],
    [0.965, 0.912, 0.052],
  ]) {
    k.post(0, -(y + d * 0.5) * size, 0, r * size * 0.576, d * size, gold, Fx.chrome, 28);
  }
  k.post(0, -size * 0.387, 0, size * 0.052, size * 0.392, steel, Fx.chrome);
  k.post(0, -size * 0.316, 0, size * 0.146, size * 0.348, bronze, Fx.chrome, 12);
  k.oval(0, -size * 0.062, 0, size * 0.423, size * 0.227, size * 0.461, body, Fx.chrome, 12, 7);
  k.rod([0, -size * 0.201, 0], [0, -size * 0.317, 0], size * 0.214, body, Fx.chrome, 14);
  k.oval(0, -size * 0.422, size * 0.33, size * 0.261, size * 0.263, size * 0.083, 0xffd367, Fx.lamp, 12, 7);
  k.oval(0, -size * 0.421, size * 0.365, size * 0.182, size * 0.184, size * 0.049, plum, Fx.paint, 12, 7);
  for (let q = 0; q < 4; q++)
    k.local(0, 0, 0, TAU * q * 0.25, () => {
      k.box(0, -size * 0.432, size * 0.345, size * 0.062, size * 0.139, size * 0.065, gold, Fx.chrome);
    });
}
export function carillon(s: Scenery) {
  const { x, z, floor } = clockTower;
  const frame = new T.Group(),
    k = new Kit();
  frame.position.set(x, floor, z);
  s.view.scene.add(frame);
  k.box(0, 1.13, 0, 6.861, 0.211, 1.027, plum, Fx.deck);
  k.box(0, 1.226, 0.05, 6.826, 0.054, 0.981, gold, Fx.chrome);
  for (const y of [2.571, 3.597]) {
    k.box(0, y, 0, 6.691, 0.123, 0.131, plum, Fx.panel);
    k.box(0, y - 0.031, 0.063, 6.707, 0.033, 0.036, gold, Fx.chrome);
  }
  for (const d of [-1, 1]) {
    k.post(3.143 * d, 0, 0, 0.113, 3.831, plum, Fx.panel, 10);
    for (const y of [0.071, 1.156, 2.517, 3.695]) k.post(3.143 * d, y, 0, 0.157, 0.091, gold, Fx.chrome, 12);
    k.oval(3.143 * d, 3.917, 0, 0.337, 0.512, 0.349, honey, Fx.lamp);
    k.rod([d * 3.143, 1.226, 0], [d * 2.619, 0.321, 0], 0.087, bronze, Fx.chrome);
    k.rod([d * 3.143, 2.847, 0], [d * 2.451, 3.621, 0], 0.072, bronze, Fx.chrome);
  }
  const notes = [0, 2, 4, 5, 7, 9, 11, 12];
  const hinges: T.Group[] = [],
    clappers: T.Mesh[] = [],
    arms: T.Mesh[] = [];
  for (let i = 0; i < 13; i++) {
    const natural = notes.includes(i);
    const n = natural ? notes.indexOf(i) : notes.indexOf(i - 1) + 0.5;
    const size = 0.826 - i * 0.0174;
    const dx = (n - 3.5) * 0.746,
      h = natural ? 2.433 : 3.462;
    const g = new T.Group();
    k.box(dx, h + 0.138, 0.041, 0.284, 0.158, 0.207, steel);
    k.rod([dx - 0.161, h, 0.178], [dx + 0.161, h, 0.178], 0.041, gold, Fx.chrome, 10);
    for (const side of [-1, 1]) k.box(dx + side * 0.112, h + 0.067, 0.117, 0.049, 0.187, 0.194, bronze);
    g.position.set(dx, h, 0.178);
    const mold = new Kit();
    castBell(mold, size, natural ? 0xcb883a : 0x49736f);
    s.view.mesh(mold, g);
    mold.post(0, -size, 0, size * 0.027, size, steel, Fx.paint, 8);
    mold.oval(0, -size * 1.066, 0, size * 0.227, size * 0.231, size * 0.228, bronze, Fx.chrome, 10, 7);
    clappers.push(s.view.mesh(mold, g));
    hinges.push(g);
    frame.add(g);
    k.post(dx, 1.212, -0.152, 0.016, h - 1.163, steel, Fx.paint, 6);
    const knob = natural ? cream : 0x765343;
    const a = natural ? 1.451 : 1.741;
    mold.box(0, -0.027, 0.397, 0.121, 0.108, 0.872, knob, Fx.deck);
    mold.rod([0, -0.027, 0.744], [0, -0.027, 0.897], 0.099, natural ? gold : 0x3e6e68, Fx.chrome, 12);
    const arm = s.view.mesh(mold, frame);
    arm.position.set(dx, a, -0.23);
    arms.push(arm);
    k.box(dx, a - 0.117, -0.256, 0.147, 0.314, 0.196, plum);
  }
  s.view.mesh(k, frame);
  const struck = new Float32Array(13).fill(-60),
    held = new Uint8Array(13);
  return (p: { x: number; z: number }, t: number, active: boolean) => {
    frame.visible = active || Math.hypot(p.x - x, p.z - z) < 154;
    if (!frame.visible) return;
    const keys = s.view.light.pressed.value;
    for (let j = 0; j < 13; j++) {
      const down = active && keys[j] > 0.1;
      if (down && !held[j]) struck[j] = t;
      held[j] = Number(down);
      const age = clamp(t - struck[j], 0, 7);
      const amp = Math.exp(-3.216 * age);
      hinges[j].rotation.x = -0.53 * Math.sin(age * 15.21) * amp;
      clappers[j].rotation.x = 0.461 * Math.sin(age * 23.2) * amp;
      arms[j].rotation.x = down ? 0.244 : 0.146 * Math.sin(age * 17.1) * amp;
    }
  };
}
export function clockFace(k: Kit, r: number) {
  k.rod([0, 0, -0.061], [0, 0, 0.116], r * 1.132, plum, Fx.paint, 40);
  k.rod([0, 0, 0.113], [0, 0, 0.286], r, gold, Fx.chrome, 40);
  k.rod([0, 0, 0.284], [0, 0, 0.347], r * 0.946, 0xffcf84, Fx.lamp, 40);
  const p = (i: number, s: number): V => [Math.sin((TAU * i) / 60) * r * s, Math.cos((TAU * i) / 60) * r * s, 0.379];
  for (let j = 0; j < 60; j++) {
    k.rod(p(j, 0.888), p(j, j % 5 ? 0.83 : 0.696), j % 5 ? 0.026 : 0.104, plum, Fx.paint, 6);
    if (j % 5 === 0) k.oval(...p(j, 0.629), 0.121, 0.125, 0.094, bronze, Fx.paint, 7, 5);
  }
  k.rod([0, 0, 0.524], [0, 0, 0.881], 0.216, gold, Fx.chrome, 12);
}
export function timepiece(s: Scenery, y: number, r: number, edge: number, site: { x: number; z: number } = clockTower) {
  const k = new Kit(),
    hands: T.Mesh[] = [];
  for (const minute of [false, true]) {
    const w = minute ? 0.108 : 0.181,
      h = r * (minute ? 0.827 : 0.586),
      z = minute ? 0.693 : 0.496;
    k.box(0, h * 0.381, z, w * 1.59, h * 1.166, 0.084, plum);
    k.oval(0, h * 0.963, z, w * 2.77, h * 0.326, w, plum, Fx.paint, 8, 5);
    k.oval(0, -h * 0.127, z, 0.298, 0.313, 0.119, 0x67473c);
    const m = k.build();
    for (let i = 0; i < 4; i++) {
      const frame = new T.Group(),
        a = (i * TAU) / 4;
      frame.position.set(site.x + edge * Math.sin(a), y, site.z + edge * Math.cos(a));
      frame.rotation.y = a;
      s.view.scene.add(frame);
      const hand = new T.Mesh(m, s.view.material);
      frame.add(hand);
      hands.push(hand);
    }
  }
  return (hour: number) => {
    for (let i = 0; i < hands.length; i++) hands[i].rotation.z = (-hour * TAU) / (i < 4 ? 12 : 1);
  };
}
