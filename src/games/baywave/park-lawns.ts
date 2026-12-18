import { reader, person } from "./citizens";
import { picnic } from "./clover-park";
import type { Grounds } from "./grounds";
import { type Park, type GardenName, blooms } from "./garden-plan";
import { Fx, type Kit } from "./kit";
import { cream } from "./scenery";

type Lawn = { picnic: [number, number, number]; oak: [number, number, number] };
export const lawns: Record<GardenName, Lawn> = {
  Castle: { picnic: [9.09, -21.67, 0.49], oak: [-7.849, 24.761, 1.6464] },
  Windrose: { picnic: [-13.43, 20.91, -0.53], oak: [7.361, -22.749, -1.7148] },
  Swing: { picnic: [14.29, 22.68, 0.165], oak: [-7.358, -27.857, 1.42545] },
  Hummingbird: { picnic: [7.92, 21.12, 0.76], oak: [-8.038, 22.173, 1.73145] },
  Sun: { picnic: [17.26, -13.674, -1.011], oak: [8.27, 23.576, -1.30575] },
  Moon: { picnic: [-7.53, -25.146, -0.25], oak: [-8.238, 24.281, 1.82145] },
  Sky: { picnic: [-16.52, 14.811, -1.49], oak: [7.487, 25.093, -1.6581] },
};

function baguette(k: Kit) {
  for (const d of [-1, 1]) {
    k.oval(0, 1.176 + d * 0.068, -0.466, 0.481, 0.119, 0.187, 0xcf7426, Fx.paint, 14, 7, 0, 0, -0.093);
    for (let j = -1; j <= 1; j++) {
      k.oval(j * 0.126, 1.173 + d * 0.115 - j * 0.012, -0.465, 0.038, 0.037, 0.129, 0xfce1a5, Fx.paint, 7, 4, 0, 0.279);
    }
  }
  for (let i = -2; i <= 2; i++) {
    k.oval(
      i * 0.082,
      1.161 - i * 0.009,
      -0.462,
      0.171,
      0.026,
      0.209,
      i % 2 ? 0x6db73e : 0x98ce32,
      Fx.leaf,
      8,
      4,
      0,
      i * 0.387,
      0.12,
    );
    k.oval(i * 0.071, 1.187 - i * 0.009, -0.468, 0.12, 0.035, 0.18, i % 2 ? cream : 0xe85646, Fx.paint, 8, 4);
  }
}

function thermos(k: Kit, c: number) {
  k.post(-0.837, 0.033, 0.845, 0.129, 0.072, cream, Fx.chrome, 12);
  k.post(-0.837, 0.087, 0.845, 0.126, 0.358, c, Fx.lacquer, 12, 0.109);
  k.post(-0.837, 0.44, 0.845, 0.109, 0.078, 0x2d3851, Fx.rubber, 12, 0.079);
  k.post(-0.837, 0.515, 0.845, 0.082, 0.037, 0xe9b964, Fx.chrome, 12);
  k.rod([-1.06, 0.361, 0.845], [-0.942, 0.376, 0.845], 0.023, cream, Fx.chrome, 5);
  k.post(-1.055, 0.134, 0.845, 0.023, 0.237, cream, Fx.chrome, 6);
  k.rod([-1.06, 0.135, 0.845], [-0.932, 0.131, 0.845], 0.023, cream, Fx.chrome, 5);
}
export function parkPicnic(g: Grounds, q: Park) {
  const {
    picnic: [x, z, a],
  } = lawns[q.name];
  const seed = Math.floor((g.x + g.z) * 32.561);
  picnic(g, x, z, blooms[q.name][0], a);
  g.detail(
    x,
    z,
    76,
    (k) => {
      thermos(k, q.palette[0]);
      k.local(-1.499, -0.732, 0.041, -1.174, () => reader(k, seed, true));
      k.local(1.478, -0.732, -0.423, 1.762, () => {
        person(k, seed + 313, "picnic");
        baguette(k);
      });
    },
    a,
  );
  const piece = (u: number, v: number, w: number, h: number) => {
    const ax = x + u * Math.cos(a) + v * Math.sin(a);
    const az = z + v * Math.cos(a) - u * Math.sin(a);
    g.solid(ax, az, w, w, h);
  };
  piece(-1.38, 0.048, 0.721, 1.153);
  piece(1.373, -0.42, 0.713, 1.154);
  piece(0.728, 0.714, 0.727, 0.684);
  piece(-0.217, 0.123, 0.71, 0.237);
  piece(-0.884, 0.814, 0.261, 0.536);
}
