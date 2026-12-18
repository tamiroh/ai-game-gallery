import { type Scenery } from "./scenery";
import { type Park, parks } from "./garden-plan";
import { type Point } from "./map";
import { parkOak } from "./park-oak";
import { parkPicnic } from "./park-lawns";
import { fountainBorders } from "./fountain-borders";
import { gardenFountain } from "./garden-fountain";
import { gardenLoop } from "./garden-loop";
import { gardenSpray, sprayGeometry } from "./garden-spray";
import { Grounds } from "./grounds";
import { skyGlobe } from "./sky-globe";
import { operaClock } from "./opera-clocks";
import { hummingbird } from "./hummingbird";
import { saxGarden } from "./sax-garden";
import { castleFountain } from "./castle-fountain";
import { windroseStatue } from "./windrose-statue";

function centerpiece(g: Grounds, p: Park) {
  switch (p.name) {
    case "Sky":
      return skyGlobe(g);
    case "Sun":
      return operaClock(g, true);
    case "Moon":
      return operaClock(g, false);
    case "Hummingbird":
      return hummingbird(g);
    case "Swing":
      return saxGarden(g);
    case "Castle":
      return castleFountain(g);
    case "Windrose":
      return windroseStatue(g);
  }
}

export function publicGardens(s: Scenery) {
  const mist = sprayGeometry();
  const updates = parks.map((p, index) => {
    const q = s.city.courtyards.find((c) => c.park && c.x === p.x && c.z === p.z)!;
    const g = new Grounds(s, q.x, q.z);
    const route = gardenLoop(g, q, p);
    gardenFountain(g, p);
    const spray = gardenSpray(g, p, mist);
    const sculpture = centerpiece(g, p);
    fountainBorders(g, p);
    parkPicnic(g, p);
    const oak = parkOak(g, p, index);
    route.populate();
    g.finish(936);
    return (time: number, hour: number, player: Point, dt: number) => {
      oak?.(time, player, dt);
      spray(time);
      sculpture?.(time, hour);
    };
  });
  return (time: number, hour: number, player: Point, dt: number) => {
    for (const update of updates) update(time, hour, player, dt);
  };
}
