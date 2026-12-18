import { bondedHall } from "./bonded-hall";
import { Grounds } from "./grounds";
import { Fx, Kit } from "./kit";
import { smooth } from "./map";
import { container, forklift } from "./port";
import { cream, iron, type Scenery } from "./scenery";
import { badge } from "./signs";

const brick = 0xa54937,
  red = 0xe23c34,
  yellow = 0xffb732,
  navy = 0x213549,
  ash = 0x706974,
  green = 0x197977;
const { PI, sin, cos } = Math;

function crane(s: Scenery, x: number, id: number) {
  const g = new Grounds(s, x, 87);
  for (const d of [-1, 1]) {
    const u = d * 3.82;
    g.draw((k) => {
      k.box(u, 17.966, 8, 1.328, 2.13, 53.652, red);
      k.box(u, 16.875, 8, 1.66, 0.182, 53.68, navy);
      k.box(u, 19.061, 8, 1.633, 0.163, 53.68, cream);
      k.box(u, 25.7, -3.192, 1.31, 15.34, 1.39, red);
      k.rod([u, 33.31, -3], [u, 19.01, 34.16], 0.132, iron, Fx.paint, 5);
      k.rod([u, 33.31, -3], [u, 19.01, -16.47], 0.132, iron, Fx.paint, 5);
      k.rod([u, 33.31, -3], [u, 19.01, 17.1], 0.139, iron, Fx.paint, 5);
      k.post(u, 33.31, -3.192, 0.274, 0.49, 0xff4332, Fx.neon);
      for (const a of [-1, 1]) {
        k.rod([d * 6, 1.55, a * 8], [u, 16.83, a * 4], 0.774, red, Fx.paint, 6, 0.598);
        k.rod([d * 6, 2.64, a * 8], [u, 16.83, -a * 4], 0.219, red, Fx.paint, 6);
        k.box(d * 6, 1.274, a * 8, 2.245, 1.51, 4.871, red);
        k.box(d * 6, 2.15, a * 8, 2.343, 0.248, 4.93, cream);
        k.box(d * 6, 1.446, a * 8, 2.254, 0.989, 4.882, yellow);
        k.box(d * 5.01, 9.586, a * 6.128, 0.373, 0.275, 0.424, 0xffce88, Fx.lamp);
        if (a === 1) k.box(0, 9.963, d * 5.73, 10.141, 0.633, 0.664, red);
      }
      if (d > 0) k.box(0, 32.267, -3.21, 8.534, 1.071, 0.664, red);
      k.rod([u, 19, -3.21], [-u, 31.884, -3.21], 0.22, red, Fx.paint, 4);
      k.rod([u, 19, -14.48], [u, 32.543, -3.21], 0.239, red, Fx.paint, 5);
      k.flat(6 * d, 0.027, 1.5, 2.044, 34.293, 0x686672, Fx.concrete);
      for (const a of [-1, 1]) {
        k.flat(6 * d + a * 1.091, 0.043, 1.5, 0.121, 34.343, yellow, Fx.marking);
        k.flat(6 * d + a * 0.771, 0.036, 1.5, 0.148, 34.261, 0xaca6a1, Fx.chrome);
      }
    });
    g.detail(0, 0, 232, (k) => {
      for (const y of [19.609, 20.115]) k.box(u + 0.65 * d, y, 8, 0.044, 0.061, 53.631, yellow);
      for (let j = 0; j < 24; j++) {
        const z = -18.711 + j * 2.318;
        k.box(u + d * 0.65, 19.628, z, 0.068, 1.057, 0.097, yellow);
        if (j % 4 === 0) {
          k.box(u, 16.677, z, 0.669, 0.302, 0.643, 0xffd68b, Fx.lamp);
          if (d > 0) k.box(0, 18.654, z, 7.186, 0.491, 0.471, red);
        }
      }
      for (let j = 0; j < 31; j++) {
        const y = 19.3 + j * 0.421;
        k.box(u + d * 0.894, y, -3.22, 0.192, 0.062, 0.671, cream);
      }
      for (const z of [-3.551, -2.889]) k.box(u + d * 0.895, 25.877, z, 0.126, 13.524, 0.085, yellow);
      k.box(u, 32.842, -3.22, 1.714, 0.195, 1.814, cream);
    });
    for (const a of [-1, 1]) {
      g.solid(d * 6, a * 8, 2.304, 4.889, 6.877);
      g.lamp(d * 6, a * 8, 12.947, 0xffb872, 0.671);
      g.detail(d * 6, a * 8, 96, (k) => {
        for (const dir of [-1, 1]) {
          for (let j = -2; j <= 2; j++) {
            const z = j * 0.91;
            k.rod([0.509 * dir, 0.537, z], [0.938 * dir, 0.537, z], 0.477, navy, Fx.rubber, 10);
            k.rod([0.943 * dir, 0.537, z], [0.986 * dir, 0.537, z], 0.262, ash, Fx.chrome, 8);
            k.box(1.137 * dir, 1.448, z, 0.056, 1.077, 0.41, navy, Fx.paint, 0.375);
          }
          k.box(0, 1.433, dir * 2.461, 1.19, 0.321, 0.053, navy);
          for (const t of [-1, 1]) {
            k.box(0.361 * t, 1.431, dir * 2.502, 0.246, 0.217, 0.081, 0xff4f2a, Fx.lamp);
          }
        }
      });
    }
  }
  g.draw((k) => {
    k.box(0, 21, -8, 9, 5.37, 7.47, cream, Fx.panel);
    k.box(0, 23.779, -8, 9.452, 0.242, 7.95, red);
    k.box(0, 19.596, -8, 9.274, 0.832, 7.651, red);
    k.box(0, 21.784, -8, 9.188, 2.224, 7.58, 0x3686a4, Fx.glass);
    for (const a of [-1, 1])
      for (let i = -3; i <= 3; i++) {
        k.box(i * 1.306, 21.814, -8 + a * 3.856, 0.145, 2.363, 0.152, navy);
        k.box(a * 4.629, 21.814, -8 + i * 1.091, 0.137, 2.363, 0.141, navy);
      }
    k.box(0, 14.448, -7.652, 2.94, 4.126, 3.245, yellow, Fx.panel);
    k.box(0, 14.565, -7.619, 3.112, 2.036, 3.33, 0x4292a1, Fx.glass);
    for (const d of [-1, 1])
      k.local(0, 10.261, 5.991 * d, d === 1 ? 0 : PI, () => {
        k.box(0, 0, 0, 6.47, 2.241, 0.249, navy);
        k.front(0, 0, 0.157, 6.271, 2.1, cream, Fx.sign + 31);
      });
  });
  g.finish(880);
  const k = new Kit();
  container(k, id ? 0x13887b : 0x206296, id);
  k.box(0, 2.856, 0, 12.577, 0.578, 2.848, yellow);
  for (let i = -7; i <= 7; i++)
    for (const d of [-1, 1]) k.box(i * 0.8, 2.856, 1.446 * d, 0.336, 0.611, 0.067, navy, Fx.paint, 0, 0, 0.334);
  const load = s.view.mesh(k);
  k.box(0, 0, 0, 9.65, 1.576, 3.93, red);
  k.box(0, -0.876, 0, 7.422, 0.571, 3.916, yellow);
  for (const a of [-1, 1])
    for (const d of [-1, 1]) k.box(2.73 * a, -1.178, d * 1.477, 0.372, 0.311, 0.355, cream, Fx.lamp);
  const trolley = s.view.mesh(k);
  for (const a of [-1, 1]) for (const d of [-1, 1]) k.post(a * 3.513, 0, 1.007 * d, 0.06, 1, navy, Fx.paint, 6);
  const cables = s.view.mesh(k);
  return (time: number) => {
    const t = (time + id * 8.4) % 26;
    const travel = smooth(2.77, 9.75, t) * smooth(23.75, 15.88, t);
    const lift = smooth(0, 3.721, t) * smooth(13.26, 9.117, t) + smooth(13.57, 16.556, t) * smooth(26, 22.911, t);
    const y = 4.71 + lift * 6.893 + travel * 1.166;
    const z = 87 + travel * (id ? 19.181 : 27.824);
    load.position.set(x, y, z);
    load.rotation.x = 0.019 * sin(t * 3.021) * lift;
    trolley.position.set(x, 16.389, z);
    cables.position.set(x, y + 2.956, z);
    cables.scale.y = 12.518 - y;
  };
}

export function freight(k: Kit) {
  k.box(0, 0.113, 0, 1.721, 0.212, 1.392, 0x965d36, Fx.deck);
  k.box(0, 0.912, 0, 1.577, 1.412, 1.29, 0xbb8349, Fx.deck);
  for (const d of [-1, 1]) {
    for (const a of [-1, 1]) {
      k.box(a * 0.791, 0.94, d * 0.659, 0.123, 1.451, 0.121, 0x764124);
      k.box(0, 0.916 + 0.616 * a, d * 0.676, 1.591, 0.132, 0.121, 0x84512e);
    }
    k.box(0, 0.916, 0.674 * d, 1.882, 0.113, 0.097, 0x875e35, Fx.paint, 0, 0, 0.614 * d);
    k.box(0.842 * d, 0.916, 0, 0.124, 0.11, 1.671, 0x875e35, Fx.paint, 0.767 * d);
    k.box(d * 0.319, 0.923, 0, 0.052, 1.47, 1.347, navy);
    k.local(0, 0, 0, d === -1 ? PI : 0, () => k.front(0.537, 1.215, 0.723, 0.365, 0.262, cream, Fx.poster + 19));
  }
}

function yard(s: Scenery) {
  const g = new Grounds(s, 0, 0);
  g.draw((k) => {
    k.flat(333, 0.007, 76.113, 113.764, 51.76, 0xa7a09b, Fx.concrete);
    k.flat(335, 0.015, 68.72, 9.489, 37.93, 0xbc9780, Fx.cobble);
    k.flat(333, 0.017, 87, 112.658, 6.88, 0xb8a088, Fx.cobble);
    k.flat(333, 0.014, 103.48, 112.832, 4.684, 0x966744, Fx.deck);
    for (const a of [-1, 1]) {
      k.flat(335 + a * 4.347, 0.031, 69, 0.169, 38.08, cream, Fx.marking);
      k.flat(333, 0.023, 87 + a * 3.237, 112.83, 0.14, cream, Fx.marking);
    }
    for (const x of [302, 367])
      for (const d of [-1, 1]) k.flat(x, 0.025, 61.15 + d * 7.776, 39.916, 0.14, yellow, Fx.marking);
    for (let i = 0; i < 35; i++) {
      const x = 278 + 3.229 * i;
      if (Math.abs(x - 369) < 4.5) continue;
      k.flat(x, 0.034, 105.32, 3.342, 0.432, iron, Fx.marking);
      for (const d of [-1, 1]) k.flat(x + d * 0.834, 0.041, 105.32, 0.85, 0.456, yellow, Fx.marking);
    }
  });
  for (const [x, z, n, id] of [
    [288, 58, 1, 2],
    [301, 58, 2, 3],
    [314, 58, 3, 5],
    [316, 64, 1, 0],
    [355, 58, 3, 0],
    [368, 58, 1, 2],
    [381, 58, 2, 1],
    [379, 64, 1, 2],
    [353, 64, 2, 4],
  ]) {
    for (let i = 0; i < n; i++)
      g.draw((k) =>
        k.local(x, i * 2.618, z, 0, () =>
          container(k, [0xa74832, 0x3a9183, 0xe3a537, 0x26618c, 0xde6438, 0x516d94][(id + i) % 6], id + i),
        ),
      );
    g.structure(x, z, 12.286, 2.53, n * 2.618);
  }
  for (const [x, z, a] of [
    [305, 73, PI / 2],
    [384, 78, PI],
    [307, 98, PI],
    [359, 71, -PI / 2],
    [280.4, 77, 0],
  ]) {
    const side = Math.abs(sin(a)) > 0.4;
    g.detail(x, z, 169, forklift, a);
    g.solid(x + sin(a) * 0.941, z + cos(a) * 0.941, side ? 4.771 : 1.89, side ? 1.89 : 4.771, 3.495);
    g.guest(x - 1.661 * cos(a), z + 1.661 * sin(a), a - 1.049);
    for (let i = -1; i <= 1; i++) {
      const px = x + sin(a) * 4.619 + 2.039 * i * cos(a),
        pz = z + cos(a) * 4.619 - 2.039 * i * sin(a);
      g.solid(px, pz, 1.78, 1.55, i ? 1.71 : 3.342);
      g.detail(
        px,
        pz,
        117,
        (k) => {
          freight(k);
          if (!i) k.local(0, 1.668, 0, 0.043, () => freight(k));
        },
        a,
      );
    }
  }
  for (const [x, z] of [
    [327.04, 54],
    [342.96, 54],
    [325, 79.5],
    [345, 79.5],
    [324, 65],
    [346, 65],
    [311.2, 90.7],
    [362, 93.1],
    [381, 97.3],
    [283, 91.8],
  ]) {
    g.post(x, z, navy, 0xffc66f, 5.451);
  }
  for (const x of [320.77, 349.23]) {
    g.tree(x, 78.836, 6.99, 1);
    g.planter(x, 78.836, 4.61, 2.812, green, true);
    g.seat(x, 81.177, 0);
    g.sitter(x + 0.311, 81.108, 0);
  }
  for (const x of [328.253, 341.747])
    for (const z of [52, 57]) {
      g.draw((k) => {
        k.box(x, 3.217, z, 0.51, 6.434, 0.507, green);
        k.box(x, 0.735, z, 1.215, 1.471, 1.204, brick, Fx.brick);
        k.box(x, 1.551, z, 1.37, 0.161, 1.367, cream);
      });
      g.solid(x, z, 1.292, 1.292, 6.614);
    }
  g.draw((k) => {
    for (const d of [-1, 1]) {
      k.local(335, 6.596, 54.5 + 2.519 * d, d === 1 ? 0 : PI, () => {
        k.box(0, 0, 0, 14.319, 0.591, 0.642, green);
        k.box(0, 0, 0.37, 8.115, 3.121, 0.32, navy);
        k.box(0, -1.598, 0.37, 8.319, 0.151, 0.444, 0xffd064, Fx.lamp);
        badge(k, 0, 0, 0.568, 7.921, 3.002, "dock");
        k.box(0, 1.598, 0.37, 8.319, 0.151, 0.444, yellow);
      });
      k.box(335 + 6.75 * d, 6.591, 54.5, 0.539, 0.537, 5.28, green);
    }
  });
  g.lamp(335, 54.5, 11.81, 0xffbb60);
  s.city.promenade(335, 46.1, 335, 104.24, 2.979);
  s.city.promenade(277, 86.83, 389, 86.83, 3.112);
  s.city.promenade(315, 103.44, 365, 103.44, 2.161);
  g.finish(557);
}
export function dockNine(s: Scenery) {
  const west = crane(s, 294, 0),
    east = crane(s, 371, 1);
  yard(s);
  const tick = bondedHall(s);
  return (time: number, hour: number) => {
    west(time);
    east(time);
    tick(hour);
  };
}
