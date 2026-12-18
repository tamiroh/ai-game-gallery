import { drill, drillSlope, TAU } from "./map";
import { Fx, type Kit, type V } from "./kit";
import { raisedLetters } from "./raised-letters";
import { iron, cream, railColor, type Scenery } from "./scenery";
import { Grounds } from "./grounds";
import { terminalSeat } from "./air-waiting";
import { person } from "./citizens";
import { cone } from "./apron";

const { PI, sin, cos } = Math;
const { rise, half, end, steps, edge } = drill;
const orange = 0xf43a17,
  ink = 0x21324c,
  salt = 0xfff8ea,
  blue = 0x226799,
  steel = 0xafb7c3,
  amber = 0xffbf16,
  lemon = 0xffe347;
const radius = 2.562,
  center = 3.519,
  extent = 6.589;

function shell(k: Kit) {
  const shape = (x: number, t: number, r: number): V => [x, center + cos(t) * r, sin(t) * r];
  function skin(x0: number, x1: number, from: number, to: number, n: number) {
    const arc = (t: number) => from + (to - from) * t;
    for (const side of [1, -1]) {
      const r = side === 1 ? radius : radius - 0.143;
      k.sheet(
        1,
        n,
        (u, v) => shape(x0 + (x1 - x0) * (side > 0 ? 1 - u : u), arc(v), r),
        (_, v) => {
          if (side < 0) return 0xe4dece;
          const a = Math.abs(cos(arc(v)));
          return cos(arc(v)) < -0.36 ? ink : a < 0.268 ? orange : a < 0.332 ? blue : salt;
        },
        Fx.white,
        1,
      );
    }
  }
  for (const d of [-1, 1]) {
    const x0 = d === 1 ? half : -extent;
    skin(x0, x0 + extent - half, 0, TAU, 48);
    for (const u of [half, extent]) {
      const x = u * d;
      for (let j = 0; j < 32; j++) {
        const a = (j * TAU) / 32,
          b = a + TAU / 32;
        k.rod(shape(x, a, radius - 0.035), shape(x, b, radius - 0.035), 0.117, steel, Fx.chrome, 8, 0.117, false);
      }
    }
    k.rod([d * (extent - 0.127), center, 0], [d * extent, center, 0], radius - 0.056, ink, Fx.panel, 32);
    k.local(d * extent, 0, 0, (d * PI) / 2, () => {
      k.rod([0, center, -0.012], [0, center, 0.095], 2.172, steel, Fx.chrome, 32);
      k.rod([0, center, 0.089], [0, center, 0.129], 1.983, orange, Fx.lacquer, 32);
      k.box(0, center, 0.158, 2.747, 0.94, 0.114, salt);
      k.box(0, center, 0.16, 0.944, 2.853, 0.116, salt);
      for (let j = 0; j < 24; j++) {
        const a = (TAU * j) / 24;
        k.rod(
          [sin(a) * 2.324, center + cos(a) * 2.324, 0],
          [sin(a) * 2.324, center + cos(a) * 2.324, 0.084],
          0.069,
          steel,
          Fx.chrome,
          6,
        );
      }
    });
    for (const sign of [-1, 1]) {
      k.local(d * 4.376, 0, 0, sign > 0 ? 0 : PI, () => {
        for (let i = -1; i <= 1; i++) {
          const x = 1.224 * i;
          k.oval(x, 3.598, 2.526, 0.834, 1.003, 0.24, cream, Fx.white, 10, 8, 0, 0, 0, 0.547);
          k.oval(x, 3.604, 2.597, 0.69, 0.832, 0.141, ink, Fx.chrome, 10, 8, 0, 0, 0, 0.485);
          k.oval(x, 3.599, 2.633, 0.557, 0.71, 0.107, 0x336092, Fx.glass, 10, 8, 0, 0, 0, 0.542);
          k.oval(x, 3.649, 2.365, 0.697, 0.857, 0.18, railColor, Fx.chrome, 10, 8, 0, 0, 0, 0.54);
          k.oval(x, 3.644, 2.327, 0.54, 0.676, 0.151, 0x71abb9, Fx.glass, 10, 8, 0, 0, 0, 0.51);
        }
      });
      const x = d * (4.458 + sign * 1.243);
      k.box(x, 1.019, 0, 0.324, 1.926, 3.68, orange, Fx.panel);
      k.box(x, 0.238, 0, 0.538, 0.331, 4.135, ink, Fx.panel);
      for (const u of [-1, 1]) k.rod([x, 0.476, 0.053 * u], [x, 1.84, u * 2.186], 0.102, steel, Fx.chrome, 6);
    }
  }
  skin(-half, half, -0.795, 0.795, 14);
  skin(-half, half, 2.027, TAU - 2.027, 21);
  k.box(0, rise - 0.101, 0, 12.749, 0.198, 4.452, 0x415978, Fx.rubber);
  k.box(0, rise - 0.091, 0, half * 2, 0.182, 2 * edge, 0x33506b, Fx.panel);
  k.box(0, 5.575, 0, 4.721, 0.094, 4.276, cream, Fx.panel);
  for (const d of [-1, 1]) {
    k.box(d * 1.718, 5.514, 0, 0.159, 0.038, 4.381, 0xf5ffd4, Fx.lamp);
    k.box(d * 4.251, 5.372, 0, 4.238, 0.185, 3.497, cream, Fx.panel);
    for (const s of [-1, 1]) {
      k.box(half * d, 3.796, 2.247 * s, 0.174, 2.844, 0.316, ink, Fx.panel);
      k.box(half * d, 3.803, 2.418 * s, 0.139, 2.838, 0.066, amber, Fx.lacquer);
    }
    k.local(0, 0, 2.263 * d, d === 1 ? 0 : PI, () => {
      k.box(0, 5.402, 0, 4.62, 0.643, 0.492, ink, Fx.panel);
      k.box(0, 5.089, 0, 4.615, 0.069, 0.519, 0xeaffdf, Fx.lamp);
      k.box(0, 5.427, -0.249, 1.387, 0.49, 0.081, 0x0b865e, Fx.white);
    });
  }
}

function inside(k: Kit) {
  for (const d of [-1, 1]) {
    k.local(0, 0, 0, d === 1 ? 0 : PI, () => {
      raisedLetters(k, d === 1 ? "SKYPORT" : "AIR RESCUE", 0, 5.429, 2.527, 0.332, salt, 1.107, Fx.lamp);
      raisedLetters(k, "EXIT", 0, 5.424, -1.951, 0.248, cream, 1.051, Fx.lamp);
      for (const u of [-1, 1]) {
        k.rod([u * 2.06, 3.239, 2.234], [u * 1.941, 3.347, 2.234], 0.044, amber, Fx.chrome, 7);
        k.rod([u * 1.941, 3.346, 2.234], [u * 1.941, 4.242, 2.234], 0.044, amber, Fx.chrome, 7);
        k.rod([u * 1.941, 4.241, 2.234], [u * 2.068, 4.348, 2.234], 0.044, amber, Fx.chrome, 7);
      }
      k.flat(0, rise + 0.018, 2.553, 3.698, 0.144, amber, Fx.marking);
    });
    k.rod([d * 1.857, rise + 0.027, -edge], [d * 1.857, rise + 0.027, edge], 0.044, 0x67ffff, Fx.lamp, 6);
    for (let j = -2; j <= 2; j++) k.flat(d * 1.716, rise + 0.017, j * 0.983, 0.079, 0.518, 0xc1eced, Fx.marking);
    const side = (d * PI) / 2;
    for (let row = 0; row < 2; row++) {
      const x = d * (3.289 + row * 1.563);
      k.local(x, rise, 0, -side, () => {
        k.box(0, 0.246, 0, 3.378, 0.154, 0.474, iron, Fx.chrome);
        for (const s of [-1, 1]) k.box(1.255 * s, 0.122, 0, 0.127, 0.275, 0.532, steel, Fx.chrome);
        for (const j of [-1, 0, 1]) k.local(1.126 * j, 0, 0, 0, () => terminalSeat(k, d > 0 ? 1 : 2));
      });
    }
    k.local(4.335 * d, 0, 0, -side, () => {
      for (const s of [-1, 1]) {
        k.box(s * 1.343, 5.084, 0, 0.845, 0.539, 4.146, cream, Fx.white);
        k.box(s * 0.916, 5.11, 0, 0.112, 0.511, 4.127, steel, Fx.panel);
        k.box(s * 0.893, 4.836, 0, 0.121, 0.073, 4.132, 0xe9fbff, Fx.lamp);
        for (let j = -1; j <= 1; j++) {
          k.box(s * 0.852, 5.103, j * 1.35, 0.081, 0.425, 1.309, salt);
          k.box(s * 0.808, 4.983, j * 1.35, 0.05, 0.072, 0.347, iron, Fx.panel);
        }
      }
      k.box(0, 5.161, 0, 0.782, 0.193, 4.14, 0xffedcb, Fx.lamp);
      k.box(0, 4.372, -2.127, 2.164, 0.761, 0.086, ink);
      raisedLetters(k, "HIBIKI", 0, 4.381, -2.062, 0.246, salt, 1.013);
    });
  }
  for (const v of [-1.087, 0, 1.087]) {
    for (const d of [-1, 1])
      k.local(d * 0.345, 0, v, -d * 0.922, () => k.flat(0, rise + 0.021, 0, 0.132, 0.914, cream, Fx.marking));
  }
}
function trainingStair(g: Grounds) {
  const n = 24,
    d = (steps - edge) / n;
  g.draw((k) => {
    for (let i = 0; i < n; i++) {
      const v = -steps + d * (i + 0.5),
        h = drillSlope(v);
      k.box(0, h - 0.107, v, half * 2, 0.264, d + 0.015, i % 2 ? steel : railColor, Fx.panel);
      k.box(0, h + 0.012, v - d * 0.438, half * 2, 0.075, 0.065, i % 4 ? cream : amber, Fx.marking);
    }
    for (const side of [-1, 1]) {
      const x = side * (half - 0.028);
      k.rod([x, -0.167, -steps], [x, rise - 0.163, -edge], 0.172, orange, Fx.lacquer, 7);
      for (let j = 0; j <= 8; j++) {
        const v = -steps + ((steps - edge) * j) / 8,
          y = drillSlope(v);
        k.post(x, 0.048, v, 0.069, y + 1.067, ink, Fx.panel, 7);
        k.post(x, y + 0.937, v, 0.106, 0.157, amber, Fx.chrome, 7);
        if (j % 2 === 0) k.box(x, 0.151, v, 0.447, 0.182, 0.487, steel, Fx.panel);
      }
      for (const h of [0.173, 0.657, 1.116])
        k.rod([x, h, -steps], [x, h + rise, -edge], h > 1 ? 0.077 : 0.049, h > 1 ? amber : railColor, Fx.chrome, 7);
      const p = (v: number, h: number): V => [x, drillSlope(v) + h, v];
      for (let j = 0; j < 8; j++) {
        const v = -steps + ((steps - edge) * j) / 8;
        k.rod(p(v, 0.213), p(v + 0.675, 0.657), 0.024, steel, Fx.chrome, 5);
      }
    }
  });
}

function escapeSlide(g: Grounds) {
  const point = (x: number, t: number, h = 0): V => {
    const z = edge + (end - edge) * t;
    return [x, drillSlope(z) + h, z];
  };
  g.draw((k) => {
    const r = 29;
    for (let i = 0; i < r; i++) {
      const a = i / r,
        b = (i + 1) / r;
      const band = (x: number, w: number, h: number, c: number, fx: number) => {
        k.quad(point(x - w / 2, b, h), point(x + w / 2, b, h), point(x + w / 2, a, h), point(x - w / 2, a, h), c, fx);
      };
      band(0, half * 2, 0.036, amber, Fx.inflatable);
      band(0, 3.266, 0.053, lemon, Fx.inflatable);
      for (const s of [-1, 1]) {
        band(s * 1.42, 0.047, 0.062, 0xcc641a, Fx.marking);
        const x = s * half;
        k.rod(
          point(x, a, 0.238),
          point(x, b, 0.238),
          0.329,
          i % 9 === 3 ? orange : amber,
          Fx.inflatable,
          12,
          0.329,
          i === 0 || i === r - 1,
        );
        k.rod(point(x, a, 0.414), point(x, b, 0.414), 0.219, lemon, Fx.inflatable, 12, 0.219, i === r - 1);
        k.rod(point(x, a, -0.127), point(x, b, -0.127), 0.25, ink, Fx.rubber, 9, 0.25, false);
        const v = point(x, a, -0.091),
          w = point(x, b, -0.091);
        k.quad(v, w, [x, -0.04, w[2]], [x, -0.04, v[2]], 0xe37127, Fx.paint);
        k.quad(v, [x, -0.04, v[2]], [x, -0.04, w[2]], w, 0xe37127, Fx.paint);
      }
    }
    for (const d of [-1, 1]) {
      k.rod(point(half * d, 0, 0.177), [d * 2.087, 3.936, 2.148], 0.211, amber, Fx.inflatable, 10, 0.139);
      k.rod(point(half * d, 0, 0.544), point(half * d, 0.219, 0.312), 0.13, lemon, Fx.inflatable, 10);
    }
    k.oval(0, 0.035, end - 0.443, 4.792, 0.163, 1.117, amber, Fx.inflatable, 16, 6, 0, 0, 0, 0.469);
  });
  g.detail(0, 0, 113, (k) => {
    for (let i = 1; i < 16; i++) {
      const t = i / 16;
      k.rod(point(-1.764, t, 0.057), point(1.764, t, 0.057), 0.012, 0xf6ba37, Fx.inflatable, 5, 0.012, false);
    }
    for (let i = 0; i < 5; i++) {
      const t = (i + 0.538) / 5;
      for (const d of [-1, 1]) {
        const a = point(0, t + 0.046, 0.078),
          b = point(d * 0.591, t, 0.078);
        const c = point(d * 0.591, t - 0.017, 0.078),
          e = point(0, t + 0.029, 0.078);
        if (d === 1) k.quad(a, b, c, e, orange, Fx.marking);
        else k.quad(e, c, b, a, orange, Fx.marking);
        const pt = (u: number, h: number): V => point(d * 2.491, u, h);
        k.rod(pt(t, 0.176), pt(t + 0.032, 0.335), 0.03, ink, Fx.rubber, 6);
        k.rod(pt(t + 0.032, 0.335), pt(t + 0.062, 0.206), 0.03, ink, Fx.rubber, 6);
      }
    }
  });
}
export function rescueDrill(s: Scenery) {
  const g = new Grounds(s, drill.x, drill.z);
  g.draw(shell);
  g.detail(0, 0, 137, inside);
  trainingStair(g);
  escapeSlide(g);
  for (const sign of [-1, 1]) {
    g.solid((sign * (half + extent)) / 2, 0, extent - half, 5.19, 5.9);
    for (const [a, b, h] of [
      [-steps, -edge, 1.187],
      [edge, end, 0.647],
    ]) {
      const count = 14;
      for (let j = 0; j < count; j++) {
        const v = a + ((b - a) * (j + 0.5)) / count;
        g.solid(sign * half, v, a < 0 ? 0.291 : 0.625, (b - a) / count + 0.003, drillSlope(v) + h);
      }
    }
    for (const v of [-steps, -3.722, end - 1.487]) cone(g, sign * 2.882, v);
  }
  g.lamp(0, 0, 8.167, 0xffe6c8, 0.873);
  g.lamp(0, -4.373, 8.08, 0xffcd72, 0.743);
  g.lamp(0, 5.127, 10.731, 0xfef8ad, 0.617);
  const crew = (x: number, z: number, a: number) => {
    g.solid(x, z, 0.558, 0.576, 1.806);
    g.detail(x, z, 82, (k) => person(k, Math.floor((z + 408) * 141), "stand", false, "crew"), a);
  };
  crew(-3.976, 9.734, -1.476);
  crew(3.724, -7.81, 1.641);
  g.finish(581);
}
