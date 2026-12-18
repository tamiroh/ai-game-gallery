import * as T from "three";
import { Kit, Fx, type V } from "./kit";
import { smooth } from "./map";
import { turbine } from "./jet-works";
import type { Scenery } from "./scenery";
import type { Flight } from "./airport";

const pearl = 0xe9eceb,
  sky = 0x8b9cae,
  seam = 0x5e7388,
  orange = 0xff633f;
function at(d: number, u: number, v: number, rise = 0.014): V {
  return [d * (1.243 + u * 16.327), 2.483 + u * 1.493 + rise, -4.033 + u * 11.022 + v * (7.389 - u * 5.498)];
}

export function airfoil(k: Kit, d: number, color: number) {
  const paint = (a: V, b: V, c: V, e: V, col: number, fx = Fx.paint) => {
    if (d < 0) k.quad(e, c, b, a, col, fx);
    else k.quad(a, b, c, e, col, fx);
  };
  const strip = (a: number, b: number, u: number, v: number, col: number, y = 0.022, fx = Fx.paint) => {
    paint(at(d, a, u, y), at(d, a, v, y), at(d, b, v, y), at(d, b, u, y), col, fx);
  };
  strip(0.056, 0.998, 0.009, 0.101, 0xa3b4c4, 0.026, Fx.chrome);
  strip(0.071, 0.998, 0.109, 0.117, seam);
  strip(0.04, 0.97, 0.718, 0.736, seam);
  strip(0.04, 0.97, 0.736, 0.952, 0xd0d9e1);
  strip(0.053, 0.79, 0.524, 0.696, sky);
  strip(0.051, 0.798, 0.224, 0.237, sky);
  strip(0.05, 0.78, 0.24, 0.52, 0xdee2e2);
  strip(0.814, 0.956, 0.78, 0.825, orange, 0.036);
  strip(0.001, 0.059, 0.236, 0.714, sky);
  const joints = [0.061, 0.174, 0.303, 0.445, 0.604, 0.754, 0.831, 0.942];
  for (const [i, u] of joints.entries()) {
    strip(u - 0.0018, u + 0.0018, 0.127, i === 5 ? 0.752 : 0.974, sky, 0.035);
    strip(u + 0.004, u + 0.009, 0.492, 0.986, pearl, 0.039);
    if (i < 5) {
      const [x, y, z] = at(d, u + 0.089, 0.851);
      k.oval(x, y - 0.276, z, 0.352, 0.492, 3.793 - 1.893 * u, 0xd1d8db, Fx.white, 10, 4, 0.051);
      k.oval(x, y - 0.31, z + 1.704 - 0.928 * u, 0.183, 0.292, 0.411, sky, Fx.chrome, 8, 4);
    }
  }
  for (let j = 0; j < 9; j++) strip(0.086 + 0.067 * j, 0.112 + 0.067 * j, 0.267, 0.282, seam, 0.036);
  for (const u of [0.243, 0.411, 0.614, 0.831]) {
    const [x, y, z] = at(d, u, 0.39);
    k.post(x, y + 0.014, z, 0.149, 0.013, sky, Fx.paint, 12);
    k.post(x, y + 0.022, z, 0.119, 0.014, pearl, Fx.paint, 12);
  }
  const tip = (u: number, v: number, h = 0): V => [
    d * (17.51 + 0.632 * v + h),
    3.842 + 1.596 * v,
    7.064 + v * 0.941 + u * (1.79 - 1.079 * v),
  ];
  const panel = (p: V, q: V, r: V, s: V, c: number) => {
    k.quad(p, q, r, s, c, Fx.white);
    k.quad(s, r, q, p, c, Fx.white);
  };
  panel(tip(0, 0), tip(1, 0), tip(1, 1), tip(0, 1), color);
  panel(tip(0, 0), tip(0, 1), tip(0.04, 1, 0.059), tip(0.04, 0, 0.059), sky);
  panel(tip(0.04, 1, 0.059), tip(1, 1, 0.059), tip(1, 0, 0.059), tip(0.04, 0, 0.059), color);
  panel(tip(1, 1, 0.059), tip(1, 0, 0.059), tip(1, 0), tip(1, 1), color);
  panel(tip(0, 1), tip(1, 1), tip(1, 1, 0.059), tip(0.04, 1, 0.059), pearl);
  for (const f of [-0.013, 0.079])
    panel(tip(0.071, 0.189, f), tip(0.18, 0.174, f), tip(0.902, 0.792, f), tip(0.998, 0.951, f), orange);
}

export function jetMotion(s: Scenery, root: T.Group) {
  const k = new Kit();
  turbine(k, 0, 0, 0);
  const fan = s.view.mesh(k, root);
  fan.position.set(-5.413, 1.866, -4.828);
  const other = fan.clone();
  other.position.x = 5.413;
  root.add(other);
  const spoilers: { hinge: T.Group; axis: T.Vector3 }[] = [];
  for (const d of [-1, 1]) {
    const left = at(d, 0.066, 0.53),
      right = at(d, 0.748, 0.53);
    const hinge = new T.Group();
    hinge.position.set(...left);
    root.add(hinge);
    const axis = new T.Vector3(...right).sub(hinge.position).normalize().multiplyScalar(d);
    const rel = (x: number, z: number, y: number): V => {
      const p = at(d, x, z, y);
      return [p[0] - left[0], p[1] - left[1], p[2] - left[2]];
    };
    for (let j = 0; j < 5; j++) {
      const a = 0.069 + j * 0.136,
        b = a + 0.131;
      const p = rel(a, 0.532, 0.054),
        q = rel(b, 0.532, 0.054),
        r = rel(b, 0.703, 0.054),
        v = rel(a, 0.703, 0.054);
      k.quad(p, q, r, v, d === 1 ? seam : 0xcdd5dc);
      k.quad(v, r, q, p, d === 1 ? 0xcdd5dc : seam);
      k.rod(v, r, 0.026, sky, Fx.chrome, 5);
    }
    s.view.mesh(k, hinge);
    spoilers.push({ hinge, axis });
  }
  let t0 = 0;
  return (t: number, jet: Flight) => {
    const dt = t - t0;
    t0 = t;
    fan.rotation.z -= dt * (8 + jet.power * 22);
    other.rotation.z = fan.rotation.z;
    const amount = smooth(0.037, -0.73, jet.remaining) * smooth(-10, -6, jet.remaining);
    for (const { hinge, axis } of spoilers) hinge.quaternion.setFromAxisAngle(axis, -amount * 0.97);
  };
}
