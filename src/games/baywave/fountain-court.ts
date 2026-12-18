import * as T from "three";
import { Grounds } from "./grounds";
import { Kit, Fx, type V } from "./kit";
import { dice, TAU } from "./map";
import type { Scenery } from "./scenery";

const green = 0x125f5a,
  gold = 0xd99838,
  ivory = 0xffe6b7,
  blue = 0x185376,
  stone = 0xdeb693;
const { sin, cos, PI } = Math;
const span = 8.132,
  outlet = 0.753,
  pitch = 3.558;
const accents = [0x7effe7, 0xffcb58, 0xff9a88, 0x93d9ff];
const jet = (j: number) => (j >= 6 ? -1 : 1) * (7.343 + (j % 6) * pitch);

function basin(g: Grounds) {
  for (const d of [-1, 1])
    for (const side of [-1, 1]) {
      const x = 16.231 * side,
        z = d * span;
      g.draw((k) => {
        k.box(x, 0.233, z, 22.667, 0.44, 6.143, green, Fx.marble);
        k.box(x, 0.172, z, 22.873, 0.195, 6.336, stone, Fx.limestone);
        k.box(x, 0.454, z, 22.727, 0.077, 6.195, 0xc2ffeb, Fx.lamp);
        k.box(x, 0.499, z, 22.92, 0.099, 6.348, ivory, Fx.marble);
        k.box(x, 0.55, z, 22.65, 0.022, 6.119, green, Fx.marble);
        k.flat(x, 0.584, z, 22.573, 5.987, gold, Fx.chrome);
        k.flat(x, 0.59, z, 22.391, 5.803, 0x158899, Fx.pond);
        for (const sign of [-1, 1]) {
          k.box(x, 0.539, z + sign * 3.018, 22.764, 0.233, 0.339, ivory, Fx.marble);
          k.box(x + sign * 11.252, 0.539, z, 0.352, 0.233, 6.336, ivory, Fx.marble);
        }
        for (let i = 0; i < 6; i++) {
          const u = jet(i) * side;
          const c = accents[i % 4];
          k.post(u, 0.572, z, 0.264, 0.138, blue, Fx.chrome, 10);
          k.post(u, 0.69, z, 0.192, 0.061, c, Fx.lamp, 10);
          k.post(u, 0.736, z, 0.142, 0.046, gold, Fx.chrome, 9);
          for (const sign of [-1, 1]) {
            k.box(u, 0.586, z + sign * 2.342, 1.403, 0.038, 0.13, c, Fx.lamp);
            k.box(u, 0.352, z + sign * 3.098, 0.749, 0.371, 0.164, gold, Fx.bronze);
          }
          k.oval(u, 0.601, z, 0.974, 0.123, 0.852, 0xbdffff, Fx.whitewater, 8, 4);
        }
      });
      g.solid(x, z, 22.919, 6.341, 0.655);
      for (let i = 0; i < 6; i += 2) g.lamp(jet(i) * side, z, 9.162, accents[(i / 2 + (d > 0 ? 0 : 2)) % 4], 0.614);
    }
}

function court(k: Kit) {
  k.flat(0, 0.016, 0, 67.138, 33.408, 0xdebb94, Fx.tile);
  k.flat(0, 0.031, 0, 66.912, 9.613, 0xcaa68e, Fx.cobble);
  k.flat(0, 0.032, 0, 9.236, 33.308, 0xcaa68e, Fx.cobble);
  for (const d of [-1, 1]) {
    for (const [h, w, b, c] of [
      [0.049, 0.432, 4.622, green],
      [0.051, 0.17, 4.271, gold],
      [0.047, 0.39, 15.886, green],
      [0.048, 0.11, 15.411, gold],
    ]) {
      k.flat(0, h, d * b, 66.923, w, c, Fx.marble);
      k.flat(d * (b > 6 ? b + 16.328 : b), h + 0.006, 0, w, 33.131, c, Fx.marble);
    }
    for (const side of [-1, 1])
      for (let j = 0; j < 13; j++) {
        k.local(side * (7.016 + j * 1.881), 0.061, d * 4.598, PI * 0.25, () => {
          k.flat(0, 0, 0, 0.39, 0.39, ivory);
        });
      }
  }
  k.post(0, 0.048, 0, 5.929, 0.017, gold, Fx.chrome, 52);
  k.post(0, 0.065, 0, 5.643, 0.009, ivory, Fx.marble, 52);
  k.post(0, 0.072, 0, 5.396, 0.009, blue, Fx.marble, 52);
  const at = (t: number, r: number): V => [r * sin(t), 0.089, r * cos(t)];
  for (let j = 0; j < 12; j++) {
    const a = (j * TAU) / 12,
      b = a + TAU / 12;
    const point = at(a + 0.093, 5.106);
    k.tri(at(a, 1.753), point, at(b, 2.141), j % 2 ? 0xe78538 : 0xebba54);
    k.tri(at(b, 2.141), point, at(b, 3.79), j % 2 ? 0xffdc8b : ivory);
  }
  k.post(0, 0.083, 0, 2.201, 0.018, gold, Fx.chrome, 24);
  k.post(0, 0.101, 0, 1.913, 0.011, green, Fx.marble, 24);
}

function waterArches(s: Scenery, x: number, z: number) {
  const k = new Kit();
  const group = new T.Group();
  group.position.set(x, outlet, z);
  s.view.scene.add(group);
  const rise = 7.185;
  const point = (j: number): V => {
    const t = j / 36;
    return [0, 4 * rise * t * (1 - t), span * (2 * t - 1)];
  };
  for (let i = 0; i < 36; i++) {
    const a = point(i),
      b = point(i + 1);
    const radius = 0.064 + 0.027 * sin((PI * i) / 36);
    k.rod(a, b, radius, 0x59c6db, Fx.cascade, 7, radius, false);
    k.rod([a[0] - 0.058, a[1], a[2]], [b[0] - 0.058, b[1], b[2]], 0.029, 0xaceeff, Fx.lamp, 5, 0.029, false);
  }
  const flow = new T.InstancedMesh(k.build(), s.view.material, 12);
  k.oval(0, 0, 0, 0.102, 0.132, 0.11, 0xd3ffff, Fx.cascade, 5, 3);
  const spray = new T.InstancedMesh(k.build(), s.view.material, 492);
  for (const mesh of [flow, spray]) {
    mesh.frustumCulled = false;
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
    group.add(mesh);
  }
  const m = new T.Matrix4(),
    rand = dice(6219782);
  const droplets = Array.from({ length: spray.count }, (_, i) => ({
    j: i % 12,
    phase: rand(),
    dx: (rand() - 0.5) * 0.849,
    dz: (rand() - 0.5) * 0.792,
    drift: (rand() - 0.5) * 0.917,
    size: 0.381 + rand() * 0.782,
    splash: i > 309,
  }));
  const levels = new Float32Array(12);
  const wind = new Float32Array(12);
  return (t: number) => {
    const p = s.view.camera.position;
    const distance = (p.x - x) ** 2 + (p.z - z) ** 2;
    group.visible = distance < 268 ** 2;
    if (!group.visible) return;
    for (let j = 0; j < levels.length; j++) {
      const q = jet(j);
      const level = rise + 1.013 * sin(t * 1.843 + q * 0.316) + 0.673 * cos(t * 0.973 - Math.abs(q) * 0.589);
      levels[j] = level;
      wind[j] = 0.422 * sin(t * 1.381 + j * 0.846);
      m.set(1, wind[j] / rise, 0, q, 0, level / rise, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1);
      flow.setMatrixAt(j, m);
    }
    flow.instanceMatrix.needsUpdate = true;
    spray.visible = distance < 97 ** 2;
    if (!spray.visible) return;
    for (let i = 0; i < droplets.length; i++) {
      const { j, phase, dx, dz, size, drift, splash } = droplets[i];
      const sign = j % 2 ? 1 : -1;
      const u = (phase + t * (splash ? 1.423 : 0.397 + dx * 0.084)) % 1;
      const v = 4 * u * (1 - u);
      const stretch = splash ? u * 2.162 : u * (0.417 + u);
      const h = splash ? v * (0.383 + drift * 0.782) - 0.135 : v * (levels[j] + drift);
      const a = jet(j) + dx * stretch + (splash ? 0 : v * wind[j]);
      const b = span * (splash ? 1 : 2 * u - 1) * sign + dz * stretch;
      m.makeScale(size, size * (1.093 + Math.abs(u - 0.5) * 1.414), size).setPosition(a, h, b);
      spray.setMatrixAt(i, m);
    }
    spray.instanceMatrix.needsUpdate = true;
  };
}

export function fountainCourt(s: Scenery) {
  const g = new Grounds(s, 278, -536);
  g.draw(court);
  basin(g);
  g.finish(451);
  return waterArches(s, g.x, g.z);
}
