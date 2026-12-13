import { Fx, type Kit, type V } from "./kit";
import { TAU } from "./map";
import { cream } from "./scenery";
const { sin, cos } = Math;
const dark = 0x29152b,
  brass = 0xde9c2e,
  red = 0xb32c31,
  wood = 0x6c2d1a;
export function strings(k: Kit, small: boolean) {
  const w = small ? 0.173 : 0.258,
    h = small ? 0.134 : 0.201;
  const d = small ? 0.078 : 0.111;
  const length = small ? 0.421 : 0.689;
  const head = small ? 0.12 : 0.159;
  const holes = small ? 0.039 : 0.052;
  const body = (p: number, z: number, r = 1): V => {
    const a = p * TAU;
    const waist = small ? 1 + 0.27 * cos(a) : 1 - 0.272 * cos(4 * a) - 0.119 * cos(2 * a) + 0.169 * cos(a);
    return [r * w * cos(a), r * h * sin(a) * waist, z];
  };
  const top = small ? 0xed8b23 : 0xe8ab61;
  for (let j = 0; j < 64; j++) {
    const a = j / 64,
      b = (j + 1) / 64;
    k.quad(body(a, 0), body(b, 0), body(b, d), body(a, d), wood, Fx.lacquer);
    k.tri([0, 0, 0.002], body(b, 0, 0.934), body(a, 0, 0.934), top, Fx.deck);
    k.quad(body(a, 0), body(a, 0, 0.941), body(b, 0, 0.941), body(b, 0), cream, Fx.lacquer);
    k.tri([0, 0, d], body(a, d), body(b, d), wood, Fx.paint);
    if (j % 2 === 0)
      k.rod(body(a, -0.002, 0.923), body(a + 1 / 32, -0.002, 0.923), 0.0027, wood, Fx.lacquer, 4, 0.0027, false);
  }
  const u = -w * 0.344;
  for (const [r, c, z] of [
    [1.31, dark, -0.003],
    [1.242, brass, -0.004],
    [1.15, cream, -0.005],
    [1, 0x130e1b, -0.006],
  ]) {
    k.rod([u, 0, 0], [u, 0, z], holes * r, c, Fx.paint, 32);
  }
  const nut = small ? 0.046 : 0.063;
  k.box(w * 0.458, 0, -0.013, 0.034, nut * 1.887, 0.024, wood);
  k.box(w * 0.42, 0, -0.028, 0.008, nut * 1.559, 0.012, cream);
  k.box(-length * 0.5 - w * 0.42, 0, 0.032, length - w * 0.831, nut, 0.052, wood, Fx.deck);
  k.box(-length * 0.5 - w * 0.347, 0, -0.004, length - w * 0.694, nut, 0.017, dark);
  for (let j = 0; j < 20; j++) {
    const x = -length + 0.023 + (length - w * 0.843 - 0.021) * (1 - 2 ** (-j / 13)) * 1.543;
    k.box(x, 0, -0.016, 0.0037, nut, 0.003, 0xc9a475, Fx.chrome);
    if ([3, 5, 7, 12, 15].includes(j)) k.oval(x - 0.016, 0.008, -0.017, 0.008, 0.009, 0.003, cream, Fx.porcelain, 7, 5);
  }
  k.box(-length + 0.019, 0, -0.012, 0.011, nut + 0.009, 0.017, cream);
  k.oval(-length - head * 0.39, 0, 0.016, head * 1.212, nut * 1.532, 0.063, wood, Fx.lacquer, 12, 8, 0, 0, 0, 0.631);
  for (let side = -1; side <= 1; side += 2)
    for (let i = 0; i < (small ? 4 : 3); i++) {
      const x = -length - 0.022 - head * (small ? 0.194 : 0.264) * i;
      k.rod([x, side * nut * 0.56, 0.019], [x, side * nut * 0.87, 0.019], 0.004, brass, Fx.chrome, 6);
      k.oval(x, side * nut * 0.907, 0.022, 0.017, 0.023, 0.016, cream, Fx.lacquer, 7, 4);
    }
  const n = small ? 4 : 6;
  for (let j = 0; j < n; j++) {
    const y = nut * (j / (n - 1) - 0.5);
    k.rod(
      [-length, y * 0.729, -0.023],
      [w * 0.476, y, -0.035],
      0.0014,
      j % 2 === 0 ? cream : brass,
      Fx.chrome,
      4,
      0.0014,
      false,
    );
  }
}
export function accordionKeys(k: Kit) {
  k.oval(0, 0, 0, 0.239, 0.492, 0.261, red, Fx.lacquer, 11, 9, 0, 0, 0, 0.32);
  k.box(0.078, 0.014, -0.126, 0.111, 0.468, 0.031, dark);
  for (let j = 0; j < 18; j++) {
    const y = 0.228 - j * 0.0257;
    k.box(0.079, y, -0.158, 0.129, 0.0237, 0.042, cream, Fx.porcelain);
    if (j < 17 && j % 7 !== 2 && j % 7 !== 6) k.box(0.045, y - 0.012, -0.189, 0.083, 0.014, 0.027, dark, Fx.lacquer);
  }
  for (let j = -4; j <= 4; j++) {
    k.box(-0.053, j * 0.039, -0.129, 0.113, 0.029, 0.021, brass, Fx.chrome);
    k.box(-0.053, j * 0.039, -0.142, 0.076, 0.017, 0.008, dark, Fx.mesh);
  }
  for (const d of [-1, 1]) k.box(0, d * 0.223, 0, 0.23, 0.013, 0.263, cream);
}
export function accordionBass(k: Kit) {
  k.oval(0, 0, 0, 0.164, 0.473, 0.262, red, Fx.lacquer, 11, 9, 0, 0, 0, 0.324);
  for (let j = -5; j <= 5; j++)
    for (let i = 0; i < 3; i++) {
      k.oval(
        -0.04 + i * 0.037,
        j * 0.029 - 0.009 * i,
        -0.131,
        0.019,
        0.018,
        0.023,
        i === 1 ? brass : cream,
        Fx.porcelain,
        7,
        4,
      );
    }
  for (const s of [-1, 1]) k.box(0, s * 0.216, 0, 0.154, 0.013, 0.254, cream);
  k.box(-0.114, -0.041, -0.039, 0.022, 0.174, 0.351, wood, Fx.paint, 0.287);
}
export function bellows(k: Kit) {
  k.box(0.5, 0, 0, 1, 0.374, 0.219, dark);
  for (let i = 0; i < 17; i++) {
    k.box((i + 0.5) / 17, 0, 0, 0.031, 0.421, 0.247, i % 3 ? cream : brass, Fx.paint);
    k.box((i + 0.5) / 17, 0, -0.119, 0.023, 0.214, 0.011, 0xe29a72);
  }
}
