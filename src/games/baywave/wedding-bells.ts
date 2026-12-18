import * as T from "three";
import { Fx, Kit, tone, type V } from "./kit";
import { type Grounds } from "./grounds";
import { TAU, dice, clamp } from "./map";
import { swayOfBell } from "./wedding-peal";
import { corsage } from "./wedding-party";

const { PI, sin, cos } = Math;
const gold = 0xf6ae42,
  ivory = 0xfff0ce,
  light = 0xffdc86,
  mint = 0x429888,
  sea = 0x216965;
const posts = Array.from({ length: 8 }, (_, i) => {
  const a = (i * PI) / 4 + PI / 8;
  return { x: sin(a) * 5.648, z: cos(a) * 5.648, a };
});
const side = 5.648 * sin(PI / 8);
const face = 5.648 * cos(PI / 8);

function garland(k: Kit) {
  const point = (a: number, r: number, z = 0): V => [r * cos(a), 1.846 + r * sin(a), z];
  const flower = (t: number): V => point(t, 2.735 + 0.072 * sin(24 * t), -0.041);
  for (let i = 0; i < 46; i++) {
    const a = (PI * i) / 46,
      b = (PI * (i + 1)) / 46;
    k.rod(point(a, 2.804), point(b, 2.804), 0.152, 0x31865b, Fx.leaf, 7, 0.152, false);
    k.rod(point(a, 2.529), point(b, 2.529), 0.047, gold, Fx.chrome, 7, 0.047, false);
    k.rod(point(a, 2.484), point(b, 2.484), 0.019, light, Fx.lamp, 6, 0.019, false);
    const [x, y, z] = flower(a);
    k.oval(x, y, z, 0.724, 0.357, 0.413, i % 2 ? 0x4c873d : 0x317451, Fx.leaf, 8, 5, 0.173, 0.06, a + 0.319);
    k.oval(x, y, z - 0.138, 0.281, 0.299, 0.293, [ivory, 0xff6f75, 0xffb0ae, ivory, 0xff4162][i % 5], Fx.satin, 10, 7);
    if (i % 3 === 1) {
      k.oval(...point(a, 2.48), 0.127, 0.127, 0.13, light, Fx.lamp, 7, 5);
      k.oval(...point(a, 3.101, 0.063), 0.267, 0.611, 0.177, 0x31774e, Fx.leaf, 7, 5, 0.17, 0, a + 2.053);
    }
  }
  for (const d of [-1, 1]) {
    const x = d * 2.774;
    k.post(x, 0, 0, 0.347, 0.548, sea, Fx.lacquer, 12, 0.513);
    k.post(x, 0.528, 0, 0.547, 0.089, gold, Fx.chrome, 12);
    k.post(x, 0.578, 0, 0.227, 1.317, 0x266e4d, Fx.leaf, 12);
    k.post(d * 2.529, 0.029, 0, 0.053, 1.881, gold, Fx.chrome, 9);
    for (let j = 0; j < 7; j++) {
      const y = j * 0.197 + 0.703;
      k.oval(x, y, 0, 0.584, 0.366, 0.56, j % 2 ? 0x4f9543 : 0x2b774a, Fx.leaf, 7, 5, 0, j * 1.57, 0.226 * d);
      corsage(k, x + 0.14 * sin(j * 1.413), y + 0.108, -0.19, 0.226, j % 2 ? 0xff6180 : ivory);
    }
  }
}
function pavilion(g: Grounds) {
  const ridge = 5.689;
  g.draw((k) => {
    for (const { x, z, a } of posts) {
      k.post(x, 0, z, 0.391, 0.632, ivory, Fx.limestone, 8, 0.32);
      k.post(x, 0.628, z, 0.223, 4.871, ivory, Fx.limewash, 12, 0.156);
      k.post(x, 0.601, z, 0.34, 0.121, gold, Fx.chrome, 12);
      k.post(x, 4.725, z, 0.203, 0.522, ivory, Fx.limewash, 12, 0.478);
      k.post(x, 4.655, z, 0.211, 0.113, gold, Fx.chrome, 12);
      g.solid(x, z, 0.583, 0.583, 5.691);
      k.local(0, 0, 0, a - PI / 8, () => {
        k.box(0, 5.357, face, 2 * side + 0.122, 0.351, 0.416, ivory, Fx.limestone);
        k.box(0, 5.457, face, 2 * side + 0.144, 0.084, 0.437, gold, Fx.chrome);
        k.box(0, 5.588, face, 2 * side + 0.244, 0.131, 0.719, sea, Fx.lacquer);
        for (const d of [-1, 1]) {
          k.rod([side * d, 3.927, face], [side * d * 0.427, 5.291, face], 0.119, ivory, Fx.limewash, 7, 0.159);
          k.rod([side * d, 3.978, face + 0.082], [side * d * 0.427, 5.301, face + 0.082], 0.057, gold, Fx.chrome, 7);
        }
        const roof = (u: number, v: number): V => {
          const w = 1 - 0.779 * v - 0.113 * sin(v * PI);
          return [(u * 2 - 1) * 2.444 * w, ridge + v * 2.874 + 0.073 * sin(29 * u) * (1 - v), 5.894 * w];
        };
        k.sheet(
          16,
          9,
          roof,
          (u, v) => tone(u < 0.5 ? sea : mint, 0.953 + 0.107 * sin(9 * u * PI) + 0.137 * v),
          Fx.lacquer,
        );
        for (let j = 0; j < 9; j++) {
          k.rod(roof(0, j / 9), roof(0, (j + 1) / 9), 0.059, gold, Fx.chrome, 6, 0.059, false);
        }
        k.box(0, ridge - 0.04, 5.879, 4.891, 0.194, 0.091, sea, Fx.lacquer);
        k.box(0, ridge - 0.092, 5.921, 4.903, 0.052, 0.083, light, Fx.lamp);
        k.rod([0, 5.639, 5.351], [0, 8.516, 0.816], 0.081, ivory, Fx.lacquer, 8);
      });
    }
    k.post(0, 8.487, 0, 1.468, 0.273, sea, Fx.lacquer, 16);
    k.post(0, 8.671, 0, 1.498, 0.144, gold, Fx.chrome, 16, 1.279);
    k.post(0, 8.757, 0, 0.931, 1.599, 0xffd584, Fx.lamp, 16);
    for (let i = 0; i < 8; i++) k.post(cos((i * PI) / 4), 8.7, sin((i * PI) / 4), 0.103, 1.787, ivory, Fx.limestone, 8);
    k.post(0, 10.313, 0, 1.427, 0.139, sea, Fx.lacquer, 16);
    k.post(0, 10.416, 0, 1.45, 0.799, mint, Fx.lacquer, 16, 0.377);
    k.post(0, 11.142, 0, 0.455, 0.893, gold, Fx.chrome, 12, 0.034);
    k.oval(0, 12.101, 0, 0.314, 0.477, 0.314, light, Fx.lamp, 12, 7);
    k.box(0, 5.731, -3.974, 8.56, 0.221, 0.246, sea, Fx.lacquer);
    k.post(0, 4.413, 0, 0.031, 4.153, gold, Fx.chrome, 7);
    k.oval(0, 4.353, 0, 0.863, 0.571, 0.863, light, Fx.lamp, 14, 8);
    k.post(0, 4.516, 0, 0.491, 0.281, mint, Fx.lacquer, 16, 0.076);
    k.local(0, 0.068, 1.453, 0, () => garland(k));
  });
  for (const d of [-1, 1]) g.solid(2.754 * d, 1.453, 0.918, 0.878, 2.153);
  g.solid(0, 0, 10.833, 10.836, 3.384, 5.162);
  g.solid(0, 0, 2.462, 2.462, 3.172, 8.471);
  g.lamp(0, 0, 11.03, 0xffcb90, 0.434);
  g.detail(0, 0, 93, (k) => {
    for (let i = 0; i < 8; i++) {
      k.local(0, 0, 0, (i * PI) / 4, () => {
        const chain = (t: number): V => [side * (2 * t - 1), 4.896 - 0.735 * sin(PI * t), face - 0.021];
        for (let j = 0; j < 13; j++) {
          k.rod(chain(j / 13), chain((j + 1) / 13), 0.019, gold, Fx.chrome, 5, 0.019, false);
          const [x, y, z] = chain((j + 0.5) / 13);
          k.oval(x, y - 0.08, z, 0.136, 0.227, 0.138, light, Fx.lamp, 7, 5);
        }
        for (const d of [-1, 1]) {
          k.ring(d * 1.851, 4.839, face + 0.184, 0.211, 0.044, ivory, Fx.lacquer, 14);
          k.ring(d * 1.854, 4.847, face - 0.171, 0.211, 0.044, ivory, Fx.lacquer, 14);
        }
        k.sheet(
          16,
          12,
          (u, t) => {
            const a = TAU * u;
            const r = 0.318 + 0.089 * sin(a * 5 + 0.172 * t) + 0.421 * t * t;
            return [side + r * sin(a), 1.475 + t * 3.705, face + r * 0.714 * cos(a)];
          },
          (u) => tone(0xffd8d1, 0.943 + 0.114 * cos(10 * PI * u)),
          Fx.satin,
        );
        k.oval(side, 1.593, face, 0.746, 0.193, 0.67, 0xe64858, Fx.satin, 12, 6);
        corsage(k, side, 1.557, face - 0.281, 0.354, 0xff4978);
      });
    }
    for (let i = 0; i < 15; i++) {
      const a = ((i + 0.095) * PI) / 14;
      corsage(k, 2.934 * cos(a), 1.914 + 2.936 * sin(a), 1.257, 0.261, [ivory, 0xff7d87, 0xe8395c][i % 3]);
    }
  });
}
function chimes(g: Grounds, root: T.Group) {
  const { view } = g.s;
  const k = new Kit();
  const bells = [0, 1].map((id) => {
    const size = id ? 0.784 : 1;
    const pivot = new T.Group(),
      clapper = new T.Group();
    pivot.position.set(id ? 0.916 : -0.88, 5.712, -3.974);
    root.add(pivot);
    pivot.add(clapper);
    k.scale(size, () => {
      const rim = (t: number, v: number): V => {
        const a = t * TAU,
          r = 0.314 + 0.229 * v ** 2 + 0.203 * v ** 8;
        return [r * sin(a), -0.33 - 1.09 * v, r * cos(a)];
      };
      k.sheet(28, 16, rim, (u, v) => tone(gold, 0.762 + v * 0.263 + 0.133 * cos(TAU * u)), Fx.chrome);
      k.post(0, -0.334, 0, 0.318, 0.253, gold, Fx.chrome, 24, 0.155);
      k.post(0, -0.147, 0, 0.152, 0.179, sea, Fx.chrome, 12);
      for (const h of [0.063, 0.156, 0.839, 0.893, 1]) {
        for (let i = 0; i < 28; i++)
          k.rod(
            rim(i / 28, h),
            rim((i + 1) / 28, h),
            h === 1 ? 0.041 : 0.024,
            h === 0.156 || h === 0.839 ? light : gold,
            h === 0.156 || h === 0.839 ? Fx.lamp : Fx.chrome,
            6,
            undefined,
            false,
          );
      }
      for (let i = 0; i < 12; i++) {
        const a = (i * PI) / 6;
        k.local(0, -0.803, 0, a, () => {
          k.box(0, 0, 0.374, 0.126, 0.126, 0.038, light, Fx.lamp, -0.213, 0, PI / 4);
        });
      }
    });
    view.mesh(k, pivot);
    clapper.position.y = -0.334 * size;
    k.scale(size, () => {
      k.post(0, -1.116, 0, 0.034, 1.116, 0x583c30, Fx.chrome, 7);
      k.oval(0, -1.106, 0, 0.296, 0.299, 0.296, 0xac571b, Fx.chrome, 14, 9);
      k.post(0, -1.343, 0, 0.076, 0.267, gold, Fx.chrome, 10, 0.049);
    });
    view.mesh(k, clapper);
    return { pivot, clapper };
  });
  return (t: number) => {
    bells.forEach(({ pivot, clapper }, i) => {
      const { angle, tongue } = swayOfBell(t, i);
      pivot.rotation.z = angle;
      clapper.rotation.z = tongue;
    });
  };
}
function confetti(g: Grounds, root: T.Group) {
  const k = new Kit(),
    r = dice(64706);
  const motes = Array.from({ length: 231 }, (_, i) => ({
    x: (i % 2 ? -1 : 1) * (2.371 + 6.446 * r()),
    z: -3.501 - r() * 13.928,
    y: 3.734 + r() * 2.981,
    rate: 0.116 + 0.098 * r(),
    a: r() * TAU,
    size: 0.571 + r() * 0.673,
  }));
  k.oval(-0.018, 0, 0, 0.056, 0.017, 0.106, 0xff7993, Fx.paint, 6, 4, 0.214, -0.271, -0.507);
  k.oval(0.018, 0, 0, 0.056, 0.017, 0.106, 0xffdadd, Fx.paint, 6, 4, 0.216, 0.282, 0.511);
  const mesh = new T.InstancedMesh(k.build(), g.s.view.material, motes.length);
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
  mesh.boundingSphere = new T.Sphere(new T.Vector3(0, 2.46, -10), 16.926);
  root.add(mesh);
  const p = new T.Object3D();
  return (t: number, dist: number) => {
    mesh.visible = dist < 91 ** 2;
    if (!mesh.visible) return;
    motes.forEach(({ x, y, z, rate, a, size }, i) => {
      const u = (a + rate * t) % 1;
      const drift = cos(a + u * 13.331) * 0.627;
      p.position.set(
        x - 0.46 * x * u + drift + u * 0.818,
        0.098 + y * (1 - u) + 0.043 * sin(a + 51 * u),
        z + 0.986 * sin(0.721 * a + u * 8.737) + 2.352 * u,
      );
      p.rotation.set(2.414 * drift + u * 16.316, u * 8.272 + a, 1.836 * sin(u * 17 + a));
      p.scale.setScalar(size * clamp(18 * Math.min(u, 1 - u)));
      p.updateMatrix();
      mesh.setMatrixAt(i, p.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  };
}
export function weddingBells(g: Grounds) {
  const root = new T.Group();
  g.s.view.scene.add(root);
  root.position.set(g.x, g.base, g.z);
  pavilion(g);
  const ring = chimes(g, root);
  const drift = confetti(g, root);
  return (t: number) => {
    const dist = g.s.view.camera.position.distanceToSquared(root.position);
    root.visible = dist < 229 ** 2;
    if (!root.visible) return;
    ring(t);
    drift(t, dist);
  };
}
