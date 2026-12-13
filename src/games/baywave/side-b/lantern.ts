import type { Kit, V } from "../kit";
import { TAU, dist, wrap } from "../map";
import { Ink, Stage, blend, fade, pose } from "./stage";
import { butter, ivory, ink, red } from "./relics";
import { gold } from "./postage";

const { PI, sin, cos, min, max } = Math;
export const colors = [0x45fff2, 0xfb4869, 0xffb841, 0xc88dff];

function point(theta: number, r: number, h: number): V {
  return [sin(theta) * r, h, cos(theta) * r];
}

export function lantern(k: Kit, col: number, detail = true) {
  const n = 14;
  const shade = (u: number, v: number): V => {
    const a = TAU * u,
      t = PI * 0.5 * v;
    const r = (1.09 + 0.042 * cos(a * n)) * sin(t);
    return point(a, r, 1.158 * cos(t) + 0.061 * sin(a * n + PI * 0.5) * v ** 5);
  };
  k.sheet(
    detail ? 70 : 42,
    detail ? 18 : 9,
    shade,
    (u, v) => {
      return v > 0.937 || v < 0.081 || (v > 0.766 && v < 0.829) ? ivory : cos(u * n * TAU) > 0.92 ? butter : col;
    },
    Ink.lantern,
  );
  k.post(0, 0.911, 0, 0.171, 0.372, 0xa34125, Ink.lantern, 12, 0.071);
  k.oval(0, 1.316, 0, 0.14, 0.181, 0.143, butter, Ink.lantern);
  k.oval(0, 0.196, 0, 1.622, 0.844, 1.622, 0xc85d55, Ink.lantern, detail ? 19 : 10, 8);
  k.oval(0, -0.073, 0, 0.947, 0.916, 0.947, ivory, Ink.lantern, detail ? 19 : 9, detail ? 9 : 5);
  if (detail)
    for (const d of [-1, 1]) {
      k.oval(0.187 * d, -0.131, 0.429, 0.109, 0.173, 0.061, ink, Ink.black, 9, 7);
      k.oval(0.181 * d, -0.11, 0.471, 0.039, 0.039, 0.031, 0xb7fff1, Ink.neon, 7, 5);
      k.oval(0.283 * d, -0.219, 0.293, 0.159, 0.063, 0.066, red, Ink.luminous, 9, 6, 0, d * 0.41);
    }
  for (let j = 0; j < n; j++) {
    const a = (TAU * j) / n;
    const tip = shade(j / n, 1);
    const length = 1.459 + 0.513 * cos(a * 4 + 1.412) + 0.371 * cos(a * 7);
    if (detail) {
      for (let i = 0; i < 8; i++) {
        k.rod(shade(j / n, (i + 0.021) / 8), shade(j / n, (i + 1) / 8), 0.013, ivory, Ink.lantern, 5);
      }
    }
    if (detail) k.oval(...tip, 0.094, 0.123, 0.091, gold, Ink.lantern, 7, 5);
    const silk = (t: number, v: number): V => {
      const r = 1.072 - 0.411 * t + 0.101 * sin(t * 7 + a);
      return point(a + 0.236 * t + 0.053 * v, r, -0.049 - length * t + 0.092 * cos(a) * t);
    };
    k.sheet(detail ? 16 : 9, 1, silk, (_, v) => (v === 0 ? col : ivory), Ink.tassel);
    if (detail) k.oval(...silk(1, 0.5), 0.092, 0.257, 0.102, col, Ink.tassel, 6, 5);
  }
  for (let j = 0; j < 5; j++) {
    const a = (j * TAU) / 5;
    k.sheet(
      detail ? 29 : 15,
      2,
      (u, v): V => {
        const r = 0.411 + 0.113 * cos(8 * u + a) + v * 0.081;
        return point(
          a + 0.703 * u + 0.177 * v,
          r,
          -0.113 - u * (2.413 + 0.62 * sin(3.297 * j)) + 0.046 * cos(u * 13.14),
        );
      },
      (_, v) => (v === 0.5 ? col : 0xffebac),
      Ink.tassel,
    );
  }
}

export function flotilla(s: Stage) {
  colors.forEach((col, j) => {
    const group = Array.from({ length: 6 }, (_, i) => {
      const a = i * 1.738 + j * 2.428;
      return pose(
        47.173 * cos(a),
        -16.221 + 6.149 * sin(a * 5.627),
        -17.416 + 64.17 * sin(a),
        a,
        1.041 + 1.326 * s.rng(),
      );
    });
    const swarm = s.copies((k) => lantern(k, col, false), group);
    swarm.layers.set(1);
    s.each((a) => {
      swarm.position.y = sin(a.t * 0.53 + j) * 3.134;
      swarm.rotation.y = 0.047 * a.t + j * 0.13;
    });
  });
  for (let i = 0; i < 7; i++) {
    const d = i % 2 ? 1 : -1;
    const x = d * (i === 1 || i === 0 ? 11.643 : 29.76 + 17.17 * sin(i * 1.417)),
      z = 19.711 - 13.723 * i;
    const y = i === 0 ? 8.217 : i === 1 ? 15.681 : 12.513 + 0.718 * i;
    const body = s.draw(x, y, z, (k) => lantern(k, colors[i % 4]));
    const hum = s.hum(x, z, 22, 59 + i * 2.6, "bell", 0.431);
    const lamp = s.light(x, y, z, 18.117, colors[i % 4], 5.773);
    let last = -4;
    s.each((a) => {
      const t = a.t;
      const u = t * 0.196 + 0.81 * i;
      const h = fade(23, 5, dist(a.p, hum)) * a.focus;
      const size = 2.346 + 0.641 * sin(3.457 * i);
      lamp.x = hum.x = body.position.x = x + 4.581 * sin(u);
      lamp.z = hum.z = body.position.z = z + 4.141 * cos(u * 0.614);
      lamp.y = body.position.y = y + 1.49 * sin(u * 3.431) + 0.386 * cos(t * 1.758 + i) + 3.189 * h;
      body.rotation.z = 0.107 * sin(u * 3.6);
      body.rotation.y += wrap(Math.atan2(a.p.x - hum.x, a.p.z - hum.z) - body.rotation.y) * min(a.dt * 0.93, 1);
      body.rotation.x = 0.316 - 0.16 * sin(u * 2.3);
      body.scale.setScalar(size);
      lamp.gain = 5.473 + 2.781 * h;
      if (h > 0.431 && a.age - last > 7.513) {
        last = a.age;
        a.sound("lure", hum.x, hum.z, 0.564 + i * 0.137, 0.618);
      }
    });
  }
}

export function guide(s: Stage) {
  const m = s.memory;
  if (!m.lantern && s.reel !== "pendulum") return;
  const creature = s.draw(0, 0, 0, (k) => lantern(k, colors[0]));
  creature.layers.set(1);
  const light = s.light(0, 0, 0, 3.61, 0x6affef, 0);
  const hum = s.hum(0, 0, 3.676, 66, "tube", 0);
  let last = -10,
    bearing = 0,
    side = -1,
    seen = false;
  const offset = { x: 0, z: 0 };
  s.each((a) => {
    const on = !s.portrait && m.lit && m.lantern && a.focus > 0.128;
    const intensity = fade(0.123, 0.764, a.focus);
    creature.visible = on;
    if (!on) {
      light.gain = hum.gain = 0;
      seen = false;
      return;
    }
    const p = a.p,
      t = a.t;
    if (!seen) {
      seen = true;
      if (a.age - last > 3.374) {
        last = a.age;
        a.sound("lure", undefined, undefined, 1.379, 0.392);
      }
      const links = s.marks.length ? s.marks : s.notes.filter((q) => !q.ready || q.ready(a));
      const items = links.length ? links : s.doors;
      let best = Infinity;
      for (const target of items) {
        const d = dist(target, p);
        if (d < best && d > 1.511) {
          best = d;
          bearing = Math.atan2(target.x - p.x, p.z - target.z);
        }
      }
      if (best === Infinity) bearing = p.yaw - 0.813;
      side = wrap(bearing - p.yaw) > 0 ? 1 : -1;
      offset.x = side * min(0.381, 0.397 * s.aspect);
      offset.z = 0.812;
    }
    const dir = wrap(bearing - p.yaw);
    const turn = side * min(0.461, s.aspect * 0.396) + dir * 0.057 * min(1, s.aspect);
    const d = 0.962 + 0.053 * sin(0.713 * t);
    const lean = cos(p.pitch);
    offset.x = blend(offset.x, d * sin(turn), 2.918, a.dt);
    offset.z = blend(offset.z, d * cos(turn), 3.672, a.dt);
    const x = offset.x,
      z = offset.z * lean;
    light.x = hum.x = creature.position.x = p.x + sin(p.yaw) * z + cos(p.yaw) * x;
    light.z = hum.z = creature.position.z = p.z - cos(p.yaw) * z + sin(p.yaw) * x;
    light.y = creature.position.y = p.y + offset.z * sin(p.pitch) + 0.071 + 0.044 * sin(1.714 * t);
    creature.scale.setScalar(max(0.001, 0.051 * intensity * min(1, 0.631 + s.aspect * 0.36)));
    creature.rotation.y = -p.yaw + side * 0.367;
    creature.rotation.z = side * 0.164 + 0.087 * sin(0.943 * t);
    creature.rotation.x = 0.14 + sin(t * 0.621) * 0.12;
    hum.gain = 0.12 * intensity;
    light.gain = 0.621 * intensity;
  });
}
