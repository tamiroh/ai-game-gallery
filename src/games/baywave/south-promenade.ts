import { festivalEdge } from "./festival-edge";
import type { Progress } from "./districts";
import { festivalSweets } from "./festival-sweets";
import { wagasa } from "./wagasa";
import { wagasaWalk } from "./wagasa-walk";
import { guardian } from "./lion-gate";
import { cargoStation } from "./cargo-station";
import { rescueYard } from "./rescue-yard";
import { rescueLanding } from "./rescue-pier";
import { windlass } from "./windlass";
import { Grounds } from "./grounds";
import { Fx } from "./kit";
import { walkway } from "./landscape";
import { quayWalk } from "./quay-walk";
import type { Scenery } from "./scenery";

const { PI } = Math;
const shore = 1387.613;
const ochre = 0xbe8a5d,
  sand = 0xdbae78,
  slate = 0x757780,
  clay = 0xb76b52;
function paths(s: Scenery) {
  quayWalk(s, -277.677, 1398, 123.216, PI, 91);
  for (let i = 0; i < 2; i++) quayWalk(s, -157.893 + i * 92.1, 1398, 92.1, PI, 92 + i);
  walkway(
    s,
    [
      [-339.319, shore],
      [-284, shore],
      [-210, shore],
      [-152, shore],
      [-96, shore],
      [-42, shore],
      [7.114, 1388],
    ],
    5.777,
    Fx.cobble,
    ochre,
    0.067,
  );
  for (const x of [-284, -239.07, -210, -162.005, -125.315, -96, -66.685, -42]) {
    walkway(
      s,
      [
        [x, 1362.441],
        [x, 1376.171],
        [x, shore],
      ],
      x === -210 || x === -96 ? 5.318 : 3.849,
      Fx.cobble,
      x < -152 ? slate : clay,
      0.058,
    );
  }
  const g = new Grounds(s, 0, shore);
  for (const [u, v] of [
    [-341, -189.414],
    [-189.414, -28.992],
  ]) {
    const x = (u + v) * 0.5;
    g.draw((k) => {
      k.flat(x, 0.019, 5.432, v - u, 4.336, 0xc5a188, Fx.tile);
      k.flat(x, 0.076, 3.663, v - u, 0.114, sand);
      k.flat(x, 0.037, 7.431, v - u, 0.135, 0x185563, Fx.porcelain);
    });
    s.flush(448);
  }
}
export async function southPromenade(s: Scenery, progress: Progress) {
  paths(s);
  const g = new Grounds(s, 0, 0);
  windlass(g);
  const cargo = cargoStation(g);
  g.finish(317);
  await progress();
  const shades = wagasa(s);
  const cross = 1379.979;
  walkway(
    s,
    [
      [-162.005, cross],
      [-143.66, cross],
      [-96, cross],
      [-66.685, cross],
      [-42, cross],
    ],
    3.01,
    Fx.cobble,
    0xd09263,
    0.083,
  );
  wagasaWalk(s, shades);
  festivalSweets(s, shades);
  shades.finish();
  await progress();
  festivalEdge(s);
  const lion = guardian(s);
  await progress();
  const ladder = rescueYard(s);
  const vessel = rescueLanding(s);
  return (time: number) => {
    cargo(time);
    lion(time);
    ladder(time);
    vessel(time);
  };
}
