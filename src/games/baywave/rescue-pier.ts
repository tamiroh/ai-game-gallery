import { salutePier } from "./salute-pier";
import { deckCrew } from "./deck-crew";
import { monitors } from "./fire-monitor";
import { Grounds } from "./grounds";
import { Fx } from "./kit";
import { fireboatBridge } from "./fireboat-bridge";
import { bridgeRoom } from "./akebono";
import { fireboatHull } from "./fireboat-hull";
import { fireboat, rescuePier } from "./map";
import type { Scenery } from "./scenery";
import { walkway } from "./landscape";

export function rescueLanding(s: Scenery) {
  const g = new Grounds(s, 0, 0);
  for (const { x, z, w, d } of rescuePier) {
    g.draw((k) => k.box(x, -0.157, z, w, 0.356, d, 0xb37a54, Fx.deck));
    const nx = Math.floor(w / 5.9),
      nz = Math.floor(d / 5.9);
    for (let i = 0; i < nx; i++)
      for (let j = 0; j < nz; j++) {
        const a = x + (w - 2.076) * (i / (nx - 1) - 0.5),
          b = z + (d - 2.053) * (j / (nz - 1) - 0.5);
        g.draw((k) => {
          k.post(a, -3.337, b, 0.463, 3.163, 0x58433d, Fx.bark, 9);
          k.post(a, -1.041, b, 0.518, 0.177, 0x283147, Fx.chrome, 9);
          k.post(a, -0.716, b, 0.521, 0.149, 0x283147, Fx.chrome, 9);
        });
      }
  }
  walkway(
    s,
    [
      [fireboat.x, 1387.613],
      [fireboat.x, 1418.1],
      [fireboat.x, 1441.852],
    ],
    5.348,
    Fx.deck,
    0xd79457,
    0.062,
  );
  walkway(
    s,
    [
      [-242.471, 1441.852],
      [-210, 1441.852],
      [-177.611, 1441.852],
    ],
    5.528,
    Fx.deck,
    0xdb9b66,
    0.057,
  );
  g.finish(562);
  salutePier(s);
  const b = new Grounds(s, fireboat.x, fireboat.z);
  fireboatHull(b);
  b.s.flush(565);
  bridgeRoom(b);
  deckCrew(b);
  const scan = fireboatBridge(b);
  const pump = monitors(b);
  b.finish(399);
  return (time: number) => {
    scan(time);
    pump(time);
  };
}
