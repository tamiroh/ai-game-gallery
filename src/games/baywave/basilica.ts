import { arch, fanlight } from "./arcades";
import type { TerracePlants } from "./bougainvillea";
import { Fx, type Kit, tone, type V } from "./kit";
import { TAU } from "./map";
import { pearlSquare } from "./pearl-rise";
import { cream, type Scenery } from "./scenery";
import { snow, cobalt, vault, lagoon } from "./stucco";
const { cos, sin, PI } = Math;
const brass = 0xeab444,
  ochre = 0xf1c674,
  lapis = 0x064897,
  sky = 0x0589cf,
  milk = 0xfaf3df;
const windowBlue = 0x24516b,
  bronze = 0x9c6b3e;
export function cupola(k: Kit, r: number, h: number, base: number, n = 12) {
  const p = (u: number, v: number, scale = 1): V => {
    const a = TAU * u,
      b = v * 1.548;
    const rad = r * scale * cos(b);
    return [rad * sin(a), base + h * sin(b), rad * cos(a)];
  };
  k.sheet(4 * n, 15, p, (u) => tone(sky, 0.798 + 0.161 * sin(u * n * TAU)), Fx.porcelain, 1);
  k.post(0, base - 0.221, 0, r * 1.037, 0.317, lapis, Fx.porcelain, 4 * n);
  k.post(0, base - 0.359, 0, r * 1.066, 0.156, brass, Fx.chrome, 4 * n);
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < 12; j++) {
      k.rod(
        p(i / n, j / 12, 1.004),
        p(i / n, (j + 1) / 12, 1.004),
        0.018 * r,
        0x2d91c1,
        Fx.porcelain,
        6,
        0.018 * r,
        false,
      );
    }
  }
  const top = base + h;
  k.post(0, top - 0.11, 0, r * 0.143, r * 0.13, brass, Fx.chrome, 12, 0.092 * r);
  k.oval(0, top + r * 0.166, 0, r * 0.179, r * 0.226, r * 0.178, brass, Fx.chrome, 12, 8);
  k.post(0, top + 0.17 * r, 0, 0.042 * r, 0.643 * r, brass, Fx.chrome, 9, 0.008 * r);
  k.oval(0, top + 0.82 * r, 0, 0.101 * r, 0.112 * r, 0.101 * r, 0xffca47, Fx.lamp, 9, 6);
}
function lantern(k: Kit) {
  k.post(0, 10.88, 0, 8.672, 4.117, snow, Fx.limewash, 48, 8.112);
  k.post(0, 13.115, 0, 8.672, 0.742, lapis, Fx.porcelain, 48);
  k.post(0, 14.349, 0, 8.093, 6.261, snow, Fx.limewash, 32);
  for (let i = 0; i < 16; i++) {
    const a = (i * TAU) / 16;
    k.local(0, 14.951, 0, a, () => {
      fanlight(k, 0, 0, 8.081, 1.421, 4.519, snow, ochre, windowBlue, i % 3 !== 0);
      k.post(1.53, -0.437, 8.031, 0.132, 5.137, snow, Fx.marble, 8);
    });
  }
  k.post(0, 19.829, 0, 8.429, 0.49, cream, Fx.limewash, 48, 8.661);
  k.post(0, 20.334, 0, 8.643, 0.451, snow, Fx.marble, 48);
  cupola(k, 8.011, 7.418, 20.861, 16);
}
function belfry(k: Kit, h: number) {
  const d = 6.344;
  k.box(0, h * 0.5, 0, d, h, d, snow, Fx.limewash);
  k.box(0, 0.579, 0, d + 0.196, 1.169, d + 0.173, cobalt, Fx.azulejo);
  for (const y of [7.964, h - 0.872, h + 0.026]) {
    k.box(0, y, 0, d + 0.386, 0.361, d + 0.386, milk, Fx.limewash);
    k.box(0, y - 0.283, 0, d + 0.137, 0.124, d + 0.137, lapis);
  }
  for (let i = 0; i < 4; i++) {
    k.local(0, 0, 0, (i * PI) / 2, () => {
      for (const dir of [-1, 1]) {
        fanlight(k, 1.127 * dir, 2.471, 3.173, 1.31, 3.614, snow, milk, windowBlue, false);
        k.box(2.774 * dir, 7.148, 3.181, 0.246, 13.811, 0.39, cream, Fx.limewash);
      }
      fanlight(k, 0, 9.076, 3.219, 1.756, h - 10.793, ochre, cream, 0x226292, true);
      k.local(0, h + 0.106, 2.331, 0, () => arch(k, 1.829, 3.178, 0.713, 0.421, cream, snow, Fx.limewash, 14));
      for (const sign of [-1, 1]) {
        const u = sign * 2.318;
        k.post(u, h, 2.302, 0.542, 5.21, snow, Fx.marble, 9, 0.441);
      }
    });
  }
  k.post(0, h + 3.34, 0, 0.214, 2.317, bronze, Fx.chrome);
  k.post(0, h + 1.471, 0, 1.496, 1.853, bronze, Fx.bronze, 21, 0.798);
  k.post(0, h + 1.368, 0, 1.514, 0.181, brass, Fx.chrome, 21);
  k.oval(0, h + 1.064, 0, 0.686, 0.963, 0.666, 0x635942, Fx.bronze, 12, 7);
  k.box(0, h + 5.402, 0, 6.006, 0.557, 6.006, snow, Fx.marble);
  k.box(0, h + 5.889, 0, 5.94, 0.471, 5.94, cream, Fx.limewash);
  cupola(k, 2.921, 3.328, h + 6.39);
}
function rose(k: Kit, r: number) {
  k.rod([0, 0, -0.177], [0, 0, 0], r, ochre, Fx.marble, 54);
  k.rod([0, 0, 0.003], [0, 0, 0.077], r * 0.904, lapis, Fx.glass, 54);
  for (let i = 0; i < 12; i++) {
    const a = (i * TAU) / 12;
    const p = (u: number, t: number, q: number): V => [r * u * cos(t), r * u * sin(t), q];
    const c = pickPetal(i);
    k.oval(...p(0.564, a, 0.142), r * 0.568, r * 0.19, 0.131, c, Fx.artGlass, 9, 6, 0, 0, a);
    k.rod(p(0.19, a + 0.262, 0.123), p(0.887, a + 0.262, 0.132), 0.051, cream, Fx.marble, 6);
    k.oval(...p(0.795, a + 0.262, 0.16), r * 0.154, r * 0.154, 0.091, i % 2 ? 0xff8958 : 0xffe756, Fx.lamp, 9, 6);
    k.rod(p(1, a, 0.042), p(1, a + 0.524, 0.042), 0.078, cream, Fx.marble, 7);
  }
  k.oval(0, 0, 0.209, r * 0.56, r * 0.56, 0.181, brass, Fx.chrome, 18, 10);
  k.oval(0, 0, 0.261, r * 0.399, r * 0.399, 0.167, 0xffcc64, Fx.lamp, 18, 10);
}
const pickPetal = (i: number) => [0x259bc7, 0xe85c37, 0x22bc9a][i % 3];
function gate(k: Kit) {
  k.front(0, 2.263, 0.127, 4.749, 4.537, lapis, Fx.panel);
  k.oval(0, 4.51, 0.076, 4.732, 4.701, 0.246, lapis, Fx.panel, 25, 10);
  k.local(0, 0.094, 0.344, 0, () => arch(k, 2.473, 4.473, 0.519, 0.541, cream, snow, Fx.limewash, 23));
  for (const d of [-1, 1]) {
    for (let j = 0; j < 4; j++) {
      k.box(d * 1.181, 0.973 + j * 1.09, 0.147, 2.166, 0.962, 0.114, 0x1860a2, Fx.panel);
      k.front(d * 1.181, 0.976 + j * 1.09, 0.209, 1.89, 0.694, lagoon, Fx.azulejo);
    }
    k.box(d * 0.066, 2.494, 0.216, 0.116, 4.671, 0.104, brass, Fx.chrome);
    k.oval(d * 0.343, 2.386, 0.352, 0.234, 0.374, 0.226, brass, Fx.chrome, 11, 7);
    k.post(d * 3.563, -0.116, 0.274, 0.367, 7.138, snow, Fx.marble, 10, 0.316);
    for (const h of [1.058, 6.197, 6.793]) k.post(d * 3.563, h, 0.274, 0.431, 0.156, ochre, Fx.marble, 10);
  }
  for (let j = 0; j < 5; j++)
    k.box(0, 0.069 - j * 0.103, 0.21 + 0.453 * j, 7.972 + j * 0.887, 0.618, 0.513, cream, Fx.limewash);
}
export function basilica(s: Scenery, plants: TerracePlants) {
  const k = s.kit,
    x = 3193,
    z = 853,
    y = pearlSquare.y;
  k.local(x, y, z, 0, () => {
    k.box(0, -1.537, 0, 40.677, 3.256, 34.739, cream, Fx.rubble);
    k.box(0, 0.498, 0, 39.21, 0.842, 33.264, cobalt, Fx.azulejo);
    k.box(0, 5.161, -1.231, 31.911, 9.039, 24.027, milk, Fx.limewash);
    k.box(0, 6.565, 0.766, 14.873, 12.168, 29.458, snow, Fx.limewash);
    k.local(0, 12.522, 0.766, 0, () => vault(k, 15.007, 29.581, 0, 3.691, snow));
    for (const sign of [-1, 1]) {
      k.local(10.643 * sign, 9.625, -1.24, 0, () => vault(k, 9.662, 24.011, 0, 3.461, sky, Fx.porcelain));
      k.local(6.713 * sign, 0.877, 15.486, 0, () => {
        fanlight(k, 0, 1.484, 0, 1.134, 4.584, snow, cream, windowBlue, true);
        k.box(-0.976 * sign, 4.721, 0.179, 0.314, 9.441, 0.451, cream, Fx.limewash);
      });
      k.local(13.142 * sign, 0.421, 12.716, 0, () => belfry(k, 15.018));
      k.local(15.943 * sign, 0.699, 0, (sign * PI) / 2, () => {
        for (let j = -2; j <= 2; j++)
          fanlight(k, 4 * j + 1.897, 2.016, 0.027, 2.114, 5.533, snow, cream, windowBlue, j % 2 === 1);
      });
    }
    k.local(0, 0.665, 15.61, 0, () => gate(k));
    k.local(0, 11.532, 15.632, 0, () => rose(k, 2.481));
    k.local(0, 0, -0.531, 0, () => lantern(k));
    for (const sign of [-1, 1]) {
      const u = sign * 9.291;
      for (let i = 0; i < 9; i++) k.box(u, 0.106 + 0.099 * i, 17.027 - 0.312 * i, 5.069, 0.263, 0.343, milk, Fx.marble);
      k.local(u, 0.943, 13.433, 0, () => arch(k, 1.173, 2.964, 2.841, 0.384, milk, snow, Fx.limewash, 16));
    }
  });
  s.city.solid(x, z, 33.931, 32.831, 31.363);
  s.city.footprints.push({ x, z, w: 33.931, d: 32.831 });
  for (const d of [-1, 1]) {
    s.view.lamps.lamp(x + d * 7.366, z + 16.42, 17.62, 0xffc678, 0.896);
    for (const m of [10, 15]) plants.vine(x + d * m, y, z + 16.431, 0, m % 4, 1.318);
    for (let j = 0; j < 5; j++) plants.tree(x + 18.644 * d, z + 13.421 - 6.071 * j, 7.717 + 2.642 * (j % 3), j);
  }
  s.flush(1146);
}
