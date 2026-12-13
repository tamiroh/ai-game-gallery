import * as T from "three";
import { Kit, Fx, tone, type V } from "./kit";
import { face } from "./citizens";
import { TAU, clamp, dice, smooth } from "./map";
import { numberPlate } from "./speedway";
import type { Scenery } from "./scenery";
import type { Tennis } from "./tennis";

const white = 0xfff8e2,
  graphite = 0x182336,
  lime = 0xdeff42;
export const teamColors = [0xf05640, 0x0abdb1];
const up = new T.Vector3(0, 1, 0);
function part(s: Scenery, parent: T.Object3D, draw: (k: Kit) => void) {
  const k = new Kit();
  draw(k);
  return s.view.mesh(k, parent);
}
function limb(first: T.Object3D, second: T.Object3D, len: number) {
  const direction = new T.Vector3(),
    hint = new T.Vector3(),
    axis = new T.Vector3();
  return (from: T.Vector3, to: T.Vector3, x: number, y: number, z: number) => {
    const half = direction.subVectors(to, from).length() * 0.51;
    direction.normalize();
    hint.set(x, y, z);
    hint.addScaledVector(direction, -direction.dot(hint)).normalize();
    first.position.copy(from);
    second.position
      .copy(from)
      .addScaledVector(direction, half)
      .addScaledVector(hint, Math.sqrt(Math.max(0.001, len * len - half * half)));
    axis.subVectors(second.position, from);
    first.scale.y = axis.length();
    first.quaternion.setFromUnitVectors(up, axis.normalize());
    axis.subVectors(to, second.position);
    second.scale.y = axis.length();
    second.quaternion.setFromUnitVectors(up, axis.normalize());
  };
}
function sneaker(k: Kit, trim: number, side: number) {
  k.oval(0, -0.043, -0.061, 0.158, 0.078, 0.321, 0x4b4871, Fx.rubber, 11, 5, -0.018, 0, 0, 0.531);
  k.oval(0, -0.027, -0.061, 0.162, 0.067, 0.337, white, Fx.rubber, 11, 5, -0.014, 0, 0, 0.57);
  k.oval(0, 0.019, -0.044, 0.148, 0.149, 0.289, white, Fx.paint, 10, 5, -0.221, 0, 0, 0.627);
  k.oval(0, 0.01, 0.067, 0.132, 0.108, 0.069, trim, Fx.paint, 8, 4, -0.021, 0, 0, 0.63);
  k.rod([0.072 * side, 0.034, 0.008], [0.074 * side, -0.003, -0.112], 0.016, trim, Fx.paint, 5, 0.009);
  for (let i = 0; i < 3; i++)
    k.rod(
      [-0.048, 0.074 - i * 0.012, -0.071 - i * 0.026],
      [0.048, 0.074 - i * 0.012, -0.071 - i * 0.026],
      0.007,
      graphite,
      Fx.paint,
      5,
    );
}
function strings(k: Kit, c: number) {
  const ellipse = (t: number): V => [0.159 * Math.cos(t), 0.196 * Math.sin(t), 0];
  for (let i = 0; i < 36; i++) {
    const v = i <= 5 || i >= 31;
    k.rod(
      ellipse((TAU * i) / 36),
      ellipse((TAU * (i + 1)) / 36),
      0.014,
      v ? c : i % 5 ? graphite : white,
      Fx.paint,
      6,
      0.014,
      false,
    );
  }
  for (let i = -7; i <= 7; i++) {
    const x = i * 0.019,
      d = 0.196 * Math.sqrt(1 - (x / 0.159) ** 2);
    k.rod([x, -d, 0], [x, d, 0], 0.0027, white, Fx.paint, 4, 0.0027, false);
  }
  for (let i = -9; i <= 9; i++) {
    const y = i * 0.019,
      d = 0.159 * Math.sqrt(1 - (y / 0.196) ** 2);
    k.rod([-d, y, 0], [d, y, 0], 0.0027, i === 0 ? c : white, Fx.paint, 4, 0.0027, false);
  }
  for (const side of [-1, 1]) k.rod([side * 0.012, -0.377, 0], [side * 0.108, -0.148, 0], 0.016, c, Fx.paint, 7, 0.012);
  k.post(0, -0.612, 0, 0.026, 0.221, graphite, Fx.rubber, 8, 0.022);
  for (let i = 0; i < 5; i++) k.post(0, -0.606 + 0.021 * i, 0, 0.028, 0.004, white, Fx.paint, 8);
  k.post(0, -0.414, 0, 0.026, 0.066, c, Fx.paint, 8);
}
function jersey(k: Kit, color: number, home: boolean) {
  const trim = home ? 0x142c61 : 0x175a6a;
  k.oval(0, 0.277, 0, 0.461, 0.648, 0.294, color, Fx.paint, 15, 8, -0.116, 0, 0, 0.672);
  k.oval(0, 0.452, -0.026, 0.491, 0.244, 0.307, color, Fx.paint, 14, 6, -0.077, 0, 0, 0.679);
  k.oval(0, 0.568, -0.044, 0.269, 0.074, 0.241, trim, Fx.paint, 14, 5);
  k.oval(0, 0.549, -0.041, 0.303, 0.056, 0.266, white, Fx.paint, 14, 5);
  for (const side of [-1, 1]) {
    k.rod([side * 0.198, 0.081, 0.006], [side * 0.225, 0.497, -0.028], 0.025, white, Fx.paint, 6, 0.037);
    k.rod([side * 0.197, 0.082, 0.021], [side * 0.221, 0.47, 0.046], 0.02, trim, Fx.paint, 6, 0.016);
  }
  for (let i = 0; i < 2; i++) k.box(0, 0.147 + i * 0.04, 0.136, 0.203 - i * 0.048, 0.017, 0.008, i ? white : trim);
  numberPlate(k, home ? 7 : 12, 0, 0.33, 0.149, 0.167, white);
  k.oval(0.091, 0.418, -0.172, 0.071, 0.083, 0.021, white, Fx.paint, 8, 5);
  k.oval(0.091, 0.416, -0.181, 0.049, 0.062, 0.023, trim, Fx.paint, 8, 5);
}
export function playerRig(s: Scenery, parent: T.Group, home: boolean) {
  const root = new T.Group();
  parent.add(root);
  root.rotation.y = home ? 0 : Math.PI;
  const top = teamColors[home ? 0 : 1],
    shorts = home ? 0x1f355f : 0xf4f3df;
  const skin = home ? 0xe8a473 : 0xb97450,
    hair = home ? 0x422832 : 0x2b202c,
    trim = home ? lime : 0xffc736;
  const shirt = part(s, root, (k) => jersey(k, top, home));
  const waist = part(s, root, (k) => {
    k.oval(0, 0, 0.007, 0.457, 0.281, 0.322, shorts, Fx.paint, 13, 6, 0, 0, 0, 0.652);
    k.post(0, 0.038, 0, 0.198, 0.059, shorts, Fx.paint, 12, 0.19);
    if (!home) {
      k.sheet(
        48,
        1,
        (u, v) => {
          const r = 0.279 - 0.064 * v + 0.011 * Math.cos(24 * TAU * u);
          return [r * Math.sin(TAU * u), -0.151 + 0.181 * v, 0.74 * r * Math.cos(TAU * u)];
        },
        (u) => tone(shorts, 0.925 + 0.072 * Math.cos(24 * TAU * u)),
        Fx.paint,
      );
    }
  });
  const head = part(s, root, (k) => {
    k.local(0, -1.36, 0, 0, () => {
      face(k, dice(home ? 27174 : 12761), skin, hair, false, false, "stand");
      k.oval(0, 1.714, 0.012, 0.456, 0.121, 0.451, home ? white : top, Fx.paint, 16, 6, 0.111, 0, 0, 0.627);
      k.oval(0, 1.731, -0.212, 0.403, 0.052, 0.275, home ? white : top, Fx.paint, 14, 5, 0.127);
      k.oval(0, 1.699, -0.213, 0.074, 0.041, 0.017, home ? top : white, Fx.paint, 8, 5);
      if (home) k.oval(0, 1.787, 0.002, 0.446, 0.207, 0.417, white, Fx.paint, 17, 7, 0.079, 0, 0, 0.717);
      else {
        k.oval(0, 1.785, 0.161, 0.099, 0.097, 0.131, trim, Fx.paint, 8, 6);
        k.oval(0, 1.74, 0.281, 0.147, 0.287, 0.152, hair, Fx.paint, 10, 7, -0.721, 0, 0, 0.85);
      }
    });
  });
  const racket = part(s, root, (k) => strings(k, trim));
  const limbs = [-1, 1].map((side) => {
    const arm = limb(
      part(s, root, (k) => {
        k.post(0, 0, 0, 0.076, 1, skin, Fx.paint, 10, 0.062);
        k.oval(0, 0.962, 0, 0.129, 0.371, 0.133, skin, Fx.paint, 9, 5);
        k.oval(0, 0.177, 0, 0.209, 0.887, 0.203, top, Fx.paint, 10, 6, 0, 0, 0, 0.674);
        k.post(0, 0.469, 0, 0.094, 0.103, white, Fx.paint, 10, 0.092);
      }),
      part(s, root, (k) => {
        k.post(0, 0, 0, 0.065, 0.944, skin, Fx.paint, 9, 0.045);
        k.post(0, 0.563, 0, 0.064, 0.243, white, Fx.paint, 10, 0.058);
        k.post(0, 0.644, 0, 0.064, 0.068, top, Fx.paint, 10, 0.061);
      }),
      0.316,
    );
    const leg = limb(
      part(s, root, (k) => {
        k.post(0, 0, 0, 0.096, 1, skin, Fx.paint, 10, 0.081);
        k.oval(0, 0.964, 0, 0.163, 0.397, 0.176, skin, Fx.paint, 9, 6);
        k.post(0, 0.041, 0, 0.131, home ? 0.53 : 0.274, shorts, Fx.paint, 12, 0.118);
        if (home) k.post(0, 0.477, 0, 0.124, 0.038, white, Fx.paint, 12, 0.122);
      }),
      part(s, root, (k) => {
        k.post(0, 0, 0, 0.078, 1, skin, Fx.paint, 9, 0.044);
        k.oval(0, 0.323, 0.021, 0.144, 0.582, 0.124, skin, Fx.paint, 9, 5);
        k.post(0, 0.479, 0, 0.073, 0.521, white, Fx.paint, 10, 0.058);
        for (let j = 0; j < 2; j++) k.post(0, 0.503 + 0.071 * j, 0, 0.074, 0.034, j ? trim : top, Fx.paint, 10);
      }),
      0.409,
    );
    const shoe = part(s, root, (k) => sneaker(k, top, side));
    const hand = part(s, root, (k) => {
      k.oval(0, 0, 0, 0.113, 0.145, 0.118, skin, Fx.paint, 10, 6, -0.181, 0, 0, 0.82);
      k.oval(-side * 0.043, 0.012, -0.037, 0.049, 0.087, 0.062, tone(skin, 0.947), Fx.paint, 6, 4);
    });
    return { arm, leg, side, shoe, hand };
  });
  const from = new T.Vector3(),
    to = new T.Vector3(),
    goal = new T.Vector3(),
    aim = new T.Vector3();
  const sideAxis = new T.Vector3(),
    normal = new T.Vector3(),
    matrix = new T.Matrix4();
  const phase = (delta: number, width: number) => Math.exp(-((delta / width) ** 2));
  return (match: Tennis) => {
    const p = home ? match.home : match.away;
    const at = p.stroke,
      t = match.time,
      dir = p.dir;
    root.position.set(p.x, 0.054, p.z);
    const pace = clamp(p.pace / 5.64),
      walk = p.walk * 2.72;
    const ready = match.phase === "ready" && dir === match.serve;
    const active = smooth(0.519, 0.273, at) * smooth(p.serve ? -0.759 : -0.412, p.serve ? -0.577 : -0.204, at);
    const serving = p.serve ? active : 0,
      swing = p.serve ? 0 : active,
      side = p.side;
    const wind = p.serve ? 0 : phase(at + 0.162, 0.113) * active,
      finish = phase(at - 0.236, 0.168) * active;
    const cheer = p.winner ? smooth(0.027, 0.47, match.age) : 0;
    const reach = smooth(0.293, 0.059, Math.abs(at)),
      jump = serving * phase(at, 0.152);
    const dx = p.vx * dir,
      dz = p.vz * dir;
    const step = Math.abs(Math.sin(walk));
    const hips = 0.836 + 0.065 * jump - 0.043 * pace * step - 0.031 * wind + 0.009 * Math.sin(5.22 * t);
    const waistYaw = -0.31 * side * wind + 0.335 * side * finish - 0.164 * pace * Math.cos(walk);
    waist.position.set(0, hips, 0);
    waist.rotation.y = waistYaw;
    const attack = p.impact.x - p.x;
    shirt.position.set(
      0.056 * dx * 0.32 + reach * clamp(attack * dir, -1, 1) * 0.122,
      hips,
      -0.024 - 0.059 * pace - 0.076 * reach,
    );
    shirt.rotation.set(
      -0.166 - 0.157 * pace + 0.174 * jump - 0.051 * wind,
      waistYaw + side * (0.473 * finish - 0.514 * wind) + serving * (-0.511 + 0.655 * smooth(-0.253, 0.137, at)),
      -dx * 0.028,
      "YXZ",
    );
    head.position.set(0, 0.543, -0.051).applyQuaternion(shirt.quaternion).add(shirt.position);
    const gazeX = (p.x - match.ball.x) * dir,
      gazeZ = Math.abs(p.z - match.ball.z);
    head.rotation.set(
      clamp((match.ball.y - 1.359) * 0.15, -0.141, 0.347) + jump * 0.135,
      clamp(Math.atan2(gazeX, Math.max(3, gazeZ)), -0.53, 0.53),
      0.016 * dx,
      "YXZ",
    );
    const prepare = serving * smooth(-0.794, -0.48, at) * smooth(-0.108, -0.321, at);
    const cross = finish * (1 - reach),
      twist = wind * (1 - reach);
    goal.set(0.578 + pace * 0.154, 1.343 + 0.071 * step * pace, -0.638 + 0.226 * pace);
    goal.x += 0.464 * prepare + 0.233 * cheer;
    goal.y += 0.313 * prepare + 0.732 * cheer;
    goal.z += 0.919 * prepare + 0.394 * cheer;
    if (swing > 0) goal.lerp(to.set(side * 1.078, 1.122, 0.116), twist);
    goal.lerp(to.set(-side * 0.755, 1.712, -0.371), cross);
    goal.lerp(
      to.set(
        clamp(attack * dir, -1.293, 1.293),
        p.impact.y - 0.049,
        clamp((p.impact.z - p.z) * dir + 0.04, -0.876, 0.381),
      ),
      reach,
    );
    aim.set(0.379, 0.918, -0.174);
    const contactX = serving > 0.45 ? 0.129 : side;
    aim.lerp(to.set(side, 0.251, 0.654), twist);
    aim.lerp(to.set(-side * 0.89, 0.54, 0.342), cross);
    aim.lerp(to.set(contactX, jump > 0.41 ? 1 : 0.175, jump > 0.41 ? -0.419 : -0.137), reach);
    aim.normalize();
    to.copy(goal).addScaledVector(aim, -0.494);
    from.set(0.211, 0.461, -0.017).applyQuaternion(shirt.quaternion).add(shirt.position);
    to.sub(from).clampLength(0.181, 0.748).add(from);
    racket.position.copy(to).addScaledVector(aim, 0.494);
    sideAxis.set(aim.y, -aim.x, 0).normalize();
    normal.crossVectors(sideAxis, aim).normalize();
    racket.quaternion.setFromRotationMatrix(matrix.makeBasis(sideAxis, aim, normal));
    for (const { side: s, arm, hand, shoe, leg } of limbs) {
      from
        .set(s * 0.209, 0.474, -0.01)
        .applyQuaternion(shirt.quaternion)
        .add(shirt.position);
      if (s > 0) hand.position.copy(to);
      else {
        const tossing = serving * phase(at + 0.473, 0.24);
        hand.position.set(
          -0.349 - 0.18 * swing - 0.145 * pace,
          1.183 + 0.174 * wind + 0.247 * pace * Math.cos(walk),
          -0.389 + 0.188 * swing + 0.21 * pace * Math.cos(walk),
        );
        if (ready) hand.position.set(-0.232, 0.973, -0.354);
        if (p.serve && at < -0.461) hand.position.lerp(normal.set(-0.232, 0.973, -0.354), smooth(-0.464, -0.758, at));
        hand.position.x += 0.221 * tossing;
        hand.position.y += 0.794 * tossing + 0.711 * cheer;
        hand.position.lerp(to, side === -1 ? swing : 0.049);
        if (side === -1) hand.position.addScaledVector(aim, 0.092 * swing);
      }
      arm(from, hand.position, s, -0.963, 0.461);
      from
        .set(0.124 * s, 0, 0.016)
        .applyQuaternion(waist.quaternion)
        .add(waist.position);
      const stride = s * Math.sin(walk);
      const fly = pace * Math.max(0, s * Math.cos(walk));
      shoe.position.set(
        0.247 * s + 0.039 * dx * stride + 0.167 * wind * s,
        0.083 + 0.168 * fly + 0.056 * jump,
        0.046 * dz * stride + 0.102 * s - 0.127 * finish * s - 0.097 * jump,
      );
      shoe.rotation.set(-0.317 * fly, 0.413 * s - 0.051 * dx, 0, "YXZ");
      leg(from, shoe.position, 0.287 * s, 0.123, -1);
    }
  };
}
