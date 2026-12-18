import * as T from "three";
import { person } from "./citizens";
import { Grounds } from "./grounds";
import { Fx, Kit, type V, tone } from "./kit";
import { yachtPond, TAU, wrap } from "./map";
import { cream, iron, type Scenery } from "./scenery";

const { sin, cos, PI } = Math;
const red = 0xda3b28,
  gold = 0xffba25,
  green = 0x09a682,
  sea = 0x1c698c,
  blue = 0x2346a1,
  ink = 0x143157;
const paint = [red, blue, gold, green, 0xff6730, 0xbf318c, 0x18b7d3, 0x5a4baa];
const water = 0.046,
  rx = 12.415,
  rz = 9.094;
function basin(g: Grounds) {
  const n = 72;
  g.draw((k) => {
    for (let i = 0; i < n; i++) {
      const at = (id: number, h: number, gap = 0): V => [
        (rx + gap) * sin((id * TAU) / n),
        h,
        (rz + gap) * cos((id * TAU) / n),
      ];
      const side = (y: number, v: number, r: number, c: number, fx: Fx) =>
        k.quad(at(i, y, r), at(i + 1, y, r), at(i + 1, v, r), at(i, v, r), c, fx);
      const ring = (r: number, h: number, d: number, c: number, fx: Fx) =>
        k.quad(at(i, h, r), at(i, h, r + d), at(i + 1, h, r + d), at(i + 1, h, r), c, fx);
      k.tri([0, water, 0], at(i, water), at(i + 1, water), 0x1a91a1, Fx.pond);
      side(0.03, 0.362, 0.564, ink, Fx.marble);
      side(water + 0.263, water - 0.009, 0, green, Fx.marble);
      ring(0.013, 0.287, 0.569, sea, Fx.chrome);
      ring(-0.052, 0.392, 0.674, i % 4 === 0 ? gold : cream, Fx.limestone);
      side(0.306, 0.389, 0.622, i % 4 === 0 ? gold : cream, Fx.limestone);
      side(0.392, 0.306, -0.052, cream, Fx.marble);
      side(0.219, 0.278, 0.573, i % 3 === 0 ? 0xffe59f : 0x73eaea, Fx.lamp);
      ring(0.702, 0.04, 1.462, i % 4 === 0 ? 0x914832 : 0xbb7d53, Fx.deck);
      ring(2.162, 0.041, 0.207, 0xc99146, Fx.chrome);
      if (i % 12 === 0) {
        const [x, , z] = at(i, 0.04, 0.266);
        k.post(x, 0.388, z, 0.19, 0.223, ink, Fx.chrome, 9);
        k.oval(x, 0.689, z, 0.433, 0.38, 0.435, 0x75eaff, Fx.lamp, 11, 6);
      }
      if (i % 9 === 0) {
        const [x, , z] = at(i, 0, -0.971);
        g.lamp(x, z, 8.436, i % 2 ? 0xffc468 : 0x63cfff, 0.581);
      }
    }
  });
  const width = rx + 0.526,
    depth = rz + 0.534;
  const parts = 16;
  for (let i = 0; i < parts; i++) {
    const q = ((i + 0.5) / parts) * PI * 0.5;
    g.solid(0, 0, 2 * width * cos(q), 2 * depth * sin(q), 0.397);
  }
}
export function modelYacht(k: Kit, c: number, order: number, moored = false) {
  const n = 12;
  const point = (t: number, d: number, h: number): V => [
    2.413 * (t - 0.501) - 0.627 * (0.253 - h) * t ** 5,
    h + 0.089 * t ** 5 + 0.04 * (1 - t) ** 3,
    d * 0.41 * (1 - t ** 3.08) * (0.796 + 0.898 * h) * (1 - 0.389 * (1 - t) ** 5),
  ];
  for (let i = 0; i < n; i++) {
    const t = i / n,
      q = (i + 1) / n;
    k.quad(point(t, 1, 0.25), point(q, 1, 0.25), point(q, -1, 0.25), point(t, -1, 0.25), 0xc68347, Fx.woodgrain);
    for (const d of [-1, 1]) {
      const a = d > 0 ? t : q,
        b = d > 0 ? q : t;
      for (const [lo, hi, paint] of [
        [-0.219, 0.141, c],
        [0.141, 0.176, ink],
        [0.176, 0.25, cream],
      ]) {
        k.quad(point(a, d, lo), point(b, d, lo), point(b, d, hi), point(a, d, hi), paint, Fx.paint);
      }
      k.rod(point(a, d, 0.251), point(b, d, 0.251), 0.017, gold, Fx.chrome, 5, 0.017, false);
    }
  }
  k.quad(point(0, -1, -0.219), point(0, 1, -0.219), point(0, 1, 0.25), point(0, -1, 0.25), c, Fx.paint);
  if (moored) {
    k.box(-0.182, -0.31, 0, 0.546, 0.421, 0.077, ink);
    k.oval(-0.194, -0.517, 0, 0.962, 0.176, 0.091, 0xb8382e, Fx.paint, 9, 5);
    for (let i = 0; i < n; i++)
      k.quad(
        point(i / n, -1, -0.218),
        point((i + 1) / n, -1, -0.218),
        point((i + 1) / n, 1, -0.218),
        point(i / n, 1, -0.218),
        ink,
      );
  }
  k.oval(-0.124, 0.248, 0, 0.956, 0.337, 0.552, cream, Fx.porcelain, 10, 5, 0, 0, 0, 0.597);
  k.box(-0.124, 0.374, 0, 0.572, 0.094, 0.441, ink, Fx.glass);
  k.box(-0.109, 0.416, 0, 0.714, 0.081, 0.516, c, Fx.paint);
  k.post(0.112, 0.253, 0, 0.024, 2.629, cream, Fx.chrome, 7, 0.017);
  k.rod([0.114, 2.59, 0], [1.114, 0.288, 0], 0.009, ink, Fx.paint, 5);
  k.rod([0.117, 2.68, 0], [-1.081, 0.31, 0], 0.008, iron, Fx.paint, 5);
  k.rod([0.107, 0.631, 0], [-1.039, 0.627, 0], 0.022, ink, Fx.chrome, 6);
  k.tri([0.118, 2.873, 0], [-0.349, 2.758, 0], [0.117, 2.649, 0], c, Fx.flag);
  k.tri([0.117, 2.649, 0], [-0.349, 2.758, 0], [0.118, 2.873, 0], c, Fx.flag);
  k.oval(0.109, 2.886, 0, 0.094, 0.112, 0.093, 0xffcd68, Fx.lamp, 8, 4);
  for (const d of [-1, 1]) {
    const cloth = (u: number, v: number): V => {
      const a = d < 0 ? 0.641 : 0.517;
      const span = d < 0 ? 1.122 : 0.856;
      return [
        0.119 + d * (0.035 + span * u * (1 - 0.974 * v)),
        a + (d < 0 ? 2.017 : 1.894) * v + 0.044 * u,
        0.192 * sin(u * PI) * (1 - v) * d,
      ];
    };
    for (let j = 0; j < 6; j++) {
      const pattern = d === 1 ? j === 1 || j === 5 : j === 0 || j === 3 || j === 4;
      const col = pattern ? (order % 2 && j === 3 ? tone(c, 1.26) : c) : cream;
      k.sheet(
        6,
        1,
        (u, v) => cloth(u, (v + j) / 6),
        (u) => tone(col, 0.929 + 0.083 * sin(PI * u)),
        Fx.paint,
      );
    }
  }
}
function wave(k: Kit) {
  for (const d of [-1, 1]) {
    const p = (t: number, r: number): V => [
      1.004 - t * 3.164,
      0.021,
      d * (0.133 + 0.306 * Math.sqrt(t * 4.2) + 0.227 * t * t + r),
    ];
    for (let i = 0; i < 10; i++) {
      const u = i / 10,
        v = (i + 1) / 10;
      if (i === 8 || i === 6) continue;
      const a = d < 0 ? u : v,
        b = d < 0 ? v : u;
      k.quad(p(a, 0.039), p(b, 0.039), p(b, -0.033 + 0.065 * b), p(a, -0.033 + 0.065 * a), 0xc4ffff, Fx.whitewater);
    }
    k.oval(0.959, 0.016, d * 0.176, 0.323, 0.041, 0.091, 0xc6ffff, Fx.whitewater, 8, 4, 0, d * 0.511);
  }
}
function radio(k: Kit, seed: number, c: number) {
  person(k, seed, "dj");
  k.box(0, 1.164, -0.463, 0.362, 0.093, 0.241, ink, Fx.rubber);
  k.box(0, 1.208, -0.463, 0.341, 0.019, 0.217, c);
  for (const d of [-1, 1]) {
    k.post(0.098 * d, 1.211, -0.467, 0.061, 0.015, iron, Fx.rubber, 10);
    k.post(0.098 * d, 1.222, -0.467, 0.014, 0.052, cream, Fx.chrome, 6);
    k.oval(0.098 * d, 1.272, -0.467, 0.053, 0.032, 0.051, ink, Fx.rubber, 8, 4);
    k.rod([0.114 * d, 1.244, -0.363], [0.103 * d, 1.41, -0.039], 0.012, ink, Fx.paint, 5);
  }
  k.rod([0, 1.205, -0.56], [0, 1.494, -0.812], 0.009, iron, Fx.chrome, 6);
  k.oval(0, 1.485, -0.805, 0.033, 0.034, 0.033, gold, Fx.lamp, 6, 4);
}
function regatta(g: Grounds) {
  const { s } = g;
  const basin = new T.Group();
  basin.position.set(yachtPond.x, water, yachtPond.z);
  s.view.scene.add(basin);
  const k = new Kit();
  wave(k);
  const wake = k.mesh(s.view.material);
  wake.layers.disable(1);
  const boats = paint.map((c, i) => {
    modelYacht(k, c, i);
    const vessel = k.mesh(s.view.material);
    const parent = new T.Group();
    parent.add(vessel, wake.clone());
    parent.scale.setScalar(i < 5 ? 0.933 + 0.077 * sin(i * 2.68) : 0.776 + 0.075 * cos(i));
    basin.add(parent);
    return { parent, vessel };
  });
  const crew = [-0.894, 0.613, -1.989, 2.598, 1.812].map((a, j) => {
    const x = (rx + 1.27) * sin(a),
      z = (rz + 1.27) * cos(a);
    const index = (3 * j) % 8;
    radio(k, 717717 + j * 13591, paint[index]);
    const player = k.mesh(s.view.material);
    player.position.set(x, 0, z);
    player.scale.setScalar([0.81, 1, 0.853, 0.958, 0.791][j]);
    basin.add(player);
    g.solid(x, z, 0.564, 0.572, 1.689);
    return { player, index, x, z, aim: Math.atan2(x, z) };
  });
  return (t: number) => {
    basin.visible = basin.position.distanceToSquared(s.view.camera.position) < 185 ** 2;
    if (!basin.visible) return;
    for (let i = 0; i < boats.length; i++) {
      const { parent, vessel } = boats[i];
      const outer = i < 5;
      const dx = outer ? 10.211 : 6.037,
        dz = outer ? 6.932 : 3.771;
      const phase = outer ? (TAU * i) / 5 + 0.127 * t : (TAU * (i - 5)) / 3 - 0.194 * t;
      const a = phase + 0.058 * sin(t * 0.529 + i * 1.38);
      const pulsation = 0.198 * cos(t * 0.776 + i);
      const x = dx + pulsation,
        z = dz + pulsation;
      parent.position.set(x * cos(a), 0, z * sin(a));
      parent.rotation.y = (outer ? 0 : PI) + Math.atan2(-z * cos(a), -x * sin(a));
      vessel.position.y = 0.023 + 0.019 * cos(t * 3.661 + i);
      vessel.rotation.x = 0.139 * cos(a + 0.54) + 0.052 * sin(t * 3.414 + i);
      vessel.rotation.z = 0.021 * cos(t * 3.537 + i);
    }
    for (const { player, index, x, z, aim } of crew) {
      player.visible = basin.position.distanceToSquared(s.view.camera.position) < 83 ** 2;
      if (!player.visible) continue;
      const p = boats[index].parent.position;
      const angle = Math.atan2(x - p.x, z - p.z);
      player.rotation.y = aim + 0.604 * wrap(angle - aim);
    }
  };
}
export function sailPond(s: Scenery) {
  const g = new Grounds(s, yachtPond.x, yachtPond.z);
  basin(g);
  g.finish(394);
  return regatta(g);
}
