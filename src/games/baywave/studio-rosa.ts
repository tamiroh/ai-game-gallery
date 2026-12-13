import * as T from "three";
import { arch, fanlight } from "./arcades";
import { Grounds } from "./grounds";
import { TerracePlants } from "./bougainvillea";
import { Fx, Kit, tone } from "./kit";
import { height, TAU, dice } from "./map";
import { frames, rosa, chimeZ, chimes, pictureWidth } from "./rosa";
import { postcard } from "./postcards";
import { badge } from "./signs";
import type { Scenery } from "./scenery";
import type { Simulation } from "./simulation";
import { villa, terracotta } from "./stucco";

const { sin, cos, PI, abs, hypot } = Math;
const coral = 0xe77b58,
  pink = 0xda5067,
  ochre = 0xcb8044,
  ivory = 0xffedc2,
  wood = 0x764129;
const green = 0x338369,
  blue = 0x145676,
  iron = 0x302f49,
  maize = 0xffc55a,
  copper = 0xb7793b;

function paintings(g: Grounds) {
  for (const [i, f] of frames.entries()) {
    g.draw((k) =>
      k.local(f.x, 2.626, f.z, f.yaw, () => {
        const w = pictureWidth + 0.397;
        k.box(0, 0, -0.094, w, w / 2 + 0.191, 0.147, wood, Fx.deck);
        k.box(0, 0, -0.033, w - 0.125, w / 2 + 0.061, 0.062, ivory);
        badge(k, 0, 0, 0.016, pictureWidth, pictureWidth * 0.5, 120 + i);
        for (const d of [-1, 1]) {
          k.box(d * (w / 2 - 0.042), 0, 0, 0.071, w / 2 + 0.181, 0.057, copper, Fx.chrome);
          k.box(0, d * (w / 4 + 0.057), 0, w, 0.073, 0.052, copper, Fx.chrome);
        }
        k.box(0, -1.521, -0.076, 0.864, 0.224, 0.053, 0xbd9259, Fx.chrome);
        for (const b of [-1, 0, 1]) k.box(0, -1.521 + 0.055 * b, -0.039, b === 0 ? 0.71 : 0.579, 0.016, 0.011, wood);
        k.rod([0, 1.688, -0.119], [0, 1.71, 0.38], 0.036, copper, Fx.chrome, 8);
        k.box(0, 1.708, 0.376, 1.439, 0.159, 0.283, iron, Fx.paint, 0.41);
        k.box(0, 1.636, 0.41, 1.315, 0.043, 0.236, 0xffd898, Fx.lamp, 0.41);
      }),
    );
    g.lamp(f.x + sin(f.yaw) * 1.948, f.z + cos(f.yaw) * 1.948, 6.581, 0xffddb9, 0.592);
  }
  const screen = document.createElement("canvas");
  screen.width = 1536;
  screen.height = 768;
  const ctx = screen.getContext("2d")!;
  ctx.scale(3, 3);
  const texture = new T.CanvasTexture(screen);
  texture.anisotropy = 4;
  const panel = new T.Mesh(
    new T.PlaneGeometry(pictureWidth, pictureWidth * 0.5),
    new T.MeshBasicMaterial({ map: texture, color: new T.Color().setScalar(0.777) }),
  );
  panel.visible = false;
  g.s.view.scene.add(panel);
  let last = -1;
  function tick(sim: Simulation) {
    const id = sim.seat - 1;
    const f = frames[id];
    panel.visible = sim.trip === "rosa" && !!f;
    if (!panel.visible || id === last) return;
    last = id;
    postcard(ctx, id);
    texture.needsUpdate = true;
    panel.rotation.y = f.yaw;
    panel.position.set(rosa.x + f.x + sin(f.yaw) * 0.021, rosa.y + 2.626, rosa.z + f.z + cos(f.yaw) * 0.021);
  }
  return { tick, dispose: () => texture.dispose() };
}
function upper(k: Kit) {
  k.box(0, 6.385, 0.953, 25.102, 0.571, 15.611, ivory, Fx.stone);
  k.box(0, 8.734, 0.953, 24.74, 4.556, 15.229, coral, Fx.limewash);
  k.box(0, 10.896, 0.953, 25.016, 0.31, 15.394, ivory, Fx.stone);
  k.local(0, 0, 0.953, 0, () => terracotta(k, 25.33, 15.584, 11.18, 0xb63425));
  for (const [id, a] of [0, PI / 2, PI, -PI / 2].entries()) {
    k.local(0, 0, 0.953, a, () => {
      const count = id % 2 ? 4 : 7,
        offset = id % 2 ? 12.373 : 7.618;
      for (let i = 0; i < count; i++) {
        const x = (i - (count - 1) / 2) * 3.299;
        fanlight(k, x, 7.438, offset, 1.584, 2.661, blue, ivory, 0x354760, i % 3 === 1);
        for (const s of [-1, 1]) {
          k.box(x + s * 1.191, 8.293, offset + 0.085, 0.533, 1.836, 0.122, green, Fx.deck, 0, -0.199 * s);
          k.box(x + s * 1.196, 8.33, offset + 0.178, 0.061, 1.741, 0.049, 0x0a6856);
        }
        k.box(x, 7.17, offset + 0.2, 2.587, 0.259, 0.974, ivory, Fx.stone);
        k.box(x, 7.41, offset + 0.475, 2.066, 0.317, 0.488, ochre, Fx.stone);
        k.oval(x, 7.627, offset + 0.536, 2.272, 0.573, 0.663, 0x326633, Fx.leaf, 11, 6, 0, 0, 0, 0.722);
        for (let j = -2; j <= 2; j++)
          k.oval(
            x + j * 0.381,
            7.647 + 0.061 * sin(j),
            offset + 0.811,
            0.432,
            0.358,
            0.328,
            (i + j) % 2 ? pink : 0xffb943,
            Fx.paint,
            7,
            4,
          );
      }
    });
  }
  k.box(0, 6.531, 9.138, 6.014, 1.346, 0.26, wood, Fx.deck);
  badge(k, 0, 6.531, 9.282, 5.784, 1.217, "rosa");
}
function loggia(s: Scenery, trees: TerracePlants) {
  const g = new Grounds(s, rosa.x, rosa.z, rosa.y);
  g.draw((k) => {
    k.box(0, -0.174, 12.212, 24.79, 0.483, 3.889, 0xe5ba8c, Fx.tile);
    k.box(0, 0.073, 10.975, 24.821, 0.073, 0.313, ivory, Fx.stone);
    for (const side of [-1, 1]) {
      k.box(side * 3.718, 0.076, 12.511, 0.269, 0.019, 2.683, blue, Fx.azulejo);
      k.box(side * 9.23, 0.079, 13.184, 5.672, 0.017, 0.23, coral, Fx.stone);
    }
    k.box(0, -0.632, 1.931, 25, 1.513, 17.98, 0xe3bb91, Fx.tile);
    k.box(0, 3.03, -6.238, 24.692, 6.137, 0.596, 0xffe8c2, Fx.limewash);
    for (const d of [-1, 1]) {
      k.box(d * 12.039, 3.031, 0.904, 0.707, 6.125, 14.817, ivory, Fx.limewash);
      k.box(d * 12.039, 2.913, 7.961, 0.699, 5.856, 1.367, coral, Fx.limewash);
      k.box(d * 11.7, 0.433, 0.891, 0.243, 0.583, 13.91, wood, Fx.deck);
      k.box(d * 12.413, 3.04, 0.978, 0.079, 6.031, 15.397, coral, Fx.limewash);
      k.box(d * 11.72, 5.453, 0.922, 0.291, 0.268, 14.367, wood, Fx.deck);
      k.box(d * 10.475, 0.133, 0.771, 0.331, 0.027, 12.611, blue, Fx.tile);
      for (const edge of [-1, 1]) k.box(d * 10.484 + edge * 0.251, 0.143, 0.771, 0.067, 0.032, 12.659, ochre);
    }
    for (const z of [-4.513, 6.591]) k.box(0, 0.129, z, 20.989, 0.024, 0.344, blue, Fx.tile);
    for (let j = -5; j <= 5; j++) {
      k.box(j * 2.273, 5.964, 1.109, 0.219, 0.347, 14.181, wood, Fx.deck);
      k.box(j * 2.273, 5.773, 1.079, 0.184, 0.055, 14.024, ochre);
    }
    k.box(0, 0.433, -5.961, 23.62, 0.589, 0.243, wood, Fx.deck);
    k.box(0, 6.099, 7.8, 24.667, 0.321, 1.679, coral, Fx.limewash);
    for (let j = -2; j <= 2; j++) {
      k.local(j * 4.8, 0, 7.83, 0, () => arch(k, 2.117, 3.519, 1.303, 0.28, ivory, coral, Fx.limewash, 18));
      if (j !== 0) {
        const x = 4.8 * j;
        k.post(x, 4.183, 7.74, 0.024, 1.657, iron, Fx.paint, 6);
        k.oval(x, 4.051, 7.74, 0.583, 0.812, 0.591, 0xffcd87, Fx.lamp, 11, 8);
        k.post(x, 4.319, 7.74, 0.291, 0.211, copper, Fx.chrome, 11, 0.067);
        k.post(x, 3.555, 7.74, 0.065, 0.237, copper, Fx.chrome, 11, 0.276);
      }
    }
    k.box(0, 6, -5.047, 24.61, 0.246, 1.203, wood, Fx.deck);
    upper(k);
  });
  g.solid(0, -6.238, 24.873, 1.018, 6.371);
  g.solid(0, 0.899, 24.991, 15.311, 7.839, 6.028);
  for (const side of [-1, 1]) {
    g.solid(12.054 * side, 0.813, 1.168, 15.398, 6.165);
    g.solid(12.054 * side, 7.941, 0.961, 1.448, 6.27);
    for (const m of [2.4, 7.2, 12]) {
      g.solid(m * side, 7.845, 0.759, 1.689, 6.229);
      g.lamp(m * side, 6.962, 7.36, 0xffbf8e, 0.557);
    }
    g.planter(side * 10.554, 9.581, 3.917, 0.961, coral, true);
    g.seat(side * 5.754, 9.21);
    g.guest(side * 6.938, 10.492, -side * 0.942);
    for (let j = 0; j < 3; j++) {
      trees.vine(rosa.x + side * (10.92 - j * 3.595), rosa.y + 5.849, rosa.z + 8.761, 0, 8 + j, 1.216);
    }
    trees.tree(rosa.x + side * 13.912, rosa.z + 8.112, 9.557, side + 1);
  }
  const images = paintings(g);
  g.finish(718);
  return images;
}

const enamel = [0xf2444c, 0xf98130, 0xfebd32, 0x85cc57, 0x199f8a, 0x1a8fb9, 0x6346bb, 0xe0448a];
function bell(i: number) {
  const color = enamel[i],
    k = new Kit();
  k.post(0, -0.412, 0, 0.017, 0.419, wood, Fx.paint, 6);
  k.post(0, -0.481, 0, 0.109, 0.113, maize, Fx.chrome, 9, 0.035);
  k.sheet(
    22,
    9,
    (u, v) => {
      const r = 0.052 + 0.369 * Math.pow(sin(v * 1.682), 0.582) + 0.056 * v ** 10;
      return [r * sin(u * TAU), -0.481 - 0.546 * v, r * cos(u * TAU)];
    },
    (_, v) => (v > 0.78 && v < 0.902 ? ivory : tone(color, 0.917 + 0.186 * v)),
    Fx.artGlass,
  );
  k.post(0, -1.047, 0, 0.49, 0.05, maize, Fx.chrome, 22, 0.44);
  for (let n = 0; n < 10; n++) {
    const a = (TAU * n) / 10;
    k.oval(0.405 * sin(a), -0.852, 0.405 * cos(a), 0.092, 0.084, 0.092, n % 2 ? ivory : maize, Fx.lamp, 6, 4);
  }
  k.post(0, -1.557, 0, 0.014, 0.52, copper, Fx.chrome, 6);
  k.oval(0, -1.143, 0, 0.124, 0.204, 0.124, copper, Fx.chrome);
  k.box(0, -1.907, 0, 0.234, 0.726, 0.017, ivory, Fx.silk);
  for (const d of [-1, 1]) {
    k.box(d * 0.109, -1.9, 0, 0.02, 0.704, 0.023, color);
    k.oval(0, -1.791, d * 0.014, 0.156, 0.153, 0.019, color, Fx.paint, 11, 5);
    for (let j = 0; j < 3; j++) k.box(0.029 * j - 0.052, -2.013 + j * 0.03, d * 0.014, 0.015, 0.227, 0.012, blue);
  }
  return k;
}

function walk(s: Scenery, trees: TerracePlants) {
  const pendulums = chimes.map((_, i) => {
    const x = rosa.x,
      z = chimeZ(i),
      y = height(x, z),
      g = new Grounds(s, x, z, y);
    const cable = 4.907,
      beam = 5.573;
    g.draw((k) => {
      arch(k, 2.877, 2.178, 0.461, 0.349, ivory, coral, Fx.limewash, 17);
      k.box(0, beam, 0, 6.884, 0.198, 0.821, ivory, Fx.stone);
      k.box(0, beam + 0.139, 0, 6.971, 0.114, 0.913, 0xbf5137, Fx.pantile);
      k.box(0, cable + 0.081, 0, 0.094, 0.164, 0.081, iron);
      for (const d of [-1, 1]) {
        k.box(3.063 * d, 0.954, 0, 0.401, 1.922, 0.799, blue, Fx.azulejo);
        k.box(3.063 * d, 2.042, 0, 0.476, 0.093, 0.912, copper, Fx.chrome);
        k.post(3.063 * d, beam + 0.197, 0, 0.222, 0.287, ochre, Fx.stone, 9, 0.282);
        k.oval(3.063 * d, beam + 0.604, 0, 0.311, 0.441, 0.311, maize, Fx.lamp);
        if (i) {
          const h = height(x, z - 4.283) - y;
          for (let n = 0; n < 3; n++) {
            const off = (2.971 - n * 0.477) * d,
              level = beam + 0.103 + 0.05 * n;
            k.rod([off, level, 0], [off, level + h, -4.283], 0.093, wood, Fx.deck, 6);
          }
          k.rod([3.122 * d, 0.918, 0], [3.122 * d, h + 0.918, -4.283], 0.089, green, Fx.paint, 7);
          k.rod([3.122 * d, 0.305, 0], [3.122 * d, h + 0.305, -4.283], 0.32, ivory, Fx.stone, 8);
        }
      }
    });
    for (const d of [-1, 1]) {
      g.solid(d * 3.058, 0, 0.447, 0.863, 5.645);
      if (i) {
        trees.vine(x + 2.866 * d, y + beam - 0.129, z - 1.621, d > 0 ? -PI / 2 : PI / 2, i * 3 + d, 1.426);
        g.solid(d * 3.104, -2.123, 0.61, 3.671, 0.927, -0.336);
      }
      if (i === 0 || i === 7)
        trees.vine(x + 2.436 * d, y + beam + 0.287, z + (i === 0 ? -0.412 : 0.412), i === 0 ? PI : 0, 8 + d, 0.864);
    }
    g.lamp(0, 0, 6.663, enamel[i], 0.534);
    const mesh = bell(i).mesh(s.view.material);
    mesh.position.set(x, y + cable, z);
    mesh.visible = false;
    s.view.scene.add(mesh);
    return mesh;
  });
  s.flush(509);
  return (sim: Simulation, t: number) => {
    const eye = s.view.camera.position;
    const close = hypot(eye.x - rosa.x, eye.z - 714, eye.y - 76) < 142;
    for (const [i, b] of pendulums.entries()) {
      b.visible = close;
      if (!close) continue;
      const dt = sim.seconds - sim.strikes[i],
        kick = Math.exp(-1.682 * Math.max(dt, 0));
      const a = 1.789 * t + i * 0.823;
      b.rotation.set(
        0.057 * cos(a) + 0.641 * kick * sin(dt * 10.24),
        0.263 * sin(a * 0.594) + 0.139,
        0.118 * sin(a) + 0.398 * kick * cos(11.7 * dt),
      );
    }
  };
}

function roses(s: Scenery) {
  const beds = [pink, 0xf6a422, 0xf1233b, 0xffc7bf].map(() => [] as T.Matrix4[]);
  const r = dice(891793);
  const sprig = (x: number, y: number, z: number, id: number) => {
    const a = r() * TAU,
      w = 0.926 + r() * 0.173;
    const m = new T.Matrix4().makeRotationY(a).scale(new T.Vector3(w, 0.781 + r() * 0.971, w));
    beds[id].push(m.setPosition(x, y, z));
  };
  for (const d of [-1, 1]) {
    for (let i = 0; i < 37; i++) {
      const z = 695.8 + i * 0.942,
        x = rosa.x + d * (3.931 + r() * 0.121);
      sprig(x, height(x, z), z, Math.floor(i / 6) % 4);
    }
    for (let i = 0; i < 23; i++) {
      const z = 733.8 + i * 1.019,
        x = rosa.x + d * (10.7 + 1.386 * cos(i * 0.584));
      sprig(x, height(x, z), z, Math.floor(i / 6) % 4);
    }
  }
  for (const [id, c] of [pink, 0xf6a422, 0xf1233b, 0xffc7bf].entries()) {
    const p = new Kit();
    p.oval(0, 0.31, 0, 1.141, 0.891, 1.126, green, Fx.leaf, 7, 4);
    const k = new Kit();
    for (let i = 0; i < 15; i++) {
      const a = (TAU * i) / 5 + i * 0.318;
      const h = 0.958 - i * 0.044 + r() * 0.267,
        w = 0.033 * i;
      const x = w * sin(a),
        z = w * cos(a);
      k.rod([0, 0.048, 0], [x, h, z], 0.02, 0x306233, Fx.paint, 4, 0.011, false);
      for (let j = 0; j < 3; j++) {
        const b = a + j * 2.379;
        k.oval(
          x * 0.86 + 0.112 * sin(b),
          h - 0.152 - 0.101 * j,
          z * 0.86 + 0.112 * cos(b),
          0.19,
          0.073,
          0.361,
          tone(green, 0.815 + r() * 0.47),
          Fx.leaf,
          5,
          3,
          -0.427,
          b,
        );
      }
      if (i < 11) {
        const shade = tone(c, 0.84 + r() * 0.323);
        k.oval(x, h, z, 0.241, 0.215, 0.226, shade, Fx.paint, 6, 4);
        for (let j = 0; j < 4; j++) {
          const b = (j * PI) / 2 + a;
          k.oval(
            x + 0.103 * sin(b),
            h + 0.04,
            z + 0.103 * cos(b),
            0.219,
            0.181,
            0.083,
            tone(shade, 1.12),
            Fx.paint,
            5,
            3,
            0.611,
            b,
          );
        }
        k.oval(x, h + 0.118, z, 0.093, 0.074, 0.097, tone(shade, 0.84), Fx.paint, 5, 3);
        if (i % 2 === 0) p.oval(x, h * 0.84, z, 0.386, 0.356, 0.326, c, Fx.paint, 5, 3);
      }
    }
    s.instances(k, beds[id], 193, p.build(), 37);
  }
}

function sculpture(k: Kit) {
  k.post(0, 0.006, 0, 3.673, 0.264, ivory, Fx.marble, 40, 3.44);
  k.post(0, 0.27, 0, 3.241, 0.324, blue, Fx.azulejo, 40);
  k.post(0, 0.57, 0, 3.317, 0.163, ivory, Fx.marble, 40);
  k.post(0, 0.72, 0, 3.087, 0.026, 0x1ab2ab, Fx.pool, 40);
  k.post(0, 0.728, 0, 1.223, 0.317, ivory, Fx.marble, 24, 0.84);
  k.post(0, 1.045, 0, 0.819, 0.251, green, Fx.azulejo, 24, 0.436);
  k.rod([0, 1.226, 0], [0.251, 2.173, 0.141], 0.373, 0x84672b, Fx.bronze, 13, 0.137);
  k.rod([0.251, 2.148, 0.141], [0, 3.714, 0], 0.156, 0x84672b, Fx.bronze, 13, 0.094);
  for (let i = 0; i < 5; i++) {
    k.local(0, 0, 0, i * 2.397, () => {
      k.sheet(
        8,
        8,
        (u, v) => {
          const w = sin(PI * v);
          return [
            (u - 0.5) * w * 1.078,
            1.606 + 0.293 * i + v * 1.174 + w * (1 - abs(2 * u - 1)) * 0.132,
            0.126 + v * (1.812 - i * 0.182),
          ];
        },
        (u) => tone(0x139585, 0.819 + 0.221 * u),
        Fx.bronze,
      );
    });
  }
  for (let n = 0; n < 4; n++) {
    const count = 9 - 2 * n;
    for (let i = 0; i < count; i++) {
      k.local(0, 3.356 + 0.117 * n, 0, (i * TAU) / count + n * 1.618, () => {
        const a = 1.646 - n * 0.337;
        const hue = n === 0 ? 0xfa6850 : n === 1 ? 0xf1404b : n === 2 ? 0xec3066 : 0xfa6277;
        k.sheet(
          13,
          11,
          (u, v) => {
            const b = (((u - 0.5) * TAU) / count) * 1.516 + v * 0.734;
            const rim = Math.pow(sin(PI * u), 0.437);
            const radius = 0.139 + v * (a * (1.041 + 0.316 * sin(v * PI)) + 0.226 * rim) + 0.192 * v ** 5;
            return [
              radius * sin(b),
              v * (1.292 + 0.385 * n + 0.39 * rim) + 0.314 * sin(PI * v) * (n - 1) - 0.216 * v ** 5,
              radius * cos(b),
            ];
          },
          (u, v) => (v > 0.914 ? maize : tone(hue, 0.721 + 0.527 * v + 0.114 * u)),
          Fx.lacquer,
        );
      });
    }
  }
  k.oval(0, 5.344, 0, 0.714, 1.031, 0.686, maize, Fx.lamp, 16, 11);
  for (let i = 0; i < 12; i++) {
    k.local(0, 0, 0, (TAU * i) / 12, () => {
      k.oval(0, 0.823, 2.734, 0.324, 0.252, 0.495, copper, Fx.chrome);
      k.sheet(
        6,
        16,
        (u, v) => {
          const a = TAU * u,
            r = 0.037 + 0.037 * v;
          return [r * sin(a), 0.934 + 3.871 * v * (1 - v) - 0.206 * v, 2.708 - 1.327 * v + cos(a) * r];
        },
        () => 0x97e7ec,
        Fx.cascade,
        1,
      );
      k.oval(0, 0.75, 1.373, 0.367, 0.134, 0.42, ivory, Fx.whitewater, 7, 4);
    });
  }
}
function garden(s: Scenery, trees: TerracePlants) {
  const x = rosa.x,
    z = 751;
  const g = new Grounds(s, x, z, height(x, z));
  g.draw((k) => {
    k.box(0, -0.241, -5.766, 18.672, 0.583, 24.179, 0xe2c297, Fx.tile);
    k.post(0, 0.058, 0, 5.234, 0.021, coral, Fx.stone, 40);
    k.post(0, 0.078, 0, 5.134, 0.014, ivory, Fx.stone, 40);
    k.post(0, 0.096, 0, 4.737, 0.014, blue, Fx.azulejo, 40);
    k.post(0, 0.107, 0, 4.023, 0.012, ivory, Fx.tile, 40);
    sculpture(k);
  });
  g.solid(0, 0, 6.224, 5.749, 0.749);
  g.solid(0, 0, 4.476, 6.715, 0.783);
  g.solid(0, 0, 2.372, 2.291, 5.673);
  for (const d of [-1, 1]) {
    for (let j = 0; j < 4; j++) {
      const v = -15.972 + j * 6.418;
      g.seat(7.912 * d, v, (-d * PI) / 2);
      trees.pine(x + 13.642 * d, z + v, 7.78 + sin(j + d) * 1.761, 6 + d + j);
      if (j % 2 === 1) g.post(d * 8.441, v - 3.28, green, 0xffd988, 3.527);
      g.planter(d * 8.318, v - 1.917, 1.242, 1.158, ochre, true);
    }
    g.lamp(d * 2.151, -0.121, 7.97, d === 1 ? 0xffbb70 : 0xfb6b69);
    g.lamp(d * 4.78, -12.178, 9.831, 0xffce8b, 0.355);
    g.guest(d * 5.977, -1.481, -d * 1.337);
    g.guest(d * 6.486, -8.927, d * 1.968);
    for (let j = 0; j < 3; j++) {
      villa(s, trees, {
        x: x + (d < 0 ? 10.208 : 11.977) * d,
        z: 701.814 + j * 11.152,
        w: 8.491,
        d: 8.733,
        angle: (-d * PI) / 2,
        seed: 972 + j + d * 3,
        floors: j === 1 ? 3 : 2,
        white: j === 1,
      });
    }
  }
  g.finish(498);
  roses(s);
}
export function atelier(s: Scenery) {
  const trees = new TerracePlants(s);
  const images = loggia(s, trees);
  const swing = walk(s, trees);
  garden(s, trees);
  trees.finish();
  return {
    tick(sim: Simulation, time: number) {
      images.tick(sim);
      swing(sim, time);
    },
    dispose: images.dispose,
  };
}
