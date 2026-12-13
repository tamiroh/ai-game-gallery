import * as T from "three";
import { Kit, Fx, tone, type V } from "./kit";
import { TAU } from "./map";
import { burner, balloonPose, launchField, floats } from "./aerostat";
import { person } from "./citizens";
import type { Scenery } from "./scenery";
import type { Simulation } from "./simulation";

const brass = 0xcc8b38,
  leather = 0x8f4729,
  iron = 0x2e2941,
  rope = 0xe7c492,
  silver = 0xafbacb,
  cane = 0xe69a49;
const fabrics = [
  [0xed3924, 0xff9a24, 0xd52229, 0xff7228],
  [0x078765, 0x5fd6ba, 0x177599, 0x18bba4],
  [0x6e3dbc, 0xdf74e4, 0x5a45a7, 0xbb499a],
  [0x288ac6, 0x7dcce6, 0x244196, 0x429999],
  [0xf99104, 0xf34547, 0xffb90b, 0xe85441],
];
const profile = new T.CatmullRomCurve3(
  [
    [1.446, 4.943],
    [1.743, 5.677],
    [2.8, 7.354],
    [5.824, 10.782],
    [9.228, 15.616],
    [10.941, 19.872],
    [11.359, 23.471],
    [10.13, 27.844],
    [7.299, 30.616],
    [3.741, 31.948],
    [0.174, 32.278],
  ].map(([x, y]) => new T.Vector3(x, y, 0)),
);
const arc = profile.getSpacedPoints(32);
function crown(k: Kit, style: number, full: boolean) {
  const count = 20;
  const dye = fabrics[style];
  for (let j = 0; j < count; j++) {
    const phi = (TAU * j) / count,
      col = dye[j % 4];
    const skin = (u: number, v: number): V => {
      const p = arc[Math.round(v * 32)],
        a = phi + (u * TAU) / count;
      const r = p.x * (1 - 0.041 * (2 * u - 1) ** 4);
      return [r * Math.sin(a), p.y, r * Math.cos(a)];
    };
    k.sheet(full ? 8 : 5, full ? 32 : 16, skin, () => col, j % 2 === 0 ? Fx.silk : Fx.brocade);
    const base = skin(0, 0);
    const bottom: V = [0.736 * Math.sin(phi), 2.889, 0.736 * Math.cos(phi)];
    k.rod(bottom, base, 0.021, iron, Fx.paint, 5, 0.019, false);
    if (full) {
      for (let i = 0; i < 16; i++) {
        k.rod(skin(0, i / 16), skin(0, (i + 1) / 16), 0.029, j % 2 === 0 ? rope : leather, Fx.paint, 4, 0.026, false);
      }
    }
  }
  k.post(0, 32.233, 0, 0.283, 0.163, dye[1], Fx.paint, 16, 0.134);
  k.post(0, 32.376, 0, 0.089, 0.319, brass, Fx.chrome, 8);
  k.oval(0, 32.689, 0, 0.443, 0.402, 0.443, 0xff6759, Fx.lamp, 9, 6);
  for (const [y, r, w, c] of [
    [4.962, 1.413, 0.094, iron],
    [5.146, 1.472, 0.067, brass],
    [31.763, 3.901, 0.119, dye[0]],
  ]) {
    for (let i = 0; i < count; i++) {
      const q = (i: number): V => [r * Math.sin((TAU * i) / count), y, r * Math.cos((TAU * i) / count)];
      k.rod(q(i), q(i + 1), w, c, Fx.paint, 5, w, false);
    }
  }
  if (full) {
    k.post(0, 32.035, 0, 2.55, 0.061, dye[2], Fx.paint, 32, 1.754);
    for (let i = 0; i < 10; i++) {
      const a = (TAU * i) / 10;
      k.rod([0, 31.923, 0], [Math.sin(a) * 5.325, 30.956, Math.cos(a) * 5.325], 0.041, leather, Fx.paint, 5);
    }
    k.rod([1.057, 1.126, -0.653], [1.356, 4.941, -0.55], 0.027, 0xbd4231, Fx.paint, 5);
    k.rod([1.356, 4.941, -0.55], [0, 31.923, 0], 0.017, 0xbd4231, Fx.paint, 5);
  }
}
function basket(k: Kit, full: boolean) {
  const shape = (x: number) => Math.sign(x) * Math.abs(x) ** 0.672;
  function point(a: number, h: number, extra = 0): V {
    const factor = 1 + 0.087 * h;
    return [shape(Math.sin(a)) * (1.197 * factor + extra), h, shape(Math.cos(a)) * (1.098 * factor + extra)];
  }
  const size = 40;
  for (let j = 0; j < size; j++) {
    const t = (TAU * j) / size,
      u = (TAU * (j + 1)) / size;
    const a = point(t, 0.08),
      b = point(u, 0.08),
      c = point(u, 1.139),
      d = point(t, 1.139);
    k.quad(a, b, c, d, cane, Fx.wicker, 0.059, 1, j * 0.059, 0);
    k.tri([0, 0.088, 0], b, a, leather, Fx.panel);
    if (full) {
      const q = point(u, 0.12, -0.084),
        r = point(t, 0.12, -0.084);
      k.quad(
        q,
        r,
        point(t, 1.116, -0.084),
        point(u, 1.116, -0.084),
        tone(cane, 0.825),
        Fx.wicker,
        0.059,
        1,
        (size - j - 1) * 0.059,
        0,
      );
      k.tri([0, 0.119, 0], r, q, leather, Fx.deck);
    }
    k.rod(point(t, 0.117), point(u, 0.117), 0.083, iron, Fx.paint, 6, 0.085, false);
    k.rod(point(t, 1.134, -0.045), point(u, 1.134, -0.045), 0.089, leather, Fx.paint, 10, 0.089, false);
    if (j % 5 === 0) {
      k.rod(a, d, 0.026, leather, Fx.paint, 6, 0.029, false);
      for (const h of [0.933, 1.096]) {
        const p = point(t, h, 0.026);
        k.oval(...p, 0.071, 0.066, 0.069, brass, Fx.chrome, 7, 5);
      }
    }
  }
  for (const x of [-1, 1]) {
    k.box(x * 0.989, 2.838, 0, 0.091, 0.092, 1.91, silver, Fx.chrome);
    k.box(0, 2.838, x * 0.892, 2.037, 0.092, 0.092, silver, Fx.chrome);
    for (const z of [-1, 1]) {
      const a: V = [x * 0.981, 0.989, z * 0.813],
        b: V = [x * 0.991, 2.81, z * 0.892];
      k.rod(a, b, 0.064, iron, Fx.paint, 9);
      k.rod(b, [x * 0.726, 4.996, z * 1.182], 0.017, silver, Fx.chrome, 6);
      k.rod(b, [x * 1.179, 4.982, z * 0.772], 0.015, silver, Fx.chrome, 6);
      k.rod(b, [x * 0.543, 2.873, z * 0.528], 0.046, silver, Fx.chrome);
      if (!full) continue;
      k.post(a[0], 1.208, z * 0.827, 0.079, 0.143, leather, Fx.paint, 10);
      k.post(a[0], 1.216, z * 0.827, 0.082, 0.033, brass, Fx.chrome, 10);
      k.post(b[0], 2.656, b[2], 0.079, 0.181, leather, Fx.paint, 10);
    }
    if (!full) continue;
    k.post(x * 0.762, 0.124, 0.527, 0.178, 0.675, 0xd22f35, Fx.paint, 10);
    k.post(x * 0.762, 0.792, 0.527, 0.171, 0.147, 0xc33a32, Fx.paint, 10, 0.069);
    k.post(x * 0.762, 0.921, 0.527, 0.048, 0.096, brass, Fx.chrome, 8);
  }
  if (!full) return;
  for (let i = 0; i < 4; i++) {
    k.box(0, 0.129, (i - 1.5) * 0.483, 1.783, 0.031, 0.47, 0xb56435, Fx.deck);
  }
  k.box(0, 0.973, 1.065, 0.587, 0.311, 0.117, iron, Fx.paint, -0.217);
  for (const d of [-1, 1]) {
    k.rod([0.13 * d, 0.971, 1.028], [0.13 * d, 0.997, 0.978], 0.106, brass, Fx.chrome, 14);
    k.rod([0.13 * d, 0.997, 0.979], [0.13 * d, 0.999, 0.975], 0.092, 0xffe9b6, Fx.lamp, 14);
    k.box(0.13 * d, 1.025, 0.968, 0.011, 0.124, 0.011, 0xb33839, Fx.paint, -0.213, 0, d * 0.589);
  }
}
function jets(k: Kit) {
  for (const side of [-1, 1]) {
    const x = 0.337 * side;
    k.post(x, 2.624, 0, 0.143, 0.092, brass, Fx.chrome, 12);
    k.post(x, 2.706, 0, 0.232, 0.449, iron, Fx.chrome, 16, 0.302);
    k.post(x, 3.152, 0, 0.313, 0.071, silver, Fx.chrome, 16);
    for (let i = 0; i < 7; i++) k.post(x, 2.782 + i * 0.049, 0, 0.262 + 0.0092 * i, 0.017, silver, Fx.chrome, 16);
    k.rod([x, 2.666, 0.033], [x, 2.393, 0.031], 0.028, brass, Fx.chrome, 7);
    k.rod([x - 0.13, 2.391, 0.03], [x + 0.13, 2.391, 0.03], 0.041, 0xe84c33, Fx.paint, 8);
    k.box(0, 2.838, side * 0.522, 1.479, 0.067, 0.067, silver, Fx.chrome);
    k.rod([x, 2.82, -0.521], [x, 2.82, 0.521], 0.041, silver, Fx.chrome, 9);
    const path = new T.CatmullRomCurve3(
      [
        [0.753, 1, 0.525],
        [0.877, 1.131, 0.621],
        [0.942, 1.92, 0.829],
        [0.959, 2.59, 0.826],
        [0.778, 2.811, 0.791],
        [0.366, 2.774, 0.46],
        [0.367, 2.667, 0.112],
      ].map(([x, y, z]) => new T.Vector3(x * side, y, z)),
    );
    k.tube(path, () => 0.019, iron, Fx.paint, 24, 6);
  }
}
function flame(k: Kit) {
  for (const side of [-1, 1]) {
    const x = 0.337 * side;
    k.post(x, 0, 0, 0.141, 1.02, 0x62c7ff, Fx.neon, 8, 0.283);
    k.post(x, 0.855, 0, 0.271, 0.531, 0xffde7a, Fx.neon, 9, 0.346);
    k.post(x, 1.363, 0, 0.338, 2.884, 0xff742a, Fx.neon, 9, 0.024);
    for (let i = 0; i < 6; i++) {
      const a = (i * TAU) / 6;
      k.rod(
        [x, 0.339, 0],
        [x + 0.496 * Math.sin(a), 2.17 + 1.452 * Math.sin(a * 59 + 0.67) ** 2, 0.496 * Math.cos(a)],
        0.091,
        0xffc340,
        Fx.lamp,
        5,
        0.003,
      );
    }
  }
}
function envelope(s: Scenery, style: number) {
  const group = new T.Group(),
    k = new Kit();
  crown(k, style, style === 0);
  basket(k, style === 0);
  const cover = s.view.mesh(k, group);
  cover.layers.enable(1);
  if (style === 0) jets(k);
  else k.post(0, 2.797, 0, 0.39, 0.598, iron, Fx.chrome);
  s.view.mesh(k, group);
  flame(k);
  const fire = s.view.mesh(k, group);
  fire.position.y = 3.188;
  fire.layers.disable(1);
  s.view.scene.add(group);
  return { group, fire };
}
function mooring(k: Kit, x: number, z: number, y: number, scale: number) {
  for (let i = 0; i < 3; i++) {
    const a = (TAU * i) / 3;
    k.rod(
      [x + 7.833 * Math.sin(a), 0.817, z + 7.833 * Math.cos(a)],
      [x + 0.72 * scale * Math.sin(a), y + 1.034 * scale, z + 0.72 * scale * Math.cos(a)],
      0.027,
      rope,
      Fx.paint,
      5,
    );
    k.post(x + 7.833 * Math.sin(a), 0.014, z + 7.833 * Math.cos(a), 0.104, 0.906, iron, Fx.paint, 7, 0.08);
  }
}
export function balloons(s: Scenery) {
  const { x, z } = launchField;
  const carried = envelope(s, 0);
  const k = new Kit();
  k.local(0.619, 0.133, 0.613, 0.543, () => person(k, 713, "stand"));
  const pilot = s.view.mesh(k, carried.group);
  const moored = floats.map((p, i) => {
    const a = x + p.x,
      b = z + p.z;
    const { group, fire } = envelope(s, i + 1);
    group.position.set(a, p.height, b);
    group.scale.setScalar(p.scale);
    group.rotation.y = -p.yaw;
    mooring(s.kit, a, b, p.height, p.scale);
    if (p.height < 2) s.city.solid(a, b, 2.54, 2.39, 2.913);
    return { group, fire };
  });
  for (const p of [...floats, { x: 0, z: 0, height: 0, scale: 1 }]) {
    for (let i = 0; i < 9; i++) {
      const a = (TAU * i) / 9;
      s.airspace.reserve(x + p.x + 9 * Math.sin(a), z + p.z + 9 * Math.cos(a), p.height + 33 * p.scale);
    }
  }
  s.city.solid(x, z, 2.463, 2.811, 3.131);
  s.flush(379);
  return (sim: Simulation, t: number) => {
    const ride = sim.trip === "balloon";
    const p = balloonPose(ride ? sim.tripTime : 0);
    const rotor = burner(t),
      pulse = 0.022 + rotor * (0.88 + 0.124 * Math.sin(t * 47.438) + 0.08 * Math.cos(t * 83));
    const seen = Math.hypot(x - sim.p.x, z - sim.p.z) < 1275;
    carried.group.visible = seen || ride;
    carried.group.position.set(p.x, p.y, p.z);
    carried.group.rotation.y = -p.yaw;
    carried.fire.scale.y = pulse;
    pilot.visible = !ride || sim.seat === 1;
    for (const { group, fire } of moored) {
      group.visible = seen;
      fire.scale.y = pulse;
    }
  };
}
