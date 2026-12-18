import { pot, flyer } from "./architecture";
import { Grounds } from "./grounds";
import { Fx, type Kit } from "./kit";
import { raisedLetters } from "./raised-letters";
import { strings } from "./quayside";
import { lifering } from "./portside";
import { cream, wood, type Scenery, vending } from "./scenery";
import { surfRack } from "./surfboards";
import { juiceCounter } from "./juice-bar";

const { PI } = Math;
const blue = 0x12617d,
  navy = 0x203751,
  yellow = 0xffb435,
  foam = 0xfff3d3;

export class Shack {
  readonly g: Grounds;
  readonly angle: number;
  readonly stripe: number;
  readonly paint: number;
  readonly title: string;
  constructor(
    s: Scenery,
    x: number,
    z: number,
    readonly front: number,
  ) {
    this.g = new Grounds(s, x, z);
    this.angle = PI * 0.5 * front;
    this.stripe = front > 0 ? 0xeb5433 : 0x1ea99b;
    this.paint = front > 0 ? blue : 0x236356;
    this.title = front > 0 ? "BREAKERS" : "SUN SIP";
  }
  draw(build: (k: Kit) => void) {
    this.g.draw((k) => k.local(0, 0, 0, this.angle, () => build(k)));
  }
  detail(range: number, build: (k: Kit) => void) {
    this.g.detail(0, 0, range, build, this.angle);
  }
  solid(u: number, v: number, w: number, d: number, h: number, base = 0) {
    this.g.solid(v * this.front, -u * this.front, d, w, h, base);
  }
}

function roof(k: Kit, { stripe, paint }: Shack) {
  for (const side of [-1, 1]) {
    const a = -side * 0.266;
    k.box(side * 2.444, 5.087, 0, 5.168, 0.249, 15.656, paint, Fx.panel, 0, 0, a);
    k.box(side * 4.967, 4.411, 0, 0.191, 0.306, 15.826, foam);
    k.box(side * 4.973, 4.223, 0, 0.139, 0.089, 15.83, stripe);
    for (let j = -9; j <= 9; j++) k.box(side * 2.487, 5.213, j * 0.864, 5.186, 0.089, 0.071, paint, Fx.chrome, 0, 0, a);
    for (const d of [-1, 1]) {
      k.box(side * 2.468, 5.112, d * 7.841, 5.148, 0.339, 0.197, foam, Fx.paint, 0, 0, a);
      k.box(side * 2.44, 4.887, d * 7.842, 5.041, 0.087, 0.123, stripe, Fx.paint, 0, 0, a);
    }
    k.box(0, 3.762, 6.918 * side, 8.653, 1.089, 0.298, stripe, Fx.siding);
    for (let j = -6; j <= 6; j++) {
      const x = j * 0.655,
        h = 1.413 - 0.27 * Math.abs(x);
      k.box(x, 4.196 + 0.5 * h, side * 6.906, 0.67, h, 0.246, cream, Fx.panel);
    }
    k.box(0, 3.213, side * 6.94, 8.636, 0.153, 0.381, paint, Fx.paint);
    k.box(0, 4.265, side * 6.941, 8.637, 0.145, 0.366, paint, Fx.paint);
  }
  k.rod([0, 5.794, -7.981], [0, 5.794, 7.981], 0.174, stripe, Fx.chrome, 10);
  for (const z of [-6.771, -2.349, 2.339, 6.776]) {
    k.box(0, 3.86, z, 8.462, 0.207, 0.192, wood, Fx.woodgrain);
    k.box(0, 4.714, z, 0.167, 1.721, 0.177, navy);
    for (const sign of [-1, 1]) k.rod([0, 5.45, z], [sign * 3.321, 3.852, z], 0.085, wood, Fx.woodgrain, 5);
    k.box(0, 3.718, z, 4.381, 0.078, 0.105, 0xffcd75, Fx.lamp);
  }
}
function shell(store: Shack) {
  const { stripe, paint, g } = store;
  store.draw((k) => {
    k.flat(0, 0.046, 0, 8.523, 14.05, 0xc88952, Fx.deck);
    k.flat(0, 0.057, 2.682, 8.384, 2.793, paint, Fx.rubber);
    for (const d of [-1, 1]) k.flat(0, 0.063, 2.682 + d * 1.22, 8.423, 0.086, cream, Fx.marking);
    k.box(0, 1.719, -6.974, 8.512, 3.421, 0.249, stripe, Fx.siding);
    k.box(0, 1.717, -6.824, 8.297, 3.417, 0.092, 0xffd295, Fx.siding);
    for (const side of [-1, 1]) {
      const x = side * 4.168;
      for (const v of [-6.849, -3.211, 0.176, 4.511, 6.914]) {
        k.box(x, 1.971, v, 0.263, 3.956, 0.247, foam);
        k.box(x, 0.419, v, 0.319, 0.821, 0.306, paint);
        k.box(x, 0.817, v, 0.327, 0.095, 0.318, yellow);
      }
      k.box(x, 3.919, 0, 0.248, 1.078, 14.111, stripe, Fx.siding);
      k.box(x, 3.324, 0, 0.317, 0.144, 14.186, foam);
      k.box(x, 1.649, -5.101, 0.223, 3.343, 3.674, paint, Fx.siding);
      k.box(x, 0.6, -1.526, 0.179, 1.147, 3.243, stripe, Fx.siding);
      k.box(x, 1.144, -1.531, 0.428, 0.129, 3.352, foam);
      k.box(x, 0.589, 5.707, 0.185, 1.112, 2.367, paint, Fx.siding);
      k.box(x, 1.126, 5.707, 0.328, 0.141, 2.423, cream);
      k.box(side * 2.848, 0.357, 6.932, 2.713, 0.692, 0.213, paint, Fx.siding);
      k.box(side * 2.848, 0.747, 6.932, 2.813, 0.134, 0.274, cream);
      k.post(side * 1.496, 0.027, 6.912, 0.106, 3.182, navy);
      k.post(side * 1.496, 0.712, 6.912, 0.138, 0.238, yellow, Fx.chrome);
    }
    roof(k, store);
  });
  for (const side of [-1, 1]) {
    store.solid(side * 4.173, -3.358, 0.343, 7.304, 3.64);
    store.solid(side * 4.173, 5.748, 0.348, 2.656, 3.64);
    store.solid(side * 2.851, 6.953, 2.913, 0.291, 3.317);
  }
  store.solid(0, -6.977, 8.578, 0.277, 4.691);
  store.solid(0, 0, 9.776, 15.478, 2.612, 3.354);
  g.lamp(0, 0, 11.173, 0xffc58e, 0.394);
  g.lamp(7.918 * store.front, 0, 10.643, 0xffba63, 0.399);
}

function valance(k: Kit, count: number, c: number) {
  for (let i = 0; i < count; i++) {
    const x = (i - (count - 1) * 0.5) * 0.537;
    const cloth = i % 2 ? foam : c;
    k.box(x, 0, 0, 0.539, 0.136, 1.267, cloth, Fx.paint, 0.277);
    k.box(x, -0.255, 0.567, 0.536, 0.227, 0.098, cloth);
    k.oval(x, -0.376, 0.568, 0.534, 0.259, 0.096, cloth, Fx.paint, 8, 4);
  }
}
function trim(store: Shack) {
  const { front, paint, stripe, title } = store;
  store.detail(158, (k) => {
    for (const sign of [-1, 1]) {
      k.local(sign * 4.181, 0, 0, sign * PI * 0.5, () => {
        k.box(0, 3.902, 0.157, 9.128, 0.976, 0.146, paint);
        for (const side of [-1, 1]) k.box(0, 3.895 + side * 0.419, 0.257, 9.166, 0.063, 0.089, yellow, Fx.chrome);
        raisedLetters(k, title, 0, 3.932, 0.303, 0.622, cream, 1.227, Fx.lamp);
        k.local(0, 3.238, 0.693, 0, () => valance(k, 26, stripe));
      });
      k.local(0, 0, sign * 6.914, sign > 0 ? 0 : PI, () => {
        k.box(0, 3.75, 0.173, 7.472, 0.914, 0.136, paint);
        raisedLetters(k, title, 0, 3.779, 0.288, 0.628, foam, 1.013, Fx.lamp);
        k.rod([0, 4.914, 0.14], [0, 4.914, 0.277], 0.486, paint, Fx.chrome, 24);
        if (front > 0) lifering(k, 0, 4.914, 0.319, 0.321);
        else {
          k.rod([0, 4.914, 0.214], [0, 4.914, 0.302], 0.381, foam, Fx.paint, 24);
          k.rod([0, 4.914, 0.296], [0, 4.914, 0.339], 0.34, yellow, Fx.lamp, 24);
          for (let i = 0; i < 8; i++) {
            const a = (PI * i) / 4;
            k.rod([0, 4.914, 0.353], [0.351 * Math.sin(a), 4.914 + 0.351 * Math.cos(a), 0.353], 0.018, cream);
          }
        }
      });
    }
  });
  store.detail(71, (k) => {
    for (const sign of [-1, 1]) {
      k.local(sign * 4.178, 0.023, -5.064, sign * PI * 0.5, () => {
        for (const d of [-1, 1]) {
          k.box(d * 0.832, 1.767, 0.127, 1.416, 2.051, 0.117, cream);
          flyer(k, d * 0.832, 1.767, 0.208, 1.289, 1.941, front > 0 ? (d > 0 ? 3 : 17) : d > 0 ? 10 : 1);
        }
      });
      for (const v of [-5.091, 0.107, 5.824]) {
        k.post(sign * 3.687, 2.9, v, 0.022, 0.968, navy);
        k.post(sign * 3.687, 2.754, v, 0.318, 0.251, paint, Fx.chrome, 10, 0.071);
        k.oval(sign * 3.687, 2.731, v, 0.364, 0.298, 0.364, 0xffdf83, Fx.lamp, 8, 4);
      }
    }
    k.local(0, 0, -6.991, PI, () => {
      if (front > 0) return;
      raisedLetters(k, "FRUIT BAR", 0, 2.761, 0.166, 0.436, cream, 1.162);
      for (const i of [-1, 0, 1]) {
        k.box(i * 1.554, 1.351, 0.161, 1.348, 1.874, 0.163, foam);
        flyer(k, i * 1.554, 1.356, 0.256, 1.207, 1.757, i + 14);
      }
    });
    for (const d of [-1, 1]) pot(k, 3.419 * d, 0.055, 5.914, 1.733, 773 + d);
  });
  for (const d of [-1, 1]) store.solid(d * 3.419, 5.914, 0.815, 0.811, 1.349);
}

export function beachShop(s: Scenery, x: number, z: number, side: number) {
  const store = new Shack(s, x, z, -side);
  shell(store);
  trim(store);
  if (side < 0) surfRack(store);
  else juiceCounter(store);
  const g = store.g;
  const v = -side * 7.548;
  g.detail(v, -2.719, 131, (k) => vending(k, 0, 0.021, 0, store.angle, true));
  g.solid(v, -2.719, 0.898, 1.332, 2.104);
  const offset = store.front;
  const pillar = { x: 13.855 * offset, z: -6.897 };
  g.draw((k) => {
    const px = pillar.x,
      pz = pillar.z;
    k.box(px, 0.331, pz, 0.648, 0.614, 0.725, navy, Fx.panel);
    for (const y of [0.52, 1.336, 3.861, 5.989])
      k.post(px, y, pz, y < 1.345 ? 0.44 : 0.263, 0.13, y > 2 ? 0xffa342 : yellow, Fx.chrome, 9);
    k.rod([px, 3.283, pz], [px + offset * 1.437, 4.198, pz], 0.071, yellow, Fx.chrome);
    strings(k, { x: 7.111 * offset, z: -4.155 }, pillar, 4.147, 0.489, store.stripe, true);
    strings(k, { x: 7.111 * offset, z: 4.17 }, { x: 13.299 * offset, z: 10.631 }, 3.819, 0.481, store.paint);
  });
  g.detail(pillar.x, pillar.z, 88, (k) => {
    for (const d of [-1, 1]) k.local(0, 1.616, 0.245 * d, d > 0 ? 0 : PI, () => lifering(k, 0, 0, 0, 0.323));
  });
  g.sitter(0, 7.08, 0);
  g.finish(529);
}
