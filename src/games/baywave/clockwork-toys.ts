import * as T from "three";
import { Fx, Kit } from "./kit";
import { TAU } from "./map";
import { loft } from "./machine";
import { metal, gear, rivets } from "./wind-up";
import { raisedLetters } from "./raised-letters";
import { star } from "./postcard";
import { modelEngine } from "./garden-train";
import { mailPlane, centerLine, prop } from "./mail-plane";
import { steed } from "./carousel";
import { tugboat, keelHeight } from "./tugboat";
import type { Scenery } from "./scenery";

const { amber, edge, navy, brass, deep, linen, enamel, copper, red } = metal;
const { PI, sin, cos } = Math;
const interval = (loft.east - loft.inner) / 4;
const colors = [red, deep, 0x3152a3, 0x067171];

function booth(k: Kit, i: number) {
  const c = colors[i];
  k.box(0, 3.1, -4.11, 4.286, 4.453, 0.149, navy, Fx.satin);
  for (const d of [-1, 1]) {
    k.post(d * 1.999, 0.617, 0.104, 0.105, 4.768, brass, Fx.chrome, 12);
    k.post(d * 1.998, 0.842, 0.104, 0.169, 0.54, c, Fx.lacquer, 12, 0.11);
    for (let j = 0; j < 5; j++) {
      const x = d * (2.011 - j * 0.127);
      k.oval(x, 3.342 + 0.341 * j, -3.824, 0.535, 4.227 - 0.291 * j, 0.492, j % 2 ? red : c, Fx.satin, 10, 8);
      k.oval(x, 5.373 - 0.113 * j, -0.11, 0.471, 0.916, 0.354, j % 2 ? edge : c, Fx.lacquer, 8, 6);
    }
    k.box(0, 2.96 + d * 2.088, 0.078, 4.172, 0.127, 0.201, brass, Fx.chrome);
    k.box(0, 2.96 + d * 2.007, -0.013, 4.038, 0.037, 0.122, linen, Fx.lamp);
  }
  for (let j = 0; j < 8; j++) {
    const a = (j * TAU) / 8;
    star(k, 1.377 * sin(a), 3.014 + 1.668 * cos(a), -3.91, j % 2 ? 0.27 : 0.171, linen, Fx.lamp);
  }
  k.box(0, 0.716, 0.066, 3.807, 0.771, 0.144, c, Fx.lacquer);
  raisedLetters(k, ["AIR MAIL", "RAIL WORKS", "BAY FAIR", "HACHI"][i], 0, 0.635, 0.239, 0.298, linen, 1.069, Fx.lamp);
  k.box(0, 5.224, -1.733, 3.761, 0.117, 2.132, linen, Fx.lamp);
  k.post(0, 0.875, -2.071, 1.963, 0.233, copper, Fx.chrome, 26, 1.811);
  k.post(0, 1.079, -2.071, 1.84, 0.051, amber, Fx.lamp, 26);
}
function pedestal(k: Kit, i: number) {
  k.post(0, 0, 0, 1.804, 0.241, colors[i], Fx.lacquer, 30);
  k.post(0, 0.232, 0, 1.793, 0.068, edge, Fx.chrome, 30);
  rivets(k, 0.12, 1.797, 22, 0.067, amber);
  if (i === 0) {
    k.post(0, 0.264, 0, 0.071, 1.616, brass, Fx.chrome, 9);
    k.post(0, 0.286, 0, 0.326, 0.422, copper, Fx.chrome, 12, 0.121);
  } else if (i === 1) {
    for (const d of [-1, 1]) k.box(d * 0.319, 0.388, 0, 0.099, 0.193, 3.01, navy, Fx.chrome);
    for (let j = -3; j <= 3; j++) k.box(0, 0.329, 0.446 * j, 1.411, 0.117, 0.193, 0x7d3431, Fx.deck);
    k.local(0, 0.478, 0, 0, () => k.scale(1.14, () => modelEngine(k)));
  } else if (i === 2) {
    k.post(0, 0.188, 0, 0.056, 3.155, brass, Fx.chrome, 12);
    k.oval(0, 3.328, 0, 0.26, 0.274, 0.269, amber, Fx.lamp, 10, 7);
  } else {
    for (let j = 0; j < 14; j++) {
      const a = (j * TAU) / 14;
      k.oval(
        1.331 * sin(a),
        0.329,
        1.331 * cos(a),
        1.067,
        0.414,
        0.624,
        j % 2 ? enamel : 0x2855af,
        Fx.lacquer,
        10,
        6,
        0,
        a,
        0.236,
      );
    }
  }
}
export function toys(s: Scenery, parent: T.Group) {
  const root = new T.Group(),
    k = new Kit();
  parent.add(root);
  root.position.set(loft.inner + 0.5 * interval - parent.position.x, 0, loft.lip - parent.position.z);
  colors.forEach((_, i) => {
    k.local(i * interval, 0, 0, 0, () => booth(k, i));
    s.view.lamps.lamp(loft.inner + (i + 0.5) * interval, loft.lip - 1.144, 6.86, 0xffc074, 0.47);
  });
  s.view.mesh(k, root);
  const turns = colors.map((_, i) => {
    pedestal(k, i);
    const deck = s.view.mesh(k, root);
    deck.position.set(i * interval, 1.13, -2.071);
    gear(k, 0.836, 16, brass);
    const pin = s.view.mesh(k, root);
    pin.position.set(i * interval, 3.017, -3.653);
    return { deck, pin };
  });
  k.local(0, -centerLine, 0, 0, () => mailPlane(k, true));
  const air = s.view.mesh(k, turns[0].deck);
  air.scale.setScalar(0.222);
  prop(k);
  const rotor = s.view.mesh(k, air);
  rotor.position.z = -4.779;
  steed(k, linen, 0x196f87, red);
  const pony = s.view.mesh(k, turns[2].deck);
  k.local(0, -keelHeight, 0, 0, () => tugboat(k, false));
  const boat = s.view.mesh(k, turns[3].deck);
  boat.scale.setScalar(0.142);
  return (t: number) => {
    const eye = s.view.camera.position;
    root.visible = Math.abs(eye.x - 1625) < 87 && Math.abs(eye.z - loft.lip) < 76;
    if (!root.visible) return;
    const a = PI * t * 0.5;
    for (const [i, { deck, pin }] of turns.entries()) {
      pin.rotation.z = a * (i % 2 ? 1 : -1);
      deck.rotation.y = PI * 0.5 + i * 1.837 + a * (i % 2 ? -0.248 : 0.248);
    }
    air.position.y = 1.848 + 0.306 * sin(a);
    air.rotation.set(0.144 * sin(a + 0.83), 0, 0.251 * cos(a));
    rotor.rotation.z = 47 * t;
    pony.position.y = 0.681 + 0.281 * cos(2 * a);
    pony.rotation.z = 0.063 * sin(2 * a);
    boat.position.y = 0.387 + 0.058 * sin(a);
    boat.rotation.set(0.036 * sin(a), 0, 0.046 * sin(2 * a));
  };
}
