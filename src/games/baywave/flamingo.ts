import * as T from "three";
import { Fx, Kit, tone, type V } from "./kit";
import { TAU } from "./map";
import { bluePool } from "./pearl-rise";
import { ballPaint, ballPositions } from "./pool";
import { head } from "./rider";
import type { Scenery } from "./scenery";
import type { Simulation } from "./simulation";

const { sin, cos, PI } = Math;
const pink = 0xff4274,
  blush = 0xff85a2,
  hot = 0xe92064,
  sun = 0xff8b16,
  white = 0xfff4d9,
  ink = 0x1a2846;
const mint = 0x00919c,
  blue = 0x04365d,
  skin = 0xffb678,
  mat = Fx.inflatable;
function inflatable(k: Kit) {
  const ring = (u: number, v: number): V => {
    const a = u * TAU,
      b = v * TAU;
    const r = 0.649 + 0.257 * cos(b);
    return [r * sin(a), 0.197 + 0.253 * sin(b), 1.09 * r * cos(a)];
  };
  for (let i = 0; i < 6; i++) {
    const f = i / 6;
    k.sheet(
      60,
      5,
      (u, v) => ring(u, f + v / 6),
      () => [pink, pink, blush, pink, hot, hot][i],
      mat,
      1,
    );
  }
  k.oval(0, 0.123, 0, 0.979, 0.176, 1.003, hot, mat, 22, 7);
  for (const d of [-1, 1]) {
    for (let j = 0; j < 3; j++) {
      k.oval(
        d * (0.819 - 0.032 * j),
        0.279 + 0.069 * j,
        0.261 + 0.032 * j,
        0.296,
        0.24,
        0.876 - 0.122 * j,
        j % 2 ? pink : blush,
        mat,
        14,
        7,
        -0.32 - 0.119 * j,
        d * 0.144,
      );
    }
    k.oval(0.112 * d, 0.479, 0.834, 0.208, 0.293, 0.53, hot, mat, 12, 7, -0.63, d * 0.113);
  }
  k.oval(0, 0.529, 0.922, 0.244, 0.294, 0.582, pink, mat, 13, 7, -0.893);
  const neck = (u: number, v: number): V => {
    const a = v * TAU;
    const r = 0.121 + 0.142 * (1 - u) ** 5 + 0.036 * u * u;
    return [
      0.393 - 0.062 * sin(PI * u) + r * cos(a),
      0.27 + 0.936 * u,
      -0.602 - 0.126 * sin(u * 5.711) - 0.067 * u + r * sin(a),
    ];
  };
  k.sheet(23, 17, neck, () => pink, mat);
  k.oval(0.394, 1.201, -0.681, 0.447, 0.389, 0.561, pink, mat, 20, 11);
  k.oval(0.398, 1.143, -0.894, 0.339, 0.259, 0.347, white, mat, 17, 10, 0.176);
  k.oval(0.404, 1.072, -1.02, 0.294, 0.237, 0.264, ink, mat, 17, 10, -0.516);
  k.oval(0.406, 0.976, -1.061, 0.246, 0.263, 0.192, ink, mat, 16, 9, 0.181);
  for (const d of [-1, 1]) {
    k.oval(0.394 + 0.181 * d, 1.231, -0.779, 0.056, 0.102, 0.094, ink, mat, 12, 7, 0, d * 0.33);
    k.oval(0.394 + 0.213 * d, 1.258, -0.785, 0.019, 0.031, 0.032, white, Fx.paint, 9, 5);
    k.oval(0.392 + 0.186 * d, 1.161, -0.76, 0.056, 0.026, 0.101, hot, mat, 10, 5);
  }
}
function passenger(k: Kit) {
  k.oval(0, 0.366, 0.174, 0.416, 0.253, 0.346, blue, Fx.paint, 14, 9);
  k.oval(0, 0.609, 0.243, 0.459, 0.538, 0.337, mint, Fx.paint, 19, 12, 0.331, 0, 0, 0.689);
  k.oval(0, 0.499, 0.209, 0.466, 0.086, 0.347, white, Fx.paint, 18, 10, 0.331, 0, 0, 0.691);
  k.oval(0, 0.723, 0.285, 0.451, 0.118, 0.343, sun, Fx.paint, 18, 10, 0.331, 0, 0, 0.644);
  k.oval(0, 0.762, 0.301, 0.453, 0.086, 0.344, white, Fx.paint, 18, 9, 0.33, 0, 0, 0.656);
  k.oval(0, 0.847, 0.343, 0.287, 0.111, 0.279, blue, Fx.paint, 12, 7, 0.312);
  k.local(0, 1.024, 0.318, 0, () => head(k, false));
  for (const d of [-1, 1]) {
    const shoulder: V = [d * 0.194, 0.775, 0.287],
      elbow: V = [d * 0.418, 0.558, 0.233],
      hand: V = [d * 0.569, 0.483, -0.043];
    k.oval(...shoulder, 0.188, 0.173, 0.182, mint, Fx.paint, 9, 6);
    k.rod(shoulder, elbow, 0.094, mint, Fx.paint, 9, 0.073);
    k.oval(...elbow, 0.147, 0.15, 0.143, mint, Fx.paint, 8, 5);
    k.rod(elbow, hand, 0.071, mint, Fx.paint, 10, 0.059);
    k.oval(...hand, 0.137, 0.112, 0.199, skin, Fx.paint, 10, 7, 0.101, d * 0.283);
    k.oval(d * 0.109, 0.377, 0.117, 0.241, 0.241, 0.274, blue, Fx.paint, 10, 7);
    k.rod([d * 0.119, 0.367, 0.147], [d * 0.146, 0.509, -0.242], 0.121, blue, Fx.paint, 11, 0.103);
    k.rod([d * 0.142, 0.49, -0.193], [d * 0.148, 0.496, -0.242], 0.111, 0xf77c21, Fx.paint, 10, 0.109);
    k.oval(d * 0.149, 0.519, -0.272, 0.189, 0.196, 0.214, skin, Fx.paint, 10, 7);
  }
}
function poolRing(s: Scenery, k: Kit) {
  const root = new T.Group();
  inflatable(k);
  s.view.mesh(k, root);
  passenger(k);
  const actor = s.view.mesh(k, root);
  const legs = [-1, 1].map((d) => {
    k.rod([0, 0, 0], [d * 0.017, -0.007, -0.467], 0.089, skin, Fx.paint, 12, 0.053);
    k.oval(d * 0.022, 0.044, -0.477, 0.132, 0.249, 0.137, skin, Fx.paint, 12, 7, -0.347, -0.139 * d, -0.226 * d);
    k.oval(d * 0.031, 0.127, -0.517, 0.138, 0.095, 0.111, skin, Fx.paint, 10, 6, -0.314, -0.134 * d, -0.239 * d);
    const leg = s.view.mesh(k, root);
    leg.position.set(0.147 * d, 0.52, -0.271);
    return leg;
  });
  const splash = new T.Group();
  for (let i = 0; i < 36; i++) {
    const a = (TAU * i) / 36;
    const r = 0.941 + 0.028 * cos(a * 5),
      size = 0.046 + 0.031 * sin(11 * a);
    k.oval(
      r * cos(a),
      0.06 + 0.583 * (0.49 + 0.437 * sin(a * 8)),
      r * sin(a),
      size,
      size * 1.64,
      size,
      0xacfaff,
      mat,
      5,
      4,
    );
  }
  s.view.mesh(k, splash);
  s.view.scene.add(root, splash);
  const { x, z, y } = bluePool;
  return (sim: Simulation, hide: boolean, far: boolean) => {
    const q = sim.pool;
    const active = sim.floating;
    root.visible = !far && (!active || !hide);
    if (far) {
      splash.visible = false;
      return;
    }
    actor.visible = active;
    legs.forEach((leg, i) => {
      leg.visible = active;
      leg.rotation.x = 0.151 + 0.137 * sin(q.kick + i * PI);
    });
    if (active) {
      root.position.set(q.x, q.y, q.z);
      root.rotation.set(0.036 * sin(q.t * 2.53), -q.yaw, -q.lean * 0.119 + 0.044 * sin(q.t * 2.067), "YXZ");
      const elapsed = q.t - q.pulse;
      s.view.light.wake.value.set(q.px, q.pz, elapsed, -3);
      splash.visible = !hide && elapsed < 0.583;
      if (splash.visible) {
        const t = elapsed / 0.583;
        splash.position.set(q.px, bluePool.y - 0.02, q.pz);
        const extent = 1.01 + 1.702 * t;
        splash.scale.set(extent, 0.024 + sin(t * PI) * 1.862, extent);
      }
    } else {
      splash.visible = false;
      root.position.set(x, y, z - 8.263);
      root.rotation.set(0, 2.46, 0);
    }
    if (root.visible) s.view.contacts.stamp(root.position.x, root.position.z, 0, 2.417, 2.417, 0.427, y + 0.017);
  };
}
function beachBall(k: Kit, c: number) {
  for (let j = 0; j < 10; j++) {
    const shade = j % 2 ? white : c;
    k.sheet(
      6,
      17,
      (u, v) => {
        const lon = ((j + u) * TAU) / 10,
          lat = v * PI;
        const r = 0.39 + 0.012 * sin(u * PI);
        return [sin(lon) * sin(lat) * r, cos(lat) * r, cos(lon) * sin(lat) * r];
      },
      (u) => tone(shade, 0.911 + 0.099 * sin(u * PI)),
      mat,
    );
  }
  for (const d of [-1, 1]) k.oval(0, 0.383 * d, 0, 0.231, 0.061, 0.231, c, mat, 14, 7);
}
export function poolside(s: Scenery) {
  const root = new T.Group();
  const k = new Kit();
  const balls = ballPaint.map((c) => {
    beachBall(k, c);
    return s.view.mesh(k, root);
  });
  s.view.scene.add(root);
  const flamingo = poolRing(s, k);
  const { x, z, y } = bluePool;
  return (sim: Simulation, t: number, photo: boolean, show: boolean) => {
    const far = Math.abs(sim.p.x - x) > 133 || Math.abs(sim.p.z - z) > 133;
    root.visible = !far;
    const active = sim.floating;
    flamingo(sim, !show || (!photo && sim.seat === 1), far);
    if (far) return;
    for (let i = 0; i < balls.length; i++) {
      const ball = sim.pool.balls[i];
      const [a, b] = ballPositions[i];
      const hop = active ? ball.hop : 0;
      const rise = sin(hop * PI);
      const mesh = balls[i];
      mesh.position.set(
        active ? ball.x : x + a,
        y + 0.26 + 0.06 * sin(t * 2.434 + i) + rise * 0.931,
        active ? ball.z : z + b,
      );
      mesh.rotation.set(t * 0.219 + i * 0.816, active ? ball.rot : cos(t * 0.247 + i), i + t * 0.031);
      s.view.contacts.stamp(mesh.position.x, mesh.position.z, 0, 1.277, 1.277, 0.471 - 0.213 * rise, y + 0.019);
    }
  };
}
