import { marineEngine } from "./marine-engine";
import { shipwright } from "./shipwright";
import { glazing } from "./glasshouse";
import { Grounds } from "./grounds";
import { Fx, Kit, type V } from "./kit";
import { boatworks } from "./map";
import { raisedLetters } from "./raised-letters";
import { cream, iron, type Scenery } from "./scenery";

const { PI, cos, sin } = Math;
const oxide = 0xac3828,
  red = 0xd94d31,
  indigo = 0x164d58,
  tin = 0x30626b,
  navy = 0x193754,
  copper = 0xe39a42,
  linen = 0xffedc7,
  warm = 0xffcb85,
  cedar = 0x8c482e;
const x = 12.618,
  z = 9.216;
function gable(k: Kit) {
  for (const side of [-1, 1]) {
    const u = side * 6.712;
    k.box(u, 3.671, 0, 4.949, 7.286, 0.297, oxide, Fx.siding);
    k.box(side * 4.264, 3.667, 0, 0.287, 7.366, 0.601, linen);
    k.box(side * 9.013, 4.136, 0, 0.384, 8.294, 0.413, linen);
    for (const dir of [-1, 1]) {
      const v = dir * 0.218;
      k.box(u, 2.861, v, 4.487, 5.541, 0.137, red, Fx.panel);
      for (const h of [0.301, 2.393, 5.391]) k.box(u, h, v + 0.069 * dir, 4.482, 0.186, 0.147, cream);
      for (const m of [-1, 1]) {
        k.box(u + m * 2.164, 2.863, v + 0.071 * dir, 0.159, 5.342, 0.133, cream);
        k.rod(
          [u - 2.161 * m, 0.284, v + 0.126 * dir],
          [u + 2.16 * m, 2.371, v + 0.126 * dir],
          0.088,
          linen,
          Fx.paint,
          6,
        );
      }
      k.box(u, 3.921, v + 0.08 * dir, 3.617, 2.214, 0.11, navy);
      for (let i = -1; i <= 1; i++) {
        const b = u + 1.093 * i;
        k.box(b, 3.917, v + 0.154 * dir, 1.034, 1.931, 0.079, 0x417794, Fx.glass);
        k.box(b, 3.863, v + 0.198 * dir, 1.073, 0.067, 0.056, cream);
      }
      k.box(u - side * 1.827, 1.574, v + 0.208 * dir, 0.091, 0.587, 0.094, indigo, Fx.chrome);
      k.box(u, 5.761, v, 5.678, 0.152, 0.237, iron, Fx.chrome);
    }
    for (let j = -1; j <= 1; j++) k.box(u + j * 1.493, 6.597, 0, 0.176, 1.466, 0.382, red, Fx.panel);
    k.box(side * 4.21, 5.667, 0.327, 0.226, 0.515, 0.329, navy);
    k.oval(side * 4.219, 5.605, 0.557, 0.414, 0.617, 0.485, warm, Fx.lamp, 9, 5);
    k.post(side * 4.213, 5.855, 0.557, 0.311, 0.194, navy, Fx.panel, 10, 0.063);
  }
  k.box(0, 7.013, 0, 18.129, 1.298, 0.295, oxide, Fx.siding);
  k.box(0, 6.347, 0, 8.622, 0.313, 0.599, linen);
  k.box(0, 7.641, 0, 18.077, 0.154, 0.514, cream);
  k.box(0, 7.058, 0.193, 8.916, 1.496, 0.256, navy, Fx.panel);
  k.box(0, 7.737, 0.281, 8.973, 0.083, 0.178, copper, Fx.chrome);
  raisedLetters(k, "BOATWORKS", 0, 7.023, 0.369, 0.779, cream, 1.149, Fx.lamp);
  k.local(0, 7.052, -0.223, PI, () => raisedLetters(k, "HIBIKI", 0, 0, 0, 0.534, linen, 1.317));
  for (let i = 0; i < 20; i++) {
    const a = i / 20,
      b = (i + 1) / 20;
    const p = (t: number): V => [(2 * t - 1) * z, 7.671 + 3.916 * sin(PI * t), 0];
    const u = p(a),
      v = p(b);
    const lo = (q: V): V => [q[0], 7.582, 0];
    k.quad(lo(u), lo(v), v, u, i % 2 ? red : oxide, Fx.siding);
    k.quad(lo(v), lo(u), u, v, cedar, Fx.woodgrain);
    k.rod(u, v, 0.213, linen, Fx.paint, 9, 0.213, false);
    k.rod([u[0], u[1] - 0.11, 0.188], [v[0], v[1] - 0.11, 0.188], 0.054, warm, Fx.lamp, 5, 0.054, false);
  }
  for (const d of [-1, 1]) {
    const y = 9.48;
    k.rod([0, y, 0], [0, y, d * 0.168], 1.281, indigo, Fx.panel, 24);
    k.rod([0, y, d * 0.149], [0, y, d * 0.216], 1.151, linen, Fx.chrome, 24);
    k.rod([0, y, d * 0.196], [0, y, d * 0.266], 1.027, navy, Fx.glass, 24);
    for (let j = 0; j < 8; j++) {
      const a = (j * PI) / 4;
      k.rod([0, y, d * 0.272], [1.048 * cos(a), y + 1.048 * sin(a), d * 0.272], 0.043, copper, Fx.chrome, 7);
    }
    k.rod([0, y, d * 0.231], [0, y, d * 0.351], 0.321, cream, Fx.chrome, 12);
    for (const side of [-1, 1])
      for (let j = 0; j < 4; j++) {
        k.box(side * (2.798 + 0.81 * j), 8.531, 0.087 * d, 0.272, 1.378 - 0.177 * j, 0.168, indigo, Fx.panel);
        k.box(side * (2.798 + 0.81 * j), 8.483, 0.181 * d, 0.093, 1.087 - 0.189 * j, 0.061, copper, Fx.chrome);
      }
  }
}

function ribs(g: Grounds, panes: Kit) {
  const point = (u: number, q: number, dy = 0): V => [u, 7.73 + 3.92 * cos(q * PI * 0.5) + dy, q * 9.67];
  const len = x + 0.681;
  g.draw((k) => {
    for (const side of [-1, 1]) {
      k.box(0, 7.737, side * 9.682, 2 * len, 0.413, 0.362, indigo, Fx.panel);
      k.box(0, 7.628, side * 9.827, 2 * len, 0.173, 0.149, copper, Fx.chrome);
      k.box(0, 7.616, side * 2.601, 2 * x, 0.188, 0.163, indigo, Fx.panel);
      k.box(0, 8.108, side * 4.283, 2 * x, 0.11, 0.117, cedar);
      k.box(0, 7.12, side * 8.873, 2 * x, 0.223, 0.155, navy);
      for (let j = 0; j < 18; j++) {
        const u = (side * j) / 18,
          v = (side * (j + 1)) / 18;
        const a = [point(-len, u), point(-len, v), point(len, v), point(len, u)];
        if (j >= 3 && j <= 6) {
          panes.quad(a[0], a[1], a[2], a[3], navy, Fx.glass, 1, 14);
          k.rod(a[0], a[3], 0.077, indigo, Fx.chrome, 7);
        } else {
          if (side > 0) a.reverse();
          k.quad(a[3], a[2], a[1], a[0], tin, Fx.panel);
          k.quad(a[0], a[1], a[2], a[3], 0xb98b5d, Fx.woodgrain);
        }
        for (const d of [-1, 1]) k.rod(point(d * len, u), point(d * len, v), 0.164, indigo, Fx.paint, 8, 0.164, false);
      }
    }
    k.box(0, 11.697, 0, 2 * len + 0.087, 0.217, 0.744, indigo, Fx.panel);
    for (let i = -7; i <= 7; i++) {
      const span = (i * x) / 7;
      const full = i % 3 === 0;
      for (let j = -10; j < 10; j++)
        k.rod(
          point(span, j / 10),
          point(span, (j + 1) / 10),
          full ? 0.172 : 0.077,
          full ? indigo : tin,
          Fx.panel,
          7,
          full ? 0.172 : 0.077,
          false,
        );
      if (!full) continue;
      k.box(span, 7.721, 0, 0.198, 0.261, z * 2, indigo, Fx.panel);
      for (const side of [-1, 1]) {
        k.rod([span, 7.717, 8.013 * side], point(span, 0.371 * side), 0.096, indigo, Fx.panel, 8);
        k.rod([span, 7.717, 0], point(span, 0.376 * side), 0.073, cedar, Fx.woodgrain, 7);
        k.rod([span, 7.759, side * 3.663], point(span, 0.381 * side), 0.108, indigo, Fx.panel, 7);
        k.post(span, 6.5, side * 4.1, 0.026, 1.329, iron, Fx.paint, 5);
        k.post(span, 6.351, side * 4.1, 0.421, 0.247, indigo, Fx.chrome, 12, 0.128);
        k.oval(span, 6.314, side * 4.1, 0.666, 0.249, 0.666, warm, Fx.lamp, 10, 6);
        k.rod([span, 5.458, side * 9.027], [span, 7.637, side * 7.32], 0.14, indigo, Fx.panel, 7);
      }
    }
  });
}

function windows(g: Grounds, d: number, panes: Kit) {
  const w = x / 4;
  for (let j = -4; j < 4; j++) {
    const end = d * z,
      u = w * (j + 0.5);
    const door = d > 0 ? j === 0 || j === -1 : j === 2;
    if (door) continue;
    g.solid(u, end, w + 0.022, 0.415, 7.876);
    g.draw((k) => {
      k.box(u, 1.132, end, w, 2.274, 0.308, oxide, Fx.siding);
      k.box(u, 0.256, end, w, 0.511, 0.389, indigo, Fx.panel);
      k.box(u, 2.328, end, w, 0.126, 0.508, cream);
      k.box(u, 7.191, end, w, 0.971, 0.38, red, Fx.siding);
      k.box(u, 6.751, end, w, 0.168, 0.412, linen);
      panes.front(u, 4.549, end, w, 4.319, navy, Fx.glass, 2, 3);
      for (let i = 0; i < 3; i++) k.box(u, 3.455 + i * 1.032, end, w, 0.079, 0.144, indigo, Fx.paint);
      k.box(u, 4.592, end, 0.083, 4.269, 0.158, indigo, Fx.paint);
    });
  }
  g.draw((k) => {
    for (let j = -4; j <= 4; j++) {
      if (d > 0 && j === 0) continue;
      k.box(j * w, 3.834, d * z, 0.237, 7.691, 0.517, linen);
      for (const h of [0.648, 2.247, 6.285]) k.box(j * w, h, d * z, 0.307, 0.187, 0.587, indigo, Fx.chrome);
    }
    k.box(0, 7.682, d * z, x * 2, 0.277, 0.533, indigo, Fx.panel);
    const a = d > 0 ? 0 : 2.5 * w,
      r = d > 0 ? w * 2 : w;
    k.box(a, 6.264, d * z, r, 2.937, 0.276, oxide, Fx.siding);
    k.box(a, 4.786, d * z, r + 0.49, 0.212, 0.521, cream);
    k.local(a, 0, d * z, d === 1 ? 0 : PI, () => {
      k.box(0, 5.764, 0.291, r + 0.239, 1.097, 0.342, indigo);
      raisedLetters(k, d > 0 ? "SHIPYARD" : "EXIT", 0, 5.751, 0.51, d > 0 ? 0.59 : 0.454, warm, 1.095, Fx.lamp);
      k.box(0, 4.997, 0.924, r + 0.699, 0.129, 1.644, red, Fx.paint);
      k.box(0, 4.896, 1.677, r + 0.725, 0.259, 0.219, indigo, Fx.panel);
      k.box(0, 4.881, 1.511, r + 0.176, 0.069, 0.246, 0xffdb86, Fx.lamp);
      for (const e of [-1, 1]) {
        k.rod([e * r * 0.493, 5.605, 0.299], [e * r * 0.493, 4.986, 1.383], 0.05, iron, Fx.chrome, 5);
        k.box(e * (r * 0.5 + 0.188), 1.923, 0.342, 0.288, 0.988, 0.256, warm, Fx.lamp);
      }
    });
  });
}
function workshop(g: Grounds) {
  const panes = new Kit();
  ribs(g, panes);
  g.draw((k) => {
    k.flat(0, 0.033, 0, x * 2, z * 2, 0xb8825e, Fx.deck);
    for (const d of [-1, 1]) {
      k.local(d * x, 0, 0, d * PI * 0.5, () => gable(k));
      for (const side of [-1, 1]) g.solid(d * x, side * 6.732, 0.696, 5.162, 7.547);
      for (const v of [-1, 1]) g.lamp(d * 9.211, v * 3.927, 11.473, 0xffbc69, 0.563);
      k.flat(0, 0.056, d * 1.652 + 1.941, 2 * x, 0.111, 0xffda70);
    }
    k.flat(0, 0.047, 1.941, 2 * x, 3.157, 0xc78547, Fx.deck);
  });
  for (const d of [-1, 1]) windows(g, d, panes);
  glazing(g, panes);
}
export function boatHouse(s: Scenery) {
  const g = new Grounds(s, boatworks.x, boatworks.z);
  workshop(g);
  shipwright(g);
  s.city.promenade(596.734, g.z + 1.941, 629.348, g.z + 1.941, 2.348);
  s.city.promenade(g.x, g.z + 1.941, g.x, 88.991, 2.279);
  s.city.promenade(g.x + x * 0.625, g.z + 1.941, g.x + x * 0.625, 46.792, 1.261);
  const engine = marineEngine(g);
  g.finish(662);
  return engine;
}
