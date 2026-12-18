import { kiosk, table, strings } from "./quayside";
import { quayWalk } from "./quay-walk";
import { cableSpool, dockLight, oxygen, liftingStore, stackPallets } from "./yard-tools";
import { groundCrew } from "./ground-crew";
import { cone } from "./apron";
import { lifering } from "./portside";
import { person } from "./citizens";
import { Grounds } from "./grounds";
import { Fx } from "./kit";
import { cream, type Scenery } from "./scenery";

const { PI } = Math;
const green = 0x197467,
  navy = 0x1c4e65,
  honey = 0xffb829,
  red = 0xe14929;
export function boatCanteen(s: Scenery) {
  quayWalk(s, -310.41, 994, 61.438, 0, 517);
  const g = new Grounds(s, -315.483, 1017.431);
  for (const d of [-1, 1]) {
    const x = d * 8.138;
    const a = (-d * PI) / 2;
    kiosk(g, x, 5.303, PI, d < 0 ? 202 : 62, d < 0 ? red : green, d < 0 ? 11 : 2);
    for (const n of [-1, 1]) {
      g.tree(x + 3.666 * n, -2.272, 6.031, d > 0 ? 1 : 0);
      g.tree(x + 3.666 * n, 1.675, 5.271, 2);
      g.planter(x + 3.666 * n, -0.218, 1.519, 7.956, 0xb67c53, true);
      g.post(x + 3.666 * n, -5.548, navy);
      g.post(x + 3.666 * n, 4.515, green);
    }
    for (const [j, c] of (d > 0 ? [honey, green] : [navy, red]).entries()) {
      const z = -6.473 + j * 5.744;
      table(g, x, z, c, a);
      g.detail(x, z, 87, (k) => k.local(0, -0.274, 1.019, 0, () => person(k, d > 0 ? 371 + j : 31 + j, "seated")));
    }
    g.guest(x + 1.31 * d, 3.09, PI);
    g.seat(x, -10.876, PI);
    g.sitter(x, -10.876, PI);
    g.draw((k) => {
      k.flat(x, 0.02, -2.119, 9.066, 20.611, 0xa57148, Fx.deck);
      for (const j of [-1, 1]) {
        k.flat(x + j * 4.531, 0.029, -2.119, 0.104, 20.675, honey);
        strings(k, { x: x + j * 3.666, z: -5.548 }, { x: x + j * 3.666, z: 4.515 }, 4.421, 1.029, red);
      }
      strings(k, { x: x + 3.666, z: 4.515 }, { x: x - 3.666, z: 4.515 }, 4.372, 0.483, honey, true);
    });
  }
  g.guest(-12.521, 9.717, 3.54, 0.023, "camera");
  g.guest(4.861, 11.218, 2.87, 0.023, "admire");
  g.finish(338);
}
function craneRoad(g: Grounds, z: number, id: number) {
  g.draw((k) => {
    for (const d of [-1, 1]) {
      const x = -327 + 10.22 * d;
      k.flat(x, 0.016, z, 3.693, 32.825, 0x787375, Fx.concrete);
      for (const n of [-1, 1]) {
        k.flat(x + n * 1.566, 0.024, z, 0.188, 32.884, 0x173048, Fx.panel);
        k.flat(x + n * 1.566, 0.027, z, 0.088, 32.869, 0xabb5bb, Fx.chrome);
        k.flat(x + n * 1.78, 0.026, z, 0.077, 32.816, honey);
        for (let j = -7; j <= 7; j++) {
          const u = x + n * 0.874,
            v = z + j * 2.155;
          k.flat(u, 0.029, v, 1.561, 0.452, honey);
          k.flat(u, 0.034, v, 0.411, 0.463, navy);
        }
      }
    }
    k.flat(-326.71, 0.021, z, 2.658, 12.393, 0x847b74, Fx.concrete);
    for (const n of [-1, 1]) {
      k.flat(-326.71 + n * 1.416, 0.027, z, 0.141, 12.568, honey);
      k.flat(-326.71, 0.031, z + n * 6.249, 2.925, 0.148, honey);
    }
  });
  for (const d of [-1, 1]) {
    const x = -326.71 + d * 2.71;
    cone(g, x, z + d * 6.327);
  }
  groundCrew(g, -323.24, z - 3.761, 2.456);
  g.guest(-334.823, z + 3.034, -1.091, 0.027, id === 1 ? "camera" : "admire");
}
export function workingDock(s: Scenery) {
  const g = new Grounds(s, 0, 0);
  liftingStore(g, -306.144, 1082.59);
  groundCrew(g, -309.578, 1065.11, 0.135);
  groundCrew(g, -310.614, 1039.915, -0.382);
  for (const [x, z, r, i] of [
    [-326.318, 1081.198, 1.97, 0],
    [-321.963, 1081.198, 1.851, 2],
    [-326.198, 1086.419, 1.613, 3],
    [-323.118, 1090.301, 1.192, 4],
  ])
    cableSpool(g, x, z, r, i);
  oxygen(g, -302.813, 1063.377);
  stackPallets(g, -307.094, 1038.363, 1);
  for (const [i, z] of [1118, 1196, 1287].entries()) craneRoad(g, z, i);
  for (const z of [1026.12, 1057.683, 1090.119, 1135.74, 1178.617, 1216.258, 1255.981, 1305.046, 1343.41, 1373.62]) {
    dockLight(g, -335.311, z, 1);
    g.detail(-341.395, z, 116, (k) => lifering(k, 0, 1.015, 0, 0.405), PI / 2);
    g.solid(-341.399, z, 0.416, 1.011, 1.447);
  }
  for (const z of [1041.443, 1061.758, 1102.445, 1148.571, 1184.416, 1228.873, 1263.664, 1300.666, 1345.67, 1375.871])
    dockLight(g, -300.319, z, -1);
  for (const [i, z] of [1130.5, 1179.951, 1212.254, 1236.413, 1250.801, 1274.061, 1310.072, 1337.318].entries()) {
    const x = i % 2 ? -305.764 : -302.517;
    for (let k = 0; k < 3; k++) stackPallets(g, x - 1.938 * k, z, k + i);
    if (i % 3 === 0) groundCrew(g, x - 2.187, z - 1.714, PI);
    else if (i % 3 === 1) cableSpool(g, x - 6.993, z, 1.29, i);
  }
  g.draw((k) => {
    for (const z of [1142, 1171, 1223, 1261, 1319, 1346]) {
      k.flat(-314, 0.019, z, 26.064, 12.131, 0x726876, Fx.concrete);
      for (const d of [-1, 1]) {
        k.flat(-314, 0.023, z + 5.967 * d, 25.966, 0.147, cream);
        k.flat(-314 + 12.947 * d, 0.024, z, 0.129, 11.949, honey);
      }
    }
  });
  g.finish(429);
}
