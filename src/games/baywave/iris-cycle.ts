import { smooth } from "./map";

export const peacockPool = { x: 1840.617, z: 41.472 };
export function flourish(t: number, row = 0) {
  const a = (((t % 32) + 32) % 32) - 0.354 * row;
  const rise = smooth(2.671, 6.856, a);
  const fall = smooth(23.787, 27.957, a);
  const spread = smooth(3.69, 8.197, a) - smooth(22.436, 26.862, a);
  const glow = smooth(5.48, 8.72, a) - smooth(21.873, 25.977, a);
  return { spread, glow, rise: rise - fall };
}
