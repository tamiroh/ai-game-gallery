import { Grounds } from "./grounds";
import { shipHelm } from "./helm";
import { lumina } from "./map";
import { oceanSalon } from "./ocean-salon";
import { linerBridge } from "./liner-bridge";
import { linerHull } from "./liner-hull";
import { sunDeck } from "./sun-deck";
import type { Scenery } from "./scenery";

export function oceanLiner(s: Scenery) {
  const g = new Grounds(s, lumina.x, lumina.z);
  linerHull(g);
  linerBridge(g);
  shipHelm(g);
  sunDeck(g);
  for (const z of lumina.ramps) {
    s.city.promenade(g.x - 7.021, g.z + z, 566, g.z + z, 2.259);
  }
  for (const x of [g.x - 7.021, g.x, g.x + 7.021]) s.city.promenade(x, g.z - 18, x, g.z + 17, 1.846);
  const disc = oceanSalon(g);
  g.finish(841);
  return disc;
}
