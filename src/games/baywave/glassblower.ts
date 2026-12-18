import * as T from "three";
import { Kit, Fx } from "./kit";
import { face } from "./citizens";
import { limb } from "./limb";
import { cream, iron } from "./scenery";
import { dice, smooth, TAU } from "./map";
import type { Grounds } from "./grounds";
import { glassWorks } from "./map";
import { gather } from "./glass-cycle";

const ink = 0x24243d,
  hair = 0x412338,
  skin = 0xe49561,
  leather = 0x87422c,
  jade = 0x167878,
  orange = 0xf9aa44;
const { sin, cos } = Math;
function jacket(k: Kit) {
  k.oval(0, 1.011, 0.008, 0.563, 0.724, 0.418, jade, Fx.paint, 14, 9, 0, 0, 0, 0.643);
  k.oval(0, 0.804, 0, 0.577, 0.327, 0.437, ink, Fx.paint, 14, 7, 0, 0, 0, 0.711);
  k.oval(0, 1.324, -0.021, 0.352, 0.103, 0.336, cream, Fx.paint, 12, 5);
  k.oval(0, 0.913, -0.188, 0.457, 0.702, 0.108, leather, Fx.lacquer, 12, 7, 0, 0, 0, 0.324);
  k.oval(0, 0.936, 0, 0.589, 0.094, 0.472, leather, Fx.paint, 14, 5, 0, 0, 0, 0.615);
  k.box(0, 1.018, -0.241, 0.259, 0.174, 0.021, 0xb16036, Fx.panel);
  k.box(0, 1.124, -0.241, 0.267, 0.031, 0.027, cream);
  k.box(0, 0.717, -0.251, 0.358, 0.116, 0.021, 0xb16036, Fx.panel);
  for (const d of [-1, 1]) {
    k.rod([0.174 * d, 1.326, -0.039], [0.134 * d, 1.217, -0.212], 0.039, leather, Fx.paint, 7);
    k.oval(0.139 * d, 1.211, -0.226, 0.032, 0.042, 0.034, orange, Fx.chrome, 7, 4);
    k.rod([0.183 * d, 0.788, -0.241], [0.183 * d, 1.084, -0.241], 0.009, orange, Fx.paint, 5);
  }
}
function goggles(k: Kit) {
  k.local(0, -1.364, 0, 0, () => face(k, dice(1526), skin, hair, true, false, "stand"));
  k.oval(0, 0.376, 0.169, 0.279, 0.231, 0.278, hair, Fx.paint, 14, 9);
  k.oval(0, 0.323, 0.024, 0.434, 0.101, 0.442, orange, Fx.paint, 14, 7, -0.077);
  k.box(0, 0.219, -0.197, 0.088, 0.019, 0.051, ink, Fx.paint);
  for (const d of [-1, 1]) {
    k.oval(d * 0.084, 0.219, -0.183, 0.172, 0.132, 0.072, ink, Fx.paint, 12, 7, 0, -d * 0.143, 0, 0.571);
    k.oval(d * 0.084, 0.219, -0.199, 0.147, 0.107, 0.059, 0xb8632d, Fx.glass, 12, 7, 0, -d * 0.143, 0, 0.554);
    k.rod([d * 0.073, 0.237, -0.234], [d * 0.112, 0.237, -0.228], 0.006, cream, Fx.chrome, 6);
    k.rod([d * 0.155, 0.217, -0.17], [d * 0.188, 0.241, 0.013], 0.017, ink, Fx.paint, 7);
  }
}
function tube(k: Kit) {
  const z = -glassWorks.reach;
  k.rod([0, 0, 0], [0, 0, z], 0.024, iron, Fx.chrome, 10);
  k.rod([0, 0, -0.093], [0, 0, -0.547], 0.038, ink, Fx.rubber, 9);
  k.rod([0, 0, 0.011], [0, 0, -0.081], 0.018, cream, Fx.chrome, 10);
  for (const p of [-0.106, -0.279, -0.522]) k.rod([0, 0, p], [0, 0, p - 0.022], 0.041, orange, Fx.lacquer, 9);
  k.rod([0, 0, z + 0.383], [0, 0, z], 0.027, 0xac432a, Fx.chrome, 10, 0.043);
  k.rod([0, 0, z + 0.112], [0, 0, z], 0.036, 0xf15b27, Fx.lamp, 10, 0.047);
}
function bud(k: Kit) {
  k.sheet(
    32,
    27,
    (u, v) => {
      const r = Math.max(0.012, Math.sqrt(4 * v * (1 - v)) * (0.787 + v * 0.388));
      const a = TAU * u + 2.016 * v;
      return [sin(a) * r, cos(a) * r, -2.514 * v];
    },
    (u, v) => (v < 0.122 ? 0xffbd46 : (u * 8) % 1 < 0.184 ? 0x9bfff5 : (u * 8) % 1 < 0.446 ? 0x2899ea : 0x0baea6),
    Fx.molten,
    1,
  );
}
type Cycle = ReturnType<typeof gather>;
function hand(g: Grounds, body: T.Group, d: number) {
  const k = new Kit();
  k.post(0, 0, 0, 0.101, 1, jade, Fx.paint, 10, 0.085);
  k.oval(0, 0.063, 0, 0.213, 0.685, 0.221, jade, Fx.paint, 9, 6);
  k.post(0, 0.757, 0, 0.094, 0.174, cream, Fx.paint, 9);
  const upper = g.s.view.mesh(k, body);
  k.post(0, 0, 0, 0.069, 1, skin, Fx.paint, 8, 0.047);
  k.post(0, 0.196, 0, 0.078, 0.74, 0xb96734, Fx.paint, 9, 0.057);
  k.post(0, 0.151, 0, 0.092, 0.137, leather, Fx.paint, 9, 0.083);
  const lower = g.s.view.mesh(k, body);
  k.oval(d * 0.022, -0.023, 0, 0.132, 0.134, 0.167, leather, Fx.paint, 9, 6, 0, 0, 0, 0.772);
  k.oval(d * 0.049, 0.031, -0.018, 0.073, 0.061, 0.108, 0xd38d54, Fx.paint, 9, 5);
  for (let i = -1; i <= 1; i++) k.oval(-d * 0.033, 0.018, 0.041 * i, 0.051, 0.072, 0.043, 0xba6e42, Fx.paint, 7, 5);
  const palm = g.s.view.mesh(k, body);
  const shoulder = new T.Vector3(0.212 * d, 1.252, -0.016);
  const reach = limb(upper, lower, 0.342);
  return (pose: Cycle) => {
    const length = d === 1 ? 0.148 : 0.376 + pose.back * 0.061;
    palm.position.set(0, pose.y + length * sin(pose.pitch), pose.z - length * cos(pose.pitch));
    palm.rotation.set(pose.pitch, 0, -0.36 * d + 0.282 * sin(8 * pose.spin + d), "XYZ");
    reach(shoulder, palm.position, d * 0.931, -1, 0.238);
  };
}
function boot(g: Grounds, root: T.Group, d: number) {
  const k = new Kit();
  k.post(0, 0, 0, 0.131, 1, ink, Fx.paint, 9, 0.101);
  const thigh = g.s.view.mesh(k, root);
  k.post(0, 0, 0, 0.104, 1, ink, Fx.paint, 9, 0.083);
  k.oval(0, 0.036, 0, 0.217, 0.619, 0.222, ink, Fx.paint, 9, 6);
  k.post(0, 0.69, 0, 0.093, 0.163, leather, Fx.paint, 8);
  const calf = g.s.view.mesh(k, root);
  k.oval(0, -0.074, -0.054, 0.211, 0.173, 0.374, leather, Fx.rubber, 10, 6, 0, 0, 0, 0.628);
  k.oval(0, -0.124, -0.059, 0.221, 0.084, 0.377, ink, Fx.rubber, 10, 6, 0, 0, 0, 0.55);
  k.oval(0, 0.003, -0.006, 0.197, 0.163, 0.212, leather, Fx.rubber, 10, 6);
  const shoe = g.s.view.mesh(k, root);
  const hip = new T.Vector3();
  const reach = limb(thigh, calf, 0.367);
  return ({ aim, bend, t }: Cycle) => {
    const sx = 0.164 * d,
      sz = 0.063 * d;
    const step = (a: number, b: number) => smooth(a, b, t);
    const away = d === 1 ? step(1.162, 1.894) - step(13.96, 14.713) : step(1.794, 2.534) - step(14.587, 15.25);
    const turn = d === 1 ? step(2.433, 3.352) - step(12.886, 13.662) : step(3.121, 3.936) - step(11.958, 12.901);
    const yaw = -turn * 1.817;
    const y = 0.167 + (0.483 - 0.483 * Math.abs(2 * away - 1)) * 0.199 + 0.074 * sin(Math.PI * turn);
    shoe.position.set(sx * cos(yaw) + sz * sin(yaw), y, 0.61 * away + sz * cos(yaw) - sx * sin(yaw));
    shoe.rotation.y = yaw - d * 0.113;
    hip.set(0.133 * d * cos(aim), 0.796, bend - 0.133 * d * sin(aim));
    reach(hip, shoe.position, -sin(aim) + d * 0.162, 0, -cos(aim));
  };
}
export function glassblower(g: Grounds) {
  const root = new T.Group(),
    body = new T.Group();
  root.position.set(g.x, g.base + 0.195, g.z);
  root.add(body);
  g.s.view.scene.add(root);
  const k = new Kit();
  jacket(k);
  g.s.view.mesh(k, body);
  goggles(k);
  const head = g.s.view.mesh(k, body);
  head.position.y = 1.364;
  tube(k);
  const pipe = g.s.view.mesh(k, body);
  bud(k);
  const bubble = g.s.view.mesh(k, pipe);
  bubble.position.z = -glassWorks.reach + 0.018;
  const limbs = [boot(g, root, -1), boot(g, root, 1), hand(g, body, -1), hand(g, body, 1)];
  return (time: number) => {
    root.visible = g.s.view.camera.position.distanceToSquared(root.position) < 96 ** 2;
    if (!root.visible) return;
    const pose = gather(time);
    const { bend, aim, spin, y, z, pitch, show, pressure, blow, size } = pose;
    body.position.z = bend;
    body.rotation.y = aim;
    head.rotation.set(
      -0.161 * blow + (-0.287 + 0.094 * show + 0.068 * cos(spin * 6)) * (1 - blow),
      0.113 * sin(spin * 3) * (1 - blow),
      0.042 * pressure,
      "YXZ",
    );
    pipe.position.set(0, y, z);
    pipe.rotation.set(pitch, 0, spin * 9 + 0.347 * sin(spin * 6));
    const r = 0.088 + 0.148 * size + 0.004 * pressure;
    bubble.scale.set(r, r, (0.074 + 0.143 * size) * (1 + 0.108 * show));
    for (const update of limbs) update(pose);
  };
}
