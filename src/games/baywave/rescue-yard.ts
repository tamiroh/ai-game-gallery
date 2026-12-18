import { hoseReel } from "./deck-crew";
import { lifeboat } from "./coast-launch";
import { fireHouse } from "./engine-house";
import { exercise, fireStation } from "./map";
import { aerialLadder } from "./aerial-ladder";
import { Grounds } from "./grounds";
import { Fx } from "./kit";
import { cream, iron, type Scenery } from "./scenery";
import { engine } from "./fire-engine";
import { groundCrew } from "./ground-crew";

const red = 0xc3321c,
  amber = 0xffb12d;
const { PI } = Math;
export function rescueYard(s: Scenery) {
  const g = new Grounds(s, exercise.x, exercise.z);
  g.draw((k) => {
    k.flat(0, 0.024, 0, 20.057, 19.566, 0x626573, Fx.concrete);
    for (const d of [-1, 1]) {
      k.flat(0, 0.033, d * 9.314, 19.371, 0.143, cream);
      k.flat(d * 9.621, 0.033, 0, 0.149, 18.683, cream);
      k.flat(0, 0.034, d * 6.217, 9.265, 0.111, amber);
      k.flat(d * 4.574, 0.035, 0, 0.112, 12.437, amber);
      for (let i = -4; i <= 4; i++) k.flat(d * 4.739, 0.036, i * 1.321, 0.103, 0.843, cream);
    }
  });
  engine(g, 0, 0, true);
  for (const n of [-1, 1]) {
    for (const d of [-1, 1]) {
      g.post(n * 9.953, d * 9.136, iron, 0xffdf88, 5.886);
      const x = n * 4.687,
        z = d * 6.227;
      g.draw((k) => {
        k.box(x, 0.139, z, 0.654, 0.182, 0.66, red, Fx.lacquer);
        k.post(x, 0.218, z, 0.261, 0.821, 0xff5218, Fx.lacquer, 10, 0.061);
        k.post(x, 0.534, z, 0.197, 0.136, cream, Fx.lacquer, 10, 0.159);
        k.post(x, 0.822, z, 0.126, 0.076, cream, Fx.lacquer, 10, 0.104);
      });
      g.solid(x, z, 0.674, 0.674, 1.061);
    }
    groundCrew(g, 2.094 * n, 0.534, (n * PI) / 2);
    g.seat(n * 9.94, -4.692, (-n * PI) / 2);
    g.sitter(n * 9.94, -4.692, (-n * PI) / 2);
    g.guest(n * 9.867, 3.121, n * 1.22, 0.044, "admire");
    g.guest(n * 9.929, 4.591, n * 1.036, 0.047, n === 1 ? "camera" : "admire");
    g.planter(n * 10.267, 7.34, 1.314, 2.36, 0x7c888a, true);
    g.lamp(3.023 * n, -1.242, 10.182, 0xffda97, 0.477);
  }
  const display = aerialLadder(g);
  g.finish(393);
  const b = new Grounds(s, fireStation.x, fireStation.z);
  fireHouse(b);
  b.s.flush(536);
  engine(b, -9.335, 0, false);
  lifeboat(b, 9.335, 0);
  b.detail(0, -6.074, 127, hoseReel);
  b.solid(0, -6.074, 1.879, 1.673, 1.623);
  b.detail(0, 6.316, 116, (k) => {
    k.box(0, 0.182, 0, 2.996, 0.283, 1.122, iron, Fx.chrome);
    for (const d of [-1, 1]) {
      k.box(d * 1.367, 1.546, 0, 0.141, 2.606, 1.121, red, Fx.panel);
      k.box(0, 1.591 + d * 1.157, 0, 2.879, 0.085, 1.127, iron, Fx.chrome);
      k.box(0, 1.598 + d * 1.157, -0.542, 2.899, 0.093, 0.084, amber, Fx.lamp);
    }
    for (let i = -2; i <= 2; i++) {
      const x = i * 0.526;
      k.post(x, 0.479, 0.174, 0.221, 1.527, i % 2 ? red : amber, Fx.lacquer, 12);
      k.post(x, 1.956, 0.174, 0.225, 0.213, i % 2 ? red : amber, Fx.lacquer, 11, 0.107);
      k.post(x, 2.147, 0.174, 0.082, 0.274, iron, Fx.chrome, 8);
      k.post(x, 2.356, 0.174, 0.148, 0.069, red, Fx.lacquer, 9);
      k.post(x, 1.522, 0.174, 0.224, 0.183, cream, Fx.paint, 12);
      k.box(x, 1.321, -0.047, 0.213, 0.156, 0.041, iron);
    }
    for (const y of [0.711, 1.763]) k.box(0, y, -0.291, 2.719, 0.078, 0.083, cream, Fx.chrome);
  });
  b.solid(0, 6.316, 2.989, 1.149, 2.773);
  groundCrew(b, -11.616, 1.044, -1.923);
  groundCrew(b, 7.128, -3.338, -1.331);
  groundCrew(b, 1.327, -5.885, 1.569);
  b.lamp(0, 0, 11.738, 0xffcf8a, 0.464);
  b.finish(399);
  return display;
}
