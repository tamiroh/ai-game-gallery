import * as T from "three";
import { person } from "./citizens";
import { cast, discPark, drop, flight, grab, runAt, trainer } from "./disc-run";
import { Fx, Kit } from "./kit";
import { clamp, mix, smooth, TAU } from "./map";
import { mugi } from "./mugi";
import type { Scenery } from "./scenery";
const { PI, sin, sqrt, max } = Math;
const melon = 0xff4b20,
  lemon = 0xffed53,
  milk = 0xfff8da,
  sea = 0x116e78;

export function flyingDisc(k: Kit) {
  k.post(0, -0.022, 0, 0.163, 0.033, melon, Fx.lacquer, 28);
  k.post(0, 0.011, 0, 0.163, 0.012, melon, Fx.lacquer, 28, 0.143);
  k.post(0, -0.015, 0, 0.164, 0.009, lemon, Fx.lamp, 28);
  k.post(0, 0.022, 0, 0.134, 0.003, lemon, Fx.white, 28);
  k.post(0, 0.025, 0, 0.118, 0.002, melon, Fx.lacquer, 28);
  k.post(0, -0.023, 0, 0.116, 0.003, lemon, Fx.white, 24);
  for (let i = 0; i < 3; i++) {
    const angle = (TAU * i) / 3;
    k.local(0, 0, 0, angle, () => {
      k.flat(0.021, 0.028, 0.062, 0.068, 0.031, milk);
      k.post(-0.019, 0.026, 0.062, 0.021, 0.003, lemon, Fx.lamp, 10);
    });
  }
}

function arm(s: Scenery, root: T.Group, k: Kit, color: number, skin: number, d: number) {
  k.oval(0, -0.034, 0, 0.177, 0.187, 0.191, color, Fx.paint, 12, 8);
  k.rod([0, -0.013, 0], [0, -0.223, 0], 0.091, color, Fx.paint, 10, 0.084);
  k.rod([0, -0.181, 0], [0, -0.201, 0], 0.089, milk, Fx.paint, 10);
  k.rod([0, -0.163, 0], [0, -0.323, 0], 0.064, skin, Fx.paint, 10, 0.059);
  k.oval(0, -0.317, 0, 0.122, 0.118, 0.126, skin, Fx.paint, 10, 7);
  const upper = s.view.mesh(k, root);
  const origin = upper.position.set(trainer.x, 1.365, trainer.z + d * 0.192);
  k.rod([0, 0, 0], [0, -0.342, 0], 0.065, skin, Fx.paint, 10, 0.047);
  k.rod([0, -0.221, 0], [0, -0.282, 0], 0.059, sea, Fx.paint, 10, 0.056);
  k.rod([0, -0.242, 0], [0, -0.256, 0], 0.061, milk, Fx.paint, 10, 0.058);
  k.oval(0, -0.339, 0, 0.128, 0.154, 0.113, skin, Fx.paint, 11, 7);
  k.oval(-0.042, -0.314, 0.027, 0.071, 0.102, 0.076, skin, Fx.paint, 9, 6);
  const lower = s.view.mesh(k, root);
  const down = new T.Vector3(0, -1, 0);
  const ray = new T.Vector3(),
    elbow = new T.Vector3(),
    hand = new T.Vector3(),
    axis = new T.Vector3();
  return (x: number, y: number, z: number) => {
    hand.set(x, y, z);
    ray.subVectors(hand, origin);
    const distance = clamp(ray.length(), 0.063, 0.662);
    ray.normalize();
    const along = (distance * distance + 0.321 ** 2 - 0.342 ** 2) / (2 * distance);
    axis.set(-0.454, -0.926, 0.422 * d);
    axis.addScaledVector(ray, -ray.dot(axis)).normalize();
    elbow
      .copy(origin)
      .addScaledVector(ray, along)
      .addScaledVector(axis, sqrt(max(0, 0.321 ** 2 - along * along)));
    upper.quaternion.setFromUnitVectors(down, ray.subVectors(elbow, origin).normalize());
    lower.position.copy(elbow);
    lower.quaternion.setFromUnitVectors(down, ray.subVectors(hand, elbow).normalize());
  };
}
function handler(s: Scenery, root: T.Group, k: Kit) {
  const { x, z } = trainer;
  const { coat, skin } = person(k, 2908, "stand", false, undefined, new Kit());
  k.oval(0, 1.761, 0.004, 0.433, 0.211, 0.441, sea, Fx.paint, 17, 8);
  k.oval(0, 1.718, -0.22, 0.382, 0.041, 0.232, sea, Fx.lacquer, 14, 6, -0.131);
  k.oval(0, 1.807, -0.165, 0.108, 0.078, 0.038, lemon, Fx.paint, 11, 6, -0.336);
  k.oval(0, 1.863, 0.004, 0.051, 0.035, 0.047, milk, Fx.paint, 10, 6);
  const torso = s.view.mesh(k, root);
  torso.position.set(x, 0.047, z);
  torso.rotation.y = -PI / 2;
  const right = arm(s, root, k, coat, skin, 1),
    left = arm(s, root, k, coat, skin, -1);
  return (t: number, disc: T.Vector3) => {
    const hold = smooth(cast + 0.624, cast, t) + smooth(drop - 0.493, drop, t);
    const follow = smooth(cast - 0.126, cast + 0.173, t) * smooth(cast + 0.703, cast + 0.196, t);
    const reach = smooth(8.926, 10.31, t) * smooth(12.317, 11.741, t);
    const wave = 0.077 * sin(PI * 3 * t) * reach;
    left(x + 0.104 + 0.23 * reach, 0.787 + 0.886 * reach + wave, z - 0.446 - 0.17 * reach);
    const release = 0.194 * sin((t - cast) * PI * 2) * follow;
    right(
      mix(x + 0.126, disc.x - 0.141, hold),
      mix(0.771, disc.y, hold) + release,
      mix(z + 0.428, disc.z + 0.037, hold),
    );
    s.view.contacts.stamp(x, z, PI / 2, 0.872, 1.018, 0.478, 0.063);
  };
}
export function discPlayers(s: Scenery) {
  const root = new T.Group(),
    k = new Kit();
  s.view.scene.add(root);
  root.position.set(discPark.x, 0, discPark.z);
  const dog = mugi(s, root);
  const thrower = handler(s, root, k);
  flyingDisc(k);
  const disc = s.view.mesh(k, root);
  return (clock: number) => {
    const { x, y, z } = s.view.camera.position;
    root.visible = (x - discPark.x) ** 2 + (z - discPark.z) ** 2 + y * y < 115 ** 2;
    if (!root.visible) return;
    const q = runAt(clock);
    dog(q);
    const p = flight(q);
    disc.position.set(p.x, p.y, p.z);
    const fly = clamp((q.t - cast) / (grab - cast));
    disc.rotation.set(
      0.037 * sin(PI * q.t * 2),
      TAU * 21 * fly,
      0.157 * sin(PI * fly * 2) - 0.069 * q.carrying * sin(q.phase),
      "XYZ",
    );
    thrower(q.t, disc.position);
    s.view.contacts.stamp(discPark.x + p.x, discPark.z + p.z, 0, 0.581, 0.581, 0.228 / max(1, p.y), 0.063);
  };
}
