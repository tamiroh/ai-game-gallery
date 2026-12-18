import { person } from "./citizens";
import { crate, scales } from "./farm-shop";
import { Grounds } from "./grounds";
import { soda } from "./juice-bar";
import { Fx, Kit, tone, type V } from "./kit";
import { height, TAU } from "./map";
import { raisedLetters } from "./raised-letters";
import type { Scenery } from "./scenery";
import { register } from "./workshop-floor";

const { sin, cos, PI } = Math;
const cream = 0xffebae,
  peel = 0xfa7610,
  yellow = 0xffbc21,
  leaf = 0x538a37,
  lime = 0x9fce35,
  forest = 0x126251;
const coral = 0xe44125,
  wood = 0xb36432,
  jade = 0x249583;

function leafBlade(k: Kit, length: number, rise: number, width: number) {
  const p = (t: number, b: number): V => {
    const section = sin(t * PI);
    return [length * t, rise * t + section * 0.56 + Math.abs(b) * 0.16, b * width * section + 0.357 * section];
  };
  k.sheet(
    14,
    6,
    (u, v) => p(u, 2 * v - 1),
    (_, v) => tone(leaf, 0.86 + v * 0.381),
    Fx.paint,
  );
  for (let j = 0; j < 12; j++) {
    const u = j / 12;
    k.rod(p(u, 0), p(u + 1 / 12, 0), 0.049 - u * 0.034, lime, Fx.lacquer, 6, 0.045 - u * 0.034, false);
    if (j < 1 || j % 2 === 0) continue;
    for (const d of [-1, 1]) k.rod(p(u, 0), p(u + 0.078, d * 0.786), 0.013, lime, Fx.lacquer, 5, 0.006);
  }
}
function peelRoof(k: Kit) {
  k.post(0, 3.021, 0, 4.172, 0.278, cream, Fx.panel, 52, 4.194);
  k.post(0, 3.195, 0, 4.198, 0.145, peel, Fx.lacquer, 52);
  const rind = (u: number, v: number): V => {
    const a = TAU * u,
      t = v * 1.569;
    const r = cos(t) * (4.199 - 0.077 * sin(a * 5) ** 2 * v);
    return [sin(a) * r, 3.285 + 3.284 * sin(t) - 0.43 * v ** 16, cos(a) * r];
  };
  k.sheet(64, 18, rind, (u, v) => tone(peel, 1 + 0.125 * v + 0.021 * sin(u * TAU * 14)), Fx.porcelain, 1);
  for (let i = 0; i < 168; i++) {
    const u = (i * 0.618037) % 1,
      v = 0.036 + 0.748 * ((i + 0.5) / 168);
    const [x, y, z] = rind(u, v);
    const d = 0.038 + 0.051 * (0.5 + 0.5 * cos(i * 31.443));
    k.oval(x, y, z, d, d, d, i % 4 ? 0xe45c11 : 0xffbb3b, Fx.paint, 5, 3);
  }
  k.oval(0, 6.263, 0, 1.256, 0.448, 1.168, leaf, Fx.paint, 10, 5);
  k.rod([0, 6.161, 0], [0.267, 7.316, 0], 0.163, forest, Fx.chrome, 9, 0.132);
  k.local(0.167, 6.781, 0, -0.249, () => leafBlade(k, 3.646, 1.276, 1.175));
  k.local(0.214, 6.928, 0, PI - 0.243, () => leafBlade(k, 2.433, 0.389, 0.855));
  k.rod([-1.314, 5.623, -0.783], [-2.438, 8.411, -0.91], 0.165, cream, Fx.lacquer, 14);
  for (let i = 0; i < 5; i++) {
    const y = 6.783 + 0.317 * i,
      x = -1.314 - (y - 5.623) * 0.4031;
    k.rod(
      [x, y, -0.783 - (y - 5.623) * 0.04555],
      [x - 0.065, y + 0.161, -0.783 - (y - 5.462) * 0.04555],
      0.175,
      coral,
      Fx.lacquer,
      14,
    );
  }
  k.rod([-2.438, 8.411, -0.91], [-3.845, 8.868, -0.876], 0.166, coral, Fx.lacquer, 14);
  k.oval(-2.438, 8.411, -0.91, 0.368, 0.363, 0.353, cream, Fx.porcelain, 9, 6);
  k.rod([-3.846, 8.868, -0.876], [-3.865, 8.874, -0.876], 0.113, 0x541721, Fx.paint, 12);
}
function slice(k: Kit, r: number, green = false) {
  const rind = green ? leaf : peel;
  k.rod([0, 0, -0.039], [0, 0, 0.044], r, rind, Fx.lacquer, 40);
  for (const a of [0, PI])
    k.local(0, 0, 0, a, () => {
      k.rod([0, 0, 0.043], [0, 0, 0.052], r * 0.9, cream, Fx.lamp, 40);
      k.rod([0, 0, 0.05], [0, 0, 0.059], r * 0.806, green ? lime : yellow, Fx.lacquer, 40);
      for (let i = 0; i < 10; i++) {
        const b = (i * TAU) / 10;
        k.rod([0, 0, 0.057], [r * 0.854 * sin(b), r * 0.854 * cos(b), 0.057], r * 0.021, cream, Fx.lamp, 5, r * 0.014);
        k.oval(
          r * 0.574 * sin(b + 0.28),
          r * 0.574 * cos(b + 0.28),
          0.071,
          r * 0.169,
          r * 0.249,
          0.054,
          green ? 0xb0e344 : 0xff8e19,
          Fx.paint,
          7,
          4,
          0,
          0,
          -b - 0.28,
        );
        if (i % 3 === 0)
          k.oval(
            r * 0.31 * sin(b + 0.369),
            r * 0.31 * cos(b + 0.369),
            0.081,
            r * 0.059,
            r * 0.144,
            0.045,
            cream,
            Fx.lamp,
            7,
            4,
            0,
            0,
            -b - 0.369,
          );
      }
      k.rod([0, 0, 0.06], [0, 0, 0.103], r * 0.096, cream, Fx.chrome, 10);
    });
}
function fascia(k: Kit) {
  for (const a of [0, PI])
    k.local(0, 0, 0, a, () => {
      for (const side of [-1, 1])
        k.rod([2.16 * side, 3.211, 3.476], [2.16 * side, 3.678, 4.048], 0.077, forest, Fx.chrome);
      k.box(0, 3.61, 4.115, 5.277, 1.015, 0.214, forest, Fx.lacquer);
      for (const d of [-1, 1]) {
        k.rod([2.626 * d, 3.61, 4.014], [2.626 * d, 3.61, 4.223], 0.506, forest, Fx.lacquer, 24);
        k.box(0, 3.61 + 0.473 * d, 4.214, 5.28, 0.053, 0.074, yellow, Fx.lamp);
        k.local(d * 2.382, 3.61, 4.25, 0, () => slice(k, 0.389, d === 1));
      }
      raisedLetters(k, "MIKAN", 0, 3.621, 4.246, 0.61, cream, 1.194, Fx.lamp);
      for (let i = -6; i <= 6; i++) {
        const tint = i % 2 ? cream : peel;
        const u = i * 0.494;
        k.box(u, 2.98, 3.022, 0.496, 0.112, 1.638, tint, Fx.silk, 0.182);
        k.sheet(
          10,
          1,
          (p, q) => [u + 0.494 * (p - 0.5), 2.856 - q * (0.256 + 0.189 * sin(p * PI)), 3.838 + q * 0.035],
          () => tint,
          Fx.silk,
        );
      }
    });
}
function stand(k: Kit) {
  k.box(0, -0.676, 0, 5.869, 1.407, 5.467, wood, Fx.brick);
  k.box(0, 0.068, 0, 5.944, 0.148, 5.543, cream, Fx.tile);
  k.box(0, 2.978, 0, 5.866, 0.14, 5.361, forest, Fx.panel);
  k.box(0, 1.574, 0, 5.655, 2.926, 0.168, forest, Fx.tile);
  for (const d of [-1, 1]) {
    for (const v of [-1, 1]) {
      k.box(d * 2.841, 1.588, v * 2.436, 0.213, 2.976, 0.211, jade, Fx.siding);
      for (const h of [0.306, 1.141, 2.771]) k.box(d * 2.84, h, v * 2.436, 0.245, 0.111, 0.251, yellow, Fx.chrome);
    }
    k.local(0, 0, 0, d < 0 ? PI : 0, () => {
      k.box(0, 0.584, 2.194, 5.476, 0.931, 1.013, jade, Fx.siding);
      k.box(0, 1.058, 2.257, 5.823, 0.117, 1.087, wood, Fx.deck);
      k.box(0, 0.976, 2.726, 5.594, 0.069, 0.128, cream, Fx.lamp);
      k.box(0, 0.232, 2.703, 5.542, 0.098, 0.087, forest, Fx.lacquer);
      k.box(0, 2.837, 1.886, 4.784, 0.091, 0.142, cream, Fx.lamp);
    });
    k.local(2.844 * d, 0, 0, (d * PI) / 2, () => {
      k.box(0, 1.539, 0, 4.778, 2.892, 0.131, jade, Fx.panel);
      k.box(0, 1.577, 0.084, 4.563, 2.528, 0.094, forest, Fx.marble);
      k.box(0, 1.572, 0.15, 4.214, 2.26, 0.041, 0xcb4622, Fx.tile);
      k.local(-0.893, 1.586, 0.258, 0, () => slice(k, 0.882));
      raisedLetters(k, "FRESH", 0.994, 1.927, 0.206, 0.295, cream, 1.117, Fx.lamp);
      raisedLetters(k, "JUICE", 0.994, 1.334, 0.206, 0.295, cream, 1.117, Fx.lamp);
    });
  }
  peelRoof(k);
  fascia(k);
}
function stock(k: Kit) {
  for (const d of [-1, 1]) {
    k.local(0, 0, 0, d === 1 ? 0 : PI, () => {
      for (let j = 0; j < 3; j++) {
        const h = 1.011 + 0.523 * j;
        k.box(0, h, 0.381, 5.541, 0.073, 0.515, wood, Fx.woodgrain);
        for (let i = 0; i < 17; i++) {
          const x = (i - 8) * 0.311;
          const c = [peel, yellow, coral, lime][(j * 7 + Math.floor(i / 4)) % 4];
          k.post(x, h + 0.048, 0.385, 0.107, 0.262, c, Fx.lacquer, 8);
          k.post(x, h + 0.29, 0.385, 0.107, 0.082, c, Fx.lacquer, 8, 0.059);
          k.post(x, h + 0.367, 0.385, 0.055, 0.072, forest, Fx.lacquer, 8);
          k.post(x, h + 0.119, 0.385, 0.111, 0.103, cream, Fx.paint, 8);
        }
      }
      k.local(1.092, 0.151, 1.198, PI + 0.133, () => person(k, d === 1 ? 1122 : 4719, "serve"));
      k.local(-0.819, 0.153, 1.154, PI - 0.231, () => person(k, d === 1 ? 176 : 714, "serve"));
      register(k, 2.16, 1.116, 2.377);
      for (let j = -1; j <= 1; j++) soda(k, j * 0.421 - 0.156, 1.129, 2.436, 1 + ((j + 1) % 3));
      for (let i = 0; i < 7; i++) k.post(0.856, 1.119 + i * 0.043, 2.411, 0.095, 0.246, cream, Fx.porcelain, 10, 0.132);
      raisedLetters(k, d === 1 ? "ORANGE WALK" : "MIKAN MARKET", 0, 0.574, 2.715, 0.294, cream, 1.081, Fx.lamp);
      if (d === 1) {
        k.post(-1.815, 1.126, 2.336, 0.446, 0.133, forest, Fx.lacquer, 16);
        k.box(-1.815, 1.664, 2.116, 0.214, 0.895, 0.187, coral, Fx.lacquer);
        k.rod([-1.821, 1.837, 2.087], [-1.821, 1.837, 2.729], 0.088, wood, Fx.chrome, 9);
        k.post(-1.169, 1.119, 2.55, 0.151, 0.366, peel, Fx.lacquer, 12, 0.187);
        k.post(-1.169, 1.474, 2.55, 0.193, 0.04, cream, Fx.lamp, 12);
        k.box(-1.405, 1.423, 2.466, 0.421, 0.069, 0.116, wood, Fx.chrome, 0, 0, -0.215);
      } else k.local(-1.81, 1.116, 2.291, 0, () => crate(k, 1));
    });
  }
}
export function mikan(s: Scenery) {
  orchardStall(s);
  const x = -239.374,
    z = 362.82,
    y = height(x - 2.734, z);
  const g = new Grounds(s, x, z, y);
  g.draw((k) => k.local(0, 0, 0, -PI / 2, () => stand(k)));
  g.solid(0, 0, 5.546, 5.937, 4.383, -1.131);
  g.solid(0, 0, 6.462, 6.456, 3.575, 2.984);
  g.detail(0, 0, 79, stock, -PI / 2);
  for (const d of [-1, 1]) g.lamp(3.027 * d, 0, 9.477, 0xffb055, 0.681);
  g.finish(453);
  const art = new Kit();
  slice(art, 0.487);
  const wheel = s.view.mesh(art);
  wheel.position.set(x - 2.617, y + 1.837, z - 1.821);
  return (t: number) => {
    wheel.rotation.set(0, -PI / 2, (-t * TAU) / 5.443);
  };
}

function jars(k: Kit) {
  for (let j = 0; j < 2; j++) {
    const h = 1.078 + j * 0.487;
    k.box(0, h, -1.071, 6.626, 0.091, 0.521, wood, Fx.deck);
    for (let i = -9; i <= 9; i++) {
      const x = 0.325 * i,
        y = h + 0.041;
      const c = [coral, peel, 0xbb362a, yellow][(Math.floor(i / 3) + 3) % 4];
      k.post(x, y, -1.051, 0.127, 0.265, c, Fx.lacquer, 9);
      k.post(x, y + 0.233, -1.051, 0.139, 0.083, cream, Fx.silk, 9, 0.106);
      k.post(x, y + 0.255, -1.051, 0.117, 0.028, leaf, Fx.silk, 9);
      k.post(x, y + 0.303, -1.051, 0.107, 0.045, coral, Fx.lacquer, 9);
      k.oval(x, y + 0.115, -0.932, 0.178, 0.129, 0.033, cream, Fx.paint, 7, 4);
    }
  }
}
function orchardStall(s: Scenery) {
  const x = -256.837,
    z = 388.735,
    y = height(x - 1.384, z) + 0.017;
  const market = new Grounds(s, x, z, y);
  market.solid(0, 0, 2.814, 6.879, 4.742, -1.014);
  market.draw((k) =>
    k.local(0, 0, 0, -PI / 2, () => {
      k.box(0, -0.443, 0, 6.877, 1.038, 2.816, wood, Fx.brick);
      k.box(0, 1.274, -1.309, 6.871, 2.472, 0.162, forest, Fx.siding);
      for (const d of [-1, 1]) {
        k.box(d * 3.331, 0.479, 0, 0.201, 0.812, 2.637, wood, Fx.deck);
        for (const v of [-1, 1]) k.box(d * 3.324, 1.385, 1.19 * v, 0.149, 2.932, 0.181, wood, Fx.woodgrain);
        k.box(d * 3.331, 0.911, 0, 0.231, 0.129, 2.778, yellow, Fx.lacquer);
      }
      k.box(0, 0.423, 0.922, 6.624, 0.741, 1.018, forest, Fx.deck);
      k.box(0, 0.775, 0.942, 6.621, 0.131, 1.095, wood, Fx.woodgrain);
      k.box(0, 0.683, 1.441, 6.539, 0.074, 0.047, cream, Fx.lamp);
      k.box(0, 2.739, 0, 6.976, 0.199, 3.344, jade, Fx.silk);
      k.box(0, 2.828, 0, 7.107, 0.093, 3.431, cream, Fx.silk, 0.071);
      k.box(0, 2.621, 1.671, 7.162, 0.178, 0.164, yellow, Fx.chrome);
      k.box(0, 2.908, 1.724, 4.932, 0.761, 0.131, forest, Fx.panel);
      for (const d of [-1, 1]) k.box(0, 2.911 + 0.387 * d, 1.779, 5.012, 0.072, 0.094, yellow, Fx.lamp);
    }),
  );
  market.detail(
    0,
    0,
    93,
    (k) => {
      for (let i = -7; i <= 7; i++) {
        const x = i * 0.471;
        const c = i % 2 ? peel : cream;
        k.box(x, 2.397, 1.721, 0.45, 0.528, 0.047, c, Fx.silk);
        k.local(x, 2.368, 1.785, 0, () => slice(k, 0.159, i % 3 === 0));
      }
      raisedLetters(k, "MARMALADE", 0, 2.916, 1.846, 0.376, cream, 1.131, Fx.lamp);
      jars(k);
      for (const d of [-1, 1]) {
        k.local(1.31 * d, 0.095, -0.221, PI + 0.314 * d, () => person(k, 394 + d, "serve"));
        for (const j of [0, 1])
          k.local(d * (1.124 + 1.419 * j), 0.842, 0.944, 0, () => crate(k, j === 0 ? 1 : d < 0 ? 3 : 2));
      }
      k.local(0, 0.851, 1.067, 0, () => scales(k));
      raisedLetters(k, "ORANGE WALK", 0, 0.438, 1.458, 0.246, cream, 1.062, Fx.lamp);
    },
    -PI / 2,
  );
  market.lamp(-2.573, 0, 10.312, 0xffc165, 0.53);
  for (const d of [-1, 1]) {
    const a = x - 2.635 + d * 0.174,
      b = z + 1.95 * d;
    market.guest(a - x, b - z, -PI / 2 - d * 0.265, height(a, b) - y + 0.041, d < 0 ? "admire" : "stand");
  }
  market.finish(340);
}
