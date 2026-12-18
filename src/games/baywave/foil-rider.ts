import * as T from "three";
import type { Scenery } from "./scenery";
import { Kit, Fx } from "./kit";
import { face } from "./citizens";
import { limb } from "./limb";
import { dice, mix, smooth } from "./map";
import { trim, type Gear, wishbone, boomX } from "./foil-kit";
import type { Foil } from "./wind-line";

const { black, ink, white } = trim;
const { abs, PI } = Math;
function vest(k: Kit, { key, b, c }: Gear) {
  k.oval(0, 0.012, 0, 0.418, 0.239, 0.326, black, Fx.rubber, 11, 6, 0, 0, 0, 0.625);
  k.oval(0, 0.287, 0, 0.514, 0.554, 0.362, c, Fx.satin, 14, 9, 0, 0, 0, 0.584);
  k.oval(0, 0.054, 0, 0.441, 0.153, 0.376, black, Fx.rubber, 14, 6, 0, 0, 0, 0.525);
  k.oval(0, 0.204, 0, 0.528, 0.071, 0.376, b, Fx.lamp, 14, 6, 0, 0, 0, 0.482);
  k.oval(0, 0.274, 0, 0.528, 0.039, 0.381, white, Fx.satin, 14, 6, 0, 0, 0, 0.482);
  k.box(0, 0.089, -0.198, 0.097, 0.066, 0.031, b, Fx.chrome);
  k.box(0, 0.309, -0.199, 0.026, 0.342, 0.023, ink);
  for (const d of [-1, 1]) {
    k.rod([0.139 * d, 0.514, 0], [0.138 * d, 0.271, -0.158], 0.043, key, Fx.satin, 8);
    k.rod([0.139 * d, 0.514, 0], [0.128 * d, 0.228, 0.159], 0.042, key, Fx.satin, 8);
  }
  k.post(0, 0.508, 0, 0.137, 0.055, black, Fx.rubber, 12, 0.106);
}
function helmet(k: Kit, gear: Gear, id: number) {
  const { skin, hair, b, key } = gear;
  k.local(0, -1.423, 0, 0, () => face(k, dice(id * 1821 + 397), skin, hair, id === 3, false, "stand"));
  k.oval(0, 0.335, 0.009, 0.453, 0.325, 0.462, b, Fx.lacquer, 14, 8, 0.091, 0, 0, 0.728);
  k.oval(0, 0.253, -0.063, 0.456, 0.071, 0.451, key, Fx.lacquer, 13, 6, -0.063);
  k.oval(0, 0.392, 0.027, 0.117, 0.232, 0.399, white, Fx.lacquer, 11, 6, 0.087);
  k.oval(0, 0.163, -0.194, 0.376, 0.112, 0.096, ink, Fx.glass, 13, 7, 0.042, 0, 0, 0.543);
  k.oval(0.074, 0.179, -0.241, 0.136, 0.019, 0.012, trim.sky, Fx.glass, 7, 4, 0, 0, 0.091);
  for (const d of [-1, 1]) {
    k.rod([d * 0.196, 0.247, 0.007], [d * 0.152, 0.077, 0.038], 0.018, black, Fx.rubber, 7);
    k.rod([d * 0.155, 0.082, 0.035], [0, -0.022, -0.039], 0.013, black, Fx.rubber, 6);
    k.rod([d * 0.168, 0.169, -0.18], [d * 0.206, 0.17, 0.033], 0.015, b, Fx.rubber, 6);
    k.oval(0.117 * d, 0.454, 0.036, 0.049, 0.039, 0.139, ink, Fx.rubber, 7, 4, 0, 0, -0.234 * d);
  }
}
function leg(s: Scenery, root: T.Group, { b, key }: Gear, d: number) {
  const k = new Kit();
  k.post(0, 0, 0, 0.118, 1, black, Fx.rubber, 9, 0.091);
  k.post(0, 0.456, 0, 0.111, 0.112, key, Fx.satin, 9, 0.107);
  k.post(0, 0.591, 0, 0.106, 0.052, b, Fx.satin, 9, 0.106);
  const thigh = s.view.mesh(k, root);
  k.oval(0, 0, 0, 0.186, 0.453, 0.187, black, Fx.rubber, 9, 6);
  k.post(0, 0, 0, 0.092, 1, black, Fx.rubber, 9, 0.055);
  k.post(0, 0.707, 0, 0.072, 0.099, b, Fx.neon, 9, 0.069);
  const calf = s.view.mesh(k, root);
  k.oval(0, 0.048, -0.066, 0.158, 0.122, 0.311, black, Fx.rubber, 10, 6, 0, 0, 0, 0.529);
  k.oval(0, 0.011, -0.069, 0.164, 0.029, 0.326, key, Fx.rubber, 10, 5);
  k.oval(0, 0.071, -0.113, 0.179, 0.119, 0.063, b, Fx.satin, 9, 5);
  const foot = s.view.mesh(k, root);
  const ankle = new T.Vector3(),
    hip = new T.Vector3();
  const bend = limb(thigh, calf, 0.401, 0.5, 0.003);
  return (q: Foil, body: T.Mesh, flip: number) => {
    const a = q.tack * d;
    hip
      .set(0.128 * d, -0.009, 0)
      .applyQuaternion(body.quaternion)
      .add(body.position);
    foot.rotation.y = 1.16 * q.tack + 0.163 * d;
    const up = Math.max(0, flip * (1 - flip) * 0.361);
    foot.position.set(0.161 * q.tack + 0.147 * d * flip, 0.089 + up, 0.321 - 0.309 * a);
    ankle.copy(foot.position);
    ankle.y += 0.074;
    bend(hip, ankle, -q.tack + 0.686 * d * flip, 0.033, -0.447 * a - flip);
  };
}

function arm(s: Scenery, root: T.Group, { b, c, skin }: Gear, d: number) {
  const k = new Kit();
  k.oval(0, 0, 0, 0.187, 0.534, 0.189, c, Fx.rubber, 9, 5);
  k.post(0, 0, 0, 0.096, 1, black, Fx.rubber, 9, 0.072);
  k.post(0, 0, 0, 0.103, 0.289, c, Fx.satin, 9, 0.095);
  k.post(0, 0.272, 0, 0.098, 0.126, b, Fx.satin, 9, 0.096);
  const upper = s.view.mesh(k, root);
  k.oval(0, 0, 0, 0.144, 0.461, 0.147, black, Fx.rubber, 8, 5);
  k.post(0, 0, 0, 0.072, 1, black, Fx.rubber, 9, 0.052);
  k.post(0, 0.763, 0, 0.064, 0.136, b, Fx.satin, 9, 0.06);
  const lower = s.view.mesh(k, root);
  k.oval(0, 0, 0, 0.123, 0.14, 0.134, skin, Fx.paint, 8, 5);
  for (let i = 0; i < 3; i++) k.oval(0.019, 0.039, -0.031 + i * 0.031, 0.096, 0.042, 0.031, skin, Fx.paint, 7, 4);
  const hand = s.view.mesh(k, root);
  const reach = limb(upper, lower, 0.356, 0.5, 0.0014);
  const shoulder = new T.Vector3();
  return (q: Foil, body: T.Mesh, sail: T.Mesh, flip: number) => {
    const a = d * q.tack;
    shoulder
      .set(0.224 * d, 0.441, -0.006)
      .applyQuaternion(body.quaternion)
      .add(body.position);
    const z = mix(0.698 - 0.286 * a, 0, flip);
    const grip = hand.position;
    grip.set(boomX(z) * q.tack, wishbone + d * 0.103 * flip, z);
    grip.applyQuaternion(sail.quaternion).add(sail.position);
    hand.quaternion.copy(sail.quaternion);
    reach(shoulder, grip, 0.241 * q.tack + 0.697 * flip * d, -0.732, -a * 0.551 + 0.311 * flip);
  };
}

export function surfer(s: Scenery, root: T.Group, gear: Gear, id: number) {
  const k = new Kit();
  vest(k, gear);
  const body = s.view.mesh(k, root);
  helmet(k, gear, id);
  const head = s.view.mesh(k, body);
  head.position.set(0, 0.564, 0);
  const legs = [leg(s, root, gear, 1), leg(s, root, gear, -1)];
  const arms = [arm(s, root, gear, 1), arm(s, root, gear, -1)];
  return (q: Foil, sail: T.Mesh) => {
    const { tack, rotation, flight, flutter, slap } = q;
    const flip = smooth(0.992, 0.622, abs(tack));
    const sink = 0.113 * flight + 0.137 * slap;
    const reach = 0.506 + 0.019 * flutter - 0.113 * flight - 0.059 * slap - 0.111 * flip;
    body.position.set(tack * reach, 0.761 + 0.047 * flip - sink - 0.021 * flutter, 0.338 - 0.249 * flip);
    body.rotation.set(-0.114 - 0.093 * flip, 0.5 * PI * tack, -0.286 * tack + 0.115 * rotation, "ZXY");
    head.rotation.set(-0.033 + 0.079 * flight, -0.983 * tack, 0.191 * tack - 0.63 * q.roll, "YXZ");
    for (const leg of legs) leg(q, body, flip);
    for (const arm of arms) arm(q, body, sail, flip);
  };
}
