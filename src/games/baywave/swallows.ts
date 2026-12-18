import * as T from "three";
import type { Grounds } from "./grounds";
import { Fx, Kit, type V } from "./kit";
import { TAU } from "./map";
import { cream } from "./scenery";

const { cos, sin } = Math;
const jade = 0x0f7b80,
  teal = 0x1dbdba,
  gold = 0xefac47,
  light = 0xffdf9e,
  cobalt = 0x29396b,
  red = 0xe44d3f;
const enamel = [teal, red, 0x4c87c7, 0xf2902c, 0xb75779, 0x2c9e64];

function driven(k: Kit) {
  for (let i = 0; i < 36; i++) {
    const p = (j: number, r: number, h: number): V => [sin((TAU * j) / 36) * r, h, cos((TAU * j) / 36) * r];
    k.rod(p(i, 3.933, 0), p(i + 1, 3.933, 0), 0.067, jade, Fx.lacquer, 6);
    k.rod(p(i, 3.841, 0.327), p(i + 1, 3.841, 0.327), 0.043, gold, Fx.chrome, 6);
    k.rod(p(i, 3.933, 0), p(i + 0.5, 3.841, 0.327), 0.027, gold, Fx.chrome, 5);
    k.rod(p(i + 0.5, 3.841, 0.327), p(i + 1, 3.933, 0), 0.027, gold, Fx.chrome, 5);
    k.oval(...p(i, 3.933, 0), 0.233, 0.299, 0.233, i % 3 === 0 ? teal : light, Fx.lamp, 8, 5);
    if (i % 6 === 0) {
      k.rod([0, 2.413, 0], p(i, 3.841, 0.327), 0.058, jade, Fx.lacquer, 6);
      k.rod([0, 0, 0], p(i, 3.933, 0), 0.044, gold, Fx.chrome, 6);
    }
  }
  k.post(0, -0.372, 0, 0.431, 2.924, jade, Fx.lacquer, 12, 0.244);
  k.post(0, -0.29, 0, 0.579, 0.613, cobalt, Fx.panel, 12, 0.713);
  k.post(0, 0.251, 0, 0.767, 0.123, gold, Fx.chrome, 12);
  k.oval(0, 2.343, 0, 0.917, 0.931, 0.917, gold, Fx.chrome, 13, 8);
}
function swallow(k: Kit, c: number) {
  k.oval(0, 0, 0.037, 0.496, 0.516, 1.482, c, Fx.lacquer, 12, 8, -0.063);
  k.oval(0, -0.112, -0.011, 0.441, 0.373, 1.321, cream, Fx.lacquer, 11, 7, -0.08);
  k.oval(0, 0.136, -0.553, 0.523, 0.516, 0.576, c, Fx.lacquer, 12, 8);
  k.rod([0, 0.113, -0.786], [0, 0.092, -1.102], 0.119, gold, Fx.chrome, 7, 0.012);
  for (const d of [-1, 1]) {
    k.oval(0.209 * d, 0.158, -0.664, 0.099, 0.134, 0.137, cobalt, Fx.panel, 8, 5);
    k.oval(0.241 * d, 0.187, -0.682, 0.062, 0.053, 0.063, light, Fx.lamp, 6, 4);
    const a: V = [d * 0.056, 0.103, 0.954],
      b: V = [d * 0.435, 0.186, 1.423],
      p: V = [d * 0.128, 0.05, 0.413],
      q: V = [0, 0.016, 0.429];
    k.quad(q, p, b, a, c, Fx.lacquer);
    k.quad(a, b, p, q, c, Fx.lacquer);
    k.rod(p, b, 0.043, gold, Fx.chrome, 6, 0.027);
    k.rod(b, a, 0.026, gold, Fx.chrome, 5);
  }
}
function feathers(k: Kit, d: number, c: number) {
  const p = (x: number, y: number, z: number): V => [x * d, y, z];
  const a = p(0.033, 0.047, -0.297),
    b = p(0.767, 0.198, -0.343),
    t = p(1.797, 0.316, 0.257),
    q = p(0.583, 0.093, 0.397),
    r = p(0.082, 0, 0.396);
  const cloth = (a: V, b: V, c: V, tone: number) => {
    k.tri(a, b, c, tone, Fx.lacquer);
    k.tri(c, b, a, tone, Fx.lacquer);
  };
  cloth(a, b, q, c);
  cloth(q, r, a, cream);
  cloth(b, t, q, c);
  for (const [u, v] of [
    [a, b],
    [b, t],
    [t, q],
    [r, q],
  ])
    k.rod(u, v, 0.036, gold, Fx.chrome, 6, 0.027);
  for (let j = 0; j < 5; j++) {
    const u = 0.121 + 0.171 * j;
    const f = p(0.521 + u * 1.172, 0.129 + u * 0.188, 0.323 - u * 0.084);
    const g = p(0.683 + u * 1.187, 0.176 + u * 0.188, 0.637 - u * 0.337);
    const h = p(0.711 + u * 1.172, 0.164 + u * 0.191, 0.328 - u * 0.106);
    cloth(f, g, h, j % 2 ? c : cream);
    k.rod(g, f, 0.012, gold, Fx.chrome, 5);
  }
  k.oval(...t, 0.122, 0.133, 0.127, light, Fx.lamp, 7, 4);
}
export function swallows(g: Grounds) {
  const { scene, camera } = g.s.view,
    k = new Kit();
  const root = new T.Group();
  root.position.set(g.x, 9.528, g.z);
  scene.add(root);
  g.draw((k) => {
    k.post(0, 11.714, 0, 0.111, 6.344, jade, Fx.lacquer, 9);
    k.post(0, 14.116, 0, 0.317, 0.791, gold, Fx.chrome, 12, 0.197);
    k.post(0, 6.394, 0, 0.079, 3.246, gold, Fx.chrome, 9);
    k.post(0, 6.311, 0, 0.841, 0.417, jade, Fx.lacquer, 10, 0.337);
    k.post(0, 4.762, 0, 0.091, 0.522, gold, Fx.chrome, 9, 0.717);
    k.oval(0, 5.841, 0, 1.461, 1.416, 1.468, 0xffd788, Fx.lamp, 13, 9, 0, 0, 0, 0.666);
    k.oval(0, 4.638, 0, 0.429, 0.614, 0.429, teal, Fx.lamp, 8, 5);
    for (let i = 0; i < 10; i++) {
      const p: V = [0.961 * sin((i * TAU) / 10), 5.876, 0.961 * cos((i * TAU) / 10)];
      k.rod(p, [0, 7.103, 0], 0.043, gold, Fx.chrome, 6);
      k.rod(p, [0, 4.681, 0], 0.043, jade, Fx.lacquer, 6);
      k.oval(...p, 0.167, 0.429, 0.166, i % 2 ? red : teal, Fx.lamp, 7, 5);
    }
  });
  g.lamp(0, 0, 10.647, 0xffb659, 0.414);
  driven(k);
  g.s.view.mesh(k, root);
  const birds = enamel.map((color, i) => {
    const p = new T.Group();
    p.rotation.y = (i * TAU) / 6;
    root.add(p);
    k.post(0, -1, 3.933, 0.021, 1, gold, Fx.chrome, 5);
    const string = g.s.view.mesh(k, p);
    const bird = new T.Group();
    bird.rotation.y = -Math.PI / 2;
    p.add(bird);
    swallow(k, color);
    g.s.view.mesh(k, bird);
    const wings = [-1, 1].map((d) => {
      feathers(k, d, color);
      return g.s.view.mesh(k, bird);
    });
    return { string, bird, wings };
  });
  return (t: number) => {
    root.visible = root.position.distanceToSquared(camera.position) < 153 ** 2;
    if (!root.visible) return;
    root.rotation.y = (t * TAU) / 16;
    for (let i = 0; i < birds.length; i++) {
      const { string, bird, wings } = birds[i];
      const phase = (t * TAU) / 4 + (i * TAU) / 6;
      const depth = 3.512 + 0.672 * sin(phase) + 0.581 * cos(2 * phase);
      string.scale.y = depth;
      bird.position.set(0, -depth, 3.933);
      bird.rotation.x = 0.097 * cos(phase);
      const beat = 0.219 + 0.486 * sin(phase * 2 - i * 0.711);
      wings[0].rotation.z = -beat;
      wings[1].rotation.z = beat;
    }
  };
}
