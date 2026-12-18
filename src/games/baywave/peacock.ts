import { type Grounds } from "./grounds";
import { Fx, Kit, tone, type V } from "./kit";
import { TAU, smooth } from "./map";
import { flourish } from "./iris-cycle";
import { plumage } from "./plumage";

const { PI, sin, cos } = Math;
const gold = 0xf9ad3e,
  navy = 0x171c4b,
  azure = 0x186ad1,
  aqua = 0x17c8c1,
  jade = 0x148871;
const white = 0xffedce,
  lemon = 0xffd372;
function head(k: Kit) {
  k.oval(0, 0.27, 0, 1.371, 1.329, 1.658, azure, Fx.lacquer, 24, 16, -0.074);
  k.oval(0, 0.621, -0.093, 1.286, 0.839, 1.446, aqua, Fx.lacquer, 24, 12, -0.174);
  k.oval(0, 0.398, 0.109, 1.416, 0.537, 1.372, navy, Fx.lacquer, 24, 11);
  k.oval(0, 0.018, 0.233, 1.147, 0.742, 1.132, 0x2145ad, Fx.lacquer, 18, 10);
  k.rod([0, 0.19, 0.61], [0, 0.078, 1.336], 0.282, gold, Fx.chrome, 12, 0.021);
  k.rod([0, 0.107, 0.642], [0, 0.04, 1.281], 0.179, 0xa64d28, Fx.bronze, 10, 0.017);
  k.rod([0, 0.221, 0.616], [0, 0.115, 1.307], 0.207, lemon, Fx.lamp, 10, 0.016);
  for (const d of [-1, 1]) {
    k.local(0.559 * d, 0.428, 0.219, d * 0.98, () => {
      k.oval(0, 0, 0.016, 0.823, 0.429, 0.197, white, Fx.marble, 19, 10, 0, 0, 0.114 * d);
      k.oval(-d * 0.051, -0.017, 0.119, 0.387, 0.366, 0.119, gold, Fx.chrome, 14, 7);
      k.oval(-d * 0.051, -0.008, 0.162, 0.331, 0.324, 0.12, navy, Fx.lacquer, 16, 9);
      k.oval(-d * 0.099, 0.049, 0.218, 0.101, 0.111, 0.052, white, Fx.lamp, 10, 5);
      k.oval(-d * 0.023, -0.079, 0.224, 0.034, 0.034, 0.022, white, Fx.lamp, 7, 4);
      k.rod([-0.31 * d, -0.226, 0.021], [0.449 * d, -0.182, -0.086], 0.017, gold, Fx.chrome, 6, 0.036);
      k.oval(d * 0.109, -0.31, -0.04, 0.517, 0.098, 0.131, white, Fx.marble, 12, 6, 0, 0, 0.212 * d);
    });
    k.oval(d * 0.134, 0.313, 0.98, 0.063, 0.084, 0.042, 0x753328, Fx.paint, 9, 5, -0.116);
  }
  for (let i = -3; i <= 3; i++) {
    const x = i * 0.194,
      y = 1.815 - i * i * 0.033,
      z = -0.523 + 0.028 * i * i;
    k.rod([i * 0.062, 0.83, -0.184], [x, y, z], 0.027, gold, Fx.chrome, 8, 0.018);
    k.oval(x, y, z, 0.224, 0.399, 0.201, gold, Fx.chrome, 10, 6, -0.198, 0, -0.197 * i);
    k.oval(x, y, z + 0.071, 0.171, 0.292, 0.147, i % 2 ? azure : jade, Fx.facet, 10, 7, -0.177, 0, -0.197 * i);
    k.oval(x, y + 0.057, z + 0.13, 0.081, 0.126, 0.058, 0x65fff8, Fx.lamp, 8, 5);
  }
}

function torso(k: Kit) {
  k.oval(0, 3.129, 0.533, 2.519, 2.147, 3.412, navy, Fx.lacquer, 28, 16, -0.201);
  k.oval(0, 3.031, 1.069, 2.465, 2.356, 2.678, 0x154fc6, Fx.lacquer, 28, 16, -0.062);
  k.oval(0, 3.368, 0.334, 2.416, 1.954, 3.272, jade, Fx.lacquer, 24, 14, -0.118);
  const neck = (u: number, v: number): V => {
    const a = u * TAU,
      w = 0.433 + 0.364 * (1 - v) ** 2 + 0.107 * cos(2 * PI * v);
    return [w * sin(a), 3.319 + 2.317 * v, 1.727 + 0.28 * v + 0.216 * sin(v * TAU) + w * cos(a)];
  };
  k.sheet(32, 25, neck, (u, v) => tone(Math.abs(u - 0.5) < 0.178 ? jade : azure, 0.813 + v * 0.32), Fx.lacquer, 1);
  for (let j = 0; j < 4; j++) {
    const f = (u: number, v: number): V => {
      const [x, y, z] = neck(u, 0.217 + 0.049 * j + 0.013 * v - 0.063 * cos(TAU * u));
      return [x * 1.031, y, z + 0.028 * cos(TAU * u)];
    };
    k.sheet(28, 1, f, () => (j === 2 ? aqua : gold), j === 2 ? Fx.lamp : Fx.chrome, 1);
  }
  for (const d of [-1, 1]) {
    k.oval(d * 1.065, 3.201, 0.37, 1.05, 1.774, 2.942, 0x127667, Fx.lacquer, 22, 14, -0.184, 0, 0.114 * d);
    for (let j = 0; j <= 6; j++) {
      const t = j / 6;
      const x = d * (1.244 + 0.193 * sin(t * PI)),
        y = 2.714 + t * 0.84,
        z = -0.634 + 0.653 * t;
      k.oval(
        x,
        y,
        z,
        0.369,
        0.489,
        2.006,
        j % 2 ? gold : jade,
        j % 2 ? Fx.chrome : Fx.lacquer,
        14,
        7,
        -0.142 - t * 0.26,
        -0.048 * d,
      );
      k.oval(
        x + d * 0.078,
        y + 0.037,
        z,
        0.239,
        0.38,
        1.991,
        j % 2 ? 0x23b8bf : 0x154b96,
        Fx.lacquer,
        10,
        6,
        -0.142 - t * 0.26,
        -0.048 * d,
      );
    }
    for (let i = 0; i < 4; i++)
      for (let j = 0; j <= 4 - i; j++) {
        const p = i + 0.127 * j,
          u = j / 5;
        const x = d * (1.383 - 0.142 * i + 0.112 * sin(u * PI)),
          z = 0.594 + 0.217 * j + 0.145 * i;
        k.oval(x, 3.657 - p * 0.206, z, 0.354, 0.186, 0.481, gold, Fx.chrome, 10, 6, -0.468, 0.113 * d, 0.216 * d);
        k.oval(
          x + d * 0.062,
          3.698 - p * 0.206,
          z,
          0.286,
          0.177,
          0.42,
          j % 2 ? jade : aqua,
          Fx.lacquer,
          10,
          6,
          -0.461,
          0.118 * d,
          0.233 * d,
        );
      }
    k.local(d * 0.427, 0, 0.373, 0, () => {
      k.rod([0, 2.513, 0.743], [0, 1.884, -0.136], 0.159, 0xa86231, Fx.bronze, 10, 0.111);
      k.oval(0, 1.874, -0.121, 0.317, 0.303, 0.331, gold, Fx.chrome, 10, 7);
      k.rod([0, 1.869, -0.121], [0, 1.042, 0.116], 0.112, gold, Fx.chrome, 12, 0.126);
      for (let j = -1; j <= 1; j++)
        k.rod([0, 1.091, 0.073], [j * 0.383, 0.952, 0.876 - 0.227 * j * j], 0.091, gold, Fx.chrome, 8, 0.024);
      k.rod([0, 1.121, 0.041], [0, 0.931, -0.388], 0.096, gold, Fx.chrome, 7, 0.022);
    });
  }
  for (let j = 0; j < 4; j++)
    for (let i = -4 + (j % 2); i <= 4; i += 2) {
      const a = i * 0.222;
      const y = 2.417 + j * 0.237 - 0.021 * i * i;
      const r = Math.sqrt(Math.max(0.023, 1 - ((y - 3.031) / 1.178) ** 2));
      k.local(1.233 * r * sin(a), y, 1.077 + 1.362 * r * cos(a), a, () => {
        k.oval(0, 0, 0, 0.627, 0.426, 0.103, 0x15609d, Fx.lacquer, 12, 6);
        k.oval(0, -0.049, 0.037, 0.358, 0.117, 0.065, j % 2 ? 0x24a4bc : aqua, Fx.chrome, 9, 4);
      });
    }
  k.local(0, 3.557, 2.776, 0, () => {
    k.rod([0, 0.074, -0.016], [0, 0.247, -0.018], 0.034, gold, Fx.chrome);
    k.ring(0, 0, 0, 0.212, 0.032, gold, Fx.chrome, 20);
    k.oval(0, 0, 0, 0.364, 0.409, 0.236, 0xf73869, Fx.facet, 13, 8);
  });
}

export function peacock(g: Grounds) {
  const k = new Kit();
  head(k);
  const crown = g.s.view.mesh(k);
  crown.position.set(g.x, 5.596, g.z + 2.014);
  g.draw(torso);
  const fan = plumage(g);
  return (time: number) => {
    fan(time);
    crown.visible = crown.position.distanceToSquared(g.s.view.camera.position) < 429 ** 2;
    if (!crown.visible) return;
    const pulse = flourish(time);
    const nod = smooth(0.683, 0.998, cos(time * PI * 0.5));
    const swing = sin((time * PI) / 8 - 0.5);
    crown.rotation.set(
      0.074 + nod * 0.241 - 0.138 * pulse.rise,
      0.348 + 0.772 * swing,
      0.184 * sin((time * PI) / 4),
      "YXZ",
    );
  };
}
