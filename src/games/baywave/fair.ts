import { Fx, Kit, pick, type V } from "./kit";
import { person } from "./life";
import { dice, TAU } from "./map";
import { cream, iron, wood, type Scenery } from "./scenery";

const shades = [0xec5063, 0xffaa30, 0x3498ca, 0x14af9b, 0xe375a1, 0x9465d9];
const bulbs = [0xffcd63, 0xff456d, 0xffe296, 0x52eacd, 0xed76b6];
function festoon(k: Kit, x: number, z: number, dx: number, dz: number) {
  const f = (t: number): V => [x + dx * t, 6.18 - 5.35 * t * (1 - t), z + dz * t];
  for (let i = 0; i < 12; i++) {
    const p = f(i / 12),
      q = f((i + 1) / 12);
    k.rod(p, q, 0.037, iron, Fx.paint, 4, 0.037, false);
    const [a, b, c] = f((i + 0.5) / 12);
    if (i % 2 === 1) {
      const left = f((i + 0.22) / 12),
        right = f((i + 0.78) / 12),
        tip: V = [a, b - 1.03, c];
      k.tri(left, right, tip, shades[(i + 1) % shades.length]);
      k.tri(right, left, tip, shades[(i + 1) % shades.length]);
    } else {
      k.post(a, b - 0.206, c, 0.058, 0.234, iron, Fx.paint, 5);
      k.oval(a, b - 0.267, c, 0.325, 0.362, 0.325, bulbs[i % 5], Fx.lamp, 7, 4);
    }
  }
}
function balloons(k: Kit, x: number, z: number, seed: number) {
  const random = dice(seed);
  for (let j = 0; j < 9; j++) {
    const t = j * 2.4;
    const u = 0.646 * Math.sin(t),
      v = 0.681 * Math.cos(t),
      y = 3.11 + j * 0.284;
    k.rod([x, 1.167, z], [x + u, y, z + v], 0.014, cream, Fx.paint, 3, 0.014, false);
    k.oval(x + u, y, z + v, 0.728, 0.889, 0.728, pick(random, shades), Fx.white, 9, 6);
    k.oval(x + u + 0.153, y + 0.201, z + v + 0.247, 0.116, 0.157, 0.112, 0xfff4d7, Fx.lamp, 6, 4);
  }
}
function arcade(k: Kit, id: number) {
  const tint = shades[id % shades.length];
  k.box(0, 1.61, 0, 6.582, 3.228, 2.81, tint);
  k.box(0, 1.73, 1.442, 6.28, 1.91, 0.265, 0x322949);
  k.box(0, 0.51, 1.747, 6.37, 1.036, 1.436, tint);
  k.box(0, 1.048, 1.769, 6.484, 0.098, 1.55, cream);
  for (const side of [-1, 1]) {
    k.post(side * 3.178, 0.11, 2.242, 0.074, 3.074, wood);
    k.post(side * 3.178, 0.24, 2.242, 0.077, 2.73, cream);
  }
  for (let j = 0; j < 12; j++) {
    const paint = j % 2 ? tint : cream;
    k.box((j - 5.5) * 0.587, 3.237, 0.666, 0.587, 0.163, 4.82, paint, Fx.paint, 0.053);
    k.box((j - 5.5) * 0.587, 2.997, 3.014, 0.587, 0.358, 0.119, paint);
    k.oval((j - 5.5) * 0.587, 2.865, 3.037, 0.587, 0.384, 0.156, paint, Fx.paint, 7, 5);
    k.post((j - 5.5) * 0.565, 2.671, 2.811, 0.097, 0.131, bulbs[j % 5], Fx.lamp, 7);
  }
  k.front(0, 3.492, 3.147, 4.36, 1.238, 0xffffff, Fx.sign + [39, 42, 3, 19][id % 4]);
  k.front(0, 0.533, 2.483, 4.61, 0.747, 0xffffff, Fx.sign + 30);
}
function prizes(k: Kit, id: number) {
  for (let j = 0; j < 2; j++) {
    const y = 1.14 + 0.732 * j;
    k.box(0, y - 0.056, 1.792, 5.88, 0.081, 0.407, wood);
    for (let i = -4; i <= 4; i++) {
      const x = i * 0.617;
      const c = shades[(id + j + i + 6) % 6];
      k.oval(x, y + 0.201, 1.79, 0.416, 0.402, 0.301, c, Fx.paint, 7, 4);
      k.oval(x, y + 0.437, 1.789, 0.45, 0.379, 0.376, c, Fx.paint, 8, 5);
      k.oval(x, y + 0.397, 1.959, 0.258, 0.154, 0.097, cream, Fx.paint, 7, 4);
      k.oval(x, y + 0.419, 2.017, 0.086, 0.054, 0.069, iron, Fx.paint, 6, 4);
      for (const side of [-1, 1]) {
        k.oval(x + side * 0.091, y + 0.482, 1.957, 0.052, 0.061, 0.044, iron, Fx.paint, 6, 3);
        k.oval(x + side * 0.178, y + 0.587, 1.764, 0.156, 0.189, 0.166, c, Fx.paint, 6, 4);
      }
    }
  }
}
export function festival(s: Scenery) {
  const { kit: k, city } = s;
  const spans = [141, 164, 187, 211, 239];
  for (const z of [55.4, 75.2, 114.8]) {
    for (let i = 0; i < spans.length; i++) {
      const x = spans[i];
      k.post(x, 0, z, 0.096, 6.343, iron);
      k.post(x, 0, z, 0.176, 0.91, 0x316d86);
      k.post(x, 6.28, z, 0.184, 0.365, 0xffd673, Fx.lamp);
      city.solid(x, z, 0.288, 0.288, 6.33);
      if (i > 0) festoon(k, spans[i - 1], z, x - spans[i - 1], 0);
    }
  }
  for (const x of [141, 211, 239]) {
    festoon(k, x, 55.4, 0, 19.8);
    festoon(k, x, 75.2, 0, 39.6);
  }
  for (let i = 0; i < 4; i++) {
    const x = i < 2 ? 136.43 : 245.684,
      z = i % 2 ? 104.2 : 80.3;
    const a = i < 2 ? TAU / 4 : -TAU / 4;
    k.local(x, 0, z, a, () => arcade(k, i));
    city.solid(x + Math.sin(a) * 0.56, z, 3.939, 6.583, 3.24);
    s.detail(x, z, 65, (k) =>
      k.local(x, 0, z, a, () => {
        prizes(k, i);
        balloons(k, -3.22, 2.92, i * 2783 + 1);
      }),
    );
    for (const side of [-1, 1]) {
      const p = x + Math.sin(a) * 3.55,
        q = z + side * 1.06;
      city.solid(p, q, 0.496, 0.5, 1.75);
      s.detail(p, q, 64, (k) => k.local(p, 0, q, a, () => person(k, i * 3151 + 981 * side, "stand")));
    }
  }
  for (const x of [155, 221]) {
    for (const z of [62.5, 107]) {
      const side = x === 155 ? 1 : -1;
      const xx = x + side * 1.46;
      k.box(x, 0.561, z, 2.171, 1.13, 1.11, 0x2a5ea2, Fx.deck);
      k.box(x, 1.18, z, 2.256, 0.16, 1.21, cream);
      for (const dx of [-0.842, 0.842]) {
        k.rod([x + dx, 0.426, z - 0.73], [x + dx, 0.426, z + 0.73], 0.399, iron, Fx.rubber, 10);
        k.rod([x + dx, 0.426, z - 0.756], [x + dx, 0.426, z + 0.756], 0.255, cream, Fx.paint, 10);
      }
      k.front(x, 0.728, z + 0.588, 1.353, 0.602, 0xffffff, Fx.sign + 42);
      city.solid(x, z, 2.509, 1.581, 2);
      s.detail(x, z, 87, (k) => {
        balloons(k, x, z, Math.floor(x * z));
        k.local(xx, 0, z, -side * 0.26, () => person(k, x * 71, "serve"));
      });
      city.solid(xx, z, 0.441, 0.441, 1.845);
    }
  }
  s.flush();
}
