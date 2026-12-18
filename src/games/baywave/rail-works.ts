import { railGarden } from "./rail-garden";
import { railSidings } from "./rail-sidings";
import { modelPort } from "./model-port";
import { Grounds } from "./grounds";
import { portHalls } from "./map";
import type { Scenery } from "./scenery";
import { portCoach } from "./port-coach";
import { signalBox } from "./arm-signals";
import { locomotive } from "./locomotive";
import { Vapour } from "./steam";
import { Fx, Kit } from "./kit";
import { raisedLetters } from "./raised-letters";
import { groundCrew } from "./ground-crew";
import { cone } from "./apron";
import { flyer } from "./architecture";
import { cream, iron } from "./scenery";

const { PI, sin, cos } = Math;
const teal = 0x164e48,
  gold = 0xd68f36,
  cedar = 0x924927,
  brick = 0xbc3926,
  lamp = 0xffcf91;
function dial(k: Kit) {
  k.rod([0, 0, -0.167], [0, 0, 0.024], 1.263, gold, Fx.chrome, 26);
  k.rod([0, 0, 0.016], [0, 0, 0.081], 1.134, cream, Fx.porcelain, 26);
  for (let j = 0; j < 12; j++) {
    const a = (PI * j) / 6;
    k.box(0.918 * sin(a), 0.918 * cos(a), 0.109, 0.079, j % 3 === 0 ? 0.313 : 0.19, 0.084, teal, Fx.paint, 0, 0, -a);
  }
  k.rod([0, 0, 0.13], [0, 0, 0.233], 0.091, iron, Fx.chrome, 8);
}
function stationClock(g: Grounds, x: number, z: number) {
  const k = new Kit();
  dial(k);
  const view = g.s.view,
    clock = view.mesh(k);
  clock.scale.setScalar(0.584);
  clock.position.set(g.x + x, 3.124, g.z + z + 3.864);
  const hands = [0, 1].map((j) => {
    k.rod(
      [0, 0, 0.139 + j * 0.055],
      [0, j ? 0.866 : 0.639, 0.139 + j * 0.055],
      j ? 0.046 : 0.07,
      j ? brick : iron,
      Fx.paint,
      6,
      0.03,
    );
    const hand = view.mesh(k);
    clock.add(hand);
    return hand;
  });
  return (hour: number) => {
    hands[0].rotation.z = (-hour * PI) / 6;
    hands[1].rotation.z = -hour * PI * 2;
  };
}
function station(g: Grounds) {
  const x = -12.146,
    z = -18.441;
  g.draw((k) =>
    k.local(x, 0, z, 0, () => {
      k.flat(0, 0.031, 4.187, 15.381, 16.929, 0xb67442, Fx.deck);
      k.box(0, 1.187, -1.481, 12.596, 2.354, 3.278, cedar, Fx.woodgrain);
      k.box(0, 2.926, -2.129, 12.609, 1.281, 1.383, teal, Fx.woodgrain);
      k.box(0, 1.748, 0.042, 12.646, 0.961, 0.312, cream, Fx.siding);
      k.box(0, 3.561, 0, 13.311, 0.29, 6.396, teal, Fx.panel);
      for (const d of [-1, 1]) {
        k.box(0, 4.397, 1.707 * d, 13.71, 0.241, 3.896, teal, Fx.roof, 0.373 * d);
        k.box(0, 3.717, 3.494 * d, 13.812, 0.393, 0.227, cedar, Fx.panel);
        k.box(0, 3.621, 3.641 * d, 13.769, 0.142, 0.111, gold, Fx.chrome);
        k.box(6.041 * d, 1.876, 3.02, 0.406, 3.706, 0.379, cedar, Fx.woodgrain);
        k.box(6.041 * d, 0.427, 3.02, 0.581, 0.831, 0.597, teal);
        k.box(6.043 * d, 3.477, 3.029, 0.752, 0.447, 0.774, teal);
        k.rod([6.043 * d, 2.485, 3.037], [4.871 * d, 3.673, 3.037], 0.154, cedar, Fx.woodgrain, 7);
        k.box(3.738 * d, 2.907, 3.048, 3.37, 0.762, 0.239, teal, Fx.panel);
        k.local(3.738 * d, 2.91, 3.204, 0, () =>
          raisedLetters(k, d > 0 ? "EAST" : "WEST", 0, 0, 0, 0.46, cream, 1.19, Fx.lamp),
        );
        k.local(6.33 * d, 0, 0, (d * PI) / 2, () => {
          k.box(0, 3.73, 0, 6.882, 0.277, 0.292, cedar, Fx.panel);
          k.tri([-3.296, 3.746, 0], [3.296, 3.746, 0], [0, 5.046, 0], teal, Fx.siding);
        });
        for (const i of [-1, 1]) k.post(3.76 * d + i, 3.13, 3.072, 0.036, 0.432, gold, Fx.chrome, 6);
        g.solid(x + 6.04 * d, z + 3.027, 0.583, 0.586, 3.471);
      }
      k.box(0, 2.856, 0.216, 12.673, 1.388, 0.379, teal, Fx.woodgrain);
      k.box(0, 4.808, 3.137, 8.861, 1.731, 0.441, teal);
      k.box(0, 5.666, 3.206, 9.298, 0.147, 0.84, gold, Fx.chrome);
      raisedLetters(k, "BAY STATION", 0, 4.806, 3.429, 0.679, cream, 1.093, Fx.lamp);
    }),
  );
  g.solid(x, z - 1.061, 12.643, 4.541, 3.981);
  g.detail(x, z, 144, (k) => {
    k.box(0, 3.557, 3.469, 0.271, 0.226, 0.731, iron);
    for (const d of [-1, 1]) {
      const u = 3.691 * d;
      k.box(u, 1.784, 0.286, 3.047, 1.913, 0.311, teal, Fx.panel);
      k.box(u, 1.779, 0.461, 2.846, 1.617, 0.127, 0x64402b, Fx.woodgrain);
      k.box(u, 1.797, 0.564, 2.597, 1.391, 0.145, 0x243342, Fx.glass);
      for (const n of [-1, 0, 1]) k.box(u + n * 0.82, 1.792, 0.636, 0.091, 1.438, 0.117, gold);
      k.box(u, 1.059, 0.691, 3.312, 0.099, 0.774, cedar, Fx.woodgrain);
      k.box(u, 1.258, 0.761, 0.616, 0.297, 0.426, iron, Fx.panel);
      k.box(u, 1.331, 0.956, 0.367, 0.094, 0.087, cream);
      raisedLetters(k, "TICKETS", u, 2.891, 0.426, 0.343, cream, 1.178);
      k.box(u, 2.578, 0.616, 3.044, 0.087, 0.56, cedar, Fx.woodgrain);
      k.box(u, 2.521, 0.821, 2.71, 0.076, 0.064, lamp, Fx.lamp);
      for (const n of [-1, 1]) flyer(k, d * 5.549 + n * 0.321, 1.732, 0.214, 0.541, 1.076, (d > 0 ? 16 : 9) + n);
    }
  });
  for (const n of [-1, 1]) {
    const off = 4.877 * n;
    g.seat(x + off, z + 9.147, PI);
    if (n === 1) g.sitter(x + off, z + 9.147, PI, 0.572);
    g.planter(x + off, z + 10.559, 4.929, 1.241, teal, true);
    g.lamp(x + n * 3.77, z + 2.523, 10.731, lamp, 0.796);
  }
  g.guest(x - 3.468, z + 1.781, -0.057, 0.052);
  g.guest(x + 2.197, z + 6.391, 0.327, 0.042, "camera");
  return stationClock(g, x, z);
}

export function railWorks(s: Scenery) {
  const site = portHalls[2];
  const g = new Grounds(s, site.x, site.z);
  const mist = new Vapour();
  portCoach(g);
  const clock = station(g);
  const arms = signalBox(g);
  groundCrew(g, -8.341, 12.741, 1.136);
  cone(g, -8.922, 8.173);
  cone(g, -8.922, 17.669);
  g.guest(-6.512, 8.914, 1.867, 0.033, "camera");
  g.guest(-19.521, 12.163, -1.315, 0.043, "admire");
  g.guest(-16.191, 20.811, -0.777);
  const run = locomotive(g, mist);
  g.s.flush(416);
  railSidings(g);
  railGarden(g);
  const model = modelPort(g);
  g.finish(416);
  mist.finish(s);
  return (t: number, hour: number) => {
    run(t);
    model(t);
    arms(t);
    clock(hour);
  };
}
