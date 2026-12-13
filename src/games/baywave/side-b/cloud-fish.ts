import type { Kit, V } from "../kit";
import { TAU } from "../map";
import { Ink, Stage, fade, blend } from "./stage";
import { Ensemble } from "./ensemble";
import { ivory, ink } from "./relics";
import { gold } from "./postage";

const { sin, cos, PI, atan2, max, sqrt } = Math;
const tangerine = 0xff571c,
  sea = 0x1e95ce;

export function cloudFish(k: Kit, col = tangerine, tier = 0) {
  const fin = col === tangerine ? 0xff9b19 : 0x65fdff;
  const shell = (u: number, v: number): V => {
    const r = 0.384 * sqrt(max(0.0006, 1 - (2 * u - 1) ** 2)) * (0.671 + 0.587 * u);
    return [-0.926 + 1.792 * u, 0.091 * sin(u * PI) + r * cos(v * TAU), -0.654 * r * sin(v * TAU)];
  };
  k.sheet(tier ? 20 : 12, tier ? 14 : 8, shell, (_, v) => (cos(v * TAU) > -0.461 ? col : ivory), Ink.foil, 1);
  for (const d of [-1, 1]) {
    const tail = (u: number, v: number): V => [
      -0.711 - u * (0.27 + 0.371 * v),
      d * (0.217 * u + 0.438 * u * v + 0.066 * v),
      0.092 * u,
    ];
    k.sheet(4, 5, tail, (_, v) => (v > 0.83 ? ivory : fin), Ink.foil);
    const wing = (u: number, v: number): V => [
      0.401 - 0.546 * u - 0.07 * v,
      0.059 + 0.153 * v - 0.264 * u + 0.16 * u * v,
      d * (0.216 + 0.117 * u + 0.181 * u * v),
    ];
    k.sheet(4, 4, wing, (_, v) => (v < 0.29 ? ivory : fin), Ink.foil);
    k.oval(0.508, 0.203, 0.196 * d, 0.202, 0.207, 0.099, ivory, Ink.luminous, 9, 6);
    k.oval(0.539, 0.214, 0.248 * d, 0.118, 0.147, 0.047, ink, Ink.black, 8, 5);
    if (tier) {
      k.oval(0.571, 0.241, 0.273 * d, 0.043, 0.041, 0.016, ivory, Ink.neon, 7, 4);
      for (let j = 0; j < 4; j++) {
        const u = 0.154 + j * 0.209;
        k.rod(tail(0, u), tail(1, u), 0.008, col, Ink.luminous, 4, 0.009, false);
      }
      const bend = (u: number): V => [
        0.777 + u * 0.446,
        -0.056 + 0.129 * u - 0.245 * sin(PI * u),
        d * (0.068 + 0.179 * u),
      ];
      for (let j = 0; j < 8; j++) k.rod(bend(j / 8), bend((j + 1) / 8), 0.011, gold, Ink.luminous, 5, 0.009, false);
      k.oval(0.841, 0.031, 0.041 * d, 0.098, 0.043, 0.097, tangerine, Ink.luminous, 8, 5);
    }
  }
  k.sheet(
    6,
    3,
    (u, v) => [0.271 - u * 0.613 - 0.134 * v, 0.39 + sin(PI * u) * v * 0.188, 0.016 * v],
    (_, v) => (v > 0.7 ? ivory : col),
    Ink.foil,
  );
}

export function school(s: Stage) {
  const goldfish = new Ensemble(s, 29, (k) => cloudFish(k));
  const silver = new Ensemble(s, 32, (k) => cloudFish(k, sea));
  const leader = s.draw(0, 0, 0, (k) => cloudFish(k, tangerine, 1));
  leader.layers.set(1);
  const ripple = s.hum(0, 0, 42, 63, "swell", 0);
  let active = 0;
  s.each((a) => {
    const t = a.t;
    active = blend(active, max(s.air.channel, a.focus, fade(4, 17, a.p.y)), 2.26, a.dt);
    const show = active > 0.027;
    leader.visible = show;
    ripple.gain = active * 0.664;
    if (show) {
      for (let i = 0; i <= 57; i++) {
        const branch = i > 27;
        const j = branch ? i - 27 : i;
        const turn = branch ? -1 : 1;
        const u = t * 0.117 * turn - j * 0.055 + (branch ? PI : 0);
        const r = j ? 21 + 9.463 * sin(j * 91.61) : 23;
        const x = r * sin(u) + (branch ? 12 : -9);
        const z = r * cos(u) * 1.514;
        const y = 32.713 + 5.36 * cos(j * 14.87) + 5.4 * sin(u * 2) + 6.234 * Number(branch);
        const yaw = atan2(turn * 1.514 * sin(u), turn * cos(u));
        const size = (1.871 + 0.699 * cos(j * 13.65)) * active;
        if (i === 0) {
          leader.position.set((ripple.x = x), y, (ripple.z = z));
          leader.rotation.set(0.071 * sin(t * 1.71), yaw, 0.183 * cos(t * 0.218), "YXZ");
          leader.scale.setScalar(5.482 * active);
        } else {
          const fish = branch ? silver : goldfish;
          fish.put(x, y, z, size, size, size, yaw, 0.064 * sin(t * 0.917 + i), turn * 0.211 * cos(u * 2));
        }
      }
    }
    silver.flush();
    goldfish.flush();
  });
}

export function fishCounter(s: Stage, x: number, z: number, yaw: number) {
  const k = s.k;
  const tray = [0.36, -0.26];
  k.local(x, 1.059, z, yaw, () => {
    for (const d of [-1, 1]) {
      k.box(1.826 * d, 0.113, 0.23, 1.813, 0.221, 1.517, 0x473041, Ink.bark);
      k.box(1.826 * d, 0.236, 0.23, 1.649, 0.048, 1.39, 0x70bddd, Ink.lacquer);
      for (let i = 0; i < 23; i++) {
        const u = s.rng(),
          v = s.rng();
        k.box(
          1.826 * d + (u - 0.5) * 1.474,
          0.292,
          -0.387 + v * 1.227,
          0.158,
          0.137,
          0.132,
          0x93d3f1,
          Ink.glass,
          u,
          0.77 * v,
          u,
        );
      }
      for (const v of tray) {
        k.local(d * 1.851, 0.47, v + 0.206, d * 0.196, () => {
          k.oval(0, 0, 0, 0.987, 0.302, 0.339, d > 0 ? sea : tangerine, Ink.porcelain, 12, 7);
          k.tri([-0.384, 0, -0.02], [-0.619, 0.16, 0], [-0.619, -0.158, 0], gold, Ink.luminous);
          k.oval(0.236, 0.069, 0.129, 0.071, 0.071, 0.076, ink, Ink.black);
        });
      }
    }
  });
  const fish = s.draw(x, 1.694, z, (k) => cloudFish(k, tangerine, 1));
  const bubble = new Ensemble(s, 18, (k) => k.oval(0, 0, 0, 1, 1, 1, 0x9aeaff, Ink.glass, 7, 5));
  let start = -9;
  s.each((a) => {
    const elapsed = a.age - start;
    const flying = fade(0.0, 0.481, elapsed) * fade(6.216, 5.143, elapsed);
    const u = elapsed * 0.9 + PI;
    const du = 1.911 * cos(u);
    const r = 1.389 + 3.127 * fade(1.84, 5.41, elapsed);
    const h = 1.478 + 0.4 * sin(a.t * 2.12) + fade(0.21, 6.17, elapsed) * 5.214;
    fish.visible = flying > 0.001;
    if (fish.visible) {
      const px = x + cos(yaw) * du + sin(yaw) * r,
        pz = z - sin(yaw) * du + cos(yaw) * r;
      fish.position.set(px, h, pz);
      fish.rotation.set(0.19 * u, yaw + 0.271 * sin(u), 0.369 * sin(u * 0.811) + 0.182, "YXZ");
      fish.scale.setScalar(flying * (0.511 + fade(0.26, 4.761, elapsed)));
      for (let j = 0; j < 18; j++) {
        const phase = (elapsed * 0.599 + 0.192 * j) % 1;
        bubble.put(
          px - 0.714 * phase + 0.521 * cos(j * 2.67),
          h + phase * 1.51,
          pz + 0.531 * sin(j * 2.41),
          0.166 * flying * sin(PI * phase),
        );
      }
    }
    bubble.flush();
  });
  return (t: number) => (start = t);
}
