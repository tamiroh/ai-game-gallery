import * as T from "three";
import { prismSites, cornerCenter } from "./prism-plan";
import { Fx, Kit, type V } from "./kit";
import { smooth, TAU } from "./map";
import { raisedLetters } from "./raised-letters";
import { type Scenery } from "./scenery";
import { face, pupil } from "./street-cats";

const { sin, cos, PI } = Math;
const night = 0x232544,
  blue = 0x466cd5,
  cream = 0xffebcc,
  pink = 0xfb467a,
  rim = 0x49edfd,
  gold = 0xffbc3b;
const collar = 0x30a6c6;
function nebula(k: Kit) {
  k.box(0, 8.182, 13.561, 14.71, 0.53, 8.412, night, Fx.panel);
  k.box(0, 8.227, 13.861, 13.83, 0.146, 8.436, pink, Fx.neon);
  k.box(0, 8.543, 13.772, 14.42, 0.14, 8.198, blue, Fx.lacquer);
  k.box(0, 20.97, 15.443, 0.481, 0.251, 12.261, night);
  k.box(0, 21.329, 13.218, 14.516, 0.748, 7.272, night, Fx.panel);
  k.box(0, 20.885, 13.941, 14.516, 0.189, 6.146, night, Fx.panel);
  for (const wall of [-1, 1]) {
    k.box(0, 20.761, 13.914 + wall * 2.994, 14.522, 0.117, 0.152, rim, Fx.neon);
    k.box(wall * 7.198, 20.812, 13.914, 0.132, 0.116, 6.186, rim, Fx.neon);
  }
  for (let j = -2; j <= 2; j++) k.post(j * 2.976, 20.732, 15.53, 0.272, 0.082, 0xfff0cc, Fx.lamp, 11);
  for (const d of [-1, 1]) {
    k.rod([d * 4.862, 21.43, 10.721], [d * 0.319, 21, 20.818], 0.126, blue, Fx.chrome, 8);
    k.rod([d * 4.362, 8.066, 10.859], [d * 6.956, 8.221, 17.711], 0.176, blue, Fx.chrome, 8);
    k.box(6.981 * d, 14.61, 10.2, 0.588, 13.068, 2.992, night, Fx.panel);
    k.box(6.986 * d, 14.61, 11.707, 0.147, 13.07, 0.188, d === 1 ? rim : pink, Fx.neon);
    for (let j = 0; j < 7; j++) {
      const a = d * (0.4 + 0.166 * sin(j * 2.3));
      const x = 12.147 * sin(a),
        z = 12.147 * cos(a);
      k.rod(
        [x, 9.39 + j * 1.628, z - 0.135],
        [x, 9.39 + j * 1.628, z + 0.136],
        0.126 + (j % 3) * 0.041,
        j % 2 ? rim : gold,
        Fx.neon,
        6,
      );
    }
  }
  k.box(0, 23.338, 17.294, 12.961, 4.148, 0.58, blue, Fx.panel);
  for (const y of [21.385, 25.29]) k.box(0, y, 17.581, 13.267, 0.079, 0.146, pink, Fx.neon);
  raisedLetters(k, "LUNA", 0, 23.797, 17.619, 1.777, cream, 1.151, Fx.neon);
  for (const d of [-1, 1]) {
    k.rod([5.201 * d, 23.797, 17.605], [5.201 * d, 23.797, 17.771], 0.674, gold, Fx.lamp, 22);
    k.rod([5.388 * d, 23.954, 17.614], [5.388 * d, 23.954, 17.787], 0.576, blue, Fx.panel, 22);
  }
}
function star(k: Kit, r: number, z: number, ink: number) {
  const p = (i: number, h: number): V => {
    const a = (i * PI) / 5,
      rad = r * (i % 2 ? 0.531 : 1);
    return [sin(a) * rad, cos(a) * rad, h];
  };
  for (let i = 0; i < 10; i++) {
    const a = p(i, z),
      b = p(i + 1, z),
      c = p(i + 1, -z),
      d = p(i, -z);
    k.tri([0, 0, z + 0.164], b, a, ink, Fx.neon);
    k.tri([0, 0, -z - 0.164], d, c, ink, Fx.lamp);
    k.quad(a, b, c, d, ink, Fx.lacquer);
  }
}
export function headphones(k: Kit) {
  for (const d of [-1, 1]) {
    const a: V = [0.202 * d, 0.018, -0.017],
      b: V = [0.264 * d, 0.021, 0.008];
    k.rod(a, b, 0.122, night, Fx.rubber, 22);
    k.rod([0.251 * d, 0.02, 0.001], [0.282 * d, 0.022, 0.009], 0.115, collar, Fx.lacquer, 22, 0.094);
    k.rod([0.276 * d, 0.022, 0.009], [0.289 * d, 0.023, 0.01], 0.091, rim, Fx.neon, 22);
    k.rod([0.285 * d, 0.023, 0.009], [0.294 * d, 0.024, 0.012], 0.077, blue, Fx.lacquer, 22);
    k.rod([0.29 * d, 0.023, 0.012], [0.301 * d, 0.023, 0.014], 0.042, pink, Fx.lamp, 18);
  }
  for (let i = 0; i < 20; i++) {
    const p = (j: number): V => [0.238 * cos((j * PI) / 20), 0.061 + 0.201 * sin((j * PI) / 20), -0.079];
    k.rod(p(i), p(i + 1), 0.026, blue, Fx.lacquer, 7);
  }
}
function paw(k: Kit, d: number) {
  k.oval(0, 0, -2.427, 2.371, 2.133, 6.223, d === 1 ? night : 0xf09037, Fx.paint, 14, 8);
  k.oval(0, 0, -0.95, 2.541, 2.248, 2.81, cream, Fx.paint, 16, 10);
  k.oval(0, 0, 0.287, 2.727, 2.176, 2.681, cream, Fx.paint, 16, 10);
  for (let j = -1; j <= 1; j++) {
    k.oval(0.709 * j, 0.071, 0.973, 1.035, 1.422, 1.632, cream, Fx.paint, 12, 7);
    k.oval(0.709 * j, 0.186, 1.747, 0.419, 0.476, 0.131, 0xff9495, Fx.lacquer, 9, 6);
  }
  k.oval(0, -0.571, 1.461, 1.062, 0.659, 0.381, 0xff9697, Fx.lacquer, 12, 7);
}

export function lunaDisplay(s: Scenery) {
  const { x, z } = prismSites[0].point(-cornerCenter, cornerCenter);
  const angle = -PI / 4;
  s.kit.local(x, 0, z, angle, () => {
    nebula(s.kit);
    s.kit.oval(0, 10.793, 13.28, 7.939, 5.805, 5.853, cream, Fx.paint, 19, 11);
    s.kit.oval(0, 11.134, 13.483, 8.178, 1.519, 5.956, pink, Fx.lacquer, 22, 8);
    s.kit.oval(0, 10.429, 16.582, 1.123, 1.142, 1.13, gold, Fx.chrome, 14, 8);
    s.kit.box(0, 10.271, 17.109, 0.69, 0.087, 0.065, night);
  });
  s.flush(715);
  const mount = new T.Group();
  mount.position.set(x, 0, z);
  mount.rotation.y = angle;
  s.view.scene.add(mount);
  const k = new Kit();
  const mesh = (root: T.Object3D = mount) => s.view.mesh(k, root);
  face(k, 2);
  headphones(k);
  const head = mesh();
  head.scale.setScalar(17.793);
  pupil(k, 2);
  const eyes = mesh(head);
  eyes.position.y = 0.021;
  const paws = [-1, 1].map((d) => {
    paw(k, d);
    return mesh();
  });
  const bob = new T.Group();
  mount.add(bob);
  bob.position.set(0, 20.93, 21.035);
  const length = 10.412;
  k.rod([0, 0, 0], [0, -length, 0], 0.032, 0x93dbea, Fx.chrome, 6);
  k.oval(0, -length + 0.946, 0, 0.34, 0.34, 0.34, cream, Fx.neon, 8, 6);
  mesh(bob);
  star(k, 1.075, 0.19, gold);
  star(k, 0.847, 0.217, 0xffec82);
  const charm = mesh(bob);
  charm.position.y = -length;
  return (time: number) => {
    mount.visible = mount.position.distanceToSquared(s.view.camera.position) < (s.view.low ? 236 : 461) ** 2;
    if (!mount.visible) return;
    const t = (time * TAU) / 6.613;
    const spin = (phase: number) => 0.558 * sin(phase) - 0.013 * sin(3 * phase);
    const swing = spin(t),
      look = spin(t - 0.166);
    bob.rotation.z = swing;
    charm.rotation.set(0.16 * sin(t * 3), 0.49 * sin(t * 2), -swing + 0.23 * sin(t * 3.0));
    const blink = smooth(0.996, 0.967, cos(2 * t + 0.17 * sin(3 * t)));
    head.position.set(0.891 * look, 14.325 + 0.376 * sin(t * 2 - 0.83), 14.177 + 0.21 * cos(2 * t));
    head.rotation.set(0.25 + 0.14 * cos(2 * t), 0.842 * look, 0.116 * sin(t - 0.83), "YXZ");
    eyes.scale.y = 0.083 + 0.917 * blink;
    eyes.position.x = look * 0.011;
    for (let i = 0; i < 2; i++) {
      const d = 2 * i - 1;
      const reach = smooth(0.166, 0.626, d * spin(t + 0.254));
      const hand = paws[i];
      hand.position.set(d * (3.86 + 0.64 * reach), 9.625 + 1.846 * reach, 17.281 + (d < 0 ? 1.642 : 1.808) * reach);
      hand.rotation.set(-0.237 * reach, d * (0.153 + 0.051 * reach), -0.243 * reach * d);
    }
  };
}
