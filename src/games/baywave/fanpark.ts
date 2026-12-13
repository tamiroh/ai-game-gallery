import { Matrix4 } from "three";
import { Fx, Kit, type V } from "./kit";
import { dice, TAU } from "./map";
import { bench, cream, foliage, iron, railColor, shrub, type Scenery } from "./scenery";
import { develop, dimensions, type Amenity } from "./streetlife";
import { car } from "./vehicles";
import { person } from "./life";

const blue = 0x105579,
  red = 0xe24a3e,
  lemon = 0xffbf33,
  white = 0xfff2d7;

function area(s: Scenery, x: number, z: number, kind: Amenity, seed: number, angle = 0) {
  const [w, d] = dimensions[kind];
  develop(s, { x, y: 0.016, z, w, d, angle, seed, kind });
}

function mast(s: Scenery, x: number, z: number) {
  const k = s.kit;
  k.post(x, 0, z, 0.152, 8.37, railColor, Fx.paint, 7, 0.092);
  k.post(x, 0.004, z, 0.197, 1.068, iron);
  k.box(x, 8.416, z, 2.521, 0.112, 0.216, iron);
  for (const side of [-1, 1]) {
    k.box(x + side * 1.26, 8.274, z, 0.539, 0.284, 1.422, railColor);
    k.box(x + side * 1.26, 8.11, z, 0.483, 0.093, 1.366, white, Fx.lamp);
  }
  s.city.solid(x, z, 0.388, 0.388, 8.528);
  s.view.lamps.lamp(x, z, 21.8, 0xffd9b2, 1.491);
}

function mainLot(s: Scenery) {
  const { kit: k, city } = s;
  const colors = [0xe3dcca, 0x404054, 0xd9dde6, 0x225180, 0xb44035, 0x378d91, 0xc7782d, 0x879aaf, 0x374859];
  const parking: Matrix4[][] = colors.map(() => []);
  const rng = dice(96823);
  const border = (x: number, z: number, w: number, d: number) => {
    k.box(x, 0.192, z, w, 0.361, d, 0xbab5af, Fx.concrete);
    city.solid(x, z, w, d, 0.39);
  };
  k.flat(335, 0.018, 1179, 57.5, 75, 0x535466, Fx.road);
  for (const x of [306.423, 363.573]) {
    border(x, 1179, 0.292, 75);
    for (const z of [1144, 1179, 1214]) mast(s, x, z);
  }
  for (const z of [1141.594, 1216.415]) {
    for (const x of [317.842, 352.158]) border(x, z, 22.92, 0.295);
    for (const side of [-1, 1]) {
      const x = 335 + side * 2.65;
      k.local(x, 0, z, side === 1 ? Math.PI : 0, () => {
        k.flat(0, 0.042, 0, 0.182, 3.816, cream);
        k.tri([-0.704, 0.049, -1.069], [0.704, 0.049, -1.069], [0, 0.049, -2.437], cream);
      });
    }
    k.box(335, 0.111, z, 1.129, 0.191, 4.82, white);
    k.box(335, 1.775, z, 0.429, 3.458, 0.357, iron);
    k.box(335, 3.46, z, 2.374, 2.366, 0.42, blue);
    for (const a of [0, Math.PI])
      k.local(335, 3.46, z, a, () => k.front(0, 0, 0.224, 2.294, 2.286, white, Fx.poster + 22));
    k.box(335, 4.658, z, 2.451, 0.13, 0.67, cream, Fx.neon);
    city.solid(335, z, 1.11, 4.77, 4.741);
    for (const side of [-1, 1]) {
      const px = 335 + side * 5.751;
      k.box(px, 0.71, z, 0.453, 1.375, 0.781, lemon);
      k.box(px, 1.493, z, 0.551, 0.293, 0.816, iron);
      k.box(px, 1.543, z, 0.587, 0.102, 0.836, 0x63ffb3, Fx.lamp);
      k.box(px, 2.92, z, 0.112, 3.679, 0.113, cream, Fx.paint, 0, 0, 0.223 * side);
      for (let j = 0; j < 6; j++)
        k.box(
          px - (j + 0.5) * side * 0.132,
          1.451 + 0.574 * j,
          z,
          0.122,
          0.199,
          0.125,
          red,
          Fx.paint,
          0,
          0,
          0.223 * side,
        );
      city.solid(px, z, 0.54, 0.86, 4.68);
    }
  }
  for (const sign of [-1, 1]) {
    const cx = 335 + sign * 16.849;
    for (let row = 0; row < 4; row++) {
      const mid = 1153.43 + row * 17.02;
      for (const dir of [-1, 1]) {
        const z = mid + 2.761 * dir;
        for (let col = 0; col < 7; col++) {
          const px = cx + (col - 3) * 2.815;
          k.flat(px - 1.407, 0.033, z, 0.103, 5.476, white);
          if (col === 6) k.flat(px + 1.407, 0.033, z, 0.103, 5.476, white);
          k.flat(px, 0.034, mid + 0.171 * dir, 2.821, 0.135, white);
          for (const dx of [-0.713, 0.713]) k.box(px + dx, 0.122, mid + dir * 0.967, 0.519, 0.175, 0.206, 0xc3b7ac);
          if (rng() > 0.611) continue;
          const id = Math.floor(rng() * colors.length);
          const m = new Matrix4().makeRotationY((rng() < 0.75 ? dir > 0 : dir < 0) ? Math.PI : 0);
          const x = px + rng() * 0.17 - 0.085;
          parking[id].push(m.setPosition(x, 0.036, z));
          city.solid(x, z, 1.983, 4.429, id % 3 ? 1.628 : 1.991);
        }
      }
      if (row < 3) {
        const pz = mid + 8.511;
        for (const x of [cx - 10.893, cx - 9.329]) {
          k.flat(x, 0.037, pz, 0.118, 5.29, white);
          for (let h = -2; h <= 2; h++)
            k.local(x, 0, pz + h, Math.PI / 4, () => k.flat(0, 0.039, 0, 0.112, 1.173, lemon));
        }
      }
    }
  }
  for (const [i, spots] of parking.entries()) {
    const model = new Kit();
    car(model, colors[i], i % 3 === 0, false, true, i % 8);
    s.instances(model, spots, 327);
  }
  s.flush(419);
}

function monument(s: Scenery, x: number, z: number, angle: number) {
  const k = s.kit;
  const gold = 0xce9858;
  k.local(x, 0, z, angle, () => {
    k.post(0, 0.014, 0, 3.264, 0.294, 0x526375, Fx.stone, 32);
    k.post(0, 0.31, 0, 3.163, 0.124, 0xf0be68, Fx.lamp, 32);
    k.post(0, 0.433, 0, 2.468, 1.491, blue, Fx.stone, 32, 2.139);
    k.post(0, 1.928, 0, 2.634, 0.17, gold, Fx.chrome, 32);
    k.post(0, 2.098, 0, 1.23, 0.43, iron, Fx.chrome, 20, 0.813);
    k.oval(0, 4.346, 0, 4.551, 4.551, 4.551, white, Fx.white, 36, 22);
    k.local(0, 4.346, 0, -0.39, () => {
      const stitch = (a: number, r: number): V => {
        const b = 0.651 * Math.cos(2 * a) + 0.109;
        return [r * Math.cos(b) * Math.sin(a), r * Math.cos(b) * Math.cos(a), r * Math.sin(b)];
      };
      for (let j = 0; j < 96; j++) {
        const t = (TAU * j) / 96;
        k.rod(stitch(t, 2.275), stitch(t + TAU / 96, 2.275), 0.043, 0x9a6246, Fx.paint, 5, 0.043, false);
      }
    });
    for (const side of [-1, 1]) {
      k.local(0, 1.177, side * 2.331, side > 0 ? 0 : Math.PI, () => {
        k.box(0, 0, 0, 2.286, 1.196, 0.285, gold);
        k.front(0, 0, 0.146, 2.169, 1.065, cream, Fx.island + 14);
      });
    }
  });
  s.detail(x, z, 111, (k) =>
    k.local(x, 4.346, z, angle - 0.39, () => {
      const seam = (t: number, b: number): V => {
        const p = 0.651 * Math.cos(2 * t) + 0.109 + b;
        return [2.301 * Math.cos(p) * Math.sin(t), 2.301 * Math.cos(p) * Math.cos(t), 2.301 * Math.sin(p)];
      };
      for (let j = 0; j < 73; j++) {
        const t = (j * TAU) / 73;
        for (const side of [-1, 1])
          k.rod(seam(t, 0.002), seam(t + 0.041, 0.084 * side), 0.043, red, Fx.paint, 6, 0.031);
      }
    }),
  );
  s.view.lamps.lamp(x, z, 13.515, 0xffb764, 1.044);
  s.city.solid(x, z, 5.779, 5.77, 6.67);
}

function rally(s: Scenery, x: number, z: number, angle: number, n: number) {
  const k = s.kit;
  const random = dice(1734 + n * 712);
  k.local(x, 0, z, angle, () => {
    k.flat(0, 0.026, 0, 20.832, 55.73, 0xb5654e, Fx.brick);
    k.flat(0, 0.035, 0, 7.841, 55.73, 0xd6b18b, Fx.tile);
    for (const side of [-1, 1]) {
      k.flat(side * 4.116, 0.039, 0, 0.318, 55.73, cream);
      k.flat(side * 4.441, 0.039, 0, 0.333, 55.73, blue);
      for (let j = -2; j <= 2; j++) {
        if (j === 0) continue;
        const pos = j * 10.888;
        k.post(side * 7.83, 0.031, pos, 0.086, 7.66, iron, Fx.paint, 6, 0.061);
        k.post(side * 7.83, 0.034, pos, 0.225, 0.389, blue);
        k.oval(side * 7.83, 7.71, pos, 0.27, 0.289, 0.27, lemon, Fx.chrome);
        k.box(side * 7.119, 7.462, pos, 1.671, 0.062, 0.087, cream, Fx.lamp);
        for (const dir of [-1, 1]) {
          k.local(side * 7.049, 5.87, pos + 0.057 * dir, dir === 1 ? 0 : Math.PI, () => {
            const color = j % 2 === 0 ? blue : red;
            k.front(0, 0, 0, 1.212, 3.013, color);
            k.front(0, 0.64, 0.016, 1.18, 1.026, white, Fx.island + 14);
            k.front(0, -0.573, 0.016, 1.219, 0.13, cream);
            k.front(0, -0.851, 0.016, 1.219, 0.273, lemon);
          });
        }
        const px = x + Math.cos(angle) * side * 7.83 + Math.sin(angle) * pos,
          pz = z - Math.sin(angle) * side * 7.83 + Math.cos(angle) * pos;
        s.city.solid(px, pz, 0.254, 0.254, 7.772);
        s.view.lamps.lamp(px, pz, 12.83, j % 2 === 0 ? 0xffaa74 : 0x90d9ff, 0.846);
      }
    }
  });
  const crowd: Array<[number, number, number, number]> = [];
  for (const side of [-1, 1]) {
    for (let i = -2; i <= 2; i++) {
      const a = random() * TAU;
      const count = 2 + Math.floor(random() * 3);
      const u = side * (4.927 + random() * 1.367),
        v = i * 10.43 + 2.472 + random() * 2.713;
      for (let j = 0; j < count; j++) {
        const b = a + (j * TAU) / count;
        crowd.push([u + Math.sin(b) * 0.814, v + Math.cos(b) * 0.814, b, Math.floor(random() * 89148)]);
      }
    }
  }
  s.detail(x, z, 126, (k) =>
    k.local(x, 0.041, z, angle, () => {
      for (const [u, v, a, seed] of crowd) {
        k.local(u, 0, v, a, () => {
          person(k, seed, "stand");
          if (seed % 3) k.oval(0, 1.786, -0.03, 0.503, 0.117, 0.531, seed % 2 ? blue : red, Fx.paint, 9, 5);
          if (seed % 3 === 1) {
            k.rod([0.234, 0.8, -0.158], [0.415, 2.473, -0.22], 0.019, white);
            k.front(0.758, 2.239, -0.219, 0.737, 0.438, white, Fx.island + 14);
            k.local(0.758, 2.239, -0.227, Math.PI, () => k.front(0, 0, 0, 0.737, 0.438, white, Fx.island + 14));
          }
        });
      }
    }),
  );
}

function greens(s: Scenery, x: number, z: number, w: number, d: number, seed: number) {
  const k = s.kit;
  const rng = dice(seed);
  k.flat(x, 0.023, z, w, d, 0x8fb055, Fx.grass);
  for (const side of [-1, 1]) k.flat(x + side * w * 0.5, 0.032, z, 0.292, d + 0.1, cream, Fx.stone);
  const nx = Math.max(1, Math.floor(w / 10.6)),
    nz = Math.max(1, Math.floor(d / 10.6));
  for (let i = 0; i < nx; i++)
    for (let j = 0; j < nz; j++) {
      const px = x + w * ((i + 0.38 + rng() * 0.27) / nx - 0.5),
        pz = z + d * ((j + 0.39 + rng() * 0.25) / nz - 0.5);
      const size = 5.29 + rng() * 5.137;
      foliage(k, px, 0.035, pz, size, seed + i * 233 + j * 932, rng() < 0.185);
      s.city.solid(px, pz, 0.444, 0.444, size * 0.69);
      for (let m = 0; m < 3; m++) {
        const a = rng() * TAU;
        shrub(k, px + Math.cos(a) * 1.538, 0.021, pz + Math.sin(a) * 1.546, 2.391, 0.728 + rng() * 0.427, 2.031);
      }
    }
}

function foodFair(s: Scenery) {
  const k = s.kit;
  k.flat(330, 0.013, 1315, 49.8, 83.273, 0xc2a28d, Fx.tile);
  let seed = 182;
  for (const sign of [-1, 1]) {
    const x = 330 + sign * 12;
    k.flat(x, 0.022, 1314.5, 10.487, 66.31, 0xc76a4f, Fx.brick);
    for (let j = -2; j <= 2; j++) {
      const z = 1314.5 + 13 * j;
      area(s, x, z, "lunch", seed++, (-sign * Math.PI) / 2);
    }
    for (let i = -1; i <= 1; i++)
      area(s, 330 + i * 7.54, 1314.5 + sign * 35.61, "bicycles", 382 + i, sign === 1 ? Math.PI : 0);
    greens(s, x + sign * 8.331, 1314.5, 4.82, 72.43, 75423 + sign);
    mast(s, 330 + sign * 6.651, 1280);
    mast(s, 330 + sign * 6.651, 1349);
    for (let i = -2; i <= 2; i++) {
      const px = 330 + sign * 3.739,
        pz = 1314.5 + 13 * i;
      bench(k, px, 0.024, pz, (sign * Math.PI) / 2);
      s.city.solid(px, pz, 0.772, 2.381, 1.154);
    }
  }
  for (let i = -2; i <= 2; i++) {
    const pz = 1314.5 + 13 * i;
    for (const side of [-1, 1]) {
      k.post(330 + side * 4, 0.017, pz + 3.817, 0.064, 5.57, iron);
      s.city.solid(330 + side * 4, pz + 3.817, 0.172, 0.172, 5.611);
    }
    const at = (u: number): V => [330 + u, 4.557 + 0.063 * u * u, pz + 3.817];
    for (let j = -7; j <= 7; j++) {
      const u = j * 0.53;
      k.rod(at(u - 0.268), at(u + 0.268), 0.027, iron, Fx.wire, 4, 0.027, false);
      const [x, y, z] = at(u);
      k.oval(x, y - 0.13, z, 0.198, 0.281, 0.198, [lemon, cream, red][(j + 9) % 3], Fx.neon, 6, 4);
    }
    s.view.lamps.lamp(330, pz + 3.821, 9.723, 0xffba61, 0.972);
  }
  s.flush(353);
}

export function fanPark(s: Scenery) {
  mainLot(s);
  rally(s, 329, 1252, -Math.PI / 2, 1);
  rally(s, 616, 1252, Math.PI / 2, 2);
  monument(s, 329, 1231, 0.28);
  monument(s, 612, 1274, Math.PI);
  for (const z of [1233, 1271]) {
    for (const x of [308, 348]) area(s, x, z, "garden", x * 82 + z, z < 1252 ? 0 : Math.PI);
  }
  foodFair(s);
  for (let i = 0; i < 2; i++) {
    const x = 590 + i * 28.764;
    area(s, x, 1163, "court", i + 423, 0);
    area(s, x, 1175.924, "bicycles", i + 512, 0);
    mast(s, x - 12.176, 1182);
    area(s, x, 1191, "garden", i + 735, Math.PI);
    area(s, x, 1309, "court", i + 566, Math.PI);
    area(s, x, 1332, "court", i + 774);
  }
  for (const z of [1285, 1354]) {
    for (let i = 0; i < 4; i++) area(s, 581 + i * 14.716, z, "bicycles", 214 + i, z > 1320 ? Math.PI : 0);
  }
  for (const [x, z, w, d] of [
    [386, 1157, 27, 31],
    [398, 1347, 11, 19],
    [372, 1332, 21, 44],
    [418, 1142, 17, 11],
    [569, 1153, 11, 28],
    [552, 1153, 12, 19],
    [605, 1143, 56, 9],
    [640, 1168, 6, 51],
    [591, 1212, 13, 45],
    [640, 1318, 6, 55],
    [567, 1336, 11, 38],
    [551, 1344, 11, 26],
    [531, 1353, 8, 11],
  ])
    greens(s, x, z, w, d, x * 331 + z);
  s.flush(436);
}
