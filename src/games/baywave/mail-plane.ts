import { Fx, Kit, type V } from "./kit";
import { TAU } from "./map";
import type { Grounds } from "./grounds";
import { iron, railColor, cream } from "./scenery";

const { cos, sin, PI } = Math;
const ink = 0x1a3556,
  red = 0xd8323c,
  trim = 0xa12029,
  saffron = 0xffae2e,
  zinc = 0x536685;
export const centerLine = 2.428;
export function envelope(k: Kit, x: number, y: number, z: number, w: number) {
  const h = w * 0.605;
  k.box(x, y, z, w, h, 0.039 * w, cream);
  for (const d of [-1, 1])
    k.local(x, y, z, d > 0 ? 0 : PI, () => {
      for (const side of [-1, 1]) {
        k.rod([side * w * 0.49, h * 0.481, w * 0.022], [0, -h * 0.097, w * 0.022], w * 0.012, ink, Fx.paint, 5);
        k.rod(
          [side * w * 0.492, -h * 0.477, w * 0.022],
          [side * w * 0.191, h * 0.118, w * 0.022],
          w * 0.011,
          0xdb9171,
          Fx.paint,
          5,
        );
      }
      k.rod([0, -h * 0.078, w * 0.025], [0, -h * 0.078, w * 0.051], w * 0.106, red, Fx.paint, 12);
    });
}
function tail(k: Kit, col: number, mark: number) {
  const fn = (side: number, z: number, y: number): V => [0.092 * side, centerLine + y, z];
  for (const d of [-1, 1]) {
    const panel = (z1: number, z2: number, z3: number, z4: number, y: number, h: number, c: number) => {
      const a = fn(d, z1, y),
        b = fn(d, z2, y),
        e = fn(d, z3, h),
        f = fn(d, z4, h);
      if (d > 0) k.quad(a, f, e, b, c, Fx.white);
      else k.quad(b, e, f, a, c, Fx.white);
    };
    panel(2.521, 4.591, 5.477, 3.416, 0.157, 1.487, col);
    panel(3.416, 5.477, 5.676, 3.549, 1.486, 1.715, mark);
    panel(3.549, 5.676, 6.255, 4.117, 1.714, 2.664, col);
    k.oval(1.317 * d, centerLine + 0.192, 4.058, 3.371, 0.173, 1.188, col, Fx.white, 14, 6, 0, 0.222 * d, 0, 0.72);
  }
  k.rod([0, centerLine + 0.157, 4.578], [0, centerLine + 2.664, 6.255], 0.103, col, Fx.white, 7);
  k.rod([0, centerLine + 0.157, 2.522], [0, centerLine + 2.664, 4.117], 0.111, col, Fx.white, 7);
  k.rod([0, centerLine + 2.667, 4.1], [0, centerLine + 2.667, 6.251], 0.105, col, Fx.white, 8);
}
function aerofoil(k: Kit, d: number, y: number, z: number, span: number, c: number, other: number, sweep: number) {
  const n = 9;
  const p = (r: number, i: number): V => {
    const a = (TAU * i) / (n * 2);
    const chord = 1.167 - 0.437 * r;
    const end = 0.321 * Math.max(0, (r - 0.909) / 0.091) ** 2;
    return [
      d * span * r,
      y + r * 0.229 + sin(a) * (0.137 - 0.049 * r) * (1 - end * 2),
      z + sweep * r + (chord - end) * cos(a),
    ];
  };
  const sections = [0, 0.243, 0.607, 0.729, 0.814, 0.943, 0.989, 1];
  for (let j = 1; j < sections.length; j++) {
    const u = sections[j - 1],
      v = sections[j];
    for (let i = 0; i < 2 * n; i++) {
      const a = p(u, i),
        b = p(u, i + 1),
        e = p(v, i + 1),
        f = p(v, i);
      const shade = j === 4 ? other : i === 0 && j > 1 ? ink : c;
      if (d === 1) k.quad(a, f, e, b, shade, Fx.white);
      else k.quad(b, e, f, a, shade, Fx.white);
    }
  }
  for (let i = 0; i < n; i++) {
    const a = p(1, i),
      b = p(1, i + 1),
      e = p(1, 2 * n - 1 - i),
      f = p(1, 2 * n - i);
    if (d === 1) k.quad(f, e, b, a, c);
    else k.quad(a, b, e, f, c);
  }
  k.oval(d * span, y + 0.217, z + sweep, 0.159, 0.158, 0.341, d === -1 ? 0xff3127 : 0x26f6a1, Fx.neon, 7, 4);
}
function body(k: Kit, c: number, band: number) {
  const sections = [
    [-4.195, 0.707, 0.003],
    [-3.769, 0.962, 0.006],
    [-2.729, 1.062, 0],
    [-1.594, 1.021, 0.008],
    [-0.463, 0.914, 0.026],
    [1.119, 0.775, 0.076],
    [2.818, 0.512, 0.149],
    [4.371, 0.219, 0.242],
    [4.765, 0.092, 0.287],
  ];
  const p = (j: number, i: number): V => {
    const [z, r, dy] = sections[j],
      a = (i * TAU) / 28;
    return [sin(a) * r, centerLine + dy + cos(a) * r * 1.108, z];
  };
  for (let j = 1; j < sections.length; j++)
    for (let i = 0; i < 28; i++) {
      const shade = i === 6 || i === 21 ? band : i > 9 && i < 18 && c === red ? trim : c;
      k.quad(p(j - 1, i), p(j, i), p(j, i + 1), p(j - 1, i + 1), shade, Fx.white);
    }
  const hub = (z: number, b: number, r: number, s: number, c: number, fx = Fx.white) =>
    k.rod([0, centerLine, z], [0, centerLine, b], r, c, fx, 22, s);
  hub(-4.41, -3.793, 0.867, 1.097, saffron);
  hub(-4.603, -4.4, 0.664, 0.847, ink);
  hub(-4.731, -4.59, 0.266, 0.341, zinc, Fx.chrome);
  hub(4.681, 4.811, 0.131, 0.051, ink);
  k.oval(0, centerLine + 0.821, -1.205, 1.714, 1.746, 3.092, ink, Fx.panel, 16, 8, -0.081);
  k.oval(0, centerLine + 0.899, -1.201, 1.69, 1.766, 3.017, 0x75b3ce, Fx.glass, 20, 12, -0.081);
  for (let i = 0; i < 16; i++) {
    const point = (u: number): V => [
      0.865 * sin(PI * (u / 16 - 0.5)),
      centerLine + 0.909 + 0.901 * cos(PI * (u / 16 - 0.5)),
      -1.417 + 0.325 * cos(PI * (u / 16 - 0.5)),
    ];
    k.rod(point(i), point(i + 1), 0.045, ink, Fx.panel, 6, 0.045, false);
  }
  for (const d of [-1, 1]) {
    k.local(0.716 * d, centerLine + 0.222, 1.745, (d * PI) / 2, () => envelope(k, 0, 0, 0, 0.843));
    k.local(0.967 * d, centerLine, -2.633, (d * PI) / 2, () => {
      for (let j = 0; j < 5; j++)
        k.box((j - 2) * 0.182, -0.299, 0.033, 0.078, 0.367, 0.081, iron, Fx.chrome, 0, 0, 0.218);
    });
  }
}
function gear(k: Kit, d: number) {
  const x = d * 1.154;
  for (const z of [-2.945, -1.323])
    k.rod([d * 0.61, centerLine - 0.344, z], [x, 0.493, -2.203], 0.113, ink, Fx.panel, 8);
  k.rod([x, 0.501, -2.203], [0, 0.497, -2.203], 0.082, railColor, Fx.chrome, 7);
  const wheel = (x: number, z: number, r: number, side: number) => {
    const drum = (a: number, b: number, n: number, c: number, fx = Fx.chrome) =>
      k.rod([x + side * a, r, z], [x + side * b, r, z], r * n, c, fx, 16);
    drum(-r * 0.362, r * 0.296, 1, 0x251f2c, Fx.rubber);
    drum(r * 0.281, r * 0.373, 0.57, railColor);
    drum(r * 0.358, r * 0.414, 0.407, saffron, Fx.panel);
    drum(r * 0.396, r * 0.451, 0.22, ink);
  };
  wheel(x, -2.203, 0.498, d);
  k.rod([0.171 * d, centerLine - 0.249, 2.71], [0.119 * d, 0.298, 3.381], 0.072, zinc, Fx.chrome, 7);
  wheel(0.116 * d, 3.387, 0.313, d);
}
export function mailPlane(k: Kit, biplane = false, blue = false) {
  const color = blue ? 0x206b90 : biplane ? 0xf19625 : red;
  const band = blue ? saffron : biplane ? red : cream;
  body(k, color, band);
  tail(k, color, band);
  for (const d of [-1, 1]) {
    gear(k, d);
    aerofoil(k, d, centerLine - 0.473, -1.188, 6.644, color, band, biplane ? 0.411 : 1.731);
    if (biplane) {
      aerofoil(k, d, centerLine + 2.168, -1.543, 6.844, color, band, 0.411);
      for (const x of [2.348, 5.491]) {
        for (const a of [-1, 1]) {
          k.rod(
            [x * d, centerLine - 0.473 + x * 0.034, -1.188 + x * 0.063 + 0.748 * a],
            [x * d, centerLine + 2.168 + x * 0.034, -1.543 + x * 0.063 + 0.743 * a],
            0.061,
            ink,
            Fx.chrome,
            6,
          );
          k.rod(
            [x * d, centerLine - 0.473 + x * 0.034, -1.188 + x * 0.063 - 0.748 * a],
            [x * d, centerLine + 2.168 + x * 0.034, -1.543 + x * 0.063 + 0.743 * a],
            0.018,
            railColor,
            Fx.wire,
            5,
          );
        }
      }
      for (const a of [-1, 1])
        k.rod(
          [0.683 * d, centerLine + 0.44, -1.441 + 0.729 * a],
          [1.267 * d, centerLine + 2.211, -1.513 + 0.761 * a],
          0.055,
          ink,
          Fx.panel,
          6,
        );
    }
  }
}
export function prop(k: Kit) {
  k.oval(0, 0, -0.217, 0.806, 0.824, 0.871, 0xf6bb48, Fx.chrome, 12, 7);
  for (const d of [-1, 1]) {
    k.oval(0, d * 0.979, 0, 0.317, 2.136, 0.099, cream, Fx.white, 9, 7, d * 0.027, 0.416, 0.13, 0.83);
    k.oval(-d * 0.227, d * 1.772, d * 0.018, 0.267, 0.259, 0.139, red, Fx.white, 8, 5, 0, 0.41, 0.113);
  }
}
export function aircraft(g: Grounds, x: number, z: number, d: number, biplane: boolean, blue = false) {
  const a = (-d * PI) / 2;
  g.draw((k) => k.local(x, 0.068, z, a, () => mailPlane(k, biplane, blue)));
  g.solid(x - d * 0.428, z, 10.525, 1.913, 3.627);
  for (const dir of [-1, 1])
    for (let i = 0; i < 3; i++) {
      const v = (i + 0.5) * 2.214;
      const w = 2.586 - 0.256 * i;
      g.solid(x + d * (1.188 - v * (biplane ? 0.062 : 0.261)), z + v * dir, w, 2.23, biplane ? 4.836 : 2.316);
    }
  g.solid(x + 4.739 * d, z, 0.392, 3.903, 4.537);
  g.solid(x + d * 2.184, z, 1.118, 2.792, 2.443);
  const k = new Kit();
  prop(k);
  const rotor = g.s.view.mesh(k);
  rotor.position.set(g.x + x + d * 4.779, centerLine + 0.068, g.z + z);
  rotor.rotation.order = "YXZ";
  rotor.rotation.y = a;
  return (time: number) => {
    rotor.visible = rotor.position.distanceToSquared(g.s.view.camera.position) < 259 ** 2;
    if (!rotor.visible) return;
    rotor.rotation.z = biplane ? 0.919 + d * 0.42 : time * 2.643;
    const contacts = g.s.view.contacts;
    const stamp = (u: number, v: number, w: number, depth: number, gain: number) =>
      contacts.stamp(g.x + x + u * d, g.z + z + v, 0, w, depth, gain, 0.011);
    stamp(0, 0, 11.421, 3.411, 0.431);
    stamp(0.53, 0, 3.936, 14.961, 0.298);
    for (const sign of [-1, 1]) stamp(2.204, 1.154 * sign, 1.649, 0.918, 0.788);
    stamp(-3.381, 0, 1.061, 1.089, 0.687);
  };
}
