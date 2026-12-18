import * as T from "three";
import type { Grounds } from "./grounds";
import { Kit, Fx, type V } from "./kit";
import { TAU } from "./map";
import { cream } from "./scenery";
import { raisedLetters } from "./raised-letters";
import { rail } from "./workshop-floor";

const { sin, cos, PI } = Math;
const red = 0xb42e26,
  black = 0x173140,
  gold = 0xf2ac3b,
  brass = 0xca8b3f,
  teal = 0x136361,
  silver = 0x96a3a3;
const shaft = 1.219,
  reach = 0.233,
  bearing = 0.763;
const cylinder = (i: number) => i * 1.221 - 1.5485;
const housing = 7.783,
  base = 7.438;
function casework(k: Kit) {
  k.box(0, 0.197, 0, 7.418, 0.294, 2.192, teal, Fx.marble);
  k.box(0, 0.366, 0, 7.426, 0.087, 2.173, gold, Fx.chrome);
  k.box(0, 0.433, 0, 7.364, 0.073, 2.127, black, Fx.rubber);
  for (const d of [-1, 1]) {
    const x = -0.547 + 2.834 * d;
    k.post(x, 4.974, 0.827, 0.035, 2.731, brass, Fx.chrome, 7);
    k.box(x, 5.032, 0.83, 0.242, 0.398, 0.213, brass, Fx.chrome);
  }
  k.box(-0.347, 7.628, 0.825, 6.59, 0.161, 0.168, teal, Fx.chrome);
  k.box(-0.547, 5.181, 0.859, 6.081, 0.897, 0.176, black, Fx.panel);
  k.box(-0.547, 4.726, 0.869, 6.117, 0.068, 0.199, gold, Fx.chrome);
  raisedLetters(k, "STEAM ENGINE", -0.547, 5.191, 0.974, 0.372, cream, 1.147, Fx.lamp);
  for (let i = 0; i < 4; i++) {
    const x = i * 1.221 - 2.159;
    for (const d of [-1, 1]) {
      k.rod([x, 0.512, d * 0.71], [x, 3.037, d * 0.488], 0.119, teal, Fx.paint, 9, 0.077);
      k.post(x, 0.458, d * 0.711, 0.174, 0.238, black, Fx.chrome, 9);
      k.post(x, 0.547, d * 0.71, 0.186, 0.071, gold, Fx.chrome, 8);
    }
    k.rod([x, 0.516, -0.442], [x, shaft, 0], 0.126, black, Fx.panel, 8);
    k.rod([x, 0.516, 0.442], [x, shaft, 0], 0.126, black, Fx.panel, 8);
    k.rod([x - 0.141, shaft, 0], [x + 0.136, shaft, 0], 0.179, brass, Fx.chrome, 10);
  }
  k.box(-0.317, 2.712, 0, 4.111, 0.176, 1.367, teal, Fx.paint);
  for (let i = 0; i < 3; i++) {
    const x = cylinder(i);
    k.post(x, 2.431, 0, 0.171, 0.279, brass, Fx.chrome, 12);
    k.post(x, 2.763, 0, 0.418, 1.043, teal, Fx.panel, 14);
    for (const [y, c] of [
      [2.834, gold],
      [3.021, black],
      [3.656, black],
      [3.753, gold],
    ])
      k.post(x, y, 0, 0.461, 0.093, c, Fx.chrome, 14);
    k.rod([x, 3.236, 0.389], [x, 3.236, 0.481], 0.206, brass, Fx.chrome, 13);
    k.rod([x, 3.236, 0.479], [x, 3.236, 0.496], 0.168, cream, Fx.chrome, 13);
    k.rod(
      [x, 3.236, 0.502],
      [x + 0.111 * cos(1.264 * i), 3.236 + 0.103 * sin(1.264 * i), 0.502],
      0.013,
      red,
      Fx.paint,
      6,
    );
    k.post(x, 3.761, 0, 0.107, 0.451, brass, Fx.chrome, 9);
    k.rod([x - 0.433, 1.904, 0.311], [x - 0.429, 2.621, 0.316], 0.046, brass, Fx.chrome, 7);
  }
  k.rod([-2.546, 4.217, 0], [1.712, 4.217, 0], 0.104, brass, Fx.chrome, 9);
  k.post(-2.551, 0.556, -0.518, 0.109, 3.647, brass, Fx.chrome, 10);
  k.rod([-2.551, 4.204, -0.518], [-2.546, 4.217, 0], 0.109, brass, Fx.chrome, 10);
  for (const d of [-1, 1]) {
    k.rod([1.722, 4.217, 0], [1.922, 4.231, 0.6 * d], 0.106, brass, Fx.chrome, 10);
    k.post(1.936, 0.566, d * 0.626, 0.116, 3.694, gold, Fx.chrome, 9);
    k.post(1.923, 3.227, d * 0.623, 0.155, 0.311, teal, Fx.chrome, 10);
    k.box(d * 2.76, 0.66, 0, 0.514, 0.398, 0.852, red);
    k.post(d * 2.76, 0.816, 0, 0.173, 0.356, teal, Fx.paint, 10);
    k.rod([d * 2.76 - 0.222, shaft, 0], [d * 2.76 + 0.222, shaft, 0], 0.214, black, Fx.chrome, 11);
  }
}
function rotating(k: Kit) {
  for (const p of [-3.203, 2.371])
    k.local(p, 0, 0, PI / 2, () => {
      rail(k, [0, 0, 0], 0.548, 0.127, red, 24, Fx.lacquer);
      rail(k, [0, 0, 0.113], 0.548, 0.031, gold, 24, Fx.chrome);
      for (let j = 0; j < 7; j++) {
        const a = (j * TAU) / 7;
        k.rod([0, 0, 0], [cos(a) * 0.574, sin(a) * 0.574, 0], 0.049, red, Fx.lacquer, 6);
      }
      k.rod([0, 0, -0.17], [0, 0, 0.166], 0.159, gold, Fx.chrome, 10);
    });
  k.rod([-3.411, 0, 0], [-1.927, 0, 0], 0.093, silver, Fx.chrome, 9);
  k.rod([1.221, 0, 0], [3.197, 0, 0], 0.091, silver, Fx.chrome, 9);
  for (let i = 0; i < 3; i++) {
    const x = cylinder(i);
    const a = (i * TAU) / 3;
    const y = reach * cos(a),
      z = reach * sin(a);
    k.rod([x - 0.329, y, z], [x + 0.33, y, z], 0.071, gold, Fx.chrome, 9);
    for (const d of [-1, 1]) {
      const u = x + 0.337 * d;
      k.rod([u, -y * 0.269, -z * 0.269], [u, y, z], 0.102, red, Fx.lacquer, 8);
      k.rod([u, 0, 0], [x + d * 0.631, 0, 0], 0.088, silver, Fx.chrome, 8);
    }
  }
  k.rod([3.093, 0, 0], [3.572, 0, 0], 0.208, brass, Fx.chrome, 14, 0.034);
  for (let j = 0; j < 4; j++) {
    const p = (u: number, v: number): V => {
      const r = 0.088 + 0.581 * v,
        angle = (TAU * j) / 4 + (u - 0.5) * 0.878 - 0.572 * v;
      const d = sin(PI * v) ** 0.503;
      return [3.236 + 0.369 * (u - 0.5) * d, r * cos(angle), r * sin(angle)];
    };
    k.sheet(6, 12, p, (u, v) => (u * v > 0.701 ? brass : gold), Fx.bronze, 2);
  }
}
export function marineEngine(g: Grounds) {
  g.solid(housing, base, 7.423, 2.238, 3.941);
  g.draw((k) => k.local(housing, 0, base, PI, () => casework(k)));
  g.lamp(housing, base - 1.31, 7.021, 0xffc681, 0.591);
  const root = new T.Group();
  root.position.set(housing + g.x, shaft, base + g.z);
  root.rotation.y = PI;
  const k = new Kit(),
    s = g.s;
  rotating(k);
  const drive = k.mesh(s.view.material);
  root.add(drive);
  const pumps = Array.from({ length: 3 }, (_, i) => {
    k.rod([-0.178, 0, 0], [0.178, 0, 0], 0.132, teal, Fx.chrome, 9);
    k.post(0, 0, 0, 0.058, bearing, gold, Fx.chrome, 8);
    const link = k.mesh(s.view.material);
    k.post(0, 0, 0, 0.074, 0.881, silver, Fx.chrome, 9);
    k.box(0, 0, 0, 0.431, 0.162, 0.281, red, Fx.paint);
    k.rod([-0.239, 0, 0], [0.244, 0, 0], 0.051, brass, Fx.chrome, 9);
    const rod = k.mesh(s.view.material);
    link.position.x = rod.position.x = cylinder(i);
    root.add(link, rod);
    return { link, rod };
  });
  s.view.scene.add(root);
  return (time: number) => {
    root.visible = root.position.distanceToSquared(s.view.camera.position) < 159 ** 2;
    if (!root.visible) return;
    const t = (drive.rotation.x = -time * PI);
    pumps.forEach(({ link, rod }, i) => {
      const phase = t + (i * TAU) / 3;
      const z = (link.position.z = reach * sin(phase));
      const y = (link.position.y = reach * cos(phase));
      link.rotation.x = -Math.asin(z / bearing);
      rod.position.y = y + Math.sqrt(bearing ** 2 - z * z);
    });
  };
}
