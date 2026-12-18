import { face } from "./citizens";
import { Fx, Kit, type V, tone } from "./kit";
import { dice } from "./map";
import { cream, iron } from "./scenery";

export const jackets = [0x31b7b4, 0xeda521, 0xd93e41, 0x4c50a8, 0x1f82ba, 0xf792a5, 0xff6b1b, 0x119386];
const stripes = [0xffd04e, 0xe44570, 0x3796d4, 0xeb5676, 0xf5a931, 0x48cdd7, 0x263367, 0xe45131];
const hair = [0x4b342c, 0x241827, 0x352a42, 0xc97e4c, 0x805040, 0x3b2331, 0x75422c, 0x342c38];
const tones = [0xffbc85, 0xce8258, 0xf1b480, 0xffca98, 0xb37251, 0xfdd0ac, 0xe59369, 0xf2aa72];
const ink = 0x172449;

export function boot(k: Kit, col: number, wheel: number) {
  k.oval(0, 0.142, -0.042, 0.175, 0.143, 0.315, col, Fx.paint, 10, 6, 0.147, 0, 0, 0.53);
  k.post(0, 0.148, 0, 0.093, 0.14, col, Fx.paint, 10, 0.085);
  k.post(0, 0.265, 0, 0.092, 0.033, wheel, Fx.paint, 10);
  k.oval(0, 0.081, -0.051, 0.189, 0.049, 0.334, cream, Fx.paint, 10, 4, 0, 0, 0, 0.517);
  k.box(0, 0.063, -0.043, 0.084, 0.022, 0.251, iron, Fx.chrome);
  k.rod([0, 0.068, -0.171], [0, 0.019, -0.193], 0.027, wheel, Fx.rubber, 7, 0.031);
  for (const d of [-1, 1]) {
    k.box(d * 0.082, 0.141, 0.013, 0.019, 0.041, 0.139, wheel, Fx.paint, -0.544);
    k.box(d * 0.084, 0.177, 0.013, 0.021, 0.019, 0.138, cream, Fx.paint, -0.524);
  }
  for (const z of [-0.138, 0.043]) {
    k.rod([-0.087, 0.035, z], [0.087, 0.035, z], 0.016, iron, Fx.chrome, 6);
    for (const s of [-1, 1]) {
      k.rod([s * 0.056, 0.036, z], [s * 0.093, 0.036, z], 0.036, wheel, Fx.paint, 9);
      k.rod([s * 0.094, 0.036, z], [s * 0.098, 0.036, z], 0.018, cream, Fx.chrome, 8);
    }
  }
  for (let j = 0; j < 4; j++)
    k.box(0, 0.191 + j * 0.019, -0.122 + j * 0.015, 0.088, 0.009, 0.022, cream, Fx.paint, -0.671, 0, 0.094);
}
export function uniform(k: Kit, id: number) {
  const out = jackets[id],
    trim = stripes[id];
  const pants = id % 2 ? ink : 0x354674;
  const skin = tones[id];
  k.oval(0, 0.021, 0, 0.419, 0.178, 0.309, pants, Fx.paint, 12, 6, 0, 0, 0, 0.536);
  k.oval(0, 0.258, 0, 0.453, 0.522, 0.322, out, Fx.paint, 12, 7, 0, 0, 0, 0.653);
  k.oval(0, 0.062, 0, 0.419, 0.071, 0.321, trim, Fx.paint, 11, 5, 0, 0, 0, 0.48);
  k.oval(0, 0.489, 0, 0.263, 0.081, 0.231, cream, Fx.paint, 10, 5);
  for (const d of [-1, 1]) {
    k.box(0, 0.283, 0.163 * d, 0.213, 0.039, 0.021, cream);
    k.box(0, 0.244, 0.164 * d, 0.209, 0.023, 0.022, trim);
    k.oval(0, 0.373, 0.153 * d, 0.145, 0.108, 0.029, trim, Fx.paint, 10, 5, -d * 0.171);
  }
  k.local(0, -0.883, 0, 0, () =>
    face(k, dice(id * 765940 + 78321), skin, hair[id], id % 3 === 1, false, id % 2 === 1 ? "dj" : "stand"),
  );
  if (id % 2 === 0) {
    k.oval(0, 0.88, 0, 0.462, 0.302, 0.468, trim, Fx.lacquer, 12, 6, -0.127, 0, 0, 0.773);
    k.oval(0, 0.823, -0.019, 0.473, 0.063, 0.486, tone(out, 0.683), Fx.paint, 12, 4, -0.127);
    for (const d of [-1, 1]) {
      k.box(0.065 * d, 0.972, -0.132, 0.046, 0.031, 0.141, cream, Fx.paint, -0.525);
      k.rod([d * 0.207, 0.826, 0.025], [d * 0.186, 0.625, -0.021], 0.013, ink, Fx.paint, 5);
      k.rod([d * 0.186, 0.625, -0.021], [d * 0.051, 0.521, -0.074], 0.013, ink, Fx.paint, 5);
    }
  }
  return { pants, skin, out, trim };
}
export function sleeve(k: Kit, d: number, colors: ReturnType<typeof uniform>) {
  const { skin, out, trim } = colors;
  const elbow: V = [0.141 * d, -0.249, 0],
    wrist: V = [0.208 * d, -0.432, -0.192];
  k.oval(0, 0, 0, 0.176, 0.188, 0.191, out, Fx.paint, 8, 5);
  k.rod([0, 0, 0], elbow, 0.081, out, Fx.paint, 8, 0.064);
  k.rod([d * 0.071, -0.134, 0], [d * 0.102, -0.165, 0], 0.081, cream, Fx.paint, 8, 0.077);
  k.oval(...elbow, 0.165, 0.158, 0.148, trim, Fx.paint, 9, 5);
  k.rod(elbow, wrist, 0.073, out, Fx.paint, 8, 0.052);
  k.rod([d * 0.201, -0.407, -0.161], wrist, 0.062, trim, Fx.paint, 7);
  k.oval(wrist[0], wrist[1] - 0.036, wrist[2] - 0.037, 0.121, 0.14, 0.13, skin, Fx.paint, 8, 4, 0.564);
  k.oval(d * 0.161, -0.436, -0.244, 0.066, 0.081, 0.066, skin, Fx.paint, 7, 4, 0.124);
}
export function leggings(k: Kit, upper: boolean, colors: ReturnType<typeof uniform>) {
  const { pants, trim } = colors;
  if (upper) {
    k.rod([0, 0, 0], [0, -0.408, 0], 0.106, pants, Fx.paint, 9, 0.079);
    k.post(0, -0.314, 0, 0.094, 0.034, trim, Fx.paint, 9, 0.096);
    k.oval(0, -0.406, 0, 0.184, 0.192, 0.188, pants, Fx.paint, 8, 5);
    k.oval(0, -0.403, -0.046, 0.181, 0.183, 0.161, trim, Fx.lacquer, 9, 6, 0, 0, 0, 0.617);
  } else {
    k.rod([0, 0, 0], [0, -0.405, 0], 0.08, pants, Fx.paint, 8, 0.064);
    k.post(0, -0.402, 0, 0.069, 0.187, cream, Fx.paint, 8, 0.081);
    for (const h of [-0.259, -0.229]) k.post(0, h, 0, 0.081, 0.016, trim, Fx.paint, 8, 0.082);
  }
}
