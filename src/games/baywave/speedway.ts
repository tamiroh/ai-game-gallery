import { track, trackPose, lapLength, bends } from "./circuit";
import { Fx, Kit, type V, tone } from "./kit";
import { dice, TAU } from "./map";
import { type Scenery, iron, cream } from "./scenery";
import { type Emblem, badge } from "./signs";

const charcoal = 0x1f2439,
  white = 0xfff5dc,
  scarlet = 0xf13447,
  lemon = 0xffcd29,
  blue = 0x154ca4;
const green = 0x16b89f,
  crimson = 0x981b34;
const barrier = 13.38;
const line = (d: number) => {
  const q = trackPose(d);
  const dx = Math.cos(q.yaw),
    dz = Math.sin(q.yaw);
  return (n: number, y: number): V => [q.x + dx * n, y, q.z + dz * n];
};
function roadbed(s: Scenery) {
  const { step, nodes } = track;
  const lane = 7.362;
  const rubber = (d: number) => {
    const turn = trackPose(d).curve;
    const lead = trackPose(d + 60).curve,
      exit = trackPose(d - 53).curve;
    return Math.tanh(turn * 75 - (lead + exit) * 28) * 4.283;
  };
  const sponsors: Emblem[] = ["volt", "circuit", "fly", "tide", "express", "east", "pearl", "sail"];
  const k = s.kit;
  for (let i = 0; i < nodes.length; i += 2) {
    const d = i * step,
      next = d + step * 2;
    const a = line(d),
      b = line(next);
    const v = rubber(d);
    const curve = nodes[i].curve;
    const bend = Math.abs(curve) > 0.0063;
    k.quad(
      a(-lane, 0.046),
      a(lane, 0.046),
      b(lane, 0.046),
      b(-lane, 0.046),
      0x575866,
      Fx.track,
      lane * 2,
      rubber(next) - v,
      -lane,
      v,
    );
    const paint = (u: number, w: number, h: number, y: number, c: number, fx = Fx.marking) => {
      if (w > u) k.quad(a(u, h), a(w, y), b(w, y), b(u, h), c, fx);
      else k.quad(a(w, y), a(u, h), b(u, h), b(w, y), c, fx);
    };
    const section = Math.floor(i / 28);
    const palette = section % 4 === 1 ? scarlet : section % 4 === 2 ? 0x275fbc : section % 4 === 3 ? green : lemon;
    for (const side of [-1, 1]) {
      const inner = side * curve > 0.00346;
      const curb = inner || bend || Math.abs(curve) > 0.002;
      const color = i % 4 === 0 ? white : scarlet;
      paint(side * 7.063, side * 7.313, 0.057, 0.057, white);
      paint(
        side * lane,
        side * 8.539,
        0.046,
        curb ? 0.127 : 0.046,
        curb ? color : 0x959c9e,
        curb ? Fx.marking : Fx.concrete,
      );
      paint(side * 8.539, side * 8.757, curb ? 0.127 : 0.046, 0.038, curb ? tone(color, 0.591) : 0x696f77);
      paint(side * 8.757, side * 12.096, 0.038, 0.036, inner ? 0x128d83 : bend ? 0x186883 : 0x538c59, Fx.concrete);
      paint(side * 12.096, side * 13.78, 0.036, 0.036, bend ? 0xf5b136 : 0x777785, Fx.concrete);
      if (bend && i % 4 === 0) {
        const u = side * 11.936,
          w = side * 10.786;
        const p = a(u, 0.049),
          q = b(u, 0.049),
          r = b(w, 0.049);
        k.tri(p, side === 1 ? q : r, side === 1 ? r : q, 0x4ab2b0, Fx.marking);
      }
      const t = side * (barrier - 0.396),
        u = side * (barrier + 0.318);
      const f = side === 1 ? b : a,
        g = side === 1 ? a : b;
      const ribbon = (x: number, h: number, z: number, y: number, c: number, fx = Fx.paint) => {
        k.quad(f(x, h), g(x, h), g(z, y), f(z, y), c, fx);
      };
      const checker = i % 8 < 4 ? palette : cream;
      ribbon(t - 0.197 * side, -0.155, t, 0.474, tone(checker, 0.596), Fx.concrete);
      ribbon(t, 0.474, t, 1.271, checker, Fx.concrete);
      ribbon(t, 1.271, u, 1.271, 0xf5dcc7, Fx.concrete);
      ribbon(u, 1.271, u, -0.155, 0x8d919e, Fx.concrete);
      if (side < 0) {
        const l = a(-barrier, 0),
          r = b(-barrier, 0);
        s.city.solid(
          (l[0] + r[0]) * 0.5,
          (l[2] + r[2]) * 0.5,
          Math.abs(l[0] - r[0]) + 0.72,
          Math.abs(l[2] - r[2]) + 0.72,
          1.353,
        );
      }
      if (i % 8 === 0) {
        const q = trackPose(d, t + side * 0.218),
          tall = (!inner && bend) || d < 168 || d > lapLength - 140;
        const h = tall ? 4.746 : 2.36;
        k.post(q.x, 1.182, q.z, 0.092, h - 1.14, iron, Fx.paint, 5);
        const end = line(next + 6 * step);
        const u = t + side * 0.218;
        k.rod(a(u, h), end(u, h), 0.077, iron, Fx.paint, 4, 0.077, false);
      }
      if (i % 14 === 0 && i > 110 && i < nodes.length - 139) {
        const q = trackPose(d, t - side * 0.221);
        const sponsor = sponsors[(section + side + 5) % sponsors.length];
        k.local(q.x, 0, q.z, -q.yaw - (side * Math.PI) / 2, () => {
          k.box(0, 0.731, 0, 4.34, 1.022, 0.171, charcoal);
          badge(k, 0, 0.73, 0.091, 4.231, 0.963, sponsor);
        });
      }
    }
    if (i % 86 === 84) s.flush(883);
  }
  s.flush(883);
  for (let i = 0; i < nodes.length; i += 4) {
    const d = i * step,
      a = line(d),
      b = line(d + 4 * step);
    for (const side of [-1, 1]) {
      const x = side * (barrier - 0.178);
      const top = (j: number) => {
        const at = (j + nodes.length) % nodes.length;
        return -side * nodes[at].curve > 0.0063 || at * step < 168 || at * step > lapLength - 140 ? 4.746 : 2.36;
      };
      const y = top(i - (i % 8)),
        h = top(i - (i % 8) + 8);
      const u = i % 8 === 0 ? y : (h + y) / 2;
      const v = i % 8 === 0 ? (h + y) / 2 : h;
      k.quad(a(x, 1.248), b(x, 1.248), b(x, v), a(x, u), iron, Fx.mesh, 18.21, (u + v - 2.49) * 2.38);
      k.quad(b(x, 1.248), a(x, 1.248), a(x, u), b(x, v), iron, Fx.mesh, 18.21, (u + v - 2.49) * 2.38);
    }
    if (i % 240 === 236) s.flush(173, false);
  }
  s.flush(173, false);
}
export function numberPlate(
  k: Kit,
  value: number,
  x: number,
  y: number,
  z: number,
  h: number,
  c: number,
  fx = Fx.paint,
) {
  const digits = String(value);
  const segments = [119, 36, 93, 109, 46, 107, 123, 37, 127, 111];
  for (let i = 0; i < digits.length; i++) {
    const n = Number(digits[i]);
    const cx = x + (i - (digits.length - 1) * 0.5) * h * 0.743;
    for (let j = 0; j < 7; j++)
      if (segments[n] & (1 << j)) {
        const horizontal = j % 3 === 0;
        const dx = horizontal ? 0 : j % 3 === 1 ? -0.237 : 0.237;
        const dy = horizontal ? 0.45 - j * 0.15 : j < 3 ? 0.225 : -0.225;
        k.front(cx + dx * h, y + dy * h, z, h * (horizontal ? 0.53 : 0.114), h * (horizontal ? 0.108 : 0.444), c, fx);
      }
  }
}
function courseMarkers(s: Scenery) {
  const k = s.kit;
  for (let i = 0; i < bends.length; i++) {
    const { at } = bends[i];
    const dir = Math.sign(trackPose(at).curve);
    const outside = dir < 0 ? 1 : -1;
    const signAt = (d: number, x: number, yaw: number, draw: () => void) => {
      const p = trackPose(at + d, outside * x);
      k.local(p.x, 0, p.z, -p.yaw + dir * yaw, draw);
    };
    for (const dist of [100, 50]) {
      signAt(-dist, 12.857, 0.23, () => {
        k.box(0, 2.116, 0, 2.547, 1.413, 0.175, charcoal);
        k.front(0, 2.116, 0.119, 2.46, 1.327, white);
        numberPlate(k, dist, 0, 2.116, 0.148, 1.041, dist === 50 ? crimson : charcoal);
        for (const d of [-1, 1]) k.post(d * 0.743, 1.241, -0.138, 0.07, 0.448, iron, Fx.paint, 6);
      });
    }
    for (let j = -2; j <= 1; j++)
      signAt(j * 13.375 + 3, 11.927, 0.691, () => {
        k.box(0, 2.428, 0, 4.061, 1.57, 0.294, charcoal);
        k.front(0, 2.427, 0.179, 3.971, 1.46, lemon, Fx.chevron, dir, 1, dir > 0 ? 0 : 1);
        for (const d of [-1, 1]) k.rod([d * 1.141, 1.79, -0.036], [d * 0.661, 0.984, -1.831], 0.091, iron, Fx.paint, 5);
      });
    signAt(-17.53, -12.699, -0.17, () => {
      k.box(0, 2.413, 0, 2.214, 1.964, 0.172, blue);
      k.box(0, 3.401, 0, 2.219, 0.136, 0.182, lemon, Fx.lamp);
      numberPlate(k, i + 1, 0, 2.408, 0.129, 1.346, white, Fx.lamp);
      k.post(0, 1.124, -0.212, 0.107, 0.577, iron, Fx.paint, 6);
    });
  }
  s.flush(526);
}
function gantry(s: Scenery, distance: number, major: boolean) {
  const k = s.kit;
  const q = trackPose(distance);
  k.local(q.x, 0, q.z, -q.yaw, () => {
    for (const side of [-1, 1]) {
      const x = side * 12.193;
      k.box(x, 3.748, 0, 0.92, 7.487, 1.568, charcoal);
      k.box(x, 0.929, 0, 1.397, 1.869, 2.578, scarlet);
      k.box(x - side * 0.421, 4.723, 0.79, 0.175, 5.464, 0.18, lemon, Fx.lamp);
      for (let j = 0; j < 4; j++) {
        k.box(x, j * 0.48 + 0.275, 1.326, 0.791, 0.212, 0.108, white, Fx.marking, 0, 0, side * 0.438);
      }
      k.rod([x, 4.57, 0], [x - side * 3.495, 8.159, 0], 0.376, iron, Fx.paint, 6);
      k.box(x - side * 1.331, 7.337, 0.93, 2.967, 0.503, 0.274, cream, Fx.lamp, 0, 0, side * 0.077);
      const sign: Emblem = side === 1 ? "volt" : major ? "circuit" : "start";
      badge(k, side * 8.623, 9.038, 1.029, 6.298, 2.982, sign);
    }
    k.box(0, 8.987, 0, 25.28, 3.327, 1.977, charcoal);
    k.box(0, 10.721, 0, 25.463, 0.334, 2.181, major ? scarlet : green);
    k.box(0, 7.261, 0, 25.414, 0.124, 2.178, major ? lemon : 0x7ef6dd, Fx.lamp);
    k.box(0, 10.926, 0, 25.471, 0.089, 1.796, cream, Fx.lamp);
    badge(k, 0, 9.032, 1.035, 10.467, 3.035, major ? "finish" : "check");
    k.local(0, 9.037, -1.018, Math.PI, () => {
      badge(k, 0, 0, 0, 9.16, 3.026, "circuit");
      for (const sign of [-1, 1]) badge(k, sign * 8.739, 0, 0, 6.363, 3.059, sign === 1 ? "volt" : "lap");
    });
    for (let j = -6; j <= 6; j++) k.post(j * 1.946, 10.711, 0, 0.05, 1.457, iron, Fx.paint, 5);
    k.box(0, 12.146, 0, 23.425, 0.062, 0.062, iron);
    if (major) {
      k.box(0, 6.413, 0.235, 5.474, 1.719, 1.056, charcoal);
      for (let j = -1; j <= 1; j++) {
        k.box(j * 1.557, 6.423, 0.803, 1.323, 1.361, 0.133, iron);
        k.rod([j * 1.557, 6.431, 0.863], [j * 1.557, 6.431, 1.002], 0.591, 0x0b1427, Fx.paint, 16);
      }
    }
  });
  s.view.lamps.lamp(q.x, q.z, 24.82, 0xffdab4, 1.164);
  s.flush(668);
}
function start(s: Scenery) {
  const k = s.kit;
  for (let n = -12; n < 12; n++) {
    for (let row = 0; row < 3; row++) {
      k.flat(
        2944 + (n + 0.5) * 0.585,
        0.063,
        50 + (row - 1) * 0.585,
        0.586,
        0.586,
        (n + row) % 2 ? white : charcoal,
        Fx.marking,
      );
    }
  }
  for (let n = 0; n < 20; n++) {
    const d = 7.68 + 6.456 * n,
      side = n % 2 === 0 ? -1 : 1;
    const q = trackPose(-d, side * 3.476);
    k.local(q.x, 0.066, q.z, -q.yaw, () => {
      k.flat(0, 0, 0, 3.073, 0.203, white, Fx.marking);
      for (const side of [-1, 1]) k.flat(1.467 * side, 0, 1.032, 0.142, 1.964, white, Fx.marking);
      k.flat(0, 0, -0.86, 1.341, 0.174, lemon, Fx.marking);
    });
  }
  gantry(s, 16, true);
  gantry(s, lapLength / 3, false);
  gantry(s, (2 * lapLength) / 3, false);
  const q = trackPose(16);
  return Array.from({ length: 6 }, (_, i) => {
    const k = new Kit();
    const x = ((i % 3) - 1) * 1.557,
      color = i < 3 ? 0xff293e : 0x4bff99;
    k.local(q.x, 0, q.z, -q.yaw, () => {
      k.rod([x, 6.431, 1.004], [x, 6.431, 1.067], 0.473, color, Fx.neon, 16);
      for (let j = 0; j < 11; j++) {
        const a = (TAU * j) / 11;
        k.oval(x + 0.371 * Math.cos(a), 6.431 + 0.371 * Math.sin(a), 1.074, 0.088, 0.088, 0.054, white, Fx.lamp, 6, 4);
      }
    });
    const bulb = s.view.mesh(k);
    bulb.layers.disable(1);
    return bulb;
  });
}
function floodlights(s: Scenery) {
  const k = s.kit,
    r = dice(71453);
  const n = 39;
  for (let i = 0; i < n; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const d = ((i + 0.5) * lapLength) / n;
    const p = trackPose(d, side * 15.41);
    const y = i % 3 === 1 ? 18.625 : 22.74;
    k.local(p.x, 0, p.z, -p.yaw - (side * Math.PI) / 2, () => {
      k.post(0, 0, 0, 0.346, y, 0x737788, Fx.chrome, 7, 0.186);
      k.post(0, 0.034, 0, 0.613, 1.379, iron, Fx.paint, 8, 0.527);
      k.box(0, y, 0, 4.588, 2.446, 0.281, charcoal, Fx.paint, 0.353 + r() * 0.051);
      for (let u = -2; u <= 2; u++)
        for (let v = -1; v <= 1; v++) {
          k.box(0.89 * u, y + 0.718 * v, 0.229 + v * 0.271, 0.821, 0.693, 0.147, 0xddeaff, Fx.lamp, 0.367);
        }
      for (let j = -1; j <= 1; j += 2) k.rod([0, y - 3.181, 0], [j * 1.696, y, 0], 0.098, iron, Fx.paint, 5);
    });
    if (side < 0) s.city.solid(p.x, p.z, 0.762, 0.762, y);
    const q = trackPose(d, side * 3.981);
    s.view.lamps.lamp(q.x, q.z, 39.79, 0xc7e1ff, 0.973);
    if (i % 7 === 0) s.flush(768);
  }
  s.flush(768);
}
export function speedway(s: Scenery) {
  roadbed(s);
  courseMarkers(s);
  floodlights(s);
  const lights = start(s);
  return (countdown: number, green: boolean) => {
    for (let i = 0; i < 6; i++) lights[i].visible = i < 3 ? countdown > 0 && i + countdown <= 3 : green;
  };
}
