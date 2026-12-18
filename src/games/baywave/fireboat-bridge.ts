import { Kit, Fx } from "./kit";
import { type Grounds } from "./grounds";
import { raisedLetters } from "./raised-letters";
import { cream, iron } from "./scenery";
import { lifering } from "./portside";

const { PI } = Math;
const white = 0xfffbe2,
  red = 0xd31f13,
  amber = 0xffb729,
  coal = 0x222937,
  glass = 0x153959,
  steel = 0x648196;
const stack = -5.834,
  mast = -2.291;
function funnels(k: Kit) {
  for (const d of [-1, 1]) {
    const z = d * 1.48;
    k.post(stack, 3.793, z, 0.971, 2.478, red, Fx.lacquer, 20, 0.845);
    k.post(stack, 4.994, z, 0.931, 0.464, white, Fx.lacquer, 20, 0.917);
    k.post(stack, 5.346, z, 0.933, 0.172, amber, Fx.chrome, 20, 0.916);
    k.post(stack, 6.126, z, 0.917, 0.388, coal, Fx.chrome, 18);
    k.post(stack, 6.467, z, 0.897, 0.11, steel, Fx.chrome, 20);
    for (const n of [-1, 1]) {
      k.post(stack + 0.351 * n, 6.468, z, 0.351, 0.689, iron, Fx.chrome, 13);
      k.post(stack + 0.351 * n, 7.091, z, 0.372, 0.12, coal, Fx.rubber, 13);
      k.post(stack + 0.351 * n, 7.207, z, 0.336, 0.027, 0x131619, Fx.rubber, 13);
    }
    k.local(stack, 5.172, z + 0.921 * d, d === 1 ? 0 : PI, () => {
      k.box(0, 0, 0, 0.746, 0.761, 0.149, red, Fx.lacquer, 0, 0, 0.785);
      k.box(0, 0, 0.083, 0.167, 0.611, 0.057, white, Fx.lamp);
      k.box(0, 0, 0.093, 0.611, 0.169, 0.06, white, Fx.lamp);
    });
  }
  for (const x of [-7.477, -4.11]) {
    k.box(x, 4.278, 0, 0.537, 0.814, 4.448, steel, Fx.panel);
    for (const n of [-1, 1])
      for (let i = 0; i < 4; i++) k.box(x, 4.066 + i * 0.142, n * 2.226, 0.437, 0.059, 0.078, coal, Fx.chrome);
  }
}
function cabin(k: Kit) {
  k.box(2.874, 4.367, 0, 9.186, 1.142, 4.771, white, Fx.lacquer);
  k.box(2.874, 4.414, 0, 9.211, 0.264, 4.827, red, Fx.lacquer);
  k.box(2.874, 5.885, 0, 8.933, 1.961, 4.491, glass, Fx.motorGlass);
  k.box(2.907, 6.889, 0, 9.93, 0.221, 5.531, red, Fx.lacquer);
  k.box(2.907, 7.08, 0, 10.148, 0.213, 5.631, white, Fx.lacquer);
  for (const d of [-1, 1]) {
    k.local(2.878, 0, 2.341 * d, d > 0 ? 0 : PI, () => {
      k.box(0, 5.879, 0, 9.131, 1.821, 0.117, glass, Fx.motorGlass, -0.196);
      k.box(0, 4.964, 0.059, 9.389, 0.193, 0.233, coal, Fx.panel);
      k.box(0, 6.731, 0.213, 9.93, 0.124, 0.418, amber, Fx.chrome);
      for (let i = -3; i <= 3; i++) {
        k.box(1.51 * i, 5.887, 0.031, 0.176, 1.894, 0.249, white, Fx.lacquer, -0.196);
        if (i < 3) {
          k.box(1.51 * i + 0.77, 6.519, 0.213, 1.281, 0.121, 0.091, 0xffcc77, Fx.lamp, -0.196);
          k.box(1.51 * i + 0.758, 5.231, 0.004, 1.242, 0.128, 0.104, 0x437a90, Fx.motorGlass, -0.196);
        }
      }
      k.box(0, 4.442, 0.098, 5.024, 0.771, 0.136, red, Fx.lacquer);
      raisedLetters(k, "AKEBONO", 0, 4.452, 0.193, 0.481, cream, 1.326, Fx.lamp);
      for (const j of [-1, 1]) lifering(k, 3.761 * j, 4.394, 0.186, 0.414);
    });
    k.local(d > 0 ? 7.429 : -1.688, 0, 0, (d * PI) / 2, () => {
      k.box(0, 5.861, 0, 4.491, 1.891, 0.274, glass, Fx.motorGlass, -0.21);
      for (let i = -2; i <= 2; i++) k.box(i * 1.119, 5.859, 0.132, 0.119, 1.939, 0.201, white, Fx.lacquer, -0.21);
      for (let i = -2; i <= 1; i++)
        k.box((i + 0.5) * 1.117, 6.522, 0.276, 0.841, 0.087, 0.134, 0xffdb85, Fx.lamp, -0.21);
      k.box(0, 5.084, 0.026, 4.611, 0.223, 0.354, coal, Fx.panel);
      k.box(0, 6.767, 0.178, 4.761, 0.132, 0.573, red, Fx.lacquer);
      for (const n of [-1, 1]) {
        k.box(1.19 * n, 4.41, 0.186, 1.619, 0.297, 0.256, red, Fx.lacquer);
        k.box(1.19 * n, 4.414, 0.292, 1.274, 0.144, 0.11, 0xffda8b, Fx.lamp);
      }
    });
    const z = d * 2.488;
    for (let j = 0; j < 6; j++) {
      const x = -1.861 + 1.869 * j;
      k.post(x, 7.173, z, 0.047, 0.781, steel, Fx.chrome, 6);
    }
    for (const h of [7.498, 7.923]) k.rod([-1.854, h, z], [7.588, h, z], 0.047, cream, Fx.lacquer, 7);
    k.post(6.733, 7.206, 1.977 * d, 0.233, 0.727, coal, Fx.panel, 11);
    k.post(6.733, 7.886, 1.977 * d, 0.258, 0.346, d < 0 ? 0xff2911 : 0x27ed91, Fx.neon, 11);
    k.post(6.733, 8.193, 1.977 * d, 0.296, 0.126, iron, Fx.chrome, 11, 0.241);
  }
}
function aerial(k: Kit) {
  k.post(mast, 3.754, 0, 0.318, 11.041, white, Fx.lacquer, 11, 0.162);
  for (const d of [-1, 1]) {
    for (const n of [-1, 1]) {
      k.rod([mast + 1.244 * d, 5.481, 1.714 * n], [mast + 0.274 * d, 12.694, 0.397 * n], 0.078, red, Fx.chrome, 7);
      k.rod([mast + 0.274 * d, 12.694, 0.397 * n], [mast, 14.196, 0], 0.076, white, Fx.lacquer, 7);
    }
    k.rod([mast, 8.771, 0.641 * d], [mast, 10.579, 3.311 * d], 0.073, white, Fx.lacquer, 7);
    k.post(mast, 10.541, 3.451 * d, 0.077, 1.925, steel, Fx.chrome, 7, 0.05);
    k.oval(mast, 12.48, 3.451 * d, 0.215, 0.261, 0.215, d > 0 ? 0xffde79 : red, Fx.lamp, 8, 6);
    k.rod([mast, 10.701, 3.452 * d], [1.762, 7.134, 2.451 * d], 0.022, iron, Fx.wire, 5);
    k.rod([mast, 10.701, 3.452 * d], [-7.796, 3.869, 2.452 * d], 0.031, iron, Fx.wire, 5);
    k.post(mast - 0.712, 4.181, 0.373 * d, 0.049, 7.884, steel, Fx.chrome, 6);
  }
  for (let i = 0; i < 22; i++)
    k.rod([mast - 0.712, 4.61 + i * 0.328, -0.38], [mast - 0.712, 4.61 + i * 0.328, 0.38], 0.048, cream, Fx.chrome, 6);
  k.box(mast, 10.623, 0, 0.222, 0.169, 7.521, red, Fx.lacquer);
  for (const h of [8.044, 10.227, 12.444]) {
    k.box(mast, h, 0, 1.757, 0.198, 2.068, white, Fx.lacquer);
    k.box(mast, h + 0.112, 0, 1.828, 0.117, 2.169, red, Fx.lacquer);
  }
  k.post(mast, 12.624, 0, 0.371, 1.726, red, Fx.lacquer, 12, 0.258);
  k.post(mast, 14.265, 0, 0.34, 0.466, cream, Fx.lamp, 11);
  k.post(mast, 14.703, 0, 0.328, 0.31, coal, Fx.chrome, 11, 0.182);
  k.post(mast, 14.971, 0, 0.183, 1.058, white, Fx.lacquer, 10, 0.15);
  k.post(mast, 15.926, 0, 0.224, 0.461, coal, Fx.chrome, 10);
}
export function fireboatBridge(g: Grounds) {
  g.draw((k) => {
    funnels(k);
    cabin(k);
    aerial(k);
  });
  const k = new Kit();
  k.post(0, 0, 0, 0.415, 0.536, red, Fx.lacquer, 13);
  k.box(0, 0.57, 0, 5.491, 0.491, 0.348, white, Fx.lacquer);
  k.box(0, 0.423, 0, 5.531, 0.167, 0.361, coal, Fx.lacquer);
  for (const n of [-1, 1]) {
    k.box(n * 2.586, 0.574, 0, 0.397, 0.523, 0.367, red, Fx.lacquer);
    k.box(n * 2.573, 0.594, 0, 0.209, 0.216, 0.41, 0xff7316, Fx.lamp);
  }
  k.oval(0, 0.932, 0, 0.557, 0.537, 0.551, red, Fx.neon, 11, 8);
  const radar = g.s.view.mesh(k);
  radar.position.set(g.x + mast, 16.381, g.z);
  g.solid(mast, 0, 2.186, 2.141, 10.267, 7.017);
  g.solid(2.919, 0, 10.069, 5.668, 3.336, 3.855);
  return (time: number) => {
    radar.visible = radar.position.distanceToSquared(g.s.view.camera.position) < 529 ** 2;
    if (radar.visible) radar.rotation.y = time * 1.583;
  };
}
