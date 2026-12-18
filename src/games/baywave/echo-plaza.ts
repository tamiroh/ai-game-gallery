import * as T from "three";
import { Grounds } from "./grounds";
import { Fx, Kit, type V } from "./kit";
import { type Block, dice, TAU } from "./map";
import { cream, type Scenery } from "./scenery";
import { kiosk, table } from "./quayside";

const { cos, sin, PI } = Math;
const stone = 0xd2bba5,
  shell = 0xe7d7bd,
  rose = 0xc78577;
const blue = 0x397487,
  indigo = 0x1a445e,
  copper = 0xb16b36,
  brass = 0xda984b,
  bronze = 0x764237;
const glow = 0xffd895,
  foam = 0xccffff;
const reach = 5.68,
  water = 0.654;
const point = (t: number, r: number, y: number): V => [sin(t) * r, y, cos(t) * r];
function trim(k: Kit, r: number, y: number, width: number, c: number, fx = Fx.marking, n = 64) {
  for (let j = 0; j < n; j++) {
    const a = (TAU * j) / n,
      b = (TAU * (j + 1)) / n;
    k.quad(point(a, r, y), point(b, r, y), point(b, r - width, y), point(a, r - width, y), c, fx);
  }
}
function mosaic(k: Kit) {
  k.flat(0, 0.006, 0, 56.421, 56.42, 0xcdb6ac, Fx.tile);
  k.flat(0, 0.009, 0, 55.821, 8.033, 0xd6b99f, Fx.tile);
  k.flat(0, 0.011, 0, 8.023, 56.59, 0xd6b99f, Fx.tile);
  for (const a of [-1, 1]) {
    k.flat(0, 0.016, a * 4.237, 56.182, 0.313, indigo, Fx.marking);
    k.flat(a * 4.237, 0.017, 0, 0.314, 56.182, indigo, Fx.marking);
    k.flat(a * 4.438, 0.019, 0, 0.103, 56.182, copper, Fx.marking);
    k.flat(0, 0.018, a * 4.438, 56.182, 0.103, copper, Fx.marking);
  }
  k.post(0, 0.017, 0, 20.83, 0.012, stone, Fx.cobble, 64);
  trim(k, 20.765, 0.033, 0.571, blue);
  trim(k, 20.181, 0.032, 0.149, cream);
  trim(k, 15.331, 0.033, 0.327, copper);
  trim(k, 14.87, 0.034, 0.128, indigo);
  trim(k, 8.903, 0.035, 0.777, indigo);
  trim(k, 8.433, 0.036, 0.204, glow, Fx.lamp);
  trim(k, 8.021, 0.032, 0.393, copper);
  for (let j = 0; j < 32; j++) {
    const a = (j * TAU) / 32,
      b = a + PI / 32,
      c = a + TAU / 32;
    const inner = point(b, 9, 0.037),
      outer = point(b, j % 2 ? 12.16 : 14.146, 0.037);
    const r = point(a, 10.471, 0.037),
      l = point(c, 10.471, 0.037);
    k.tri(inner, r, outer, j % 2 ? rose : blue, Fx.marking);
    k.tri(inner, outer, l, j % 2 ? copper : indigo, Fx.marking);
    for (const t of [a, b]) {
      k.local(0, 0, 0, t, () => {
        k.flat(0, 0.043, 16.117, 0.233, 1.119, cream, Fx.marking);
        k.flat(0, 0.042, 19.128, 0.196, 1.418, bronze, Fx.marking);
        k.flat(0, 0.044, 20.462, 0.43, 0.26, glow, Fx.lamp);
      });
    }
  }
}
function fountain(k: Kit) {
  k.post(0, 0, 0, reach + 0.184, 0.211, indigo, Fx.stone, 48, reach + 0.092);
  k.post(0, 0.19, 0, reach, 0.427, blue, Fx.marble, 48);
  k.post(0, 0.291, 0, reach + 0.031, 0.08, glow, Fx.lamp, 48);
  k.post(0, 0.55, 0, reach + 0.112, 0.143, shell, Fx.marble, 48);
  k.post(0, 0.622, 0, reach - 0.258, 0.089, bronze, Fx.bronze, 48);
  k.post(0, 0.621, 0, reach - 0.398, water - 0.621, 0x269196, Fx.pond, 48);
  for (let i = 0; i < 3; i++) {
    const r = 2.22 - 0.434 * i,
      h = 0.667 + i * 0.398;
    k.post(0, h, 0, r, 0.411, indigo, Fx.stone, 32, r - 0.024);
    k.post(0, h + 0.268, 0, r + 0.086, 0.151, brass, Fx.bronze, 32);
    k.post(0, h + 0.371, 0, r + 0.121, 0.274, 0x65c7d4, Fx.cascade, 32, r - 0.471);
  }
  k.post(0, 1.893, 0, 1.166, 0.812, bronze, Fx.bronze, 24, 0.684);
  k.post(0, 2.64, 0, 0.711, 0.189, brass, Fx.chrome, 20, 1.127);
  k.oval(0, 4.841, 0, 2.141, 2.151, 2.135, 0xffc46b, Fx.lamp, 23, 14);
  for (const d of [-1, 1]) {
    k.local(0, 4.731, 0, d * 0.897, () => {
      const p = (a: number, offset: number): V => [
        (2.482 + offset) * sin(a),
        (2.914 + offset) * cos(a),
        0.563 * sin(2 * a),
      ];
      for (let i = 0; i < 46; i++) {
        const a = (TAU * i) / 46,
          b = (TAU * (i + 1)) / 46;
        k.rod(p(a, 0), p(b, 0), 0.193, d === 1 ? brass : blue, Fx.bronze, 9, 0.193, false);
        k.rod(p(a, 0.272), p(b, 0.272), 0.056, d === 1 ? glow : foam, Fx.lamp, 6, 0.056, false);
      }
    });
  }
  for (let i = 0; i < 24; i++) {
    const a = (i * TAU) / 24;
    k.local(0, 0, 0, a, () => {
      k.box(0, 0.396, reach - 0.004, 0.174, 0.323, 0.071, brass, Fx.bronze);
      k.post(0, water, 4.889, 0.153, 0.147, bronze, Fx.bronze, 9, 0.118);
      k.post(0, water + 0.144, 4.889, 0.113, 0.052, i % 2 ? foam : glow, Fx.lamp, 9);
    });
  }
}
function jets(s: Scenery, x: number, z: number) {
  const k = new Kit(),
    group = new T.Group();
  group.position.set(x, water + 0.132, z);
  s.view.scene.add(group);
  const path = (i: number, t: number): V => {
    const a = (i * TAU) / 24;
    const r = 4.889 - t * (i % 2 ? 0.846 : 2.318);
    const turn = t * (i % 2 ? 0.362 : -0.45);
    return point(a + turn, r, 4 * t * (1 - t));
  };
  const plumes = Array.from({ length: 4 }, (_, j) => {
    for (let i = j; i < 24; i += 4) {
      for (let n = 0; n < 28; n++) {
        const p = path(i, n / 28),
          q = path(i, (n + 1) / 28);
        const width = 0.041 - 0.013 * sin((PI * n) / 28);
        k.rod(p, q, width, i % 2 ? 0x87dfeb : 0x46abc4, Fx.cascade, 6, width, false);
      }
      const [u, , v] = path(i, 1);
      k.oval(u, -0.027, v, 0.635, 0.134, 0.541, foam, Fx.cascade, 7, 4);
    }
    return s.view.mesh(k, group);
  });
  k.oval(0, 0, 0, 0.11, 0.167, 0.11, 0xaeedfe, Fx.cascade, 5, 3);
  const drops = new T.InstancedMesh(k.build(), s.view.material, 288);
  drops.frustumCulled = false;
  drops.instanceMatrix.setUsage(T.DynamicDrawUsage);
  group.add(drops);
  const m = new T.Matrix4(),
    r = dice(32817);
  const seeds = Array.from({ length: drops.count }, (_, i) => ({
    jet: i % 24,
    offset: r(),
    speed: 0.413 + 0.389 * r(),
    width: 0.42 + r() * 0.786,
    dx: (r() - 0.5) * 0.751,
    dz: (r() - 0.5) * 0.532,
  }));
  return (t: number) => {
    const eye = s.view.camera.position;
    const distance = (eye.x - x) ** 2 + (eye.z - z) ** 2;
    group.visible = distance < 344 ** 2;
    if (!group.visible) return;
    for (let i = 0; i < 4; i++) {
      const flow = 0.584 + 0.416 * sin(t * 1.377 + (i * PI) / 2);
      plumes[i].scale.y = (i % 2 ? 0.663 : 1.618) + (i % 2 ? 2.549 : 4.477) * flow;
    }
    drops.visible = distance < 97 ** 2;
    if (!drops.visible) return;
    for (let i = 0; i < seeds.length; i++) {
      const { jet, offset, speed, width, dx, dz } = seeds[i];
      const u = (t * speed + offset) % 1;
      const [x, h, z] = path(jet, u);
      const a = plumes[jet % 4].scale.y;
      const side = u * (0.29 + u);
      const y = h * (a + dx * 0.78);
      m.makeScale(width, width * (1 + Math.abs(u - 0.5) * 1.2), width).setPosition(x + dx * side, y, z + dz * side);
      drops.setMatrixAt(i, m);
    }
    drops.instanceMatrix.needsUpdate = true;
  };
}
function arcade(g: Grounds, a: number) {
  const r = 18.31;
  const at = (t: number, r: number, y: number) => point(a + t, r, y);
  g.draw((k) => {
    for (let j = 0; j < 14; j++) {
      const t = (j - 7) * 0.068,
        u = t + 0.068;
      const peak = (t: number) => 4.211 + 1.261 * cos(t * 4.437);
      const h = peak(t),
        end = peak(u);
      const p = at(t, r - 2.344, h),
        q = at(u, r - 2.344, end);
      const m = at(t, r + 2.514, h + 0.546),
        n = at(u, r + 2.514, end + 0.546);
      k.quad(n, m, p, q, j % 2 ? 0xcd7545 : 0xebbf88, Fx.panel);
      k.quad(q, p, m, n, j % 2 ? 0xdb875f : 0xf5dcbc, Fx.panel);
      k.rod(p, q, 0.134, brass, Fx.bronze, 8);
      k.rod(m, n, 0.239, indigo, Fx.panel, 7);
      k.rod(at(t, r - 2.423, h - 0.128), at(u, r - 2.423, end - 0.128), 0.069, glow, Fx.lamp, 7);
      k.rod(p, m, 0.091, indigo, Fx.panel, 7);
      if (j === 13) k.rod(q, n, 0.091, indigo, Fx.panel, 7);
    }
    for (let j = -1; j <= 1; j++) {
      const t = j * 0.441;
      const [x, , z] = at(t, r + 0.932, 0);
      const h = 4.602 + 1.237 * cos(t * 4.437);
      k.post(x, 0, z, 0.241, h, indigo, Fx.panel, 10, 0.134);
      k.post(x, 0, z, 0.389, 0.477, copper, Fx.bronze, 9, 0.239);
      k.post(x, 1.581, z, 0.229, 1.213, glow, Fx.lamp, 9);
      k.rod([x, h - 1.514, z], at(t, r - 2.204, h - 0.421), 0.131, indigo, Fx.paint, 7);
      g.solid(x, z, 0.488, 0.488, h);
      g.lamp(x, z, 9.83, 0xffd48e, 0.633);
    }
  });
  for (const sign of [-1, 1]) {
    const dir = a + sign * 0.218;
    const x = sin(dir) * 17.641,
      z = cos(dir) * 17.641;
    g.detail(
      x,
      z,
      134,
      (k) => {
        for (let j = 0; j < 7; j++) k.box(0, 0.579, -0.44 + j * 0.136, 4.742, 0.067, 0.124, 0xb96b39, Fx.deck);
        for (const d of [-1, 1]) {
          k.box(1.889 * d, 0.286, 0.007, 0.288, 0.581, 0.743, indigo);
          k.box(1.896 * d, 0.081, 0.007, 0.769, 0.13, 0.756, brass);
        }
      },
      dir,
    );
    for (let i = -2; i <= 2; i++) g.solid(x + i * 0.974 * cos(dir), z - i * 0.974 * sin(dir), 1.026, 1.03, 0.593);
    g.sitter(x + 0.67 * cos(dir), z - 0.67 * sin(dir), dir + PI, 0.613);
    if (sign > 0) g.sitter(x - 0.62 * cos(dir), z + 0.62 * sin(dir), dir + PI, 0.613);
  }
}
function surroundings(g: Grounds) {
  for (let j = 0; j < 4; j++) {
    const a = ((2 * j + 1) * PI) / 4;
    arcade(g, a);
    for (const d of [-1, 1]) {
      const t = a + 0.412 * d,
        x = 22.889 * sin(t),
        z = 22.889 * cos(t);
      g.tree(x, z, 7.439, j % 2 ? 4 : 1);
      g.planter(x, z, 4.811, 4.001, stone, true);
    }
  }
  for (const d of [-1, 1]) {
    for (const a of [-1, 1]) {
      g.tree(d * 24.181, a * 24.243, 8.671, d === a ? 1 : 3);
      g.planter(d * 24.181, a * 24.243, 4.231, 4.181, stone, true);
      g.post(d * 4.659, a * 24.618, blue, glow, 6.771);
      g.post(d * 24.618, a * 4.659, blue, glow, 6.771);
      g.post(d * 4.583, a * 13.713, indigo, glow, 4.531);
      g.post(d * 13.713, a * 4.583, indigo, glow, 4.531);
      g.lamp(d * 3.667, a * 3.667, 10.99, a === d ? 0x6cecff : 0xffb741, 0.754);
    }
  }
  kiosk(g, 15.795, 22.79, PI, 1, blue, 2);
  kiosk(g, -15.895, -22.95, 0, 2, bronze, 13);
  kiosk(g, 22.83, -15.275, -PI / 2, 0, 0x317a59, 17);
  kiosk(g, -22.83, 15.71, PI / 2, 2, 0x993844, 4);
  for (const [x, z, a] of [
    [-23.282, -15.269, PI / 2],
    [23.336, 15.283, PI / 2],
    [-14.712, 23.814, 0],
    [15.311, -23.812, 0],
  ]) {
    table(g, x, z, indigo, a);
    g.guest(x + 2.338 * sin(a), z + 2.338 * cos(a), a);
  }
  for (const [x, z, a] of [
    [-15.767, -20.723, -0.065],
    [15.863, 20.723, PI + 0.116],
    [20.667, -14.177, -1.385],
    [-20.433, 15.611, 1.717],
    [-3.432, 6.394, -0.536],
    [0.97, -7.791, 2.459],
    [1.698, -7.488, 3.416],
    [7.819, -1.672, 1.709],
    [7.548, -0.31, 1.367],
    [-7.315, 1.864, -1.273],
  ]) {
    g.guest(x, z, a);
  }
}
export function echoPlaza(s: Scenery, b: Block) {
  const g = new Grounds(s, b.x, b.z);
  g.draw((k) => {
    mosaic(k);
    fountain(k);
  });
  for (let j = -4; j <= 4; j++) {
    const z = j * 1.283;
    g.solid(0, z, 2 * Math.sqrt((reach + 0.173) ** 2 - z * z), 1.296, 1.18);
  }
  g.solid(0, 0, 4.56, 4.56, 7.834);
  g.lamp(0, 0, 11.72, 0xffc581, 0.986);
  s.flush(414);
  surroundings(g);
  for (const d of [-1, 1]) {
    s.city.promenade(b.x - 21.41, b.z + 10.676 * d, b.x + 21.41, b.z + 10.676 * d, 2.893);
    s.city.promenade(b.x + 10.591 * d, b.z - 21.413, b.x + 10.591 * d, b.z + 21.413, 2.844);
  }
  g.finish(331);
  return jets(s, b.x, b.z);
}
