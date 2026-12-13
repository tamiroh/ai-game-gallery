import * as T from "three";
import { person } from "./citizens";
import { Kit, Fx, type V } from "./kit";
import { clamp, dist, smooth, type Point } from "./map";
import type { View } from "./renderer";

const paper = 0xffefc4,
  ink = 0x494a63;

function chart(k: Kit) {
  const line = (u: number, v: number): V => [
    u,
    1.171 + 0.294 * v + 0.032 * Math.abs(u),
    -0.486 - 0.272 * v + 0.096 * Math.abs(u),
  ];
  for (let i = 0; i < 4; i++) {
    const a = (i - 2) * 0.116,
      b = a + 0.116;
    const corner = (u: number, v: number): V => {
      const [x, y, z] = line(u, v);
      return [x, y, z + (i % 2 === 0 ? u - a : b - u) * 0.26];
    };
    const patch = (u: number, v: number, w: number, h: number, col: number) => {
      const at = (s: number, t: number): V => {
        const [x, y, z] = corner(a + (u + w * s) * 0.116, v + t * h);
        return [x, y, z - (col === paper ? 0 : col === 0x57a9ae ? 0.002 : 0.003)];
      };
      k.quad(at(0, 0), at(1, 0), at(1, 1), at(0, 1), col);
      k.quad(at(1, 0), at(0, 0), at(0, 1), at(1, 1), col);
    };
    patch(0, -0.485, 1, 1, paper);
    patch(0.048, -0.408, 0.902, 0.757, 0x57a9ae);
    patch(0.05, -0.408, 0.47, 0.282 + i * 0.077, 0xb9c983);
    patch(0.61, -0.398, 0.327, 0.401, 0xffcd7a);
    patch(0.053, 0.407, 0.677, 0.038, ink);
    const c = corner(a + 0.04, 0.041);
    k.oval(c[0], c[1], c[2] - 0.008, 0.024, 0.026, 0.014, 0xe65132, Fx.paint, 7, 4);
  }
}

function book(k: Kit, c: number) {
  for (const d of [-1, 1]) {
    const panel = (a: number, b: number, w: number, h: number, r: number, col: number) => {
      const at = (u: number, v: number): V => [
        d * u,
        1.161 + v * 0.75 + u * 0.086 + r * 0.66,
        -0.516 - v * 0.66 + u * 0.254 + r * 0.75,
      ];
      const p = at(a, b),
        q = at(a + w, b),
        s = at(a + w, b + h),
        t = at(a, b + h);
      k.quad(p, q, s, t, col);
      k.quad(t, s, q, p, col);
    };
    panel(0.002, -0.153, 0.224, 0.306, 0, c);
    panel(0.004, -0.143, 0.214, 0.289, 0.014, paper);
    panel(0.012, -0.148, 0.011, 0.292, -0.002, 0xf3c67e);
    panel(0.05, 0.058, 0.133, 0.019, -0.002, paper);
    panel(0.063, 0.027, 0.107, 0.009, -0.002, 0xf6dd9c);
    panel(0.087, -0.106, 0.053, 0.053, -0.002, 0xffb759);
    for (let i = 0; i < 11; i++) panel(0.029, 0.09 - 0.019 * i, i === 10 ? 0.084 : 0.149, 0.003, 0.016, 0x776659);
  }
  k.rod([0, 1.054, -0.417], [0, 1.281, -0.613], 0.016, c, Fx.paint, 7);
}

function seats(view: View, seed: number, z: number, together: boolean) {
  const k = new Kit();
  k.local(8.012, -0.268, z + (together ? 0.364 : 0), -Math.PI / 2, () => {
    person(k, seed, "seated");
    if (together) chart(k);
    else book(k, 0xd44837);
  });
  if (together)
    k.local(8.022, -0.269, z - 0.391, -Math.PI / 2 - 0.121, () => {
      person(k, seed + 8, "seated");
      book(k, 0x24877e);
    });
  const u = z + (together ? 0.874 : -0.623);
  k.post(8, 0.549, u, 0.041, 0.142, 0x3a947d, Fx.paint, 9, 0.059);
  k.post(8, 0.687, u, 0.063, 0.022, paper, Fx.paint, 9);
  k.post(8, 0.708, u, 0.049, 0.012, paper, Fx.paint, 9);
  k.post(8, 0.592, u, 0.049, 0.057, 0xc7925f, Fx.paint, 9, 0.055);
  return view.mesh(k);
}

export class Sunset {
  private seats: T.Mesh[];
  private walkers: T.Mesh[];
  constructor(
    private view: View,
    types: T.Mesh[],
  ) {
    this.seats = [seats(view, 714, 117.75, true), seats(view, 422, 193.27, false), seats(view, 182, 268.79, true)];
    this.walkers = types.map((sample, i) => {
      const mesh = sample.clone();
      mesh.scale.setScalar(0.881 + (0.117 * ((i * 35) % 73)) / 73);
      view.scene.add(mesh);
      return mesh;
    });
  }
  tick(time: number, player: Point, outfit: (mesh: T.Mesh) => void) {
    const { camera, light, low } = this.view;
    const visible =
      Math.abs(camera.position.x - 7) < 126 &&
      camera.position.z > -72 &&
      camera.position.z < 437 &&
      camera.position.y < 85;
    const late = light.hour.value < 6.36 || light.hour.value > 22.4;
    const rain = light.wet.value;
    for (const [i, seat] of this.seats.entries()) {
      const center = seat.geometry.boundingSphere!.center;
      seat.visible = visible && !late && rain < 0.31 && dist(camera.position, center) < (low ? 62 : 109);
      if (!seat.visible) continue;
      const z = 117.75 + 75.52 * i;
      this.view.contacts.stamp(8.11, z, 0, 1.522, 2.76, 0.406, -0.047);
      for (const side of [-1, 1]) {
        for (const offset of i === 1 ? [0] : [0.364, -0.391]) {
          this.view.contacts.stamp(8.506, z + offset + 0.109 * side, 0, 0.453, 0.266, 0.69, -0.067);
        }
      }
    }
    for (const [i, obj] of this.walkers.entries()) {
      obj.visible = false;
      if (!visible || (late && i % 4 !== 0) || (rain > 0.537 && i % 3 === 1)) continue;
      const d = (i * 34.56 + 13 + (i % 2 ? 1 : -1) * ((time * (1.061 + 0.053 * (i % 9))) % 542) + 542) % 542;
      const z = 45 + Math.min(d, 542 - d);
      const side = i % 2 === 0 ? 1 : -1;
      const curve = smooth(10, 3.1, Math.abs(z - 183));
      const x = 6.395 - 3.48 * curve + side * (0.534 + 0.094 * Math.sin(z * 0.212 + i));
      if (Math.hypot(x - camera.position.x, z - camera.position.z) > (low ? 79 : 117)) continue;
      const turn = clamp(Math.min(d, Math.abs(d - 271), 542 - d) / 1.033);
      const dodge = clamp(2.486 - Math.hypot(player.x - x, player.z - z));
      obj.visible = true;
      const slope = 1.74 * (smooth(10, 3.1, Math.abs(z - 184)) - smooth(10, 3.1, Math.abs(z - 182)));
      obj.rotation.y = (d < 271 ? -1 : 1) * turn * Math.PI * 0.5 * side + Math.PI / 2 + Math.atan(slope);
      obj.position.set(x + (curve > 0.53 && player.x > 3.7 ? -1 : side) * dodge * 0.86, 0.02, z);
      outfit(obj);
    }
  }
}
