import { coral as circuit } from "./coral-path";
import { CatmullRomCurve3, Vector3 } from "three";
import { type Grounds } from "./grounds";
import { Fx, Kit, type V } from "./kit";
import { smooth, TAU, clamp, type Point } from "./map";
const { sin, cos, PI } = Math;
const blue = 0x2067cb,
  sea = 0x1cbfd2,
  lime = 0x85fae4,
  ink = 0x142752,
  coral = 0xfc5058,
  orange = 0xff9236,
  gold = 0xffcc46,
  cream = 0xfff6db;
const foot = 3.898,
  height = 3.26;
const west = circuit.arch;
function point(t: number, a: number, extra = 0): V {
  const h = cos(t);
  const r = (0.553 + 1.056 * h * h) * cos(a) + extra;
  const w = (0.977 + 1.033 * h * h) * sin(a);
  return [(foot + r) * sin(t), height + (2.995 + r) * h, w];
}
const pipe = (p: V[]) => new CatmullRomCurve3(p.map((v) => new Vector3(...v)));
function body(k: Kit) {
  k.sheet(
    42,
    28,
    (u, v) => point((u - 0.5) * PI, -TAU * v),
    (_u, v) => {
      const dot = cos(v * TAU);
      return dot > 0.39 ? blue : dot > -0.306 ? sea : dot > -0.654 ? coral : ink;
    },
    Fx.inflatable,
    1,
  );
  for (const f of [-1, 1]) {
    k.local(0, 0, 0, f < 0 ? PI : 0, () => {
      const lips = Array.from({ length: 43 }, (_, i) => point((i / 42 - 0.5) * PI, 2.241, -0.021));
      k.tube(pipe(lips), (v) => 0.162 + 0.052 * sin(PI * v), coral, Fx.lacquer, 42, 9);
      const seam = Array.from({ length: 39 }, (_, i) => point((i / 38 - 0.5) * PI, 2.003, 0.013));
      k.tube(pipe(seam), () => 0.051, orange, Fx.lamp, 38, 6);
      for (let i = -5; i <= 5; i++) {
        const a = i * 0.187;
        const [x, y, z] = point(a, 2.419);
        const size = 0.562 + 0.147 * cos(PI * i);
        k.rod(
          [x, y + 0.034, z],
          [x - size * 0.789 * sin(a), y - size * cos(a), z - 0.157],
          0.228,
          cream,
          Fx.ivory,
          9,
          0.055,
        );
        k.oval(x - size * 0.789 * sin(a), y - size * cos(a), z - 0.157, 0.114, 0.112, 0.116, cream, Fx.ivory, 8, 5);
      }
      for (const side of [-1, 1]) {
        const x = side * foot;

        k.post(x - 0.397 * side, 0.34, 0.761, 0.161, height - 0.341, coral, Fx.lacquer, 9);
        k.post(x - 0.22 * side, 0.339, 0.917, 0.053, height - 0.34, orange, Fx.lamp, 7);
        for (let j = 0; j < 3; j++) {
          const y = 0.961 + 0.797 * j;
          k.oval(x + 0.092 * side, y, 0.946, 0.303, 0.167, 0.101, lime, Fx.lamp, 10, 6, 0, 0.181 * side, 0.419 * side);
        }
        const cheek = point(side * 0.953, PI * 0.5);
        const [u, y, v] = cheek;
        k.oval(u, y, v - 0.019, 1.086, 0.46, 0.211, coral, Fx.lacquer, 16, 8, 0.106, 0.231 * side, -0.61 * side);
        for (let j = -1; j <= 1; j++) {
          k.oval(
            u + side * 0.211 * j,
            y - 0.14 * j,
            v + 0.095 - 0.055 * j,
            0.11,
            0.061,
            0.046,
            cream,
            Fx.lamp,
            8,
            4,
            0,
            0.273 * side,
            -0.51 * side,
          );
        }
        for (let j = 0; j < 4; j++) {
          const t = side * (0.76 + j * 0.221);
          const l = point(t, 1.053, 0.02);
          k.oval(l[0], l[1], l[2], 0.36, 0.443, 0.277, lime, Fx.lamp, 10, 5, 0, t, -t);
        }
      }
    });
  }
  for (const d of [-1, 1]) {
    const x = d * foot;
    k.sheet(
      28,
      1,
      (u, v) => [x + 0.553 * cos(u * TAU), 0.346 + v * (height - 0.346), 0.977 * sin(-TAU * u)],
      (u) => {
        const dot = d * cos(u * TAU);
        return dot > 0.39 ? blue : dot > -0.306 ? sea : dot > -0.654 ? coral : ink;
      },
      Fx.inflatable,
      1,
    );
    k.oval(x, 0.276, 0, 1.272, 0.584, 2.476, ink, Fx.rubber, 16, 6, 0, 0, 0, 0.594);
    k.oval(x, 0.498, 0, 1.201, 0.209, 2.316, gold, Fx.chrome, 16, 6, 0, 0, 0, 0.646);
    for (let j = 0; j < 3; j++) {
      const a = d * (0.408 + 0.39 * j);
      const p = point(a, 0, -0.083);
      const size = 1.077 - 0.109 * j;
      k.rod(p, [p[0] + size * sin(a), p[1] + size * cos(a), 0], 0.446, gold, Fx.inflatable, 11, 0.094);
      k.oval(p[0] + size * sin(a), p[1] + size * cos(a), 0, 0.191, 0.2, 0.192, orange, Fx.inflatable, 8, 4);
    }
  }
}
function eyes(k: Kit) {
  for (const f of [-1, 1]) {
    for (const d of [-1, 1]) {
      k.oval(1.863 * d, 0, 1.55 * f, 1.586, 1.609, 0.628, ink, Fx.lacquer, 18, 10);
      k.oval(1.863 * d, 0, 1.628 * f, 1.424, 1.476, 0.643, cream, Fx.ivory, 18, 11);
      k.oval(1.769 * d, -0.035, 1.856 * f, 0.964, 1.105, 0.327, ink, Fx.lacquer, 18, 10);
      k.oval(1.769 * d - 0.173 * f, 0.146, 2.014 * f, 0.306, 0.304, 0.083, cream, Fx.lamp, 9, 6);
      k.oval(1.769 * d + 0.169 * f, -0.219, 2.017 * f, 0.124, 0.124, 0.037, sea, Fx.lamp, 8, 5);
    }
  }
}
function lure(k: Kit) {
  for (const side of [-1, 1]) {
    k.tube(
      pipe([
        [0, -0.096, 0],
        [0, 0.862, 0.174 * side],
        [0, 1.623, 1.451 * side],
        [0, 1.561, 2.562 * side],
        [0, 1.153, 2.819 * side],
      ]),
      (t) => 0.142 - 0.061 * t,
      ink,
      Fx.lacquer,
      22,
      9,
    );
    k.post(0, 1.028, side * 2.816, 0.202, 0.194, orange, Fx.chrome, 10, 0.119);
    k.oval(0, 0.636, side * 2.819, 0.777, 0.961, 0.777, 0xffec71, Fx.lamp, 13, 9);
    k.oval(0, 0.777, side * 3.155, 0.172, 0.219, 0.128, cream, Fx.lamp, 8, 6);
  }
}
function fin(k: Kit, d: number) {
  for (let i = -2; i <= 2; i++) {
    const a = i * 0.274,
      x = d * cos(a),
      y = sin(a);
    const len = 1.337 + 0.37 * cos(a * 3);
    k.oval(
      x * len * 0.5,
      y * len * 0.5,
      0,
      len,
      0.594,
      0.417,
      i % 2 ? orange : gold,
      Fx.inflatable,
      13,
      7,
      0,
      0,
      a * d,
    );
    k.oval(x * len * 0.952, y * len * 0.952, 0, 0.203, 0.347, 0.292, coral, Fx.lacquer, 9, 6, 0, 0, a * d);
  }
  k.oval(0, 0, 0, 0.658, 1.065, 0.911, sea, Fx.lacquer, 11, 7);
}
export function anglerArch(g: Grounds) {
  g.draw((k) => k.local(west, 0, 0, 0, () => body(k)));
  const view = g.s.view;
  const k = new Kit();
  const x = g.x + west,
    z = g.z;
  eyes(k);
  const gaze = view.mesh(k);
  gaze.position.set(x, 6.483, z);
  gaze.name = "Angler eyes";
  lure(k);
  const bulbs = view.mesh(k);
  bulbs.position.set(x, 7.569, z);
  bulbs.name = "Angler lures";
  const fins = [-1, 1].map((d) => {
    g.solid(west + d * foot, 0, 1.147, 2.131, 4.39);
    g.lamp(west, 2.818 * d, 7.1, 0xffb869, 0.742);
    fin(k, d);
    const wing = view.mesh(k);
    wing.position.set(x + d * 4.327, 4.117, z);
    wing.name = "Angler fin";
    return { wing, d };
  });
  return (t: number, p: Point) => {
    const active = view.camera.position.distanceToSquared(gaze.position) < 412 ** 2;
    gaze.visible = bulbs.visible = active;
    const blink = smooth(0.041, 0.166, Math.abs((t % 4.434) - 2.339));
    const near = smooth(12.355, 2.669, Math.hypot(p.x - x, p.z - z));
    if (active) {
      gaze.scale.y = 0.084 + 0.916 * blink;
      gaze.position.x = x + 0.152 * near * clamp((p.x - x) / 3, -1, 1);
      bulbs.rotation.z = 0.22 * sin(t * 2.191) + 0.286 * near * sin(t * 5.713);
    }
    for (const { wing, d } of fins) {
      wing.visible = active;
      if (active)
        wing.rotation.set(0, d * 0.201 * sin(t * 3.17), d * (0.074 + (0.169 + 0.224 * near) * sin(t * 3.618)), "ZYX");
    }
  };
}
