import { smooth } from "./map";
export const liftBase = { z: -2.893, y: 3.347 };
export const lengths = [8.662, 7.536, 6.628];
export function ladderPose(time: number) {
  const t = time % 32;
  const lift = smooth(0.453, 9.671, t) * smooth(31.731, 21.159, t);
  const extend = smooth(4.417, 12.618, t) * smooth(29.913, 21.213, t);
  const pan = -0.641 * smooth(4.975, 12.49, t) + 1.282 * smooth(12.933, 20.284, t) - 0.641 * smooth(21.151, 28.513, t);
  const tilt = 0.16 + 0.891 * lift + 0.136 * smooth(12.318, 16.064, t) * smooth(21.278, 16.892, t);
  const inner = 2.441 + 10.473 * extend;
  const middle = 1.448 + 5.397 * extend;
  return { pan, tilt, inner, middle, tip: inner + lengths[2] };
}
