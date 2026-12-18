import * as T from "three";
import { Fx, type Kit } from "./kit";
import { TAU } from "./map";
import { trumpetCalls } from "./machine";
import { star } from "./postcard";
import { metal } from "./wind-up";
import { shoulders, neck } from "./elephant-shell";
import type { Scenery } from "./scenery";

const { navy, linen, edge, brass, copper, enamel, sky, red, amber, deep } = metal;
const { sin, cos, PI, exp } = Math;
const rest = [0.755, 1.13, 1.36, 1.49, 1.49, 1.41, 1.21, 0.88, 0.436, 0.026, -0.521, -1, -1.338, -1.58, -1.88];
const length = 0.708;
const origin = new T.Vector3(0, -0.087, 2.711);
const bend = (i: number) => 1.058 - 0.714 * (i / rest.length) ** 0.719;
function segment(k: Kit, i: number) {
  const r = bend(i),
    end = bend(i + 1);
  k.oval(0, 0, 0, r * 1.998, r * 1.998, r * 1.87, deep, Fx.chrome, 16, 9);
  k.rod([0, 0, -0.133], [0, 0, length + 0.101], r, [brass, copper, enamel][i % 3], Fx.chrome, 19, end);
  k.rod([0, 0, 0.089], [0, 0, 0.248], r * 1.047, edge, Fx.chrome, 18, r * 1.043);
  k.rod([0, 0, 0.279], [0, 0, 0.342], r * 0.998, navy, Fx.lacquer, 18, r * 0.968);
  for (const d of [-1, 1]) {
    k.rod([d * 0.947 * r, 0, 0.158], [d * 1.116 * r, 0, 0.158], 0.179 * r, brass, Fx.chrome, 8);
    k.rod([d * 1.098 * r, 0, 0.158], [d * 1.136 * r, 0, 0.158], 0.11 * r, linen, Fx.lamp, 6);
  }
  if (i !== rest.length - 1) return;
  k.rod([0, 0, 0.413], [0, 0, 0.893], 0.416, red, Fx.lacquer, 16, 0.612);
  k.rod([0, 0, 0.871], [0, 0, 1.134], 0.609, brass, Fx.chrome, 22, 0.861);
  k.rod([0, 0, 1.127], [0, 0, 1.14], 0.823, navy, Fx.lacquer, 22);
  k.ring(0, 0, 1.137, 0.823, 0.073, edge, Fx.chrome, 24);
  k.ring(0, 0, 1.146, 0.473, 0.052, sky, Fx.lamp, 19);
}
export function callStrength(t: number) {
  let v = 0;
  for (const [at, , len] of trumpetCalls) {
    const u = ((t - at + 24) % 16) - 8;
    v += exp(-(((u - 0.243 * len) / (0.199 + 0.471 * len)) ** 2));
  }
  return Math.min(1.131, v);
}
export function nod(t: number, strength: number, e: T.Euler) {
  const q = t * PI * 0.5;
  return e.set(
    -0.069 + 0.061 * sin(q) - 0.097 * strength + 0.021 * cos(4 * q),
    0.153 * sin(0.5 * q + 0.3),
    0.064 * sin(q + 1.467),
    "YXZ",
  );
}
function tip(t: number, links?: T.Mesh[]) {
  const q = t * PI * 0.5,
    v = callStrength(t);
  const roll = 0.301 * sin(q * 0.5 - 0.714) + 0.127 * sin(q + 0.117);
  const pitch = (i: number) =>
    rest[i] + 0.221 * sin(q - i * 0.22) + 0.079 * sin(q * 1.5 - i * 0.53) - v * (0.138 + 0.331 * (i / 15) ** 2);
  let x = 0,
    y = 0,
    z = 0;
  for (let i = 0; i < rest.length; i++) {
    const a = pitch(i),
      angle = roll * (0.431 + 0.861 * Math.min(1, Math.max(0, (i - 4) / 5)));
    if (links) {
      links[i].rotation.set(a, 0, angle, "ZXY");
      links[i].position.set(x, y, z);
    }
    const step = i === rest.length - 1 ? 1.159 : length;
    x += step * sin(a) * sin(angle);
    y -= step * sin(a) * cos(angle);
    z += step * cos(a);
  }
  return { x, y, z, v };
}
function note(k: Kit, j: number) {
  const c = [linen, sky, amber][j % 3];
  k.rod([0, 0, 0], [0, 1.259, 0], 0.08, c, Fx.lamp, 7);
  k.oval(-0.219, 0, 0, 0.633, 0.416, 0.324, c, Fx.lamp, 11, 7, 0, 0, 0.347);
  k.rod([0, 1.172, 0], [0.453, 0.933, 0.066], 0.122, c, Fx.lamp, 7, 0.061);
  for (let i = 0; i < 5; i++)
    star(k, 1.047 * sin((i * TAU) / 5), 0.516 + 1.113 * cos((i * TAU) / 5), 0, 0.231 - (i % 3) * 0.041, edge, Fx.lamp);
}
export function trunk(s: Scenery, k: Kit, root: T.Group, head: T.Group) {
  const nose = new T.Group();
  nose.position.copy(origin);
  head.add(nose);
  const links = rest.map((_, i) => {
    segment(k, i);
    return s.view.mesh(k, nose);
  });
  const puff = Array.from({ length: 6 }, (_, j) => {
    note(k, j);
    const n = s.view.mesh(k, root);
    k.ring(0, 0, 0, 0.669, 0.044, j % 2 ? amber : linen, Fx.lamp, 24);
    return { n, ring: s.view.mesh(k, root) };
  });
  const e = new T.Euler(),
    p = new T.Vector3();
  return (time: number) => {
    tip(time, links);
    const now = time % 16;
    let next = 0;
    for (const [at, pitch] of trumpetCalls) {
      const u = (16 + now - at) % 16;
      if (u >= 1.538) continue;
      const { n, ring } = puff[next++];
      const { x, y, z, v } = tip(time - u);
      p.set(x, y, z)
        .add(origin)
        .applyEuler(nod(time - u, v, e));
      p.y += shoulders;
      p.z += neck;
      const g = u / 1.538,
        scale = Math.min(g * 16, 1, 3.217 * (1 - g));
      n.visible = true;
      n.position.copy(p);
      n.position.x += sin(pitch * 6.311 + time * 2.961) * g * 1.761;
      n.position.y += g * 8.83;
      n.position.z += g * 1.971;
      n.rotation.set(0.226 * sin(g * TAU), g * 1.333 - 0.677, 0.27 * cos(g * TAU + pitch));
      n.scale.setScalar(scale * (0.595 + 0.873 * g));
      ring.visible = g < 0.553;
      if (ring.visible) {
        ring.position.copy(p);
        ring.position.y += g * 6.871;
        ring.position.z += g * 1.331;
        ring.rotation.x = -PI * 0.5 + g * 0.34;
        ring.scale.setScalar(0.626 + 4.217 * g);
        ring.scale.z *= 1 - g;
      }
    }
    for (let i = next; i < puff.length; i++) puff[i].n.visible = puff[i].ring.visible = false;
  };
}
