import { flowerHills } from "./flower-hills";
import { belvedere } from "./belvedere";
import { canalFalls } from "./canal-falls";
import { canalWalk } from "./canal-walk";
import { footways } from "./canal-bridges";
import { Vapour } from "./steam";
import { lanternMarket } from "./bazaar";
import { skyDeck } from "./sky-deck";
import { radioCourt } from "./west-radio";
import { cityFC } from "./city-fc";
import { echoPlaza } from "./echo-plaza";
import { cloverPark } from "./clover-park";
import { windShrine } from "./wind-shrine";
import { skyGarden } from "./sky-garden";
import type { Mesh } from "three";
import { person } from "./life";
import { type Block, type Point, dice, stage } from "./map";
import { Fx, Kit, pick, type V } from "./kit";
import { bench, cream, foliage, ground, iron, lantern, wood, type Scenery } from "./scenery";

const red = 0xdf3828,
  slate = 0x393249;
const tube = (k: Kit, p: (t: number) => V, n: number, r: number, color: number, fx = Fx.paint) => {
  for (let i = 0; i < n; i++) k.rod(p(i / n), p((i + 1) / n), r, color, fx, 5, r, false);
};
function market(s: Scenery, b: Block) {
  const { city, kit: k } = s;
  const { x, z } = b;
  const rng = dice(b.seed);
  lanternMarket(s, b);
  const vapour = new Vapour();
  for (const side of [-1, 1]) {
    for (let j = -3; j <= 3; j++) {
      if (!j) continue;
      const cross = Math.abs(j) === 3;
      const p = x + side * (cross ? 11.741 : 4.58),
        q = z + Math.sign(j) * (cross ? 5.241 : 5.611 + (Math.abs(j) - 1) * 6.743);
      const angle = cross ? (j > 0 ? Math.PI : 0) : -Math.PI * 0.5 * side;
      const face = Math.cos(angle),
        turn = Math.sin(angle);
      const type = (j + 3 + (side + 1)) % 5;
      const shade = [0xc53537, 0x126b74, 0xe18d47, 0x4f63b4, 0x943f63][type];
      const sign = [11, 7, 14, 1, 2][type];
      k.local(p, 0, q, angle, () => {
        k.box(0, 0.531, 0.657, 4.637, 1.062, 0.77, wood, Fx.deck);
        k.box(0, 1.067, 0.646, 4.74, 0.158, 1.014, cream);
        k.box(0, 2.647, 0, 5.32, 0.2, 2.68, shade);
        for (let i = 0; i < 6; i++) k.box(i * 0.82 - 2.05, 2.378, 1.33, 0.757, 0.514, 0.118, shade);
        for (let i = 0; i < 4; i++) k.post((i % 2 ? 1 : -1) * 2.16, 0, i < 2 ? 0.815 : -0.59, 0.064, 2.618, iron);
        k.box(0, 2.423, 0.46, 4.11, 0.089, 0.076, 0xffcd68, Fx.lamp);
        k.front(0, 2.773, 1.428, 3.751, 0.82, 0xffffff, Fx.sign + sign);
        k.box(0, 1.192, -0.64, 4.23, 2.416, 0.148, wood, Fx.deck);
        k.local(0, 1.493, -0.728, Math.PI, () => {
          k.front(0, 0, 0, 3.953, 1.583, 0xffffff, Fx.shop + [0, 1, 2, 1, 2][type], 1, 1, 0, sign + 1);
          k.front(0, 0, 0.057, 1.961, 0.769, 0xffffff, Fx.sign + sign);
          k.box(0, 0.871, -0.111, 4.397, 0.156, 0.512, shade);
          k.box(0, -0.873, 0.045, 4.367, 0.156, 0.337, shade);
          for (const a of [-1, 1]) {
            k.box(1.511 * a, 0, 0.023, 0.058, 1.691, 0.098, wood);
            lantern(k, 1.814 * a, 0.319, 0.219, 0xff844a, 0.147);
          }
        });
        k.front(0, 1.329, -0.555, 4.192, 1.811, 0xffffff, Fx.shop + [0, 1, 2, 1, 2][type]);
      });
      city.solid(p, q, cross ? 4.772 : 2.32, cross ? 2.32 : 4.772, 2.8);
      s.view.lamps.lamp(p + turn * 1.172, q + face * 1.172, 4.307, 0xffbf74, 0.357);
      if (type === 0 || type === 4)
        for (const d of [-1, 1])
          vapour.add(
            p + turn * 0.706 + 0.817 * d * face,
            type === 0 ? 1.368 : 1.52,
            q + face * 0.706 - 0.817 * d * turn,
            0.309,
            12,
            0.378,
            0.251,
          );
      s.detail(p, q, 62, (k) =>
        k.local(p, 0, q, angle, () => {
          k.local((j % 2) * 0.77 + 0.17, 0.069, -0.127, Math.PI, () =>
            person(k, 26207 + 14933 * j + side * 8203, "serve"),
          );
          for (let i = -2; i <= 2; i++) {
            const x = i * 0.8;
            k.box(x, 0.608, 1.06, 0.72, 0.664, 0.033, shade);
            if (i === 0) k.front(x, 0.613, 1.079, 0.679, 0.354, 0xffffe7, Fx.sign + sign);
            if (type === 0) {
              k.post(x, 1.16, 0.715, 0.158, 0.173, 0xffffff, Fx.paint, 10, 0.238);
              k.post(x, 1.334, 0.715, 0.224, 0.008, 0xbc5223, Fx.paint, 10);
              k.oval(x + 0.052, 1.365, 0.675, 0.126, 0.055, 0.144, cream);
              k.oval(x + 0.048, 1.394, 0.675, 0.064, 0.024, 0.066, 0xffab23);
              for (const n of [-1, 1])
                k.rod([x - 0.05, 1.299, 0.688], [x - 0.182 + n * 0.03, 1.68, 0.721], 0.011, wood, Fx.paint, 4);
            } else if (type === 4) {
              k.post(x, 1.163, 0.736, 0.166, 0.267, 0xf5d6ac, Fx.paint, 9, 0.197);
              k.post(x, 1.43, 0.736, 0.202, 0.036, cream);
              k.post(x, 1.466, 0.736, 0.014, 0.219, red);
              k.post(x, 1.221, 0.736, 0.192, 0.144, 0x7e493e);
            } else {
              k.box(x, 1.172, 0.696, 0.686, 0.034, 0.478, 0x453142);
              for (let n = 0; n < 4; n++) {
                const u = x + ((n % 2) - 0.5) * 0.29,
                  v = 0.58 + 0.223 * Math.floor(n / 2);
                if (type === 2) {
                  k.oval(u, 1.29, v, 0.191, 0.212, 0.197, n % 2 ? 0xff942f : 0xfa541a, Fx.paint, 7, 4);
                  k.oval(u + 0.018, 1.4, v, 0.083, 0.028, 0.053, 0x7bb653, Fx.paint, 5, 3);
                } else {
                  k.oval(
                    u,
                    1.248,
                    v,
                    0.224,
                    0.122,
                    0.168,
                    type === 1 ? cream : [0xb77338, 0xfdb885, 0xa3632c, 0xe17f52][n],
                    Fx.paint,
                    7,
                    4,
                    0,
                    0,
                    0,
                    0.76,
                  );
                  if (type === 1) k.oval(u, 1.31, v, 0.25, 0.071, 0.151, n % 2 ? 0xff8459 : 0xdd4331, Fx.paint, 6, 4);
                }
              }
            }
          }
          lantern(k, -2, 1.827, 1.042, 0xff9b47, 0.173);
        }),
      );
      if ((j + side + 3) % 3 === 0) {
        const px = p + turn * 1.812 - face * 0.946,
          pz = q + face * 1.812 + turn * 0.946;
        city.solid(px, pz, 0.46, 0.58, 1.7);
        s.detail(px, pz, 61, (k) =>
          k.local(px, 0, pz, angle + 0.041, () => person(k, 1271 + j * 3515 + side * 381, "stand")),
        );
      }
    }
  }
  vapour.finish(s);
  for (const i of [-2, -1, 1, 2]) {
    const c = (t: number): V => [x + (t - 0.5) * 10.572, 5.88 - 1.993 * Math.sin(Math.PI * t), z + i * 12.611];
    tube(k, c, 12, 0.028, iron);
    for (const d of [-1, 1])
      k.rod(
        c(d === 1 ? 1 : 0),
        [x + 5.743 * d, 6.141, z + i * 12.611 + Math.sign(i) * (Math.abs(i) === 1 ? 4.667 : -0.572)],
        0.054,
        iron,
        Fx.paint,
        6,
      );
    for (let j = 0; j < 11; j++) {
      const [x, y, z] = c((j + 0.5) / 11);
      lantern(k, x, y - 0.373, z, pick(rng, [0xff6344, 0xff9448, 0xffd56b, 0xff5252]), 0.23);
    }
  }
}
function studio(s: Scenery) {
  const { kit: k, city } = s,
    { x, z } = stage;
  ground(k, x, z + 9, 54, 50, 0.018, 0xb29998, Fx.tile);
  ground(k, x, z + 14, 21, 14, 0.028, 0x90635c, Fx.deck);
  k.local(x, 0, z, 0, () => {
    k.box(0, 0.596, 0, 21.9, 1.19, 9.33, slate, Fx.stone);
    k.box(0, 1.2, 0, 22, 0.151, 9.43, wood, Fx.deck);
    k.box(0, 5.11, -3.781, 19.1, 8.16, 0.656, 0x141836);
    k.front(0, 4.91, -3.438, 18.57, 6.39, 0x10152a, Fx.spectrum);
    k.box(0, 9.271, 0, 23.2, 0.386, 10.23, slate);
    k.box(0, 9.401, 0, 23.323, 0.103, 10.369, 0xff508b, Fx.neon);
    k.box(0, 9.83, 4.24, 10.7, 3.46, 0.41, slate);
    k.front(0, 9.871, 4.473, 10.32, 3.15, 0xffffff, Fx.sign + 24);
    k.box(0, 1.827, 2.127, 4.26, 1.11, 0.864, iron);
    k.front(0, 1.811, 2.59, 3.94, 0.932, 0xffffff, Fx.sign + 16);
    for (const side of [-1, 1]) {
      const tint = side < 0 ? 0xff398e : 0x34daef;
      k.box(side * 6.941, 0.686, 4.71, 7.463, 0.438, 0.13, 0x192739);
      for (let i = 0; i < 10; i++) k.box(side * (3.707 + i * 0.714), 0.685, 4.799, 0.543, 0.149, 0.094, tint, Fx.neon);
      for (const a of [-1, 1]) {
        k.post(10.38 * side, 1.248, a * 3.96, 0.168, 7.8, iron);
        k.post(9.589 * side, 1.248, a * 3.96, 0.168, 7.8, iron);
        for (let j = 0; j < 7; j++)
          k.box(
            9.983 * side,
            1.806 + j * 1.02,
            a * 3.96,
            1.311,
            0.077,
            0.081,
            cream,
            Fx.paint,
            0,
            0,
            j % 2 ? 0.913 : -0.913,
          );
      }
      k.box(side * 7.317, 3.33, 2.176, 2.864, 4.096, 2.235, 0x2a273a);
      for (const y of [2.4, 4.322]) {
        k.rod([side * 7.317, y, 3.289], [side * 7.317, y, 3.35], 0.932, iron, Fx.paint, 16);
        k.ring(side * 7.317, y, 3.354, 0.814, 0.044, tint, Fx.lamp, 16);
        k.rod([side * 7.317, y, 3.35], [side * 7.317, y, 3.493], 0.714, 0x282336, Fx.paint, 16, 0.238);
        k.oval(side * 7.317, y, 3.467, 0.422, 0.422, 0.211, 0x131324);
      }
      for (let j = 0; j < 6; j++) {
        k.box(side * (0.861 + j * 1.476), 8.877, 3.317, 0.748, 0.428, 0.732, iron);
        k.box(side * (0.861 + j * 1.476), 8.663, 3.317, 0.61, 0.074, 0.639, tint, Fx.neon);
      }
      k.post(side * 0.667, 2.381, 2.147, 0.333, 0.06, slate, Fx.paint, 18);
      k.post(side * 0.667, 2.44, 2.147, 0.099, 0.02, tint, Fx.lamp);
    }
  });
  city.solid(x, z, 22, 9.47, 9.54);
  const members: Mesh[] = [];
  const musician = new Kit();
  person(musician, 8454, "dj");
  const dj = s.view.mesh(musician);
  dj.position.set(x, 1.28, z + 1.423);
  dj.rotation.y = Math.PI;
  members.push(dj);
  for (const side of [-1, 1]) {
    const px = x + side * 20.041;
    k.box(px, 7.423, z - 4, 11.71, 14.86, 22.031, 0x536180, Fx.stone);
    k.box(px, 14.953, z - 4, 12.437, 0.574, 22.616, cream);
    k.front(px, 9.5, z + 7.04, 11.68, 10.58, cream, Fx.window + 18, 3, 3);
    k.front(px, 1.923, z + 7.056, 11.377, 3.812, cream, Fx.shop + (side < 0 ? 1 : 2), 2);
    k.box(px, 3.868, z + 7.672, 11.926, 0.234, 1.52, red);
    k.local(px - side * 5.871, 0, z - 4, (-side * Math.PI) / 2, () =>
      k.front(0, 7.536, 0, 21.63, 14.542, cream, Fx.window + 26, 5, 4),
    );
    k.post(px, 14.86, z - 1.692, 0.431, 18.98, slate, Fx.paint, 7, 0.134);
    for (let i = 0; i < 4; i++) {
      k.post(px, 16.126 + i * 3.35, z - 1.692, 1.694 - i * 0.31, 0.213, cream);
      k.post(px, 17.11 + i * 3.35, z - 1.692, 0.538, 0.557, red);
    }
    k.post(px, 33.794, z - 1.692, 0.261, 0.469, 0xf34429, Fx.neon);
    city.solid(px, z - 4, 11.766, 22.12, 15);
    for (let j = 0; j < 3; j++) {
      const pz = z + 12 + j * 5.278;
      foliage(k, px, 0.018, pz, 6.46, 342 + j, true);
      city.solid(px, pz, 0.58, 0.58, 5.21);
      bench(k, px - side * 2.412, 0.028, pz, (-side * Math.PI) / 2);
      city.solid(px - side * 2.412, pz, 0.791, 2.327, 1.056);
    }
  }
  const spinner = radioCourt(s);
  const rng = dice(2187);
  for (let i = 0; i < 14; i++) {
    const side = i % 2 === 0 ? 1 : -1;
    const xx = x + side * (2.908 + rng() * 6),
      zz = z + 7 + (i >> 1) * 1.445;
    const angle = 0.47 * (rng() - 0.5) + side * 0.382;
    person(musician, 373 + i * 7919, "stand");
    const dancer = s.view.mesh(musician);
    dancer.position.set(xx, 0.029, zz);
    dancer.rotation.y = angle;
    members.push(dancer);
    city.solid(xx, zz, 0.488, 0.512, 1.827);
  }
  return (time: number) => {
    const cam = s.view.camera.position;
    const close = Math.hypot(cam.x - x, cam.z - z) < 88;
    spinner(time, Math.hypot(cam.x - x, cam.z - z) < 228);
    const sound = 0.283 + 0.807 * s.view.light.bands.value[1];
    members.forEach((d, i) => {
      d.visible = close;
      if (!close) return;
      const beat = Math.sin(time * 5.84 + i * 4.76);
      d.rotation.x = 0.039 * sound * Math.cos(time * 5.84 + i * 0.381);
      d.rotation.z = beat * sound * 0.092;
      d.position.y = (i === 0 ? 1.28 : 0.029) + sound * (0.5 + 0.5 * beat) * 0.118;
    });
  };
}
export function squares(s: Scenery) {
  const shows: Array<(t: number, p: Point) => void> = [];
  for (const b of s.city.blocks) {
    if (b.kind === "lantern") market(s, b);
    if (b.kind === "garden") skyGarden(s, b);
    if (b.kind === "park") shows.push(cloverPark(s, b));
    if (b.kind === "shrine") windShrine(s, b);
    if (b.kind === "plaza") shows.push(echoPlaza(s, b));
    if (b.kind === "studio") shows.push(studio(s));
    if (b.kind === "stadium") shows.push(cityFC(s, b));
    s.flush(1135);
  }
  skyDeck(s);
  flowerHills(s);
  footways(s);
  shows.push(canalFalls(s), canalWalk(s), belvedere(s));
  return (t: number, p: Point) => {
    for (const update of shows) update(t, p);
  };
}
