import { Fx, Kit, tone, type V } from "./kit";
import { TAU, height } from "./map";
import type { Scenery } from "./scenery";

const glazes = [
  [0xfff2d1, 0x1a55b1, 0x4198bc],
  [0x419896, 0xe7f0bb, 0x104b65],
  [0x244e89, 0xfff7df, 0xf5b448],
  [0xed9151, 0x9b321d, 0xffffce],
  [0xfff7da, 0xcd5738, 0x226d64],
  [0xf4cd80, 0x2f625d, 0xb55237],
  [0x97ccb2, 0x197975, 0xf9ebc9],
];
const curves = [
  [0.233, 0.228, 0.323, 0.418, 0.458, 0.45, 0.356, 0.209, 0.187, 0.227],
  [0.182, 0.164, 0.21, 0.282, 0.336, 0.353, 0.317, 0.235, 0.109, 0.156],
  [0.154, 0.154, 0.292, 0.329, 0.247, 0.133, 0.095, 0.084, 0.082, 0.104],
  [0.386, 0.342, 0.561, 0.72, 0.806, 0.884, 0.957, 1.012, 1.066, 1.102],
  [0.246, 0.209, 0.317, 0.402, 0.474, 0.443, 0.324, 0.335, 0.438, 0.419],
  [0.238, 0.228, 0.245, 0.271, 0.289, 0.303, 0.317, 0.328, 0.334, 0.351],
];
export function vessel(k: Kit, x: number, y: number, z: number, size: number, seed: number, show = false) {
  const curve = curves[seed % curves.length];
  const [c, d, e] = glazes[seed % glazes.length];
  const n = show ? 40 : 16;
  const m = show ? 36 : 18;
  const waves = 4 + (seed % 3);
  const shape = (u: number, v: number): V => {
    const h = v * 9,
      i = Math.min(8, Math.floor(h)),
      t = h - i;
    const radius = size * (curve[i] * (1 - t) + curve[i + 1] * t);
    return [x + radius * Math.sin(TAU * u), y + size * v, z + radius * Math.cos(TAU * u)];
  };
  const paint = (u: number, v: number) => {
    const h = v * 18;
    if (h < 1.49) return 0x925538;
    if (Math.abs(h - 2) < 0.48 || Math.abs(h - 15) < 0.49 || h > 17.69) return d;
    if (show && (Math.abs(h - 16) < 0.438 || Math.abs(h - 4) < 0.413)) return e;
    const a = waves * TAU * u,
      b = Math.sin(a) * (seed % 2 ? 1 : -1);
    if (Math.abs(h - 9 - b * 1.826) < 0.768) return d;
    if (Math.abs(h - 9 + b * 2.338) < 1.113 && Math.abs(b) > 0.367) return e;
    if (Math.abs(h - 9) < 3.67 && Math.cos(a * 2) > 0.579) return d;
    return c;
  };
  k.sheet(n, m, shape, paint, Fx.celadon, 1);
  k.sheet(
    n,
    3,
    (u, v) => {
      const h = 1 - 0.177 * v;
      const p = shape(1 - u, h),
        r = 0.916 - 0.019 * v;
      return [x + (p[0] - x) * r, p[1], z + (p[2] - z) * r];
    },
    (_, v) => tone(c, 1 - 0.64 * v),
    Fx.porcelain,
    1,
  );
  const radius = size * curve[9];
  k.post(x, y + size * 0.819, z, size * curve[7] * 0.88, 0.008, tone(d, 0.373), Fx.paint, n);
  k.sheet(
    n,
    1,
    (u, v) => {
      const r = radius * (1.001 - 0.086 * v);
      return [x + r * Math.sin(TAU * u), y + size, z + r * Math.cos(TAU * u)];
    },
    () => e,
    Fx.porcelain,
    1,
  );
}

export function displayWheel(s: Scenery, x: number, z: number, seed: number) {
  const k = new Kit(),
    y = height(x, z);
  const blue = 0x215a77,
    gold = 0xe5a64a;
  const b = s.kit;
  b.local(x, y, z, 0, () => {
    b.post(0, -0.131, 0, 0.911, 0.298, blue, Fx.panel, 16, 0.837);
    b.post(0, 0.166, 0, 0.814, 0.659, 0xad6040, Fx.woodgrain, 16, 0.618);
    b.post(0, 0.67, 0, 0.766, 0.111, blue, Fx.panel, 16);
    b.post(0, 0.814, 0, 0.482, 0.129, gold, Fx.chrome, 16);
    for (let j = 0; j < 10; j++) {
      const a = (TAU * j) / 10;
      b.rod(
        [0.809 * Math.cos(a), 0.131, 0.809 * Math.sin(a)],
        [0.704 * Math.cos(a), 0.722, 0.704 * Math.sin(a)],
        0.031,
        gold,
        Fx.chrome,
        5,
      );
    }
  });
  s.city.solid(x, z, 1.997, 1.997, 2.354, y - 0.17);
  k.post(0, 0, 0, 0.976, 0.156, blue, Fx.lacquer, 32);
  k.post(0, 0.153, 0, 0.951, 0.038, gold, Fx.chrome, 32);
  k.post(0, 0.189, 0, 0.889, 0.052, 0xb66f4c, Fx.woodgrain, 32);
  for (let j = 0; j < 12; j++) {
    const a = (TAU * j) / 12;
    k.box(0.973 * Math.sin(a), 0.081, 0.973 * Math.cos(a), 0.109, 0.073, 0.019, gold, Fx.lamp, 0, a);
  }
  vessel(k, 0, 0.241, 0, 1.349, seed, true);
  const vase = s.view.mesh(k);
  vase.position.set(x, y + 0.924, z);
  return (time: number) => {
    vase.visible = vase.position.distanceToSquared(s.view.camera.position) < 111 * 111;
    if (vase.visible) vase.rotation.y = time * (seed % 2 ? 0.623 : -0.512);
  };
}
