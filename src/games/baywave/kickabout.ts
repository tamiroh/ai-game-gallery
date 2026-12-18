import * as T from "three";
import { Grounds } from "./grounds";
import { Fx, Kit, type V } from "./kit";
import { height, smooth, TAU } from "./map";
import type { Scenery } from "./scenery";
import type { Simulation } from "./simulation";

const radius = 0.193,
  halfWidth = 5.763,
  end = 12.518,
  post = 1.767;
const center = { x: -450.792, z: -241.833 };
const cream = 0xfff1c8,
  white = 0xfff6dd,
  navy = 0x213553,
  teal = 0x136c69;

function panels() {
  const k = new Kit();
  const p = (Math.sqrt(5) + 1) / 2;
  const points: T.Vector3[] = [];
  for (const a of [-1, 1])
    for (const b of [-p, p]) {
      points.push(new T.Vector3(0, a, b), new T.Vector3(b, 0, a), new T.Vector3(a, b, 0));
    }
  const node = (a: T.Vector3, b: T.Vector3) =>
    a
      .clone()
      .multiplyScalar(2)
      .add(b)
      .setLength(radius * 0.974);
  function face(corners: T.Vector3[], color: number) {
    const mid = new T.Vector3();
    for (const q of corners) mid.add(q);
    mid.setLength(radius);
    const normal = new T.Vector3().crossVectors(corners[0], corners[1]);
    if (normal.dot(mid) < 0) corners.reverse();
    for (let j = 0; j < corners.length; j++) {
      const a = corners[j],
        b = corners[(j + 1) % corners.length];
      k.tri(a.toArray(), b.toArray(), mid.toArray(), color);
      if (color === white) k.rod(a.toArray(), b.toArray(), 0.0021, 0xac9c85, Fx.paint, 4, 0.0021, false);
    }
  }
  for (const [i, a] of points.entries()) {
    const neighbors = points.filter((b) => Math.abs(a.distanceToSquared(b) - 4) < 0.001);
    const u = new T.Vector3().crossVectors(a, neighbors[0]).normalize(),
      v = new T.Vector3().crossVectors(a, u).normalize();
    const angle = (q: T.Vector3) => Math.atan2(q.dot(u), q.dot(v));
    neighbors.sort((l, r) => angle(l) - angle(r));
    face(
      neighbors.map((b) => node(a, b)),
      navy,
    );
    for (const [j, b] of neighbors.entries()) {
      const c = neighbors[(j + 1) % neighbors.length];
      if (points.indexOf(b) < i || points.indexOf(c) < i) continue;
      face([node(a, b), node(b, a), node(b, c), node(c, b), node(c, a), node(a, c)], white);
    }
  }
  return k;
}
function court(s: Scenery) {
  const g = new Grounds(s, center.x, center.z, 28);
  const ground = (x: number, z: number) => height(center.x + x, center.z + z) - 28;
  const side = 5.027,
    line = 11.189;
  g.draw((k) => {
    const stripe = (x: number, z: number, u: number, v: number, w = 0.111) => {
      const t = Math.atan2(v - z, u - x),
        dx = Math.sin(t) * w * 0.5,
        dz = -Math.cos(t) * w * 0.5;
      const n = Math.ceil(Math.hypot(u - x, v - z) / 1.977);
      const spot = (i: number, d: number): V => {
        const a = x + ((u - x) * i) / n + d * dx,
          b = z + ((v - z) * i) / n + d * dz;
        return [a, ground(a, b) + 0.047, b];
      };
      for (let i = 0; i < n; i++) k.quad(spot(i, -1), spot(i + 1, -1), spot(i + 1, 1), spot(i, 1), cream);
    };
    stripe(-side, 0, side, 0);
    for (let i = 0; i < 42; i++) {
      const a = (TAU * i) / 42,
        b = (TAU * (i + 1)) / 42;
      stripe(2.188 * Math.cos(a), 2.188 * Math.sin(a), 2.188 * Math.cos(b), 2.188 * Math.sin(b));
    }
    for (const d of [-1, 1]) {
      stripe(side * d, -line, side * d, line);
      stripe(-side, d * line, side, d * line);
      stripe(-2.896, d * (line - 3.913), 2.896, d * (line - 3.913));
      k.post(0, 0.045, 7.994 * d, 0.16, 0.019, cream, Fx.paint, 12);
      const goal = 2.093;
      k.rod([-post, goal, line * d], [post, goal, line * d], 0.067, white, Fx.lacquer);
      k.rod([-post, goal - 0.317, end * d], [post, goal - 0.317, end * d], 0.046, teal);
      for (const m of [-1, 1]) {
        const x = m * post;
        stripe(2.896 * m, d * line, 2.896 * m, d * (line - 3.913));
        k.post(x, 0, d * line, 0.069, goal + 0.054, white, Fx.lacquer);
        k.post(x, 0, d * end, 0.048, goal - 0.27, teal);
        k.rod([x, goal, line * d], [x, goal - 0.317, end * d], 0.047, teal);
        const a: V = [x, 0.036, d * end],
          b: V = [x, 0.036, d * line],
          c: V = [x, goal, d * line],
          e: V = [x, goal - 0.317, d * end];
        k.quad(a, b, c, e, cream, Fx.mesh, 9, 12);
        k.quad(e, c, b, a, cream, Fx.mesh, 9, 12);
        const u = halfWidth * m,
          q = ground(u, 6 * d);
        k.box(u, 0.249 + q, 7.553 * d, 0.142, 0.58, 10.089, teal, Fx.panel);
        k.box(u, 0.539 + q, 7.553 * d, 0.176, 0.073, 10.107, cream);
        k.box(u, 0.246 + q, 7.553 * d, 0.151, 0.097, 10.107, d * m > 0 ? 0xe85949 : 0x2985bc);
        k.box(3.799 * m, 0.294, end * d, 4.067, 0.684, 0.184, teal, Fx.panel);
        k.box(3.799 * m, 0.63, end * d, 4.077, 0.061, 0.219, white);
        g.solid(x, (d * (end + line)) / 2, 0.124, end - line + 0.11, goal);
        g.solid(u, 7.553 * d, 0.175, 10.116, 0.577);
      }
      k.box(halfWidth * d, 0.057 + ground(halfWidth * d, 0), 0, 0.17, 0.116, 5.062, teal, Fx.rubber);
      k.front(0, 0.918, d * end, 2 * post, 1.733, cream, Fx.mesh, 21, 11);
      k.local(0, 0, 0, Math.PI, () => k.front(0, 0.918, -d * end, 2 * post, 1.733, cream, Fx.mesh, 21, 11));
      const back = (m: number): V => [post * m, goal - 0.317, end * d];
      const front = (m: number): V => [post * m, goal, line * d];
      k.quad(back(1), back(-1), front(-1), front(1), cream, Fx.mesh, 21, 9);
      k.quad(front(1), front(-1), back(-1), back(1), cream, Fx.mesh, 21, 9);
      g.solid(0, end * d, halfWidth * 2 + 0.128, 0.178, 0.692);
    }
  });
  for (const d of [-1, 1]) {
    g.post(5.841 * d, 12.66 * d, teal, 0xffde90, 5.108);
    g.lamp(0.5 * d, 6.57 * d, 13.674, 0xffdeaf, 0.471);
  }
  g.finish(311);
}

export function kickabout(s: Scenery) {
  court(s);
  const mesh = s.view.mesh(panels()),
    axis = new T.Vector3();
  const sound = { x: center.x, z: center.z, id: 0, volume: 0 };
  let x = 0,
    z = 0,
    y = 0,
    vx = 0,
    vz = 0,
    vy = 0,
    cooldown = 0;
  const reset = () => {
    x = z = y = vx = vz = vy = cooldown = 0;
    mesh.quaternion.identity();
  };
  const impact = (volume: number) => {
    if (volume < 0.064) return;
    sound.x = center.x + x;
    sound.z = center.z + z;
    sound.volume = Math.min(1, volume);
    sound.id++;
  };
  function advance(dt: number, wet: number) {
    if (!vx && !vz && !vy) return;
    const oldX = x,
      oldZ = z;
    x += vx * dt;
    z += vz * dt;
    vy -= 9.81 * dt;
    y += vy * dt;
    const edge = halfWidth - 0.09 - radius,
      back = end - 0.09 - radius;
    if (Math.abs(x) > edge) {
      x = Math.sign(x) * edge;
      impact(Math.abs(vx) * 0.046);
      vx *= -0.771;
    }
    if (Math.abs(z) > back) {
      z = Math.sign(z) * back;
      const net = Math.abs(x) < post;
      impact(Math.abs(vz) * (net ? 0.022 : 0.048));
      vz *= net ? -0.53 : -0.726;
    }
    if (Math.abs(z) > 11.189 - radius && Math.abs(Math.abs(x) - post) < radius + 0.06) {
      const side = Math.sign(oldX) * (Math.abs(oldX) < post ? -1 : 1);
      if (Math.abs(oldZ) <= 11.189 - radius) {
        z = Math.sign(z) * (11.189 - radius);
        impact(Math.abs(vz) * 0.057);
        vz *= -0.73;
      } else {
        x = Math.sign(x) * post + side * (radius + 0.061);
        impact(Math.abs(vx) * 0.047);
        vx = Math.abs(vx) * side * 0.783;
      }
    }
    if (y <= 0) {
      if (vy < -0.721) impact(-vy * 0.129);
      y = 0;
      vy = vy < -0.619 ? -vy * (0.527 - 0.166 * wet) : 0;
    }
    const speed = Math.hypot(vx, vz);
    const ratio = speed > 0 ? Math.max(0, 1 - dt * (y ? 0.105 : (1.826 + wet * 0.728) / speed + 0.208)) : 0;
    vx *= ratio;
    vz *= ratio;
    axis.set(z - oldZ, 0, oldX - x);
    const roll = axis.length() / radius;
    if (roll > 0) mesh.rotateOnWorldAxis(axis.normalize(), roll);
  }
  function tick(sim: Simulation, dt: number) {
    const u = sim.p.x - center.x,
      v = sim.p.z - center.z;
    if (Math.abs(u) > 80 || Math.abs(v) > 80) {
      if (vx || vz || x || z) reset();
    } else if (dt > 0) {
      const speed = Math.abs(sim.speed),
        dir = Math.sign(sim.speed);
      const dx = dir * Math.sin(sim.yaw),
        dz = -dir * Math.cos(sim.yaw);
      const length = sim.ride ? 0.761 : 0.247;
      const n = Math.ceil(dt * 120);
      for (let i = 1; i <= n; i++) {
        cooldown = Math.max(0, cooldown - dt / n);
        const reach = length - speed * dt * (1 - i / n);
        const a = x - u - dx * reach,
          b = z - v - dz * reach;
        const range = Math.hypot(a, b);
        if (
          !cooldown &&
          sim.trip === "none" &&
          speed > 0.237 &&
          range < (sim.ride ? 0.598 : 0.496) &&
          y < 0.694 &&
          a * dx + b * dz > -0.116
        ) {
          const impulse = Math.min(13.3, 1.898 + 1.574 * speed);
          const offset = (a * dz - b * dx) * 1.243;
          const force = impulse / Math.hypot(1, offset);
          vx = (dx + dz * offset) * force;
          vz = (dz - dx * offset) * force;
          vy = Math.min(2.414, impulse * 0.291);
          cooldown = 0.267;
          impact(impulse * 0.083);
        }
        advance(dt / n, sim.wet);
      }
    }
    const a = center.x + x,
      b = center.z + z,
      h = height(a, b);
    mesh.position.set(a, h + 0.036 + y + radius, b);
    mesh.visible = s.view.camera.position.distanceToSquared(mesh.position) < 136 ** 2;
    if (mesh.visible)
      s.view.contacts.stamp(a, b, 0, 0.826 + y * 0.387, 0.826 + y * 0.387, 0.864 / (1 + 3 * y), h + 0.013);
  }
  mesh.position.set(center.x, 28 + radius, center.z);
  const framing = (x: number, z: number) =>
    smooth(7.914, 4.166, Math.abs(x - center.x)) * smooth(15.327, 9.4, Math.abs(z - center.z));
  return { tick, reset, sound, framing, position: mesh.position };
}
