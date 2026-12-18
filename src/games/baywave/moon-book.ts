import { letterOwl } from "./letter-owl";
import { Group } from "three";
import { Kit, Fx } from "./kit";
import { type Grounds } from "./grounds";
import { TAU, smooth, type Point } from "./map";
import { raisedLetters } from "./raised-letters";
import { skyline, folio, letter, star, paperInks } from "./postcard";
import { moonPost } from "./square-sites";

const { cos, sin, PI } = Math;
const { indigo, violet, red, honey, gold, pink, cream, midnight } = paperInks;
const yaw = -PI / 2,
  base = 1.371;
function stack(k: Kit) {
  k.box(0, 0.144, 0, 12.562, 0.278, 7.929, midnight, Fx.woodgrain);
  k.box(0, 0.283, 0, 12.391, 0.064, 7.781, honey, Fx.chrome);
  k.box(0, 0.47, 0, 12.173, 0.358, 7.69, violet, Fx.washi);
  k.box(0, 0.663, 0, 12.299, 0.079, 7.804, honey, Fx.chrome);
  k.box(0, 0.754, 0, 12.479, 0.146, 7.89, indigo, Fx.woodgrain);
  k.rod([0, 1.124, -3.736], [0, 1.124, 3.738], 0.361, red, Fx.lacquer, 18);
  for (const d of [-1, 1]) {
    k.local(0, 0, 0, d < 0 ? PI : 0, () => {
      k.box(0, 0.61, 4.023, 7.356, 1.087, 0.239, indigo, Fx.lacquer);
      k.box(0, 0.611, 4.151, 7.298, 1.012, 0.038, gold, Fx.chrome);
      k.box(0, 0.614, 4.174, 7.103, 0.875, 0.028, midnight, Fx.lacquer);
      k.box(5.364, 0.477, 0, 0.063, 0.293, 7.771, honey, Fx.chrome);
      for (const a of [-1, 1]) {
        k.box(5.723 * a, 0.471, 3.854, 0.291, 0.358, 0.031, red, Fx.lacquer);
        k.box(4.225 * a, 0.471, 3.854, 0.172, 0.358, 0.031, honey, Fx.chrome);
      }
    });
  }
}
function imprint(k: Kit) {
  for (const d of [-1, 1])
    k.local(0, 0, 0, d < 0 ? PI : 0, () => {
      raisedLetters(k, "THE MOON POST", 0, 0.619, 4.21, 0.422, cream, 1.039, Fx.lamp);
      for (const a of [-1, 1]) {
        star(k, a * 3.142, 0.614, 4.207, 0.288, gold);
        k.local(a * 4.897, 0.478, 3.891, 0, () => letter(k, 0.421));
      }
      k.local(6.11, 0.468, 0, PI / 2, () => {
        for (let j = 0; j < 9; j++) star(k, (j - 4) * 0.761, 0, 0, 0.125, gold);
      });
    });
}
function moon(k: Kit) {
  k.rod([0, 0, -0.026], [0, 0, 0.026], 2.173, midnight, Fx.washi, 52);
  for (const d of [-1, 1])
    k.local(0, 0, 0, d > 0 ? 0 : PI, () => {
      k.ring(0, 0, 0.078, 2.146, 0.071, gold, Fx.chrome, 51);
      k.ring(0, 0, 0.078, 2.035, 0.021, pink, Fx.lamp, 51);
      k.rod([0, 0, 0.038], [0, 0, 0.095], 1.984, indigo, Fx.washi, 51);
      k.oval(-0.026, 0.064, 0.101, 3.219, 3.284, 0.164, gold, Fx.lamp, 44, 9);
      k.oval(0.417, 0.452, 0.158, 2.822, 2.923, 0.098, indigo, Fx.washi, 42, 8);
      for (let j = 0; j < 11; j++) {
        const t = (j * TAU) / 11;
        star(k, 1.781 * sin(t), 1.781 * cos(t), 0.217, 0.136, j % 2 ? cream : gold, Fx.lamp, j % 2 ? 5 : 4);
      }
      for (const [x, y, r] of [
        [0.517, 0.475, 0.439],
        [1.174, 0.172, 0.177],
        [-0.342, 0.187, 0.212],
        [0.151, -0.431, 0.107],
        [-0.125, 1.227, 0.146],
        [0.647, -0.426, 0.103],
      ])
        star(k, x, y, 0.238, r, cream);
    });
}
function props(g: Grounds) {
  const s = g.s.view,
    k = new Kit(),
    root = new Group();
  root.position.set(moonPost.x, base, moonPost.z);
  root.rotation.y = yaw;
  s.scene.add(root);
  root.name = "The Moon Post";
  const pages = [-1, 1].map((d) => {
    folio(k, d);
    const leaf = s.mesh(k, root);
    leaf.name = "Moving page";
    const layers = [-2.536, -0.028, 2.112].map((z, i) => {
      skyline(k, d, i);
      const plate = s.mesh(k, leaf);
      plate.name = "Cut paper " + i;
      plate.position.set(0, 0.092, z);
      return plate;
    });
    for (const f of [-1, 1]) k.post(0, 0, 2.817 * f, 0.142, 1, gold, Fx.chrome, 9);
    const pistons = s.mesh(k, root);
    pistons.position.y = -0.596;
    return { d, leaf, layers, pistons };
  });
  moon(k);
  const lunar = s.mesh(k, root);
  lunar.position.set(0, 5.598, -3.19);
  k.post(0, -0.173, -3.19, 0.103, 4.193, honey, Fx.chrome);
  s.mesh(k, root);
  const courier = letterOwl(s, root);
  return (t: number, p: Point) => {
    root.visible = s.camera.position.distanceToSquared(root.position) < 281 ** 2;
    if (!root.visible) return;
    const a = smooth(12.671, 21.292, Math.hypot(p.x - moonPost.x, p.z - moonPost.z));
    const tilt = 0.064 + 0.231 * a;
    for (const { d, leaf, layers, pistons } of pages) {
      leaf.rotation.z = d * tilt;
      pistons.position.x = d * (4.342 * cos(tilt) + 0.477 * sin(tilt));
      pistons.scale.y = 0.596 + 4.342 * sin(tilt) - 0.477 * cos(tilt);
      for (let j = 0; j < layers.length; j++) layers[j].rotation.x = (0.973 - 0.083 * j) * a;
    }
    lunar.rotation.z = 0.112 * sin(t * 0.491);
    courier(t, a);
  };
}
export function moonBook(g: Grounds) {
  const x = moonPost.x - g.x,
    z = moonPost.z - g.z;
  g.draw((k) => k.local(x, 0, z, yaw, () => stack(k)));
  g.detail(x, z, 122, imprint, yaw);
  g.solid(x, z, 7.994, 12.521, 2.627);
  g.lamp(x - 2.867, z, 9.559, 0xffc391, 0.56);
  g.lamp(x + 2.837, z, 8.682, 0x8ecbff, 0.487);
  return props(g);
}
