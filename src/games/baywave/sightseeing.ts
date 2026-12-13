import { busStops } from "./cityloop";
import { Kit, Fx, pick, type V } from "./kit";
import { dice, height } from "./map";
import { bench, cream, iron, type Scenery } from "./scenery";
import { bus } from "./traffic";

const lacquer = 0xc54035,
  gold = 0xffb63b,
  navy = 0x203251,
  leather = 0x22557b;
export const loopBoard = Fx.poster + 23;
export function door(k: Kit, side: number) {
  for (const z of [-2.814, 1.144]) {
    k.local(-1.307, 0, z + side * 0.226, -Math.PI / 2, () => {
      k.box(0, 1.58, 0, 0.443, 2.19, 0.053, navy);
      k.front(0, 1.732, 0.034, 0.38, 1.764, 0x254b66, Fx.glass);
      k.box(-side * 0.197, 1.567, 0.049, 0.023, 2.073, 0.037, gold);
      k.box(0, 0.714, 0.028, 0.443, 0.196, 0.012, lacquer);
    });
  }
}
export function doubleDecker(k: Kit) {
  bus(k, lacquer, true);
  k.box(0, 2.859, 0, 2.383, 0.202, 7.276, navy);
  k.box(0, 2.973, 0, 2.27, 0.081, 7.187, 0x947a68, Fx.deck);
  const random = dice(911);
  for (const side of [-1, 1]) {
    k.box(0, 3.246, 3.566 * side, 2.376, 0.578, 0.144, lacquer);
    k.box(0, 3.51, 3.566 * side, 2.393, 0.075, 0.151, gold);
    k.box(0, 3.579, 3.566 * side, 2.386, 0.071, 0.148, navy);
    k.rod([-1.148, 3.773, 3.546 * side], [1.148, 3.773, 3.546 * side], 0.038, cream, Fx.chrome, 7);
    for (const x of [-1.127, 0, 1.127]) k.post(x, 3.532, 3.55 * side, 0.029, 0.244, cream, Fx.chrome, 6);
    for (let j = 0; j < 2; j++)
      k.box(
        side * 0.909,
        3.139,
        (3.641 + 0.009 * j) * (j ? 1 : -1),
        0.239,
        0.084,
        0.052,
        j ? 0xe12e47 : 0xffde90,
        Fx.lamp,
      );
    k.local(side * 1.134, 0, 0, (side * Math.PI) / 2, () => {
      k.box(0, 3.204, 0, 7.225, 0.568, 0.14, lacquer);
      k.box(0, 3.48, 0, 7.226, 0.112, 0.152, gold);
      k.box(0, 3.542, 0, 7.226, 0.049, 0.153, navy);
      k.front(0, 3.216, 0.078, 2.646, 0.529, cream, loopBoard);
      for (let i = -3; i <= 3; i++) k.post(i * 1.036, 3.5, 0, 0.028, 0.261, cream, Fx.chrome, 5);
      k.rod([-3.552, 3.773, 0], [3.552, 3.773, 0], 0.039, gold, Fx.chrome, 8);
      for (const dir of [-1, 1]) {
        for (let j = 0; j < 3; j++)
          k.box(dir * (2.32 + 0.113 * j), 3.084 + j * 0.107, 0.066, 1.74 - 0.227 * j, 0.063, 0.033, cream);
      }
    });
    for (let i = 0; i < 6; i++) {
      k.local(0.699 * side, 3.022, -2.472 + i * 0.998, 0, () => {
        k.box(0, 0.175, 0.067, 0.181, 0.356, 0.202, navy);
        k.box(0, 0.378, 0, 0.593, 0.133, 0.511, leather);
        k.box(0, 0.677, 0.232, 0.597, 0.666, 0.089, leather, Fx.paint, 0.131);
        k.box(0, 0.896, 0.269, 0.509, 0.163, 0.116, cream, Fx.paint, 0.131);
        k.rod([-0.231, 1.046, 0.29], [0.231, 1.046, 0.29], 0.028, gold, Fx.chrome, 6);
        if (i === 0 || i === 4 || (i === 5 && side === 1) || (i === 2 && side === -1)) return;
        const hair = pick(random, [0x272435, 0x883b21, 0x493236, 0x632326]);
        const skin = pick(random, [0xffcd90, 0xae6742, 0xf3aa79, 0xd08357]);
        const jacket = pick(random, [0xf9b832, 0x3b88bd, 0x45bf95, 0xeb525b, 0x9661b5]);
        k.oval(0, 0.731, -0.044, 0.502, 0.683, 0.369, jacket, Fx.paint, 8, 5, 0, 0, 0, 0.649);
        k.oval(0, 1.18, -0.033, 0.478, 0.489, 0.468, skin, Fx.paint, 8, 6);
        k.oval(0, 1.262, 0.017, 0.522, 0.426, 0.48, hair, Fx.paint, 8, 6);
        for (const side of [-1, 1]) {
          const x = 0.241 * side;
          k.rod([x, 0.895, -0.067], [x, 0.587, -0.192], 0.073, jacket);
          k.rod([x, 0.578, -0.186], [x * 0.611, 0.605, -0.338], 0.066, skin);
          k.box(x * 0.394, 1.154, -0.249, 0.046, 0.064, 0.045, iron);
        }
        if (i === 3) {
          k.post(0, 1.361, -0.033, 0.304, 0.094, gold, Fx.paint, 11);
          k.post(0, 1.451, -0.038, 0.231, 0.087, cream, Fx.paint, 11);
        }
      });
    }
  }
}
function routeDiagram(k: Kit) {
  k.box(0, 1.584, 0, 1.437, 1.612, 0.158, iron);
  k.box(0, 1.584, 0.079, 1.359, 1.529, 0.04, cream);
  k.front(0, 2.088, 0.109, 1.296, 0.45, 0xffffff, loopBoard);
  k.front(-0.451, 1.379, 0.109, 0.041, 0.813, lacquer);
  for (let i = 0; i < 7; i++) {
    k.rod(
      [-0.451, 0.98 + i * 0.131, 0.09],
      [-0.451, 0.98 + i * 0.131, 0.122],
      0.049,
      i === 2 ? gold : navy,
      Fx.paint,
      8,
    );
    k.front(-0.006, 0.98 + i * 0.131, 0.105, 0.646 - (i % 3) * 0.111, 0.033, navy);
    k.front(0.461, 0.98 + i * 0.131, 0.105, 0.187, 0.03, lacquer);
  }
}
export function shelters(s: Scenery) {
  for (const [index, stop] of busStops.entries()) {
    const {
      shelter: { x, z },
      angle,
      width,
      dx,
      dz,
    } = stop;
    const y = height(x, z) + 0.061;
    const k = s.kit;
    k.local(x, y, z, angle, () => {
      k.box(0, -0.148, 0, 6.394, 0.329, 1.689, 0xb9baba, Fx.concrete);
      k.box(0, 2.751, 0, 6.421, 0.127, 1.712, navy);
      k.box(0, 2.81, 0.012, 6.443, 0.061, 1.748, gold);
      k.box(0, 2.876, 0, 6.487, 0.077, 1.756, lacquer);
      for (const q of [-2.937, -0.183, 1.44, 2.961]) k.post(q, 0, -0.633, 0.078, 2.746, iron, Fx.paint, 6);
      for (const q of [-1.608, 0.631, 2.193]) {
        const len = q < 0 ? 2.649 : 1.475;
        k.box(q, 1.421, -0.672, len, 2.311, 0.053, navy);
        k.front(q, 1.556, -0.634, len - 0.147, 1.912, 0x7897a1, Fx.glass);
        k.front(q, 1.372, -0.607, len - 0.095, 0.116, gold);
        k.box(q, 2.646, 0.331, len - 0.37, 0.059, 0.11, cream, Fx.lamp);
      }
      k.box(-3.08, 1.448, 0.047, 0.111, 2.557, 1.531, iron);
      k.local(-3.144, 1.445, 0.043, -Math.PI / 2, () =>
        k.front(0, 0, 0, 1.387, 2.413, 0xffffff, Fx.sign + ((index * 5 + 17) % 48)),
      );
      k.local(-3.009, 1.477, 0.045, Math.PI / 2, () =>
        k.front(0, 0, 0, 1.363, 2.23, 0xffffff, Fx.poster + 15 + ((index * 3 + 2) % 8)),
      );
      k.local(2.19, 0, -0.202, 0, () => routeDiagram(k));
      bench(k, -1.533, 0.026, -0.131);
      k.post(3.529, -0.053, 0.321, 0.066, 3.175, iron);
      k.post(3.529, 0, 0.321, 0.168, 0.223, navy);
      k.box(3.529, 2.784, 0.321, 1.179, 0.914, 0.126, gold);
      for (const side of [-1, 1])
        k.local(3.529, 2.784, 0.321 + 0.067 * side, side === 1 ? 0 : Math.PI, () =>
          k.front(0, 0, 0, 1.09, 0.818, 0xffffff, loopBoard),
        );
      const lane = width - 2.681 - stop.offset;
      const point = (u: number, v: number): V => {
        const p = lane + v;
        return [u, height(x + dx * u - dz * p, z + dz * u + dx * p) - y + 0.077, p];
      };
      for (const q of [-1, 1]) {
        const a = q * 4.779;
        k.quad(
          point(a - 0.081, 1.129),
          point(a + 0.081, 1.129),
          point(a + 0.081, -1.129),
          point(a - 0.081, -1.129),
          gold,
        );
        for (let j = -4; j < 4; j++) {
          const u = j * 1.187;
          k.quad(
            point(u, 1.047 * q + 0.077),
            point(u + 1.187, 1.047 * q + 0.077),
            point(u + 1.187, 1.047 * q - 0.077),
            point(u, 1.047 * q - 0.077),
            gold,
          );
        }
      }
      for (let i = -3; i <= 3; i++) {
        const u = i * 1.169;
        k.quad(
          point(u + 0.583, 0.986),
          point(u + 0.766, 0.986),
          point(u - 0.583, -0.986),
          point(u - 0.766, -0.986),
          gold,
        );
      }
    });
    const solid = (u: number, v: number, w: number, d: number, h: number) => {
      s.city.solid(x + u * dx - v * dz, z + u * dz + v * dx, dx ? w : d, dx ? d : w, h, y - 0.161);
    };
    solid(0, -0.638, 6.064, 0.179, 2.925);
    solid(-3.046, 0.037, 0.182, 1.54, 2.856);
    solid(-1.55, -0.083, 2.39, 0.66, 1.266);
    solid(2.204, -0.246, 1.458, 0.279, 2.559);
    solid(3.529, 0.321, 0.169, 0.169, 3.271);
    s.view.lamps.lamp(x - dz, z + dx, 8.453, 0xffc489, 0.713);
    s.flush(327);
  }
}
