import * as T from "three";
import { Fx, Kit, type V, tone } from "./kit";
import type { Scenery } from "./scenery";
import { dice, smooth } from "./map";

export const pelts = [
  { coat: 0x623c2e, face: 0xb47e55, chin: 0xffddae },
  { coat: 0x55332b, face: 0xc7a177, chin: 0xffefcd },
  { coat: 0x744231, face: 0xb47948, chin: 0xffd99c },
  { coat: 0x43312c, face: 0x91634c, chin: 0xffcc89 },
  { coat: 0x784335, face: 0xc99163, chin: 0xffeac6 },
  { coat: 0x714632, face: 0xac7556, chin: 0xffdcab },
];
const ink = 0x211a21,
  cream = 0xfff3d1;
const { sin, PI, cos } = Math;
function whiskers(k: Kit, d: number, chin: number) {
  for (let i = -2; i <= 2; i++) {
    const at = (t: number): V => [
      d * (0.081 + 0.163 * t),
      -0.031 + i * (0.011 + 0.029 * t) + 0.011 * sin(t * PI) - 0.026 * t * t,
      -0.212 + t * (-0.031 + 0.01 * i) + t * t * 0.074,
    ];
    for (let j = 0; j < 4; j++)
      k.rod(at(j / 4), at((j + 1) / 4), 0.0028 - j * 0.00046, cream, Fx.paint, 4, 0.0023 - j * 0.00046, false);
    k.oval(...at(0), 0.011, 0.009, 0.01, tone(chin, 0.47), Fx.paint, 5, 3);
  }
}
export function otterHead(s: Scenery, root: T.Group, id: number) {
  const { coat, face, chin } = pelts[id];
  const k = new Kit();
  k.oval(0, -0.009, 0.019, 0.437, 0.372, 0.371, face, Fx.paint, 22, 14, 0, 0, 0, 0.873);
  k.oval(0, -0.031, 0.072, 0.422, 0.327, 0.307, coat, Fx.paint, 16, 10, -0.17);
  k.oval(0, -0.091, -0.027, 0.362, 0.239, 0.32, chin, Fx.paint, 18, 11);
  k.oval(0, -0.096, -0.154, 0.104, 0.083, 0.099, ink, Fx.paint, 12, 9);
  k.oval(0, -0.114, -0.181, 0.067, 0.028, 0.076, 0xef8774, Fx.paint, 10, 6);
  for (const d of [-1, 1]) {
    k.oval(0.19 * d, 0.074, 0.051, 0.093, 0.116, 0.06, coat, Fx.paint, 12, 8, 0, -d * 0.411, -0.3 * d);
    k.oval(0.196 * d, 0.071, 0.027, 0.054, 0.077, 0.039, 0xc8896c, Fx.paint, 10, 6, 0, -0.311 * d, -0.321 * d);
    k.oval(0.125 * d, -0.017, -0.073, 0.177, 0.149, 0.128, face, Fx.paint, 15, 10);
    k.oval(0.048 * d, -0.046, -0.161, 0.155, 0.124, 0.135, chin, Fx.paint, 16, 9);
    k.oval(0.051 * d, -0.087, -0.174, 0.107, 0.057, 0.067, tone(chin, 0.754), Fx.paint, 14, 8);
    k.oval(0.046 * d, -0.044, -0.166, 0.145, 0.115, 0.144, chin, Fx.paint, 16, 9);
    whiskers(k, d, chin);
    k.oval(
      0.098 * d,
      0.121,
      -0.088,
      0.077,
      0.032,
      0.045,
      tone(face, 1.39),
      Fx.paint,
      10,
      6,
      0.472,
      0.517 * d,
      0.166 * d,
    );
    for (let j = 0; j < 5; j++) {
      const arch = (u: number): V => [d * (0.064 + 0.073 * u), 0.035 + 0.016 * sin(u * PI), -0.154 + 0.038 * u];
      k.rod(arch(j / 5), arch((j + 1) / 5), 0.0079, ink, Fx.paint, 6);
    }
  }
  k.oval(0, 0.006, -0.219, 0.102, 0.068, 0.067, ink, Fx.paint, 14, 8, 0, 0, 0, 0.749);
  k.oval(-0.008, 0.023, -0.245, 0.059, 0.014, 0.012, 0x726362, Fx.chrome, 9, 6);
  for (const d of [-1, 1]) k.oval(0.025 * d, -0.004, -0.248, 0.018, 0.013, 0.012, 0x0c1019, Fx.paint, 7, 4);
  const head = s.view.mesh(k, root);
  for (const d of [-1, 1]) {
    k.oval(0.098 * d, 0, -0.133, 0.079, 0.091, 0.054, ink, Fx.lacquer, 16, 10, 0, 0.469 * d);
    k.oval(0.096 * d, -0.009, -0.148, 0.063, 0.063, 0.034, 0x713f24, Fx.lacquer, 14, 7, 0, 0.457 * d);
    k.oval(0.092 * d, 0.002, -0.161, 0.052, 0.058, 0.023, 0x141323, Fx.lacquer, 13, 7, 0, 0.457 * d);
    k.oval(0.088 * d - 0.008, 0.014, -0.172, 0.023, 0.023, 0.016, cream, Fx.lamp, 10, 6);
    k.oval(0.101 * d, -0.016, -0.165, 0.012, 0.011, 0.016, 0xffcb7d, Fx.lamp, 8, 4);
  }
  const eyes = s.view.mesh(k, head);
  eyes.position.y = 0.041;
  return (t: number, nod: number, look: number, tilt: number, rest: number) => {
    const a = t + id * 1.976;
    const blink = smooth(0.989, 0.999, cos(a * 1.899) + 0.012 * sin(a * 3.798));
    eyes.scale.y = 1 - 0.995 * Math.max(blink, rest);
    head.rotation.set(nod, look, tilt, "YXZ");
    head.position.set(0.017 * sin(a), 0.186 + 0.021 * cos(a * 1.284), 0.434);
  };
}
export function coat(k: Kit, id: number) {
  const { face, coat, chin } = pelts[id];
  k.oval(0, 0.023, -0.025, 0.512, 0.454, 1.143, coat, Fx.paint, 22, 15, -0.107);
  k.oval(0, 0.089, 0.103, 0.426, 0.369, 0.879, tone(face, 0.813), Fx.paint, 20, 12, -0.157);
  k.oval(0, 0.084, 0.323, 0.386, 0.412, 0.497, face, Fx.paint, 18, 10);
  k.oval(0, 0.198, 0.286, 0.252, 0.218, 0.391, chin, Fx.paint, 18, 9, -0.362);
  k.oval(0, -0.036, -0.635, 0.202, 0.181, 0.487, coat, Fx.paint, 14, 9, 0.116);
  const r = dice(2164 + id);
  for (let j = 0; j < 76; j++) {
    const x = r() * 0.46 - 0.23,
      z = (r() - 0.5) * 0.898;
    const n = 1 - (x / 0.256) ** 2 - ((z + 0.025) / 0.571) ** 2;
    if (n < 0) continue;
    const y = 0.025 + Math.sqrt(n) * 0.227 + z * 0.086;
    k.oval(x, y, z, 0.015, 0.014, 0.049, tone(coat, 1.1 + 0.45 * r()), Fx.paint, 5, 3, -0.21, x * 0.797);
  }
}
export function hindPaw(k: Kit, d: number, id: number) {
  const color = pelts[id].coat,
    hoof = tone(color, 0.693);
  k.oval(0, 0.036, -0.076, 0.211, 0.191, 0.352, color, Fx.paint, 14, 8, 0.487);
  k.oval(d * 0.019, 0.098, -0.221, 0.177, 0.134, 0.31, hoof, Fx.paint, 13, 8, 0.322, -d * 0.229);
  for (let i = 0; i < 5; i++) {
    const z = -0.301 - 0.018 * i;
    k.oval(
      d * (0.018 + (i - 2) * 0.034),
      0.133 + 0.009 * i,
      z,
      0.046,
      0.071,
      0.11,
      hoof,
      Fx.paint,
      8,
      6,
      0.317,
      -d * 0.273,
    );
  }
}
