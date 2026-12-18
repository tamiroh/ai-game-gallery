import * as T from "three";
import { Grounds } from "./grounds";
import { Fx, Kit, type V } from "./kit";
import { TAU } from "./map";
import { raisedLetters } from "./raised-letters";
import { type Scenery, cream, iron } from "./scenery";
import { axle, flap, kingfisher, shoulder, wingLink } from "./wing-link";

const { PI, cos, sin } = Math;
const gilt = 0xe69937,
  enamel = 0x115074,
  azure = 0x0da2ac,
  cobalt = 0x1e3f88,
  plum = 0x352135;
const mango = 0xff821f,
  light = 0x75fff9,
  ivory = 0xffdf9e,
  cherry = 0xdb412d;
const { stroke, crank, drop, link } = wingLink;
const pin = -1.653;
function machine(k: Kit) {
  k.box(0, 4.091, 0.522, 9.481, 0.459, 1.819, enamel, Fx.panel);
  k.box(0, 3.831, 0.522, 10.772, 0.177, 1.903, gilt, Fx.chrome);
  k.box(0, 3.729, 0.522, 9.193, 0.061, 0.987, ivory, Fx.lamp);
  k.post(0, 4.037, 0.314, 0.478, 3.411, plum, Fx.chrome, 12);
  k.post(0, 4.337, 0.314, 1.001, 0.461, gilt, Fx.bronze, 12, 0.676);
  k.post(0, 4.798, 0.314, 0.641, 1.616, cobalt, Fx.panel, 12);
  for (const d of [-1, 1]) {
    k.local(0, 4.609, 0.518 + 1.041 * d, d === 1 ? 0 : PI, () => {
      k.box(0, 0, 0, 5.291, 1.248, 0.183, plum, Fx.panel);
      raisedLetters(k, "KINGFISHER", 0, 0, 0.148, 0.501, ivory, 0.958, Fx.lamp);
      for (const v of [-1, 1]) k.box(0, 0.424 * v, 0.088, 5.498, 0.045, 0.063, gilt, Fx.chrome);
    });
    const x = d * 4.923;
    k.post(x, 0, 0, 1.099, 0.287, enamel, Fx.marble, 12, 0.991);
    k.post(x, 0.283, 0, 1, 0.253, gilt, Fx.chrome, 12, 0.87);
    k.post(x, 0.534, 0, 0.818, 0.873, enamel, Fx.azulejo, 12);
    k.post(x, 1.401, 0, 0.822, 0.166, gilt, Fx.chrome, 12);
    k.post(x, 1.529, 0, 0.69, 2.731, enamel, Fx.panel, 12, 0.536);
    for (let j = 0; j < 12; j++) {
      const a = (TAU * (j + 0.5)) / 12;
      k.rod(
        [x + 0.661 * sin(a), 1.511, 0.661 * cos(a)],
        [x + 0.546 * sin(a), 3.748, 0.546 * cos(a)],
        0.051,
        j % 3 ? gilt : light,
        j % 3 ? Fx.chrome : Fx.lamp,
        6,
      );
    }
    k.post(x, 3.346, 0, 0.645, 0.401, gilt, Fx.chrome, 12, 0.883);
    k.post(x, 4.204, 0, 0.673, 0.267, cobalt, Fx.lacquer, 12, 0.569);
    k.oval(x, 4.789, 0, 0.869, 0.911, 0.844, light, Fx.lamp, 10, 6);
    k.rod([x, 2.587, 0], [x - d * 1.937, 3.91, 0], 0.181, enamel, Fx.panel, 8, 0.113);
    const u = axle * d;
    k.rod([u, 4.021, -0.21], [u, shoulder - drop, 0], 0.354, enamel, Fx.panel, 8, 0.216);
    k.rod([u, shoulder - drop, -1.492], [u, shoulder - drop, 1.883], 0.162, gilt, Fx.chrome, 10);
    k.rod([u, shoulder - drop, 1.693], [u, shoulder - drop, 1.991], 0.311, plum, Fx.chrome, 12, 0.231);
    k.rod([u, shoulder - drop, 1.935], [u, shoulder - drop, 2.111], 0.182, ivory, Fx.lamp, 8);
    k.rod([0.285 * d, 5.734, 0.212], [d, shoulder, 0.08], 0.179, gilt, Fx.chrome, 9);
    k.rod([d, shoulder, -1.421], [d, shoulder, 1.313], 0.272, plum, Fx.chrome, 10);
  }
}
function bird(k: Kit) {
  k.oval(0, 7.582, 0.627, 2.584, 2.746, 5.524, mango, Fx.lacquer, 24, 16, -0.228);
  k.oval(0, 8.222, 1.093, 2.636, 2.141, 5.197, enamel, Fx.lacquer, 22, 12, -0.189);
  k.oval(0, 8.524, -1.537, 3.017, 2.921, 3.047, azure, Fx.lacquer, 22, 14);
  k.oval(0, 7.914, -1.839, 2.812, 1.745, 2.531, cream, Fx.lacquer, 20, 10);
  k.oval(0, 8.488, -1.684, 3.221, 1.418, 2.817, cobalt, Fx.lacquer, 22, 12);
  k.rod([0, 8.44, -2.784], [0, 8.203, -6.221], 0.513, plum, Fx.lacquer, 10, 0.027);
  k.rod([0, 8.214, -2.924], [0, 8.184, -6.073], 0.394, gilt, Fx.chrome, 8, 0.014);
  k.rod([0, 8.442, -2.723], [0, 8.399, -3.153], 0.615, enamel, Fx.chrome, 10, 0.496);
  for (let i = -3; i <= 3; i++) {
    k.oval(
      i * 0.208,
      9.71 - 0.039 * i * i,
      -1.191,
      0.328,
      0.464,
      2.124,
      i % 2 ? cobalt : azure,
      Fx.lacquer,
      9,
      7,
      0.251,
      0.133 * i,
      0,
      0.834,
    );
    k.oval(
      i * 0.393,
      7.45,
      3.894,
      0.776,
      0.284,
      4.293 - 0.157 * Math.abs(i),
      i % 2 === 0 ? enamel : azure,
      Fx.lacquer,
      11,
      7,
      -0.094,
      0.181 * i,
      -0.144 * i,
      0.782,
    );
    k.oval(
      i * 0.647,
      7.57,
      5.153 - 0.117 * Math.abs(i),
      0.697,
      0.345,
      0.568,
      i % 2 ? gilt : light,
      i % 2 ? Fx.chrome : Fx.lamp,
      9,
      6,
      -0.094,
      0.181 * i,
      -0.144 * i,
      0.731,
    );
  }
  for (const d of [-1, 1]) {
    const rot = d * 0.955;
    k.oval(d * 1.414, 8.276, -1.315, 0.458, 1.015, 1.447, mango, Fx.lacquer, 14, 8, 0.261, 0, d * 0.197);
    k.oval(d * 1.146, 8.729, -2.455, 1.012, 1.08, 0.507, gilt, Fx.chrome, 18, 10, 0, -rot);
    k.oval(d * 1.205, 8.732, -2.537, 0.869, 0.921, 0.496, plum, Fx.lacquer, 16, 9, 0, -rot);
    k.oval(d * 1.279, 8.86, -2.734, 0.254, 0.291, 0.211, cream, Fx.lamp, 9, 5, 0, -rot);
    k.oval(d * 1.411, 8.586, -2.623, 0.135, 0.144, 0.155, ivory, Fx.lamp, 8, 5);
    for (let j = 0; j < 3; j++)
      k.oval(d * (1.348 - 0.031 * j), 9.181 - 0.066 * j, -1.886 + 0.416 * j, 0.328, 0.341, 0.318, light, Fx.lamp, 8, 6);
    for (let j = 0; j < 5; j++)
      k.oval(
        d * 0.258,
        6.374 - 0.065 * cos(j * 0.48),
        -0.491 + j * 0.421,
        0.747,
        0.222,
        0.674,
        j % 2 ? gilt : mango,
        Fx.chrome,
        9,
        6,
        -0.071,
        0,
        d * 0.347,
      );
  }
}
function wing(k: Kit, d: number) {
  k.rod([0, 0, 0], [d * 5.289, 0.192, -0.424], 0.481, enamel, Fx.lacquer, 12, 0.348);
  k.rod([0, 0, -0.784], [d * 5.306, 0.021, -0.859], 0.235, gilt, Fx.chrome, 9, 0.162);
  k.rod([0, 0, -0.429], [d * 5.328, 0.157, -0.719], 0.304, azure, Fx.lacquer, 9, 0.144);
  for (let i = 0; i < 8; i++) {
    const x = d * (0.221 + 0.703 * i);
    k.oval(
      x,
      0.013 * i,
      0.984 - 0.097 * i,
      0.961,
      0.255,
      4.357 - 0.178 * i,
      i % 3 === 1 ? cobalt : enamel,
      Fx.lacquer,
      11,
      7,
      0.099,
      -d * 0.112,
      0.108 * d,
      0.692,
    );
    k.oval(
      x,
      0.034 * i,
      0.633 - 0.084 * i,
      1.012,
      0.389,
      3.374 - i * 0.103,
      azure,
      Fx.lacquer,
      12,
      7,
      0.071,
      -d * 0.147,
      -0.034 * d,
      0.783,
    );
    k.oval(
      x,
      0.043 * i,
      0.071 - 0.053 * i,
      0.97,
      0.491,
      1.873,
      gilt,
      Fx.chrome,
      10,
      6,
      0.015,
      -d * 0.106,
      0.219 * d,
      0.776,
    );
    k.oval(
      x,
      -0.266 + 0.034 * i,
      0.146 - 0.036 * i,
      0.569,
      0.222,
      1.061,
      ivory,
      Fx.lamp,
      10,
      6,
      0.067,
      -d * 0.127,
      0.153 * d,
      0.756,
    );
    k.oval(
      x - 0.146 * d,
      -0.139 + 0.012 * i,
      2.377 - 0.157 * i,
      0.483,
      0.213,
      0.573,
      i % 2 ? ivory : light,
      Fx.lamp,
      9,
      6,
      0.17,
    );
  }
  k.rod([d * crank, 0, -0.241], [d * crank, 0, pin], 0.209, iron, Fx.chrome, 10);
  k.rod([d * crank, 0, -0.859], [d * crank, 0, -1.264], 0.339, gilt, Fx.bronze, 12);
  k.rod([d * crank, 0, -1.944], [d * crank, 0, -1.378], 0.157, ivory, Fx.lamp, 8);
  k.rod([d * 5.283, 0.161, -0.959], [d * 5.283, 0.161, 0.354], 0.386, gilt, Fx.chrome, 10);
}
function primaries(k: Kit, d: number) {
  const shade = [enamel, azure, cream, cobalt, azure, enamel, cream, azure, cobalt];
  for (let i = 0; i < 9; i++) {
    const a = d * (1.375 - 0.129 * i);
    const length = 5.27 - 0.266 * i;
    const p = (u: number, y: number): V => [u * length * sin(a), y - 0.054 * i, u * length * cos(a)];
    k.oval(...p(0.455, 0), 0.873, 0.261, length * 1.141, shade[i], Fx.lacquer, 14, 8, 0, a, -0.239 * d, 0.773);
    k.oval(...p(0.852, 0), 0.696, 0.322, length * 0.115, gilt, Fx.chrome, 10, 6, 0, a, -0.239 * d, 0.687);
    k.oval(...p(0.941, 0), 0.484, 0.254, length * 0.081, i % 2 ? light : ivory, Fx.lamp, 8, 6, 0, a, -0.239 * d, 0.533);
    k.rod(p(0, 0.034), p(0.817, -0.094), 0.043, gilt, Fx.chrome, 6, 0.019);
  }
}
function drive(k: Kit, d: number) {
  k.ring(0, 0, 0, 1.019, 0.148, enamel, Fx.chrome, 28);
  k.ring(0, 0, -0.128, 1.045, 0.064, gilt, Fx.chrome, 28);
  k.ring(0, 0, 0.14, 1.048, 0.047, light, Fx.lamp, 28);
  for (let j = 0; j < 8; j++) {
    const a = (TAU * j) / 8;
    k.box(0.587 * cos(a), 0.587 * sin(a), 0, 0.88, 0.124, 0.178, gilt, Fx.chrome, 0, 0, a);
    k.rod([1.038 * cos(a), 1.038 * sin(a), 0.117], [1.038 * cos(a), 1.038 * sin(a), 0.234], 0.083, ivory, Fx.lamp, 8);
  }
  k.rod([0, 0, -0.194], [0, 0, 0.204], 0.349, gilt, Fx.chrome, 14);
  k.rod([0, 0, -0.231], [0, 0, 0.267], 0.199, cherry, Fx.chrome, 10);
  k.rod([d * stroke, 0, 0], [d * stroke, 0, -0.533], 0.187, gilt, Fx.chrome, 12);
}
function arm(k: Kit) {
  k.box(link * 0.5, 0, 0, link, 0.185, 0.214, gilt, Fx.chrome);
  k.box(link * 0.5, 0, 0, link - 0.515, 0.098, 0.247, plum, Fx.panel);
  for (const x of [0, link]) {
    k.rod([x, 0, -0.182], [x, 0, 0.175], 0.281, enamel, Fx.lacquer, 12);
    k.rod([x, 0, -0.236], [x, 0, 0.194], 0.191, ivory, Fx.lamp, 10);
    k.rod([x, 0, -0.266], [x, 0, 0.213], 0.106, gilt, Fx.bronze, 7);
  }
}
function linkage(s: Scenery, root: T.Group, d: number) {
  const part = (build: (k: Kit, d: number) => void, parent: T.Object3D = root) => {
    const k = new Kit();
    build(k, d);
    return s.view.mesh(k, parent);
  };
  const upper = part(wing),
    feathers = part(primaries, upper),
    wheel = part(drive),
    rear = part(drive),
    rod = part(arm);
  wheel.position.set(d * axle, shoulder - drop, pin + 0.538);
  rear.position.set(d * axle, shoulder - drop, 1.371);
  rear.rotation.y = PI;
  upper.position.set(d, shoulder, 0);
  feathers.position.set(d * 5.283, 0.161, -0.264);
  return ({ angle, phase, u, v, pitch }: ReturnType<typeof flap>) => {
    upper.rotation.z = d * angle;
    feathers.rotation.z = d * (-0.164 - 0.201 * cos(phase));
    wheel.rotation.z = d * phase;
    rear.rotation.z = PI - d * phase;
    rod.position.set((u + 1) * d, shoulder + v, pin);
    rod.rotation.z = d === 1 ? pitch : PI - pitch;
  };
}
export function clockworkBird(s: Scenery) {
  const g = new Grounds(s, kingfisher.x, kingfisher.z);
  g.draw(machine);
  g.draw(bird);
  const root = new T.Group();
  s.view.scene.add(root);
  root.position.set(g.x, 0, g.z);
  const left = linkage(s, root, -1),
    right = linkage(s, root, 1);
  for (const d of [-1, 1]) {
    g.solid(d * 4.923, 0, 2.073, 2.074, 4.807);
    g.lamp(d * 3.717, -0.941, 13.529, d > 0 ? ivory : light, 0.831);
  }
  g.lamp(0, 3.843, 11.241, ivory, 0.617);
  g.finish(541);
  return (t: number) => {
    root.visible = root.position.distanceToSquared(s.view.camera.position) < 541 ** 2;
    if (!root.visible) return;
    const pose = flap(t);
    left(pose);
    right(pose);
  };
}
