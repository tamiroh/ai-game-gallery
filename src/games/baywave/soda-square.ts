import { driveIn } from "./drive-in";
import { jukeboxPlayer } from "./jukebox";
import { interior, windshields } from "./roadster-cabin";
import { type Point } from "./map";
import { carhop } from "./carhop";
import { roadster } from "./tailfins";
import { Grounds } from "./grounds";
import type { Scenery } from "./scenery";
import { sodaSquare } from "./soda-sites";
import { dispenser } from "./soft-serve";
import { boothSeats } from "./diner-booth";
import { sodaFountain } from "./soda-fountain";
import { dinerShell } from "./swirl-diner";

export function sodaCourt(s: Scenery) {
  const g = new Grounds(s, sodaSquare.x, sodaSquare.z);
  for (const d of [-1, 1]) {
    const c = d < 0 ? 0xfd5778 : 0x2dc7bb;
    g.detail(
      -13.291,
      5.683 * d,
      158,
      (k) =>
        k.local(0, 0.045, 0, 0, () => {
          roadster(k, c);
          interior(k, c, d);
        }),
      Math.PI * 0.5 * d,
    );
    g.solid(-13.291, 5.683 * d, 6.012, 2.32, 1.552);
  }
  windshields(g);
  g.solid(-13.326, -4.233, 1.289, 0.571, 1.161);
  dinerShell(g);
  sodaFountain(g);
  boothSeats(g);
  const single = jukeboxPlayer(g);
  driveIn(g);
  g.finish(534);
  const cones = dispenser(s.view),
    skater = carhop(s);
  return (t: number, p: Point) => {
    cones(t);
    single(t);
    return skater(t, p);
  };
}
