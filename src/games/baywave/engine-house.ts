import type { Grounds } from "./grounds";
import { Fx, type Kit } from "./kit";
import { cream, iron } from "./scenery";
import { raisedLetters } from "./raised-letters";
import { lifering } from "./portside";

const { PI, sin, cos } = Math;
const W = 17.114,
  D = 7.617;
const red = 0xd73421,
  wine = 0x99332b,
  white = 0xfff5d9,
  gold = 0xffc536,
  slate = 0x2e485b,
  steel = 0x648290,
  lamp = 0xffd985;
function front(k: Kit, facing: number) {
  k.box(0, 5.937, 0, 34.723, 1.587, 0.756, red, Fx.lacquer);
  k.box(0, 6.772, 0.17, 35.426, 0.168, 1.266, steel, Fx.chrome);
  k.box(0, 5.169, 0.097, 35.191, 0.171, 1.215, white, Fx.lacquer);
  k.box(0, 5.001, 0.152, 35.041, 0.158, 0.869, slate, Fx.chrome);
  k.box(0, 6.463, 0.393, 34.114, 0.069, 0.056, gold, Fx.chrome);
  k.box(0, 5.455, 0.409, 34.111, 0.071, 0.061, cream, Fx.lamp);
  raisedLetters(k, "HIBIKI   FIRE   STATION", 0, 5.951, 0.446, 0.648, white, 1.328, Fx.lamp);
  for (const d of [-1, 1]) {
    k.box(d * 13.736, 5.955, 0.336, 3.832, 0.703, 0.157, wine, Fx.panel);
    raisedLetters(k, d < 0 ? "PORT" : "BAY 5", d * 13.736, 5.949, 0.451, 0.391, gold, 1.286, Fx.lamp);
    k.box(9.033 * d, 4.786, -0.128, 14.372, 0.379, 0.667, steel, Fx.panel);
    k.box(9.033 * d, 4.539, -0.113, 14.37, 0.106, 0.497, white, Fx.lacquer);
    k.box(d * 9.258, 4.712, 0.216, 2.493, 0.487, 0.198, slate, Fx.panel);
    raisedLetters(k, d * facing < 0 ? "PUMP" : "MARINE", d * 9.258, 4.712, 0.355, 0.293, cream, 1.203, Fx.lamp);
    for (const u of [-1, 1]) {
      k.box(d * 9.126 + 5.112 * u, 4.703, 0.224, 2.617, 0.144, 0.158, lamp, Fx.lamp);
      k.box(d * 9.149 + 7.448 * u, 2.641, 0, 0.179, 4.231, 0.263, steel, Fx.chrome);
    }
  }
  k.box(0, 2.537, 0, 2.948, 5.067, 0.794, wine, Fx.brick);
  k.box(0, 1.575, 0, 3.161, 3.094, 0.917, white, Fx.stone);
  k.box(0, 0.336, 0.032, 3.339, 0.641, 1.018, slate, Fx.panel);
  k.box(0, 3.115, 0.031, 3.37, 0.193, 1.122, gold, Fx.chrome);
  k.box(0, 1.852, 0.417, 2.437, 1.817, 0.19, red, Fx.lacquer);
  lifering(k, 0, 1.854, 0.59, 0.511);
  k.rod([0, 3.958, 0.339], [0, 3.958, 0.453], 0.656, gold, Fx.chrome, 16);
  k.rod([0, 3.958, 0.433], [0, 3.958, 0.482], 0.584, slate, Fx.lacquer, 16);
  raisedLetters(k, "5", 0, 3.958, 0.524, 0.632, cream, 1, Fx.lamp);
}
function corners(k: Kit) {
  k.box(0, 2.738, 0, 0.913, 5.538, 1.059, red, Fx.lacquer);
  k.box(0, 1.283, 0, 0.978, 2.613, 1.164, cream, Fx.concrete);
  k.box(0, 0.442, 0, 1.037, 0.921, 1.263, slate, Fx.panel);
  for (const h of [1.231, 1.641, 2.046]) k.box(0, h, 0, 1.009, 0.153, 1.214, gold, Fx.lacquer);
  k.box(0, 4.564, 0, 1.012, 0.317, 1.208, cream, Fx.chrome);
}
function loft(k: Kit) {
  k.box(0, 5.952, 0, 34.837, 1.386, 15.922, red, Fx.lacquer);
  k.box(0, 5.319, 0, 35.079, 0.318, 16.105, white, Fx.paint);
  k.box(0, 6.821, 0, 35.451, 0.293, 16.479, slate, Fx.chrome);
  k.box(0, 7.081, 0, 35.311, 0.284, 16.317, white, Fx.concrete);
  for (const d of [-1, 1]) {
    k.local(d * 17.454, 0, 0, PI * 0.5 * d, () => {
      k.box(0, 5.924, 0, 10.911, 1.084, 0.221, wine, Fx.panel);
      raisedLetters(k, "RESCUE", 0, 5.92, 0.145, 0.563, white, 1.578, Fx.lamp);
      for (const u of [-1, 1]) k.box(u * 3.969, 5.943, 0.147, 1.993, 0.173, 0.057, gold, Fx.chrome);
    });
    for (let j = -1; j <= 1; j++) {
      const x = d * 9.005 + j * 4.673;
      k.box(x, 5.083, 0, 0.19, 0.271, 14.286, slate, Fx.chrome);
      for (const n of [-1, 1]) {
        k.box(x, 4.861, n * 3.69, 0.39, 0.151, 3.977, steel, Fx.chrome);
        k.box(x, 4.756, n * 3.69, 0.27, 0.067, 3.624, 0xffebbd, Fx.lamp);
      }
    }
    for (let j = -2; j <= 2; j++) {
      k.box(d * 12.762, 7.821, j * 2.274, 4.624, 1.178, 1.873, steel, Fx.panel);
      k.box(d * 12.762, 8.382, j * 2.274, 4.737, 0.17, 1.91, slate, Fx.chrome);
      for (const n of [-1, 1]) k.post(d * 12.762 + n * 1.103, 8.431, j * 2.274, 0.731, 0.103, iron, Fx.drain, 13);
    }
  }
}

function watch(k: Kit) {
  k.box(0, 8.333, 0, 17.227, 2.541, 11.761, wine, Fx.brick);
  k.box(0, 9.656, 0, 17.871, 0.316, 12.331, white, Fx.concrete);
  k.box(0, 9.865, 0, 18.051, 0.175, 12.861, slate, Fx.panel);
  for (let i = 0; i < 4; i++) {
    const side = i % 2 === 1,
      span = side ? 5.876 : 8.613;
    k.local(0, 0, 0, i * PI * 0.5, () => {
      const z = side ? 8.61 : 5.882;
      k.box(0, 8.461, z, span * 2 - 0.956, 1.793, 0.172, slate, Fx.panel);
      for (let n = side ? -3 : -5; n <= (side ? 3 : 5); n++) {
        const x = n * 1.457;
        k.box(x, 8.47, z + 0.09, 1.244, 1.582, 0.121, 0x52889a, Fx.motorGlass);
        k.box(x, 8.933, z + 0.151, 1.097, 0.056, 0.041, n % 3 ? lamp : steel, n % 3 ? Fx.lamp : Fx.chrome);
        k.box(x, 8.147, z + 0.162, 1.309, 0.061, 0.047, white, Fx.lacquer);
      }
      k.box(0, 7.572, z + 0.062, span * 2 - 0.67, 0.126, 0.348, cream, Fx.stone);
      k.box(0, 9.363, z + 0.067, span * 2 - 0.703, 0.112, 0.316, gold, Fx.chrome);
    });
  }
  for (const d of [-1, 1])
    for (const n of [-1, 1]) {
      const x = d * 2.233,
        z = n * 2.233;
      k.post(x, 9.842, z, 0.171, 4.577, red, Fx.lacquer, 8, 0.129);
      k.rod([x, 10.951, z], [x, 14.366, 1.091 * n], 0.089, white, Fx.chrome, 8);
      k.rod([x, 10.951, z], [1.091 * d, 14.366, z], 0.089, white, Fx.chrome, 8);
      if (n === 1) k.rod([x, 10.829, z], [x, 10.829, -z], 0.062, gold, Fx.chrome, 7);
      if (d === 1) k.rod([x, 10.829, z], [-x, 10.829, z], 0.062, gold, Fx.chrome, 7);
    }
  for (const d of [-1, 1]) k.rod([d * 1.921, 13.516, 0], [d * 2.217, 14.174, 0], 0.152, red, Fx.lacquer, 8);
  k.rod([-1.921, 13.516, 0], [1.921, 13.516, 0], 0.146, iron, Fx.chrome, 9);
  k.box(0, 14.138, 0, 5.629, 0.366, 5.626, wine, Fx.lacquer);
  k.box(0, 14.399, 0, 6.201, 0.204, 6.214, cream, Fx.lacquer);
  k.local(0, 0, 0, PI / 4, () => k.post(0, 14.498, 0, 4.527, 1.933, slate, Fx.roof, 4, 0.191));
  for (const d of [-1, 1]) k.box(0, 13.947, d * 2.425, 2.931, 0.114, 0.18, lamp, Fx.lamp);
  k.post(0, 15.919, 0, 0.154, 1.211, iron, Fx.chrome, 10);
  k.oval(0, 17.259, 0, 0.461, 0.473, 0.461, red, Fx.neon, 10, 6);
  for (let i = 0; i < 4; i++) {
    const a = PI * 0.5 * i;
    k.rod(
      [1.756 * sin(a), 13.527, 1.756 * cos(a)],
      [2.264 * sin(a), 14.191, 2.264 * cos(a)],
      0.157,
      red,
      Fx.lacquer,
      7,
    );
  }
  k.post(0, 12.786, 0, 0.17, 1.331, iron, Fx.chrome, 10);
  k.oval(0, 12.638, 0, 1.679, 1.529, 1.707, 0xd6a242, Fx.bronze, 16, 9);
  k.post(0, 11.836, 0, 1.014, 0.809, 0xbe7931, Fx.bronze, 18, 0.774);
  k.post(0, 11.724, 0, 1.112, 0.193, gold, Fx.chrome, 18, 0.999);
  k.oval(0, 11.717, 0, 0.526, 0.792, 0.548, iron, Fx.chrome, 10, 7);
}
export function fireHouse(g: Grounds) {
  g.draw((k) => {
    k.flat(0, 0.021, 0, 35.681, 16.772, 0x747f83, Fx.concrete);
    for (const n of [-1, 1]) {
      for (const j of [-1, 1]) {
        k.local(W * n, 0, D * j, 0, () => corners(k));
        k.flat(n * 9.335 + 2.217 * j, 0.037, 0, 0.132, 16.423, cream);
        k.flat(0, 0.035, j * 7.698, 34.061, 0.08, slate);
      }
      k.local(0, 0, n * D, n === 1 ? 0 : PI, () => front(k, n));
    }
    loft(k);
    watch(k);
  });
  g.solid(0, 0, 35.369, 16.459, 2.758, 4.479);
  g.solid(0, 0, 17.841, 12.542, 2.849, 7.203);
  g.solid(0, 0, 5.017, 5.017, 6.72, 9.886);
  for (const n of [-1, 1]) {
    g.solid(0, n * D, 3.512, 1.172, 5.272);
    for (const j of [-1, 1]) {
      g.solid(n * W, j * D, 1.299, 1.419, 5.376);
      g.lamp(n * 9.141, j * 4.481, 13.352, lamp, 0.724);
    }
  }
}
