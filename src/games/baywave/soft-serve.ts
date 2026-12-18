import { Group, Vector3, CatmullRomCurve3 } from "three";
import { Kit, Fx, type V } from "./kit";
import { mix, TAU, smooth, clamp } from "./map";
import { raisedLetters } from "./raised-letters";
import { machine, service, serve } from "./soda-sites";
import type { View } from "./renderer";

const { sin, cos, PI } = Math;
export const sodaTints = {
  melon: 0x28cab6,
  mint: 0x97ead8,
  pearl: 0xfff6da,
  deep: 0x114053,
  soda: 0x149f9e,
  cherry: 0xeb343d,
  cranberry: 0xab1531,
  berry: 0xfc5375,
  gold: 0xffbf38,
  vanilla: 0xffebba,
  sky: 0x30c4e5,
  steel: 0xcad3d5,
  ink: 0x263454,
};
const { melon, mint, pearl, deep, soda, cherry, cranberry, berry, gold, vanilla, steel, ink } = sodaTints;
const sections = 16,
  runs = 144;
export function spiral(t: number): V {
  const a = TAU * t * 3.442;
  const r = 0.128 * (1 - 0.997 * t ** 2.17) * (0.662 + 0.338 * smooth(0, 0.041, t));
  return [r * sin(a), 0.441 + 0.366 * t + 0.069 * t ** 8, r * cos(a)];
}
export function twist(k: Kit, scale: number, flavor = berry, n = runs) {
  k.sheet(
    sections,
    n,
    (u, t) => {
      const [x, y, z] = spiral(t);
      const phi = TAU * t * 3.442;
      const h = -u * TAU;
      const radius =
        0.078 * (1 + 0.076 * cos(h * 8)) * (1 - 0.988 * t ** 13) * scale * (0.041 + 0.959 * smooth(0, 0.036, t));
      return [
        x * scale + sin(phi) * radius * cos(h),
        y * scale + radius * sin(h),
        z * scale + cos(phi) * radius * cos(h),
      ];
    },
    (u) => (sin(u * TAU + 0.061) > 0 ? flavor : pearl),
    Fx.porcelain,
    1,
  );
}
export function waffle(k: Kit, r: number, large = false) {
  k.post(0, 0, 0, 0.026 * r, 0.393 * r, 0xcd7627, Fx.wicker, large ? 28 : 16, 0.159 * r);
  k.post(0, 0.342 * r, 0, 0.157 * r, 0.053 * r, 0xffb94a, Fx.acrylic, large ? 28 : 16, 0.17 * r);
  k.post(0, 0.383 * r, 0, 0.173 * r, 0.022 * r, 0xf69533, Fx.porcelain, large ? 28 : 16, 0.173 * r);
  k.oval(0, 0.398 * r, 0, 0.345 * r, 0.138 * r, 0.346 * r, vanilla, Fx.porcelain, large ? 24 : 11, large ? 10 : 6);
  const count = large ? 15 : 9;
  for (const d of [-1, 1])
    for (let i = 0; i < count; i++) {
      const path = (t: number): V => {
        const a = (TAU * i) / count + d * 2.956 * t;
        const size = r * (0.041 + 0.103 * t);
        return [sin(a) * size, r * (0.044 + 0.301 * t), cos(a) * size];
      };
      const steps = large ? 17 : 6;
      for (let j = 0; j < steps; j++)
        k.rod(path(j / steps), path((j + 1) / steps), 0.0056 * r, 0xffba56, Fx.porcelain, 4, 0.0062 * r, false);
    }
}
export function maraschino(k: Kit, x: number, y: number, z: number, r: number) {
  k.local(x, y, z, 0, () => {
    k.oval(0, 0, 0, r * 1.97, r * 1.731, 2 * r, cherry, Fx.lacquer, 18, 12);
    k.oval(
      0.422 * r,
      0.423 * r,
      0.689 * r,
      0.439 * r,
      0.323 * r,
      0.091 * r,
      pearl,
      Fx.porcelain,
      9,
      5,
      -0.433,
      0.512,
      -0.276,
    );
    const stem = new CatmullRomCurve3(
      [
        [0, 0.704, 0],
        [0.177, 1.463, 0.097],
        [0.68, 2.109, 0.127],
        [1.217, 2.38, 0],
      ].map((p) => new Vector3(...p).multiplyScalar(r)),
    );
    k.tube(stem, () => 0.075 * r, 0x32583b, Fx.washi, 10, 6);
    k.oval(
      -0.22 * r,
      1.646 * r,
      0.114 * r,
      1.417 * r,
      0.597 * r,
      0.176 * r,
      0x78bb45,
      Fx.washi,
      13,
      7,
      0,
      0.246,
      -0.523,
    );
  });
}
export function fillAt(t: number) {
  const { duration, start, stop, travel, settle } = serve;
  const q = t % duration;
  const phase = clamp((q - start) / (stop - start));
  const shift = smooth(travel, settle, q);
  const lift = smooth(stop, travel, q) - smooth(settle, duration, q);
  const [x, y, z] = spiral(phase);
  const home = shift;
  return { phase, shift, x, y: mix(mix(y, spiral(0)[1], home), 1.063, lift), z: mix(z, spiral(0)[2], home) };
}
function shell(k: Kit) {
  const { pitch } = service;
  k.box(0, 0.091, 0, pitch * 6.25, 0.182, 0.824, deep, Fx.panel);
  k.box(0, 0.18, 0, pitch * 6.27, 0.082, 0.799, steel, Fx.chrome);
  k.box(0, 0.219, 0, pitch * 6.19, 0.027, 0.711, ink, Fx.rubber);
  k.box(0, 0.122, 0.409, pitch * 6.29, 0.085, 0.037, mint, Fx.lamp);
  k.box(0, 0.839, -0.389, pitch * 6.284, 1.562, 0.153, soda, Fx.panel);
  for (const side of [-1, 1]) {
    const x = side * 1.966;
    k.box(x, 0.936, 0.352, 0.859, 1.445, 0.156, cherry, Fx.lacquer);
    k.box(x, 0.904, -0.358, 0.834, 1.391, 0.112, cranberry);
    k.box(x + side * 0.43, 0.931, 0.013, 0.128, 1.423, 0.791, steel, Fx.chrome);
    k.front(x, 1.161, 0.439, 0.796, 0.256, cranberry, Fx.paint);
    raisedLetters(k, side < 0 ? "CONES" : "PICK UP", x, 1.162, 0.449, 0.106, pearl, 0.953, Fx.lamp);
    k.rod([x, 0.764, 0.432], [x, 0.764, 0.466], 0.192, pearl, Fx.lamp, 16);
    k.rod([x, 0.764, 0.465], [x, 0.764, 0.481], 0.143, mint, Fx.lacquer, 16);
    k.rod([x, 0.764, 0.481], [x + 0.093 * side, 0.821, 0.49], 0.018, deep, Fx.paint, 6);
  }
  k.post(0, 2.023, 0, 0.326, 0.374, deep, Fx.lacquer, 18);
  k.post(0, 2.39, 0, 0.341, 0.061, steel, Fx.chrome, 18);
  k.box(0, 1.784, 0, 4.961, 0.471, 0.966, melon, Fx.lacquer);
  k.box(0, 1.552, 0, 4.811, 0.077, 0.922, pearl, Fx.lamp);
  k.box(0, 2.004, 0, 4.987, 0.081, 0.989, steel, Fx.chrome);
  k.box(0, 1.772, 0.491, 2.32, 0.353, 0.056, deep, Fx.panel);
  raisedLetters(k, "TWIST", 0, 1.775, 0.529, 0.219, pearl, 1.372, Fx.lamp);
  for (const d of [-1, 1]) {
    k.post(0.772 * d, 2.044, 0, 0.393, 0.367, d > 0 ? berry : vanilla, Fx.lacquer, 18, 0.455);
    k.post(0.772 * d, 2.409, 0, 0.473, 0.054, steel, Fx.chrome, 18);
    for (let j = 0; j < 4; j++) {
      k.rod(
        [d * (1.446 + 0.219 * j), 1.765, 0.489],
        [d * (1.446 + 0.219 * j), 1.765, 0.538],
        0.073,
        j % 2 ? gold : pearl,
        Fx.lamp,
        8,
      );
    }
  }
}
function tray(k: Kit) {
  k.post(0, 0, 0, 0.213, 0.037, steel, Fx.chrome, 15);
  k.post(0, 0.034, 0, 0.104, 0.176, deep, Fx.lacquer, 14, 0.118);
  k.post(0, 0.132, 0, 0.121, 0.077, cherry, Fx.lacquer, 14);
  k.post(0, 0.207, 0, 0.124, 0.025, steel, Fx.chrome, 14);
  k.local(0, 0.053, 0, 0, () => waffle(k, 1));
}
function spout(k: Kit) {
  k.post(0, 0, 0, 0.063, 0.129, steel, Fx.chrome, 13, 0.095);
  k.post(0, 0.091, 0, 0.107, 0.062, cherry, Fx.lacquer, 13);
  k.post(0, 0.15, 0, 0.081, 0.746, steel, Fx.chrome, 12);
}
export function dispenser(view: View) {
  const k = new Kit(),
    root = new Group();
  root.name = "Twist machine";
  root.position.set(machine.x, service.top, machine.z);
  root.rotation.y = -PI / 2;
  view.scene.add(root);
  shell(k);
  view.mesh(k, root);
  spout(k);
  const head = view.mesh(k, root);
  head.name = "Twist nozzle";
  const row = Array.from({ length: 7 }, (_, i) => {
    tray(k);
    const dish = view.mesh(k, root);
    dish.name = "Waffle cone";
    dish.position.y = 0.234;
    twist(k, 1);
    const serving = view.mesh(k, dish);
    serving.name = "Ribbon of cream";
    serving.position.y = 0.053;
    return { dish, serving, j: i - 3 };
  });
  return (time: number) => {
    root.visible = view.camera.position.distanceToSquared(root.position) < 99 ** 2;
    if (!root.visible) return;
    const { x, y, z, phase, shift } = fillAt(time);
    head.position.set(x, 0.296 + y, z);
    for (const { dish, serving, j } of row) {
      dish.position.x = service.pitch * (j + shift);
      dish.visible = Math.abs(j + shift) < 2.86;
      const rows = j > 0 ? runs : j < 0 ? 0 : Math.round(phase * runs);
      serving.geometry.setDrawRange(0, rows * sections * 6);
      serving.visible = rows > 0;
    }
  };
}
