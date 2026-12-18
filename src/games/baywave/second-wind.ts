import { instrumentLane } from "./music-rug";
import { scoreShelves } from "./score-shelves";
import { worktables } from "./music-repairs";
import { swingMural } from "./swing-mural";
import { windowCases } from "./wind-window";
import { musicFront } from "./music-front";
import { Grounds } from "./grounds";
import type { Scenery } from "./scenery";
import { Fx, type Kit } from "./kit";
import { rollPiano } from "./pianola";
import { workshop } from "./walnut-case";
import { musicShop } from "./tide-swing";

const { PI } = Math;
const { pine, walnut, gold } = workshop;
function shell(k: Kit) {
  k.flat(0, 0.016, 0, 15.384, 11.626, pine, Fx.tile);
  k.flat(0, 0.021, 0, 15.18, 11.462, gold, Fx.tile);
  k.flat(0, 0.026, 0, 14.974, 11.24, 0xb86f43, Fx.woodgrain);
  k.box(0, 2.137, -5.59, 15.366, 4.274, 0.284, walnut, Fx.woodgrain);
  k.box(0, 1.675, -5.431, 4.37, 3.243, 0.049, pine, Fx.panel);
}
export function secondWind(s: Scenery) {
  const g = new Grounds(s, musicShop.x, musicShop.z);
  g.draw((k) => k.local(0, 0, 0, PI / 2, () => shell(k)));
  g.solid(-5.59, 0, 0.284, 15.366, 4.274);
  musicFront(g);
  instrumentLane(g);
  g.detail(0, 0, 97, windowCases, PI / 2);
  g.detail(-5.734, 0, 104, swingMural, -PI * 0.5);
  g.detail(0, 0, 87, worktables, PI / 2);
  g.detail(0, 0, 79, scoreShelves, PI * 0.5);
  for (const d of [-1, 1]) g.solid(3.655, d * 4.92, 0.515, 4.402, 2.663);
  g.solid(-3.319, -4.68, 0.999, 4.612, 1.361);
  g.solid(-4.389, 4.68, 1.038, 4.612, 1.547);
  g.solid(-4.184, -4.68, 0.578, 0.598, 1.812);
  g.lamp(-6.884, 0, 7.483, 0xffbe83, 0.436);
  const update = rollPiano(g);
  g.lamp(-2.797, 0, 7.862, 0xffc079, 0.636);
  g.finish(574);
  return update;
}
