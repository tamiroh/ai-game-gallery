import * as T from "three";
import { Fx, Kit, tone } from "./kit";
import { cap, leatherBall, mitt, slugger } from "./baseball";
import { clamp, smooth, TAU, type Point } from "./map";
import { cream, iron, type Scenery } from "./scenery";

const up = new T.Vector3(0, 1, 0);
const ivory = 0xfff5dd;
const inset = 0x252748;
const direction = new T.Vector3();
function segment(mesh: T.Mesh, start: T.Vector3, end: T.Vector3) {
  direction.subVectors(end, start);
  mesh.position.copy(start);
  mesh.scale.y = direction.length();
  mesh.quaternion.setFromUnitVectors(up, direction.normalize());
}
function limb(upper: T.Mesh, lower: T.Mesh, hand: T.Mesh, half: number) {
  const elbow = new T.Vector3(),
    bend = new T.Vector3();
  return (joint: T.Vector3, x: number, y: number, z: number) => {
    const end = hand.position;
    direction.subVectors(end, joint);
    const length = direction.length();
    direction.normalize();
    bend.set(x, y, z);
    bend.addScaledVector(direction, -bend.dot(direction)).normalize();
    elbow
      .lerpVectors(joint, end, 0.5)
      .addScaledVector(bend, Math.sqrt(Math.max(0, half * half - 0.25 * length * length)));
    segment(upper, joint, elbow);
    segment(lower, elbow, end);
  };
}
function outfit(s: Scenery, group: T.Group, c: number, skin: number, pitch = false) {
  const k = new Kit();
  const dark = tone(c, 0.527);
  k.oval(0, 0.252, 0, 0.527, 0.597, 0.363, c, Fx.paint, 12, 8, 0, 0, 0, 0.589);
  k.oval(0, -0.034, 0, 0.449, 0.243, 0.318, ivory, Fx.paint, 12, 6, 0, 0, 0, 0.625);
  k.oval(0, 0.017, 0, 0.472, 0.083, 0.339, inset, Fx.paint, 13, 6, 0, 0, 0, 0.521);
  k.box(0, 0.027, -0.177, 0.094, 0.062, 0.023, 0xe9b254, Fx.chrome);
  k.oval(0, 0.471, -0.019, 0.246, 0.128, 0.317, ivory, Fx.paint, 10, 6);
  k.post(0, 0.455, 0, 0.102, 0.211, skin, Fx.paint, 8);
  k.box(0, 0.285, -0.184, 0.018, 0.354, 0.019, dark);
  for (let i = 0; i < 4; i++) k.oval(0, 0.154 + 0.084 * i, -0.195, 0.026, 0.026, 0.02, cream, Fx.paint, 6, 4);
  k.box(0.149, 0.344, -0.168, 0.082, 0.066, 0.019, ivory, Fx.paint, 0, -0.237);
  k.box(0.15, 0.348, -0.18, 0.035, 0.042, 0.013, c);
  for (const d of [-1, 1])
    k.box(d * 0.084, 0.461, 0.146, 0.164, 0.025, 0.026, ivory, Fx.paint, 0, d * 0.141, d * -0.22);
  if (pitch) {
    k.box(-0.097, 0.266, 0.18, 0.043, 0.214, 0.031, ivory);
    for (const d of [-1, 1]) k.box(0.053 + 0.059 * d, 0.266, 0.18, 0.037, 0.214, 0.031, ivory);
    for (let i = -1; i <= 1; i++) k.box(0.053, 0.266 + 0.092 * i, 0.183, 0.12, 0.035, 0.031, ivory);
  } else {
    k.box(0, 0.361, 0.183, 0.174, 0.043, 0.025, ivory);
    k.box(0, 0.257, 0.185, 0.049, 0.243, 0.029, ivory, Fx.paint, 0, 0, -0.527);
  }
  const body = s.view.mesh(k, group);
  k.oval(0, 0, 0, 0.391, 0.412, 0.394, skin, Fx.paint, 13, 9, 0.032, 0, 0, 0.786);
  k.oval(0, 0.035, 0.077, 0.405, 0.367, 0.277, iron, Fx.paint, 12, 7);
  k.oval(0, -0.041, -0.195, 0.036, 0.044, 0.033, tone(skin, 0.93), Fx.paint, 7, 4);
  k.box(0, -0.108, -0.173, 0.057, 0.011, 0.019, 0x733739);
  for (const d of [-1, 1]) {
    k.oval(0.196 * d, -0.006, 0.011, 0.066, 0.086, 0.069, skin, Fx.paint, 7, 4);
    k.oval(0.083 * d, 0.003, -0.184, 0.037, 0.057, 0.023, inset, Fx.paint, 8, 5);
    k.oval(0.083 * d - 0.006, 0.015, -0.195, 0.012, 0.016, 0.007, ivory, Fx.paint, 5, 3);
    k.rod([0.049 * d, 0.045, -0.196], [0.116 * d, 0.063, -0.17], 0.011, iron, Fx.paint, 6, 0.008);
    k.rod([0.081 * d, -0.043, -0.189], [0.137 * d, -0.043, -0.157], 0.012, inset, Fx.paint, 6, 0.008);
  }
  k.local(0, 0.158, 0.014, 0, () => cap(k, c, !pitch));
  const head = s.view.mesh(k, group);
  const sides = [-1, 1].map((d) => {
    k.oval(0, 0.016, 0, 0.21, 0.436, 0.214, c, Fx.paint, 9, 6);
    k.post(0, 0, 0, 0.108, 0.627, c, Fx.paint, 10, 0.104);
    k.post(0, 0.541, 0, 0.109, 0.067, ivory, Fx.paint, 10);
    k.post(0, 0.603, 0, 0.083, 0.405, skin, Fx.paint, 9, 0.077);
    const upper = s.view.mesh(k, group);
    k.oval(0, 0.011, 0, 0.158, 0.375, 0.158, skin, Fx.paint, 8, 5);
    k.post(0, 0, 0, 0.079, 0.772, skin, Fx.paint, 9, 0.06);
    k.post(0, 0.69, 0, 0.072, 0.256, dark, Fx.paint, 9);
    k.post(0, 0.718, 0, 0.073, 0.048, ivory, Fx.paint, 9);
    const forearm = s.view.mesh(k, group);
    if (pitch && d < 0) mitt(k, 0xc37c3c);
    else {
      k.oval(0, 0, 0, 0.133, 0.151, 0.144, pitch ? skin : ivory, Fx.paint, 9, 6, 0, 0, 0, 0.69);
      if (!pitch) k.oval(0, 0.011, 0.048, 0.071, 0.096, 0.063, dark, Fx.paint, 6, 5);
    }
    const hand = s.view.mesh(k, group);
    const bendArm = limb(upper, forearm, hand, 0.357);
    k.post(0, 0, 0, 0.135, 1, ivory, Fx.paint, 9, 0.107);
    k.rod([0.127 * d, 0.082, 0], [0.107 * d, 0.988, 0], 0.011, c, Fx.paint, 6);
    const thigh = s.view.mesh(k, group);
    k.oval(0, 0, 0, 0.215, 0.366, 0.215, ivory, Fx.paint, 9, 6);
    k.post(0, 0, 0, 0.109, 0.49, ivory, Fx.paint, 9, 0.098);
    k.post(0, 0.45, 0, 0.092, 0.571, c, Fx.paint, 9, 0.071);
    for (let j = 0; j < 2; j++) k.post(0, 0.516 + 0.081 * j, 0, 0.093, 0.029, ivory, Fx.paint, 10);
    const shin = s.view.mesh(k, group);
    k.oval(0, -0.039, -0.054, 0.19, 0.172, 0.369, inset, Fx.rubber, 11, 6, -0.106, 0, 0, 0.693);
    k.oval(0, -0.102, -0.052, 0.193, 0.045, 0.365, ivory, Fx.paint, 11, 5, 0, 0, 0, 0.571);
    for (let j = 0; j < 3; j++) k.box(0, 0.017 - 0.013 * j, -0.084 - 0.031 * j, 0.13, 0.021, 0.012, c);
    const shoe = s.view.mesh(k, group);
    const bendLeg = limb(thigh, shin, shoe, 0.409);
    const shoulder = new T.Vector3(),
      hip = new T.Vector3();
    return {
      shoe,
      hand,
      arm: (dx: number, dy: number, dz: number) => {
        shoulder
          .set(0.232 * d, 0.419, 0)
          .applyQuaternion(body.quaternion)
          .add(body.position);
        bendArm(shoulder, dx, dy, dz);
      },
      leg: (yaw: number, lift = 0) => {
        hip
          .set(0.12 * d, -0.019, 0)
          .applyAxisAngle(up, body.rotation.y * 0.739 + (pitch ? -Math.PI : -Math.PI / 2) * 0.261)
          .add(body.position);
        shoe.rotation.set(lift, yaw, 0, "YXZ");
        bendLeg(hip, -Math.sin(yaw), 0.6, -Math.cos(yaw));
      },
    };
  });
  return {
    body,
    head,
    left: sides[0],
    right: sides[1],
    look: (yaw: number, tilt: number) => {
      head.position.set(0, 0.708, -0.026).applyQuaternion(body.quaternion).add(body.position);
      head.rotation.set(tilt, yaw, body.rotation.z * 0.55, "YXZ");
    },
  };
}

export function baseball(s: Scenery, group: T.Group) {
  const k = new Kit();
  leatherBall(k, 0, 0, 0, 0.066);
  return s.view.mesh(k, group);
}
export const sweetSpot = new T.Vector3(0.041, 1.017, -0.599);
export function hitter(s: Scenery, group: T.Group, team: number, practice = false) {
  const { body, look, left, right } = outfit(s, group, team, practice ? 0xb97653 : 0xfbba82);
  const k = new Kit();
  slugger(k, practice ? 0xf3d6a2 : 0xd6944b, iron, team);
  const bat = s.view.mesh(k, group);
  const axis = new T.Vector3();
  return (v: number) => {
    const reset = smooth(1.673, 0.571, v);
    const coil = smooth(-0.955, -0.307, v) * smooth(-0.054, -0.263, v);
    const load = smooth(-0.46, -0.287, v) * smooth(-0.074, -0.251, v);
    const stride = smooth(-0.311, -0.043, v) * reset;
    const turn = smooth(-0.196, 0.156, v) * reset;
    const drive = smooth(-0.103, 0.103, v) * reset;
    const finish = smooth(0.005, 0.252, v) * reset;
    const before = smooth(-0.198, 0, v);
    const after = smooth(0.061, 0.277, v) * reset;
    const high = (1 - before) * coil + 0.119 * Math.sin(TAU * 0.625 * v) * (1 - before) * smooth(-1.46, -0.891, v);
    const breath = 0.014 * Math.sin(TAU * 0.75 * v) * (1 - stride) * smooth(-1.451, -0.803, v) * smooth(2.48, 1.853, v);
    body.position.set(
      -0.981 + 0.043 * turn,
      0.904 + 0.044 * coil - 0.054 * stride + 0.067 * finish + breath,
      0.033 + 0.121 * coil - 0.169 * stride,
    );
    body.rotation.set(
      -0.098 - 0.145 * stride + 0.146 * finish,
      -1.422 - 0.281 * coil + 1.796 * turn,
      0.028 + 0.071 * drive,
      "YXZ",
    );
    look(-0.266 + 0.116 * coil + 0.364 * finish, -0.084 - 0.271 * stride + 0.534 * finish);
    left.shoe.position.set(-0.953 - 0.048 * stride, 0.124 + 0.204 * load, -0.296 + 0.142 * load - 0.18 * stride);
    right.shoe.position.set(-1.012, 0.124 + 0.063 * turn, 0.321);
    left.leg(-1.158 + 0.842 * stride, -0.163 * load);
    right.leg(-1.692 + 0.892 * turn, -0.421 * turn);
    const enter = smooth(-0.192, 0, v) * reset;
    const recover = 4 * reset * (1 - reset);
    const sweep = 2 * drive - 2 * finish - 0.557 * smooth(0, 0.053, v) * smooth(0.132, 0.061, v);
    const yaw = 0.214 - 0.325 * high + 2.98 * drive + 1.412 * finish;
    const elevation = 1.021 + 0.266 * high - 1.187 * enter + 1.016 * after;
    axis.set(Math.cos(elevation) * Math.sin(yaw), Math.sin(elevation), Math.cos(elevation) * Math.cos(yaw));
    bat.quaternion.setFromUnitVectors(up, axis);
    bat.position.set(
      -0.661 + 0.166 * sweep - 0.415 * finish + 0.376 * recover,
      1.361 + 0.069 * high - 0.254 * enter + 0.321 * after - 0.184 * recover,
      0.284 +
        0.101 * high +
        0.064 * smooth(-0.176, -0.086, v) * smooth(0, -0.074, v) -
        0.595 * enter -
        0.213 * drive -
        0.06 * finish -
        0.15 * recover,
    );
    left.hand.position.copy(bat.position);
    right.hand.position.copy(bat.position).addScaledVector(axis, 0.129);
    left.arm(-0.177, -0.724, -1.02);
    right.arm(0.017, -0.935, 1.212 - 1.304 * drive);
  };
}
function pitcher(s: Scenery, group: T.Group, color: number) {
  const { body, look, left, right } = outfit(s, group, color, 0xe5a668, true);
  const hand = right.hand.position;
  return (t: number) => {
    const returnToSet = smooth(2.079, 0.768, t);
    const gather = smooth(-0.892, -0.417, t) * smooth(-0.093, -0.354, t);
    const lift = smooth(-0.746, -0.412, t) * smooth(-0.049, -0.311, t);
    const drive = smooth(-0.425, -0.027, t) * returnToSet;
    const follow = smooth(-0.03, 0.316, t) * returnToSet;
    const extend = smooth(-0.49, -0.171, t) * returnToSet;
    const rotate = smooth(-0.172, 0.148, t) * returnToSet;
    const back = smooth(-0.074, 0.373, t) * smooth(1.397, 0.776, t);
    const wind = -0.33 * gather - 0.84 * extend + 1.596 * rotate;
    body.position.set(
      0.062 * drive - 0.096 * follow,
      0.936 + 0.048 * gather - 0.118 * drive + 0.088 * back + 0.009 * Math.sin(TAU * 0.5 * t),
      -0.037 - 0.056 * gather + 0.444 * drive + 0.396 * follow,
    );
    body.rotation.set(-0.062 - 0.311 * drive - 0.217 * follow, -Math.PI + wind, 0.064 * extend - 0.154 * rotate, "YXZ");
    look(-Math.PI - 0.036 * gather + 0.115 * follow, -0.094 - 0.026 * gather + 0.314 * follow);
    left.shoe.position.set(0.148 + 0.087 * gather, 0.124 + 0.481 * lift, 0.09 - 0.142 * lift + 0.831 * drive);
    right.shoe.position.set(-0.113 - 0.342 * back, 0.124 + 0.511 * back, -0.021 + 0.138 * follow + 0.477 * back);
    left.leg(-3.52 - 0.363 * lift, -0.269 * lift);
    right.leg(-2.277 - 0.591 * rotate, -1.14 * back);
    const sweep = smooth(-0.316, 0.316, t);
    const a = -2.88 + 5.003 * sweep;
    const unload = smooth(-0.232, 0.076, t) * returnToSet;
    hand.set(-0.088 - 0.032 * gather, 1.347 + 0.269 * gather + 0.027 * Math.sin(TAU * 0.5 * t), 0.378 + 0.079 * gather);
    const power = smooth(-0.405, -0.204, t) * smooth(1.494, 0.626, t);
    const pitch = 2.56 * (2 * smooth(-0.217, 0.217, t) - 1) + 0.466;
    hand.x += power * (-0.421 + 0.745 * follow - 0.163 * Math.sin(a));
    hand.y += power * (0.593 * Math.cos(pitch) - 0.026 - 0.047 * follow);
    hand.z +=
      power * (-0.389 + 0.649 * Math.sin(pitch) + 0.545 * drive + 0.513 * follow) +
      0.472 * 4 * power * (1 - power) * follow +
      0.344 * 4 * follow * (1 - follow) * smooth(0.331, 0.744, t);
    left.hand.position.set(
      0.042 + 0.306 * extend + 0.211 * rotate,
      1.378 + 0.218 * gather + 0.175 * extend - 0.521 * unload,
      0.442 + 0.073 * gather + 0.427 * extend - 0.135 * rotate + 0.133 * follow,
    );
    left.hand.rotation.y = Math.PI - 1.443 * rotate;
    left.arm(0.971, -0.71, 0.369);
    right.arm(-1.092, -0.857 + 0.833 * extend, -0.436);
    return hand;
  };
}
export function pitchPath(target: T.Vector3, from: T.Vector3, u: number, duration: number) {
  target.lerpVectors(from, sweetSpot, u);
  target.y += 4.905 * duration * duration * u * (1 - u);
}
export function gamePitch(s: Scenery, plate: Point, red: number, blue: number) {
  const group = new T.Group(),
    mound = new T.Group();
  s.view.scene.add(group);
  group.position.set(plate.x, 0.062, plate.z);
  group.add(mound);
  mound.position.set(0, 0.021, -18.43);
  const swing = hitter(s, group, red);
  const throwBall = pitcher(s, mound, blue);
  const release = throwBall(0).clone().add(mound.position);
  const ball = baseball(s, group);
  const d = 0.453;
  return (time: number, p: Point) => {
    group.visible = (p.x - plate.x) ** 2 + (p.z - plate.z + 31) ** 2 < 146 ** 2;
    if (!group.visible) return;
    const hit = ((time + 8 - 1.427 + 2) % 8) - 2;
    const hand = throwBall(hit + d);
    swing(hit);
    ball.visible = hit < 3.55;
    ball.rotation.set(time * 38, 0, time * 17);
    if (hit < -d) ball.position.copy(hand).add(mound.position);
    else if (hit < 0) pitchPath(ball.position, release, 1 + hit / d, d);
    else
      ball.position.set(
        sweetSpot.x + 13.376 * hit,
        sweetSpot.y + 20.038 * hit - 4.905 * hit * hit,
        sweetSpot.z - 31.18 * hit,
      );
    if (ball.visible && hit > -0.48) {
      const q = ball.position;
      s.view.contacts.stamp(plate.x + q.x, plate.z + q.z, 0, 0.284, 0.258, 0.48 * clamp(1 - q.y / 7), 0.033);
    }
  };
}
