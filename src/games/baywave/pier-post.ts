import * as T from "three";
import type { Grounds } from "./grounds";
import { Fx, Kit, type V } from "./kit";
import { badge } from "./signs";
import { raisedLetters } from "./raised-letters";
import { cream, iron } from "./scenery";

const { PI } = Math;
const azure = 0x13839b,
  blue = 0x1a4367,
  linen = 0xfff0c8,
  gold = 0xe39337,
  red = 0xdf3737,
  teak = 0xa66437;
const x = 576.891,
  z = 136.272;
function cover(k: Kit) {
  k.box(0, 4.226, 0, 8.87, 0.206, 10.783, blue, Fx.panel);
  k.box(0, 4.082, 0, 8.611, 0.186, 10.548, 0xf0cc95, Fx.woodgrain);
  k.flat(0, 0.042, 0, 9.087, 10.991, 0xc38c63, Fx.deck);
  k.flat(0, 0.052, 0, 8.339, 9.915, azure, Fx.marble);
  k.flat(0, 0.058, 0, 7.945, 9.513, 0xba8964, Fx.deck);
  for (let j = 0; j < 4; j++)
    k.local(0, 0, 0, (j * PI) / 2, () => {
      const wide = j % 2 === 1;
      const width = wide ? 5.857 : 4.956,
        depth = wide ? 4.956 : 5.857;
      const m = wide ? 17 : 15;
      const p = (i: number, t: number): V => {
        const a = 1 - t * 0.741;
        return [((2 * i) / m - 1) * width * a, 4.175 + 1.975 * t ** 1.819, depth * a];
      };
      for (let i = 0; i < m; i++) {
        const c = i % 2 ? linen : azure;
        for (let r = 0; r < 6; r++) {
          const a = p(i, r / 6),
            b = p(i + 1, r / 6),
            u = p(i, (r + 1) / 6),
            v = p(i + 1, (r + 1) / 6);
          k.quad(a, b, v, u, c, Fx.paint);
          k.quad(b, a, u, v, c, Fx.paint);
        }
        const [u, , v] = p(i + 0.5, 0);
        k.box(u, 4.062, v, (2 * width) / m + 0.003, 0.261, 0.091, c);
        k.oval(u, 3.948, v, (2.021 * width) / m, 0.369, 0.089, c, Fx.paint, 10, 5);
      }
      k.box(0, 3.729, depth - 0.748, width * 1.75, 0.713, 0.211, blue);
      k.box(0, 3.373, depth - 0.716, width * 1.756, 0.058, 0.253, gold, Fx.chrome);
      raisedLetters(k, wide ? "POSTCARDS" : "PIER POST", 0, 3.738, depth - 0.622, 0.479, cream, 1.273, Fx.lamp);
      k.box(0, 3.312, depth - 0.642, 4.311, 0.052, 0.081, 0xffd497, Fx.lamp);
    });
  k.box(0, 6.114, 0, 2.796, 0.213, 3.217, blue);
  k.box(0, 6.546, 0, 2.343, 0.726, 2.837, 0xffdc9b, Fx.lamp);
  for (let i = -3; i <= 3; i++)
    for (const d of [-1, 1]) {
      k.box(d * 1.192, 6.579, i * 0.454, 0.091, 0.79, 0.066, blue);
      k.box(i * 0.381, 6.579, d * 1.432, 0.063, 0.789, 0.099, blue);
    }
  k.box(0, 6.976, 0, 2.686, 0.194, 3.198, blue);
  k.post(0, 7.067, 0, 1.773, 0.911, azure, Fx.chrome, 8, 0.257);
  k.post(0, 7.843, 0, 0.116, 1.629, gold, Fx.chrome, 8);
  k.oval(0, 9.516, 0, 0.219, 0.241, 0.224, cream, Fx.lamp, 8, 6);
  for (const d of [-1, 1]) {
    k.rod([0, 8.442, 0], [d * 1.372, 8.442, 0], 0.046, gold, Fx.chrome, 7);
    k.tri([0, 9.247, 0.012], [d * 1.183, 8.509, 0.012], [0, 8.513, 0.012], d < 0 ? red : linen);
    k.tri([0, 8.513, -0.012], [d * 1.183, 8.509, -0.012], [0, 9.247, -0.012], d < 0 ? red : linen);
  }
}
function gallery(k: Kit, d: number) {
  const w = 3.198;
  k.box(0, 1.772, 0, w, 3.459, 0.317, azure, Fx.panel);
  k.box(0, 0.416, 0, w + 0.184, 0.726, 0.356, teak, Fx.woodgrain);
  for (const s of [-1, 1]) {
    k.box(s * 1.599, 1.968, 0, 0.169, 3.911, 0.427, blue);
    k.local(0, 0, 0, s < 0 ? PI : 0, () => {
      for (const v of [-1, 1])
        for (let j = -1; j <= 1; j++) {
          const y = 1.973 + j * 0.806,
            u = v * 0.766;
          k.box(u, y, 0.214, 1.411, 0.747, 0.089, linen, Fx.paint);
          badge(k, u, y, 0.271, 1.314, 0.651, 120 + ((d + (v > 0 ? 1 : 0) + 2 * j + s + 10) % 8), 0xd3cfd0);
        }
      k.box(0, 0.624, 0.277, w, 0.146, 0.271, cream);
      k.box(0, 0.548, 0.256, w, 0.078, 0.243, gold, Fx.chrome);
    });
  }
}
function press(k: Kit) {
  k.post(0, 0.057, 0, 0.397, 0.126, iron, Fx.chrome, 13, 0.253);
  k.post(0, 0.164, 0, 0.048, 1.969, gold, Fx.chrome, 7);
  for (const y of [0.719, 1.116, 1.512, 1.949]) k.post(0, y, 0, 0.437, 0.047, blue, Fx.chrome, 8);
  k.oval(0, 2.065, 0, 0.216, 0.198, 0.218, red, Fx.lacquer, 9, 6);
}
function stack(k: Kit) {
  for (let i = 0; i < 4; i++) {
    k.local(0, 0, 0, i * PI * 0.5, () => {
      for (let j = 0; j < 3; j++) {
        const h = 0.914 + j * 0.402;
        k.box(0, h, 0.317, 0.568, 0.347, 0.092, linen);
        badge(k, 0, h, 0.371, 0.522, 0.264, 120 + ((i * 2 + j) % 8), 0xded9d6);
        k.rod([-0.284, h - 0.098, 0.384], [0.284, h - 0.098, 0.384], 0.013, gold, Fx.chrome, 5);
      }
    });
  }
}
export function pierPost(g: Grounds) {
  g.draw((k) =>
    k.local(x, 0, z, 0, () => {
      cover(k);
      for (const d of [-1, 1])
        for (const v of [-1, 1]) {
          const u = d * 4.193,
            r = v * 3.506;
          k.local(u, 0, r, (d * PI) / 2, () => gallery(k, (2 * d + v + 3) % 8));
          g.solid(x + u, z + r, 0.721, 3.467, 4.124);
          k.post(d * 4.179, 0.069, v * 5.071, 0.163, 4.262, cream, Fx.panel, 10);
          k.post(d * 4.179, 0.066, v * 5.071, 0.223, 0.758, blue, Fx.panel, 11);
          k.box(3.084 * d, 3.823, 3.899 * v, 0.408, 0.213, 0.426, 0xffca81, Fx.lamp);
        }
    }),
  );
  const k = new Kit();
  stack(k);
  const stand = k.mesh(g.s.view.material);
  const racks: T.Mesh[] = [];
  for (const d of [-1, 1]) {
    const u = x + d * 2.416,
      r = z - d * 3.55;
    g.solid(u, r, 0.841, 0.881, 1.997);
    g.detail(u, r, 85, press);
    const set = stand.clone();
    set.position.set(u, 0, r);
    racks.push(set);
    g.s.view.scene.add(set);
    g.guest(x + d * 2.71, z + d * 3.543, (-d * PI) / 2);
    g.lamp(x, z + 3.279 * d, 7.345, 0xffbe84, 0.371);
  }
  g.s.city.promenade(x, 126.381, x, 144.368, 2.114);
  return (time: number) => {
    for (const [i, p] of racks.entries()) {
      p.visible = p.position.distanceToSquared(g.s.view.camera.position) < 83 ** 2;
      if (p.visible) p.rotation.y = time * 0.266 + i * 2.479;
    }
  };
}
