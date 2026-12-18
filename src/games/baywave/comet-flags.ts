import type { Grounds } from "./grounds";
import { Fx, type Kit, type V } from "./kit";
import { paint } from "./comet-floor";
import { comet } from "./coast-walk";
import { raisedLetters } from "./raised-letters";
import { numberPlate } from "./speedway";
import { star } from "./postcard";

const { PI, sin, cos } = Math;
const { cream, navy, brass, gold, red, silver } = paint;
function checker(k: Kit, from: number, w: number) {
  const top = 6.872;
  const point = (s: number, t: number): V => {
    const q = s / 12;
    return [from + q * w, top - t * 0.343 - 0.388 * sin(q * PI), 0.136 + 0.073 * sin(s * 1.038 + 0.33 * t)];
  };
  for (let i = 0; i < 12; i++) {
    k.rod(point(i, 0), point(i + 1, 0), 0.046, brass, Fx.chrome, 6);
    for (let j = 0; j < 3; j++)
      k.quad(point(i, j), point(i, j + 1), point(i + 1, j + 1), point(i + 1, j), (i + j) % 2 ? cream : navy, Fx.paint);
  }
}
function wheel(k: Kit) {
  for (const d of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      const y = 0.144 * i;
      k.box(d * (0.667 + 0.035 * i), y + 0.074, 0, 0.521 + i * 0.154, 0.106, 0.05, cream, Fx.lacquer, 0, 0, d * 0.27);
    }
  }
  k.rod([0, 0, -0.034], [0, 0, 0.066], 0.551, navy, Fx.lacquer, 24);
  for (let i = 0; i < 8; i++) {
    const a = i * PI * 0.25;
    k.rod([0, 0, 0.082], [sin(a) * 0.472, cos(a) * 0.472, 0.082], 0.025, silver, Fx.chrome, 6);
  }
  k.ring(0, 0, 0.091, 0.447, 0.039, cream, Fx.chrome, 24);
  k.rod([0, 0, 0.064], [0, 0, 0.117], 0.314, red, Fx.lacquer, 21);
  star(k, 0, 0, 0.13, 0.252, gold, Fx.lamp, 5);
}
function crest(k: Kit, c: number, date: number) {
  for (const d of [-1, 1]) {
    k.post(d * 1.017, 6.887, 0, 0.053, 1.241, navy, Fx.chrome, 6);
    k.oval(d * 1.851, 6.971, 0, 0.216, 0.22, 0.216, brass, Fx.chrome);
  }
  k.rod([-1.791, 6.971, 0], [1.791, 6.971, 0], 0.084, brass, Fx.chrome, 9);
  k.box(0, 5.585, 0, 3.048, 2.864, 0.063, c, Fx.paint);
  for (const d of [-1, 1]) {
    k.box(d * 1.331, 5.581, 0, 0.093, 2.767, 0.071, gold, Fx.lacquer);
    k.tri([d * 1.524, 4.16, 0], [0, 4.16, 0], [0, 3.533, 0], c, Fx.paint);
    k.rod([1.524 * d, 4.152, 0], [0, 3.533, 0], 0.058, brass, Fx.chrome, 7);
  }
  for (const angle of [0, PI])
    k.local(0, 0, 0, angle, () => {
      raisedLetters(k, "HIBIKI", 0, 6.498, 0.054, 0.322, cream, 1.091, Fx.lamp);
      k.local(0, 5.438, 0.073, 0, () => wheel(k));
      numberPlate(k, date, 0, 4.444, 0.061, 0.499, cream, Fx.lamp);
    });
  for (const d of [-1, 1]) {
    checker(k, d * 1.558, d * 4.133);
    k.post(d * 5.699, 6.807, 0, 0.041, 1.164, brass, Fx.chrome, 6);
  }
}

export function pennants(g: Grounds, dx: number, dz: number, c: number, date: number) {
  const x = dx * (comet.rx - 1.311),
    z = dz * (comet.gallery - 0.677);
  g.detail(x, z, 159, (k) => crest(k, c, date), -dx * PI * 0.5);
  const a = dx * 9.437,
    b = dz * 25.28;
  const yaw = dz > 0 ? PI : 0;
  g.seat(a, b, yaw);
  if (dx === dz || dx > 0) g.sitter(a + dx * 0.482, b, yaw);
  g.detail(
    a,
    b,
    118,
    (k) => {
      for (const s of [-1, 1]) {
        k.post(s * 1.563, 0, 0, 0.331, 0.836, navy, Fx.lacquer, 12, 0.452);
        k.post(s * 1.563, 0.771, 0, 0.464, 0.106, brass, Fx.chrome, 14);
        k.post(s * 1.563, 0.87, 0, 0.386, 0.476, 0x45733d, Fx.leaf, 10, 0.287);
        for (let i = 0; i < 8; i++)
          k.oval(
            s * 1.561 + 0.192 * sin(i * 2.488),
            1.166 + i * 0.108,
            0.204 * cos(i * 2.488),
            0.374,
            0.656,
            0.36,
            i % 2 ? 0x559538 : 0x2b7846,
            Fx.leaf,
            7,
            5,
            0.399 * cos(i),
            0,
            0.619 * sin(i),
          );
      }
    },
    yaw,
  );
  for (const d of [-1, 1]) g.solid(a + d * 1.561, b, 0.852, 0.851, 2.057);
  g.lamp(a, b, 8.462, 0xffad5a, 0.344);
}
export function visitors(g: Grounds) {
  g.guest(-5.817, -19.863, 2.536, 0.042, "camera");
  g.guest(5.916, -9.595, -0.587, 0.042, "admire");
  g.guest(11.52, -19.782, 2.839);
  g.guest(-5.867, 19.77, 0.796);
  g.guest(-6.893, 19.915, 0.52, 0.04, "admire");
  g.guest(10.729, 19.976, 0.155, 0.04, "camera");
  g.guest(6.182, 6.416, 1.064, 0.052, "admire");
  g.guest(-10.689, -6.56, -0.169, 0.042);
}
