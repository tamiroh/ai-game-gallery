import { Fx, type Kit, tone, type V } from "./kit";
import { dice } from "./map";
import { bream, cloud, soda, snow } from "./stall-icons";
import { Menu } from "./summer-menu";

const iron = 0x2b2230,
  silver = 0xaebcb8,
  caramel = 0x8d3921,
  orange = 0xd57524,
  egg = 0xffe09c,
  pale = 0xfff7dd,
  green = 0x65943d,
  pink = 0xff6175,
  red = 0xdd2433;
const syrup = [0x5ae0c1, 0xff708b, 0x77c7ff, 0xffb62c, 0xae8ce8];
function grill(k: Kit, x: number, w: number) {
  k.box(x, 1.107, 0.801, w, 0.079, 0.869, silver, Fx.chrome);
  k.box(x, 1.161, 0.797, w - 0.025, 0.053, 0.842, iron, Fx.rubber);
  k.box(x, 1.207, 0.374, w - 0.025, 0.131, 0.039, iron);
  for (const d of [-1, 1]) k.box(x + d * (w * 0.5 - 0.026), 1.196, 0.8, 0.037, 0.106, 0.847, iron);
}
function corn(k: Kit) {
  for (const d of [-1, 1]) {
    grill(k, 0.979 * d, 1.889);
    for (let j = -3; j <= 3; j++) {
      const x = d * 0.979 + 0.243 * j;
      k.rod([x, 1.274, 0.428], [x, 1.274, 1.325], 0.019, egg, Fx.woodgrain, 6);
      k.rod([x, 1.274, 0.501], [x, 1.274, 1.094], 0.093, orange, Fx.paint, 8);
      for (let i = 0; i < 8; i++) {
        const z = 0.507 + i * 0.073;
        k.rod(
          [x, 1.274, z],
          [x, 1.274, z + 0.059],
          0.099,
          (i * j + d) % 5 === 0 ? 0xff9e36 : 0xffda3a,
          Fx.paint,
          8,
          0.099,
          false,
        );
        if ((i + 2 * j) % 4 === 1) k.box(x, 1.372, z + 0.034, 0.071, 0.013, 0.04, caramel);
      }
    }
  }
}
function shaved(k: Kit) {
  for (let i = 0; i < 5; i++) {
    const x = (i - 2) * 0.793;
    snow(k, x, 1.076, 0.882, 0.496, syrup[i]);
    k.post(x - 0.277, 1.076, 0.57, 0.078, 0.298, syrup[i], Fx.lacquer, 8);
    k.post(x - 0.277, 1.36, 0.57, 0.051, 0.107, pale, Fx.paint, 8, 0.016);
  }
}
function tank(k: Kit) {
  k.box(0, 1.151, 0.811, 4.078, 0.167, 0.998, red, Fx.lacquer);
  k.flat(0, 1.241, 0.811, 3.963, 0.918, 0x3fbfcd, Fx.lacquer);
  for (const d of [-1, 1]) {
    k.box(0, 1.241, 0.811 + d * 0.483, 4.111, 0.079, 0.073, 0xff6c2a, Fx.lacquer);
    k.box(d * 2.016, 1.241, 0.811, 0.079, 0.079, 0.996, 0xff6c2a, Fx.lacquer);
    k.post(d * 2.205, 1.074, 0.835, 0.14, 0.242, 0x1577ad, Fx.lacquer, 9, 0.163);
    for (const j of [-1, 1]) {
      const x = (2.19 + 0.117 * j) * d;
      const z = 0.829 + 0.143 * j;
      k.rod([d * 2.191, 1.202, 0.831], [x, 1.495, z], 0.021, pale, Fx.paint, 6);
      k.ring(x, 1.576 + 0.064 * j, z, 0.117, 0.018, j < 0 ? red : 0xffbf46, Fx.lacquer, 12);
      k.rod([x, 1.576 + 0.064 * j, z - 0.007], [x, 1.576 + 0.064 * j, z + 0.007], 0.111, pale, Fx.paint, 12);
    }
  }
}
function octopus(k: Kit) {
  for (let i = 0; i < 5; i++) {
    const x = (i - 2) * 0.823;
    grill(k, x, 0.779);
    for (let j = 0; j < 9; j++) {
      const u = x + ((j % 3) - 1) * 0.234;
      const v = 0.821 + (Math.floor(j / 3) - 1) * 0.245;
      k.oval(u, 1.217, v, 0.203, 0.193, 0.204, orange, Fx.paint, 7, 5);
      k.oval(u, 1.281, v, 0.169, 0.081, 0.147, caramel, Fx.lacquer, 6, 4);
      k.box(u, 1.318, v, 0.154, 0.019, 0.035, pale, Fx.paint, 0, j * 2.13);
      k.box(u - 0.014, 1.331, v + 0.013, 0.041, 0.013, 0.047, j % 5 ? green : pink, Fx.paint, 0, j * 1.23);
    }
  }
}
function pancakes(k: Kit) {
  for (const d of [-1, 1]) {
    grill(k, d * 1.031, 1.991);
    for (let j = 0; j < 6; j++) {
      const x = 1.031 * d + ((j % 3) - 1) * 0.619,
        z = 0.812 + (j < 3 ? -0.191 : 0.191);
      k.local(x, 1.259, z, d * 0.04, () => k.pitch(0, -1.57, () => bream(k, 0, 0, 0, 0.328, true)));
    }
    for (const j of [-1, 0, 1]) {
      const x = 1.031 * d + j * 0.621;
      k.local(x, 1.37, 0.41, 0, () =>
        k.pitch(0, -1.21, () => {
          k.box(0, 0, 0, 0.606, 0.057, 0.421, iron);
          k.oval(0.024, 0.022, 0, 0.431, 0.058, 0.319, 0x705443, Fx.chrome, 7, 4);
          k.box(-0.189, 0.034, 0, 0.177, 0.016, 0.166, 0x705443, Fx.chrome, 0, 0.784);
        }),
      );
    }
  }
}
function drinks(k: Kit) {
  const r = dice(774);
  for (const d of [1, -1]) {
    const x = d * 1.052;
    k.box(x, 1.148, 0.821, 2.023, 0.161, 0.924, 0x148eac, Fx.lacquer);
    k.box(x, 1.223, 0.821, 2.046, 0.064, 0.955, pale);
    k.flat(x, 1.256, 0.821, 1.94, 0.876, 0x63daea, Fx.lacquer);
    for (let j = 0; j < 10; j++) {
      soda(
        k,
        x + ((j % 5) - 2) * 0.357,
        1.21,
        0.824 + (j < 5 ? -0.221 : 0.167),
        0.435 + r() * 0.088,
        d === 1 ? 0x52ece5 : 0x49bff2,
      );
    }
    for (let j = 0; j < 50; j++) {
      k.box(
        x + (r() - 0.5) * 1.829,
        1.262,
        0.821 + (r() - 0.5) * 0.721,
        0.092,
        0.097,
        0.104,
        j % 2 ? 0xaaedfa : 0xcbf7ff,
        Fx.lacquer,
        j * 0.36,
        j * 0.112,
      );
    }
  }
}
function yakisoba(k: Kit) {
  const r = dice(9961);
  grill(k, 0, 3.722);
  for (const d of [-1, 1]) {
    const x = d * 0.926;
    k.oval(x, 1.221, 0.814, 1.241, 0.271, 0.719, 0xad5323, Fx.paint, 13, 7);
    for (let j = 0; j < 18; j++) {
      const a = r() * 6.283,
        dist = 0.274 + 0.523 * r(),
        phase = r() * 6.283;
      const noodle = (v: number): V => {
        const h = a + v * 2.693,
          b = dist + 0.152 * Math.sin(v * 8.51 + phase);
        const y = 1.239 + 0.155 * Math.sqrt(1 - b * b) + 0.014 * Math.sin(h * 4.49 + phase);
        return [x + 0.672 * Math.cos(h) * b, y, 0.819 + 0.374 * Math.sin(h) * b];
      };
      let p = noodle(0);
      const color = tone(0xed932e, 0.758 + r() * 0.453);
      for (let m = 1; m <= 11; m++) {
        const q = noodle(m / 11);
        k.rod(p, q, 0.018, color, Fx.lacquer, 5, 0.018, false);
        p = q;
      }
    }
    for (let j = 0; j < 46; j++) {
      const a = r() * 6.283,
        b = 0.78 * Math.sqrt(r());
      const p = x + 0.637 * Math.cos(a) * b,
        q = 0.821 + 0.391 * Math.sin(a) * b;
      const y = 1.27 + 0.153 * Math.sqrt(1 - b * b);
      k.box(p, y, q, 0.092, 0.023, 0.036, [0x81ad38, egg, green, 0xa3422a][j % 4], Fx.paint, 0.322, a, 0.371);
    }
    for (let i = 0; i < 13; i++)
      k.box(
        x + 0.181 * (r() - 0.5),
        1.417 + r() * 0.051,
        0.803 + 0.096 * (r() - 0.5),
        0.157,
        0.023,
        0.029,
        pink,
        Fx.paint,
        i * 0.086,
        i,
        -0.239,
      );
    k.box(1.646 * d, 1.199, 0.882, 0.277, 0.024, 0.334, silver, Fx.chrome);
    k.rod([1.646 * d, 1.211, 0.732], [1.529 * d, 1.279, 0.407], 0.037, silver, Fx.chrome, 6);
    k.rod([1.562 * d, 1.254, 0.513], [1.499 * d, 1.322, 0.261], 0.044, caramel, Fx.woodgrain, 8);
  }
}
function candy(k: Kit) {
  k.post(0, 1.082, 0.798, 0.286, 0.239, pink, Fx.lacquer, 16);
  k.post(0, 1.221, 0.798, 0.292, 0.272, silver, Fx.chrome, 16, 0.481);
  k.post(0, 1.492, 0.798, 0.438, 0.008, 0x635774, Fx.rubber, 16);
  k.post(0, 1.49, 0.798, 0.095, 0.056, red, Fx.chrome, 10);
  for (const d of [-1, 1]) {
    k.box(d * 1.351, 1.123, 0.842, 1.432, 0.109, 0.446, 0xfca242, Fx.woodgrain);
    for (let j = -1; j <= 1; j++) {
      cloud(k, d * (1.361 + j * 0.499), 1.164, j === 0 ? 0.662 : 0.966, j === 0 ? 0.671 : 0.533, syrup[2 + j + d]);
    }
  }
}
const dishes = [corn, shaved, tank, octopus, pancakes, drinks, yakisoba, candy];
export function prepareCounter(k: Kit, t: Menu) {
  dishes[t](k);
  if (t === Menu.Fish) return;
  for (const d of [-1, 1]) {
    k.post(2.221 * d, 1.075, 0.612, 0.1, 0.26, d > 0 ? red : egg, Fx.lacquer);
    k.post(2.221 * d, 1.337, 0.612, 0.07, 0.113, pale, Fx.paint, 7, 0.016);
    for (let i = 0; i < 6; i++) k.post(d * 2.219, 1.076 + i * 0.039, 0.999, 0.09, 0.127, pale, Fx.paint, 8, 0.126);
  }
}
