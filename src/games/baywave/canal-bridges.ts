import { Grounds } from "./grounds";
import { height, footbridges } from "./map";
import { Fx, type V } from "./kit";
import { cream, iron, lantern, type Scenery } from "./scenery";
import { badge } from "./signs";
import { canopy } from "./timber";

const { PI } = Math;
const vermilion = 0xc43924,
  scarlet = 0xf4542f,
  dark = 0x19384c,
  green = 0x227677,
  jade = 0x5ba79a,
  white = 0xffefcb,
  gold = 0xe5aa43,
  flame = 0xffbf6a,
  wood = 0x64302b,
  tile = 0x30384d;
const width = 4;
function steelwork(g: Grounds) {
  const lamp = 0x98ffdf;
  const rise = (x: number) => 14.417 - 0.0205 * x * x;
  g.draw((k) => {
    for (const d of [-1, 1]) {
      const z = d * 3.658;
      for (let j = 0; j < 26; j++) {
        const x = (j - 13) * 1.924,
          end = x + 1.924;
        const h = rise(x),
          b = rise(end);
        const upper: V = [x, h, z],
          lower: V = [end, b, z];
        k.rod(upper, lower, 0.336, green, Fx.paint, 8, 0.336, false);
        k.rod([x, h + 0.349, z], [end, b + 0.349, z], 0.068, lamp, Fx.lamp, 5, 0.068, false);
        k.rod([x, h - 1.11, z], [end, b - 1.11, z], 0.141, dark, Fx.paint, 6, 0.141, false);
        k.rod([x, h - 1.11, z], lower, 0.071, jade, Fx.paint, 5);
        k.rod([end, b - 1.11, z], upper, 0.071, jade, Fx.paint, 5);
        if (j % 2 === 1) {
          const y = height(g.x + x, g.z);
          k.box(x, (y + h) * 0.5, z, 0.114, h - y, 0.184, green);
          k.rod([x, y + 0.78, z + 0.141 * d], [x, h - 0.219, z + 0.141 * d], 0.029, white, Fx.paint, 6);
          k.post(x, h - 0.116, z, 0.182, 0.254, white, Fx.chrome, 8);
          k.box(x, y + 1.542, z, 0.269, 0.662, 0.28, dark);
          k.box(x, y + 1.531, z, 0.311, 0.344, 0.331, flame, Fx.lamp);
          if (d > 0 && Math.abs(x) < 22) {
            k.box(x, h - 0.171, 0, 0.149, 0.373, 7.42, green);
            if (Math.abs(x) > 5) {
              const forward = x > 0 ? -1 : 1;
              k.rod(
                [x, h - 0.172, z],
                [x + forward * 3.848, rise(x + forward * 3.848) - 0.17, -z],
                0.066,
                jade,
                Fx.paint,
                5,
              );
            }
          }
        }
      }
      for (const sign of [-1, 1]) {
        const x = sign * 23.13;
        k.box(x, 2.674, z, 0.883, 7.37, 0.931, green, Fx.panel);
        k.box(x, 1.123, z, 0.972, 2.351, 1.064, dark, Fx.brick);
        k.box(x, 1.914, z, 0.999, 0.251, 1.113, gold, Fx.chrome);
        k.box(x, 6.292, z, 1.221, 0.187, 1.201, white);
        k.post(x, 6.338, z, 0.384, 0.831, lamp, Fx.lamp, 8, 0.439);
        k.post(x, 7.139, z, 0.534, 0.324, green, Fx.paint, 8, 0.106);
        if (d > 0) k.box(x, 5.446, 0, 0.723, 1.013, 7.133, green);
        k.rod([x, 3.73, z], [x, 5.248, z * 0.511], 0.111, dark, Fx.paint, 5);
        if (d > 0)
          k.local(x + sign * 0.422, 5.498, 0, (sign * PI) / 2, () => {
            k.box(0, 0, 0, 4.637, 1.607, 0.334, dark);
            badge(k, 0, 0, 0.183, 4.484, 1.493, "lock");
          });
      }
    }
    for (const d of [-1, 1]) {
      const x = d * 20.297;
      k.box(x, -1.353, 0, 1.846, 3.269, 7.923, 0x7c6964, Fx.brick);
      k.box(x, -0.517, 0, 2.297, 0.294, 8.222, cream, Fx.stone);
      for (const sign of [-1, 1])
        k.box(x, -0.612, sign * 4.079, 0.268, 0.282, 0.149, d > 0 ? 0x4fff93 : 0xff4f42, Fx.lamp);
    }
  });
}
function arcade(g: Grounds) {
  g.draw((k) => {
    for (let j = -4; j <= 4; j++) {
      const x = j * 5.7,
        y = height(g.x + x, g.z);
      for (const d of [-1, 1]) {
        const z = 3.571 * d;
        k.post(x, y, z, 0.183, 5.013, vermilion, Fx.paint, 9, 0.145);
        k.post(x, y + 0.043, z, 0.236, 0.692, tile, Fx.stone, 8);
        k.post(x, y + 0.692, z, 0.219, 0.118, gold, Fx.chrome, 9);
        k.post(x, y + 4.092, z, 0.193, 0.294, gold, Fx.chrome, 8, 0.24);
        k.rod([x, y + 3.394, z], [x, y + 4.69, z * 0.569], 0.099, wood, Fx.paint, 6);
        if (j < 4) {
          const x2 = x + 5.7,
            h = height(g.x + x2, g.z);
          k.rod([x, y + 4.672, z], [x2, h + 4.672, z], 0.116, vermilion, Fx.paint, 6);
          k.rod([x, y + 4.73, z], [x2, h + 4.73, z], 0.068, gold, Fx.lamp, 5);
        }
        lantern(k, x, y + 3.609, z * 0.788, j % 2 ? 0xff7047 : 0xffd780, 0.32);
        k.post(x, y + 3.89, z * 0.788, 0.034, 0.716, iron, Fx.paint, 5);
      }
      k.box(x, y + 4.554, 0, 0.271, 0.247, 7.411, wood);
      if (Math.abs(j) === 4 || j === 0) {
        k.local(x, y, 0, PI / 2, () => {
          canopy(k, 8.53, j ? 3.881 : 7.036, 5.187, j ? 1.072 : 1.554, tile);
          k.box(0, 4.988, 0, 7.654, 0.383, 1.081, vermilion);
          k.box(0, 4.753, 0, 7.04, 0.144, 1.152, scarlet);
          for (const d of [-1, 1])
            k.local(0, 4.419, d * 0.851, d > 0 ? 0 : PI, () => {
              k.box(0, 0, 0, 4.008, 1.114, 0.26, wood);
              k.front(0, 0, 0.147, 3.888, 0.952, tile, Fx.panel);
              for (const side of [-1, 1]) {
                k.box(0, side * 0.469, 0.162, 3.918, 0.046, 0.056, gold, Fx.chrome);
                for (let line = -1; line <= 1; line++) {
                  const u = (0.946 + line * 0.197) * side;
                  k.box(u, line * 0.142, 0.169, 1.1 + line * 0.136, 0.058, 0.058, white);
                  k.box(u + side * 0.521, line * 0.142 + 0.031, 0.169, 0.114, 0.114, 0.058, gold, Fx.lamp, 0, 0, 0.785);
                }
              }
              k.rod([0, 0, 0.157], [0, 0, 0.244], 0.403, gold, Fx.chrome, 16);
              k.rod([0, 0, 0.245], [0, 0, 0.281], 0.34, scarlet, Fx.lamp, 16);
              k.box(0, 0, 0.292, 0.31, 0.31, 0.024, white, Fx.paint, 0, 0, 0.785);
            });
        });
      }
    }
    for (const d of [-1, 1]) {
      for (const sign of [-1, 1]) {
        k.rod([d * 22.7, -1.791, sign * 3.263], [d * 15.531, 0.548, sign * 3.263], 0.344, wood, Fx.paint, 6);
        k.rod([d * 19.774, -0.221, sign * 3.263], [d * 12.434, 1.031, sign * 3.263], 0.104, wood, Fx.paint, 6);
        k.post(d * 20.411, -3.211, sign * 3.151, 0.781, 3.262, wood, Fx.paint, 8);
      }
      k.box(d * 20.411, -0.479, 0, 1.684, 0.587, 7.887, tile, Fx.stone);
    }
  });
}

function walkway(g: Grounds, north: boolean) {
  const color = north ? green : vermilion,
    cap = north ? jade : scarlet;
  g.draw((k) => {
    for (let i = 0; i < 50; i++) {
      const x = i - 25;
      const y = height(g.x + x, g.z),
        h = height(g.x + x + 1, g.z);
      const trace = (z: number, v: number, other = false): V => [other ? x + 1 : x, (other ? h : y) + v, z];
      const surface = (z: number, w: number, v: number, c: number, fx = Fx.paint) =>
        k.quad(trace(z, v), trace(z, v, true), trace(z - w, v, true), trace(z - w, v), c, fx);
      surface(
        width,
        2 * width,
        0.032,
        north ? (i % 3 ? 0xb0a79a : 0xb8ad9c) : i % 2 ? 0xb46b43 : 0xbb7851,
        north ? Fx.tile : Fx.deck,
      );
      k.quad(
        trace(-width, -0.382),
        trace(-width, -0.382, true),
        trace(width, -0.382, true),
        trace(width, -0.382),
        north ? dark : wood,
        Fx.panel,
      );
      if (i % 3 === 1) k.box(x, y - 0.389, 0, 0.219, 0.172, 7.985, color, Fx.paint, 0, 0, h - y);
      for (const sign of [-1, 1]) {
        const z = sign * width;
        const run = (v: number, shift: number, r: number, shade: number, fx = Fx.paint) => {
          const u = z - sign * shift;
          k.rod(trace(u, v), trace(u, v, true), r, shade, fx, 5, r, false);
        };
        run(-0.216, 0.084, 0.329, color);
        run(0.066, 0.143, 0.096, cap);
        run(0.456, 0.143, 0.049, color);
        run(0.819, 0.143, 0.043, color);
        run(1.153, 0.143, 0.094, cap);
        if (north) run(1.104, 0.066, 0.033, white, Fx.lamp);
        k.post(x, y + 0.042, z - sign * 0.139, 0.069, 1.118, color, Fx.paint, 6);
        for (let j = 1; j < (north ? 2 : 4); j++) {
          const t = j / (north ? 2 : 4);
          k.post(x + t, y + t * (h - y) + 0.115, z - sign * 0.14, 0.034, 1.026, color, Fx.paint, 5);
        }
        surface(sign * 3.326 + 0.075, 0.15, 0.038, gold, Fx.marking);
      }
    }
  });
  for (const i of [-1, 0, 1]) {
    for (const d of [-1, 1]) g.lamp(i * 19.533, d * 2.821, 11.671, north ? 0x98fed9 : 0xffbc74, 0.571);
  }
  g.s.city.promenade(g.x - 32, g.z, g.x + 32, g.z, 4.577);
}
export function footways(s: Scenery) {
  for (const [i, z] of footbridges.entries()) {
    const g = new Grounds(s, 37, z);
    walkway(g, i === 0);
    if (i === 0) steelwork(g);
    else arcade(g);
    g.finish(772);
  }
}
