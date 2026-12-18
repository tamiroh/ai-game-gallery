import type { Grounds } from "./grounds";
import { type Park } from "./garden-plan";
import { lawns } from "./park-lawns";
import { Fx, type Kit } from "./kit";
import { clamp, mix, wrap, smooth, approach, type Point } from "./map";
import { squirrel, acorn } from "./squirrel";

const { sin, cos, hypot, atan2, PI } = Math;
const bark = 0x634638,
  light = 0x9c673e,
  leaf = 0x7ead37;
const high = 2.581,
  run = 4.127;
function branch(k: Kit) {
  k.rod([0, 1.721, 0.04], [-0.076, 2.361, 0.882], 0.168, bark, Fx.bark, 8, 0.114);
  k.rod([-0.114, 2.477, 0.64], [-0.11, 2.512, 1.841], 0.144, bark, Fx.bark, 9, 0.092);
  k.rod([-0.11, 2.511, 1.721], [-0.34, 2.719, 2.147], 0.081, light, Fx.bark, 6, 0.018);
  k.rod([-0.141, 2.509, 1.481], [-0.881, 2.716, 1.872], 0.086, bark, Fx.bark, 7, 0.034);
  k.rod([-0.802, 2.692, 1.834], [-1.146, 2.458, 2.047], 0.034, bark, Fx.bark, 6, 0.021);
  k.rod([-0.104, 2.441, 0.759], [0.002, 2.759, 0.136], 0.138, bark, Fx.bark, 8, 0.076);
  k.oval(-0.038, 2.454, 0.767, 0.253, 0.28, 0.334, bark, Fx.bark, 8, 6);
  for (const [x, y, z] of [
    [-0.34, 2.692, 2.113],
    [-0.818, 2.721, 1.863],
    [-1.117, 2.484, 2.047],
  ]) {
    for (let i = 0; i < 6; i++) {
      const a = 2.493 * i;
      k.oval(
        x + 0.157 * sin(a),
        y + 0.061 * cos(a * 5),
        z + 0.181 * cos(a),
        0.139,
        0.048,
        0.348,
        i % 2 ? 0x598d29 : leaf,
        Fx.leaf,
        7,
        4,
        0.037 + 0.354 * sin(a),
        a,
        0.146,
      );
    }
    k.rod([x, y, z], [x, y - 0.151, z + 0.047], 0.012, bark, Fx.bark, 6);
    k.local(x, y - 0.177, z + 0.047, 0, () => acorn(k));
  }
}
export function parkOak(g: Grounds, q: Park, index: number) {
  const {
    oak: [u, w, a],
  } = lawns[q.name];
  const tree = g.tree(u, w, 10.514, index % 2 ? 0 : 1, 1169 + index * 357);
  if (!tree) return;
  g.detail(u, w, 132, (k) => branch(k), a);
  const view = g.s.view;
  const { root, pose } = squirrel(g, index);
  const sx = sin(a),
    sz = cos(a);
  const x = g.x + u,
    z = g.z + w;
  const nearX = x + run * sx,
    nearZ = z + run * sz;
  const offset = index * 2.896;
  let alert = 0,
    look = 0,
    progress = 0,
    waryUntil = -1,
    returning = false,
    direction = 1;
  return (time: number, p: Point, dt: number) => {
    root.visible =
      (view.camera.position.x - x) ** 2 + (view.camera.position.z - z) ** 2 < 68 ** 2 && view.camera.position.y < 33;
    if (!root.visible) {
      progress = alert = look = 0;
      waryUntil = -1;
      returning = false;
      direction = 1;
      return;
    }
    const t = time + offset;
    const d = hypot(p.x - nearX, p.z - nearZ),
      trunk = hypot(p.x - x, p.z - z);
    if (dt > 0) {
      if (d < 4.388 || trunk < 5.346) waryUntil = time + 2.37;
      if (waryUntil >= time) {
        returning = false;
        progress = clamp(progress + dt / 1.612);
      } else if (progress >= 1 || returning) {
        returning = true;
        progress = clamp(progress - dt / 2.147);
      }
      direction = clamp(direction + (returning ? -dt : dt) * 4.379);
    }
    const along = smooth(0.036, 0.569, progress),
      up = smooth(0.516, 0.937, progress);
    const pace = 3 * along;
    const lift = Math.abs(sin(pace * PI));
    const jump = sin(up * PI);
    const scramble = smooth(0.558, 0.751, progress) - smooth(0.751, 0.896, progress);
    const across = 0.619 * sin(PI * along) + 0.742 * along - 0.852 * smooth(0.594, 0.967, up) + 0.234 * jump;
    const distance = mix(run, 0.674, along) + 0.628 * smooth(0.238, 0.911, up);
    const y = 0.019 + 0.248 * lift + up * high + 1.353 * jump;
    const px = x + distance * sx + across * sz,
      pz = z + distance * sz - across * sx;
    root.position.set(px, y, pz);
    const turn = smooth(0, 0.147, progress) - smooth(0.729, 0.924, progress);
    const moving = smooth(0.018, 0.172, progress) - smooth(0.799, 0.982, progress);
    const bearing =
      a +
      PI * turn * direction +
      0.349 * up +
      0.281 * sin(t * 0.921) * (1 - moving) -
      0.161 * smooth(0.21, 0.65, progress);
    root.rotation.set(-0.61 * scramble + 0.17 * lift * cos(pace * PI), bearing, -0.071 * sin(pace * PI), "YXZ");
    const focus = smooth(7.829, 3.611, up > 0.75 ? trunk : d) * (1 - moving);
    const yaw = wrap(atan2(p.x - px, p.z - pz) - bearing);
    alert = approach(alert, focus, 9, dt);
    look = approach(look, clamp(yaw, -1.137, 1.137) * focus, 8.5, dt);
    pose(t, look + 0.274 * sin(t * 2.213) * (1 - alert), alert, moving, pace + up * 3);
    view.contacts.stamp(px, pz, bearing, 0.767, 1.063, 0.637 * (1 - up) * (0.961 - 0.533 * lift), 0.024);
  };
}
