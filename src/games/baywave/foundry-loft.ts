import { loft, loftSlope } from "./machine";
import { Fx, type Kit, type V } from "./kit";
import { type Grounds } from "./grounds";
import { metal, boss } from "./wind-up";
import { raisedLetters } from "./raised-letters";
import { telescope } from "./plane-spotting";
import { star } from "./postcard";

const { edge, brass, copper, navy, amber, patina, linen, deep } = metal;
const { PI } = Math;
const { west, east, inner, back, lip, foot, level } = loft;
const w = inner - west,
  span = east - west,
  depth = lip - back,
  len = foot - lip;
const wood = 0x723332,
  trim = 0x9c5742,
  walnut = 0x4e2a31;
const ramp = (z: number) => loftSlope(lip + z);
function rails(k: Kit, x: number, z: number, u: number, v: number, panels: number, down = false) {
  const p = (t: number, h: number): V => {
    const a = z + v * t;
    return [x + u * t, h + (down ? ramp(a) : level), a];
  };
  for (let i = 0; i <= panels; i++) {
    const t = i / panels;
    k.rod(p(t, -0.104), p(t, 1.082), 0.064, deep, Fx.chrome, 7);
    k.rod(p(t, 0.038), p(t, 0.227), 0.096, brass, Fx.chrome, 8);
    k.rod(p(t, 0.941), p(t, 1.061), 0.081, edge, Fx.chrome, 8);
    if (i % 5 === 0 || i === panels) {
      k.rod(p(t, 1.101), p(t, 1.276), 0.089, deep, Fx.chrome, 8);
      k.oval(...p(t, 1.289), 0.254, 0.298, 0.254, amber, Fx.lamp, 8, 5);
    }
    if (i === panels) break;
    const end = (i + 1) / panels;
    for (const [y, r, c] of [
      [0.186, 0.031, brass],
      [0.899, 0.023, brass],
      [1.098, 0.081, edge],
    ])
      k.rod(p(t, y), p(end, y), r, c, Fx.chrome, 8);
    const mid = (t + end) / 2;
    for (const f of [-1, 1]) {
      k.rod(p(mid, 0.55 + 0.342 * f), p(t, 0.549), 0.027, patina, Fx.chrome, 5);
      k.rod(p(mid, 0.55 + 0.342 * f), p(end, 0.549), 0.027, patina, Fx.chrome, 5);
    }
  }
}

function rise(k: Kit) {
  const count = 34;
  const point = (x: number, i: number, h = 0): V => [x, ramp((len * i) / count) + h, (len * i) / count];
  for (let i = 0; i < count; i++) {
    const a = i,
      b = i + 1;
    for (const [x, u, h, c, fx] of [
      [0, w, 0.018, trim, Fx.deck],
      [0.657, w - 0.657, 0.029, 0xad253a, Fx.wicker],
      [0.721, 0.781, 0.037, edge, Fx.chrome],
      [w - 0.781, w - 0.721, 0.037, edge, Fx.chrome],
    ])
      k.quad(point(x, b, h), point(u, b, h), point(u, a, h), point(x, a, h), c, fx);
    for (const x of [0, w]) {
      const a = x === 0 ? i : i + 1,
        b = x === 0 ? i + 1 : i;
      const left = point(x, a),
        right = point(x, b);
      const l: V = [x, -0.037, left[2]],
        r: V = [x, -0.037, right[2]];
      k.quad(l, r, right, left, wood, Fx.deck);
      k.rod(left, right, 0.112, deep, Fx.chrome, 7);
      if (i % 2 === 0 && i < 31) {
        const z = (i / count) * len;
        k.box(x, ramp(z) * 0.5, z, 0.341, ramp(z), 0.204, walnut, Fx.panel);
        if (i > 1) k.post(x, 0, z, 0.163, 0.437, brass, Fx.chrome, 8, 0.121);
      }
    }
    if (i % 4 === 2) {
      const a = w * 0.5;
      for (const d of [-1, 1]) {
        const mid = point(a, i, 0.078);
        k.rod(mid, point(a + d * 0.457, i + 0.35, 0.078), 0.035, linen, Fx.lamp, 6);
      }
    }
  }
  for (const x of [0, w]) {
    rails(k, x, 0, 0, len, count, true);
    k.post(x, 0.031, len, 0.229, 2.172, patina, Fx.chrome, 12, 0.116);
    k.oval(x, 2.229, len, 0.451, 0.591, 0.451, linen, Fx.lamp, 12, 7);
    k.post(x, 2.501, len, 0.167, 0.291, brass, Fx.chrome, 8, 0.029);
  }
  for (let j = 0; j < 4; j++) {
    const z = ((3 + 6 * j) / count) * len,
      y = ramp(z) * 0.493;
    k.local(w + 0.037, y, z, PI / 2, () => {
      const r = Math.min(y * 0.672, 1.465);
      k.ring(0, 0, 0.056, r * 1.21, 0.061, brass, Fx.chrome, 28);
      boss(k, r, j % 2 ? patina : navy);
    });
  }
  k.box(w * 0.5, 4.233, len, w - 0.076, 1.493, 0.214, brass, Fx.chrome);
  for (const x of [0, w]) {
    k.post(x, 1.052, len, 0.092, 3.731, deep, Fx.chrome, 9);
    k.box(x, 4.217, len, 0.29, 1.591, 0.319, copper, Fx.chrome);
  }
  for (const sign of [-1, 1])
    k.local(w * 0.5, 4.233, len, sign === 1 ? 0 : PI, () => {
      k.box(0, 0, 0.101, w - 0.387, 1.318, 0.071, patina, Fx.lacquer);
      raisedLetters(k, sign === 1 ? "GALLERY" : "ORGAN", 0, 0, 0.156, 0.637, linen, 1.047, Fx.lamp);
    });
}
function balcony(k: Kit) {
  k.box(span * 0.5, level * 0.5 - 0.037, -(depth + 4.171) * 0.5, span, level - 0.074, depth - 4.171, wood, Fx.deck);
  k.box(w * 0.5, level * 0.5 - 0.037, -2.071, w, level - 0.074, 4.18, wood, Fx.deck);
  k.box((w + span) * 0.5, 3.119 * 2, -2.094, span - w, 1.883, 4.218, wood, Fx.deck);
  k.box((w + span) * 0.5, 0.448, -2.094, span - w, 0.896, 4.213, wood, Fx.deck);
  k.box(span * 0.5, level - 0.31, -depth * 0.5, span + 0.218, 0.653, depth + 0.07, deep, Fx.lacquer);
  k.flat(span * 0.5, level + 0.023, -depth * 0.5, span, depth, trim, Fx.deck);
  k.flat(span * 0.51, level + 0.031, -depth * 0.5, span - 2.116, depth - 2.331, 0xad253a, Fx.satin);
  for (const d of [-1, 1]) {
    k.flat(span * 0.51, level + 0.038, -depth * 0.5 + d * (depth * 0.5 - 1.494), span - 2.771, 0.081, edge, Fx.chrome);
    k.flat(span * 0.51 + d * (span * 0.5 - 1.386), level + 0.039, -depth * 0.5, 0.081, depth - 2.91, edge, Fx.chrome);
  }
  for (const y of [0.296, 5.51, 6.961, level - 0.174]) {
    k.box((w + span) * 0.5, y, 0.076, span - w, 0.176, 0.283, brass, Fx.chrome);
    k.box(span + 0.089, y, -depth * 0.5, 0.265, 0.176, depth, brass, Fx.chrome);
  }
  for (let i = 0; i <= 4; i++) {
    const x = w + (i * (span - w)) / 4;
    k.box(x, 3.54, -1.965, 0.263, 7.08, 4.447, walnut, Fx.deck);
    k.box(x, 2.872, 0.287, 0.112, 5.214, 0.139, copper, Fx.chrome);
  }
  for (const d of [-1, 1]) {
    const z = -depth * 0.5 + 4.337 * d;
    k.box(span + 0.081, 3.491, z, 0.341, 6.851, 0.433, walnut, Fx.panel);
    k.post(span + 0.239, 0, z, 0.111, 5.561, copper, Fx.chrome, 9);
    k.oval(span + 0.289, 3.456, z, 0.441, 1.334, 0.442, linen, Fx.lamp, 8, 7);
  }
  rails(k, w, 0, span - w, 0, 17);
  rails(k, span, 0, 0, -depth, 9);
  rails(k, 0, 0, 0, -depth, 9);
  k.local(span + 0.184, 3.172, -depth * 0.5, PI / 2, () => {
    k.box(0, 0, 0, 7.844, 4.077, 0.198, patina, Fx.lacquer);
    k.box(0, 0, 0.098, 7.453, 3.748, 0.135, navy, Fx.panel);
    star(k, 0, 1.182, 0.193, 0.519, amber, Fx.lamp, 5);
    raisedLetters(k, "BRASS", 0, 0.164, 0.218, 0.738, edge, 1.417);
    raisedLetters(k, "ELEPHANT", 0, -0.942, 0.218, 0.867, linen, 1.009, Fx.lamp);
  });
  raisedLetters(k, "WINDUP WORKS", (w + span) / 2, 6.221, 0.324, 0.849, linen, 1.224, Fx.lamp);
}
export function loftGallery(g: Grounds) {
  const x = west - g.x,
    z = lip - g.z;
  g.detail(x + w * 0.5, z + len * 0.5, 174, (k) => k.local(-w * 0.5, 0, -len * 0.5, 0, () => rise(k)));
  g.detail(x + span * 0.5, z, 174, (k) => k.local(-span * 0.5, 0, 0, 0, () => balcony(k)));
  g.solid(x + span * 0.5, z - depth + 0.035, span, 0.167, level + 1.22);
  g.solid(x + (span + w) * 0.5, z + 0.119, span - w, 0.399, level + 1.161);
  g.solid(x + span + 0.135, z - depth * 0.5, 0.436, depth, level + 1.141);
  g.solid(x, z - depth * 0.5, 0.283, depth, level + 1.141);
  for (const u of [0, w]) {
    for (let i = 0; i < 17; i++) {
      const v = (len * (i + 0.5)) / 17;
      g.solid(x + u, z + v, 0.354, len / 17 + 0.002, ramp(v) + 1.187);
    }
    g.solid(x + u, z + len, 0.412, 0.412, 4.952);
  }
  g.solid(x + w * 0.5, z + len, w, 0.369, 1.493, 3.491);
  for (const [u, v, a] of [
    [10.547, -1.126, 0.941],
    [span - 1.183, -8.443, 1.211],
  ]) {
    g.detail(x + u, z + v, 88, (k) => k.local(0, level - 0.043, 0, 0, () => telescope(k, 1)), a);
    g.solid(x + u, z + v, 0.547, 0.556, 1.819, level);
  }
  g.guest(x + 15.14, z - 0.963, 1.051, level + 0.054, "camera");
  g.guest(x + 16.732, z - 0.871, 0.922, level + 0.054, "admire");
  g.guest(x + 18.832, z - 8.356, -0.213, level + 0.041);
  g.lamp(x + span, z - depth * 0.5, 9.58, 0xffc547, 0.379);
  g.lamp(x + w * 0.5, z + len, 8, 0xffdf97, 0.323);
}
