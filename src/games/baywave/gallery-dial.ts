import { Fx, Kit, type V } from "./kit";
import type { Grounds } from "./grounds";
import type { Gallery } from "./kinetic-score";
import { palettes } from "./kinetic-forms";
import { TAU } from "./map";

const { PI, sin, cos } = Math;
const gild = 0xf5b347,
  pearl = 0xf6dbac;
function floor(k: Kit, q: Gallery) {
  const [navy, frame, light] = palettes[q.name];
  const count = 48;
  const edge = (j: number, r: number, h = 0.067): V => [r * sin((j * TAU) / count), h, r * cos((j * TAU) / count)];
  for (let j = 0; j < count; j++) {
    const ring = (a: number, b: number, color: number, fx: Fx) => {
      k.quad(edge(j + 1, a), edge(j, a), edge(j, b), edge(j + 1, b), color, fx);
    };
    ring(2.139, 2.217, gild, Fx.chrome);
    ring(2.217, 2.43, j % 2 ? pearl : frame, Fx.marble);
    ring(2.43, 3.436, 0xac8f6c, Fx.stone);
    ring(3.436, 3.796, navy, Fx.marble);
    ring(3.796, 3.864, gild, Fx.chrome);
    ring(3.864, 4.188, j % 3 ? frame : pearl, Fx.marble);
    ring(4.188, 4.394, navy, Fx.marble);
    k.tri(
      edge(j, 0.01, 0.075),
      edge(j, 2.146, 0.075),
      edge(j + 1, 2.146, 0.075),
      j % 2 ? 0xcc9562 : 0xae7645,
      Fx.stone,
    );
    if (j % 2 === 0) {
      k.tri(
        edge(j, 2.424, 0.078),
        edge(j + 0.827, 3.334, 0.078),
        edge(j + 1.733, 2.424, 0.078),
        j % 4 ? navy : frame,
        Fx.marble,
      );
      k.tri(edge(j + 0.34, 2.432, 0.083), edge(j + 0.827, 3.017, 0.083), edge(j + 1.346, 2.432, 0.083), pearl);
    }
    if (j % 6 === 0) {
      k.local(0, 0.079, 0, (j * TAU) / count, () => {
        k.flat(0, 0, 4.302, 0.181, 0.081, light, Fx.lamp);
        k.tri([-0.281, 0, 1.297], [0, 0, 1.961], [0.281, 0, 1.297], navy, Fx.marble);
        k.tri([-0.399, 0, 1.263], [0.399, 0, 1.263], [0, 0, 0], navy, Fx.marble);
      });
    }
  }
}

export function brassDial(g: Grounds, q: Gallery) {
  const [base, trim, lit] = palettes[q.name],
    z = 5.587;
  g.draw((k) => {
    floor(k, q);
    k.local(0, 6.405, z, 0, () => {
      k.post(0, 0.619, 0, 0.047, 1.176, gild, Fx.chrome, 7);
      k.post(0, 0.636, 0, 0.134, 0.213, base, Fx.lacquer, 9);
      k.post(0, 0.139, 0, 0.397, 0.504, gild, Fx.chrome, 18, 0.17);
      k.post(0, 0.143, 0, 0.412, 0.084, trim, Fx.lacquer, 16, 0.398);
      k.post(0, 0.005, 0, 0.516, 0.139, gild, Fx.chrome, 18, 0.402);
      k.post(0, -0.046, 0, 0.531, 0.059, lit, Fx.lamp, 18);
      k.post(0, -0.052, 0, 0.418, 0.018, base, Fx.lacquer, 18);
    });
  });
  const kit = new Kit(),
    view = g.s.view;
  kit.rod([0, 0, 0], [0, -0.578, 0], 0.033, base, Fx.lacquer, 6);
  kit.oval(0, -0.574, 0, 0.237, 0.269, 0.233, gild, Fx.chrome, 10, 7);
  kit.rod([0, -0.664, 0], [0, -0.862, 0], 0.019, gild, Fx.chrome, 5);
  kit.box(0, -0.984, 0, 0.178, 0.338, 0.058, lit, Fx.lamp);
  kit.box(0, -1.071, 0.032, 0.211, 0.041, 0.068, base, Fx.lacquer);
  const clapper = view.mesh(kit);
  clapper.position.set(g.x, g.base + 6.601, g.z + z);
  for (let i = 0; i < q.arms; i++) {
    kit.local(0, 0.084, 0, (i * TAU) / q.arms, () => {
      for (const d of [-1, 1]) {
        kit.tri([0, 0, 3.633 - 0.112 * d], [-0.213 * d, 0, 3.629], [0, 0, 3.633 + 0.112 * d], lit, Fx.lamp);
      }
    });
  }
  const cursor = view.mesh(kit);
  cursor.position.set(g.x, g.base, g.z);
  return (t: number, spin: number, visible: boolean) => {
    clapper.visible = cursor.visible = visible;
    if (!visible) return;
    const beat = ((t * q.arms) / 16) % 1;
    clapper.rotation.z =
      0.635 * (cos(beat * PI * 8) * Math.exp(-beat * 7) + Math.exp((beat - 1) * 16) * (1 - Math.exp(-7)));
    cursor.rotation.y = spin;
  };
}
