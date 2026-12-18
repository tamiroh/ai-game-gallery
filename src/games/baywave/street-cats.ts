import * as T from "three";
import { Fx, Kit, tone, type V } from "./kit";
import { approach, clamp, smooth, wrap } from "./map";
import type { Scenery } from "./scenery";
import type { Simulation } from "./simulation";

const { sin, cos, atan2, hypot } = Math;
const white = 0xffe9c6,
  ink = 0x1f2533,
  nose = 0xe27873,
  gold = 0xf1bd4a;
const coats = [
  [0xea8b38, 0xa74724, 0x62ad66, 0x277488],
  [0x303548, 0x191e31, gold, 0x9e2931],
  [0xffedcb, 0x463646, 0xc8ac49, 0x4280c6],
  [0x9b9699, 0x555063, 0x90c655, 0xc43738],
];
export type Perch = { x: number; y: number; z: number; angle: number; coat: number; scale?: number };

export function face(k: Kit, coat: number) {
  const [c, d] = coats[coat];
  k.oval(0, 0.021, 0, 0.467, 0.384, 0.403, c, Fx.paint, 16, 10);
  k.oval(-0.003, -0.044, 0.023, 0.485, 0.267, 0.392, c, Fx.paint, 14, 8);
  k.oval(0, -0.107, 0.087, 0.338, 0.154, 0.236, white, Fx.paint, 12, 8);
  for (const side of [-1, 1]) {
    const ear = side === -1 && coat === 2 ? 0xed9845 : coat === 2 ? ink : c;
    const a: V = [side * 0.059, 0.121, 0.11],
      b: V = [side * 0.219, 0.031, 0.08],
      e: V = [side * 0.163, 0.147, -0.081],
      tip: V = [side * 0.203, 0.302, -0.019];
    k.tri(a, b, tip, ear);
    k.tri(b, a, tip, ear);
    k.tri(b, e, tip, tone(ear, 0.81));
    k.tri(e, b, tip, tone(ear, 0.81));
    k.tri(a, tip, e, ear);
    k.tri(tip, a, e, ear);
    k.tri(a, e, b, c);
    const inner: V = [side * 0.192, 0.247, 0.038];
    k.tri([side * 0.097, 0.128, 0.115], [side * 0.192, 0.079, 0.096], inner, nose);
    k.tri([side * 0.192, 0.079, 0.096], [side * 0.097, 0.128, 0.115], inner, nose);
    if (coat === 2) {
      k.oval(0.117 * side, 0.071, 0.099, 0.214, 0.206, 0.128, ear, Fx.paint, 10, 7, 0, side * 0.43, side * 0.27);
    } else {
      for (let j = 0; j < 3; j++) {
        const y = 0.046 - j * 0.043;
        k.oval(0.206 * side, y, 0.066, 0.064, 0.027, 0.151, d, Fx.paint, 7, 4, j * 0.107, side * 0.48, 0.014);
      }
    }
    k.oval(0.047 * side, -0.071, 0.182, 0.149, 0.099, 0.142, white, Fx.paint, 10, 7);
    k.rod([0, -0.068, 0.248], [side * 0.023, -0.091, 0.246], 0.0067, ink, Fx.paint, 5);
    k.rod([side * 0.023, -0.091, 0.246], [side * 0.062, -0.082, 0.244], 0.006, ink, Fx.paint, 5);
    for (let j = -1; j <= 1; j++)
      k.rod(
        [side * 0.094, -0.069 + 0.016 * j, 0.234],
        [side * 0.324, -0.057 + 0.069 * j, 0.217],
        0.0043,
        0xffe1b6,
        Fx.paint,
        4,
        0.001,
      );
  }
  if (coat !== 2) {
    for (let j = -1; j <= 1; j++)
      k.oval(0.064 * j, 0.162, 0.117, 0.035, 0.127, 0.063, d, Fx.paint, 7, 5, 0.607, j * 0.187, -j * 0.149);
  }
  k.oval(0, -0.036, 0.177, 0.077, 0.147, 0.066, white);
  k.oval(0, -0.049, 0.247, 0.058, 0.042, 0.039, nose, Fx.paint, 9, 6);
}
export function pupil(k: Kit, coat: number) {
  for (const d of [-1, 1]) {
    const x = 0.108 * d;
    k.oval(x, 0, 0.176, 0.108, 0.128, 0.079, ink, Fx.paint, 12, 8, 0, d * 0.279, 0);
    k.oval(x, 0.002, 0.191, 0.093, 0.11, 0.067, coats[coat][2], Fx.lacquer, 12, 7, 0, d * 0.229, 0);
    k.oval(x - d * 0.004, 0.003, 0.214, 0.052, 0.098, 0.044, ink, Fx.paint, 11, 7);
    k.oval(x - 0.011, 0.031, 0.237, 0.024, 0.021, 0.016, 0xfff9df, Fx.lamp, 8, 4);
  }
}
function torso(k: Kit, coat: number) {
  const [c, d, , collar] = coats[coat];
  k.oval(0, 0.301, -0.061, 0.467, 0.571, 0.447, c, Fx.paint, 13, 9, 0.473);
  k.oval(0, 0.269, 0.082, 0.347, 0.502, 0.31, white, Fx.paint, 12, 7, 0.141);
  k.oval(0, 0.494, 0.044, 0.362, 0.108, 0.338, collar, Fx.paint, 14, 6, -0.239);
  k.oval(0, 0.412, 0.219, 0.089, 0.091, 0.089, gold, Fx.chrome, 10, 6);
  k.oval(0, 0.392, 0.261, 0.041, 0.016, 0.008, ink, Fx.paint, 7, 4);
  for (const side of [-1, 1]) {
    const p = coat === 2 && side === -1 ? 0xda7327 : d;
    k.oval(side * 0.166, 0.171, -0.052, 0.226, 0.299, 0.318, coat === 2 ? p : c, Fx.paint, 11, 7, 0.32);
    k.oval(side * 0.174, 0.076, 0.079, 0.142, 0.113, 0.261, white, Fx.paint, 11, 6);
    k.oval(side * 0.087, 0.246, 0.147, 0.131, 0.376, 0.135, c, Fx.paint, 10, 7, -0.086);
    k.oval(side * 0.087, 0.087, 0.162, 0.133, 0.121, 0.137, white, Fx.paint, 10, 7);
    k.oval(side * 0.089, 0.048, 0.209, 0.148, 0.097, 0.171, white, Fx.paint, 10, 7);
    for (let j = 0; j < 2; j++) {
      k.oval(side * 0.104, 0.157 + 0.078 * j, 0.154, 0.114, 0.029, 0.139, p, Fx.paint, 8, 5, -0.128);
      k.oval(side * 0.253, 0.145 + 0.068 * j, -0.083, 0.047, 0.051, 0.218, p, Fx.paint, 9, 5, 0.131 * j);
    }
    for (const u of [-1, 1])
      k.oval(side * 0.089 + u * 0.024, 0.044, 0.287, 0.006, 0.027, 0.013, 0xe7a274, Fx.paint, 5, 3);
  }
}

function seated(s: Scenery, { x, y, z, coat, scale = 1, angle }: Perch) {
  const root = new T.Group(),
    k = new Kit();
  s.view.scene.add(root);
  root.position.set(x, y, z);
  root.rotation.y = angle;
  root.scale.setScalar(scale);
  torso(k, coat);
  const body = s.view.mesh(k, root);
  face(k, coat);
  const head = s.view.mesh(k, root);
  pupil(k, coat);
  const eyes = s.view.mesh(k, head);
  eyes.position.y = 0.021;
  let parent: T.Object3D = root;
  const tail = [];
  for (let i = 0; i < 4; i++) {
    const [c, d] = coats[coat];
    const t = i * 0.137;
    const end = sin(t) * 0.101;
    k.rod([0, 0, 0], [0.171, end, 0], 0.051, i % 2 ? d : c, Fx.paint, 8, 0.054);
    k.oval(0.165, end, 0, 0.151, 0.108, 0.112, i === 3 ? white : i % 2 ? c : d, Fx.paint, 9, 5);
    const m = s.view.mesh(k, parent);
    if (!i) m.position.set(0.003, 0.089, -0.231);
    else m.position.set(0.167, 0.101 * sin(0.137 * (i - 1)), 0);
    parent = m;
    tail.push(m);
  }
  return { root, body, head, eyes, tail };
}

const PI = Math.PI;
const perches: Perch[] = [
  { x: -424.443, y: 28.552, z: 339.73, angle: 0.227, coat: 1, scale: 0.923 },
  { x: -446.753, y: 28.684, z: 149.782, angle: PI * 0.562, coat: 2, scale: 0.983 },
  { x: -431.429, y: 28.553, z: 209.411, angle: PI * 0.943, coat: 0, scale: 0.867 },
  { x: -445.86, y: 28.554, z: -97.742, angle: PI * 0.487, coat: 1, scale: 0.932 },
  { x: -433.997, y: 28.555, z: 28.243, angle: PI * 0.59, coat: 3, scale: 0.939 },
];

export function neighborhoodCats(s: Scenery) {
  const cats = perches.map((q, i) => ({
    ...q,
    ...seated(s, q),
    phase: 0.149 * q.x + q.z * 0.693 + i,
    notice: false,
    last: -14,
    awake: 0,
  }));
  const call = { id: 0, x: 0, z: 0, coat: 0 };
  let next = 0;
  function tick(sim: Simulation, dt: number, time: number) {
    for (const cat of cats) {
      const { x, y, z, angle, root, head, eyes, body, tail, phase } = cat;
      const near = root.position.distanceToSquared(s.view.camera.position) < 54 ** 2;
      root.visible = near;
      if (!near) {
        cat.notice = false;
        continue;
      }
      s.view.contacts.stamp(x, z, angle, 0.726, 0.798, 0.533, y - 0.048);
      const dx = sim.p.x - x,
        dz = sim.p.z - z,
        d = hypot(dx, dz);
      const yaw = wrap(atan2(dx, dz) - angle);
      const alert = sim.trip === "none" && !sim.flying && Math.abs(yaw) < 2.37;
      const target = alert ? smooth(9.811, 2.716, d) : 0;
      const t = time + phase;
      if (dt) {
        cat.awake = approach(cat.awake, target, 6, dt);
        if (!alert || d > 7.166) cat.notice = false;
        else if (d < 3.913 && !cat.notice && Math.abs(sim.speed) < 7.038) {
          cat.notice = true;
          if (time > next && time - cat.last > 12) {
            call.x = x;
            call.z = z;
            call.coat = cat.coat;
            call.id++;
            cat.last = time;
            next = time + 4.162;
          }
        }
      }
      const a = cat.awake;
      const looking = clamp(yaw, -1.08, 1.08);
      const pitch = -atan2(Math.max(0, sim.ground + 1.467 - y - 0.682), d);
      const turn = (1 - a) * (0.317 * sin(t * 0.679) + 0.147 * sin(t * 1.32)) + a * looking;
      const stretch = 1 + 0.017 * sin(t * 4.382);
      const hello = sin(Math.PI * clamp((time - cat.last) / 0.521));
      const blink = smooth(0.999, 0.987, cos(1.738 * t + 0.673 * sin(t * 0.717)));
      const doze = (1 - a) * smooth(0.061, 0.929, cos(0.337 * t));
      body.scale.y = stretch;
      head.position.set(0, 0.666 * stretch - 0.047 * doze, 0.084 + 0.023 * doze);
      head.rotation.order = "YXZ";
      head.rotation.y = approach(head.rotation.y, turn, 8.373, dt);
      head.rotation.x = approach(
        head.rotation.x,
        0.103 + 0.049 * sin(1.677 * t) + a * clamp(pitch, -0.581, 0) + 0.28 * doze - 0.178 * hello,
        7.561,
        dt,
      );
      head.rotation.z = 0.044 * sin(1.12 * t) + 0.149 * hello;
      eyes.scale.y = 0.109 + 0.891 * blink * (1 - doze);
      for (let j = 0; j < tail.length; j++) {
        tail[j].rotation.y = j === 0 ? 0.322 : -0.732 + 0.274 * sin(t * 2.014 - j * 0.637);
        tail[j].rotation.z = j === 0 ? 0.003 : 0.121 + 0.14 * sin(t * 3.337 - j * 0.921);
      }
    }
  }
  return { tick, call };
}
