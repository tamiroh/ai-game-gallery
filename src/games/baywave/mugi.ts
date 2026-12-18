import * as T from "three";
import { discPark, type runAt } from "./disc-run";
import { Fx, Kit, type V } from "./kit";
import { clamp, mix, smooth, TAU } from "./map";
import type { Scenery } from "./scenery";

const { sin, cos, acos, atan2, PI } = Math;
const coat = 0xd67625,
  biscuit = 0xf29537,
  peach = 0xfca456,
  cream = 0xffefcf,
  wool = 0xfff9e5,
  ink = 0x261e29,
  iris = 0x753716;
const band = 0x007e88,
  lining = 0x36d4bf,
  gold = 0xffc02f;
function muzzle(k: Kit) {
  k.oval(0, 0.012, -0.008, 0.474, 0.422, 0.428, biscuit, Fx.paint, 18, 12);
  k.oval(0, -0.064, 0.029, 0.443, 0.297, 0.387, cream, Fx.paint, 16, 10);
  k.oval(0, 0.061, 0.074, 0.445, 0.246, 0.279, biscuit, Fx.paint, 17, 10);
  for (const d of [-1, 1]) {
    k.oval(0.165 * d, -0.057, 0.068, 0.176, 0.166, 0.201, cream, Fx.paint, 11, 7, 0, 0.167 * d, -0.264 * d);
    k.oval(0.194 * d, -0.012, 0.064, 0.114, 0.111, 0.137, peach, Fx.paint, 9, 6, 0, 0.126 * d, -0.313 * d);
    k.oval(0.157 * d, -0.056, 0.166, 0.059, 0.032, 0.03, 0xffaf77, Fx.paint, 9, 5, 0.092, 0.814 * d);
    k.oval(0.104 * d, 0.106, 0.168, 0.094, 0.042, 0.052, cream, Fx.paint, 10, 6, -0.14, 0.5 * d, -0.268 * d);
    k.oval(0.094 * d, 0.011, 0.157, 0.181, 0.115, 0.115, peach, Fx.paint, 12, 7, 0.094, 0.624 * d, -0.286 * d);
  }
  k.oval(0, -0.102, 0.194, 0.246, 0.111, 0.203, ink, Fx.paint, 14, 7);
  k.oval(0, -0.033, 0.194, 0.235, 0.184, 0.219, cream, Fx.paint, 13, 8, 0.118);
  k.oval(0, 0.007, 0.204, 0.079, 0.133, 0.076, biscuit, Fx.paint, 10, 6, -0.457);
  for (const d of [-1, 1]) {
    k.oval(0.059 * d, -0.065, 0.246, 0.146, 0.097, 0.139, wool, Fx.paint, 11, 7, 0, 0.094 * d, -0.267 * d);
    for (let i = 0; i < 3; i++)
      k.oval(
        d * (0.063 + 0.016 * i),
        -0.061 + 0.013 * (i % 2),
        0.316 - 0.007 * i,
        0.008,
        0.009,
        0.007,
        0xa77353,
        Fx.paint,
        6,
        4,
      );
  }
  k.oval(0, -0.02, 0.304, 0.136, 0.077, 0.068, ink, Fx.rubber, 13, 8, 0.19, 0, 0, 0.676);
  k.oval(-0.017, -0.004, 0.334, 0.044, 0.012, 0.012, 0xb09c9c, Fx.chrome, 8, 5);
  k.rod([0, -0.04, 0.311], [0, -0.102, 0.301], 0.004, ink, Fx.rubber, 6);
}
function glance(k: Kit) {
  for (const d of [-1, 1]) {
    k.oval(d * 0.11, 0, 0.186, 0.091, 0.107, 0.067, ink, Fx.paint, 13, 9, 0.082, 0.412 * d, -0.234 * d);
    k.oval(d * 0.109, -0.003, 0.196, 0.077, 0.086, 0.049, iris, Fx.lacquer, 12, 7, 0.082, 0.421 * d, -0.214 * d);
    k.oval(d * 0.108, 0.007, 0.207, 0.062, 0.075, 0.034, ink, Fx.paint, 10, 7);
    k.oval(d * 0.108 - 0.008, 0.021, 0.224, 0.022, 0.024, 0.014, wool, Fx.lamp, 8, 6);
    k.oval(d * 0.108 + 0.01, -0.017, 0.222, 0.011, 0.01, 0.009, 0xffbf67, Fx.white, 7, 5);
  }
}
function ear(k: Kit, d: number) {
  const tip: V = [0.076 * d, 0.199, -0.014];
  const a: V = [-0.119 * d, -0.023, 0.058],
    b: V = [0.116 * d, -0.033, 0.064],
    c: V = [0.027 * d, -0.049, -0.14];
  const patch = (a: V, b: V, c: V, color: number) => {
    k.tri(a, b, c, color);
    k.tri(b, a, c, color);
  };
  patch(a, b, tip, biscuit);
  patch(a, tip, c, coat);
  patch(c, tip, b, coat);
  patch([-0.066 * d, -0.008, 0.064], [0.101 * d, -0.014, 0.074], [0.069 * d, 0.164, 0.007], 0x873a2b);
  patch([-0.054 * d, -0.018, 0.073], [0.079 * d, -0.023, 0.081], [0.067 * d, 0.13, 0.034], 0xf19778);
  k.oval(0.076 * d, 0.19, -0.013, 0.031, 0.045, 0.041, coat, Fx.paint, 9, 5);
  for (let j = 0; j < 3; j++) k.oval(0.036 * d * (j - 1), 0.003, 0.064, 0.061, 0.079, 0.047, cream, Fx.paint, 7, 5);
}
function mantle(k: Kit) {
  k.oval(0, 0.012, -0.038, 0.436, 0.412, 0.914, coat, Fx.paint, 15, 10, -0.063);
  k.oval(0, -0.071, 0.067, 0.406, 0.345, 0.824, cream, Fx.paint, 15, 9, -0.096);
  k.oval(0, 0.046, 0.026, 0.462, 0.383, 0.875, biscuit, Fx.paint, 16, 9, 0.017);
  k.oval(0, -0.01, 0.27, 0.438, 0.497, 0.464, cream, Fx.paint, 15, 9, 0.094);
  k.oval(0, 0.121, 0.324, 0.411, 0.49, 0.388, biscuit, Fx.paint, 15, 10, 0.286);
  k.oval(0, 0.091, 0.391, 0.346, 0.458, 0.319, wool, Fx.paint, 15, 10, 0.241);
  for (const d of [-1, 1]) {
    k.oval(0.127 * d, 0.011, -0.298, 0.187, 0.314, 0.322, peach, Fx.paint, 12, 8, 0.163);
    k.oval(0.168 * d, 0.044, 0.273, 0.137, 0.297, 0.289, biscuit, Fx.paint, 13, 8, 0.343);
  }
  k.oval(0, 0.161, 0.358, 0.492, 0.199, 0.449, band, Fx.paint, 17, 8, -0.459);
  k.oval(0, 0.174, 0.344, 0.502, 0.153, 0.453, lining, Fx.paint, 17, 8, -0.459);
  k.oval(0, 0.106, 0.523, 0.286, 0.218, 0.074, band, Fx.paint, 13, 7, 0.371, 0, 0, 0.77);
  k.rod([0, 0.049, 0.553], [0, 0.013, 0.565], 0.017, ink, Fx.paint, 7);
  k.oval(0, 0.009, 0.572, 0.076, 0.077, 0.033, gold, Fx.chrome, 13, 8);
  for (const d of [-1, 1])
    k.oval(0.051 * d, 0.246, 0.126, 0.105, 0.114, 0.219, band, Fx.paint, 10, 7, -0.285, 0.448 * d);
}
function curl(k: Kit) {
  for (let i = 0; i < 12; i++) {
    const t = i / 11,
      a = 4.457 * t - 0.744;
    const r = 0.178 - 0.06 * t;
    const c = i >= 9 ? cream : i > 6 ? peach : i < 2 ? coat : biscuit;
    const w = 0.123 + 0.053 * sin(PI * t) - 0.067 * t ** 6;
    k.oval(0, 0.149 + r * sin(a), -r * cos(a) + 0.057, w, w * 0.966, w * 1.238, c, Fx.paint, 10, 7, PI / 2 - a);
  }
}

type Pose = ReturnType<typeof runAt>;
function paws(s: Scenery, k: Kit, body: T.Object3D) {
  const a = 0.311,
    b = 0.325;
  return [-1, 1].flatMap((d) =>
    [-1, 1].map((side) => {
      const front = d > 0,
        x = side * (front ? 0.155 : 0.14),
        z = front ? 0.284 : -0.295;
      k.oval(
        0,
        -0.056,
        0,
        front ? 0.157 : 0.22,
        front ? 0.262 : 0.324,
        front ? 0.194 : 0.266,
        biscuit,
        Fx.paint,
        13,
        8,
      );
      k.rod([0, -0.066, 0], [0, -a, 0], front ? 0.074 : 0.094, peach, Fx.paint, 9, 0.057);
      k.oval(0, -a, 0, 0.132, 0.123, 0.134, peach, Fx.paint, 10, 6);
      const upper = s.view.mesh(k, body);
      upper.position.set(x, 0, z);
      const ankle: V = [0, -0.154, front ? 0.019 : -0.072];
      k.rod([0, 0, 0], ankle, 0.061, peach, Fx.paint, 9, 0.051);
      k.oval(...ankle, 0.116, 0.131, 0.11, cream, Fx.paint, 10, 6);
      k.rod(ankle, [0, -b, 0], 0.051, cream, Fx.paint, 9, 0.043);
      const shin = s.view.mesh(k, upper);
      shin.position.y = -a;
      k.oval(0, -0.03, 0.04, 0.136, 0.064, 0.18, ink, Fx.rubber, 11, 5);
      k.oval(0, 0, 0.028, 0.143, 0.119, 0.185, cream, Fx.paint, 12, 7, 0, 0, 0, 0.76);
      for (let i = -1; i <= 1; i++) k.oval(0.04 * i, -0.015, 0.097, 0.062, 0.072, 0.086, wool, Fx.paint, 8, 5);
      const paw = s.view.mesh(k, shin);
      paw.position.y = -b;
      return (q: Pose) => {
        const turn = sin(PI * smooth(13.824, 15.684, q.t));
        const gait = q.running * (1 - q.jump);
        const phase = q.phase / TAU + (front ? 0.268 : 0.741) + 0.077 * side;
        const cycle = phase - Math.floor(phase);
        const step = clamp((cycle - 0.244) / 0.756);
        const push = cycle < 0.244 ? 0.5 - cycle / 0.244 : smooth(0, 1, step) - 0.5;
        const travel = (front ? 0.036 : -0.073) + gait * 0.566 * push + side * 0.031 * turn * sin(q.t * 19);
        const dz = mix(travel, d * 0.407, q.jump);
        const y =
          0.582 +
          q.bob -
          sin(q.pitch) * z -
          0.068 -
          gait * 0.159 * sin(step * PI) -
          0.227 * q.jump -
          0.088 * turn * clamp(side * d * sin(q.t * 19));
        const knee = -d * acos(clamp((dz * dz + y * y - a * a - b * b) / (2 * a * b), -1, 1));
        const angle = atan2(-dz, y) - atan2(b * sin(knee), a + b * cos(knee));
        upper.rotation.x = angle - q.pitch;
        shin.rotation.x = knee;
        paw.rotation.x = -angle - knee + 0.188 * q.jump + 0.321 * gait * sin(step * TAU);
      };
    }),
  );
}

export function mugi(s: Scenery, park: T.Group) {
  const root = new T.Group(),
    k = new Kit();
  park.add(root);
  mantle(k);
  const body = s.view.mesh(k, root);
  const legs = paws(s, k, body);
  muzzle(k);
  const head = s.view.mesh(k, root);
  glance(k);
  const eyes = s.view.mesh(k, head);
  eyes.position.y = 0.037;
  const ears = [-1, 1].map((d) => {
    ear(k, d);
    const part = s.view.mesh(k, head);
    part.position.set(d * 0.126, 0.149, -0.019);
    return part;
  });
  k.oval(0, -0.016, 0.068, 0.183, 0.093, 0.161, cream, Fx.paint, 11, 7, 0.169);
  k.oval(0, 0.004, 0.084, 0.174, 0.058, 0.159, ink, Fx.paint, 11, 7);
  k.oval(0, 0.019, 0.125, 0.106, 0.052, 0.117, 0xff7083, Fx.paint, 12, 7, 0.227);
  const jaw = s.view.mesh(k, head);
  jaw.position.set(0, -0.132, 0.127);
  k.oval(0, 0, 0, 0.104, 0.074, 0.181, 0xff6477, Fx.paint, 10, 6, 0.53);
  k.oval(0, -0.022, 0.02, 0.006, 0.036, 0.137, 0xd14e57, Fx.paint, 7, 4, 0.53);
  const tongue = s.view.mesh(k, jaw);
  tongue.position.set(0, -0.008, 0.15);
  curl(k);
  const tail = s.view.mesh(k, body);
  tail.position.set(0, 0.096, -0.364);
  return (q: Pose) => {
    const { t, running, yaw, phase, headYaw, headPitch, carrying } = q;
    root.position.set(q.x, 0.042 + q.height, q.z);
    root.rotation.y = yaw;
    body.rotation.x = q.pitch;
    body.position.y = 0.582 + q.bob;
    for (const leg of legs) leg(q);
    head.position.set(0, q.face.y - 0.042 - q.height, 0.419 + 0.068 * running);
    head.rotation.set(headPitch, headYaw, 0.125 * headYaw, "YXZ");
    eyes.scale.y = 0.039 + 0.961 * smooth(0.998, 0.971, cos(PI * t * 0.625 + sin((t * PI) / 2)));
    for (const [i, ear] of ears.entries()) {
      ear.rotation.x = -0.055 - 0.475 * running + 0.259 * q.jump + 0.168 * sin(phase - 0.411) * running;
      ear.rotation.z = (i ? 1 : -1) * (0.087 * sin(PI * t * 2) + 0.322 * q.bark);
    }
    jaw.rotation.x = 0.231 + 0.071 * cos(t * 6 * PI) + 0.342 * q.bark - 0.247 * carrying;
    tongue.scale.z = (1 - carrying) * (1 + 0.146 * sin(t * 8 * PI));
    tongue.visible = carrying < 0.832 && q.jump < 0.541;
    tail.rotation.y = sin(PI * t * 4) * (0.514 - 0.331 * running);
    tail.rotation.z = sin(PI * t * 4 + 0.54) * (0.543 - 0.312 * running);
    tail.rotation.x = 0.127 + 0.195 * sin(phase) * running - 0.521 * q.jump;
    s.view.contacts.stamp(discPark.x + q.x, discPark.z + q.z, -yaw, 1.082, 1.626, 0.423 - 0.31 * q.height, 0.068);
  };
}
