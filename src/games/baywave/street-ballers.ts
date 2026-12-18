import * as T from "three";
import { Kit, Fx, tone } from "./kit";
import { face } from "./citizens";
import type { Scenery } from "./scenery";
import { dice, mix, smooth } from "./map";
import { limb } from "./limb";
import { raisedLetters } from "./raised-letters";
import { shoe } from "./court-kit";
import { courtFloor, shootX, returnX, type Drill } from "./hoop-drill";

const { sin, PI, atan2 } = Math;
const bone = 0xfff8df,
  navy = 0x1b2542,
  orange = 0xff8b26;

function uniform(k: Kit, c: number, passer: boolean) {
  k.oval(0, 1.126, 0, 0.381, 0.571, 0.512, c, Fx.satin, 12, 8, 0, 0, 0, 0.516);
  k.oval(0, 0.901, 0, 0.411, 0.136, 0.501, navy, Fx.satin, 10, 6, 0, 0, 0, 0.633);
  k.oval(0, 0.971, 0, 0.39, 0.036, 0.511, passer ? orange : bone, Fx.satin, 11, 5);
  k.post(0, 1.368, 0, 0.136, 0.06, bone, Fx.satin, 12, 0.128);
  for (const d of [-1, 1]) {
    k.oval(0, 1.148, 0.252 * d, 0.051, 0.417, 0.019, bone, Fx.satin, 8, 5, 0, 0, 0, 0.626);
    k.oval(0, 1.147, 0.266 * d, 0.024, 0.396, 0.011, passer ? orange : navy, Fx.satin, 7, 4, 0, 0, 0, 0.62);
    k.local(d * 0.189, 1.17, 0, (d * PI) / 2, () => {
      raisedLetters(k, passer ? "23" : "15", 0, -0.046, 0.004, 0.159, bone, 0.908, Fx.satin);
      raisedLetters(k, "PEARL", 0, 0.113, -0.003, 0.05, bone, 1.134, Fx.satin);
    });
  }
}
function legs(s: Scenery, root: T.Group, passer: boolean, c: number, skin: number, d: number) {
  const k = new Kit();
  k.post(0, 0, 0, 0.127, 0.843, navy, Fx.satin, 10, 0.116);
  k.post(0, 0.701, 0, 0.123, 0.091, c, Fx.satin, 10);
  k.post(0, 0.785, 0, 0.122, 0.041, bone, Fx.paint, 10);
  k.post(0, 0.812, 0, 0.094, 0.199, skin, Fx.paint, 9);
  const upper = s.view.mesh(k, root);
  k.oval(0, 0, 0, 0.181, 0.492, 0.191, skin, Fx.paint, 9, 6);
  k.post(0, 0, 0, 0.088, 0.716, skin, Fx.paint, 10, 0.068);
  k.post(0, 0.601, 0, 0.08, 0.413, bone, Fx.satin, 10, 0.074);
  k.post(0, 0.672, 0, 0.082, 0.051, c, Fx.satin, 9);
  const shin = s.view.mesh(k, root);
  const bend = limb(upper, shin, 0.397, 0.5, 0.001);
  const hip = new T.Vector3(),
    ankle = new T.Vector3();
  const x = 0.078 * d * (passer ? 1 : -1),
    z = 0.178 * d;
  shoe(k, c, passer ? orange : navy, d);
  const foot = s.view.mesh(k, root);
  foot.position.set(x, 0, z);
  foot.rotation.y = -d * 0.125;
  return (knees: number) => {
    hip.set(-0.013 - 0.087 * knees, 0.913 - 0.183 * knees, d * 0.138);
    ankle.set(x - 0.058, 0.143, z);
    bend(hip, ankle, 1, 0, d * 0.204);
  };
}
function arm(s: Scenery, root: T.Group, passer: boolean, c: number, skin: number, d: number) {
  const k = new Kit();
  k.oval(0, 0, 0, 0.176, 0.56, 0.187, skin, Fx.paint, 9, 6);
  k.post(0, 0, 0, 0.089, 1, skin, Fx.paint, 9, 0.07);
  k.post(0, 0, 0, 0.098, 0.323, c, Fx.satin, 10, 0.093);
  k.post(0, 0.211, 0, 0.099, 0.066, bone, Fx.satin, 10);
  const upper = s.view.mesh(k, root);
  k.oval(0, 0, 0, 0.143, 0.438, 0.148, skin, Fx.paint, 9, 6);
  k.post(0, 0, 0, 0.072, 1, skin, Fx.paint, 9, 0.053);
  k.post(0, 0.782, 0, 0.067, 0.141, d > 0 ? c : bone, Fx.satin, 9);
  const lower = s.view.mesh(k, root);
  k.oval(0.012, 0, 0, 0.158, 0.139, 0.111, skin, Fx.paint, 9, 6);
  k.oval(0.033, 0.037, -d * 0.042, 0.081, 0.06, 0.058, tone(skin, 0.952), Fx.paint, 8, 4);
  for (let j = 0; j < 3; j++)
    k.oval(0.073 - 0.007 * j, 0.025 - 0.025 * j, 0, 0.064, 0.031, 0.071, skin, Fx.paint, 7, 4);
  const palm = s.view.mesh(k, root);
  const joint = limb(upper, lower, 0.354, 0.49, 0.0015);
  const shoulder = new T.Vector3();
  const pos = palm.position;
  return (q: Drill, drop: number, advance: number) => {
    shoulder.set(advance, 1.319 - drop, d * 0.235);
    let wrist = 0;
    if (passer) {
      const load = smooth(3.926, 4.695, q.v) * smooth(6.29, 5.686, q.v);
      const follow = smooth(5.577, 5.829, q.v) * smooth(6.31, 5.899, q.v);
      pos.set(
        mix(0.176, returnX - q.catchX - 0.099, load) + 0.209 * follow,
        mix(0.806 - drop, q.catchY - 0.014, load) - 0.094 * follow,
        d * mix(0.315, 0.166, load),
      );
      wrist = -0.68 + 0.859 * load - 0.549 * follow;
    } else {
      const lower = smooth(3.241, 3.921, q.v) * smooth(6.534, 5.974, q.v);
      const reach = smooth(2.535, 2.755, q.v) * smooth(3.167, 2.828, q.v);
      const dribble = smooth(0, 0.369, q.dribble);
      const tapping = d > 0;
      const fall = lower + 0.726 * dribble * (tapping ? 0 : 1);
      const flex = tapping ? dribble : 0;
      pos.set(
        mix(q.lead - shootX - 0.11 + 0.057 * q.shot + 0.104 * reach + 0.117 * flex, 0.18, fall),
        mix(
          q.chest - q.leap - 0.037 - 0.078 * q.shot + 0.016 * reach - 0.358 * q.dribble + 0.101 * flex,
          0.794 - drop,
          fall,
        ),
        d * mix(0.155 - 0.043 * q.shot + 0.042 * reach, 0.31, fall),
      );
      wrist = 0.181 + 0.763 * q.shot - 0.776 * reach - 0.961 * fall - 0.616 * flex;
    }
    palm.rotation.z = wrist;
    joint(shoulder, pos, -0.472 + 0.986 * q.shot, -1, d * (0.562 + 0.115 * q.shot));
  };
}
export function player(s: Scenery, parent: T.Group, passer: boolean) {
  const skin = passer ? 0xffae73 : 0xbf7044,
    c = passer ? 0x235ac3 : 0xec422c;
  const k = new Kit(),
    root = new T.Group();
  root.name = passer ? "Rebounder" : "Shooter";
  parent.add(root);
  root.position.x = passer ? returnX : shootX;
  root.rotation.y = passer ? PI : 0;
  uniform(k, c, passer);
  const torso = s.view.mesh(k, root);
  k.local(0, -1.413, 0, -PI / 2, () =>
    face(k, dice(passer ? 4322 : 161), skin, passer ? 0x573434 : 0x30262f, passer, false, "stand"),
  );
  k.post(-0.001, 0.238, 0, 0.221, 0.071, passer ? bone : c, Fx.satin, 16, 0.227);
  k.box(0.224, 0.276, 0, 0.014, 0.049, 0.075, passer ? orange : bone, Fx.satin);
  const head = s.view.mesh(k, root);
  const elbows = [-1, 1].map((d) => arm(s, root, passer, c, skin, d));
  const knees = [-1, 1].map((d) => legs(s, root, passer, c, skin, d));
  return (q: Drill) => {
    const flex = passer
      ? 0.674 * smooth(4.168, 4.471, q.v) * smooth(4.926, 4.47, q.v) +
        0.396 * smooth(4.951, 5.261, q.v) * smooth(5.537, 5.261, q.v)
      : q.knees + 0.211 * q.dribble + 0.196 * q.take;
    const lift = passer ? 0 : q.leap;
    const drop = 0.183 * flex + 0.008 * (0.5 + 0.5 * sin((q.v * PI * 2) / 7.278));
    const advance = 0.056 * flex + (passer ? 0.069 * q.push : 0);
    root.position.y = courtFloor + lift;
    torso.position.set(advance, -drop, 0);
    head.position.set(0.024 + advance, 1.413 - drop, 0);
    const dx = passer ? returnX - q.x : q.x - shootX;
    const eyes = atan2(q.y - 1.564 + drop - lift, dx + 0.379);
    head.rotation.z = (passer ? 0.433 : 0.33) * eyes + 0.064;
    for (const move of elbows) move(q, drop, advance);
    for (const bend of knees) bend(flex);
  };
}
