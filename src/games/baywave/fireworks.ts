import { wharf } from "./map";
import type { V } from "./kit";

export const showDuration = 32;
const gold: V = [1, 0.519, 0.089],
  rose: V = [1, 0.037, 0.272],
  white: V = [1, 0.799, 0.536],
  tea: V = [0.061, 1, 0.637],
  blue: V = [0.116, 0.342, 1],
  violet: V = [0.639, 0.076, 1],
  peach: V = [1, 0.229, 0.116],
  ice: V = [0.214, 0.824, 1];
export const launchSites = [
  [-47, 1603],
  [-37, 1572],
  [-9, 1616],
  [18, 1580],
  [43, 1588],
].map(([dx, z]) => ({ x: wharf.x + dx, z }));
export type Shape = "peony" | "ring" | "willow" | "sakura" | "star" | "palm" | "heart";
function shell(time: number, barge: number, y: number, r: number, shape: Shape, petal: V, center: V) {
  const { x, z } = launchSites[barge];
  const delay = Math.hypot(wharf.x - x, z - wharf.z, y) / 343;
  const burst = time - delay;
  const pan = (wharf.x - x) * 0.0148;
  const rise = 0.844 + y * 0.0076;
  return { time, x, z, y, r, shape, petal, center, delay, burst, pan, rise };
}
export const skyScore = [
  shell(1.3, 4, 43, 32, "peony", rose, gold),
  shell(3.66, 0, 51, 39, "sakura", tea, violet),
  shell(5.919, 3, 41, 32, "ring", blue, gold),
  shell(6.221, 2, 73, 48, "willow", gold, rose),
  shell(6.518, 1, 29, 25, "peony", rose, tea),

  shell(9.197, 1, 36, 33, "palm", blue, ice),
  shell(9.519, 4, 42, 37, "palm", violet, rose),
  shell(11.13, 2, 67, 48, "star", gold, blue),
  shell(13.078, 3, 32, 28, "peony", white, ice),
  shell(14.18, 0, 67, 42, "ring", violet, tea),
  shell(14.748, 4, 62, 38, "sakura", rose, white),

  shell(17.252, 2, 66, 56, "heart", rose, peach),
  shell(19.542, 4, 53, 39, "willow", gold, tea),
  shell(20.051, 0, 58, 46, "willow", gold, blue),
  shell(21.78, 3, 42, 32, "sakura", peach, white),
  shell(22.016, 1, 32, 22, "ring", rose, tea),
  shell(22.471, 2, 91, 31, "peony", blue, violet),

  shell(24.669, 0, 32, 21, "palm", rose, peach),
  shell(24.873, 1, 45, 27, "palm", peach, gold),
  shell(25.066, 2, 68, 37, "palm", gold, white),
  shell(25.257, 3, 49, 29, "palm", tea, white),
  shell(25.451, 4, 35, 24, "palm", blue, ice),
  shell(27.513, 0, 54, 36, "sakura", blue, gold),
  shell(27.713, 4, 55, 39, "sakura", rose, gold),
  shell(28.587, 2, 85, 58, "willow", gold, white),
  shell(29.231, 1, 41, 31, "ring", violet, white),
  shell(29.408, 3, 39, 25, "star", tea, white),
  shell(29.784, 4, 58, 34, "willow", gold, peach),
  shell(29.966, 0, 64, 37, "willow", gold, rose),
];
export type Shell = (typeof skyScore)[number];
