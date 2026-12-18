import { Group } from "three";
import { coastSite, coastTop, liftDoor, liftOrigin, terraceHeight, walkStart } from "./coast-route";
import { Kit, Fx } from "./kit";
import { raisedLetters } from "./raised-letters";
import type { Scenery } from "./scenery";
import type { Simulation } from "./simulation";

const ink = 0x29303a,
  jade = 0x1d564e,
  brass = 0xc88a3f,
  gold = 0xffcd69,
  ruby = 0x8c2941,
  cream = 0xffecc3,
  wood = 0x6c3831;
function shell(k: Kit) {
  for (const d of [-1, 1]) {
    k.box(d * 1.793, 2.114, 0, 0.337, 4.208, 4.101, jade, Fx.panel);
    k.box(d * 1.508, 1.581, -1.909, 1.042, 3.138, 0.251, jade, Fx.panel);
    k.box(d * 1.036, 1.641, -2.068, 0.124, 3.278, 0.219, brass, Fx.chrome);
    k.box(d * 1.771, 1.672, -2.073, 0.074, 3.301, 0.094, gold, Fx.lamp);
  }
  k.box(0, 3.682, -1.926, 4.043, 1.203, 0.341, ink, Fx.woodgrain);
  k.box(0, 4.174, 0, 4.376, 0.331, 4.237, ink, Fx.roof);
  k.box(0, 4.001, 0, 4.417, 0.095, 4.276, gold, Fx.lamp);
  k.box(0, 3.144, 1.71, 3.876, 2.013, 0.187, jade, Fx.panel);
  k.box(0, 0.201, 1.711, 3.776, 0.46, 0.187, wood, Fx.woodgrain);
  k.local(0, 3.571, -2.134, Math.PI, () => raisedLetters(k, "COAST", 0, 0, 0, 0.457, cream, 1.151, Fx.lamp));
  k.flat(0, 0.016, -2.807, 3.626, 1.433, ruby, Fx.rubber);
  k.flat(0, 0.022, -3.391, 3.511, 0.038, gold, Fx.bronze);
}
function cab(k: Kit) {
  k.box(0, -0.069, 0, 3.41, 0.147, 3.792, wood, Fx.deck);
  k.flat(0, 0.014, 0, 3.221, 3.456, ruby, Fx.rubber);
  k.flat(0, 0.022, 0, 2.948, 3.221, brass, Fx.bronze);
  k.flat(0, 0.029, 0, 2.841, 3.116, ruby, Fx.rubber);
  k.box(0, 3.307, 0, 3.503, 0.227, 3.681, jade, Fx.panel);
  k.box(0, 3.179, 0, 2.721, 0.044, 2.896, brass, Fx.chrome);
  k.box(0, 3.142, 0, 2.495, 0.052, 2.633, cream, Fx.lamp);
  k.box(0, 2.932, -1.676, 3.311, 0.566, 0.217, wood, Fx.woodgrain);
  for (const d of [-1, 1]) {
    k.box(d * 1.59, 1.619, 0, 0.182, 3.344, 3.706, jade, Fx.panel);
    k.box(d * 1.297, 1.571, -1.662, 0.621, 3.108, 0.211, wood, Fx.woodgrain);
    k.box(d * 1.001, 1.33, -1.544, 0.047, 2.713, 0.069, gold, Fx.chrome);
    k.box(d * 1.354, 1.768, -1.492, 0.066, 1.856, 0.138, cream, Fx.lamp);
    k.box(d * 1.559, 1.667, 1.705, 0.211, 3.224, 0.184, brass, Fx.chrome);
    k.box(d * 1.431, 1.109, 0, 0.105, 0.066, 3.396, gold, Fx.bronze);
    for (let i = 0; i < 6; i++) k.box(1.477 * d, 1.697, (i - 2.5) * 0.544, 0.059, 3.247, 0.029, brass, Fx.chrome);
    k.box(d * 1.46, 0.546, 0, 0.113, 0.933, 3.31, wood, Fx.deck);
    k.box(d * 1.469, 2.866, 0, 0.087, 0.041, 3.473, gold, Fx.lamp);
    k.box(0, 2.942, 0.743 * d, 3.09, 0.069, 0.103, brass, Fx.chrome);
  }
  k.box(0, 1.039, 1.521, 3.001, 0.069, 0.096, brass, Fx.chrome);
  k.box(0, 0.279, 1.739, 3.247, 0.593, 0.193, wood, Fx.deck);
  k.box(0, 0.59, 1.733, 3.274, 0.046, 0.212, brass, Fx.chrome);
  k.box(0, 2.925, 1.735, 3.194, 0.554, 0.213, wood, Fx.deck);
  k.box(0, 2.624, 1.74, 3.263, 0.058, 0.223, brass, Fx.chrome);
  k.box(0, 2.778, -1.549, 2.198, 0.288, 0.071, ink, Fx.panel);
  for (let i = -7; i <= 7; i++) k.rod([i * 0.137, 2.774, -1.528], [i * 0.137, 2.774, -1.493], 0.026, gold, Fx.lamp, 8);
  k.local(0, 2.931, 1.58, Math.PI, () => raisedLetters(k, "COAST HOTEL", 0, 0, 0, 0.217, cream, 1.017, Fx.lamp));
}
function door(k: Kit, d: number) {
  k.box(0, 1.332, 0, 1.087, 2.679, 0.074, brass, Fx.bronze);
  for (const a of [-1, 1]) {
    k.box(0, 1.373, 0.047 * a, 0.934, 2.443, 0.035, wood, Fx.woodgrain);
    k.box(0, 1.39, 0.077 * a, 0.891, 2.374, 0.037, jade, Fx.lacquer);
    k.box(0, 1.401, 0.099 * a, 0.726, 2.213, 0.031, wood, Fx.woodgrain);
    k.box(d * 0.491, 1.381, 0.059 * a, 0.053, 2.59, 0.048, gold, Fx.chrome);
    for (const b of [-1, 1]) {
      k.rod([0, 2.35, 0.117 * a], [0.273 * b, 1.4, 0.117 * a], 0.021, gold, Fx.chrome, 6);
      k.rod([0, 0.45, 0.117 * a], [0.273 * b, 1.4, 0.117 * a], 0.021, gold, Fx.chrome, 6);
    }
    k.rod([0, 1.389, 0.102 * a], [0, 1.389, 0.134 * a], 0.136, gold, Fx.bronze, 14);
  }
}
export function coastLift(s: Scenery) {
  const { x, z } = liftOrigin();
  s.kit.local(x, coastTop, z, 0, () => shell(s.kit));
  s.flush(368);
  const k = new Kit(),
    group = new Group();
  group.position.set(x, coastTop, z);
  s.view.scene.add(group);
  cab(k);
  s.view.mesh(k, group);
  const doors = [-1, 1].map((d) => {
    door(k, d);
    return s.view.mesh(k, group);
  });
  k.rod([0, 0, 0], [0, 0, 0.035], 0.043, 0xff5861, Fx.neon, 10);
  const light = s.view.mesh(k, group);
  return (sim: Simulation) => {
    const active = sim.trip === "terrace";
    const time = active ? sim.tripTime : walkStart;
    group.visible = active || s.view.camera.position.distanceToSquared(group.position) < 239 ** 2;
    if (!group.visible) return;
    group.position.y = terraceHeight(time);
    const offset = active ? liftDoor(time) * 1.094 : 0;
    doors[0].position.set(-0.542 - offset, 0, -1.737);
    doors[1].position.set(0.542 + offset, 0, -1.737);
    const f = Math.round(((group.position.y - coastSite.high) * 14) / (coastTop - 5.137));
    light.position.set(0.137 * (f + 7), 2.774, -1.484);
  };
}
