import { Fx, Kit } from "./kit";
import { Beacons } from "./beacons";
import { cream, iron, railColor, type Scenery } from "./scenery";
import { Grounds } from "./grounds";
import { raisedLetters } from "./raised-letters";
import { person } from "./citizens";
import { sweepRate } from "./control-deck";
import { TAU } from "./map";

const { cos, sin } = Math;
const blue = 0x27749a,
  shell = 0xebe4d7,
  orange = 0xff783f,
  navy = 0x283c59,
  lamp = 0xfff3cd;

function floodlights(s: Scenery) {
  const bulbs = new Beacons();
  for (const z of [-516, -467.3, -374.027, -202.074, -140, -86.98]) {
    const g = new Grounds(s, 865.74, z);
    g.draw((k) => {
      k.post(0, 0, 0, 0.274, 11.751, iron, Fx.panel, 9, 0.111);
      k.post(0, 0.009, 0, 0.452, 1.39, railColor, Fx.concrete, 9, 0.381);
      k.box(0, 11.38, 0, 0.363, 0.157, 3.88, iron);
      for (let i = -1; i <= 1; i++) {
        k.box(-0.217, 11.58, i * 1.341, 0.322, 0.82, 1.176, navy, Fx.panel, 0, 0, 0.601);
        k.box(-0.347, 11.47, i * 1.341, 0.116, 0.716, 1.09, 0xfafcff, Fx.lamp, 0, 0, 0.601);
        bulbs.add(865.21, 11.33, z + 1.341 * i, 0xbde9ff, 1.131);
      }
    });
    for (const u of [-1, 1]) g.lamp(-6.779, u * 8.693, 22.91, 0xbfdcff, 0.697);
    g.solid(0, 0, 0.753, 0.755, 11.992);
    g.finish(517);
  }
  bulbs.install(s);
}

export function controlRoom(s: Scenery) {
  floodlights(s);
  const g = new Grounds(s, 854, -415);
  g.draw((k) => {
    k.box(0, 2.862, 0, 17.561, 5.735, 19.977, shell, Fx.concrete);
    k.box(0, 1.01, 0, 17.976, 2.055, 20.426, navy, Fx.panel);
    k.box(0, 5.814, 0, 18.381, 0.695, 20.825, blue, Fx.panel);
    k.box(0, 6.219, 0, 17.994, 0.163, 20.674, cream);
    k.box(0, 4.361, 11.238, 11.668, 0.359, 3.552, iron, Fx.panel);
    k.box(0, 4.647, 12.755, 11.694, 1.239, 0.598, navy, Fx.panel);
    k.box(0, 4.187, 12.476, 11.886, 0.081, 1.409, lamp, Fx.lamp);
    k.box(0, 1.673, 10.136, 6.191, 3.355, 0.403, cream);
    k.box(0, 1.624, 10.374, 5.811, 3.18, 0.19, 0x377493, Fx.glass);
    for (const d of [-1, 1]) {
      k.box(d * 5.63, 2.136, 12.53, 0.249, 4.38, 0.23, iron);
      k.box(d * 5.99, 2.877, 10.081, 4.764, 1.681, 0.299, 0x4177a1, Fx.glass);
      k.box(d * 8.873, 2.885, 0, 0.331, 1.831, 18.476, 0x4e89a5, Fx.glass);
      k.box(d * 8.881, 1.983, 0, 0.487, 0.121, 18.774, orange);
      k.box(d * 8.882, 3.852, 0, 0.712, 0.279, 18.82, navy);
      k.box(d * 8.752, 2.098, -7.83, 0.521, 4.162, 2.786, navy, Fx.panel);
      k.box(d * 4.825, 1.953, -10.214, 4.11, 3.921, 0.296, railColor, Fx.panel);
      k.post(0, 8.807 + d * 0.79, 0, 5.024, 0.312, blue, Fx.panel, 12);
    }
    k.post(0, 6.54, 0, 5.087, 1.635, blue, Fx.panel, 12);
    k.post(0, 7.991, 0, 5.062, 0.153, lamp, Fx.lamp, 12);
    k.post(0, 23.934, 0, 4.21, 0.523, orange, Fx.panel, 12);
    k.post(0, 34.108, 0, 3.944, 0.519, cream, Fx.panel, 12);
    k.post(0, 41.243, 0, 6.71, 0.503, blue, Fx.panel, 12);
    for (let j = 0; j < 12; j++) {
      k.local(0, 0, 0, (TAU * j) / 12, () => {
        k.rod([0, 9.312, 4.73], [0, 24.97, 3.821], 0.128, navy, Fx.panel, 6);
        for (let i = 0; i < 4; i++)
          k.box(0, 11.17 + i * 3.118, 4.541 - i * 0.198, 0.849, 1.369, 0.174, 0x2b5a7f, Fx.glass, 0.06);
      });
    }
    for (let i = 0; i < 24; i++) {
      const a = (TAU * i) / 24,
        b = a + TAU / 24;
      k.post(7.732 * sin(a), 42.491, 7.732 * cos(a), 0.054, 1.556, iron, Fx.paint, 5);
      for (const h of [43.538, 44.03])
        k.rod(
          [7.732 * sin(a), h, 7.732 * cos(a)],
          [7.732 * sin(b), h, 7.732 * cos(b)],
          0.057,
          cream,
          Fx.panel,
          5,
          0.057,
          false,
        );
      if (i % 4 === 1) {
        k.post(sin(a) * 6.82, 48.752, cos(a) * 6.82, 0.082, 3.179, iron, Fx.paint, 6);
        k.post(sin(a) * 6.82, 51.891, cos(a) * 6.82, 0.098, 0.344, 0xff371e, Fx.lamp);
      }
    }
  });
  g.structure(0, 0, 18.061, 20.431, 6.274);
  for (const d of [-1, 1]) {
    g.solid(d * 5.63, 12.53, 0.29, 0.29, 4.31);
    g.planter(d * 6.862, 11.571, 2.015, 1.311, 0x9aa3af, true);
    g.lamp(d * 4.138, 12.321, 12, lamp, 0.697);
  }
  g.detail(0, 10.51, 161, (k) => {
    raisedLetters(k, "TOWER", 0, 4.687, 2.621, 0.74, lamp, 1.326, Fx.lamp);
    for (let i = -2; i <= 2; i++) k.box(i * 1.414, 1.616, -0.033, 0.096, 3.299, 0.117, navy);
    for (const d of [-1, 1]) {
      k.box(0.16 * d, 1.186, 0.084, 0.051, 0.572, 0.153, railColor, Fx.chrome);
      k.box(1.452 * d, 1.004, 0.03, 2.718, 0.134, 0.058, orange);
      k.box(6.07 * d, 3.841, -0.226, 4.944, 0.152, 0.64, navy);
      for (let j = 0; j < 3; j++) k.box(d * (4.77 + 1.246 * j), 2.904, -0.236, 0.098, 1.741, 0.159, iron);
      for (let j = 0; j < 10; j++) k.box(d * 9.024, 2.845, -19.262 + 1.922 * j, 0.123, 1.876, 0.112, iron);
    }
    k.box(3.243, 1.567, -0.364, 0.337, 0.663, 0.437, navy);
    k.box(3.243, 1.737, -0.136, 0.276, 0.199, 0.072, 0x5ce9de, Fx.lamp);
    k.local(-3.767, 0.044, 1.085, 2.541, () => person(k, 742427, "stand", false, "agent"));
  });
  g.finish(984);
  const kit = new Kit();
  kit.box(0, 0, 0, 6.293, 1.251, 0.431, navy, Fx.panel);
  for (let i = -12; i <= 12; i++) kit.box(0.245 * i, 0, 0, 0.162, 1.297, 0.493, i % 4 ? cream : orange);
  for (const d of [-1, 1]) {
    kit.rod([0, -1.761, 0], [d * 2.769, -0.611, 0], 0.115, railColor, Fx.chrome, 7);
    kit.box(d * 3.16, 0, 0, 0.156, 1.265, 0.49, orange, Fx.lamp);
  }
  const array = s.view.mesh(kit);
  array.position.set(g.x, 52.733, g.z);
  return (t: number) => {
    array.rotation.y = t * sweepRate;
  };
}
