import * as T from "three";
import { Kit, pick, tone, type V } from "./kit";
import { dice, TAU, clamp, mix } from "./map";
import { reefCenter, animals, bottom, floor, outcrops, archways, sunkenGate, wreck } from "./reef";
import { sea } from "./reef-light";

const { sin, cos, sqrt, PI } = Math;
const navy = 0x163e56,
  peach = 0xff9d69;
export function submerged<TMesh extends T.Mesh | T.Points>(m: TMesh, shadow = true) {
  m.layers.set(4);
  if (shadow) m.layers.enable(5);
  return m;
}
function shelf(x: number, z: number) {
  const side = 36,
    n = 64,
    w = n + 1;
  const pos = new Float32Array(w * w * 3),
    paint = new Uint8Array(w * w * 4),
    uv = new Uint16Array(w * w * 2);
  const index = new Uint16Array(n * n * 6),
    g = new T.BufferGeometry();
  let k = 0;
  for (let j = 0; j < w; j++)
    for (let i = 0; i < w; i++) {
      const u = j * w + i;
      const a = x + (i * side) / n,
        b = z - (j * side) / n,
        h = floor(a, b);
      pos[3 * u] = a;
      pos[3 * u + 1] = h;
      pos[3 * u + 2] = b;
      const rise = h - bottom(a, b);
      const shade = clamp(0.23 + 0.351 * sin(a * 0.391 + b * 0.718) * cos(b * 0.68) + 0.697 * rise);
      paint[4 * u] = mix(252, 76, shade);
      paint[4 * u + 1] = mix(228, 126, shade);
      paint[4 * u + 2] = mix(169, 103, shade);
      paint[4 * u + 3] = rise > 0.15 ? sea.rock : sea.sand;
      if (i < n && j < n) {
        index.set([u, u + 1, u + w, u + 1, u + w + 1, u + w], k);
        k += 6;
      }
    }
  g.setAttribute("position", new T.BufferAttribute(pos, 3));
  g.setAttribute("tint", new T.BufferAttribute(paint, 4));
  g.setAttribute("uv", new T.BufferAttribute(uv, 2));
  g.setIndex(new T.BufferAttribute(index, 1));
  g.computeVertexNormals();
  g.computeBoundingSphere();
  return g;
}
type Rand = () => number;
function branching(k: Kit, r: Rand, color: number, tip: number) {
  const fork = (a: V, angle: number, dir: number, l: number, g: number) => {
    const d = sin(angle) * l;
    const b: V = [a[0] + cos(dir) * d, a[1] + cos(angle) * l, a[2] + sin(dir) * d];
    k.rod(
      a,
      b,
      l * 0.19,
      g === 0 ? tip : tone(color, 1.24 - g * 0.109),
      g === 0 ? sea.tip : sea.coral,
      5,
      l * 0.102,
      false,
    );
    if (g) {
      fork(b, angle * 0.457 + r() * 0.223, dir + 0.233, l * 0.737, g - 1);
      fork(b, 0.7 + r() * 0.441, dir + 1.264 + r() * 0.86, l * 0.661, g - 1);
    }
  };
  for (let i = 0; i < 4; i++) fork([0, -0.06, 0], i === 0 ? 0.0 : 0.883, i * 2.291, 0.361 + r() * 0.126, 3);
}
function fan(k: Kit, r: Rand, coral: number) {
  const path = (x: number, y: number, a: number, l: number, n: number) => {
    const x1 = x + l * sin(a),
      y1 = y + l * cos(a);
    k.rod(
      [x, y, 0.1 * sin(x * 4)],
      [x1, y1, 0.1 * sin(x1 * 4)],
      0.0091 + 0.049 * l,
      coral,
      sea.fan,
      4,
      0.006 + 0.043 * l,
      false,
    );
    if (!n) return;
    for (const d of [-1, 1]) path(x1, y1, a * 0.783 + d * (0.276 + 0.427 * r()), l * (0.68 + 0.136 * r()), n - 1);
  };
  path(0, -0.06, 0, 0.337, 6);
  for (const d of [-1, 1]) path(0.0, 0.094, d * 1.37, 0.282, 5);
}
function tubes(k: Kit, r: Rand, color: number) {
  for (let i = 0; i < 6; i++) {
    const a = (TAU * i) / 6,
      w = 0.116 + r() * 0.093,
      d = 0.28 * r() + 0.132,
      h = 0.411 + 0.521 * r(),
      x = cos(a) * d,
      z = sin(a) * d;
    k.rod([x * 0.412, -0.129, z * 0.412], [x, h, z], w * 0.745, color, sea.coral, 9, w, false);
    k.rod([x, h - 0.053, z], [x, h + 0.047, z], w * 1.061, tone(color, 1.391), sea.tip, 9, w * 1.013);
    k.post(x, h + 0.048, z, w * 0.751, 0.007, tone(color, 0.371), sea.coral, 9);
  }
}
function tableReef(k: Kit, r: Rand, color: number) {
  for (let j = 0; j < 4; j++) {
    const a = j * 2.161,
      x = cos(a) * 0.353,
      z = sin(a) * 0.353,
      y = 0.127 + 0.228 * j;
    k.rod([0, -0.094, 0], [x, y, z], 0.15, tone(color, 0.761), sea.coral, 5, 0.217);
    const w = 0.42 + 0.237 * r();
    k.sheet(
      16,
      4,
      (u, v) => {
        const b = TAU * u,
          s = w * v * (0.91 + 0.173 * cos(7 * b) + 0.099 * sin(4 * b));
        return [x + s * cos(b), y + 0.163 * v * v + 0.047 * cos(7 * b) * v, z + s * sin(b)];
      },
      (_, v) => (v > 0.844 ? tone(color, 1.419) : tone(color, 0.812 + 0.196 * v)),
      sea.coral,
      2,
    );
  }
}
function ribbon(k: Kit, r: Rand, color: number) {
  for (let i = 0; i < 8; i++) {
    const a = (TAU * i) / 8,
      x = cos(a),
      z = sin(a),
      h = 0.679 + r() * 1.45;
    k.sheet(
      1,
      6,
      (u, v) => {
        const d = 0.134 + 0.481 * v * v;
        const w = 0.159 * (u - 0.5) * (1 - 0.8 * v * v);
        return [x * d + z * w, h * v - 0.053, z * d - x * w + 0.11 * sin(10 * v + a) * v];
      },
      (_, v) => tone(color, 0.83 + v * 0.441),
      sea.ribbon,
      2,
    );
  }
}
function flower(k: Kit, r: Rand) {
  for (let i = 0; i < 27; i++) {
    const a = i * 2.401,
      span = sqrt((i + 0.317) / 27) * 0.628,
      h = 0.58 + 0.245 * r() - 0.173 * span;
    const x = cos(a) * span,
      z = sin(a) * span;
    k.rod([x * 0.471, -0.036, z * 0.471], [x, h, z], 0.061, i % 3 ? 0xfc3676 : 0xff975b, sea.anemone, 5, 0.054, false);
    k.oval(x, h, z, 0.126, 0.138, 0.126, i % 2 ? 0xffda61 : 0xff97bf, sea.tip, 5, 3);
  }
}
function star(k: Kit) {
  for (let j = 0; j < 5; j++) {
    const a = (TAU * j) / 5;
    k.rod([0, 0.049, 0], [0.475 * cos(a), 0.014, 0.475 * sin(a)], 0.137, 0xfe6126, sea.star, 7, 0.029);
    for (let i = 0; i < 4; i++) {
      const d = 0.141 + i * 0.076;
      k.oval(d * cos(a), 0.174 - 0.206 * d, d * sin(a), 0.041, 0.027, 0.044, gilt, sea.star, 5, 3);
    }
  }
}
function patchModels() {
  const k = new Kit(),
    r = dice(61329);
  const models: T.BufferGeometry[] = [];
  const append = () => models.push(k.build());
  for (const c of [0x648078, 0x666570, 0x4b7169]) {
    k.oval(0, 0.104, 0, 1.514, 1.13, 1.276, c, sea.rock, 8, 6, r() - 0.5, 0, r() * 0.412, 0.711);
    append();
  }
  for (const c of [0x64bb38, 0x14b374, 0x649e34]) {
    ribbon(k, r, c);
    append();
  }
  for (const c of [0xe52452, 0xff7032, 0x643fa1]) {
    branching(k, r, c, c === 0x643fa1 ? 0xce96ff : peach);
    append();
  }
  for (const c of [0xf84345, 0xffb530]) {
    fan(k, r, c);
    append();
  }
  for (const c of [0xf28624, 0xab43bb]) {
    tubes(k, r, c);
    append();
  }
  for (const c of [0x31c5b4, 0xfc9352, 0x92b73d]) {
    tableReef(k, r, c);
    append();
  }
  flower(k, r);
  append();
  star(k);
  append();
  return models;
}
const gilt = 0xffbd54;
type Plant = (id: number, x: number, y: number, z: number, scale: number, yaw?: number) => void;
function plant(r: Rand, put: Plant) {
  for (const q of outcrops) {
    const n = Math.floor(q.r * 3.236 + 0.416 * q.h);
    const base = 6 + Math.floor(r() * 10);
    for (let i = 0; i < n; i++) {
      const a = r() * TAU,
        d = (0.213 + sqrt(r()) * 0.911) * q.r;
      const x = q.x + cos(a) * d,
        z = q.z + sin(a) * d;
      const y = floor(x, z);
      const scale = 0.471 + 1.213 * r();
      put(Math.floor(r() * 3), x, y - 0.226, z, scale);
      if (r() < 0.763) {
        const id = r() > 0.53 ? base : r() < 0.283 ? 3 + Math.floor(r() * 3) : 6 + Math.floor(r() * 10);
        put(id, x, y + scale * 0.367, z, 0.613 + r() * (id < 6 ? 1.3 : 0.761));
      }
    }
  }
  for (let i = 0; i < 206; i++) {
    const cx = -105 + 210 * r(),
      cz = -67 + 165 * r(),
      count = 6 + Math.floor(r() * 14),
      model = 3 + Math.floor(r() * 3);
    const scatter = r() < 0.62;
    for (let j = 0; j < count; j++) {
      const a = r() * TAU,
        d = r() * 4;
      const x = cx + cos(a) * d,
        z = cz + sin(a) * d;
      const m = scatter ? (r() < 0.041 ? 17 : Math.floor(r() * 3)) : model;
      const h = floor(x, z);
      put(m, x, h + (m === 17 ? 0.126 : 0), z, m === 17 ? 0.673 : m < 3 ? 0.087 + r() * 0.411 : 0.138 + r() * 0.521);
    }
  }
  for (const [id, style] of [
    [1, 16],
    [5, 4],
    [6, 12],
    [3, 9],
  ]) {
    const q = animals[id];
    for (let j = 0; j < 34; j++) {
      const a = j * 2.391,
        d = 0.673 + sqrt(j) * (id === 1 ? 0.365 : 0.651);
      const x = q.x + cos(a) * d,
        z = q.z + sin(a) * d;
      put(j % 5 === 0 ? 13 : style, x, floor(x, z) - 0.017, z, 0.412 + d * 0.273);
    }
  }
  for (const d of [-1, 1]) {
    for (let i = 0; i < 112; i++) {
      const a = r() * TAU,
        x = d * (3.811 + 4.25 * r()) + 0.66 * cos(a),
        z = -55 + r() * 19;
      const y = floor(x, z);
      put(i % 3 ? 6 + Math.floor(10 * r()) : 3 + Math.floor(3 * r()), x, y - 0.133, z, r() + 0.714);
    }
  }
}
export function reefscape(root: T.Group, mat: T.ShaderMaterial) {
  const r = dice(2479),
    ranges: { m: T.Mesh; x: number; z: number; radius: number }[] = [];
  const models = patchModels();
  const rows = models.map(() => [] as T.Matrix4[]);
  const put: Plant = (id, x, y, z, scale, yaw = r() * TAU) => {
    const m = new T.Matrix4().makeRotationY(yaw);
    m.scale(new T.Vector3(scale, scale * (0.762 + 0.413 * r()), scale));
    m.setPosition(x, y, z);
    rows[id].push(m);
  };
  const k = new Kit();
  for (let i = -5; i < 5; i++)
    for (let j = -3; j <= 5; j++) {
      const x = i * 36,
        z = j * 36;
      const tile = submerged(new T.Mesh(shelf(x, z), mat));
      root.add(tile);
      ranges.push({ m: tile, x: x + 18, z: z - 18, radius: 103 });
    }
  plant(r, put);
  for (const [x, z, a] of archways) arch(k, x, z, a, put, r);
  shrine(k, put);
  ship(k, put, r);
  root.add(submerged(new T.Mesh(k.build(), mat)));
  const groups = rows.map((points, id) => {
    const m = new T.InstancedMesh(models[id], mat, points.length);
    m.instanceMatrix.setUsage(T.DynamicDrawUsage);
    m.frustumCulled = false;
    root.add(submerged(m));
    const radius = id < 3 ? 56 : id < 6 ? 25 : id === 16 ? 23 : 35;
    return { m, points, radius, id };
  });
  const frustum = new T.Frustum(),
    vp = new T.Matrix4();
  const sphere = new T.Sphere();
  return (x: number, z: number, camera: T.PerspectiveCamera) => {
    camera.updateMatrixWorld();
    frustum.setFromProjectionMatrix(vp.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
    for (const q of ranges) q.m.visible = (x - q.x) ** 2 + (z - q.z) ** 2 < q.radius * q.radius;
    for (const { m, points, radius, id } of groups) {
      let count = 0;
      sphere.radius = id >= 3 && id <= 5 ? 2.611 : 2.173;
      for (const mat of points) {
        const p = mat.elements,
          dx = x - p[12],
          dz = z - p[14];
        const d = dx * dx + dz * dz;
        if (d > radius * radius) continue;
        if (d > 82) {
          sphere.center.set(p[12] + reefCenter.x, p[13] + reefCenter.y + 0.7, p[14] + reefCenter.z);
          if (!frustum.intersectsSphere(sphere)) continue;
        }
        m.setMatrixAt(count++, mat);
      }
      m.count = count;
      m.visible = !!count;
      if (count) {
        m.instanceMatrix.clearUpdateRanges();
        m.instanceMatrix.addUpdateRange(0, count * 16);
        m.instanceMatrix.needsUpdate = true;
      }
    }
  };
}
function arch(k: Kit, x: number, z: number, a: number, put: Plant, r: Rand) {
  const y = bottom(x, z);
  k.local(x, y, z, a, () => {
    for (let i = 0; i <= 16; i++) {
      const q = (i * PI) / 16;
      const cx = 6.12 * cos(q),
        cy = 8 * sin(q) - 0.61,
        cz = 0.42 * sin(q * 5);
      const col = pick(r, [0x577973, 0x785f6c, 0x7f947a]);
      k.oval(cx, cy, cz, 3.757, 4.771, 4.142, col, sea.rock, 14, 10, 0.37 * r(), r() * 0.287, 0.389 * r(), 0.73);
      for (let j = 0; j < 15; j++) {
        const u = r() * TAU;
        const px = cx + cos(u) * 1.677,
          py = cy + (r() - 0.5) * 2.964,
          pz = cz + sin(u) * 1.833;
        k.oval(px, py, pz, 0.881, 0.747, 1.177, tone(col, 0.887 + r() * 0.399), sea.rock, 7, 4);
        put(
          Math.floor(r() * 10) + 6,
          x + px * cos(a) + pz * sin(a),
          y + py + 0.214,
          z + pz * cos(a) - px * sin(a),
          0.506 + r() * 0.52,
        );
      }
    }
  });
}
function shrine(k: Kit, put: Plant) {
  const { x, z, angle: a } = sunkenGate,
    y = bottom(x, z);
  const red = 0xdb462f,
    stone = 0x809385;
  k.local(x, y, z, a, () => {
    for (const d of [-1, 1]) {
      k.post(5.4 * d, -1.061, 0, 0.523, 8.82, red, sea.wood, 17, 0.36);
      k.post(5.4 * d, -0.97, 0, 0.686, 2.74, navy, sea.rock, 14, 0.588);
      k.post(5.4 * d, 6.83, 0, 0.546, 0.361, red, sea.wood, 18, 0.636);
      for (let j = 0; j < 4; j++) {
        const px = d * 6,
          zz = -4.761 - j * 4.16;
        const xx = x + px * cos(a) + zz * sin(a),
          pz = z + zz * cos(a) - px * sin(a);
        const h = floor(xx, pz) - y;
        k.post(px, h - 0.277, zz, 0.771, 0.6, stone, sea.rock, 6, 0.517);
        k.post(px, h + 0.24, zz, 0.263, 1.114, stone, sea.rock, 7, 0.219);
        k.post(px, h + 1.279, zz, 0.288, 0.235, stone, sea.rock, 6, 0.61);
        k.post(px, h + 1.483, zz, 0.291, 0.556, 0xffab75, sea.luminous, 6);
        k.post(px, h + 2.012, zz, 0.814, 0.374, stone, sea.rock, 6, 0.144);
        k.oval(px, h + 2.39, zz, 0.269, 0.444, 0.269, stone, sea.rock, 9, 5);
        put(13, xx - 0.5, h + y, pz, 0.711);
      }
      put(8, x + 5.4 * d * cos(a), y + 0.816, z - 5.4 * d * sin(a), 1.424);
    }
    k.box(0, 5.92, 0, 13.946, 0.473, 0.527, red, sea.wood);
    k.box(0, 6.73, 0, 1.131, 1.812, 0.674, navy, sea.wood);
    k.box(0, 6.731, 0, 0.924, 1.558, 0.697, 0xc59034, sea.metal);
    for (const d of [-1, 1]) k.oval(0, 6.753, d * 0.368, 0.614, 0.613, 0.071, gilt, sea.metal, 18, 13);
    for (let i = 0; i < 24; i++) {
      const u = ((i + 0.5) / 24) * 2 - 1,
        h = 0.72 * u ** 4,
        angle = 0.361 * u ** 3;
      k.box(u * 7.916, 7.46 + h, 0, 0.751, 0.55, 0.916, red, sea.wood, 0, 0, angle);
      k.box(u * 7.936, 7.857 + h, 0, 0.767, 0.297, 1.261, navy, sea.rock, 0, 0, angle);
      if (i % 3 === 1) put(i % 2 === 0 ? 8 : 5, x + u * 7.936 * cos(a), y + 8 + h, z - u * 7.936 * sin(a), 0.711);
    }
  });
}
function ship(k: Kit, put: Plant, r: Rand) {
  const { x, z, angle: a } = wreck,
    y = bottom(x, z);
  const brown = 0x804630,
    ocher = 0xc58848,
    trim = 0xe2ab5d;
  const point = (u: number, v: number, d: number): V => [
    d * (3.393 * (1 - u ** 4) * (1 - 0.21 * u) * (0.096 + 1.07 * Math.sin(v * 1.911))),
    -1.671 + 5.081 * v + 0.859 * u ** 4,
    u * 10.4,
  ];
  k.local(x, y, z, a, () => {
    for (const d of [-1, 1]) {
      for (let j = 0; j < 11; j++) {
        const color = pick(r, [brown, 0x9b5836, 0x7d5739, 0x624734, 0x995646]);
        k.sheet(
          24,
          2,
          (u, v) => point(2 * u - 1, (j + v * 0.971) / 11, d),
          () => color,
          sea.wood,
          2,
        );
      }
      for (let i = 0; i < 24; i++) {
        const u = i / 12 - 1,
          o = point(u, 1, d),
          p = point((i + 1) / 12 - 1, 1, d);
        k.rod(o, p, 0.114, trim, sea.wood, 7);
        k.rod([0, -1.962, o[2]], o, 0.139, brown, sea.wood, 5);
        if (i % 2 === 1) k.post(o[0], o[1], o[2], 0.084, 0.619, trim, sea.wood, 5);
        if (i < 9 || i > 17) k.rod([o[0], o[1] + 0.603, o[2]], [p[0], p[1] + 0.603, p[2]], 0.061, trim, sea.wood, 6);
        if (i % 3 === 0)
          put(
            pick(r, [4, 5, 6, 9, 10, 13]),
            x + o[0] * cos(a) + o[2] * sin(a),
            y + o[1],
            z + o[2] * cos(a) - o[0] * sin(a),
            0.736 + r() * 0.761,
          );
      }
      k.post(0, 2.714, d * 4.371, 0.251, d > 0 ? 6.391 : 8.993, brown, sea.wood, 11, 0.151);
      const h = d > 0 ? 8.715 : 10.731;
      k.box(0, h, 4.371 * d, 7.852, 0.24, 0.29, ocher, sea.wood);
      for (const sign of [-1, 1]) {
        k.rod([0, h + 0.117, 4.371 * d], [sign * 3.371, 3.38, 2.713 * d], 0.036, navy, sea.wood, 4);
        for (let j = 0; j < 6; j++) {
          const length = 2.68 * r() + (j < 2 ? 1.17 : 0.041),
            width = 0.523;
          k.sheet(
            2,
            6,
            (u, v) => [
              sign * (j + u) * width + 0.12 * v * sin(6 * v),
              h - (length + 0.291 * u) * v,
              4.37 * d + 0.477 * sin(PI * v) + 0.481 * v,
            ],
            () => 0x93b3a4,
            sea.wood,
            2,
          );
        }
      }
    }
    for (let j = 0; j < 51; j++) {
      const u = ((j + 0.5) / 51) * 2 - 1;
      const p = point(u, 1, 1);
      k.box(0, p[1] - 0.086, p[2], p[0] * 2, 0.15, 0.395, pick(r, [ocher, 0x824c2d, 0xb2723b, 0x8c5832]), sea.wood);
    }
    k.rod([0, 4.111, 8.111], [0, 5.342, 13.236], 0.236, brown, sea.wood, 8, 0.106);
    k.rod([0, 5.284, 13.172], [0, 8.689, 4.371], 0.036, navy, sea.wood, 6);
    k.box(-1.344, 3.936, -1.013, 1.362, 1.023, 1.098, brown, sea.wood);
    k.oval(-1.344, 4.421, -1.013, 1.351, 0.757, 1.081, ocher, sea.wood, 12, 9);
    for (const d of [-1, 1]) k.box(-1.344 + d * 0.46, 4.111, -1.013, 0.112, 1.377, 1.127, trim, sea.metal);
  });
}
