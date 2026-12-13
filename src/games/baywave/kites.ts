import * as T from "three";
import { Fx, type Kit, tone, type V } from "./kit";
import { TAU, dice } from "./map";
import { Grounds } from "./grounds";
import { floats, launchField } from "./aerostat";
import { cream, iron, type Scenery } from "./scenery";
import { badge } from "./signs";

const blue = 0x205077,
  post = 0x31525c,
  red = 0xff513d,
  gold = 0xffbd37;
const colors = [red, gold, 0x48ccc4, 0x4168c4, 0xff85a2];
const radial = (angle: number, r: number, y: number): V => [r * Math.sin(angle), y, r * Math.cos(angle)];
function circle(k: Kit, r: number, y: number, c: number, fx: Fx, segments = 48) {
  for (let i = 0; i < segments; i++) {
    k.tri([0, y, 0], radial((TAU * i) / segments, r, y), radial((TAU * (i + 1)) / segments, r, y), c, fx);
  }
}
function ovalPath(k: Kit, r: number, w: number, h: number, y: number, c: number, fx: Fx) {
  const p = (a: number, d: number): V => [Math.sin(a) * (r + d), y, Math.cos(a) * (h + d)];
  for (let i = 0; i < 128; i++) {
    const u = (i * TAU) / 128,
      v = ((i + 1) * TAU) / 128;
    k.quad(p(u, 0), p(v, 0), p(v, -w), p(u, -w), c, fx);
  }
}
function rotunda(k: Kit) {
  const turf = 0x94b943;
  k.flat(0, 0.014, 0, 192, 227, turf, Fx.grass);
  k.flat(0, 0.015, 0, 166, 214, 0x83b346, Fx.grass);
  for (let i = 0; i < 4; i++) {
    const t = (i * Math.PI) / 2;
    k.local(0, 0, 0, t, () => {
      const length = i % 2 === 0 ? 114 : 96;
      k.flat(0, 0.018, length / 2, 13.29, length, 0xc79961, Fx.stone);
      k.flat(0, 0.021, length / 2, 11.868, length, 0xf3d299, Fx.sand);
      k.flat(0, 0.024, length / 2, 8.17, length, 0xf2d1a2, Fx.tile);
    });
  }
  for (const p of floats) {
    k.local(0, 0, 0, Math.atan2(p.x, p.z), () => {
      const d = Math.hypot(p.x, p.z);
      k.flat(0, 0.022, d * 0.5, 5.165, d, 0xe6cc97, Fx.sand);
    });
    k.local(p.x, 0, p.z, 0, () => {
      circle(k, 16.873, 0.026, 0xd29c59, Fx.grass);
      circle(k, 16.28, 0.031, 0xb7c65e, Fx.grass);
      circle(k, 9.219, 0.037, 0xd7c287, Fx.sand);
    });
  }
  ovalPath(k, 79.13, 8.781, 95.62, 0.03, 0xaf7658, Fx.stone);
  ovalPath(k, 78.87, 8.279, 95.33, 0.033, 0xd78560, Fx.paint);
  ovalPath(k, 76.673, 0.136, 93.121, 0.037, cream, Fx.paint);
  ovalPath(k, 72.446, 0.13, 88.893, 0.037, cream, Fx.paint);
  for (let j = 0; j < 64; j++) {
    const t = (j * TAU) / 64;
    k.local(74.56 * Math.sin(t), 0, 90.928 * Math.cos(t), t, () => k.flat(0, 0.039, 0, 2.483, 0.143, cream));
  }
  circle(k, 23.21, 0.036, 0xca9460, Fx.stone);
  circle(k, 22.64, 0.04, cream, Fx.stone);
  circle(k, 22.28, 0.047, 0xdfc69c, Fx.tile);
  circle(k, 17.17, 0.052, blue, Fx.paint);
  circle(k, 16.89, 0.055, 0xeead4f, Fx.stone);
  circle(k, 16.52, 0.058, 0xbe7951, Fx.deck);
  circle(k, 9.86, 0.064, 0xe3a265, Fx.deck);
  circle(k, 5.711, 0.068, iron, Fx.paint);
  circle(k, 5.61, 0.071, cream, Fx.paint);
  circle(k, 5.412, 0.073, 0x784a32, Fx.deck);
  for (let i = 0; i < 24; i++) {
    const phi = (i * TAU) / 24;
    k.local(0, 0, 0, phi, () => {
      k.tri([-0.577, 0.063, 16.399], [0.577, 0.063, 16.399], [0, 0.063, 14.095], cream);
      k.flat(0, 0.069, 8.433, 0.211, 2.04, 0xf5cb8b);
    });
  }
}
export function festoon(k: Kit, a: V, b: V, drop: number, n: number, style = 0) {
  const p = (t: number, h = 0): V => [
    a[0] + (b[0] - a[0]) * t,
    a[1] + (b[1] - a[1]) * t - 4 * t * (1 - t) * drop - h,
    a[2] + (b[2] - a[2]) * t,
  ];
  for (let i = 0; i < n; i++) {
    k.rod(p(i / n), p((i + 1) / n), 0.014, iron, Fx.paint, 4, 0.014, false);
    if (i % 3 === 0) {
      const [x, y, z] = p((i + 0.5) / n, 0.139);
      k.post(x, y + 0.033, z, 0.067, 0.127, iron, Fx.paint, 6);
      k.oval(x, y - 0.022, z, 0.203, 0.296, 0.212, 0xffca76, Fx.lamp, 7, 4);
      continue;
    }
    const u = p((i + 0.069) / n),
      v = p((i + 0.932) / n),
      w = p((i + 0.486) / n, 0.771);
    const c = colors[(i + style) % colors.length];
    k.tri(u, v, w, c, Fx.flag);
    k.tri(v, u, w, c, Fx.flag);
  }
}
function fence(g: Grounds, x: number, z: number, r: number, tall: boolean) {
  const n = 24;
  g.draw((k) =>
    k.local(x, 0, z, 0, () => {
      const h = tall ? 4.928 : 1.163;
      for (let i = 0; i < n; i++) {
        const angle = (i * TAU) / n;
        if (i % 6 === 0) continue;
        const u = radial(angle, r, 0);
        const color = i % 2 === 0 ? blue : iron;
        k.post(u[0], 0.024, u[2], 0.117, 1.113, color, Fx.paint, 7);
        k.post(u[0], 0.867, u[2], 0.12, 0.139, gold, Fx.chrome, 7);
        const pole = tall && i % 6 === 3;
        if (pole) {
          k.post(u[0], 1.168, u[2], 0.067, h - 1.096, blue, Fx.paint, 8, 0.048);
          k.oval(u[0], h + 0.077, u[2], 0.354, 0.476, 0.354, 0xffdc90, Fx.lamp, 8, 6);
          festoon(k, radial(angle, r, h), radial(angle + Math.PI / 2, r, h), 0.946, 25, i);
          g.lamp(x + u[0], z + u[2], 15.566, 0xffcd87, 0.866);
        }
        if (i % 6 === 1 || i % 6 === 5) {
          k.oval(u[0], 1.195, u[2], 0.297, 0.272, 0.281, cream, Fx.lamp, 7, 5);
        }
        g.solid(x + u[0], z + u[2], 0.239, 0.239, pole ? h : 1.213);
        if (i % 6 === 5) continue;
        for (const level of [0.599, 0.987]) {
          const v = radial(angle + TAU / n, r, level);
          const a = radial(angle, r, level);
          const mid: V = [(a[0] + v[0]) * 0.5, level - 0.126, (a[2] + v[2]) * 0.5];
          k.rod(a, mid, 0.026, cream, Fx.paint, 5);
          k.rod(mid, v, 0.026, cream, Fx.paint, 5);
        }
        for (let j = 1; j < 6; j++) {
          const q = radial(angle + (TAU * j) / (6 * n), r, 0);
          g.solid(x + q[0], z + q[2], 0.677, 0.677, 1.017);
        }
      }
    }),
  );
}
function canopy(k: Kit, r: number, c: number) {
  const peak = 3.377 + r * 0.696;
  const layers = [
    [0.024, peak],
    [r * 0.163, peak - 0.533],
    [r * 0.541, 3.464],
    [r * 0.927, 2.792],
    [r, 2.761],
  ];
  for (let i = 0; i < 16; i++) {
    const a = (i * TAU) / 16,
      b = ((i + 1) * TAU) / 16,
      color = i % 2 ? cream : c;
    for (let j = 0; j < layers.length - 1; j++) {
      const [x, y] = layers[j],
        [v, h] = layers[j + 1];
      const A = radial(a, x, y),
        B = radial(b, x, y),
        C = radial(b, v, h),
        D = radial(a, v, h);
      k.quad(D, C, B, A, color);
      k.quad(A, B, C, D, tone(color, 0.811));
    }
    k.quad(radial(a, r, 2.47), radial(b, r, 2.47), radial(b, r, 2.761), radial(a, r, 2.761), color);
    k.tri(radial(a, r, 2.49), radial(0.5 * (a + b), r, 2.163), radial(b, r, 2.49), color);
    if (i % 4 === 2) {
      const p = radial(a, r - 0.366, 0);
      k.post(p[0], 0, p[2], 0.078, 2.796, post, Fx.paint, 7);
      k.oval(p[0], 2.435, p[2], 0.283, 0.479, 0.287, 0xffe29d, Fx.lamp, 8, 4);
    }
  }
  k.post(0, peak, 0, 0.037, 1, post, Fx.paint, 6);
  k.tri([0, peak + 0.93, 0], [0, peak + 0.377, 0], [1.213, peak + 0.656, 0], red, Fx.flag);
  k.tri([0, peak + 0.377, 0], [0, peak + 0.93, 0], [1.213, peak + 0.656, 0], red, Fx.flag);
}
function stand(g: Grounds, x: number, z: number, id: number, side: number) {
  const angle = (side * -Math.PI) / 2;
  const c = [0xd63827, 0x258177, 0xf09534, 0x495f89, 0xda4e67][id % 5];
  const r = dice(id * 751 + 142);
  const food = id % 3 !== 0;
  const brand = food ? ([1, 14, 2, 6, 8] as const)[id % 5] : id === 0 ? "fly" : 0;
  g.draw((k) =>
    k.local(x, 0, z, angle, () => {
      circle(k, 4.284, 0.078, 0xd5ad7c, Fx.deck, 24);
      canopy(k, 4.314, c);
      k.box(0, 0.519, 1.752, 4.831, 0.966, 1.017, c, Fx.panel);
      k.box(0, 1.027, 1.752, 4.966, 0.093, 1.204, cream);
      k.box(0, 1.115, 1.752, 5.103, 0.067, 1.256, 0xa25831, Fx.deck);
      k.box(0, 2.781, 4.414, 3.428, 1.542, 0.212, iron);
      badge(k, 0, 2.784, 4.571, 3.356, 1.49, brand);
      k.box(0, 2.009, 4.461, 3.454, 0.073, 0.184, 0xffcf91, Fx.lamp);
      for (const d of [-1, 1]) {
        k.box(d * 2.246, 0.663, 0.284, 0.478, 1.178, 2.87, c);
        k.box(d * 2.246, 1.23, 0.284, 0.597, 0.117, 3.17, cream);
      }
      k.box(0, 0.851, -1.621, 4.05, 1.619, 0.88, iron);
      k.box(0, 1.633, -1.62, 4.178, 0.109, 0.939, cream);
    }),
  );
  g.solid(x, z, 4.177, 4.884, 1.83);
  g.solid(x, z, 8.101, 8.101, 3.11, 2.311);
  g.lamp(x - side * 2.464, z, 9.134, 0xffc979, 0.719);
  g.detail(
    x,
    z,
    86,
    (k) => {
      for (let i = 0; i < 7; i++) {
        const y = i * 0.093;
        k.box(-1.716, 1.147 + y, 1.853, 0.643, 0.08, 0.422, i % 2 === 0 ? cream : 0xe38543);
      }
      k.box(-0.928, 1.263, 1.711, 0.51, 0.226, 0.496, iron);
      k.box(-0.928, 1.541, 1.619, 0.636, 0.311, 0.118, blue);
      k.front(-0.928, 1.54, 1.689, 0.572, 0.249, 0x9ae8cf, Fx.lamp);
      for (let i = 0; i < 7; i++) {
        const x = 0.144 + i * 0.297;
        for (let j = 0; j < 3; j++) {
          const z = 1.461 + j * 0.293;
          if (food) {
            const y = 1.14 + r() * 0.146;
            k.post(x, 1.148, z, 0.111, y - 0.756, colors[i % 5], Fx.paint, 8, 0.076);
            k.post(x, y + 0.378, z, 0.081, 0.094, cream, Fx.paint, 9, 0.049);
            k.post(x, y + 0.436, z, 0.051, 0.067, c, Fx.paint, 8);
          } else k.box(x, 1.179 + j * 0.059, z, 0.274, 0.064 + i * 0.015, 0.244, colors[(i + 3) % 5], Fx.panel);
        }
      }
    },
    angle,
  );
  g.guest(x - side * 0.814, z + 1.066, (side * Math.PI) / 2);
  g.guest(x - side * 2.912, z - 0.711, angle);
  g.guest(x - side * 3.91, z - 0.026, angle + 0.526);
  if (id % 3 === 0) g.guest(x - side * 3.11, z + 0.781, angle - 0.274);
}
function rug(g: Grounds, x: number, z: number, angle: number, id: number) {
  const c = colors[id % 5];
  g.draw((k) =>
    k.local(x, 0, z, angle, () => {
      k.flat(0, 0.061, 0, 4.013, 2.884, cream);
      for (let i = 0; i < 7; i++) {
        k.flat(0, 0.066, i * 0.421 - 1.273, 3.967, 0.147, c);
        k.flat(i * 0.577 - 1.719, 0.065, 0, 0.189, 2.772, tone(c, 0.887));
      }
      k.box(-0.993, 0.287, 0.287, 0.893, 0.461, 0.551, 0xae5a32, Fx.wicker);
      k.box(-0.993, 0.528, 0.287, 0.954, 0.061, 0.624, cream, Fx.wicker);
      k.ring(-0.986, 0.522, 0.284, 0.291, 0.023, 0x86432d, Fx.paint, 12);
      k.box(1.188, 0.243, -0.642, 0.643, 0.356, 0.412, blue);
      k.box(1.188, 0.439, -0.642, 0.697, 0.084, 0.469, cream);
    }),
  );
  g.detail(
    x,
    z,
    86,
    (k) => {
      for (let i = 0; i < 3; i++) {
        const q = (TAU * i) / 3;
        k.post(0.503 * Math.sin(q), 0.072, 0.487 * Math.cos(q), 0.238, 0.036, cream, Fx.chrome, 12);
        k.oval(0.503 * Math.sin(q), 0.141, 0.487 * Math.cos(q), 0.294, 0.113, 0.251, 0xeb8e38);
        k.post(0.841 * Math.sin(q), 0.071, 0.736 * Math.cos(q), 0.072, 0.269, colors[i], Fx.paint, 8, 0.108);
      }
    },
    angle,
  );
}
function breezes(g: Grounds) {
  const r = dice(194131);
  const items: { x: number; y: number; z: number; angle: number; speed: number; size: number }[] = [];
  g.draw((k) => {
    for (const d of [-1, 1]) {
      for (const side of [-1, 1]) {
        for (let i = 0; i < 34; i++) {
          const t = i / 33;
          const x = side * (8.9 + 5.452 * t + 2.14 * Math.sin(8.476 * t));
          const z = d * (27.682 + 53.725 * t);
          for (let j = 0; j < 2; j++) {
            const y = 0.818 + 0.697 * r(),
              h = z + r() * 0.751,
              u = x + side * (r() * 0.65 + j * 0.769);
            k.post(u, 0.009, h, 0.026, y, 0x9b6b31, Fx.paint, 5, 0.019);
            items.push({
              x: g.x + u,
              y,
              z: g.z + h,
              angle: -side * (d > 0 ? 0.377 : 2.572) + 0.373 * (r() - 0.5),
              speed: 1.457 + 2.311 * r(),
              size: 0.757 + r() * 0.465,
            });
          }
        }
      }
    }
  });
  const k = g.s.kit;
  g.s.flush(221);
  for (let j = 0; j < 5; j++) {
    const theta = (j * TAU) / 5;
    const p = (a: number, r: number, z: number): V => [Math.sin(a + theta) * r, Math.cos(a + theta) * r, z];
    const segment = (v: number, u: number): V =>
      p(
        v * 0.986 - u * 0.439,
        0.031 + (0.203 + 0.144 * v) * u,
        0.037 + 0.094 * Math.sin(v * Math.PI) * u + 0.039 * v * u,
      );
    k.sheet(4, 2, segment, (_, v) => tone(colors[j], 0.829 + 0.171 * v));
  }
  k.oval(0, 0, 0.098, 0.126, 0.126, 0.087, 0xffc010, Fx.chrome, 7, 5);
  const fans = new T.InstancedMesh(k.build(), g.s.view.material, items.length);
  fans.instanceMatrix.setUsage(T.DynamicDrawUsage);
  fans.frustumCulled = false;
  g.s.view.scene.add(fans);
  const m = new T.Matrix4(),
    rot = new T.Euler(),
    v = new T.Vector3();
  return (t: number, x: number, z: number) => {
    fans.visible = (x - g.x) ** 2 + (z - g.z) ** 2 < 183 ** 2;
    if (!fans.visible) return;
    items.forEach((q, i) => {
      m.makeRotationFromEuler(rot.set(-0.116, q.angle, t * q.speed + 0.461 * Math.sin(t * 1.413 + q.z * 0.313), "YXZ"));
      m.scale(v.setScalar(q.size));
      m.setPosition(q.x, q.y, q.z + 0.034 * Math.cos(q.angle));
      fans.setMatrixAt(i, m);
    });
    fans.instanceMatrix.needsUpdate = true;
  };
}
function perimeter(g: Grounds) {
  const r = dice(88227);
  for (const d of [-1, 1]) {
    for (let i = 0; i < 9; i++) {
      const x = d * (14.641 + i * 9.614);
      for (const side of [-1, 1]) {
        const z = side * (103.4 + r() * 6.318);
        g.tree(x, z, 7.855 + r() * 6.633, i % 4 === 1 ? 4 : i % 3);
        if (i % 2 === 0) g.tree(x + d * (r() - 0.5) * 8.511, z - side * 9.164, 8.24 + r() * 3.737, 2);
        if (i > 4 && i % 2 === 1) g.seat(x, z - side * 5.788, side < 0 ? 0 : Math.PI);
        if (i === 2 || i === 6) g.post(x, z + side * 4.744);
      }
    }
    for (let i = 0; i < 9; i++) {
      const z = 14.531 + i * 10.157;
      for (const side of [-1, 1]) {
        g.tree(d * (87.451 + r() * 6.675), z * side, 8.73 + r() * 5.153, i % 4 === 1 ? 4 : 1);
        if (i === 1 || i === 5) {
          g.post(d * 81.858, z * side);
          g.seat(d * 84.317, z * side, d < 0 ? Math.PI / 2 : -Math.PI / 2);
        }
      }
    }
    for (const side of [-1, 1]) {
      for (let i = 0; i < 3; i++) {
        const z = side * (40.184 + i * 12.263);
        g.tree(d * (37.361 + i * 2.377), z, 7.16 + r() * 3.718, i % 2 === 0 ? 4 : 2);
        if (i % 2 === 0) g.seat(d * (34.422 + i * 2.377), z + side * 0.376, (-d * Math.PI) / 2);
      }
      rug(g, d * 41.831, side * 34.156, 0.828 * side, side === 1 ? 5 : 3);
      rug(g, d * 52.663, side * 24.475, 0.394 * d, d === 1 ? 2 : 1);
      g.guest(d * 42.853, side * 36.214, -d * 0.546);
      g.guest(d * 41.987, side * 36.806, Math.PI);
      g.seat(d * 42.63, side * 12.487, side < 0 ? 0 : Math.PI);
      g.seat(d * 55.318, side * 13.339, side < 0 ? 0 : Math.PI);
      g.post(d * 49.19, side * 12.483);
      for (let i = 0; i < 5; i++)
        g.tree(d * (27.431 + 9.747 * i), side * (17.581 + r() * 2.61), 7.951 + 4.445 * r(), i === 1 ? 4 : 2);
      for (let i = 0; i < 3; i++) {
        const x = d * (10.047 + 17.362 * i);
        g.post(x, side * 95.772, blue);
      }
    }
    for (let i = 0; i < 3; i++) {
      stand(g, d * 21.146, 33.719 + i * 15.371, (i + 2 + (d === 1 ? 1 : 0)) % 5, d);
      stand(g, d * 21.089, -33.76 - i * 15.381, (i + 4 + (d === 1 ? 2 : 0)) % 5, d);
    }
    g.planter(10.634 * d, 102.677, 6.228, 2.086, 0xbd734d, true);
    g.board(85.171 * d, 10.233, "skyline", (d * Math.PI) / 2, 5.592, post);
    g.board(d * 8.919, 18.213, d === 1 ? "fly" : 0, 0, 5.316, iron, 2.109);
    g.board(d * 9.271, -18.295, d === 1 ? "skyline" : "fly", Math.PI, 5.316, iron, 2.109);
    g.guest(d * 6.881, 8.312, d * 0.871);
    g.guest(d * 6.297, 7.63, d * 2.652);
    g.guest(d * 5.336, 8.443, d * 4.186);
    g.post(d * 6.391, 26.34, post, 0xffdd94);
    g.post(d * 6.391, 78.181, post, 0xffdd94);
  }
  for (const side of [-1, 1]) {
    g.draw((k) =>
      k.local(0, 0, 106.061 * side, side === 1 ? 0 : Math.PI, () => {
        k.box(0, 5.639, 0, 14.843, 0.437, 0.713, post);
        k.box(0, 5.364, 0, 14.63, 0.066, 0.688, 0xffda88, Fx.lamp);
        k.box(0, 5.684, 0, 7.332, 2.789, 1.039, cream);
        badge(k, 0, 5.684, 0.541, 7.139, 2.613, "skyline");
        for (const d of [-1, 1]) {
          k.post(d * 6.728, 0, 0, 0.265, 6.643, post, Fx.paint, 9, 0.164);
          k.post(d * 6.728, 0, 0, 0.374, 0.621, iron, Fx.concrete, 9, 0.297);
          k.oval(d * 6.728, 6.702, 0, 0.482, 0.573, 0.483, gold, Fx.chrome, 9, 6);
          k.rod([d * 6.728, 3.451, 0], [d * 4.578, 5.591, 0], 0.086, post, Fx.paint, 6);
        }
      }),
    );
    for (const d of [-1, 1]) g.solid(d * 6.728, 106.061 * side, 0.612, 0.612, 6.784);
    g.solid(0, 106.061 * side, 14.668, 0.986, 2.82, 4.299);
    g.lamp(0, 106.061 * side, 14.686, 0xffe198, 0.621);
  }
}
export function skylinePark(s: Scenery) {
  const g = new Grounds(s, launchField.x, launchField.z);
  g.draw(rotunda);
  fence(g, 0, 0, 13.067, true);
  for (const p of floats) fence(g, p.x, p.z, 11.331, false);
  s.flush(738);
  perimeter(g);
  g.finish(447);
  return breezes(g);
}
