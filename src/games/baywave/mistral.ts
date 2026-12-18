import type { Grounds } from "./grounds";
import { Fx, Kit, type V } from "./kit";
import { lifering } from "./portside";
import { raisedLetters } from "./raised-letters";
import { cream, iron, railColor } from "./scenery";

const { PI, sin, cos } = Math;
const keel = 0xad2d2c,
  shell = 0x156073,
  teak = 0x8c4525,
  red = 0xeb4c28,
  golden = 0xffae2b,
  glow = 0xffd181;
const hull = (u: number, v: number): V => {
  const a = 0.5 * PI * v,
    end = (1 - u) ** 8;
  const beak = u ** 4,
    w = 1.218 * (1 - 0.353 * end) * (1 - u ** 3.572);
  return [
    (u - 0.5) * 8.644 + (0.237 * end - 0.826 * beak) * cos(a),
    0.206 + 0.293 * beak + 0.159 * end - (1.001 - 0.342 * end - 0.376 * beak) * cos(a),
    w * sin(a),
  ];
};
function planking(k: Kit) {
  const n = 30;
  for (let i = 0; i < n; i++) {
    const a = i / n,
      b = (i + 1) / n;
    for (const d of [-1, 1]) {
      for (const [v, r, c] of [
        [0, 0.26, keel],
        [0.26, 0.493, red],
        [0.493, 0.791, shell],
        [0.791, 0.889, cream],
        [0.889, 0.926, golden],
        [0.926, 1, shell],
      ]) {
        const start = d < 0 ? -r : v,
          end = d < 0 ? -v : r;
        k.quad(hull(a, start), hull(b, start), hull(b, end), hull(a, end), c, Fx.lacquer);
      }
      const p = hull(a, d),
        q = hull(b, d);
      const r: V = [p[0], p[1] + 0.337, p[2]],
        s: V = [q[0], q[1] + 0.337, q[2]];
      k.rod(p, q, 0.061, teak, Fx.woodgrain, 6, 0.061, false);
      k.rod(r, s, 0.028, golden, Fx.chrome, 5, 0.028, false);
      if (i % 2 === 0) k.rod(p, r, 0.026, cream, Fx.chrome, 5);
      if (i > 4 && i < 25 && i % 3 === 0 && i !== 12 && i !== 15) {
        const [x, y, z] = hull(a, 0.667 * d);
        k.rod([x, y, z - d * 0.091], [x, y, z + d * 0.017], 0.113, golden, Fx.chrome, 11);
        k.rod([x, y, z], [x, y, z + d * 0.036], 0.069, glow, Fx.lamp, 11);
      }
    }
    k.quad(hull(a, 1), hull(b, 1), hull(b, -1), hull(a, -1), 0xc0824a, Fx.deck);
  }
  for (let i = 0; i < 14; i++) {
    const a = i / 7 - 1,
      b = (i + 1) / 7 - 1;
    k.tri(hull(0, a), [-4.321, 0.362, 0], hull(0, b), shell, Fx.lacquer);
  }
  k.box(-0.834, -0.743, 0, 3.173, 0.299, 0.21, keel, Fx.lacquer);
  k.oval(-0.801, -0.805, 0, 4.418, 0.274, 0.339, golden, Fx.chrome, 17, 6);
  k.box(-2.271, 0.499, 0, 1.436, 0.553, 0.936, cream, Fx.panel);
  k.box(-2.261, 0.612, 0, 1.447, 0.213, 0.981, shell, Fx.glass);
  k.box(-2.263, 0.82, 0, 1.623, 0.186, 1.139, teak, Fx.woodgrain);
  for (const d of [-1, 1]) {
    k.local(-3.418, 0.409, 0.987 * d, d < 0 ? PI : 0, () => lifering(k, 0, 0, 0, 0.221));
    k.local(-0.491, -0.178, 1.174 * d, d < 0 ? PI : 0, () => {
      k.box(0, 0, 0, 1.561, 0.312, 0.127, 0x12384b);
      raisedLetters(k, "MISTRAL", 0, 0.018, 0.076, 0.157, cream, 1.275, Fx.lamp);
    });
  }
}
function sail(k: Kit, x: number, y: number, height: number, width: number, c: number, band: number, top: number) {
  const pt = (u: number, v: number): V => {
    const f = (1 - v) * (1 - top) + top;
    return [
      x + width * u * f,
      y + height * v + height * 0.127 * u * top - 0.122 * u * (1 - v),
      0.577 * f * sin(PI * u) * sin(PI * (v * 0.617 + 0.146)),
    ];
  };
  const n = 12;
  for (let i = 0; i < n; i++) {
    const a = i / n,
      b = (i + 1) / n;
    const color = i === 0 || i === 11 ? c : i === 3 || i === 4 || i === 8 ? band : cream;
    k.sheet(
      8,
      1,
      (u, v) => pt(u, a + v / n),
      () => color,
      Fx.paint,
    );
    for (const d of [0, 1]) k.rod(pt(d, a), pt(d, b), 0.038, teak, Fx.woodgrain, 6, 0.038, false);
    if (i % 3 === 0) k.rod(pt(0, a), pt(1, a), 0.018, golden, Fx.chrome, 6);
  }
  k.rod(pt(0, 0), pt(1, 0), 0.059, teak, Fx.woodgrain, 7);
  if (top > 0.01) k.rod(pt(0, 1), pt(1, 1), 0.061, teak, Fx.woodgrain, 7);
}
function rig(k: Kit) {
  const rear = -0.873,
    bow = 1.682;
  for (const [x, h] of [
    [rear, 6.981],
    [bow, 5.842],
  ]) {
    k.post(x, 0.149, 0, 0.089, h - 0.121, teak, Fx.woodgrain, 9, 0.05);
    for (const y of [1.369, h - 1.127, h - 0.217]) k.post(x, y, 0, 0.101, 0.149, golden, Fx.chrome, 9);
    k.oval(x, h + 0.072, 0, 0.213, 0.246, 0.221, glow, Fx.lamp, 9, 5);
    for (const d of [-1, 1]) {
      const p = hull((x + 4.322) / 8.644, d);
      k.rod(p, [x, h - 0.812, 0], 0.012, railColor, Fx.chrome, 5);
      k.rod([x - 0.528, p[1], p[2]], [x, h - 0.812, 0], 0.017, teak, Fx.woodgrain, 6);
      for (let i = 1; i < 12; i++) {
        const t = i / 14;
        const a = x - p[0],
          b = p[1] + t * (h - 0.819 - p[1]),
          z = p[2] * (1 - t);
        k.rod([p[0] + a * t, b, z], [x - 0.528 * (1 - t), b, z], 0.012, cream, Fx.wicker, 5);
      }
    }
    k.sheet(
      10,
      3,
      (u, v) => [
        x - 1.372 * u,
        h - 0.226 + 0.236 * (2 * v - 1) * (1 - 0.737 * u) + 0.126 * sin(4.734 * u),
        0.051 * sin(10 * u),
      ],
      (u) => (u > 0.427 && u < 0.601 ? cream : x < 0 ? red : golden),
      Fx.flag,
    );
  }
  k.rod([3.721, 0.448, 0], [4.817, 0.806, 0], 0.074, teak, Fx.woodgrain, 8, 0.043);
  k.rod([4.804, 0.823, 0], [bow, 5.581, 0], 0.021, teak, Fx.paint, 5);
  k.rod([rear, 6.773, 0], [-4.183, 0.498, 0], 0.021, teak, Fx.paint, 5);
  k.rod([rear, 6.734, 0], [bow, 5.552, 0], 0.022, teak, Fx.paint, 5);
  sail(k, rear - 0.079, 1.469, 4.209, -3.059, red, red, 0.61);
  sail(k, bow - 0.073, 1.238, 3.449, -2.354, shell, golden, 0.627);
  sail(k, bow + 0.088, 0.913, 4.288, 2.813, red, shell, 0.008);
}
export function mistral(g: Grounds) {
  const k = new Kit();
  planking(k);
  rig(k);
  for (const [x, y] of [
    [-0.873, 6.911],
    [1.682, 5.823],
    [-3.992, 0.511],
    [4.717, 0.779],
  ]) {
    k.rod([x, y, 0], [0, 7.496, 0], 0.021, iron, Fx.chrome, 5);
  }
  k.post(0, 7.435, 0, 0.228, 0.473, teak, Fx.chrome, 11, 0.114);
  const yacht = k.mesh(g.s.view.material);
  yacht.position.set(g.x, 4.942, g.z);
  g.s.view.scene.add(yacht);
  g.draw((k) => {
    k.post(0, 12.759, 0, 0.089, 2.731, iron, Fx.chrome);
    k.post(0, 12.917, 0, 0.381, 0.327, shell, Fx.panel, 12, 0.659);
    k.post(0, 12.871, 0, 0.356, 0.073, glow, Fx.lamp, 12);
  });
  return (time: number) => {
    yacht.visible = yacht.position.distanceToSquared(g.s.view.camera.position) < 168 ** 2;
    if (yacht.visible) yacht.rotation.y = time * 0.0814 - 0.927;
  };
}
