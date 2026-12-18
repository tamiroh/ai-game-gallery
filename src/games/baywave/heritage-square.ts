import { Fx, type Kit } from "./kit";
import { Grounds } from "./grounds";
import { walkway } from "./landscape";
import { raisedLetters } from "./raised-letters";
import type { Scenery } from "./scenery";
import { pivot } from "./turntable-drive";

const { PI } = Math,
  jade = 0x124849,
  gold = 0xe69b33,
  cream = 0xffedbb,
  carmine = 0xc83d31,
  ink = 0x12324a;
const hub = -437.137;
function stop(k: Kit) {
  k.post(0, 0, 0, 0.327, 0.151, ink, Fx.chrome, 10);
  k.post(0, 0.133, 0, 0.217, 0.826, jade, Fx.panel, 10, 0.144);
  k.post(0, 0.849, 0, 0.113, 3.481, jade, Fx.chrome, 10, 0.097);
  for (const y of [0.924, 1.242, 2.194, 2.922, 4.253]) k.post(0, y, 0, 0.15, 0.157, gold, Fx.chrome, 10);
  k.oval(0, 4.543, 0, 0.437, 0.458, 0.437, 0xffd694, Fx.lamp, 10, 6);
  k.rod([0, 3.514, -0.143], [0, 3.514, 0.143], 0.822, jade, Fx.lacquer, 28);
  k.box(0, 1.831, 0, 1.672, 1.315, 0.257, jade, Fx.lacquer);
  for (const d of [-1, 1])
    k.local(0, 0, 0, d < 0 ? PI : 0, () => {
      k.ring(0, 3.514, 0.149, 0.776, 0.036, gold, Fx.chrome, 28);
      k.rod([0, 3.514, 0.135], [0, 3.514, 0.151], 0.673, cream, Fx.lamp, 28);
      k.rod([0, 3.514, 0.153], [0, 3.514, 0.178], 0.576, carmine, Fx.lacquer, 28);
      raisedLetters(k, "21", 0, 3.514, 0.198, 0.517, cream, 1.024, Fx.lamp);
      k.box(0, 1.831, 0.136, 1.558, 1.201, 0.05, cream, Fx.porcelain);
      raisedLetters(k, "HIBIKI", 0, 2.254, 0.178, 0.16, jade, 1.344);
      raisedLetters(k, "ELECTRIC", 0, 1.991, 0.178, 0.127, carmine, 1.216);
      k.box(0, 1.723, 0.181, 1.223, 0.034, 0.032, jade);
      for (let i = -2; i <= 2; i++) {
        const c = i === 2 ? carmine : jade;
        k.rod([i * 0.299, 1.723, 0.185], [i * 0.299, 1.723, 0.203], i === 2 ? 0.097 : 0.062, c, Fx.paint, 10);
        k.rod([i * 0.299, 1.723, 0.204], [i * 0.299, 1.723, 0.208], 0.031, cream, Fx.lamp, 8);
      }
      raisedLetters(k, "FOUNDRY", 0, 1.425, 0.178, 0.128, ink, 1.209);
    });
}
function paving(g: Grounds, east: boolean) {
  const dir = east ? 1 : -1;
  const copper = east ? 0x857773 : 0xc47653;
  const edge = dir * 15.682;
  g.draw((k) => {
    k.flat(0, 0.023, 3.179, 25.741, 21.685, 0xe0b681, Fx.tile);
    for (const d of [-1, 1]) {
      k.flat(d * 12.611, 0.03, 3.23, 0.421, 21.614, copper, Fx.brick);
      for (const z of [-7.413, 13.734]) k.flat(d * 8.22, 0.031, z, 8.767, 0.484, copper, Fx.brick);
      for (const z of [-5.013, 4.372, 12.113])
        for (let i = 0; i < 9; i++)
          k.local(d * (4.771 + i * 0.862), 0, z, PI / 4, () =>
            k.flat(0, 0.038, 0, 0.472, 0.472, i % 2 ? gold : jade, Fx.porcelain),
          );
    }
  });
  walkway(
    g.s,
    [
      [g.x + edge, hub],
      [g.x, hub],
      [g.x - dir * 19.44, hub],
    ],
    4.874,
    Fx.cobble,
    copper,
    0.05,
  );
  walkway(
    g.s,
    [
      [g.x, -422.29],
      [g.x, -433.71],
      [g.x, east ? -447.98 : -444.23],
    ],
    6.514,
    Fx.cobble,
    east ? 0x63a49e : 0xd99358,
    0.064,
  );
  for (const d of [-1, 1]) {
    g.tree(10.144 * d, 8.122, east ? 6.784 : 7.734, east ? 4 : 5);
    g.planter(d * 8.82, 10.482, 6.143, 1.677, jade, true);
    g.post(12.021 * d, -5.654, jade, 0xffcb72, 4.487);
    g.planter(d * 10.081, -6.43, 2.544, 1.79, 0xaf5637, true);
    g.seat(8.318 * d, 6.072, PI);
    if (d < 0 !== east) g.sitter(d * 8.747, 6.074, PI);
  }
}
export function stationGardens(s: Scenery, eastX: number) {
  const west = new Grounds(s, pivot.x, hub);
  paving(west, false);
  for (const d of [-1, 1]) {
    const u = d * 5.336,
      v = 7.24;
    west.detail(u, v, 162, stop);
    west.solid(u, v, 1.674, 0.352, 4.732);
    west.lamp(u, v, 8.292, 0xffcc77, 0.61);
  }
  west.guest(5.553, -5.231, 0.328, 0.037, "camera");
  west.guest(6.382, -5.426, 0.407, 0.041, "admire");
  west.guest(-9.267, -4.284, -0.639);
  west.finish(449);
  const east = new Grounds(s, eastX, hub);
  paving(east, true);
  for (const d of [-1, 1]) {
    east.post(d * 5.289, 7.24, jade, 0xffd790, 4.827);
    east.planter(6.108 * d, -6.431, 3.121, 1.77, jade, true);
  }
  east.finish(449);
}
