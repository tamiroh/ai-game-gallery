import { type Group, Vector3 } from "three";
import { type Kit, Fx } from "./kit";
import { type TrioRig, cravat, eye } from "./trio-rig";
import { bandColors } from "./blue-shell";
import { type TrioPose } from "./tide-swing";
import { fiddle } from "./luthier";

const { cos, sin } = Math;
const { ink, navy, ivory, honey, vermilion, ruby, brass, lagoon } = bandColors;
function bill(k: Kit) {
  k.oval(0, 0.049, 0, 1.798, 1.778, 1.553, ink, Fx.lacquer, 19, 13, 0, 0, 0, 0.914);
  for (const s of [-1, 1]) {
    k.oval(s * 0.267, -0.045, 0.421, 1.061, 1.201, 0.742, ivory, Fx.porcelain, 16, 10, 0.191, -0.24 * s, s * 0.136);
    k.local(0.407 * s, 0.124, 0.747, 0.273 * s, () => {
      k.oval(0, -0.001, 0, 0.374, 0.48, 0.097, ruby, Fx.lacquer, 13, 9, 0, 0, s * 0.123);
      eye(k, 0, 0.02, 0.024, 0.156);
      k.oval(0, 0.322, -0.054, 0.252, 0.073, 0.083, ink, Fx.lacquer, 9, 5, 0, 0, -s * 0.307);
      k.oval(0.111 * s, -0.209, -0.052, 0.339, 0.12, 0.061, 0xf78e62, Fx.porcelain, 12, 7);
    });
  }
  for (const [z, w, h, d, c] of [
    [0.716, 0.664, 0.64, 0.552, ink],
    [0.832, 0.598, 0.619, 0.441, honey],
    [0.943, 0.572, 0.586, 0.523, vermilion],
    [1.091, 0.446, 0.52, 0.418, honey],
    [1.21, 0.384, 0.428, 0.524, vermilion],
  ]) {
    k.oval(0, 0.114 - 0.293 * z, z, w, h, d, c, Fx.lacquer, 14, 10, 0.246, 0, 0, 0.796);
  }
  k.oval(0, -0.248, 1.068, 0.634, 0.082, 0.742, ink, Fx.lacquer, 14, 7, 0.013);
  k.oval(0, 0.762, 0, 1.796, 0.166, 1.611, navy, Fx.lacquer, 20, 7, 0.056, 0, -0.092);
  k.oval(-0.046, 0.981, 0.012, 1.202, 0.632, 1.128, navy, Fx.paint, 18, 10, 0.051, 0, -0.093, 0.479);
  k.oval(-0.038, 0.946, 0.009, 1.275, 0.158, 1.211, lagoon, Fx.lacquer, 23, 7, 0.052, 0, -0.093, 0.304);
  k.oval(0.481, 1.042, 0.507, 0.176, 0.678, 0.129, vermilion, Fx.lacquer, 13, 8, -0.483, 0, -0.382);
  k.oval(0.549, 1.066, 0.492, 0.127, 0.532, 0.091, honey, Fx.lacquer, 13, 8, -0.447, 0, -0.804);
}
function dapper(k: Kit) {
  k.oval(0, 1.504, 0, 1.739, 2.281, 1.693, ink, Fx.lacquer, 20, 13, -0.092);
  k.oval(0, 1.349, 0.327, 1.512, 1.962, 1.474, ivory, Fx.porcelain, 20, 13, -0.018);
  k.oval(0, 0.923, -0.679, 0.886, 0.732, 1.643, navy, Fx.lacquer, 15, 9, 0.333);
  for (let i = 0; i < 3; i++) k.oval(0, 1.66 - 0.266 * i, 1.041, 0.093, 0.099, 0.09, ink, Fx.lacquer, 8, 5);
  for (const s of [-1, 1]) {
    k.post(0.382 * s, 0.183, 0.034, 0.119, 0.567, vermilion, Fx.lacquer, 11, 0.171);
    k.oval(0.419 * s, 0.144, 0.303, 0.62, 0.208, 1.065, vermilion, Fx.lacquer, 14, 8, 0, 0.306 * s);
    for (let j = -1; j <= 1; j++)
      k.oval(
        0.519 * s + 0.202 * j,
        0.138,
        0.697,
        0.221,
        0.203,
        0.512,
        vermilion,
        Fx.lacquer,
        11,
        8,
        0,
        0.183 * s + 0.399 * j,
      );
    k.oval(0.413 * s, 1.985, 0.681, 0.189, 1.022, 0.297, navy, Fx.paint, 10, 8, -0.146, 0.15 * s, -0.643 * s, 0.533);
  }
  cravat(k, 0, 2.064, 0.923, 0.344, vermilion);
}
export function bassPuffin(rig: TrioRig, stage: Group) {
  const root = rig.joint(stage, "First Mate", 4.217, 0, -0.45);
  root.rotation.y = -0.147;
  const bird = rig.joint(root, "Puffin", 0.551, 0, 0);
  rig.part(bird, dapper);
  const head = rig.joint(bird, "Puffin head", 0, 2.911, 0.03);
  rig.part(head, bill);
  const upright = rig.joint(root, "String bass", -0.851, 0, 1.113);
  const solo = rig.part(upright, (k) => {
    fiddle(k, 0xb34521, true);
    k.post(0, -0.28, 0, 0.006, 0.084, brass, Fx.chrome, 9);
    k.post(0, -0.282, 0, 0.021, 0.008, ink, Fx.rubber, 9);
  });
  const scale = 5.294;
  solo.scale.setScalar(scale);
  solo.position.y = 0.28 * scale;
  const arms = [-1, 1].map((d) => {
    const neck = d < 0;
    const top = new Vector3(0.551 + 0.604 * d, 2.089, 0.236);
    const elbow = new Vector3(),
      claw = new Vector3();
    const sleeve = rig.link(root, (k) => {
      k.oval(0, 0, 0.46, 0.622, 0.533, 1.323, ink, Fx.lacquer, 14, 10);
      k.oval(0, 0.057, 0.472, 0.418, 0.447, 1.163, navy, Fx.lacquer, 13, 8);
    });
    const feather = rig.link(root, (k) => {
      k.oval(0, 0, 0.497, 0.424, 0.431, 1.197, ink, Fx.lacquer, 12, 9);
      for (let i = -1; i <= 1; i++)
        k.oval(i * 0.117, 0, 0.661, 0.174, 0.336, 1.01, navy, Fx.lacquer, 11, 8, 0.02, i * 0.083);
      k.rod([0, 0, 0.681], [0, 0, 0.733], 0.232, lagoon, Fx.lacquer, 10);
      k.rod([0, 0, 0.743], [0, 0, 0.778], 0.207, honey, Fx.lacquer, 10);
    });
    const fingers = rig.part(root, (k) => {
      for (let i = -1; i <= 1; i++)
        k.oval(0.041 * i, 0.069 * i, 0.029, 0.223, 0.096, 0.141, ink, Fx.lacquer, 11, 7, 0, 0.041, 0.114);
    });
    fingers.name = neck ? "Stop string" : "Pluck string";
    return (q: TrioPose) => {
      const board = neck ? 0.319 - 0.006 * (q.fret - 29) : 0.067;
      const z = 0.097 - 0.156 * board;
      claw.set(neck ? -0.019 : 0.012 + 0.126 * q.pull, (0.28 + board) * scale, z * scale + 0.064);
      claw.applyQuaternion(upright.quaternion).add(upright.position);
      elbow.copy(top).lerp(claw, 0.473);
      elbow.x += d * (neck ? 0.641 : 0.328);
      elbow.y -= neck ? 0.328 : 0.542;
      elbow.z += neck ? 0.323 : 0.621;
      sleeve(top, elbow);
      feather(elbow, claw);
      fingers.position.copy(claw);
    };
  });
  return (q: TrioPose, t: number) => {
    const phase = t * 1.256637;
    upright.rotation.z = -0.091 + 0.027 * cos(phase) + q.pulse * 0.021;
    head.position.y = 2.898 + 0.068 * q.pulse;
    head.rotation.set(0.129 + 0.197 * q.pull, -0.228 + 0.161 * cos(phase), 0.131 * sin(phase), "YZX");
    for (const arm of arms) arm(q);
  };
}
