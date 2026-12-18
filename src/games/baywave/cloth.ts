import { Fx, tone, type Kit } from "./kit";
export function drying(k: Kit, x: number, top: number, z: number, w: number, h: number, dye: number, shirt = false) {
  const seam = (u: number, v: number) => 0.024 * Math.sin(19 * u + x + v * 0.73) + 0.014 * Math.cos(13 * u + v * 0.22);
  const heights = shirt ? [0, 0.108, 0.267, 0.309, 0.641, 0.903, 1] : [0, 0.259, 0.563, 0.913, 1];
  const n = heights.length - 1;
  k.sheet(
    5,
    n,
    (a, b) => {
      const v = heights[Math.round(n * b)];
      const span = shirt ? (v < 0.05 ? 0.717 : v < 0.28 ? 1.52 : v < 0.43 ? 0.945 : 1) : 1;
      const sag = shirt ? Math.abs(a - 0.5) * 0.119 * v * (1 - v) : 0.018 * Math.sin(a * Math.PI);
      return [x + (a - 0.5) * span * w, top - h * v - sag, z + seam(a, v) + 0.096 * v * v];
    },
    (u, v) => tone(dye, (v > 0.96 ? 0.712 : 0.987) - 0.052 * Math.sin(16.7 * u + x)),
    Fx.wash,
    2,
    1,
    h,
  );
}
export function bannerCloth(k: Kit, x: number, y: number, z: number, w: number, h: number, c: number) {
  k.sheet(
    6,
    2,
    (u, v) => [x + u * w, y + h * (v - 0.5) - u * u * h * 0.072, z + Math.sin(9 * u + 0.51 * v) * u * 0.064 * h],
    () => c,
    Fx.flag,
    2,
    Math.min(1, w * 0.672),
  );
}
