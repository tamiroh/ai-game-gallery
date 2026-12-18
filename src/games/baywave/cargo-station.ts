import type { Grounds } from "./grounds";
import { Kit, Fx } from "./kit";
import { smooth } from "./map";
import { groundCrew } from "./ground-crew";
import { person } from "./citizens";
import { cream } from "./scenery";
import { pallet } from "./loading-yard";
import { cableSpool, dockLight, stackPallets } from "./yard-tools";
import { forklift, carriage } from "./port";

const { PI } = Math;
const gold = 0xffb338;
function gear(g: Grounds) {
  const x = -290.469;
  g.draw((k) => {
    k.flat(x, 0.026, 1373.266, 6.73, 19.22, 0x797986, Fx.concrete);
    for (const n of [-1, 1]) {
      k.flat(x + n * 3.367, 0.036, 1373.266, 0.11, 19.254, gold);
      k.flat(x, 0.036, 1373.266 + n * 9.53, 6.735, 0.12, cream);
    }
  });
  cableSpool(g, x + 0.516, 1366.84, 1.663, 3);
  for (let i = 0; i < 3; i++) stackPallets(g, x - 1.619, 1365.619 + i * 1.471, 4 + i);
  for (let j = -1; j <= 1; j++) stackPallets(g, x + j * 2.006, 1381.241, 2 + j);
  cableSpool(g, x - 1.483, 1378.382, 1.227, 2);
  groundCrew(g, x + 0.537, 1378.96, 0.87);
  dockLight(g, x - 2.677, 1373.488, 1);
}
export function cargoStation(g: Grounds) {
  gear(g);
  const x = -275.829,
    z = 1371.916;
  for (const n of [-1, 1]) {
    dockLight(g, x + n * 3.873, 1364.728, n);
    dockLight(g, n < 0 ? -269.663 : -244.671, 1382.1, -n);
    for (let j = -1; j <= 1; j++) stackPallets(g, x + j * 2.061, z + 1.257 + n * 6.535, j + n + 5);
  }
  g.draw((k) => {
    k.flat(x, 0.021, z + 1.362, 9.144, 18.412, 0x717482, Fx.concrete);
    for (const d of [-1, 1]) k.flat(x + 4.364 * d, 0.037, z + 1.362, 0.151, 18.412, gold);
    k.flat(x, 0.027, z + 1.114, 4.967, 7.103, 0x9a876d, Fx.concrete);
    k.local(x, 0.044, z, 0, () => forklift(k, false));
  });
  g.detail(x, z, 89, (k) => k.local(0.013, 0.416, -0.063, PI, () => person(k, 72662, "seated", false, "crew")));
  g.solid(x, z + 1.023, 2.031, 5.058, 3.517);
  groundCrew(g, x + 2.231, z + 2.451, 1.578);
  const k = new Kit();
  carriage(k);
  k.local(0, 0.304, 2.495, 0, () => pallet(k, 4));
  const forks = g.s.view.mesh(k);
  forks.position.set(x, 0.044, z);
  return (time: number) => {
    forks.visible = forks.position.distanceToSquared(g.s.view.camera.position) < 228 ** 2;
    if (!forks.visible) return;
    const t = time % 16;
    forks.position.y = 0.044 + 1.391 * smooth(1.419, 6.538, t) * smooth(15.369, 10.219, t);
  };
}
