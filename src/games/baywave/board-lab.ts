import * as T from "three";
import { Kit, Fx } from "./kit";
import { face } from "./citizens";
import { cap } from "./baseball";
import { limb } from "./limb";
import { dice, TAU } from "./map";
import { deckColors, windmark } from "./wind-house";
import { foilBoard, rigs } from "./foil-kit";
import { windClub } from "./coast-walk";
import type { Scenery } from "./scenery";
import type { Grounds } from "./grounds";

const { PI, sin, cos } = Math;
const { ink, teal, lagoon, white, honey, cedar, coral, steel, lemon } = deckColors;
const x = -5.324,
  z = -1.113;
const skin = 0xc87951;
const shell = 0.978,
  offset = 0.772;

function jig(k: Kit) {
  k.flat(0, 0.017, 0, 4.718, 2.665, teal, Fx.rubber);
  for (const d of [-1, 1]) {
    k.flat(0, 0.022, d * 1.22, 4.721, 0.051, lemon, Fx.satin);
    const u = 0.753 * d;
    for (const r of [-1, 1]) {
      k.box(u, 0.379, 0.302 * r, 0.136, 0.831, 0.134, honey, Fx.woodgrain, -r * 0.473);
      k.box(u, 0.084, 0.468 * r, 0.147, 0.097, 0.153, ink, Fx.rubber, -r * 0.473);
    }
    k.box(u, 0.746, 0, 0.197, 0.138, 0.833, cedar, Fx.woodgrain);
    for (const s of [-1, 1]) k.rod([u, 0.809, 0.219 * s], [u, 0.921, 0.237 * s], 0.078, ink, Fx.rubber, 8);
    k.rod([u - 0.112, 0.371, 0], [u + 0.119, 0.371, 0], 0.049, steel, Fx.chrome, 9);
  }
  k.box(0, 0.294, 0.021, 1.54, 0.116, 0.121, lagoon, Fx.paint);
  k.local(0, shell, 0, PI * 0.5, () => k.pitch(0, PI, () => foilBoard(k, rigs[2], false)));
  for (const side of [-1, 1]) {
    k.local(side * 1.739, 0, -0.236, 0, () => {
      k.box(0, 0.41, 0, 0.82, 0.72, 0.751, teal, Fx.panel);
      k.box(0, 0.792, 0, 0.886, 0.073, 0.797, honey, Fx.deck);
      for (let j = 0; j < 3; j++) {
        k.box(0, 0.19 + j * 0.216, 0.397, 0.763, 0.182, 0.042, lagoon, Fx.panel);
        k.box(0, 0.236 + j * 0.216, 0.433, 0.293, 0.052, 0.062, steel, Fx.chrome);
      }
      for (let j = 0; j < 3; j++) {
        k.post(-0.205 + j * 0.229, 0.823, 0.071, 0.084, 0.189, white, Fx.lacquer, 12);
        k.post(-0.205 + j * 0.229, 0.866, 0.071, 0.086, 0.087, rigs[(j + 2 + side) % 5].c, Fx.satin, 12);
        k.post(-0.205 + j * 0.229, 1.01, 0.071, 0.065, 0.031, ink, Fx.panel, 10);
      }
      if (side > 0)
        k.local(-0.152, 0.831, -0.179, 0, () => {
          for (let i = 0; i < 4; i++) k.post(0, i * 0.043, 0, 0.132, 0.041, i % 2 ? coral : ink, Fx.rubber, 14);
        });
    });
  }
}
function outfit(k: Kit) {
  k.oval(0, 0.027, 0, 0.432, 0.224, 0.372, ink, Fx.satin, 12, 6, 0, 0, 0, 0.536);
  k.oval(0, 0.273, 0, 0.511, 0.592, 0.406, white, Fx.satin, 12, 9, 0, 0, 0, 0.584);
  k.oval(0, 0.159, -0.146, 0.451, 0.632, 0.187, teal, Fx.satin, 12, 7, 0, 0, 0, 0.493);
  k.oval(0, 0.078, 0, 0.512, 0.093, 0.467, cedar, Fx.wicker, 11, 6, 0, 0, 0, 0.463);
  for (const d of [-1, 1]) {
    k.rod([0.143 * d, 0.528, 0], [0.134 * d, 0.316, -0.209], 0.038, honey, Fx.wicker, 7);
    k.rod([0.143 * d, 0.523, 0], [0.019 * d, 0.247, 0.203], 0.037, honey, Fx.wicker, 7);
    k.rod([0.018 * d, 0.251, 0.204], [0.184 * d, 0.074, 0.139], 0.034, honey, Fx.wicker, 7);
  }
  k.local(0, 0.314, -0.241, PI, () => windmark(k, 0, 0, 0, 0.106));
  k.post(0, 0.479, 0, 0.107, 0.159, skin, Fx.paint, 8);
}
function arm(s: Scenery, root: T.Group, d: number) {
  const k = new Kit();
  k.oval(0, 0, 0, 0.211, 0.571, 0.213, white, Fx.satin, 10, 6);
  k.post(0, 0, 0, 0.106, 1, white, Fx.satin, 9, 0.079);
  k.post(0, 0.587, 0, 0.099, 0.277, lagoon, Fx.satin, 10, 0.091);
  k.post(0, 0.822, 0, 0.096, 0.071, lemon, Fx.satin, 10);
  const top = s.view.mesh(k, root);
  k.oval(0, 0, 0, 0.155, 0.416, 0.154, skin, Fx.paint, 9, 5);
  k.post(0, 0, 0, 0.077, 1, skin, Fx.paint, 10, 0.054);
  k.post(0, 0.816, 0, 0.077, 0.172, teal, Fx.rubber, 8);
  const wrist = s.view.mesh(k, root);
  k.oval(0, 0, 0, 0.163, 0.147, 0.148, ink, Fx.rubber, 9, 6);
  k.oval(-d * 0.063, 0.019, -0.032, 0.084, 0.064, 0.086, coral, Fx.rubber, 8, 5);
  const hand = s.view.mesh(k, root);
  const reach = limb(top, wrist, 0.343, 0.5, 0.0014);
  const shoulder = new T.Vector3();
  return (body: T.Mesh, p: T.Vector3) => {
    shoulder
      .set(d * 0.205, 0.461, -0.005)
      .applyQuaternion(body.quaternion)
      .add(body.position);
    hand.position.set(d * 0.149, 0.227, -0.023).add(p);
    reach(shoulder, hand.position, d * 1.118, -0.382, 0.287);
  };
}
function buffer(k: Kit) {
  k.post(0, 0.04, 0, 0.106, 0.041, ink, Fx.rubber, 14);
  k.post(0, 0.08, 0, 0.081, 0.163, coral, Fx.lacquer, 13, 0.096);
  k.oval(0, 0.191, 0, 0.313, 0.174, 0.219, coral, Fx.lacquer, 12, 7, 0, 0, 0, 0.618);
  k.rod([-0.229, 0.227, 0], [0.229, 0.227, 0], 0.044, ink, Fx.rubber, 10);
  k.box(0, 0.277, 0, 0.098, 0.035, 0.076, lemon, Fx.lamp);
  for (let j = -3; j <= 3; j++) k.box(j * 0.027, 0.178, -0.11, 0.014, 0.056, 0.019, ink, Fx.panel);
}
function boot(s: Scenery, root: T.Group, d: number) {
  const k = new Kit();
  k.post(0, 0, 0, 0.106, 1, ink, Fx.paint, 9, 0.093);
  const upper = s.view.mesh(k, root);
  k.oval(0, 0, 0, 0.192, 0.49, 0.19, ink, Fx.paint, 9, 5);
  k.post(0, 0, 0, 0.096, 0.73, ink, Fx.paint, 9, 0.078);
  k.post(0, 0.606, 0, 0.089, 0.118, teal, Fx.satin, 9);
  k.post(0, 0.717, 0, 0.09, 0.288, cedar, Fx.wicker, 9);
  const lower = s.view.mesh(k, root);
  const bend = limb(upper, lower, 0.414);
  k.oval(0, -0.046, -0.06, 0.203, 0.189, 0.338, cedar, Fx.wicker, 10, 6, 0, 0, 0, 0.606);
  k.oval(0, -0.101, -0.051, 0.211, 0.091, 0.34, ink, Fx.rubber, 11, 6, 0, 0, 0, 0.671);
  const foot = s.view.mesh(k, root);
  foot.position.set(0.29 * d, 0.169, 0.023 * d);
  foot.rotation.y = -0.283 * d;
  const hip = new T.Vector3();
  return (p: T.Vector3) => {
    hip.copy(p);
    hip.x += 0.129 * d;
    bend(hip, foot.position, d * 0.423, 0.081, -1);
  };
}

export function boardLab(g: Grounds) {
  const s = g.s,
    k = new Kit(),
    root = new T.Group();
  root.position.set(windClub.x + x, 0.071, windClub.z + z - offset);
  root.rotation.y = PI;
  s.view.scene.add(root);
  g.detail(x, z, 91, (k) => k.local(0, 0.071, 0, 0, () => jig(k)));
  g.solid(x, z, 2.539, 1.156, 1.164);
  for (const side of [-1, 1]) g.solid(x + side * 1.739, z - 0.236, 0.892, 0.814, 1.128);
  g.solid(x, z - offset, 0.837, 0.547, 1.861);
  outfit(k);
  const body = s.view.mesh(k, root);
  k.local(0, -1.423, 0, 0, () => face(k, dice(7992), skin, 0x40302a, false, false, "stand"));
  k.local(0, 0.315, 0, 0, () => cap(k, coral));
  k.oval(0, 0.152, -0.196, 0.381, 0.118, 0.098, 0x267089, Fx.glass, 14, 7, 0, 0, 0, 0.559);
  k.oval(0.064, 0.167, -0.242, 0.164, 0.027, 0.017, 0xcafff5, Fx.chrome, 8, 5, 0, 0, -0.247);
  const head = s.view.mesh(k, body);
  head.position.set(0, 0.578, 0);
  buffer(k);
  const tool = s.view.mesh(k, root);
  k.post(0, 0.002, 0, 0.143, 0.043, lemon, Fx.satin, 21);
  for (let j = 0; j < 12; j++) {
    const a = (j * TAU) / 12;
    k.oval(0.14 * cos(a), 0.022, 0.14 * sin(a), 0.019, 0.038, 0.021, j % 2 ? ink : white, Fx.lacquer, 6, 4);
  }
  const disc = s.view.mesh(k, tool);
  const legs = [boot(s, root, -1), boot(s, root, 1)];
  const arms = [arm(s, root, -1), arm(s, root, 1)];
  g.lamp(x, z, 5.411, 0xffe0aa, 0.29);
  return (t: number) => {
    const eye = s.view.camera.position,
      p = root.position;
    root.visible = Math.hypot(eye.x - p.x, eye.z - p.z, eye.y) < 81;
    if (!root.visible) return;
    const a = (t * TAU) / 8;
    const stroke = sin(a * 3);
    const travel = 0.383 * stroke + 0.051 * cos(13 * a);
    const depth = 0.208 + 0.063 * cos(6 * a) + 0.038 * sin(13 * a);
    body.position.set(travel * 0.387, 0.924 - 0.031 * stroke * stroke, -0.018);
    body.rotation.set(-0.223 + 0.054 * cos(6 * a), -0.163 * stroke, -0.183 * stroke, "ZXY");
    head.rotation.set(-0.241, -0.233 * stroke, 0.094 * stroke, "YXZ");
    tool.position.set(travel, shell + 0.114 + 0.281 * depth * depth, depth - offset);
    tool.rotation.x = -0.554 * depth;
    disc.rotation.y = a * 61 - 0.851 * sin(6 * a);
    for (const move of arms) move(body, tool.position);
    for (const move of legs) move(body.position);
  };
}
