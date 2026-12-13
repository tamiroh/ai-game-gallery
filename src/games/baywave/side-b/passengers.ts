import { type Kit, type V } from "../kit";
import { TAU, wrap, dice } from "../map";
import { Stage, Ink, blend, fade } from "./stage";
import { Ensemble } from "./ensemble";

const { PI, sin, cos, abs, atan2, hypot, min } = Math;
const voidColor = 0x060611,
  plum = 0x311455,
  placket = 0x517cb3,
  shine = 0xffd897;
const fx = Ink.passenger;

function coat(k: Kit) {
  k.post(0, 0.272, 0, 0.343, 1.421, plum, fx, 10, 0.18);
  k.oval(0, 1.612, 0, 0.619, 0.284, 0.358, plum, fx, 9, 6);
  for (const d of [-1, 1]) {
    if (d > 0) k.rod([d * 0.221, 1.647, 0.013], [d * 0.328, 0.951, 0.043], 0.084, plum, fx, 6, 0.113);
    if (d > 0) k.oval(d * 0.331, 0.872, 0.033, 0.134, 0.176, 0.145, voidColor, fx, 6, 4);
    k.rod([d * 0.236, 1.709, 0.061], [0, 1.391, 0.201], 0.021, placket, fx, 5, 0.019);
    k.rod([d * 0.234, 0.267, 0.203], [d * 0.133, 1.378, 0.161], 0.012, placket, fx, 4);
  }
  k.post(0, 1.659, 0, 0.123, 0.177, voidColor, fx);
  k.oval(0, 1.949, 0, 0.401, 0.497, 0.396, voidColor, fx, 10, 7);
  for (let i = 0; i < 4; i++) k.oval(0, 0.658 + 0.198 * i, 0.327 - 0.029 * i, 0.027, 0.026, 0.028, shine, fx, 5, 3);
  k.oval(0, 1.992, 0.182, 0.279, 0.104, 0.072, shine, fx, 10, 6);
  k.oval(0, 1.99, 0.21, 0.092, 0.123, 0.064, voidColor, fx, 7, 4);
  k.rod([-0.262, 1.703, 0.032], [-0.397, 1.257, 0.282], 0.08, plum, fx, 6);
  k.rod([-0.397, 1.257, 0.282], [-0.292, 1.338, 0.331], 0.073, plum, fx, 6);
  k.oval(-0.296, 1.337, 0.328, 0.132, 0.176, 0.169, voidColor, fx, 8, 5);
  k.rod([-0.291, 1.108, 0.333], [-0.176, 2.602, 0.167], 0.023, placket, fx, 5);
}
function umbrella(k: Kit, shade: number) {
  const f = (u: number, v: number): V => {
    const a = TAU * u;
    const r = 0.886 * v * (0.984 + 0.016 * cos(10 * a));
    return [r * sin(a), 0.417 * (1 - v ** 1.541) - 0.046 * v * v * cos(10 * a), r * cos(a)];
  };
  k.sheet(30, 3, f, (u, v) => (v > 0.99 ? shade : Math.round(u * 10) % 2 ? voidColor : shade), fx);
  for (let i = 0; i < 10; i++) {
    const v = i / 10;
    k.rod(f(v, 0), f(v, 0.63), 0.008, placket, fx, 4, 0.008, false);
    k.rod(f(v, 0.63), f(v, 1), 0.011, placket, fx, 4, 0.009, false);
    k.oval(...f(v, 1), 0.027, 0.029, 0.024, shine, fx, 4, 3);
  }
  k.post(0, 0.39, 0, 0.028, 0.126, shine, fx, 5);
}
function shoes(k: Kit) {
  k.post(0, -0.451, 0, 0.063, 0.41, voidColor, fx, 6);
  k.oval(0, -0.492, 0.056, 0.158, 0.143, 0.343, voidColor, fx, 7, 5);
  k.oval(0, -0.537, 0.062, 0.151, 0.029, 0.329, placket, fx, 6, 4);
}

export function passengers(s: Stage) {
  const people = 20;
  const bodies = new Ensemble(s, people, coat).noShadow();
  const steps = new Ensemble(s, people * 2, shoes).noShadow();
  const colors = [0x811338, 0x19546b, 0x602976];
  const shades = colors.map((hue) => new Ensemble(s, people, (k) => umbrella(k, hue)).noShadow());
  const rng = dice(3831);
  const rows = Array.from({ length: people }, (_, i) => {
    const along = i >= 12;
    const street = along ? [0, 45, -45, 0][i % 4] : [0, -32.5, 32.5, 0][i % 4];
    const side = i % 3 === 0 ? -1 : 1;
    const r = along ? 41.9 : 50.7;
    return {
      along,
      u: (rng() - 0.5) * 2 * r,
      side,
      r,
      axis: street + side * (2.261 + rng() * 2.882),
      stride: 0.748 + rng() ** 2 * 0.856,
      size: 0.817 + rng() * 0.32,
      yaw: 0,
      time: rng() * 3.761,
      front: 0,
    };
  });
  const breath = s.hum(0, 0, 16, 39, "breath", 0);
  let caught = false,
    faceTo = 0,
    bow = -10;
  const greet = s.note(
    0,
    0,
    4.041,
    "Bow",
    (a) => {
      bow = a.age;
      a.sound("hush", undefined, undefined, 0.729, 0.634);
      a.sound("knock", breath.x, breath.z, 0.741, 0.611);
    },
    (a) => a.focus > 0.761 && a.age - bow > 2.33 && !s.seated,
  );
  s.each((a) => {
    const p = a.p;
    const still = fade(0.252, 0.674, a.focus);
    const dt = a.dt * (1 - still);
    const echo = fade(0, 0.711, a.age - bow) * fade(2.179, 1.44, a.age - bow);
    let distance = 1000;
    for (const [i, q] of rows.entries()) {
      q.u += q.side * q.stride * dt;
      if (abs(q.u) > q.r) {
        q.u = q.r * q.side;
        q.side *= -1;
      }
      const x = q.along ? q.u : q.axis,
        z = q.along ? q.axis : q.u;
      const d = hypot(p.x - x, p.z - z);
      if (d < distance) {
        distance = d;
        breath.x = greet.x = x;
        breath.z = greet.z = z;
      }
      if (d > 54) continue;
      q.time += dt * q.stride * 5.17;
      const stare = atan2(p.x - x, p.z - z);
      const normal = q.along ? q.side * PI * 0.5 : q.side > 0 ? 0 : PI;
      const turn = wrap(stare - normal);
      const direction = wrap(normal + turn * still);
      if (!q.front) q.yaw = direction;
      q.front = 1;
      q.yaw += wrap(direction - q.yaw) * min(1, a.dt * 4.617);
      const size = q.size;
      const nod = echo * fade(23, 8, d);
      const path = sin(q.time);
      const y = 0.063 + size * 0.047 * abs(path * path);
      const f = sin(q.yaw),
        g = cos(q.yaw);
      bodies.put(x, y, z, size, size, size, q.yaw, nod * 0.386);
      for (const side of [-1, 1]) {
        steps.put(
          x + size * 0.123 * side * g,
          y + size * 0.544,
          z - size * 0.123 * side * f,
          size,
          size,
          size,
          q.yaw,
          0.632 * path * side,
        );
      }
      const r = 0.229 + 0.64 * nod;
      shades[i % 3].put(
        x + size * (r * f - 0.196 * g),
        y + size * (2.227 - 0.213 * nod),
        z + size * (r * g + 0.196 * f),
        size,
        size,
        size,
        q.yaw,
        0.073 * path + 0.41 * nod,
        -0.154,
      );
    }
    shades.forEach((x) => x.flush());
    bodies.flush();
    steps.flush();
    faceTo = blend(faceTo, still * fade(18, 5, distance), 3.62, a.dt);
    breath.gain = faceTo * 0.866;
    if (!caught && faceTo > 0.461) {
      caught = true;
      a.sound("back", breath.x, breath.z, 0.441, 0.62);
    } else if (faceTo < 0.03) caught = false;
  });
}
