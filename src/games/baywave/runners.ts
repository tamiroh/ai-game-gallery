import * as T from "three";
import { face } from "./citizens";
import { Kit, Fx } from "./kit";
import { TAU, dice, clamp, smooth, type Point } from "./map";
import { cream, iron, type Scenery } from "./scenery";
import { runLap, type Lap } from "./south-loop";

const { sin, cos, PI } = Math;
const up = new T.Vector3(0, 1, 0),
  dir = new T.Vector3();
const uniforms = [0xe14b34, 0x2799a2, 0x2961a8, 0xedb32f, 0xed6644, 0x344666, 0xd65775, 0x90b923];
const shorts = [0x182a4e, 0x233044, 0x26377b, 0x313440];
const skin = [0xffb17e, 0xde9056, 0x9c542e, 0xffc796, 0xd2784a];
const stroke = 0xfff0c5;
function link(m: T.Mesh, start: T.Vector3, end: T.Vector3) {
  m.position.copy(start);
  dir.subVectors(end, start);
  m.scale.y = dir.length();
  m.quaternion.setFromUnitVectors(up, dir.normalize());
}
export function footwork(p: T.Vector3, side: number, phase: number, stride: number) {
  const stance = 0.326,
    center = stance * 0.5;
  let z = (phase - center) * stride,
    lift = 0,
    angle = 0;
  if (phase > stance) {
    const t = (phase - stance) / (1 - stance),
      w = sin(t * PI);
    z += stride * t * t * (2 * t - 3);
    lift = w * w * (0.241 + 0.132 * sin(t * TAU));
    angle = -w * w * (0.561 + 0.688 * sin(t * TAU));
  }
  p.set(side * (0.095 + 0.021 * lift), 0.112 + lift, z);
  return angle;
}
const stepLength = (index: number) => 2.328 + 0.047 * (index % 5);
function runner(s: Scenery, index: number) {
  const root = new T.Group(),
    body = new T.Group();
  root.add(body);
  root.visible = false;
  s.view.scene.add(root);
  const k = new Kit();
  const skinTone = skin[index % skin.length],
    shirt = uniforms[index],
    trunks = shorts[index % shorts.length];
  const long = index === 1 || index === 4 || index === 6;
  const hair = index === 1 ? 0x863b1a : index % 2 ? 0x221b24 : 0x3f2924;
  k.oval(0, 0.235, 0, 0.431, 0.572, 0.323, shirt, Fx.paint, 11, 7, 0, 0, 0, 0.671);
  k.oval(0, 0.036, 0, 0.431, 0.105, 0.338, trunks, Fx.paint, 11, 5, 0, 0, 0, 0.716);
  k.oval(0, -0.028, 0, 0.418, 0.198, 0.306, trunks, Fx.paint, 10, 6);
  k.box(0, 0.263, -0.161, 0.318, 0.183, 0.024, cream);
  k.box(0, 0.329, -0.177, 0.301, 0.031, 0.009, trunks);
  for (let i = -2; i <= 2; i++)
    k.box(0.051 * i, 0.238, -0.176, i === 1 ? 0.037 : 0.023, 0.074 + 0.019 * cos(i + index), 0.009, iron);
  k.box(0, 0.255, 0.163, 0.106, 0.373, 0.019, index % 2 ? trunks : stroke);
  k.box(0, 0.303, 0.179, 0.044, 0.225, 0.008, shirt);
  k.oval(0, 0.471, 0, 0.259, 0.084, 0.259, stroke, Fx.paint, 11, 4);
  s.view.mesh(k, body);
  k.local(0, -1.577, 0, 0, () => face(k, dice(index * 721 + 972), skinTone, hair, long, false, "stand"));
  if (index === 3 || index === 7) {
    k.oval(0, 0.132, 0.008, 0.426, 0.199, 0.456, cream, Fx.paint, 11, 6);
    k.oval(0, 0.121, -0.221, 0.399, 0.052, 0.311, shirt, Fx.paint, 10, 5);
  } else {
    k.post(0, 0.064, 0, 0.208, 0.061, shirt, Fx.paint, 12);
    k.box(0, 0.096, -0.202, 0.081, 0.027, 0.017, cream);
  }
  for (const d of [-1, 1]) {
    k.oval(0.202 * d, -0.011, -0.006, 0.047, 0.053, 0.054, cream, Fx.paint, 7, 4);
    k.rod([0.21 * d, -0.011, -0.007], [0.202 * d, -0.069, -0.015], 0.011, cream, Fx.paint, 5);
  }
  const head = s.view.mesh(k, body);
  head.position.set(0, 0.689, -0.017);
  const legs = [-1, 1].map((side) => {
    k.oval(0, -0.023, 0, 0.152, 0.192, 0.166, skinTone, Fx.paint, 8, 5);
    k.rod([0, 0, 0], [0.047 * side, -0.306, 0.049], 0.079, skinTone, Fx.paint, 8, 0.059);
    k.oval(0.046 * side, -0.306, 0.048, 0.122, 0.129, 0.139, skinTone, Fx.paint, 7, 4);
    k.rod([0.047 * side, -0.306, 0.049], [0.015 * side, -0.237, -0.239], 0.061, skinTone, Fx.paint, 7, 0.048);
    k.rod(
      [0.024 * side, -0.252, -0.157],
      [0.02 * side, -0.244, -0.194],
      0.066,
      side === 1 ? iron : shirt,
      Fx.rubber,
      9,
    );
    k.oval(0.009 * side, -0.215, -0.268, 0.116, 0.133, 0.151, skinTone, Fx.paint, 8, 5);
    k.oval(-0.039 * side, -0.206, -0.264, 0.048, 0.104, 0.052, skinTone, Fx.paint, 6, 4);
    const arm = s.view.mesh(k, body);
    arm.position.set(side * 0.203, 0.414, 0.003);
    k.post(0, 0, 0, 0.102, 1, skinTone, Fx.paint, 8, 0.081);
    k.post(0, -0.032, 0, 0.121, 0.581, trunks, Fx.paint, 9, 0.124);
    k.post(0, 0.521, 0, 0.126, 0.049, shirt, Fx.paint, 9);
    const thigh = s.view.mesh(k, root);
    k.oval(0, 0.051, 0, 0.169, 0.396, 0.17, skinTone, Fx.paint, 8, 6);
    k.post(0, 0, 0, 0.081, 1, skinTone, Fx.paint, 9, 0.052);
    k.post(0, 0.69, 0, 0.062, 0.355, cream, Fx.paint, 8, 0.061);
    k.post(0, 0.743, 0, 0.064, 0.066, shirt, Fx.paint, 9);
    const shin = s.view.mesh(k, root);
    k.oval(0, -0.028, -0.048, 0.153, 0.129, 0.292, shirt, Fx.rubber, 9, 6, -0.12, 0, 0, 0.692);
    k.oval(0, -0.083, -0.056, 0.164, 0.056, 0.308, cream, Fx.rubber, 11, 6, 0, 0, 0, 0.581);
    k.oval(0, -0.066, 0.018, 0.166, 0.055, 0.135, trunks, Fx.rubber, 8, 5);
    k.box(0, 0.008, -0.113, 0.112, 0.017, 0.058, cream, Fx.paint, -0.186);
    const shoe = s.view.mesh(k, root);
    const hip = new T.Vector3(),
      knee = new T.Vector3();
    return (phase: number, h: number, distance: number, bank: number) => {
      const angle = footwork(shoe.position, side, phase, distance);
      shoe.rotation.x = angle;
      const wave = cos(TAU * (phase + 0.105));
      arm.rotation.set(-0.193 - 0.733 * wave, side * (0.193 + 0.187 * wave), side * (0.126 + 0.017 * wave), "YXZ");
      hip.set(0.099 * side + bank * 0.11, h, 0.035 * wave);
      const foot = shoe.position;
      const dz = foot.z - hip.z,
        dy = foot.y - hip.y;
      const len = Math.hypot(dy, dz) || 1;
      const bend = Math.sqrt(Math.max(0, 0.407 ** 2 - len * len * 0.25)) / len;
      knee.lerpVectors(hip, foot, 0.5);
      knee.z += dy * bend;
      knee.y -= dz * bend;
      knee.x += 0.012 * side;
      link(thigh, hip, knee);
      link(shin, knee, foot);
    };
  });
  const scale = 0.943 + 0.024 * (index % 5);
  const stride = stepLength(index);
  root.scale.setScalar(scale);
  return (lap: Lap | undefined, meters: number, lean: number) => {
    root.visible = !!lap;
    if (!lap) return;
    const phase = (meters / stride) % 1;
    const wave = sin(TAU * (phase - 0.147));
    const h = 0.863 - 0.043 * cos(2 * TAU * (phase - 0.163));
    root.position.set(lap.x, 0.063, lap.z);
    root.rotation.y = PI - lap.a;
    body.position.set(lean * 0.11 + 0.019 * wave, h, 0);
    body.rotation.set(-0.162, 0.218 * wave, 0.042 * wave - lean, "ZXY");
    head.rotation.set(0.11, -0.124 * wave, lean * 0.5 - 0.029 * wave, "YXZ");
    for (let i = 0; i < 2; i++) legs[i]((phase + 0.5 * i) % 1, h, stride / scale, lean);
    s.view.contacts.stamp(lap.x, lap.z, root.rotation.y, 0.714, 1.386, 0.446, 0.011);
  };
}
const racers = [
  12, 14.45, 86, 147.42, 175.19, 226, 284, 286.41, 361.73, 417.72, 479.4, 521.6, 571.12, 631.6, 684.4, 686.91, 755.73,
  835.18, 881, 932, 983, 1037, 1039.68, 1118, 1176, 1215.5,
];
export function roadRunners(s: Scenery) {
  const rig = racers.map((_, i) => runner(s, (i * 3) % uniforms.length));
  const lap = { x: 0, z: 0, a: 0, bend: 0 };
  const look = { ...lap };
  let last = -1;
  const steps: (Point & { beat: number })[] = [];
  const sides = new Int8Array(rig.length);
  const update = (time: number, p: Point) => {
    const dt = time - last;
    last = time;
    steps.length = 0;
    const near = p.x > 163 && p.z > 988 && p.x < 842 && p.z < 1531;
    for (let i = 0; i < rig.length; i++) {
      if (!near) {
        rig[i](undefined, 0, 0);
        continue;
      }
      const meters = racers[i] + time * 3.563;
      const q = runLap(meters, lap);
      const dx = p.x - q.x,
        dz = p.z - q.z;
      const r = dx * dx + dz * dz;
      if (r > 131 ** 2) {
        rig[i](undefined, 0, 0);
        continue;
      }
      const d = Math.sqrt(r);
      const u = cos(q.a),
        v = sin(q.a);
      if (d > 6.44) sides[i] = 0;
      else if (sides[i] === 0) sides[i] = dx * u + dz * v > 0.06 ? -1 : 1;
      const amount = smooth(6.44, 1.833, d) * 0.827 * sides[i];
      q.x += amount * u;
      q.z += amount * v;
      if (d < 14 && dt > 0 && dt < 0.21) {
        const stride = stepLength((i * 3) % uniforms.length) * 0.5;
        const beat = Math.floor(meters / stride);
        if (meters - 3.563 * dt < beat * stride) {
          const foot = beat % 2 ? 0.097 : -0.097;
          steps.push({ x: q.x - v * 0.323 - u * foot, z: q.z + u * 0.323 - v * foot, beat });
        }
      }
      const ahead = runLap(meters + 0.875, look).a;
      const behind = runLap(meters - 0.875, look).a;
      const shift = clamp(sin(ahead - behind) * 0.614, -0.207, 0.207);
      rig[i](lap, meters, shift);
    }
  };
  return Object.assign(update, { steps });
}
