import { lifesaver } from "./beacon-quay";
import * as T from "three";
import { Grounds } from "./grounds";
import { Fx, Kit, type V } from "./kit";
import { canalBridges, footbridgeDistance, dice, lockStops, rail, TAU } from "./map";
import { cream, iron, lantern, vending, type Scenery } from "./scenery";
import { badge } from "./signs";
import { bicycle } from "./streetlife";

const mint = 0x399899,
  navy = 0x143856,
  copper = 0xc88443,
  sunlight = 0xffdc9c,
  gold = 0xd8a45e,
  vermilion = 0xcc3929,
  ebony = 0x562d33,
  ocean = 0x246184;
const { PI, sin, cos, abs } = Math;
const edge = 3.793;
function roof(g: Grounds, north: boolean) {
  const frame = north ? navy : ebony,
    lip = north ? mint : vermilion;
  const arc = (x: number) => 5.624 - 0.112 * x * x;
  g.draw((k) => {
    const tin = north ? 0x487c96 : 0x574254;
    for (let i = -9; i < 9; i++) {
      const x = (edge * i) / 9,
        u = (edge * (i + 1)) / 9;
      const h = arc(x),
        y = arc(u);
      const p = (v: number, d: number): V => [v, arc(v), d];
      const beam = (z: number, dy: number, r: number, c: number, fx = Fx.paint) =>
        k.rod([x, h + dy, z], [u, y + dy, z], r, c, fx, 6, r, false);
      for (const [z0, z1] of [
        [-7.357, -2.51],
        [-2.51, 2.51],
        [2.51, 7.357],
      ]) {
        const color = z0 === -2.51 && abs(i + 0.5) < 6 ? 0x77bcd5 : tin;
        k.quad(p(x, z1), p(u, z1), p(u, z0), p(x, z0), color, Fx.panel);
        k.quad(p(u, z1), p(x, z1), p(x, z0), p(u, z0), color === tin ? cream : 0xa1cfce, Fx.panel);
      }
      for (const d of [-1, 1]) {
        beam(d * 7.328, -0.036, 0.128, lip);
        beam(d * 7.329, 0.092, 0.062, copper, Fx.chrome);
        beam(d * 5.487, -0.092, 0.114, frame);
        beam(d * 2.51, -0.064, 0.082, frame);
      }
      if (i % 3 === 0) k.box(x, h - 0.064, 0, 0.083, 0.158, 14.718, lip);
    }
    for (const d of [-1, 1]) {
      const x = d * 3.328;
      k.box(x, 3.78, 0, 0.261, 0.293, 14.612, frame, Fx.panel);
      k.box(x, 3.61, 0, 0.206, 0.088, 14.544, sunlight, Fx.lamp);
      k.rod([edge * d, 3.943, -7.432], [edge * d, 3.943, 7.432], 0.167, copper, Fx.bronze, 8);
      k.box(0, 3.932, d * 5.497, 6.718, 0.183, 0.185, frame);
      k.local(0, 0, d * 6.925, d > 0 ? 0 : PI, () => {
        k.box(0, 4.421, 0, 3.836, 1.306, 0.361, frame);
        for (const side of [-1, 1]) {
          k.box(0, 4.421 + side * 0.646, 0, 3.957, 0.071, 0.441, gold, Fx.chrome);
          k.post(side * 1.299, 5.072, 0, 0.049, 0.421, gold, Fx.chrome, 6);
        }
        if (north) badge(k, 0, 4.421, 0.19, 3.763, 1.223, "lock");
        else {
          for (let i = -1; i <= 1; i++) {
            k.box(i * 0.959, 4.427, 0.195, 0.794, 0.796, 0.095, lip, Fx.paint, 0, 0, PI / 4);
            k.box(i * 0.959, 4.427, 0.256, 0.472, 0.475, 0.071, sunlight, Fx.lamp, 0, 0, PI / 4);
          }
        }
      });
      for (const side of [-1, 1]) {
        const z = side * 5.491;
        k.post(x, 0, z, 0.165, 4.197, frame, Fx.paint, 8, 0.108);
        k.post(x, 0, z, 0.256, 0.859, lip, Fx.paint, 8, 0.2);
        k.post(x, 0.848, z, 0.209, 0.128, gold, Fx.chrome, 9);
        k.rod([x, 2.661, z], [x * 0.576, 3.914, z], 0.099, frame, Fx.paint, 6);
        k.rod([x, 2.918, z], [x, 3.821, z + side * 1.198], 0.081, frame, Fx.paint, 6);
        k.rod([x, 2.918, z], [x, 3.821, z - side * 1.198], 0.081, frame, Fx.paint, 6);
        g.solid(x, z, 0.431, 0.431, 4.1);
      }
      if (!north)
        for (let i = -2; i <= 2; i++) {
          const z = i * 2.927;
          k.post(2.653 * d, 3.31, z, 0.027, 1.537, iron, Fx.paint, 5);
          lantern(k, 2.653 * d, 3.384, z, i % 2 ? 0xff743d : sunlight, 0.344);
        }
      const u = edge * d,
        z = 6.887 * d;
      k.post(u, 0, z, 0.449, 0.434, frame, Fx.stone, 9, 0.571);
      k.post(u, 0.371, z, 0.585, 0.097, copper, Fx.bronze, 10);
      k.post(u, 0.452, z, 0.511, 0.019, 0x83cee2, Fx.pond, 12);
      k.post(u, 0.477, z, 0.035, 3.451, copper, Fx.bronze, 6);
      g.solid(u, z, 1.013, 1.013, 3.94);
      g.lamp(0, z * 0.61, 12.718, sunlight, 0.626);
    }
  });
  g.detail(0, 0, 112, (k) => {
    for (const d of [-1, 1]) {
      const x = d * edge,
        z = 6.887 * d;
      for (let i = 0; i < 8; i++) {
        const y = 0.777 + i * 0.392;
        k.post(x, y, z, 0.056, 0.152, copper, Fx.bronze, 8, 0.152);
        k.post(x, y + 0.148, z, 0.16, 0.026, gold, Fx.bronze, 8);
        k.post(x, y + 0.173, z, 0.119, 0.004, 0x4a301b, Fx.paint, 8);
      }
      for (let i = 0; i < 12; i++) {
        const v = d * (2.821 + i * 0.369);
        for (let j = -9; j < 9; j++) {
          const x = (edge * j) / 9,
            u = (edge * (j + 1)) / 9;
          k.rod([x, arc(x), v], [u, arc(u), v], 0.036, north ? 0x527288 : 0x453543, Fx.chrome, 4, 0.036, false);
        }
      }
    }
  });
}

function runoff(g: Grounds) {
  const k = new Kit();
  k.oval(0, 0, 0, 0.066, 0.076, 0.066, 0xa2f2ff, Fx.cascade, 5, 4);
  const drops = new T.InstancedMesh(k.build(), g.s.view.material, 92);
  drops.instanceMatrix.setUsage(T.DynamicDrawUsage);
  drops.position.set(g.x, 0, g.z);
  drops.frustumCulled = false;
  g.s.view.scene.add(drops);
  const random = dice(8141);
  const seeds = Array.from({ length: drops.count }, (_, i) => {
    const a = random() * TAU;
    return {
      phase: random(),
      speed: 0.773 + 0.461 * random(),
      size: 0.568 + random() * 0.712,
      dx: sin(a),
      dz: cos(a),
      splash: i % 4 < 2,
      d: i % 2 ? 1 : -1,
    };
  });
  const matrix = new T.Matrix4();
  return (t: number) => {
    const { camera, light } = g.s.view;
    const wet = light.wet.value;
    drops.visible = wet > 0.04 && abs(camera.position.z - g.z) < 66 && abs(camera.position.x - g.x) < 66;
    if (!drops.visible) return;
    drops.count = Math.ceil(seeds.length * wet);
    for (let i = 0; i < drops.count; i++) {
      const { phase, speed, size, dx, dz, splash, d } = seeds[i];
      const u = (t * speed * (splash ? 2.931 : 1.712) + phase) % 1;
      const r = splash ? u * 0.365 : 0.151 + 0.034 * cos(u * 31);
      const h = splash ? 0.49 + 0.791 * size * u * (1 - u) : 3.827 - 3.345 * u * u;
      const width = splash ? 0.471 * size : size;
      matrix.makeScale(width, splash ? width : 2.4 * size, width).setPosition(d * edge + r * dx, h, d * 6.887 + r * dz);
      drops.setMatrixAt(i, matrix);
    }
    drops.instanceMatrix.needsUpdate = true;
  };
}
function shelter(s: Scenery, z: number, north: boolean) {
  const g = new Grounds(s, 7, z);
  roof(g, north);
  g.draw((k) => {
    k.flat(0, 0.038, 0, 7.98, 14.886, north ? 0xa7a699 : 0xaf7151, north ? Fx.tile : Fx.deck);
    for (const d of [-1, 1]) {
      k.flat(3.541 * d, 0.043, 0, 0.102, 14.766, gold, Fx.marking);
      k.flat(0, 0.043, d * 7.322, 7.313, 0.078, gold, Fx.marking);
    }
    vending(k, 2.91, 0.041, -3.649, -PI / 2, north);
  });
  g.solid(2.91, -3.649, 0.882, 1.465, 2.111);
  g.seat(2.961, 1.739, -PI / 2);
  g.seat(-3.027, -2.11, PI / 2);
  g.sitter(-3.027, -2.466, PI / 2);
  g.planter(2.98, 4.012, 0.937, 1.342, north ? ocean : ebony, true);
  g.planter(-3.007, 3.242, 1.001, 2.005, north ? ocean : ebony, true);
  g.lamp(2.557, -3.662, 5.787, 0x8be9fc, 0.514);
  g.finish(456);
  return runoff(g);
}

function ladder(g: Grounds, u: number, v: number, d: number) {
  g.detail(
    u,
    v,
    128,
    (k) => {
      for (const a of [-1, 1]) {
        k.post(a * 0.294, -2.13, 0.354, 0.051, 3.373, gold, Fx.chrome, 6);
        k.rod([a * 0.294, 1.184, 0.354], [a * 0.294, 1.184, -0.453], 0.042, gold, Fx.chrome, 6);
        k.post(a * 0.294, 0.026, -0.46, 0.049, 1.201, gold, Fx.chrome, 6);
        k.box(a * 1.632, -1.201, 0.138, 0.304, 2.237, 0.347, navy, Fx.rubber);
        k.box(a * 1.632, -0.294, 0.175, 0.322, 0.171, 0.363, 0xffae4f, Fx.paint);
      }
      for (let i = 0; i < 8; i++) {
        const y = 0.399 - 0.323 * i;
        k.rod([-0.286, y, 0.354], [0.286, y, 0.354], 0.037, cream, Fx.chrome, 5);
      }
      lifesaver(k, 1.471, 1.113, -0.321, PI);
    },
    PI * 0.5 * d,
  );
}
function bikes(g: Grounds, u: number, v: number, d: number, id: number) {
  g.detail(u, v, 95, (k) => {
    for (let i = 0; i < 4; i++) {
      const z = i * 0.881 - 1.312;
      k.post(0.361, 0.015, z, 0.037, 0.671, navy, Fx.chrome, 6);
      k.rod([0.361, 0.673, z], [-0.374, 0.673, z], 0.035, navy, Fx.chrome, 6);
      k.post(-0.374, 0.015, z, 0.037, 0.671, navy, Fx.chrome, 6);
      if (i !== id % 4)
        k.local(0, 0.036, z + 0.174, PI * 0.5 * d + 0.106, () => {
          bicycle(k, [vermilion, navy, gold, mint][(i + id) % 4], i % 2 === 0);
        });
    }
  });
  g.solid(u, v, 1.819, 3.528, 1.072);
}
function lanterns(g: Grounds, u: number, v: number, d: number) {
  g.draw((k) => {
    const cable = (i: number): V => [u, 5.764 - 0.891 * sin((PI * i) / 10), v - 12.12 + i * 2.424];
    for (const sign of [-1, 1]) {
      const z = v + sign * 12.12;
      k.post(u, 0, z, 0.121, 5.971, vermilion, Fx.paint, 8, 0.096);
      k.post(u, 0, z, 0.213, 0.761, ebony, Fx.paint, 8);
      k.post(u, 5.919, z, 0.176, 0.331, gold, Fx.chrome, 8, 0.016);
      g.solid(u, z, 0.327, 0.327, 5.84);
    }
    for (let j = 0; j < 10; j++) {
      k.rod(cable(j), cable(j + 1), 0.028, iron, Fx.paint, 4, 0.028, false);
      const [x, y, z] = cable(j + 0.5);
      k.post(x, y - 0.486, z, 0.021, 0.511, navy, Fx.paint, 4);
      lantern(k, x, y - 0.618, z, j % 3 === 0 ? sunlight : 0xff6439, 0.367);
    }
  });
  for (const sign of [-1, 1]) g.lamp(u - 1.18 * d, v + 5.87 * sign, 11.91, 0xff8d54, 0.744);
}
function waterfront(s: Scenery, d: number) {
  const axis = 37 - d * 30,
    g = new Grounds(s, axis, 0);
  const r = dice(69137 + d * 773);
  const closed = (z: number, offset: number) =>
    canalBridges.some((n) => abs(n - z) < 12.75 + offset) ||
    footbridgeDistance(z) < 6.867 + offset ||
    (d > 0
      ? lockStops.some((n) => abs(n - z) < 9.241 + offset)
      : abs(z + 209) < 12.462 + offset || abs(z + 610) < 12.462 + offset);
  const clear = (x: number, z: number, w: number, depth: number) =>
    !s.city.occupied({ x: axis + x, z, w, d: depth }, 0.342);
  for (const z of d > 0 ? [-229, -80] : [-155, -66]) {
    lanterns(g, 3.782 * d, z, d);
  }
  for (let i = 0; i < 62; i++) {
    const z = -745.4 + 12.407 * i + (d < 0 ? 3.571 : 0);
    const street = -3.231 * d,
      river = 3.142 * d;
    const spring = z < -542 || (z > -244 && z < -64);
    const tree = spring ? (i % 5 ? 4 : 3) : z < -277 ? (i % 3 ? 1 : 0) : i % 4 ? 2 : 5;
    if (!closed(z, 2.44) && abs(z - rail) > 9.13 && clear(street, z, 1.333, 4.157)) {
      const planted = g.tree(street, z, 5.687 + 2.148 * r(), tree);
      if (planted && i % 4 !== 1) {
        g.planter(street, z, 1.527, 3.157 + 1.387 * r(), spring ? 0x91493d : 0x7a848c, i % 3 === 0);
      }
    }
    const b = z + 5.182;
    if (!closed(b, 2.726) && clear(river, b, 1.934, 4.93)) {
      const item = (i + (d > 0 ? 1 : 5)) % 9;
      if (item === 1 || item === 4 || item === 7) {
        g.seat(river, b, (d * PI) / 2);
        if (item === 4) g.sitter(river, b - 0.341, (d * PI) / 2);
      } else if (item === 2 || item === 6) g.planter(river, b, 1.229, 3.376, 0x747988, true);
      else if (item === 3) bikes(g, river, b, d, i);
      else if (item === 0) {
        g.guest(river + 0.681 * d, b, -PI * 0.5 * d + 0.221);
        g.guest(river + 0.416 * d, b - 1.161, -PI * 0.5 * d - 0.641);
      }
      if (item === 1 || item === 5) ladder(g, 5 * d, b - 2.313, d);
    }
    if (!closed(z, 0.817) && clear(river, z, 0.548, 0.548)) {
      if (i % 2 === 0 && abs(z - rail) > 6.711) g.post(3.704 * d, z, z < -278 ? navy : iron, frontLight(z), 4.11);
      else
        g.draw((k) => {
          k.box(d * 4.81, -0.579, z, 0.562, 0.813, 0.621, navy, Fx.stone);
          k.box(d * 5.105, -0.561, z, 0.137, 0.214, 0.494, frontLight(z), Fx.lamp);
        });
    }
    if (i % 10 === 9) s.flush(315);
  }
  const start = d > 0 ? -598 : -571;
  for (const [a, b] of [
    [-740, -705],
    [-664, start - 62],
    [start, -507],
    [-462, -278],
    [-246, -222],
    [-194, -130],
    [-99, 17],
  ]) {
    if (b > a) s.city.promenade(axis - 0.64 * d, a, axis - 0.64 * d, b, 3.042);
  }
  g.finish(419);
}
function frontLight(z: number) {
  return z < -265 ? 0xadffe7 : 0xffcb83;
}
export function canalWalk(s: Scenery) {
  const rain = lockStops.map((z, i) => shelter(s, z, i === 0));
  waterfront(s, 1);
  waterfront(s, -1);
  return (t: number) => {
    for (const run of rain) run(t);
  };
}
