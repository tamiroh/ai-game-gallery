import { Fx, type Kit, type V } from "./kit";
import { TAU } from "./map";
const { cos, sin, PI } = Math;
const dark = 0x24223a,
  sun = 0xffb634,
  white = 0xfff3da;

export function gameBall(k: Kit, r: number, c = 0xff6d24, n = 20) {
  k.oval(0, 0, 0, r * 2, r * 2, r * 2, c, Fx.rubber, n, n * 0.5);
  const p = (i: number, j: number): V => {
    const a = (i * TAU) / n;
    if (j === 0) return [cos(a) * r, 0, sin(a) * r];
    if (j === 1) return [0, sin(a) * r, cos(a) * r];
    const x = (j === 2 ? -1 : 1) * (0.108 + 0.399 * cos(a) ** 2),
      d = Math.sqrt(1 - x * x);
    return [r * x, r * sin(a) * d, r * cos(a) * d];
  };
  for (let j = 0; j < 4; j++) {
    for (let i = 0; i < n; i++) {
      k.rod(p(i, j), p(i + 1, j), 0.024 * r, dark, Fx.rubber, 5, 0.024 * r, false);
    }
  }
}

export function shoe(k: Kit, c: number, lace: number, side = 1) {
  k.oval(0.013, 0.025, 0, 0.367, 0.051, 0.144, dark, Fx.rubber, 12, 6, 0, 0, 0.017, 0.53);
  k.oval(0.016, 0.048, 0, 0.368, 0.039, 0.151, white, Fx.rubber, 14, 6, 0, 0, 0.022, 0.52);
  k.oval(0.014, 0.091, 0, 0.354, 0.084, 0.141, c, Fx.satin, 12, 6, 0, 0, -0.043, 0.635);
  k.oval(-0.063, 0.119, 0, 0.208, 0.143, 0.142, c, Fx.satin, 12, 6, 0, 0, -0.313, 0.541);
  k.oval(-0.09, 0.179, 0, 0.134, 0.037, 0.141, lace, Fx.rubber, 10, 5, 0, 0, -0.082, 0.592);
  k.oval(-0.091, 0.197, 0, 0.104, 0.024, 0.09, dark, Fx.rubber, 10, 5);
  k.oval(0.114, 0.118, 0, 0.136, 0.027, 0.128, white, Fx.rubber, 10, 6, 0, 0, -0.041);
  k.oval(-0.077, 0.114, 0.066 * side, 0.068, 0.068, 0.019, lace, Fx.lacquer, 9, 5);
  k.oval(-0.077, 0.114, 0.074 * side, 0.037, 0.037, 0.012, sun, Fx.chrome, 7, 4);
  for (let i = 0; i < 4; i++) {
    const x = 0.073 - 0.0233 * i;
    k.rod([x - 0.022, 0.135 + 0.014 * i, -0.053], [x, 0.123 + 0.014 * i, 0.053], 0.007, white, Fx.satin, 6);
  }
  k.rod([-0.146, 0.059, 0.075 * side], [-0.044, 0.061, 0.075 * side], 0.009, lace, Fx.rubber, 6);
}

export function rack(k: Kit) {
  for (const d of [-1, 1]) {
    const x = 0.892 * d;
    k.rod([x, 0.162, -0.235], [x, 0.162, 0.227], 0.04, dark, Fx.chrome, 6);
    k.post(x, 0.117, 0, 0.046, 1.197, dark, Fx.chrome, 7);
    k.oval(x, 1.292, 0, 0.108, 0.112, 0.109, sun, Fx.paint, 8, 5);
    for (const f of [-1, 1]) {
      k.box(x, 0.115, 0.191 * f, 0.082, 0.098, 0.079, dark, Fx.chrome);
      k.rod([x - 0.042, 0.063, 0.207 * f], [x + 0.042, 0.063, 0.207 * f], 0.063, dark, Fx.rubber, 9);
    }
  }
  for (let j = 0; j < 3; j++) {
    const y = 0.353 + 0.37 * j;
    for (const d of [-1, 1]) {
      k.rod([-0.91, y, d * 0.107], [0.91, y, d * 0.107], 0.023, white, Fx.chrome, 6);
      k.rod([d * 0.899, y, -0.137], [d * 0.899, y, 0.137], 0.033, dark, Fx.chrome, 6);
    }
    for (let i = -2; i <= 2; i++)
      k.local(0.332 * i, y + 0.129, 0, PI * 0.134 * (i + 3 * j), () =>
        gameBall(k, 0.143, j === 1 && i === 2 ? 0x2495be : 0xf26a2a, 14),
      );
  }
}
