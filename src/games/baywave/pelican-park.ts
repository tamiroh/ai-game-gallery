import type { Simulation } from "./simulation";
import { Grounds } from "./grounds";
import type { Scenery } from "./scenery";
import { pelican } from "./pelican-line";
import { trains } from "./pelican-cars";
import { rails } from "./pelican-rail";
import { trestle } from "./pelican-piers";
import { pelicanFountain } from "./pelican-pool";
import { coastGrounds } from "./pelican-trees";
import { flightGifts } from "./flight-gifts";
import { pelicanPaths } from "./pelican-avenue";
import { stationHouse } from "./pelican-station";
import { enclosure } from "./pelican-fence";

export function pelicanPark(s: Scenery) {
  const g = new Grounds(s, pelican.x, pelican.z);
  pelicanPaths(s);
  flightGifts(s);
  rails(g);
  trestle(g);
  enclosure(g);
  const gates = stationHouse(g);
  g.finish(971);
  const flock = pelicanFountain(s);
  coastGrounds(s);
  const fleet = trains(s, gates);
  return (sim: Simulation, time: number) => {
    fleet(sim, time);
    flock(time);
  };
}
