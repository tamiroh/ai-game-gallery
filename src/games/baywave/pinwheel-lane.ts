import * as T from "three";
import { type Grounds } from "./grounds";
import { Fx, Kit } from "./kit";
import { TAU, dice } from "./map";
import { cream } from "./scenery";
import { walkway } from "./landscape";
import { festivalGuest } from "./dance";

const { sin, cos, PI } = Math;
const ink = 0x172445,
  red = 0xb91c23,
  gold = 0xffbd36,
  jade = 0x097165;
const colors = [0xf05028, 0xff932a, 0xffdf28, 0x4ace6d, 0x0bb7b3, 0x2e68bf, 0xbd3983, 0xef4375];
const gap = 1.278,
  middle = -40.618,
  side = 4.091;
const columns = 13,
  rows = 4;
function paper(k: Kit, tint: number) {
  for (let i = 0; i < 4; i++) {
    const a = (i * PI) / 2;
    const vane = (u: number, v: number) => {
      const width = u * 0.43;
      const x = 0.068 + u * (0.5 - 0.149 * v),
        y = width * (v - 0.19);
      const z = 0.028 + 0.136 * u * v - 0.106 * u * sin(PI * v);
      return [x * cos(a) - y * sin(a), y * cos(a) + x * sin(a), z] as [number, number, number];
    };
    k.sheet(1, 4, vane, () => tint, Fx.ricePaper);
    k.sheet(
      2,
      4,
      (u, v) => {
        const t = 0.847 + v * 0.153;
        const outer = vane(1, t),
          inner = vane(0.065 + 0.574 * v, 0.042);
        const w = u * 0.95;
        return [
          outer[0] * (1 - w) + inner[0] * w,
          outer[1] * (1 - w) + inner[1] * w,
          0.014 + outer[2] * (1 - w) + 0.086 * sin(w * PI),
        ];
      },
      () => cream,
      Fx.silk,
    );
  }
  k.rod([0, 0, -0.076], [0, 0, 0.101], 0.113, gold, Fx.chrome, 9, 0.086);
  k.oval(0, 0, 0.131, 0.101, 0.1, 0.088, red, Fx.lacquer, 7, 4);
}
export function pinwheelLane(g: Grounds) {
  const group = new T.Group(),
    k = new Kit(),
    r = dice(5731);
  group.position.set(g.x + middle, 0, g.z);
  g.s.view.scene.add(group);
  const m = new T.Matrix4();
  const cells = colors.map(
    () => [] as { x: number; y: number; z: number; spin: number; flow: number; angle: number; d: number }[],
  );
  walkway(
    g.s,
    [
      [group.position.x, g.z - 49.846],
      [group.position.x, g.z],
      [group.position.x, g.z + 48.886],
    ],
    4.388,
    Fx.cobble,
    0xad7649,
    0.071,
  );
  const width = gap * columns;
  for (const n of [-1, 1])
    for (const d of [-1, 1]) {
      const x = middle - side * d,
        z = n * 16.889;
      g.solid(x, z, 1.205, width + 0.352, 6.479);
      g.draw((k) =>
        k.local(x, 0, z, (d * PI) / 2, () => {
          k.box(0, 0.282, 0, width + 0.419, 0.54, 0.943, ink, Fx.panel);
          k.box(0, 0.527, 0, width + 0.492, 0.122, 0.982, red, Fx.lacquer);
          k.box(0, 6.011, 0, width + 0.95, 0.229, 0.811, red, Fx.lacquer);
          k.box(0, 6.181, 0, width + 0.995, 0.153, 1.097, gold, Fx.chrome);
          for (const sign of [-1, 1])
            k.box(0, 6.422, sign * 0.397, width + 1.24, 0.183, 0.993, ink, Fx.roof, sign * 0.384);
          k.box(0, 6.637, 0, width + 1.423, 0.249, 0.311, red, Fx.lacquer);
          k.box(0, 5.878, 0, width + 0.08, 0.061, 0.751, 0xffba56, Fx.lamp);
          for (let j = 0; j <= columns; j++) {
            const x = (j - columns / 2) * gap,
              end = j === 0 || j === columns;
            k.box(x, 3.247, -0.151, end ? 0.245 : 0.069, 5.448, end ? 0.348 : 0.119, end ? red : jade, Fx.lacquer);
          }
          for (let b = 0; b < rows; b++) {
            const y = 1.321 + gap * b;
            k.box(0, y, -0.287, width, 0.128, 0.147, ink, Fx.lacquer);
            for (let j = 0; j < columns; j++) {
              const u = (j - 6) * gap;
              k.rod([u, y, -0.307], [u, y, 0.119], 0.049, gold, Fx.chrome, 6);
              const slot = (j + b + 7 + 3 * n + 2 * d) % 8;
              cells[slot].push({
                x: d * (0.153 - side),
                y,
                z: z - d * u,
                spin: TAU * r(),
                flow: 1.7 + r() * 0.62,
                angle: r() * 0.543,
                d,
              });
            }
          }
        }),
      );
      for (const a of [-5.544, 5.544]) g.lamp(x + 1.62 * d, z + a, 8.871, 0xffbd7a, 0.691);
      g.planter(x - d * 1.792, z, 1.743, 13.122, d === 1 ? 0xa05631 : jade, true);
    }
  for (const n of [-1, 1]) {
    const u = middle + side * n;
    for (const z of [-27.281, -6.133, 6.03, 27.961, 37.321]) {
      g.post(u, z, red, 0xffba56);
    }
    g.seat(u, 31.78, (PI / 2) * -n);
    g.tree(u + n * 0.249, 34.921, 6.881, n === 1 ? 1 : 4);
  }
  g.guest(middle - 2.868, -13.117, 1.724, 0.034, "admire");
  g.guest(middle + 2.593, 11.987, -1.451, 0.039, "camera");
  g.detail(middle - 2.719, 20.114, 84, (k) => festivalGuest(k, 1), 1.559);
  g.solid(middle - 2.719, 20.114, 0.697, 0.686, 1.904);
  const sets = cells.map((spots, i) => {
    paper(k, colors[i]);
    const sheet = new T.InstancedMesh(k.build(), g.s.view.material, spots.length);
    sheet.instanceMatrix.setUsage(T.DynamicDrawUsage);
    sheet.layers.enable(1);
    sheet.frustumCulled = false;
    group.add(sheet);
    return { sheet, spots };
  });
  return (time: number) => {
    group.visible = group.position.distanceToSquared(g.s.view.camera.position) < 157 ** 2;
    if (!group.visible) return;
    for (const { sheet, spots } of sets) {
      for (const [i, p] of spots.entries()) {
        const a = time + p.angle - p.z * 0.067 - p.x * 0.083;
        const gust = 0.793 * sin(a * 1.717) + 0.247 * sin(a * 2.371 + p.y * 0.516);
        const turn = (p.spin + p.flow * time + gust) * p.d;
        const c = cos(turn),
          s = sin(turn);
        m.set(0, 0, p.d, p.x, s, c, 0, p.y, -p.d * c, p.d * s, 0, p.z, 0, 0, 0, 1);
        sheet.setMatrixAt(i, m);
      }
      sheet.instanceMatrix.needsUpdate = true;
    }
  };
}
