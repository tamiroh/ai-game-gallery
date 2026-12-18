import { Fx, tone, type Kit, type V } from "./kit";
import { TAU } from "./map";
import { cream, iron } from "./scenery";

const stitch = 0xb83032;
const salt = 0xfff6df;
export function leatherBall(k: Kit, x: number, y: number, z: number, r: number, stitches = false) {
  k.oval(x, y, z, r * 2, r * 2, r * 2, salt, Fx.white, stitches ? 18 : 10, stitches ? 12 : 7);
  const seam = (t: number, d = 0): V => {
    const b = 0.741 * Math.cos(2 * t) + d;
    return [x + r * Math.cos(b) * Math.sin(t), y + r * Math.cos(b) * Math.cos(t), z + r * Math.sin(b)];
  };
  const n = stitches ? 64 : 26;
  for (let j = 0; j < n; j++) {
    const t = (TAU * j) / n;
    k.rod(
      seam(t),
      seam(t + TAU / n),
      r * (stitches ? 0.023 : 0.061),
      stitches ? 0xbd7248 : stitch,
      Fx.paint,
      4,
      r * (stitches ? 0.023 : 0.061),
      false,
    );
    if (stitches)
      for (const d of [-1, 1])
        k.rod(seam(t), seam(t + 0.055, 0.096 * d), 0.025 * r, stitch, Fx.paint, 4, 0.017 * r, false);
  }
}

export function slugger(k: Kit, wood: number, grip: number, trim: number) {
  k.post(0, -0.094, 0, 0.032, 0.023, iron, Fx.rubber, 10, 0.037);
  k.post(0, -0.072, 0, 0.022, 0.316, grip, Fx.rubber, 10, 0.019);
  for (let i = 0; i < 9; i++) k.post(0, -0.052 + i * 0.034, 0, 0.022, 0.006, trim, Fx.paint, 9);
  k.post(0, 0.224, 0, 0.021, 0.353, wood, Fx.paint, 11, 0.046);
  k.post(0, 0.515, 0, 0.044, 0.261, wood, Fx.paint, 11, 0.047);
  k.post(0, 0.49, 0, 0.042, 0.021, trim, Fx.paint, 11);
  k.post(0, 0.528, 0, 0.046, 0.012, grip, Fx.paint, 11);
  k.post(0, 0.775, 0, 0.047, 0.018, wood, Fx.paint, 11, 0.039);
  k.post(0, 0.794, 0, 0.031, 0.001, tone(wood, 0.68), Fx.paint, 11);
}

export function cap(k: Kit, c: number, helmet = false) {
  k.oval(0, 0, 0, 0.466, 0.303, 0.47, c, helmet ? Fx.lacquer : Fx.paint, 14, 9, 0, 0, 0, 0.712);
  k.oval(0, -0.056, -0.232, 0.424, 0.042, 0.342, iron, Fx.paint, 11, 5, 0.067);
  k.oval(0, -0.043, -0.229, 0.43, 0.052, 0.358, c, Fx.paint, 12, 5, 0.067);
  k.oval(0, 0.149, 0, 0.061, 0.03, 0.064, salt, Fx.paint, 7, 4);
  k.box(0, 0.032, -0.235, 0.071, 0.077, 0.013, salt);
  for (const d of [-1, 1]) {
    k.box(0.029 * d, 0.03, -0.243, 0.011, 0.061, 0.007, c);
    k.box(0, 0.055 * d + 0.03, -0.237, 0.115, 0.017, 0.015, salt);
    if (helmet) {
      k.oval(0.197 * d, -0.127, 0.035, 0.059, 0.222, 0.169, c, Fx.lacquer, 9, 6, 0.154);
      k.oval(0.226 * d, -0.16, 0.018, 0.022, 0.057, 0.057, iron, Fx.paint, 7, 5);
    } else {
      k.oval(0.135 * d, 0.082, -0.162, 0.019, 0.017, 0.019, iron, Fx.paint, 5, 3);
    }
  }
}
export function mitt(k: Kit, leather: number) {
  const dark = tone(leather, 0.648);
  k.oval(0, 0, 0, 0.294, 0.294, 0.192, leather, Fx.paint, 9, 6, 0, 0, 0, 0.667);
  k.oval(0, 0.007, -0.072, 0.218, 0.225, 0.066, dark, Fx.paint, 9, 6);
  for (let i = -2; i <= 2; i++) {
    const a: V = [i * 0.052, 0.012, 0.003],
      b: V = [i * 0.075, 0.188 - 0.013 * i * i, -0.077];
    k.rod(a, b, 0.051, leather, Fx.paint, 7, 0.042);
    k.oval(b[0], b[1], b[2], 0.081, 0.081, 0.081, leather, Fx.paint, 7, 4);
    k.rod([i * 0.071, b[1] - 0.026, -0.047], [i * 0.071 + 0.034, b[1] - 0.029, -0.097], 0.013, dark, Fx.paint, 6);
  }
  k.box(0, -0.081, 0.095, 0.182, 0.055, 0.018, iron);
  k.box(0, -0.081, 0.108, 0.081, 0.021, 0.012, cream);
}
export function chalk(k: Kit, y: number) {
  for (const side of [-1, 1]) {
    for (const d of [-1, 1]) {
      k.flat(side * 0.998, y, 1.073 * d, 1.329, 0.057, salt);
      k.flat(side * 0.998 + d * 0.636, y - 0.001, 0, 0.057, 2.101, salt);
    }
  }
  k.flat(0, y + 0.009, -0.143, 0.497, 0.277, salt);
  k.tri([-0.2485, y + 0.009, -0.0045], [0, y + 0.009, 0.244], [0.2485, y + 0.009, -0.0045], salt);
}
