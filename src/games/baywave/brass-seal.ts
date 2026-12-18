import { type Group, Vector3 } from "three";
import { Fx, type Kit } from "./kit";
import { bandColors } from "./blue-shell";
import { type TrioRig, eye, cravat, curve } from "./trio-rig";
import { trombone, slide, slideGrip } from "./slide-brass";
import { type TrioPose } from "./tide-swing";

const { sin, cos } = Math;
const { brass, ivory, honey, ruby, ink, navy } = bandColors;
const coat = 0x294a79,
  brow = 0x375d8d,
  bib = 0xaed4db;
function officer(k: Kit) {
  k.oval(0, 0.97, -0.387, 2.404, 1.929, 2.252, coat, Fx.lacquer, 24, 12, -0.618);
  k.oval(0, 1.834, -0.211, 1.946, 2.48, 1.724, coat, Fx.lacquer, 24, 12, 0.123);
  k.oval(0, 1.637, 0.391, 1.528, 2.247, 0.726, bib, Fx.porcelain, 20, 11, 0.111);
  k.oval(0, 2.563, -0.041, 1.479, 1.776, 1.474, coat, Fx.lacquer, 20, 11, -0.029);
  k.oval(0, 2.504, 0.484, 1.093, 1.186, 0.592, ivory, Fx.porcelain, 16, 9, -0.066);
  for (const d of [-1, 1]) {
    k.oval(0.976 * d, 0.221, -0.732, 1.888, 0.409, 1.117, brow, Fx.lacquer, 16, 9, 0, -0.455 * d, 0.023);
    for (let j = 0; j < 3; j++)
      k.oval(
        (1.537 + j * 0.057) * d,
        0.186,
        -0.814 + j * 0.328,
        0.993,
        0.341,
        0.473,
        coat,
        Fx.lacquer,
        12,
        7,
        0,
        -d * (0.193 + j * 0.103),
        0,
        0.819,
      );
    k.oval(d * 0.474, 2.32, 0.377, 0.983, 0.569, 0.968, ivory, Fx.porcelain, 13, 8, 0.175, 0, d * 0.397, 0.644);
    k.rod([0.023 * d, 2.201, 0.829], [d * 0.812, 2.529, 0.684], 0.071, navy, Fx.paint, 10);
    k.rod([0.021 * d, 2.123, 0.832], [d * 0.826, 2.449, 0.664], 0.018, navy, Fx.paint, 7);
  }
  cravat(k, 0, 2.066, 0.929, 0.426, ruby);
  for (let j = 0; j < 3; j++) {
    const y = 1.583 - 0.343 * j;
    k.rod([0, y, 0.679], [0, y, 0.789 - 0.017 * j], 0.087, brass, Fx.chrome, 11);
  }
}
function cap(k: Kit) {
  k.oval(0, 0.714, 0, 1.706, 0.381, 1.553, navy, Fx.lacquer, 22, 9, 0, 0, 0, 0.641);
  k.oval(0, 0.704, 0.403, 1.667, 0.136, 1.432, ink, Fx.lacquer, 22, 8, 0.066);
  k.oval(0, 1.011, -0.065, 2.138, 0.603, 1.943, ivory, Fx.porcelain, 22, 10, 0.037, 0, 0.061, 0.641);
  k.post(0, 0.789, 0, 0.936, 0.093, navy, Fx.paint, 24, 0.978);
  k.post(0, 0.826, 0, 0.974, 0.033, honey, Fx.chrome, 26);
  k.rod([0, 1.054, 0.867], [0, 1.054, 0.978], 0.251, honey, Fx.chrome, 19);
  k.rod([0, 1.054, 0.969], [0, 1.054, 0.994], 0.21, navy, Fx.lacquer, 18);
  k.ring(0, 1.171, 1.009, 0.036, 0.013, ivory, Fx.paint, 12);
  k.post(0, 0.941, 1.011, 0.014, 0.202, ivory, Fx.lamp, 6);
  k.rod([-0.091, 1.097, 1.013], [0.091, 1.097, 1.013], 0.014, ivory, Fx.lamp, 6);
  curve(k, 11, (t) => [(t - 0.5) * 0.252, 0.941 + 0.084 * (2 * t - 1) ** 2, 1.015], 0.017, ivory, Fx.lamp);
}
function seal(k: Kit) {
  k.oval(0, 0, 0, 2.115, 1.831, 1.737, brow, Fx.lacquer, 24, 15, -0.049, 0, 0, 0.823);
  for (const d of [-1, 1]) {
    k.oval(d * 0.167, -0.089, 0.787, 0.683, 0.541, 0.602, ivory, Fx.porcelain, 14, 9);
    k.local(d * 0.414, 0.247, 0.794, d * 0.361, () => eye(k, 0, 0, 0, 0.176));
    k.oval(0.497 * d, -0.132, 0.678, 0.531, 0.242, 0.179, 0xef7267, Fx.porcelain, 11, 6, 0, d * 0.643);
    k.oval(d * 1.037, 0.052, -0.126, 0.221, 0.349, 0.217, coat, Fx.lacquer, 11, 6, 0, 0, -0.411 * d);
    k.oval(0.442 * d, 0.532, 0.654, 0.223, 0.071, 0.101, ink, Fx.lacquer, 9, 5, 0, d * 0.542, 0.089 * d);
    for (let j = 0; j < 3; j++) {
      k.rod(
        [d * 0.295, -0.042 - 0.062 * j, 1.039],
        [d * (0.824 + 0.104 * j), 0.016 - 0.166 * j, 1.119 - 0.093 * j],
        0.016,
        ink,
        Fx.lacquer,
        6,
        0.007,
      );
      k.oval(d * (0.169 + 0.04 * j), -0.036 - 0.066 * j, 1.068, 0.041, 0.04, 0.023, ink, Fx.paint, 6, 4);
    }
  }
  k.oval(0, 0.109, 1.054, 0.434, 0.28, 0.263, ink, Fx.lacquer, 13, 8, 0, 0, 0, 0.78);
  k.oval(-0.066, 0.162, 1.177, 0.126, 0.056, 0.017, ivory, Fx.porcelain, 9, 5);
  k.rod([0, 0.026, 1.062], [0, -0.23, 1.053], 0.022, ink, Fx.lacquer, 7);
  k.oval(0, -0.268, 1.024, 0.277, 0.204, 0.148, ink, Fx.lacquer, 12, 7);
  k.local(0.031, 0, 0, -0.154, () => cap(k));
}
export function sealSolo(rig: TrioRig, stage: Group) {
  const home = rig.joint(stage, "Skipper", 0.204, 0, -0.019);
  rig.part(home, officer);
  const head = rig.joint(home, "Sea lion", 0, 3.482, 0);
  rig.part(head, seal);
  const horn = rig.joint(head, "Trombone", 0, -0.268, 1.052);
  rig.part(horn, trombone);
  const slider = slide(rig, horn);
  const hands = [-1, 1].map((d) => {
    const shoulder = new Vector3(d * 0.79, 2.213, 0.287);
    const elbow = new Vector3(),
      hand = new Vector3();
    const sleeve = rig.link(home, (k) => {
      k.oval(0, 0, 0.46, 0.624, 0.543, 1.337, brow, Fx.lacquer, 16, 9);
      k.oval(0, 0.049, 0.886, 0.431, 0.381, 0.537, coat, Fx.lacquer, 12, 7);
    });
    const flipper = rig.link(home, (k) => {
      k.oval(0, 0, 0.48, 0.481, 0.327, 1.287, coat, Fx.lacquer, 14, 9);
      k.rod([0, 0, 0.411], [0, 0, 0.523], 0.221, ivory, Fx.porcelain, 12, 0.212);
      k.rod([0, 0, 0.526], [0, 0, 0.557], 0.217, ruby, Fx.lacquer, 12);
    });
    return () => {
      hand.set(d < 0 ? -0.055 : 0.427, d < 0 ? -0.192 : -0.162, d < 0 ? slider.position.z + slideGrip : 0.205);
      hand.applyQuaternion(horn.quaternion).add(horn.position).applyQuaternion(head.quaternion).add(head.position);
      elbow.copy(shoulder).lerp(hand, 0.521);
      elbow.x += d * 0.476;
      elbow.y -= 0.433;
      sleeve(shoulder, elbow);
      flipper(elbow, hand);
    };
  });
  return (q: TrioPose, t: number) => {
    head.rotation.set(
      0.039 + 0.086 * (1 - q.blow) + 0.043 * q.pulse,
      -0.188 + 0.143 * sin(t * 1.25664),
      0.051 * cos(t * 2.513),
      "YXZ",
    );
    head.position.y = 3.462 + 0.061 * q.pulse;
    slider.position.z = q.slide;
    horn.rotation.set(
      0.342 + 0.152 * (1 - q.blow) + 0.077 * cos(t * 1.571),
      -0.822 + 0.094 * sin(t * 0.942),
      -0.212,
      "YXZ",
    );
    for (const hand of hands) hand();
  };
}
