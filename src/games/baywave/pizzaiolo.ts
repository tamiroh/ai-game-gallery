import * as T from "three";
import { face } from "./citizens";
import { type Grounds } from "./grounds";
import { Kit, Fx, tone } from "./kit";
import { limb } from "./limb";
import { dice, pizzaRhythm, smooth, TAU } from "./map";
import { cream } from "./scenery";

const { PI, sin, cos } = Math;
const olive = 0x177158,
  ink = 0x262c42,
  red = 0xcb3023;
const hair = 0x472332,
  skin = 0xe29161,
  white = 0xfff5dd;

function uniform(k: Kit) {
  for (const side of [-1, 1]) {
    const x = side * 0.126;
    k.rod([x, 0.801, 0], [side * 0.171, 0.173, 0.073 * side], 0.1, ink, Fx.paint, 8, 0.086);
    k.oval(
      side * 0.172,
      0.087,
      -0.054 + 0.071 * side,
      0.195,
      0.155,
      0.34,
      ink,
      Fx.rubber,
      10,
      6,
      0,
      -side * 0.189,
      0,
      0.557,
    );
    k.oval(side * 0.172, 0.154, -0.084 + 0.071 * side, 0.191, 0.103, 0.252, olive, Fx.rubber, 8, 4);
  }
  k.oval(0, 1.018, 0.009, 0.549, 0.684, 0.428, white, Fx.paint, 14, 8, 0, 0, 0, 0.684);
  k.oval(0, 0.867, -0.004, 0.573, 0.146, 0.447, olive, Fx.paint, 14, 6, 0, 0, 0, 0.591);
  k.box(0, 0.692, -0.172, 0.458, 0.351, 0.087, olive, Fx.panel, 0.079);
  for (const d of [-1, 1]) {
    k.box(0.171 * d, 0.677, -0.219, 0.029, 0.283, 0.023, cream, Fx.panel, 0.079);
    for (let i = 0; i < 3; i++) k.oval(0.063 * d, 1.201 - i * 0.099, -0.211, 0.031, 0.032, 0.028, ink, Fx.chrome, 7, 4);
  }
  k.oval(0, 1.329, -0.024, 0.351, 0.111, 0.351, red, Fx.paint, 10, 6);
  k.oval(0.084, 1.282, -0.182, 0.068, 0.137, 0.071, red, Fx.paint, 8, 5, 0.19, 0.091, 0.519);
}

function toque(k: Kit) {
  k.local(0, -1.364, 0, 0, () => face(k, dice(1154), skin, hair, false, false, "stand"));
  for (const side of [-1, 1])
    k.oval(0.039 * side, 0.153, -0.184, 0.098, 0.03, 0.044, hair, Fx.paint, 9, 5, 0, -0.267 * side, -side * 0.184);
  k.post(0, 0.307, 0, 0.219, 0.211, white, Fx.paint, 16, 0.21);
  k.post(0, 0.339, 0, 0.224, 0.056, olive, Fx.paint, 15);
  for (let i = 0; i < 8; i++) {
    const a = (TAU * i) / 8;
    k.oval(
      0.147 * sin(a),
      0.527 + 0.034 * sin(3 * a),
      0.146 * cos(a),
      0.246,
      0.256,
      0.227,
      white,
      Fx.paint,
      9,
      6,
      0,
      a,
      0,
      0.793,
    );
  }
  k.oval(0, 0.561, 0, 0.325, 0.236, 0.325, cream, Fx.paint, 10, 6);
}
function dough(k: Kit) {
  const crust = 0xf4c678;
  const point = (v: number, t: number, y: number) => {
    const a = v * TAU;
    const r = (0.267 + 0.013 * cos(a) + 0.022 * sin(3 * a) + 0.007 * cos(a * 7)) * t;
    const lift = 0.023 * t * t * sin(5 * a + 2 * t) + t * t * 0.019 * sin(a * 3 + t);
    return [sin(a) * r, y + lift, cos(a) * r] as [number, number, number];
  };
  for (const d of [-1, 1]) {
    k.sheet(
      32,
      6,
      (u, v) => point(u, Math.max(0.001, d === 1 ? 1 - v : v), 0.014 * d),
      () => 0xffe4ac,
      Fx.paint,
      1,
    );
  }
  for (let i = 0; i < 32; i++) {
    k.rod(
      point(i / 32, 1, 0),
      point((i + 1) / 32, 1, 0),
      0.026,
      tone(crust, 1.03 + 0.074 * sin(i * 7)),
      Fx.paint,
      7,
      0.024,
      false,
    );
  }
  for (let i = 1; i < 22; i++) {
    const u = (i * 0.382) % 1,
      r = 0.871 * Math.sqrt(i / 22);
    k.oval(...point(u, r, -0.014), 0.027, 0.009, 0.027, crust, Fx.paint, 6, 3);
  }
}

function arm(g: Grounds, root: T.Group, d: number) {
  const k = new Kit();
  k.post(0, 0, 0, 0.107, 1, white, Fx.paint, 9, 0.081);
  k.oval(0, 0, 0, 0.218, 0.637, 0.214, white, Fx.paint, 9, 6);
  k.post(0, 0.71, 0, 0.089, 0.152, red, Fx.paint, 9);
  const sleeve = g.s.view.mesh(k, root);
  k.post(0, 0, 0, 0.073, 1, skin, Fx.paint, 9, 0.041);
  k.oval(0, 0.09, 0, 0.176, 0.551, 0.173, white, Fx.paint, 9, 6);
  k.post(0, 0.224, 0, 0.087, 0.147, olive, Fx.paint, 8, 0.085);
  const wrist = g.s.view.mesh(k, root);
  k.oval(0, 0, 0, 0.129, 0.084, 0.19, skin, Fx.paint, 8, 6, 0, d * 0.327);
  k.oval(-d * 0.054, 0.024, 0.007, 0.048, 0.059, 0.103, skin, Fx.paint, 7, 5, 0, d * 0.438);
  const palm = g.s.view.mesh(k, root);
  const shoulder = new T.Vector3(0.216 * d, 1.253, -0.034);
  const reach = limb(sleeve, wrist, 0.326);
  return (x: number, y: number, z: number, spread: number, angle: number) => {
    const h = palm.position.set(x + d * spread, y - 0.054, z + d * angle);
    reach(shoulder, h, d * 0.567, -1, 0.168);
  };
}
export function pizzaiolo(g: Grounds, x: number, z: number) {
  const root = new T.Group(),
    k = new Kit();
  root.position.set(g.x + x, g.base + 0.062, g.z + z);
  root.rotation.y = PI;
  g.s.view.scene.add(root);
  uniform(k);
  g.s.view.mesh(k, root);
  toque(k);
  const head = g.s.view.mesh(k, root);
  head.position.y = 1.364;
  dough(k);
  const disc = g.s.view.mesh(k, root);
  const left = arm(g, root, -1),
    right = arm(g, root, 1);
  const lift = 1.621,
    prep = 1.135;
  const { tosses, period, lift: start } = pizzaRhythm;
  return (time: number) => {
    root.visible = g.s.view.camera.position.distanceToSquared(root.position) < 72 ** 2;
    if (!root.visible) return;
    const phase = time % period;
    let i = tosses.length - 1;
    while (i > 0 && phase < tosses[i].at) i--;
    const { at, flight } = tosses[i];
    const t = phase - at;
    const action = (t / ((tosses[i + 1]?.at ?? period) - at)) * TAU;
    const end = start + flight;
    const gravity = 9.81,
      velocity = (gravity * flight) / 2;
    const accelerate = (2 * (lift - prep)) / velocity;
    const a = t - start,
      b = end - t;
    const u = Math.min(a, b);
    const swing = smooth(-0.256, 0.123, u);
    const hold = smooth(0.477, 0.137, u);
    const rest = smooth(-accelerate, -0.551, u);
    const y =
      u >= 0
        ? lift + 0.5 * gravity * a * b
        : prep + (lift - prep) * Math.max(0, 1 + u / accelerate) ** 2 + rest * (0.111 + 0.073 * sin(3 * action));
    const palm = u < 0 ? y : lift + velocity * u * Math.exp(-u * 21) - 0.213 * smooth(0.076, 0.4, u);
    const orient = 0.026 * sin(3 * action);
    const dx = 0.041 * sin(2 * action) * (1 - swing);
    const z = -0.492 - 0.017 * swing;
    const spread = 0.123 + 0.054 * swing - 0.027 * rest;
    left(dx, palm, z, spread, orient);
    right(dx, palm, z, spread, orient);
    disc.position.set(
      dx + 0.119 * sin((PI * Math.max(0, a)) / flight) * (1 - hold),
      y,
      z - 0.126 * smooth(1.621, 1.917, y),
    );
    disc.rotation.set(
      0.217 * sin(7 * a) * (1 - hold),
      action + 2 * TAU * smooth(-0.163, flight + 0.162, a),
      0.119 * cos(4 * a) * (1 - hold),
      "YXZ",
    );
    const stretch = 1 + 0.135 * (1 - hold);
    disc.scale.set(stretch, 1 + 0.144 * swing, stretch);
    head.rotation.set(
      -0.301 + 0.946 * smooth(1.165, 2.35, y),
      -0.164 * (1 - hold) + 0.089 * cos(2 * action),
      0.045 * sin(action),
      "YXZ",
    );
  };
}
