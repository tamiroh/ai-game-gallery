import { Fx, type Kit, type V } from "./kit";
import { workshop } from "./walnut-case";
import { accordionKeys, accordionBass, bellows, strings } from "./fretboard";
import { fiddle } from "./luthier";
import { raisedLetters } from "./raised-letters";
import { person } from "./citizens";
import { pot } from "./architecture";

const { PI, sin, cos } = Math;
const { pine, fern, rose, light, gold, oak, walnut, ebony, ivory } = workshop;
const steel = 0xb6bfcd;
export function cabinet(k: Kit, x: number, z: number, w: number) {
  k.box(x, 0.443, z, w, 0.806, 0.836, walnut, Fx.woodgrain);
  k.box(x, 0.91, z, w + 0.024, 0.131, 0.973, oak, Fx.woodgrain);
  k.box(x, 0.841, z, w + 0.039, 0.041, 0.976, gold, Fx.chrome);
  const n = Math.round(w / 0.8);
  for (let i = 0; i < n; i++) {
    const u = x - w * 0.5 + ((i + 0.5) * w) / n;
    for (let j = 0; j < 3; j++) {
      const y = 0.211 + j * 0.227;
      k.box(u, y, z + 0.441, w / n - 0.046, 0.194, 0.058, oak, Fx.woodgrain);
      k.box(u, y, z + 0.491, 0.183, 0.059, 0.055, gold, Fx.chrome);
      k.box(u, y, z + 0.52, 0.134, 0.037, 0.014, ivory);
    }
  }
}
function vise(k: Kit) {
  k.post(0, 0, 0, 0.147, 0.113, 0x264461, Fx.panel, 12);
  k.box(0.017, 0.104, 0.079, 0.223, 0.089, 0.329, 0x284366, Fx.lacquer);
  for (const z of [0.074, 0.217]) {
    k.box(0, 0.162, z, 0.292, 0.173, 0.076, 0x1e3852, Fx.lacquer);
    k.box(0, 0.242, z, 0.299, 0.062, 0.082, steel, Fx.chrome);
  }
  k.rod([0, 0.123, 0.172], [0, 0.123, 0.331], 0.033, steel, Fx.chrome, 7);
  k.rod([0.077, 0.258, 0.334], [-0.117, -0.102, 0.334], 0.011, steel, Fx.chrome, 7);
  k.oval(-0.117, -0.102, 0.334, 0.036, 0.041, 0.036, ebony, Fx.lacquer, 8, 4);
  k.box(0, 0.291, 0.143, 0.427, 0.138, 0.086, 0xe7a354, Fx.woodgrain);
}
function curls(k: Kit) {
  for (let i = 0; i < 8; i++) {
    const a = i * 2.738;
    const x = 0.29 * cos(a),
      z = 0.171 * sin(a);
    k.local(x, 0.031, z, a * 0.621, () => {
      const p = (j: number, r: number): V => {
        const t = j * 0.713,
          f = 0.033 - j * 0.001;
        return [sin(t) * f, cos(t) * f, r];
      };
      for (let j = 0; j < 12; j++) {
        k.quad(p(j, 0), p(j + 1, 0), p(j + 1, 0.019), p(j, 0.019), 0xffbf71);
        k.quad(p(j, 0.019), p(j + 1, 0.019), p(j + 1, 0), p(j, 0), 0xe59f56);
      }
    });
  }
}
function luthier(k: Kit) {
  k.local(0, 0.038, -0.848, PI, () => {
    person(k, 1905, "dj");
    k.box(0, 1.073, -0.168, 0.381, 0.548, 0.027, 0x91462c, Fx.woodgrain);
    for (const d of [-1, 1]) k.rod([d * 0.127, 1.346, -0.184], [d * 0.149, 1.385, 0.081], 0.018, walnut, Fx.leaf, 5);
    k.box(0, 1.24, -0.185, 0.186, 0.036, 0.017, ivory, Fx.satin);
  });
  k.flat(0, 0.98, 0, 1.491, 0.781, pine, Fx.satin);
  k.local(0.122, 1.033, -0.118, -1.286, () =>
    k.pitch(0, -PI / 2, () => k.scale(1.331, () => fiddle(k, 0xe0803a, false))),
  );
  k.rod([0.179, 1.216, -0.407], [0.117, 1.11, -0.117], 0.019, ebony, Fx.chrome, 6, 0.008);
  k.rod([-0.284, 1.172, -0.164], [-0.166, 1.257, -0.486], 0.016, steel, Fx.chrome, 7);
  k.local(-1.579, 0.976, 0.29, 0, () => vise(k));
  k.local(-1.101, 0.978, 0.098, 0, () => curls(k));
  for (let i = 0; i < 4; i++) {
    const x = 0.921 + i * 0.167;
    k.post(x, 0.975, 0.178, 0.073, 0.212, i % 2 ? walnut : rose, Fx.lacquer, 11, 0.068);
    k.post(x, 1.025, 0.178, 0.074, 0.073, ivory, Fx.paint, 11);
    k.post(x, 1.187, 0.178, 0.053, 0.044, gold, Fx.chrome, 11);
  }
  k.post(1.732, 0.976, 0.017, 0.142, 0.257, fern, Fx.lacquer, 10, 0.169);
  for (let i = 0; i < 7; i++) {
    const a = i * 2.551;
    const x = 1.732 + 0.192 * sin(a),
      z = 0.021 + 0.165 * cos(a);
    const y = 1.317 + i * 0.039;
    k.rod([1.729, 1.015, 0.016], [x, y, z], 0.016, i % 3 === 2 ? gold : rose, Fx.woodgrain, 6);
    k.oval(x, y, z, 0.042, 0.11, 0.043, walnut, Fx.paint, 7, 5);
  }
  k.post(-0.741, 0.977, -0.293, 0.138, 0.048, ebony, Fx.chrome, 11);
  k.rod([-0.74, 1.01, -0.29], [-0.866, 1.533, -0.311], 0.029, gold, Fx.chrome, 7);
  k.rod([-0.863, 1.527, -0.314], [-0.478, 1.827, 0.012], 0.022, light, Fx.chrome, 7);
  k.post(-0.478, 1.613, 0.012, 0.182, 0.217, fern, Fx.lacquer, 13, 0.067);
  k.oval(-0.478, 1.61, 0.011, 0.293, 0.157, 0.279, ivory, Fx.lamp, 11, 7);
}
function accordion(k: Kit) {
  k.local(0.626, 0, 0, 0, () => accordionKeys(k));
  k.local(-0.583, 0, 0, 0, () => accordionBass(k));
  k.local(-0.5, 0, 0, 0, () => bellows(k));
}
function rack(k: Kit) {
  k.box(0, 1.919, 0.011, 4.558, 1.88, 0.115, pine, Fx.panel);
  k.box(0, 2.723, 0.08, 4.588, 0.091, 0.148, gold, Fx.chrome);
  for (let j = 0; j < 4; j++) {
    const x = (j - 1.5) * 1.064;
    const small = j === 0 || j === 2;
    k.rod([x, 2.704, 0.059], [x, 2.403, 0.296], 0.041, walnut, Fx.woodgrain, 7);
    k.local(x, small ? 1.754 : 1.536, 0.372, PI * 0.5, () =>
      k.pitch(0, -PI * 0.5, () =>
        k.local(0, 0, 0, PI * 0.5, () => k.scale(small ? 1.447 : 1.294, () => strings(k, small))),
      ),
    );
  }
  k.local(-0.697, 1.317, 1.013, PI, () => k.scale(1.373, () => accordion(k)));
  k.box(-0.702, 0.999, 1.016, 1.964, 0.056, 0.512, ebony, Fx.lacquer);
  pot(k, 1.709, 0.981, 0.942, 1.473, 431, true);
}
export function worktables(k: Kit) {
  cabinet(k, 4.68, -3.319, 4.571);
  k.local(4.68, 0, -3.319, 0, () => luthier(k));
  cabinet(k, -4.68, -4.389, 4.571);
  k.local(-4.68, 0, -5.371, 0, () => rack(k));
  for (const d of [-1, 1]) {
    const u = d * 4.68;
    k.box(u, 3.089, -5.19, 4.617, 0.574, 0.262, pine, Fx.lacquer);
    for (const y of [2.82, 3.353]) k.box(u, y, -5.149, 4.668, 0.047, 0.294, gold, Fx.chrome);
    raisedLetters(k, d > 0 ? "REPAIRS" : "ACOUSTIC", u, 3.091, -5.046, 0.288, light, 1.386, Fx.lamp);
  }
}
