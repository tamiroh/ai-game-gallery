import { Kit, Fx } from "./kit";
import { type Grounds } from "./grounds";
import { cream, iron } from "./scenery";
import { fireMonitors, monitorPose, nozzleLength, pivotHeight } from "./hose";
import { waterSalute } from "./water-salute";

const red = 0xe31e0b,
  brass = 0xffb539,
  steel = 0x758798,
  black = 0x202738;
const { sin, cos, PI } = Math;
function mount(k: Kit, c: number) {
  k.post(0, 0.003, 0, 1.674, 0.144, black, Fx.rubber, 20);
  k.post(0, 0.125, 0, 1.58, 0.114, red, Fx.lacquer, 20);
  k.post(0, 0.231, 0, 1.478, 0.04, brass, Fx.chrome, 20);
  k.post(0, 0.269, 0, 1.393, 0.088, steel, Fx.panel, 20, 1.059);
  k.post(0, 0.347, 0, 0.829, 0.66, red, Fx.lacquer, 16, 0.613);
  k.post(0, 0.901, 0, 0.734, 0.17, cream, Fx.lacquer, 18);
  k.post(0, 1.071, 0, 0.74, 0.086, black, Fx.chrome, 18);
  k.post(0, 1.157, 0, 0.836, 0.154, c, Fx.lamp, 18);
  for (let j = 0; j < 12; j++) {
    const a = (PI / 6) * j;
    k.post(1.252 * sin(a), 0.278, 1.252 * cos(a), 0.076, 0.087, black, Fx.chrome, 6);
    k.local(0, 0, 0, a, () => k.box(0, 0.161, 1.559, 0.31, 0.177, 0.047, cream, Fx.lacquer));
  }
}
function swivel(k: Kit) {
  k.post(0, 1.295, 0, 0.821, 0.127, iron, Fx.chrome, 16);
  k.post(0, 1.372, 0, 0.627, 0.226, red, Fx.lacquer, 16, 0.469);
  for (const d of [-1, 1]) {
    const x = d * 0.579;
    k.rod([0, 1.55, 0], [x, 1.55, 0], 0.218, red, Fx.lacquer, 10);
    k.rod([x, 1.533, 0], [x, pivotHeight, 0], 0.194, red, Fx.lacquer, 10);
    for (const y of [1.656, 1.814]) k.post(x, y, 0, 0.221, 0.086, cream, Fx.chrome, 10);
    k.rod([x * 0.34, pivotHeight, 0], [x * 1.173, pivotHeight, 0], 0.31, red, Fx.lacquer, 13);
    k.rod([x * 1.164, pivotHeight, 0], [x * 1.269, pivotHeight, 0], 0.249, steel, Fx.chrome, 13);
    k.rod([x * 1.252, pivotHeight, 0], [x * 1.346, pivotHeight, 0], 0.125, brass, Fx.chrome, 8);
  }
  k.box(0, 1.344, -0.721, 0.86, 0.493, 0.486, red, Fx.lacquer);
  k.box(0, 1.331, -0.957, 0.671, 0.362, 0.102, black, Fx.panel);
  for (let i = -2; i <= 2; i++)
    k.box(i * 0.119, 1.346, -1.018, 0.065, 0.198, 0.045, i === 2 ? brass : 0x2ad5ba, Fx.lamp);
}
function barrel(k: Kit, c: number) {
  const segment = (start: number, end: number, r: number, material: number, fx = Fx.lacquer, s = r) =>
    k.rod([0, 0, start], [0, 0, end], r, material, fx, 14, s);
  segment(-0.36, 0.343, 0.356, red);
  segment(-0.462, -0.351, 0.373, iron, Fx.chrome);
  segment(-0.494, -0.455, 0.244, brass, Fx.chrome);
  segment(0.323, 1.214, 0.321, red, Fx.lacquer, 0.224);
  segment(0.416, 0.526, 0.347, cream);
  segment(0.594, 0.691, 0.336, cream);
  segment(1.124, 1.33, 0.284, black, Fx.rubber);
  segment(1.32, 1.763, 0.219, steel, Fx.chrome, 0.162);
  segment(1.607, 1.763, 0.226, brass, Fx.chrome);
  segment(1.742, 1.941, 0.258, black, Fx.rubber);
  segment(1.906, nozzleLength - 0.006, 0.24, c, Fx.neon);
  segment(nozzleLength - 0.008, nozzleLength, 0.194, black, Fx.rubber);
  for (let j = 0; j < 7; j++) {
    const x = sin((j * PI * 2) / 7) * 0.237,
      y = cos((j * PI * 2) / 7) * 0.237;
    k.rod([x, y, 1.721], [x, y, 1.922], 0.036, steel, Fx.chrome, 5);
  }
  for (const d of [-1, 1]) {
    k.rod([0.208 * d, 0.084, 0.524], [0.276 * d, 0.383, 0.762], 0.046, black, Fx.chrome, 7);
    k.rod([0.276 * d, 0.383, 0.762], [0.276 * d, 0.383, 1.164], 0.047, black, Fx.chrome, 7);
    k.rod([0.276 * d, 0.383, 1.164], [0.148 * d, 0.133, 1.177], 0.047, red, Fx.chrome, 7);
  }
}
export function monitors(g: Grounds) {
  const { view } = g.s;
  const nozzles = fireMonitors.map(({ x, y, side, c }) => {
    g.draw((k) => k.local(x, y, 0, 0, () => mount(k, c)));
    g.solid(x, 0, 3.32, 3.358, 2.894, y);
    g.lamp(x, 0.746, 10.163, c, 0.747);
    const k = new Kit();
    swivel(k);
    const base = view.mesh(k);
    base.position.set(g.x + x, y, g.z);
    barrel(k, c);
    const tube = view.mesh(k, base);
    tube.position.y = pivotHeight;
    return { base, tube, side };
  });
  const spray = waterSalute(g);
  return (time: number) => {
    const eye = view.camera.position;
    for (const { base, tube, side } of nozzles) {
      base.visible = base.position.distanceToSquared(eye) < 414 ** 2;
      if (base.visible) {
        const { pan, tilt } = monitorPose(side, time);
        base.rotation.y = pan;
        tube.rotation.x = -tilt;
      }
    }
    spray(time);
  };
}
