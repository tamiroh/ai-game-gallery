import * as T from "three";
import { Grounds } from "./grounds";
import { Fx, Kit, type V } from "./kit";
import { height, millsSite, TAU } from "./map";
import { raisedLetters } from "./raised-letters";
import type { Scenery } from "./scenery";
const iron = 0x283347,
  pine = 0x28605f,
  copper = 0xbc6140,
  brass = 0xf6b151,
  cream = 0xffeace,
  gold = 0xd68c3d,
  red = 0xba3230;
const { cos, sin, PI } = Math;
function towers(g: Grounds) {
  for (const side of [-1, 1]) {
    const z = 5.472 * side;
    const top = 36 + side * 5;
    const radius = (h: number) => 3.544 - (1.113 * (h + 2)) / (top + 2);
    g.draw((k) => {
      k.post(0, -3.822, z, 3.527, 2.887, 0x73403b, Fx.brick, 14);
      for (let j = 0; j < 7; j++) {
        const y = 1.964 + ((top - 3.617) * j) / 6;
        k.post(0, y, z, radius(y) + 0.093, 0.281, pine, Fx.panel, 14);
        k.post(0, y + 0.235, z, radius(y) + 0.114, 0.094, j % 2 ? gold : iron, Fx.chrome, 14);
      }
      k.post(0, top - 2.903, z, 2.699, 0.722, cream, Fx.brick, 14);
      k.post(0, top - 0.116, z, 2.707, 0.232, gold, Fx.chrome, 14);
      k.post(0, top + 0.743, z, 2.786, 0.229, copper, Fx.brick, 14);
      k.post(0, top + 0.966, z, 2.317, 0.061, 0x252435, Fx.paint, 14);
      const h = top - 4.599;
      k.post(0, h, z, 3.396, 0.196, iron, Fx.panel, 22);
      k.post(0, h - 0.131, z, 3.469, 0.137, brass, Fx.chrome, 22);
      const ring = (i: number, height: number): [number, number, number] => [
        3.249 * sin((i * TAU) / 18),
        height,
        z + 3.249 * cos((i * TAU) / 18),
      ];
      for (let i = 0; i < 18; i++) {
        k.rod(ring(i, h - 0.012), ring(i, h + 1.24), 0.058, pine, Fx.panel, 5);
        k.rod(ring(i, h + 1.209), ring(i + 1, h + 1.209), 0.061, pine, Fx.panel, 6);
        if (i % 3 === 0) {
          k.rod(
            [sin((i * TAU) / 18) * 2.366, h - 0.994, z + cos((i * TAU) / 18) * 2.366],
            ring(i, h),
            0.081,
            pine,
            Fx.chrome,
            6,
          );
          k.oval(...ring(i, h + 1.343), 0.164, 0.239, 0.164, 0xff7c4b, Fx.lamp, 7, 4);
        }
      }
      for (const d of [-1, 1])
        k.rod([d * 0.387, 0.374, z + side * 3.839], [d * 0.387, h, z + side * 3.091], 0.061, iron, Fx.panel, 6);
      for (let j = 0; j < Math.floor(h / 0.443); j++) {
        const y = 0.436 + j * 0.443;
        k.box(0, y, z + side * (3.839 - (0.746 * y) / h), 0.791, 0.052, 0.097, iron, Fx.chrome);
      }
    });
  }
}
function gear(k: Kit, n: number, c: number) {
  const r = 0.0815 * n;
  k.ring(0, 0, 0, r - 0.302, 0.154, c, Fx.chrome, n * 2);
  k.ring(0, 0, 0.162, r - 0.289, 0.046, cream, Fx.chrome, n * 2);
  for (let j = 0; j < n; j++) {
    const a = (TAU * j) / n;
    const tooth = (h: number, side: number, z: number): V => [
      (r + h) * cos(a) - side * sin(a),
      (r + h) * sin(a) + side * cos(a),
      z,
    ];
    const face = (z: number) => [
      tooth(-0.279, -0.159, z),
      tooth(0.119, -0.074, z),
      tooth(0.119, 0.074, z),
      tooth(-0.279, 0.159, z),
    ];
    const front = face(0.127),
      back = face(-0.127);
    k.quad(front[0], front[1], front[2], front[3], c, Fx.chrome);
    k.quad(back[3], back[2], back[1], back[0], c, Fx.chrome);
    for (let i = 0; i < 3; i++) k.quad(back[i], back[i + 1], front[i + 1], front[i], c, Fx.chrome);
    if (j % 4) continue;
    k.box(r * 0.464 * cos(a), r * 0.464 * sin(a), 0, r * 0.813, 0.183, 0.206, c, Fx.chrome, 0, 0, a);
    k.rod(
      [(r - 0.294) * cos(a), (r - 0.294) * sin(a), 0.103],
      [(r - 0.294) * cos(a), (r - 0.294) * sin(a), 0.236],
      0.059,
      iron,
      Fx.chrome,
      6,
    );
  }
  k.rod([0, 0, -0.266], [0, 0, 0.287], 0.434, c, Fx.chrome, 14);
  k.rod([0, 0, 0.274], [0, 0, 0.381], 0.323, iron, Fx.panel, 14);
  k.rod([0, 0, 0.372], [0, 0, 0.445], 0.219, gold, Fx.chrome, 8);
  k.rod([r * 0.596, 0, 0.05], [r * 0.596, 0, 0.671], 0.175, pine, Fx.chrome, 12);
  k.rod([r * 0.596, 0, 0.652], [r * 0.596, 0, 0.745], 0.132, cream, Fx.chrome, 9);
}
const axle = 8.73;
function engine(s: Scenery, g: Grounds, d: number) {
  const yaw = (d * PI) / 2;
  g.draw((k) =>
    k.local(0, 0, 0, yaw, () => {
      k.box(0, 6.277, 1.298, 7.73, 19.784, 2.647, 0x904433, Fx.brick);
      k.box(0, 1.869, 2.631, 6.943, 5.8, 0.536, 0x9a4836, Fx.brick);
      k.box(0, 4.867, 2.977, 7.924, 0.362, 0.982, iron, Fx.panel);
      for (let i = 0; i < 14; i++)
        k.rod([i * 0.564 - 3.666, 4.858, 3.339], [i * 0.564 - 3.666, 4.858, 3.568], 0.073, brass, Fx.chrome, 6);
      k.box(0, 10.813, 2.727, 7.977, 11.661, 0.286, iron, Fx.panel);
      for (const sign of [-1, 1]) {
        k.box(sign * 3.894, 10.864, 2.857, 0.37, 12.269, 0.797, pine, Fx.panel);
        k.box(sign * 3.889, 10.903, 3.251, 0.221, 11.388, 0.107, brass, Fx.chrome);
      }
      for (let i = 0; i < 18; i++) {
        k.box((i - 8.5) * 0.397, 10.782, 2.886, 0.069, 11.334, 0.056, pine, Fx.panel);
      }
      for (const h of [5.447, 16.497]) {
        k.box(0, h, 3.075, 8.781, 0.454, 1.439, pine, Fx.panel);
        k.box(0, h - 0.178, 3.329, 8.832, 0.192, 1.134, gold, Fx.chrome);
        k.box(0, h - 0.315, 3.517, 7.816, 0.087, 0.326, cream, Fx.lamp);
      }
      k.box(0, 17.661, 2.837, 10.126, 2.104, 0.704, pine, Fx.panel);
      k.box(0, 17.708, 3.208, 9.681, 1.704, 0.093, iron, Fx.panel);
      raisedLetters(k, "TWIN MILLS", 0, 17.716, 3.363, 0.891, cream, 1.033, Fx.lamp);
      for (const t of [-1, 1]) k.box(0, 17.687 + t * 0.929, 3.229, 10.278, 0.167, 0.211, brass, Fx.chrome);
      for (const x of [-1.304, 1.956]) {
        k.rod([x, axle, 2.534], [x, axle, 3.714], 0.576, pine, Fx.panel, 12);
        k.post(x, 13.522, 4.256, 0.538, 2.961, copper, Fx.chrome, 12);
        for (const h of [13.547, 14.025, 15.808, 16.368]) k.post(x, h, 4.256, 0.652, 0.163, brass, Fx.chrome, 14);
        k.rod([x, 14.188, 2.573], [x, 14.188, 4.213], 0.594, iron, Fx.chrome, 10);
        k.post(x + 0.904, 10.471, 3.073, 0.093, 5.16, brass, Fx.chrome, 8);
        k.rod([x + 0.9, 15.58, 3.076], [x, 15.58, 4.056], 0.121, brass, Fx.chrome, 8);
      }
    }),
  );
  const group = new T.Group();
  group.position.set(g.x, g.base, g.z);
  group.rotation.y = yaw;
  s.view.scene.add(group);
  const parts = [24, 16].map((n, i) => {
    const k = new Kit(),
      x = i ? 1.956 : -1.304;
    gear(k, n, i ? copper : brass);
    const wheel = s.view.mesh(k, group);
    wheel.position.set(x, axle, 3.777);
    k.box(0, 1.441, 0, 0.296, 2.912, 0.198, pine, Fx.panel);
    k.box(0, 1.441, 0.116, 0.126, 2.871, 0.063, brass, Fx.chrome);
    for (const at of [0, 2.882]) {
      k.rod([0, at, -0.113], [0, at, 0.141], 0.249, gold, Fx.chrome, 12);
      k.rod([0, at, 0.137], [0, at, 0.177], 0.146, red, Fx.panel, 8);
    }
    const rod = s.view.mesh(k, group);
    k.post(0, -0.059, 0, 0.154, 3.721, 0xb7c4c5, Fx.chrome, 10);
    k.post(0, 0.192, 0, 0.287, 0.381, red, Fx.panel, 10);
    const piston = s.view.mesh(k, group);
    return { wheel, rod, piston, r: n * 0.0815 * 0.596, x };
  });
  return (time: number) => {
    group.visible = s.view.camera.position.distanceToSquared(group.position) < 338 ** 2;
    if (!group.visible) return;
    for (const [i, { wheel, rod, piston, r, x }] of parts.entries()) {
      const theta = (2 * TAU * time) / millsSite.length;
      const a = i ? PI / 16 - 1.5 * theta : theta;
      wheel.rotation.z = a;
      const dx = r * cos(a),
        y = axle + r * sin(a);
      rod.position.set(x + dx, y, 4.297);
      rod.rotation.z = Math.asin(dx / 2.882);
      piston.position.set(x, y + Math.sqrt(2.882 ** 2 - dx ** 2), 4.252);
    }
  };
}
export function twinMills(s: Scenery) {
  const { x, z } = millsSite;
  const g = new Grounds(s, x, z, height(x, z));
  towers(g);
  const motors = [engine(s, g, -1), engine(s, g, 1)];
  g.lamp(4.66, 0, 13.37, 0xff9742, 0.778);
  g.lamp(-4.66, 0, 13.37, 0xff9c52, 0.776);
  g.finish(958);
  return (time: number) => {
    for (const turn of motors) turn(time);
  };
}
