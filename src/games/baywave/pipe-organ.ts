import * as T from "three";
import { Grounds } from "./grounds";
import { Kit, Fx, type V } from "./kit";
import { windOrgan, TAU, smooth } from "./map";
import { raisedLetters } from "./raised-letters";
import type { Scenery } from "./scenery";
import { windNotes, windRanks } from "./wind-score";

const { sin, cos, PI } = Math;
const bronze = 0xb7612a,
  brass = 0xffc25a,
  gold = 0xffdf82,
  sea = 0x167c7a,
  ink = 0x173453;
const lamp = 0xffce83,
  mint = 0x77f3de,
  cream = 0xfff0c9,
  cedar = 0x93402e;
const pipeColor = [0xe8ae5e, 0xd59345, 0xc5e3cd, 0xf7c272];

function windRose(k: Kit) {
  const ring = (r: number, y: number, c: number) => {
    k.post(0, y - 0.008, 0, r, 0.008, c, Fx.tile, 56);
  };
  ring(5.006, 0.047, ink);
  ring(4.75, 0.053, brass);
  ring(4.622, 0.059, sea);
  ring(4.127, 0.065, ink);
  for (let i = 0; i < 24; i++) {
    k.local(0, 0, 0, (TAU * i) / 24, () => {
      k.flat(0, 0.069, 4.375, i % 3 ? 0.078 : 0.177, 0.347, cream);
      if (i % 2) return;
      const edge = i % 4 ? 2.542 : 3.91;
      for (const sign of [-1, 1]) {
        const a: V = [0, 0.073, 1.018],
          b: V = [0.61 * sign, 0.073, 1.287],
          c: V = [0, 0.073, edge];
        if (sign < 0) k.tri(a, b, c, gold);
        else k.tri(c, b, a, i % 4 ? 0xbe6734 : 0xe67938);
      }
      k.flat(0, 0.072, 3.963, 0.094, 0.195, cream);
    });
  }
  ring(1.484, 0.079, gold);
  ring(1.321, 0.085, 0xdc4b37);
}

function rank(bank: number, key: number, j: number) {
  const right = bank % 2 ? 1 : -1,
    small = bank > 1;
  const t = j / 8;
  const x = right * (3.742 + j * 0.987),
    z = small ? 5.621 + 0.585 * cos(PI * t) : -5.937 - 0.478 * sin(TAU * t - 0.3);
  const h = small
    ? 3.681 + (84 - key) * 0.102 + 0.694 * sin(t * PI)
    : 4.717 + 10.31 * (1 - t) ** 1.436 + 0.37 * cos(1.424 * j + bank);
  const r = small ? 0.349 - 0.11 * t : 0.459 - 0.143 * t;
  return { x, z, h, r, bank, j, small };
}
type Flue = ReturnType<typeof rank>;

function grille(k: Kit, x: number, y: number, z: number, span: number, height: number) {
  k.box(x, y, z, span, height, 0.044, ink);
  for (let i = 0; i < 9; i++)
    k.box(x + ((i - 4) * span) / 9, y, z + 0.038, span * 0.041, height, 0.043, brass, Fx.chrome);
}
function plinth(g: Grounds, bank: number) {
  const small = bank > 1,
    right = bank % 2 ? 1 : -1;
  const x = 7.69 * right,
    z = small ? 5.632 : -5.924;
  g.solid(x, z, 9.759, 2.385, 1.414);
  g.draw((k) =>
    k.local(x, 0, z, 0, () => {
      k.box(0, 0.128, 0, 9.757, 0.262, 2.383, ink, Fx.stone);
      k.box(0, 0.572, 0, 9.351, 0.835, 2.133, cedar, Fx.panel);
      k.box(0, 0.969, 0, 9.666, 0.203, 2.343, ink, Fx.paint);
      k.box(0, 1.101, 0, 9.683, 0.082, 2.352, gold, Fx.chrome);
      k.box(0, 1.237, 0, 9.452, 0.198, 2.166, sea, Fx.lacquer);
      k.box(0, 1.331, 0, 9.529, 0.069, 2.19, brass, Fx.chrome);
      for (let i = -4; i <= 4; i++) k.box(0.987 * i, 0.552, 0, 0.063, 0.617, 2.192, brass, Fx.chrome);
    }),
  );
  g.lamp(x, z, 13.431, small ? 0xffac55 : 0x72ead9, 0.824);
  g.detail(x, z, 69, (k) => {
    for (const a of [0, PI])
      k.local(0, 0, 0, a, () => {
        for (let i = -4; i <= 4; i++) grille(k, 0.987 * i, 0.569, 1.077, 0.702, 0.387);
        for (let i = -3; i <= 3; i++) k.oval(i * 1.401, 1.209, 1.087, 0.083, 0.083, 0.053, lamp, Fx.lamp, 6, 4);
      });
  });
}

function flue(g: Grounds, { x, z, h, r, bank, j, small }: Flue) {
  const gilded = pipeColor[(j % 5 === 0 ? 2 : j + bank) % 4];
  g.solid(x, z, r * 2, r * 2, h - 1.35, 1.35);
  const mouth = small ? 2.112 : 2.38;
  g.draw((k) =>
    k.local(x, 0, z, 0, () => {
      k.post(0, 1.346, 0, 0.56 * r, 0.541, bronze, Fx.chrome, 10, r * 0.88);
      k.post(0, 1.839, 0, r * 0.799, 0.262, gold, Fx.chrome, 12, r);
      k.rod([0, 2, 0], [0, h, 0], r, gilded, Fx.chrome, 16, r, false);
      k.post(0, h - 0.616, 0, r * 1.009, 0.319, sea, Fx.lacquer, 16);
      k.post(0, h - 0.642, 0, r * 1.035, 0.082, brass, Fx.chrome, 16);
      k.post(0, h - 0.371, 0, r * 1.035, 0.064, gold, Fx.lamp, 16);
      k.post(0, h - 0.099, 0, r * 1.089, 0.131, gold, Fx.chrome, 16, r * 1.129);
      k.post(0, h + 0.036, 0, r * 0.934, 0.014, 0x201c27, Fx.paint, 16);
      k.post(0, 1.392, 0, r * 0.982, 0.161, ink, Fx.paint, 12, r * 0.819);
      k.post(0, mouth + 0.117, 0, r * 1.042, 0.191, ink, Fx.paint, 12);
      k.post(0, mouth + 0.345, 0, r * 1.017, 0.11, gold, Fx.chrome, 12);
      for (const sign of [-1, 1])
        k.local(0, 0, 0, sign < 0 ? PI : 0, () => {
          k.box(0, mouth, r * 0.953, r * 1.222, 0.41, r * 0.271, ink);
          k.box(0, mouth - 0.091, r * 1.083, r * 1.011, 0.083, 0.022, small ? lamp : mint, Fx.lamp);
          k.box(0, mouth + 0.184, r * 1.112, r * 1.327, 0.233, 0.057, gold, Fx.chrome, -0.442);
        });
    }),
  );
  g.detail(x, z, 52, (k) => {
    for (const a of [0, PI])
      k.local(0, 0, 0, a, () => {
        for (const side of [-1, 1]) {
          k.box(side * r * 0.612, mouth, r * 0.927, 0.047, 0.437, r * 0.416, brass, Fx.chrome);
          k.oval(side * r * 0.483, mouth + 0.168, r * 1.226, 0.051, 0.051, 0.037, ink, Fx.paint, 6, 3);
        }
        k.box(0, mouth - 0.207, r, 0.966 * r, 0.031, r * 0.328, gold, Fx.chrome, 0.134);
        k.oval(0, mouth + 0.681, r * 0.965, 0.134, 0.215, 0.087, bank % 2 ? 0x1591a2 : 0xad472e, Fx.lacquer, 7, 4);
      });
    for (let i = 0; i < 6; i++) {
      const a = (TAU * i) / 6;
      k.post(cos(a) * r * 0.788, 1.553, sin(a) * r * 0.788, 0.029, 0.047, gold, Fx.chrome, 6);
    }
  });
}
function crown(g: Grounds) {
  const base = -5.943;
  g.draw((k) =>
    k.local(0, 0, base, 0, () => {
      const arc = (x: number, y: number, z: number): V => [x, y + 6.761 - 0.198 * x * x, z];
      for (let i = -12; i < 12; i++) {
        const a = i * 0.272,
          b = (i + 1) * 0.272;
        k.quad(arc(a, 0, -0.531), arc(b, 0, -0.531), arc(b, 0, 0.531), arc(a, 0, 0.531), sea, Fx.panel);
        for (const side of [-1, 1]) {
          const u = 0.536 * side;
          const l = side > 0 ? a : b,
            r = side > 0 ? b : a;
          k.quad(arc(l, 0, u), arc(r, 0, u), [r, 8.127, u], [l, 8.127, u], ink);
          k.rod(arc(a, 0.05, u), arc(b, 0.05, u), 0.098, gold, Fx.chrome, 7, 0.098, false);
          k.rod(arc(a, 0.26, u), arc(b, 0.26, u), 0.041, lamp, Fx.lamp, 7, 0.041, false);
        }
      }
      k.box(0, 8.164, 0, 6.841, 0.133, 1.328, gold, Fx.chrome);
      k.box(0, 8.339, 0, 6.388, 0.213, 1.021, sea);
      k.box(0, 8.492, 0, 6.46, 0.112, 1.196, brass);
      for (const sign of [-1, 1]) {
        k.post(sign * 3.244, 0, 0, 0.268, 8.194, ink, Fx.paint, 10);
        k.post(sign * 3.244, 0, 0, 0.334, 1.424, sea, Fx.panel, 10);
        for (const y of [1.409, 4.666, 7.994]) k.post(sign * 3.244, y, 0, 0.333, 0.181, gold, Fx.chrome, 10);
      }
      for (let i = -8; i <= 8; i++) {
        const theta = (i * PI) / 18;
        const ray = (d: number): V => [sin(theta) * d, 8.274 + cos(theta) * d, 0];
        const r = i % 2 ? 2.07 : 2.683;
        k.rod(ray(1.008), ray(r), 0.127, brass, Fx.chrome, 6, 0.037);
        k.oval(...ray(r), 0.171, 0.171, 0.171, lamp, Fx.lamp, 6, 4);
      }
      k.ring(0, 8.256, 0, 1.42, 0.107, brass, Fx.chrome, 32);
      k.rod([0, 8.256, -0.166], [0, 8.256, 0.166], 1.291, 0xd94024, Fx.lacquer, 32);
      for (const side of [-1, 1]) k.ring(0, 8.256, 0.194 * side, 1.183, 0.043, lamp, Fx.lamp, 28);
      k.box(0, 7.568, 0, 6.778, 0.943, 1.29, sea, Fx.lacquer);
    }),
  );
  for (const a of [0, PI])
    g.detail(
      0,
      base,
      157,
      (k) => {
        raisedLetters(k, "WIND ORGAN", 0, 7.547, 0.679, 0.597, cream, 1.021, Fx.lamp);
        for (const sign of [-1, 1]) k.box(0, 7.575 + sign * 0.431, 0.671, 6.79, 0.052, 0.067, gold, Fx.chrome);
      },
      a,
    );
  g.solid(0, base, 6.13, 1.131, 6.436, 4.497);
  g.lamp(0, base, 10.833, 0xffa658);
}

function highlights(g: Grounds, pipes: Flue[]) {
  const k = new Kit();
  k.rod([0, -0.56, 0], [0, 0.56, 0], 1.048, 0xff802e, Fx.neon, 16, 1.048, false);
  k.rod([0, -0.291, 0], [0, 0.291, 0], 1.072, 0xffeca9, Fx.neon, 16, 1.072, false);
  const shine = new T.InstancedMesh(k.build(), g.s.view.material, windNotes.length);
  shine.instanceMatrix.setUsage(T.DynamicDrawUsage);
  const center = new T.Vector3(g.x, 6, g.z);
  shine.boundingSphere = new T.Sphere(center, 18);
  g.s.view.scene.add(shine);
  const pose = new T.Matrix4();
  return (time: number) => {
    shine.visible = g.s.view.camera.position.distanceToSquared(center) < 148 ** 2;
    if (!shine.visible) return;
    let n = 0;
    for (const [at, id, length] of windNotes) {
      const q = ((time + 32 - at) % 32) / length;
      if (q >= 1) continue;
      const { x, z, h, r, small } = pipes[id];
      const y = small ? 2.653 : 2.934;
      const t = smooth(0, 1, q);
      pose.makeScale(r, 0.027 + 0.368 * sin(q * PI), r);
      pose.setPosition(g.x + x, y + (h - y - 0.459) * t, g.z + z);
      shine.setMatrixAt(n++, pose);
    }
    shine.count = n;
    shine.instanceMatrix.needsUpdate = true;
  };
}

export function pipeOrgan(s: Scenery) {
  const g = new Grounds(s, windOrgan.x, windOrgan.z);
  const pipes: Flue[] = [];
  g.draw(windRose);
  crown(g);
  windRanks.forEach((keys, i) => {
    plinth(g, i);
    keys.forEach((key, j) => {
      const p = rank(i, key, j);
      flue(g, p);
      pipes.push(p);
    });
  });
  g.finish(664);
  return highlights(g, pipes);
}
