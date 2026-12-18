import * as T from "three";
import { fingering } from "./fountain-song";
import type { Grounds } from "./grounds";
import { Fx, Kit, tone, type V } from "./kit";
import { TAU } from "./map";

const { cos, sin } = Math;
const gold = 0xe59728,
  shine = 0xffc951,
  brass = 0xd97c21,
  ink = 0x212341,
  copper = 0x813b25;
const cream = 0xffeacc,
  lit = 0xffc954,
  claret = 0xa12e37;
const tube = (points: V[]) => new T.CatmullRomCurve3(points.map((p) => new T.Vector3(...p)));
const stem = -0.733;
function body(k: Kit) {
  k.post(stem, 3.077, 0, 0.368, 4.654, gold, Fx.chrome, 24, 0.209);
  k.tube(
    tube([
      [stem, 7.587, 0],
      [-0.77, 8.19, 0],
      [-1.031, 8.55, 0],
      [-1.389, 8.616, 0],
      [-1.857, 8.331, 0],
      [-2.271, 8.338, 0],
    ]),
    (t) => 0.19 - 0.059 * t,
    shine,
    Fx.chrome,
    30,
    14,
  );
  k.rod([-2.128, 8.331, 0], [-2.846, 8.342, 0], 0.198, ink, Fx.lacquer, 12, 0.071);
  for (let j = 0; j < 3; j++) {
    const a = -2.164 - j * 0.098;
    k.rod([a, 8.329, 0], [a - 0.042, 8.33, 0], 0.212 - 0.012 * j, shine, Fx.chrome, 14);
  }
  k.tube(
    tube([
      [stem, 3.14, 0],
      [-0.643, 2.491, 0],
      [-0.278, 2.217, 0],
      [0.221, 2.166, 0],
      [0.599, 2.467, 0],
      [0.763, 3.263, 0],
    ]),
    (t) => 0.361 + 0.118 * t,
    gold,
    Fx.chrome,
    48,
    18,
  );
  const tilt = 0.244;
  const path = (t: number) => 0.46 + 0.691 * t ** 3.816;
  const bell = (u: number, t: number): V => {
    const r = path(t),
      a = u * TAU;
    return [0.761 + tilt * (2.216 * t) + cos(a) * r, 3.2 + t * 2.216 - cos(a) * tilt * r, r * sin(a)];
  };
  k.sheet(36, 28, bell, (_, v) => tone(gold, 0.915 + 0.263 * v), Fx.chrome);
  for (let i = 0; i < 40; i++)
    for (const h of [0.357, 0.924, 1]) {
      const r = h === 1 ? 0.088 : 0.039;
      k.rod(
        bell(i / 40, h),
        bell((i + 1) / 40, h),
        r,
        h < 0.5 ? brass : lit,
        h === 0.924 ? Fx.lamp : Fx.chrome,
        8,
        r,
        false,
      );
    }
  k.rod([0.764, 3.273, 0], [0.841, 3.546, 0], 0.447, copper, Fx.bronze, 18);
  k.rod([0.845, 3.544, 0], [0.871, 3.639, 0], 0.366, lit, Fx.lamp, 18);
  for (const d of [-1, 1]) {
    k.tube(
      tube([
        [-0.866, 3.381, d * 0.181],
        [-0.388, 2.568, d * 0.449],
        [0.471, 2.882, d * 0.421],
        [0.711, 3.957, d * 0.514],
      ]),
      () => 0.044,
      brass,
      Fx.chrome,
      22,
      7,
    );
    for (let j = 0; j < 3; j++) {
      const y = 2.894 + 0.48 * j,
        x = 0.509 + (y - 2.92) * 0.183;
      k.rod([x, y, 0.283 * d], [x, y, 0.525 * d], 0.238, copper, Fx.lacquer, 13, 0.217);
      k.rod([x, y, 0.521 * d], [x, y, 0.593 * d], 0.203, shine, Fx.chrome, 14);
    }
  }
  for (let j = 0; j <= 4; j++) {
    const y = 3.121 + 1.107 * j;
    k.post(stem, y, 0, 0.392 - 0.036 * j, 0.11, j % 2 ? copper : shine, Fx.chrome, 17);
  }
  k.post(stem + 0.301, 3.857, 0.311, 0.044, 3.667, brass, Fx.chrome, 7);
  k.post(stem - 0.339, 3.777, -0.237, 0.049, 3.716, brass, Fx.chrome, 7);
  k.rod([-0.68, 4.019, -0.163], [1.044, 4.146, -0.182], 0.129, gold, Fx.chrome, 9);
  k.rod([-0.367, 4.11, -0.153], [0.586, 4.871, -0.163], 0.058, gold, Fx.chrome, 8);
  for (const d of [-1, 1]) {
    k.rod([0.708 * d, 1.276, 0.466 * d], [0.053 * d, 2.147, 0], 0.094, ink, Fx.lacquer, 7);
    k.oval(0.708 * d, 1.465, 0.466 * d, 0.238, 0.247, 0.251, shine, Fx.chrome, 8, 5);
  }
}
function pedestal(k: Kit) {
  k.post(0, 1.08, 0, 1.983, 0.209, claret, Fx.marble, 28);
  k.post(0, 1.273, 0, 1.826, 0.211, ink, Fx.marble, 28, 1.511);
  k.post(0, 1.462, 0, 1.472, 0.106, lit, Fx.lamp, 28);
  for (let j = 0; j < 28; j++) {
    k.local(0, 1.389, 0, (j * TAU) / 28, () => {
      const slot = j % 7;
      k.box(0, 0.074, 1.691, 0.323, 0.103, 0.767, cream, Fx.porcelain);
      if (slot !== 2 && slot !== 6) k.box(0.146, 0.171, 1.519, 0.143, 0.139, 0.464, ink, Fx.lacquer);
    });
  }
}
function touches(k: Kit, d: number) {
  k.rod([0, 0, 0.312 * d], [0, 0, 0.434 * d], 0.18, brass, Fx.chrome, 13);
  k.rod([0, 0, 0.426 * d], [0, 0, 0.491 * d], 0.153, cream, Fx.porcelain, 14);
  k.oval(0, 0, 0.485 * d, 0.232, 0.226, 0.09, lit, Fx.lamp, 10, 5);
  k.rod([0, 0, 0.392 * d], [d * 0.311, -0.075, 0.331 * d], 0.052, shine, Fx.chrome, 6);
}

export function saxGarden(g: Grounds) {
  g.draw((k) => {
    pedestal(k);
    body(k);
  });
  const keys = Array.from({ length: 6 }, (_, i) => {
    const y = 7.192 - i * 0.566 - (i >= 3 ? 0.349 : 0);
    const k = new Kit();
    g.draw((p) => {
      p.rod([stem, y, -0.432], [stem, y, 0.432], 0.127, ink, Fx.lacquer, 13);
      p.rod([stem, y, -0.343], [stem, y, 0.343], 0.176, gold, Fx.chrome, 13);
    });
    return [-1, 1].map((d) => {
      touches(k, d);
      const cap = g.s.view.mesh(k);
      cap.name = "Sax " + i;
      cap.position.set(g.x + stem, y, g.z);
      return cap;
    });
  });
  return (time: number) => {
    const { down, keys: pressed } = fingering(time);
    const show = keys[0][0].position.distanceToSquared(g.s.view.camera.position) < 171 ** 2;
    keys.forEach((pair, i) => {
      const offset = 0.094 - (pressed & (1 << i) ? 0.071 * down : 0);
      pair.forEach((cap, j) => {
        cap.visible = show;
        if (show) cap.position.z = g.z + (2 * j - 1) * offset;
      });
    });
  };
}
