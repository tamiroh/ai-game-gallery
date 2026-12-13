import * as T from "three";
import { Fx, Kit, tone, pick, type V } from "./kit";
import type { Scenery } from "./scenery";
import { height, springs, dice, TAU, clamp, smooth } from "./map";
const base = height(springs.x, springs.z);
export function stoneLamp(k: Kit, x: number, z: number, y: number, h: number) {
  const gray = 0x69686d;
  k.local(x, y, z, 0, () => {
    k.post(0, -0.074, 0, 0.612, 0.336, gray, Fx.stone, 6, 0.491);
    k.post(0, 0.239, 0, 0.219, h - 0.891, gray, Fx.stone, 6, 0.163);
    k.post(0, h - 0.721, 0, 0.249, 0.121, gray, Fx.stone, 7, 0.489);
    k.post(0, h - 0.6, 0, 0.32, 0.542, 0xffaf56, Fx.lamp, 6);
    for (let i = 0; i < 6; i++)
      k.post(
        0.323 * Math.sin((i * Math.PI) / 3),
        h - 0.6,
        0.323 * Math.cos((i * Math.PI) / 3),
        0.059,
        0.544,
        gray,
        Fx.stone,
        6,
      );
    k.post(0, h - 0.057, 0, 0.666, 0.419, gray, Fx.stone, 6, 0.173);
    k.oval(0, h + 0.451, 0, 0.281, 0.326, 0.282, gray, Fx.stone, 8, 5);
  });
}
function pipe(k: Kit, p: V, q: V, radius: number, tint: number, n: number) {
  const v = new T.Vector3(...p),
    d = new T.Vector3(...q).sub(v);
  for (let j = 0; j < n; j++) {
    const from = v.clone().addScaledVector(d, j / n);
    const end = v.clone().addScaledVector(d, (j + 1) / n);
    k.rod(from.toArray(), end.toArray(), radius, tint, Fx.paint, 9, radius, j === 0 || j === n - 1);
    k.rod(from.toArray(), from.addScaledVector(d, 0.016).toArray(), radius * 1.076, tone(tint, 1.31), Fx.paint, 10);
  }
}
export function bamboo(s: Scenery, x: number, z: number, seed: number, radius: number, tall: number) {
  bambooCluster(s.kit, x, base, z, seed, radius, tall, 16);
  s.city.solid(x, z, radius * 1.769, radius * 1.769, tall);
  s.flush(224);
}
export function bambooCluster(
  k: Kit,
  x: number,
  base: number,
  z: number,
  seed: number,
  radius: number,
  tall: number,
  count = 9,
) {
  const r = dice(seed);
  for (let i = 0; i < count; i++) {
    const t = i * 2.384;
    const d = (0.18 + 0.82 * r()) * radius;
    const px = x + Math.sin(t) * d,
      pz = z + Math.cos(t) * d;
    const h = tall * (0.66 + 0.431 * r());
    const offset = 0.972 * r() - 0.486;
    const c = pick(r, [0x657637, 0x8b943e, 0x4b7438, 0x486143]);
    pipe(k, [px, base - 0.312, pz], [px + offset, base + h, pz + offset], 0.067 + r() * 0.058, c, Math.ceil(h / 1.1));
    for (let j = 0; j < 6; j++) {
      const a = t + j * 2.613;
      const y = base + h * (0.489 + 0.484 * r());
      k.local(px + offset * 0.736, y, pz + offset * 0.736, a, () => {
        k.rod([0, 0, 0], [0, 0.5, 1.313], 0.026, c, Fx.leaf, 4, 0.011, false);
        for (let m = 1; m <= 12; m++) {
          const side = m % 2 ? 1 : -1;
          const p: V = [0, m * 0.0417, m * 0.109];
          const q: V = [0.49 * side, p[1] - 0.339 * r(), p[2] + 0.671 * r()];
          const a: V = [side * 0.08, p[1] + 0.011, p[2] + 0.299];
          const b: V = [side * 0.29, p[1] + 0.054, p[2] + 0.112];
          k.quad(p, a, q, b, c, Fx.leaf);
          k.quad(b, q, a, p, tone(c, 1.211), Fx.leaf);
        }
      });
    }
  }
}
export function fountain(s: Scenery) {
  const x = springs.x - 2.21,
    z = springs.z - 8.911,
    y = base + 1.664;
  const cedar = 0x63352c;
  const k = s.kit;
  k.local(x, y, z, 0, () => {
    for (const sign of [-1, 1]) {
      pipe(k, [sign * 0.283, -1.795, 0], [sign * 0.283, 0.26, 0], 0.103, 0x768440, 4);
      for (let i = 0; i < 4; i++) k.post(sign * 0.283, -0.174 + 0.044 * i, 0, 0.13, 0.049, 0x4c3831, Fx.paint, 9);
      k.oval(sign * 0.243, -1.046, 0, 0.946, 0.558, 0.838, 0x4d4749, Fx.stone, 9, 5, 0, 0.121, 0, 0.623);
    }
    k.rod([-0.553, 0, 0], [0.553, 0, 0], 0.049, cedar);
    pipe(k, [0, -1.789, -1.635], [0, 1.166, -1.635], 0.172, 0x737a3b, 6);
    pipe(k, [0, 0.831, -1.713], [0, 0.676, -0.781], 0.082, 0x8d9841, 3);
    k.rod([0, 0.676, -0.785], [0, 0.671, -0.765], 0.048, cedar);
    k.rod([0, 0.63, -0.777], [0, 0.575, -0.692], 0.038, 0x7cd8cc, Fx.glass, 7, 0.023);
    k.rod([0, 0.575, -0.692], [0, -0.421, -0.637], 0.023, 0x91ddd6, Fx.glass, 7, 0.014);
    k.oval(0, -0.957, -0.842, 1.452, 1.196, 0.896, 0x54484c, Fx.stone, 9, 5, 0, 0.12, 0, 0.621);
    k.box(0, -0.428, -0.774, 0.757, 0.196, 0.392, cedar);
  });
  s.flush(183);
  const piece = new Kit();
  pipe(piece, [0, 0, -0.913], [0, 0, 1.458], 0.172, 0x9bad4f, 5);
  piece.rod([0, 0, 1.446], [0, 0, 1.482], 0.164, 0xe4bd6e, Fx.paint, 13);
  piece.rod([0, 0, 1.476], [0, 0, 1.486], 0.136, 0x3a2f24, Fx.paint, 13);
  piece.rod([0, 0, 1.483], [0, 0, 1.493], 0.092, 0x216b61, Fx.glass, 11);
  const arm = s.view.mesh(piece);
  arm.position.set(x, y, z);
  piece.post(0, -1, 0, 0.046, 1, 0x8eeae2, Fx.glass, 8, 0.082);
  piece.post(0, -0.93, 0, 0.02, 0.934, 0xcafaf3, Fx.lamp, 5);
  const stream = s.view.mesh(piece);
  const drops: T.Mesh[] = [];
  piece.oval(0, 0, 0, 0.06, 0.098, 0.054, 0xdcfff7, Fx.glass, 6, 4);
  const geo = piece.build();
  for (let j = 0; j < 36; j++) {
    const drop = new T.Mesh(geo, s.view.material);
    drops.push(drop);
    s.view.scene.add(drop);
  }
  return (clock: number) => {
    const close = s.view.camera.position.distanceToSquared(arm.position) < 92 ** 2;
    arm.visible = close;
    if (!close) {
      stream.visible = false;
      for (const drop of drops) drop.visible = false;
      return;
    }
    const t = clock % 4;
    const release = smooth(2.062, 2.494, t) - smooth(2.819, 2.943, t);
    const recoil =
      0.083 * Math.abs(Math.sin(Math.max(0, t - 2.942) * 26.535)) * Math.exp(-Math.max(0, t - 2.942) * 9.1);
    const angle = -0.213 + release * 0.876 + recoil;
    arm.rotation.x = angle;
    const flow = clamp(smooth(2.149, 2.411, t) - smooth(2.772, 2.862, t));
    stream.visible = flow > 0.01;
    const z0 = z + Math.cos(angle) * 1.511,
      h = y - Math.sin(angle) * 1.504;
    stream.position.set(x, h, z0);
    stream.scale.set(flow, h - (base + 0.326), flow);
    const f = smooth(2.338, 2.418, t) - smooth(2.92, 3.133, t);
    for (let i = 0; i < drops.length; i++) {
      const q = (t * 2.819 + i * 0.173) % 1;
      const v = (1 - q) * q;
      const a = (i * TAU) / 36 + 2.41 * i;
      drops[i].visible = f > 0.01;
      if (drops[i].visible) {
        drops[i].position.set(
          x + 0.743 * q * Math.cos(a),
          base + 0.339 + 1.644 * v * f,
          z + 1.262 + q * 0.766 * Math.sin(a),
        );
        drops[i].scale.setScalar(f * (0.37 + (i % 5) * 0.106));
      }
    }
  };
}
