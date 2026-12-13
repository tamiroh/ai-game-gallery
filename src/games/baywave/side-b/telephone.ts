import { Kit, Fx, type V } from "../kit";
import { airletter, pillar, plume, flap } from "./pillar";
import { wrap } from "../map";
import type { Scenery } from "../scenery";
import type { Simulation } from "../simulation";

const { sin, cos, PI } = Math;
export const telephone = { x: 8.617, z: 176.211, yaw: -1.0472 };
export const blueBox = { x: telephone.x + 1.43, z: telephone.z + 2.485 };
const red = 0xd52e36,
  scarlet = 0xfe4a38,
  ink = 0x142336,
  cream = 0xfff6dc,
  steel = 0x798e91,
  mint = 0x2dbd8a,
  carbon = 0x203533;
const glass = 0x497186;
export function receiver(k: Kit, x: number, y: number, z: number, s: number, col: number, graphic = false) {
  const a = graphic ? PI / 2 : 0;
  const fx = graphic ? Fx.paint : Fx.rubber;
  const point = (d: number, u: number): V => [x + s * (cos(a) * u + sin(a) * d), y + s * (cos(a) * d - sin(a) * u), z];
  let p = point(-0.144, 0);
  for (let j = 1; j <= 10; j++) {
    const t = j / 10,
      b = point(0.288 * t - 0.144, -0.047 * sin(PI * t));
    k.rod(p, b, 0.0261 * s, col, fx, 8, 0.0276 * s, false);
    p = b;
  }
  for (const d of [-1, 1]) {
    const q = point(0.139 * d, -0.011);
    const end = point(0.144 * d, 0.048);
    k.rod(q, end, 0.039 * s, col, fx, 10, 0.057 * s);
    k.oval(q[0], q[1], q[2], 0.078 * s, 0.078 * s, 0.078 * s, col, fx, 7, 5);
    if (!graphic) k.rod(end, point(0.148 * d, 0.058), 0.054 * s, ink, fx, 10, 0.054 * s);
  }
}
function fascia(k: Kit) {
  k.box(0, 2.593, 0.887, 1.965, 0.445, 0.113, red, Fx.lacquer);
  k.box(0, 2.593, 0.957, 1.792, 0.333, 0.051, cream, Fx.lamp);
  receiver(k, 0, 2.582, 1.023, 1.291, red, true);
  for (const d of [-1, 1]) {
    for (let j = 0; j < 2; j++) k.box(0.57 * d, 2.576 + 0.06 * j, 0.993, 0.342, 0.024, 0.01, red);
  }
}
function set(k: Kit, frayed: boolean) {
  k.box(0, 1.274, -0.348, 0.53, 0.764, 0.352, mint, Fx.lacquer);
  k.box(0, 1.609, -0.348, 0.561, 0.132, 0.357, 0x73dfa9, Fx.lacquer);
  k.box(0.031, 1.469, -0.151, 0.35, 0.16, 0.052, carbon, Fx.rubber);
  k.box(0.025, 1.486, -0.121, 0.293, 0.088, 0.011, 0x95efad, Fx.lamp);
  k.box(-0.009, 1.318, -0.148, 0.193, 0.064, 0.053, steel, Fx.chrome);
  k.box(-0.009, 1.328, -0.116, 0.152, 0.014, 0.021, carbon, Fx.rubber);
  k.box(0.178, 1.327, -0.131, 0.112, 0.05, 0.068, red);
  k.box(0, 0.968, -0.163, 0.408, 0.104, 0.077, carbon, Fx.rubber);
  k.box(0, 0.963, -0.114, 0.353, 0.038, 0.033, steel, Fx.chrome);
  for (let i = 0; i < 12; i++) {
    k.box(
      ((i % 3) - 1) * 0.091 + 0.028,
      1.244 - Math.floor(i / 3) * 0.061,
      -0.149,
      0.076,
      0.047,
      0.065,
      i === 11 ? gold : cream,
      Fx.paint,
    );
  }
  k.box(-0.291, 1.47, -0.266, 0.091, 0.071, 0.136, carbon, Fx.rubber);
  k.box(-0.29, 1.139, -0.23, 0.091, 0.073, 0.123, carbon, Fx.rubber);
  const l = frayed ? 1.538 : 0.281;
  const point = (n: number): V => [
    -0.151 - 0.224 * n + 0.015 * cos(n * PI * 31),
    0.991 + 0.162 * n - l * 4 * n * (1 - n),
    -0.016 - 0.171 * n + 0.013 * sin(n * 31 * PI),
  ];
  for (let i = 0; i < 54; i++) k.rod(point(i / 54), point((i + 1) / 54), 0.012, carbon, Fx.rubber, 5, 0.011, false);
  if (!frayed) receiver(k, -0.369, 1.303, -0.228, 1.31, carbon);
}
const gold = 0xffc93c;
export function phoneBooth(k: Kit, frayed = false) {
  k.box(0, 0.084, 0, 1.977, 0.133, 1.872, steel, Fx.chrome);
  k.box(0, 0.151, 0, 1.765, 0.046, 1.708, ink, Fx.rubber);
  for (const d of [-1, 1]) {
    k.local(0, 0, 0, d === 1 ? PI : 0, () => fascia(k));
    for (const e of [-1, 1]) {
      const x = 0.862 * d,
        z = 0.822 * e;
      k.box(x, 1.319, z, 0.174, 2.591, 0.163, red, Fx.lacquer);
      k.box(x, 0.206, z, 0.22, 0.271, 0.202, carbon, Fx.rubber);
      k.box(x, 2.425, z, 0.193, 0.089, 0.187, cream);
      k.box(x, 1.132, z, 0.184, 0.083, 0.169, scarlet);
    }
    k.local(0, 0, 0, (d * PI) / 2, () => {
      k.box(0, 2.585, 0.853, 1.674, 0.41, 0.146, red, Fx.lacquer);
      k.box(0, 2.579, 0.937, 1.353, 0.248, 0.071, cream, Fx.lamp);
      receiver(k, 0, 2.562, 1.018, 0.96, red, true);
      k.box(0, 0.356, 0.861, 1.614, 0.543, 0.091, red, Fx.lacquer);
      for (let j = 0; j < 4; j++) {
        k.box(0, 0.603 + j * 0.602, 0.86, 1.647, 0.049, 0.082, red);
        if (j < 3) k.box(0, 0.899 + j * 0.603, 0.825, 1.432, 0.524, 0.028, glass, Fx.glass);
      }
      for (const a of [-1, 1]) k.box(a * 0.267, 1.444, 0.862, 0.042, 1.898, 0.068, red);
    });
  }
  k.box(0, 1.295, -0.804, 1.73, 2.441, 0.119, red, Fx.lacquer);
  k.box(0, 1.456, -0.728, 1.427, 1.863, 0.044, 0xffc498, Fx.siding);
  k.box(0, 1.13, -0.651, 0.451, 1.984, 0.189, steel, Fx.chrome);
  k.box(0, 0.861, -0.36, 1.491, 0.091, 0.764, 0x7d413b, Fx.deck);
  k.local(0, 0.112, 0.021, 0, () => set(k, frayed));
  k.box(0.486, 1.821, -0.692, 0.389, 0.46, 0.035, cream);
  for (let j = 0; j < 6; j++)
    k.box(
      0.486,
      1.981 - j * 0.052,
      -0.665,
      j === 0 ? 0.313 : j % 2 ? 0.266 : 0.196,
      j === 0 ? 0.063 : 0.014,
      0.017,
      j === 0 ? red : ink,
    );
  k.box(0, 2.728, 0, 2.001, 0.174, 2.015, red, Fx.lacquer);
  k.box(0, 2.816, 0, 1.864, 0.121, 1.886, scarlet, Fx.lacquer);
  k.box(0, 2.918, 0, 1.592, 0.133, 1.649, red);
  k.box(0, 2.456, 0, 1.71, 0.143, 1.69, red);
  k.box(0, 2.365, -0.196, 1.236, 0.061, 0.583, cream, Fx.lamp);
  k.post(0, 2.932, 0, 0.244, 0.129, ink, Fx.chrome, 10);
  k.oval(0, 3.165, 0, 0.398, 0.398, 0.398, scarlet, Fx.glass, 9, 5);
}
function streetPost(s: Scenery) {
  const { x, z } = blueBox;
  const finish = { shine: Fx.chrome, lacquer: Fx.lacquer, black: Fx.rubber, luminous: Fx.lamp, neon: Fx.lamp };
  s.kit.local(x, 0.027, z, telephone.yaw, () => pillar(s.kit, finish, 0x82cbe4));
  s.city.solid(x, z, 0.814, 0.814, 1.964);
  const k = new Kit();
  airletter(k, { ...finish, luminous: Fx.paint });
  const bird = s.view.mesh(k);
  bird.rotation.y = telephone.yaw;
  bird.scale.setScalar(0.839);
  bird.visible = false;
  const wings = [-1, 1].map((d) => {
    const part = new Kit();
    plume(part, d, Fx.paint);
    const wing = s.view.mesh(part, bird);
    wing.position.set(d * 0.419, 0.053, 0);
    return wing;
  });
  return (sim: Simulation) => {
    bird.visible = sim.reverse.returned > 0 && Math.abs(sim.p.z - z) < 72 && Math.abs(sim.p.x - x) < 72;
    if (!bird.visible) return;
    const t = sim.seconds;
    bird.position.set(x + 0.137 * sin(t * 0.879), 2.639 + 0.161 * sin(t * 2.17), z + 0.127 * cos(t * 1.41));
    const target = Math.atan2(sim.p.x - x, sim.p.z - z);
    bird.rotation.y += wrap(target - bird.rotation.y) * 0.173;
    bird.rotation.z = 0.164 * sin(t * 1.267);
    wings.forEach((wing, i) => flap(wing.rotation, i * 2 - 1, t, 0));
  };
}
export function publicPhone(s: Scenery) {
  const { x, z, yaw } = telephone;
  s.kit.local(x, 0.026, z, yaw, () => phoneBooth(s.kit));
  s.city.solid(x, z, 2.097, 2.11, 2.982);
  s.view.lamps.lamp(x - 1, z + 1, 7.29, 0xffca89, 0.689);
  const post = streetPost(s);
  s.flush(354);
  const k = new Kit();
  k.oval(0, 0, 0, 0.466, 0.492, 0.466, 0xff2f20, Fx.neon, 10, 6, 0, 0, 0, 0.69);
  const light = s.view.mesh(k);
  light.position.set(x, 3.216, z);
  light.layers.disable(1);
  return (s: Simulation) => {
    post(s);
    const d = s.phoneRange;
    light.visible = d < 45 && (s.phoneTime % 5.6 < 0.392 || (s.phoneTime % 5.6 > 0.634 && s.phoneTime % 5.6 < 1.087));
  };
}
