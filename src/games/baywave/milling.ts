import * as T from "three";
import { Kit, Fx, tone, type V } from "./kit";
import { badge } from "./signs";
import { TAU, dice } from "./map";
import { flourMill, rotorSpeed } from "./grist";
import { cream, iron, type Scenery } from "./scenery";
import type { Simulation } from "./simulation";

const { sin, cos, PI } = Math;
const oak = 0x8c4829,
  pine = 0xba7236,
  coal = 0x352828,
  flax = 0xf5c159,
  cedar = 0x592914;
const brass = 0xdf9335,
  bronze = 0x9f4f1f,
  glow = 0xffb851,
  linen = 0xe7c297,
  red = 0xbf2d21;
const axle = 2.362,
  runner = 1.281,
  hub = 17.713;
function collar(k: Kit, x: number, y: number, z: number, r: number, h: number, f = brass) {
  k.post(x, y - h * 0.5, z, r, h, f, Fx.chrome, 16);
  for (let i = 0; i < 8; i++) {
    const a = (TAU * (i + 0.5)) / 8;
    const bolt = (d: number): V => [x + d * sin(a), y, z + d * cos(a)];
    k.rod(bolt(r - 0.031), bolt(r + 0.037), 0.039, coal, Fx.chrome, 6);
  }
}
function crown(k: Kit) {
  const n = 48,
    r = 2.602;
  const at = (i: number, d: number, z: number): V => [cos((i * TAU) / n) * d, sin((i * TAU) / n) * d, z];
  for (let i = 0; i < n; i++) {
    const a = (i * TAU) / n;
    k.box(...at(i, r, 1.427), 0.483, 0.364, 0.414, tone(oak, 1.099 - 0.119 * (i % 2)), Fx.woodgrain, 0, 0, a);
    k.box(...at(i, r, 0.987), 0.279, 0.154, 0.677, pine, Fx.woodgrain, 0, 0, a);
    for (const q of [-1, 1]) {
      k.rod(at(i, r + q * 0.177, 1.616), at(i + 1, r + q * 0.177, 1.616), 0.073, brass, Fx.chrome, 6, 0.073, false);
      k.rod(at(i, r + q * 0.188, 1.211), at(i + 1, r + q * 0.188, 1.211), 0.057, iron, Fx.chrome, 6, 0.057, false);
    }
    if (i % 6 === 0) {
      k.box(...at(i, r / 2, 1.417), r, 0.254, 0.284, oak, Fx.woodgrain, 0, 0, a);
      k.box(...at(i, r / 2, 1.249), r * 0.929, 0.133, 0.073, brass, Fx.chrome, 0, 0, a);
      k.rod(at(i, r - 1.026, 1.049), at(i, r - 0.519, 1.347), 0.093, cedar, Fx.woodgrain, 7);
    }
    if (i % 2 === 0) k.rod(at(i, r, 1.594), at(i, r, 1.717), 0.058, brass, Fx.chrome, 7);
  }
  k.rod([0, 0, -4.086], [0, 0, 4.676], 0.367, oak, Fx.woodgrain, 12);
  for (const z of [-3.56, -2.889, -0.412, 0.343, 1.292, 2.036, 3.497])
    k.rod([0, 0, z - 0.101], [0, 0, z + 0.101], z === 1.292 ? 0.686 : 0.42, brass, Fx.chrome, 12);
}
function wheel(k: Kit, x: number, y: number, r: number, n: number, dark: boolean) {
  for (const j of [-1, 1]) {
    const h = y + j * 0.26;
    k.post(x, h - 0.094, 0, r - 0.127, 0.188, dark ? oak : pine, Fx.woodgrain, 32);
    k.post(x, h - 0.034, 0, r - 0.087, 0.076, bronze, Fx.chrome, 32);
    for (let i = 0; i < 8; i++) {
      const a = (i * TAU) / 8;
      k.post(x + 0.737 * r * sin(a), h - 0.107, 0.737 * r * cos(a), 0.073, 0.214, coal, Fx.chrome, 6);
    }
    collar(k, x, h + 0.123 * j, 0, r * 0.381, 0.119, brass);
  }
  for (let i = 0; i < n; i++) {
    const a = ((i + 0.5) * TAU) / n;
    k.box(
      x + r * sin(a),
      y,
      r * cos(a),
      ((PI * r) / n) * 0.949,
      0.496,
      0.391,
      i % 2 === 0 ? pine : linen,
      Fx.woodgrain,
      0,
      a,
    );
  }
}
function drive(k: Kit) {
  const y = hub - 2.602;
  k.post(0, 0.027, 0, 0.248, y + 0.653, oak, Fx.woodgrain, 12, 0.241);
  for (const d of [-1, 1]) {
    k.post(0, y + d * 0.451 - 0.088, 0, 1.028, 0.176, oak, Fx.woodgrain, 32);
    collar(k, 0, y + d * 0.631, 0, 0.465, 0.189);
    for (let i = 0; i < 8; i++) {
      const a = i * PI * 0.25;
      k.post(0.681 * cos(a), y + d * 0.495 - 0.07, 0.681 * sin(a), 0.057, 0.151, coal, Fx.chrome, 6);
    }
  }
  for (let i = 0; i < 16; i++) {
    const a = ((i + 0.5) * TAU) / 16;
    k.post(0.868 * sin(a), y - 0.481, 0.868 * cos(a), 0.081, 0.962, pine, Fx.woodgrain, 9);
  }
  for (const height of [0.576, 2.732, 3.197, 5.264, 11.706, 13.156, 13.79]) collar(k, 0, height, 0, 0.289, 0.182, iron);
  wheel(k, 0, 4.524, (axle * 2) / 3, 32, true);
}
function stone(k: Kit) {
  k.post(0, 1.148, 0, runner, 0.393, 0xb3a49a, Fx.rubble, 48, runner - 0.061);
  for (let i = 0; i < 28; i++) {
    const a = (i * TAU) / 28;
    k.local(0, 1.538, 0, a, () => {
      k.box(0.087, 0.003, 0.749, 0.029, 0.012, 0.874, 0x675747, Fx.paint, 0, 0.168);
      if (i % 4 === 0) k.box(0, -0.184, runner - 0.013, 0.138, 0.254, 0.061, iron, Fx.chrome);
    });
  }
  k.post(0, 1.221, 0, runner + 0.021, 0.093, iron, Fx.chrome, 48);
  k.post(0, 1.401, 0, runner - 0.018, 0.043, bronze, Fx.chrome, 48);
  k.post(0, 1.508, 0, 0.268, 3.877, pine, Fx.woodgrain, 10, 0.143);
  for (const h of [1.571, 1.78, 3.69, 5.293]) collar(k, 0, h, 0, h < 1.8 ? 0.341 : 0.219, 0.123, iron);
  wheel(k, 0, 4.524, axle / 3, 16, false);
}
function column(k: Kit, x: number, z: number, base: number, h: number) {
  k.box(x, base + h * 0.5, z, 0.297, h, 0.297, oak, Fx.woodgrain);
  for (const y of [base + 0.332, base + h - 0.368]) {
    k.box(x, y, z, 0.326, 0.163, 0.326, iron, Fx.panel);
    k.box(x, y, z, 0.358, 0.081, 0.355, brass, Fx.chrome);
  }
}
function hopper(k: Kit) {
  k.post(0, 0.164, 0, runner + 0.11, 0.798, mortar, Fx.rubble, 44);
  k.post(0, 0.963, 0, runner + 0.119, 0.12, oak, Fx.woodgrain, 44);
  k.post(0, 1.083, 0, runner + 0.055, 0.068, cream, Fx.stone, 44);
  for (const side of [-1, 1]) {
    column(k, side * 1.282, -0.651, 0.211, 3.137);
    k.box(0, 3.246, -0.732, 2.961, 0.181, 0.296, pine, Fx.woodgrain);
    k.box(0, 2.766, -0.978, 2.429, 0.146, 0.189, oak, Fx.woodgrain);
    k.rod([side * 1.215, 1.971, -0.641], [side * 0.69, 2.723, -0.993], 0.091, oak, Fx.woodgrain, 6);
    k.rod([side * 0.447, 2.141, -0.536], [side * 0.643, 2.879, -0.553], 0.062, coal, Fx.chrome, 6);
    k.box(side * 0.139, 2.073, -0.547, 0.061, 0.184, 0.931, pine, Fx.woodgrain, -0.35);
  }
  k.box(0, 1.999, -0.583, 0.333, 0.061, 0.884, oak, Fx.woodgrain, 0.293);
  k.local(0, 0, -0.961, PI * 0.25, () => {
    k.post(0, 2.116, 0, 0.21, 1.063, pine, Fx.woodgrain, 4, 1.09);
    k.post(0, 3.132, 0, 1.168, 0.147, cedar, Fx.woodgrain, 4);
    k.post(0, 3.264, 0, 1.091, 0.034, flax, Fx.sand, 4);
  });
  k.oval(0.071, 3.284, -0.936, 1.338, 0.317, 1.261, flax, Fx.sand, 13, 7);
  const r = dice(92345);
  for (let i = 0; i < 197; i++) {
    const x = (r() - 0.5) * 1.512,
      z = (r() - 0.5) * 1.481;
    const y = 3.279 + 0.166 * Math.max(0, 1 - (x * x + z * z) * 1.886) + r() * 0.043;
    k.oval(x, y, -0.961 + z, 0.049, 0.039, 0.087, tone(flax, 0.763 + r() * 0.511), Fx.paint, 6, 3, 0.249, r() * 5);
  }
  k.box(0, 0.99, 1.496, 0.427, 0.091, 0.913, oak, Fx.woodgrain, 0.414);
  for (const d of [-1, 1]) k.box(d * 0.201, 1.092, 1.51, 0.068, 0.216, 0.938, pine, Fx.woodgrain, 0.414);
  k.box(0, 1.059, 1.525, 0.329, 0.041, 0.829, cream, Fx.sand, 0.414);
}
const mortar = 0xb49477;

export function sack(k: Kit, x: number, y: number, z: number, color: number, full = true) {
  const fabric = full ? 0xdaa570 : 0xd69b62;
  k.local(x, y, z, 0, () => {
    k.oval(0, 0.383, 0, 0.793, 0.847, 0.767, fabric, Fx.wicker, 15, 8, 0.033, 0.192, 0, 0.754);
    k.post(0, 0.234, 0, 0.403, 0.127, color, Fx.wicker, 17, 0.416);
    k.post(0, 0.381, 0, 0.418, 0.047, cream, Fx.wicker, 17);
    if (full) {
      k.post(0, 0.587, 0, 0.394, 0.314, fabric, Fx.wicker, 15, 0.108);
      k.post(0, 0.874, 0, 0.121, 0.136, fabric, Fx.wicker, 11, 0.247);
      k.post(0, 0.849, 0, 0.147, 0.078, cedar, Fx.wicker, 12);
    } else {
      k.post(0, 0.609, 0, 0.341, 0.217, linen, Fx.wicker, 19, 0.421);
      k.post(0, 0.818, 0, 0.413, 0.037, cream, Fx.sand, 19);
      k.oval(0, 0.858, 0, 0.716, 0.171, 0.73, cream, Fx.sand, 12, 6);
    }
  });
}
export function cask(k: Kit, x: number, y: number, z: number, s = 1) {
  k.local(x, y, z, 0, () => {
    k.post(0, 0, 0, 0.43 * s, 0.593 * s, pine, Fx.woodgrain, 15, 0.497 * s);
    k.post(0, 0.593 * s, 0, 0.497 * s, 0.561 * s, pine, Fx.woodgrain, 15, 0.429 * s);
    for (let j = 0; j < 15; j++) {
      const a = (j * TAU) / 15;
      const p = (r: number, h: number): V => [s * r * sin(a), s * h, s * r * cos(a)];
      k.rod(p(0.431, 0), p(0.499, 0.594), 0.014 * s, cedar, Fx.paint, 4, 0.014 * s, false);
      k.rod(p(0.499, 0.594), p(0.432, 1.153), 0.014 * s, cedar, Fx.paint, 4, 0.014 * s, false);
    }
    for (const h of [0.073, 0.387, 0.806, 1.094])
      k.post(0, h * s, 0, (0.518 - 0.113 * Math.abs(0.589 - h)) * s, 0.066 * s, iron, Fx.chrome, 15);
    k.post(0, 1.152 * s, 0, 0.389 * s, 0.017 * s, tone(oak, 1.14), Fx.woodgrain, 15);
  });
}
function warehouse(k: Kit) {
  k.post(0, 0.008, 0, 5.996, 0.155, mortar, Fx.stone, 24);
  k.post(0, 10.477, 0, 4.812, 0.213, oak, Fx.woodgrain, 24);
  k.local(axle, 0, 0, 0, () => hopper(k));
  sack(k, axle, 0.093, 2.108, red, false);
  for (let j = 0; j < 2; j++)
    for (let i = 0; i < 4 - j; i++) {
      sack(k, (i - 1.5) * 0.843 + 0.399 * j, 0.134, -4.918 + 0.841 * j, i % 2 ? red : 0x406c78);
      sack(k, -4.713 + 0.923 * j, 0.171, (i - 1.5) * 0.831 + 0.317 * j, i % 2 ? red : 0x276374);
      if (j === 1) sack(k, -4.229, 0.914, (i - 1.5) * 0.833 + 0.357 * j, 0x276374);
    }
  cask(k, -2.541, 0.178, 2.467, 0.966);
  cask(k, -3.744, 0.172, 2.576, 1.177);
  cask(k, 3.617, 0.187, -3.152, 0.982);
  cask(k, 3.139, 0.169, -3.995, 0.876);
  cask(k, 4.545, 0.177, -1.973, 0.981);
  for (let j = 0; j < 8; j++) {
    k.local(0, 0, 0, (j + 0.5) * PI * 0.25, () => {
      for (const [base, h, r] of [
        [0.162, 5.272, 4.737],
        [6.051, 4.293, 4.363],
        [10.652, 7.841, 3.948],
      ]) {
        k.box(0, h + base, 0, 0.343, 0.367, 2 * r, oak, Fx.woodgrain);
        column(k, 0, r - 0.141, base, h);
        k.rod([0, base + h - 1.467, r - 0.123], [0, base + h - 0.011, r - 1.437], 0.129, pine, Fx.woodgrain, 6, 0.149);
      }
      k.oval(0, 4.219, 3.891, 0.296, 0.414, 0.293, glow, Fx.lamp, 9, 5);
      k.post(0, 4.389, 3.891, 0.217, 0.159, brass, Fx.chrome, 9, 0.077);
      k.post(0, 4.476, 3.891, 0.026, 1.019, coal, Fx.chrome);
      k.post(0, 3.991, 3.891, 0.183, 0.076, coal, Fx.chrome);
    });
  }
  for (const d of [-1, 1]) {
    for (const z of [-1.31, 1.297]) {
      column(k, axle * 0.5 + d * 2.719, z, 0.163, 5.249);
    }
    k.box(axle * 0.5, 5.079, d * 1.411, 6.603, 0.237, 0.333, cedar, Fx.woodgrain);
    k.box(d * 2.338, 16.019, -1.469, 0.338, 0.457, 3.237, oak, Fx.woodgrain);
    k.box(d * 2.341, 15.767, -1.471, 0.282, 0.136, 3.237, bronze, Fx.chrome);
    k.box(0, 17.041, d * 3.171, 5.347, 0.489, 0.482, pine, Fx.woodgrain);
    k.rod([0, 17.641, d * 2.961], [0, 17.641, d * 3.356], 0.571, coal, Fx.chrome, 12);
  }
  k.local(-2.836, 0, -3.724, 0.598, () => {
    k.box(0, 3.146, -0.421, 2.782, 1.519, 0.108, cedar, Fx.woodgrain);
    badge(k, 0, 3.146, -0.349, 2.642, 1.392, "mistral");
    for (let j = 0; j < 3; j++) {
      k.box(0, 1.044 + j * 0.618, -0.261, 2.242, 0.121, 0.623, oak, Fx.woodgrain);
      for (let i = 0; i < 5; i++) {
        const x = i * 0.406 - 0.841;
        const y = 1.11 + 0.618 * j;
        k.post(x, y, -0.181, 0.156, 0.298, i % 3 === 2 ? 0xfcbb55 : cream, Fx.porcelain, 9, 0.148);
        k.post(x, y + 0.282, -0.181, 0.138, 0.074, red, Fx.paint, 9, 0.103);
        k.post(x, y + 0.153, -0.181, 0.167, 0.056, 0x205566, Fx.porcelain, 9, 0.163);
      }
    }
    for (const d of [-1, 1]) column(k, 1.166 * d, -0.228, 0.17, 2.296);
  });
  k.local(2.732, 0, -3.39, -0.531, () => {
    for (let i = 0; i < 6; i++) {
      const y = 1.314 + i * 0.083;
      const x = (i - 2.5) * 0.283;
      k.rod([x, 0.167, -0.381], [x + 0.7, y + 0.45, -0.716], 0.021, flax, Fx.paint, 6);
      k.oval(x + 0.691, y + 0.39, -0.683, 0.261, 0.741, 0.171, flax, Fx.wicker, 9, 6, 0, 0.27, -0.37);
    }
    cask(k, 0, 0.17, 0, 0.866);
  });
  const r = dice(1231);
  for (let i = 0; i < 37; i++) {
    const t = (TAU * i) / 37;
    const d = 1.756 + r() * 0.694;
    k.oval(
      axle + cos(t) * d,
      0.182,
      sin(t) * d,
      0.093 + 0.251 * r(),
      0.012,
      0.038 + 0.374 * r(),
      0xe5ba7e,
      Fx.sand,
      7,
      3,
      0,
      r() * PI,
    );
  }
}
function flour(k: Kit) {
  const r = dice(62842);
  for (let j = 0; j < 83; j++) {
    k.oval(
      0.293 * (r() - 0.5),
      r() * 0.478,
      0.131 * (r() - 0.5),
      0.024,
      0.081,
      0.022,
      tone(cream, 1.064 - 0.247 * r()),
      Fx.sand,
      5,
      4,
    );
  }
}
export function woodwork(s: Scenery) {
  const k = new Kit();
  const { x, y, z } = flourMill;
  s.detail(x, z, 48, (k) => k.local(x, y, z, 0, () => warehouse(k)));
  const plant = new T.Group();
  crown(k);
  const gear = s.view.mesh(k, plant);
  drive(k);
  const spindle = s.view.mesh(k, plant);
  stone(k);
  const bed = s.view.mesh(k, plant);
  const mote = dice(21887);
  for (let i = 0; i < 497; i++) {
    const h = mote() * 4.113 + 0.651 + (i < 138 ? 11.64 : 0);
    const r = 0.006 + 0.017 * mote();
    k.oval((mote() - 0.5) * 6.418, h, (mote() - 0.5) * 4.61, r, r, r, cream, Fx.flour, 4, 2);
  }
  const dust = s.view.mesh(k, plant);
  dust.layers.disable(1);
  plant.position.set(x, y, z);
  s.view.scene.add(plant);
  gear.position.y = hub;
  bed.position.x = axle;
  const grain = Array.from({ length: 5 }, () => {
    flour(k);
    return s.view.mesh(k, plant);
  });
  return (sim: Simulation, time: number) => {
    plant.visible = Math.abs(sim.p.x - x) < 37 && Math.abs(sim.p.z - z) < 37;
    if (!plant.visible) return;
    const theta = time * rotorSpeed(0);
    gear.rotation.z = theta;
    spindle.rotation.y = theta * 3;
    bed.rotation.y = -theta * 6;
    for (const [i, mesh] of grain.entries()) {
      const phase = (time * 3.624 + i * 0.2) % 1;
      mesh.position.set(axle, 1.857 - 0.463 * phase, -0.172);
      mesh.scale.set(1, 0.654, 0.942);
    }
  };
}
