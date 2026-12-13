import * as T from "three";
import { Fx, Kit, type V } from "./kit";
import { clamp, mix, smooth, TAU, type Point } from "./map";
import { cream, iron, type Scenery } from "./scenery";

const up = new T.Vector3(0, 1, 0);
const dir = new T.Vector3();
function link(mesh: T.Mesh, a: T.Vector3, b: T.Vector3) {
  mesh.position.copy(a);
  dir.subVectors(b, a);
  mesh.scale.y = dir.length();
  mesh.quaternion.setFromUnitVectors(up, dir.normalize());
}
function athlete(s: Scenery, parent: T.Group, x: number, defender: boolean) {
  const tint = defender ? 0x3266be : 0xdf453d;
  const skin = defender ? 0xffae73 : 0xb5623b;
  const root = new T.Group(),
    body = new T.Group(),
    legs = new T.Group();
  parent.add(root);
  root.add(body, legs);
  root.position.x = x;
  if (defender) root.rotation.y = Math.PI;
  const k = new Kit();
  k.oval(0, 1.153, 0, 0.409, 0.619, 0.544, tint, Fx.paint, 9, 6, 0, 0, 0, 0.577);
  k.oval(0, 1.353, 0, 0.417, 0.088, 0.549, cream, Fx.paint, 9, 4);
  k.oval(0, 0.916, 0, 0.429, 0.078, 0.534, cream, Fx.paint, 9, 4);
  k.oval(0.017, 1.623, 0, 0.41, 0.441, 0.424, skin, Fx.paint, 8, 6);
  k.oval(-0.022, 1.738, 0, 0.462, 0.367, 0.461, 0x302433, Fx.paint, 9, 6);
  k.post(0.015, 1.692, 0, 0.234, 0.064, defender ? cream : tint, Fx.paint, 10);
  for (const side of [-1, 1]) {
    k.oval(0.211, 1.625, side * 0.086, 0.029, 0.056, 0.038, iron, Fx.paint, 5, 3);
    k.box(side * 0.211, 1.128, -0.039, 0.044, 0.154, 0.046, cream);
    k.box(side * 0.211, 1.128, 0.043, 0.044, 0.154, 0.046, cream);
  }
  s.view.mesh(k, body);
  for (const sign of [-1, 1]) {
    const z = sign * 0.144;
    k.rod([0, 0.908, z], [0.042, 0.569, z], 0.148, 0x36355c, Fx.paint, 7, 0.115);
    k.rod([0.042, 0.581, z], [0.044 * sign, 0.167, z], 0.087, skin, Fx.paint, 7, 0.069);
    k.post(0.041 * sign, 0.111, z, 0.083, 0.152, cream);
    k.oval(0.053 + 0.042 * sign, 0.096, z, 0.314, 0.179, 0.193, cream, Fx.paint, 7, 4);
    k.box(0.042 * sign, 0.068, z, 0.247, 0.053, 0.204, tint);
  }
  s.view.mesh(k, legs);
  const arms = [-1, 1].map((side) => {
    k.post(0, 0, 0, 0.086, 1, skin, Fx.paint, 7, 0.073);
    const upper = s.view.mesh(k, body);
    k.post(0, 0, 0, 0.077, 1, skin, Fx.paint, 7, 0.048);
    const lower = s.view.mesh(k, body);
    k.oval(0, 0, 0, 0.148, 0.143, 0.129, skin, Fx.paint, 6, 4);
    const palm = s.view.mesh(k, body);
    const shoulder = new T.Vector3(0.003, 1.328, side * 0.25);
    const elbow = new T.Vector3();
    return (ahead: number, y: number, grip: number) => {
      palm.position.set(ahead, y, side * 0.132);
      elbow.lerpVectors(shoulder, palm.position, 0.487);
      elbow.x += 0.114 * grip - 0.094;
      elbow.y -= 0.157 * (1 - grip);
      elbow.z += side * (0.092 + 0.059 * grip);
      link(upper, shoulder, elbow);
      link(lower, elbow, palm.position);
    };
  });
  return (lift: number, knees: number, aim: number, wrist: number, grip: number) => {
    root.position.y = 0.032 + lift;
    body.position.y = -knees * 0.179;
    legs.scale.y = 1 - 0.199 * knees;
    for (const arm of arms) arm(aim, wrist, grip);
  };
}
function orange(s: Scenery, group: T.Group) {
  const k = new Kit();
  k.oval(0, 0, 0, 0.289, 0.289, 0.289, 0xf66b20, Fx.paint, 14, 9);
  for (let a = 0; a < 3; a++) {
    const p = (u: number): V => {
      const v = Math.cos((u * TAU) / 19) * 0.145,
        w = Math.sin((u * TAU) / 19) * 0.145;
      return a === 0 ? [v, w, 0] : a === 1 ? [0, v, w] : [v, 0, w];
    };
    for (let i = 0; i < 19; i++) k.rod(p(i), p(i + 1), 0.005, 0x4e3032, Fx.paint, 4, 0.005, false);
  }
  return s.view.mesh(k, group);
}
const moment = [0.421, 1.263, 3.927, 4.354, 6.153];
const sequence = 7.278;
const jump = (u: number, y0: number, y1: number, t: number) => mix(y0, y1, u) + 4.905 * t * t * u * (1 - u);
function game(s: Scenery) {
  const group = new T.Group();
  s.view.scene.add(group);
  const shooter = athlete(s, group, 3.696, false);
  const receiver = athlete(s, group, 10.903, true);
  const ball = orange(s, group);
  const sound = { x: 0, z: 0, strike: -1, visible: false };
  const tick = (t: number, q?: Scenery["courts"][number]) => {
    group.visible = sound.visible = !!q;
    if (!q || !group.visible) return;
    group.position.set(q.x, q.y, q.z);
    group.rotation.y = q.angle + (q.seed % 2) * Math.PI;
    const elapsed = t + q.seed * 1.743,
      v = elapsed % sequence;
    const at = (start: number, end: number) => clamp((v - start) / (end - start));
    const shot = smooth(1.971, 2.535, v) * smooth(3.217, 2.719, v);
    const knees = smooth(1.746, 2.147, v) * smooth(2.443, 2.147, v);
    const leap = Math.sin(Math.PI * at(2.287, 2.807)) * 0.198;
    const hold = smooth(4.323, 4.81, v) * smooth(5.879, 5.571, v);
    const push = smooth(5.228, 5.577, v) * smooth(5.975, 5.577, v);
    const bounce = Math.abs(((v + 0.421) % 0.842) - 0.421) / 0.421;
    const dribble = v < 1.684 ? bounce * bounce : 0;
    const touch = 0.471 + 0.094 * smooth(6.21, 6.693, v) * smooth(7.231, 6.693, v);
    shooter(leap, knees, touch - 0.109 * shot, 1.081 + 0.847 * shot - 0.322 * dribble, shot + 0.259);
    receiver(0, 0, 0.456 + 0.184 * push, 1.012 + hold * 0.241 + 0.294 * push, 0.432);
    let x = 4.171,
      y = 1.113;
    if (v < 1.684) {
      y -= 0.949 * dribble;
    } else if (v < 2.535) {
      y += leap + 0.844 * shot - knees * 0.164;
      x -= 0.051 * shot;
    } else if (v < 3.927) {
      const u = at(2.535, 3.927);
      x = mix(4.12, 9.811, u);
      y = jump(u, 2.157, 3.058, 1.392);
    } else if (v < 4.354) {
      const u = at(3.927, 4.354);
      x = mix(9.811, 10.18, u);
      y = jump(u, 3.058, 0.179, 0.427);
    } else if (v < 4.81) {
      const u = at(4.354, 4.81);
      x = mix(10.18, 10.447, u);
      y = jump(u, 0.179, 1.271, 0.456);
    } else if (v < 5.577) {
      x = 10.447 - 0.184 * push;
      y = 1.271 + 0.087 * push;
    } else if (v < 6.153) {
      const u = at(5.577, 6.153);
      x = mix(10.263, 7.117, u);
      y = jump(u, 1.358, 0.172, 0.576);
    } else if (v < 6.693) {
      const u = at(6.153, 6.693);
      x = mix(7.117, 4.261, u);
      y = jump(u, 0.172, 1.113, 0.54);
    } else x += 0.093 * smooth(7.231, 6.693, v);
    ball.position.set(x, y, 0.017);
    ball.rotation.set(0.136, t * 2.176, t * -5.916);
    sound.x = q.x + Math.cos(group.rotation.y) * x;
    sound.z = q.z - Math.sin(group.rotation.y) * x;
    const hit = moment.findIndex((m) => v >= m && v < m + 0.126);
    sound.strike = hit < 0 ? -1 : Math.floor(elapsed / sequence) * 5 + hit;
  };
  return { sound, tick };
}

export function basketball(s: Scenery) {
  const pool = Array.from({ length: 4 }, () => game(s));
  const games: Scenery["courts"] = [];
  const distance = (a: Point, b: Point) => (a.x - b.x) ** 2 + (a.z - b.z) ** 2;
  return {
    sound: pool[0].sound,
    tick(time: number, p: Point, wet: number) {
      games.length = 0;
      if (wet < 0.773) {
        for (const court of s.courts) if (distance(court, p) < 108 ** 2) games.push(court);
        if (games.length > 1) games.sort((a, b) => distance(a, p) - distance(b, p));
      }
      pool.forEach((match, i) => match.tick(time, games[i]));
    },
  };
}
