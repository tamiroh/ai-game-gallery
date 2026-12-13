import * as T from "three";
import { Kit, Fx, type V } from "../kit";
import { clamp, TAU, wrap } from "../map";
import { Stage, Ink, blend, fade } from "./stage";
import { ivory, red, butter, ink, iris } from "./relics";

const { cos, sin, PI, abs } = Math;
export type Passenger = "punch" | "cone" | "paper" | "flower" | "signal" | "hollow";
const copper = 0x915741,
  skin = 0xefb87b,
  shirt = 0xd8e1d8,
  mantel = 0x141725;
export function hat(k: Kit, tone = ink) {
  k.post(0, 0.083, 0, 0.189, 0.033, tone, Fx.paint, 18, 0.193);
  k.oval(0, 0.087, 0.09, 0.426, 0.039, 0.361, 0x181625, Ink.shine, 17, 5, 0.091);
  k.post(0, 0.094, 0, 0.191, 0.173, tone, Fx.paint, 18, 0.242);
  k.post(0, 0.121, 0, 0.213, 0.041, butter, Ink.shine, 18, 0.224);
  k.post(0, 0.244, 0, 0.247, 0.031, ink, Fx.paint, 21, 0.248);
  k.oval(0, 0.201, 0.232, 0.079, 0.069, 0.027, butter, Ink.luminous);
}
function signal(k: Kit, lit: number) {
  const size = lit === 1 ? 0.191 : 0.179;
  k.box(0, 0.147, 0, 0.503, 1.373, 0.428, 0x323946, Ink.grille);
  k.box(0, 0.147, 0.186, 0.463, 1.299, 0.134, ink);
  for (let j = 0; j < 3; j++) {
    const y = 0.574 - j * 0.426;
    k.rod([0, y, 0.218], [0, y, 0.313], size + 0.024, 0x182026, Fx.paint, 13);
    const colors = [0xff1625, 0xffc654, 0x3affb9];
    k.rod([0, y, 0.314], [0, y, 0.33], size, j === lit ? colors[j] : 0x271e28, j === lit ? Ink.neon : Ink.glass, 17);
    k.sheet(
      11,
      1,
      (u, v) => [cos(PI * u) * 0.211, y + sin(PI * u) * 0.221, 0.231 + v * 0.268],
      () => 0x232333,
      Fx.paint,
    );
  }
}
function ticket(k: Kit, col: number, size = 0.443, h = 0.57) {
  const edge = 0.5 * size;
  k.box(0, 0, 0, size, h, 0.093, col, Fx.paint);
  k.box(0, 0.161, 0.061, size - 0.011, 0.028, 0.043, copper);
  for (const d of [-1, 1]) {
    for (let i = 0; i < 7; i++) {
      const z = 0.081,
        y = h * (0.417 - i * 0.139);
      k.box(d * (edge - 0.034), y, z, 0.032, 0.033, 0.011, ink, Ink.black);
    }
  }
  for (let i = 0; i < 9; i++) {
    const w = (0.11 + 0.01 * i) * size;
    k.box(0.023, -h * 0.377 + i * 0.013, 0.074, 0.112 + w, 0.006, 0.021, ink);
  }
  k.oval(0, 0.036, 0.089, 0.205, 0.151, 0.033, ink, Ink.black, 11, 6);
  k.oval(0, 0.037, 0.107, 0.04, 0.038, 0.012, butter, Ink.luminous, 9, 4);
}
function mask(k: Kit, kind: Passenger, id: number) {
  if (kind === "signal") {
    signal(k, id % 3);
    return;
  }
  if (kind === "paper" || kind === "punch") {
    ticket(k, kind === "paper" ? ivory : 0xe99e63);
    if (kind === "punch") k.local(0, 0.216, 0, 0, () => hat(k, 0x283749));
    return;
  }
  if (kind === "cone") {
    k.post(0, -0.246, 0, 0.219, 0.78, red, 0, 9, 0.062);
    k.post(0, 0.018, 0, 0.179, 0.172, ivory, Fx.paint, 9, 0.135);
    return;
  }
  if (kind === "hollow") {
    k.oval(0, 0, 0, 0.386, 0.496, 0.327, ink, Ink.black, 16, 8, 0.016, 0, 0, 0.715);
    k.oval(0, -0.029, 0.018, 0.396, 0.486, 0.319, ivory, Ink.shine, 16, 11, 0.016, 0, 0, 0.826);
    k.oval(0, -0.033, 0.176, 0.196, 0.331, 0.065, ink, Ink.black, 13, 7);
    k.ring(0, 0.003, 0.218, 0.035, 0.005, red, Ink.neon, 13);
    return;
  }
  for (let j = 0; j < 12; j++) {
    const a = (TAU * j) / 12;
    k.oval(0.214 * sin(a), 0.214 * cos(a), 0, 0.163, 0.313, 0.218, id % 2 ? red : butter, Fx.paint, 8, 5, 0.22, 0, -a);
  }
  k.oval(0, 0, 0, 0.436, 0.433, 0.472, ink, Ink.black, 13, 9);
  iris(k, 0, 0, 0.218, 0.166);
}
function passenger(k: Kit, coat: number, sit: boolean, id: number) {
  const d = sit ? -0.376 : 0;
  k.local(0, d, 0, 0, () => {
    k.post(0, 0.778, 0, 0.218, 0.718, coat, Fx.paint, 10, 0.234);
    k.oval(0, 0.861, 0, 0.534, 0.379, 0.372, coat, Fx.paint, 13, 7, 0, 0, 0, 0.496);
    k.oval(0, 1.371, 0, 0.57, 0.297, 0.36, coat, Fx.paint, 12, 7, 0, 0, 0, 0.612);
    k.post(0, 1.436, 0, 0.084, 0.184, skin, Fx.paint, 9);
    k.tri([-0.166, 1.479, 0.175], [0, 1.024, 0.224], [0.17, 1.485, 0.175], shirt);
    k.rod([0, 1.423, 0.183], [0, 1.001, 0.227], 0.028, id % 2 ? red : 0x228783, 0, 5, 0.048);
    k.post(0, 1.434, 0, 0.143, 0.056, shirt);
    for (let i = 0; i < 3; i++) k.oval(0.026, 0.879 + i * 0.088, 0.213, 0.036, 0.036, 0.033, copper, Ink.shine);
    for (const e of [-1, 1]) {
      k.rod([e * 0.149, 1.49, 0.124], [e * 0.023, 1.057, 0.203], 0.066, mantel, Fx.paint, 6, 0.027);
      const hand: V = sit ? [e * 0.163, 0.961, 0.389] : [e * 0.314, 0.619, 0.037];
      const elbow: V = sit ? [e * 0.327, 0.949, 0.015] : [e * 0.313, 1.014, -0.047];
      k.rod([e * 0.206, 1.401, -0.023], elbow, 0.111, coat, Fx.paint, 9, 0.085);
      k.rod(elbow, hand, 0.086, coat, Fx.paint, 8, 0.081);
      k.oval(...hand, 0.132, 0.213, 0.144, skin, Fx.paint, 9, 6, 0, 0, 0, 0.779);
      const ankle: V = [e * 0.129, 0.127 - d, sit ? 0.373 : 0.034];
      const knee: V = [e * 0.119, sit ? 0.858 : 0.471, sit ? 0.393 : 0.091];
      k.rod([e * 0.124, 0.849, -0.017], knee, 0.141, mantel, Fx.paint, 9, 0.111);
      k.rod(knee, ankle, 0.115, mantel, Fx.paint, 9, 0.093);
      k.oval(
        ankle[0],
        ankle[1] - 0.057,
        ankle[2] + 0.049,
        0.181,
        0.149,
        0.347,
        0x1d1821,
        Fx.paint,
        10,
        6,
        0.082,
        -0.082 * e,
        0,
        0.581,
      );
    }
    if (!sit && id % 3 === 2) {
      k.box(0.361, 0.332, 0, 0.174, 0.399, 0.628, 0x79503a, Fx.paint);
      for (const d of [-1, 1]) k.box(0.361, 0.33, 0.198 * d, 0.182, 0.411, 0.029, ink);
      k.box(0.343, 0.572, 0.039, 0.059, 0.121, 0.156, ink);
    }
  });
}

export function witness(
  s: Stage,
  x: number,
  y: number,
  z: number,
  yaw: number,
  id: number,
  kind: Passenger = "paper",
  sit = false,
  parent: T.Object3D = s.scene,
) {
  const avatar = s.group(x, y, z, yaw, parent);
  const coat = [0x31344c, 0x394043, 0x382732, 0x9b856b, 0x17376b, 0x255552][id % 6];
  s.draw(0, 0, 0, (k) => passenger(k, coat, sit, id), 0, avatar);
  const head = s.draw(0, sit ? 1.354 : 1.756, 0.026, (k) => mask(k, kind, id), 0, avatar);
  const v = new T.Vector3();
  const base = (avatar.scale.y = 1 + 0.075 * sin(id * 2.137));
  let gaze = 0;
  s.each((a) => {
    const p = a.p;
    avatar.worldToLocal(v.set(p.x, p.y, p.z));
    const l = v.length();
    gaze = blend(gaze, (1 - fade(6, 24, l)) * (a.focus * 0.681 + 0.719), 2.53, a.dt);
    const dir = clamp(wrap(Math.atan2(v.x, v.z)), -2.79, 2.79);
    head.rotation.y += wrap(dir * gaze - head.rotation.y) * clamp(a.dt * (3 + sin(id * 0.437)));
    head.rotation.x = clamp(Math.atan2(head.position.y - v.y, l), -0.883, 1.189) * gaze;
    head.rotation.z = 0.067 * sin(a.t * 1.287 + id * 4.21) + 0.227 * fade(2.6, 1.4, l);
    avatar.scale.y = base * (1 + 0.007 * sin(2.11 * a.t + id * 2) + a.focus * 0.142 * (id % 3));
    if (kind === "signal") head.rotation.y *= 1 - fade(14, 41, abs(z - p.z)) * 0.97;
  });
  return avatar;
}
