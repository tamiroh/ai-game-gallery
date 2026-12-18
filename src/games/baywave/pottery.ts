import { displayWheel, vessel } from "./ceramics";
import { Grounds } from "./grounds";
import { Fx } from "./kit";
import { height, TAU } from "./map";
import { raisedLetters } from "./raised-letters";
import { lantern, type Scenery } from "./scenery";
import { Vapour } from "./steam";

const navy = 0x253449,
  gold = 0xffbd53,
  brick = 0xae5036,
  clay = 0xd5774a,
  cream = 0xffedc1,
  pine = 0x27716a,
  oak = 0xad6a3b,
  timber = 0x653a30;
const { PI, sin, cos } = Math;
const at = (s: Scenery, x: number, z: number) => new Grounds(s, x, z, height(x, z));
export function pottery(s: Scenery) {
  const g = at(s, -439.79, -406.461);
  const wheels: ReturnType<typeof displayWheel>[] = [];
  for (const d of [-1, 1]) {
    const x = d * 6.971;
    counter(g, x, -5.817, d < 0 ? 0 : 6);
    gallery(g, x, 5.288, d < 0 ? 19 : 52);
    wheels.push(displayWheel(s, g.x + x, g.z - 3.151, d < 0 ? 14 : 16));
    g.lamp(x, -2.564, 9.791, 0xffc275, 0.246);
    g.lamp(x, 4.402, 9.844, 0xffd090, 0.364);
    g.guest(x + d * 1.669, -3.511, d * 2.051, height(g.x + x + d * 1.669, g.z - 3.511) - g.base + 0.012);
    g.guest(x - d * 1.982, 3.536, -d * 2.568, height(g.x + x - d * 1.982, g.z + 3.536) - g.base + 0.048);
  }
  roof(g);
  g.finish(577);
  oven(s);
  return (time: number) => {
    for (const turn of wheels) turn(time);
  };
}

function counter(g: Grounds, x: number, z: number, seed: number) {
  const h = height(g.x + x, g.z + z) - g.base;
  g.solid(x, z, 8.167, 1.313, 3.613, h - 0.233);
  g.draw((k) => {
    k.box(x, h + 1.844, z - 0.436, 8.094, 4.627, 0.352, brick, Fx.brick);
    k.box(x, h + 0.296, z, 8.014, 1.049, 1.073, timber, Fx.woodgrain);
    k.box(x, h + 3.571, z + 0.226, 8.021, 0.214, 1.153, oak, Fx.woodgrain);
    for (let j = -2; j <= 2; j++) {
      k.box(x + j * 1.958, h + 1.916, z + 0.445, 0.139, 3.502, 0.162, timber, Fx.woodgrain);
    }
    for (let j = 0; j < 3; j++) {
      k.box(x, h + 0.798 + 0.937 * j, z + 0.137, 8.147, 0.081, 1.011, oak, Fx.woodgrain);
      k.box(x, h + 0.743 + 0.937 * j, z + 0.587, 8.022, 0.042, 0.04, gold, Fx.lamp);
    }
  });
  g.detail(x, z, 63, (k) => {
    for (let j = 0; j < 3; j++) {
      for (let i = 0; i < 8; i++) {
        const id = seed + 8 * j + i,
          u = (i - 3.5) * 0.981;
        const size = id % 6 === 3 ? 0.344 : 0.537 + 0.19 * cos(id * 2.53);
        vessel(k, u, h + 0.841 + j * 0.937, 0.14, size, id);
        k.box(u, h + 0.907 + j * 0.937, 0.614, 0.229, 0.142, 0.019, cream, Fx.paint, -0.24);
        k.box(u, h + 0.918 + j * 0.937, 0.624, 0.129, 0.028, 0.028, navy, Fx.paint, -0.24);
      }
    }
  });
}
function gallery(g: Grounds, x: number, z: number, seed: number) {
  const y = height(g.x + x, g.z + z) - g.base;
  g.solid(x, z, 7.83, 1.837, 1.832, y - 0.255);
  g.draw((k) => {
    for (let i = -1; i <= 1; i++) {
      k.box(x + 3.607 * i, y + 0.331, z, 0.343, 1.192, 1.246, brick, Fx.brick);
    }
    k.box(x, y + 0.896, z, 7.857, 0.128, 1.741, timber, Fx.woodgrain);
    k.box(x, y + 0.993, z, 7.96, 0.069, 1.765, pine, Fx.brocade);
  });
  g.detail(x, z, 73, (k) => {
    for (let i = 0; i < 9; i++) {
      const big = i % 4 === 0;
      const u = (i - 4) * 0.882;
      const id = seed + i;
      vessel(k, u, y + 1.029, big ? 0.04 : -0.376, big ? 0.753 : 0.262, id % 6 === 3 ? 0 : id);
      if (!big) vessel(k, u, y + 1.029, 0.281, 0.25, 3 + ((id * 6) % 42));
    }
    for (const d of [-1, 1])
      for (let i = 0; i < 9; i++) {
        k.box((i - 4) * 0.856, y + 0.684, d * 0.847, 0.839, 0.669, 0.052, d < 0 ? 0x276177 : 0xd43f39, Fx.brocade);
      }
  });
}
function roof(g: Grounds) {
  g.draw((k) => {
    for (const d of [-1, 1]) {
      k.box(0, 5.734, d * 3.991, 27.115, 0.339, 8.461, navy, Fx.roof, d * 0.318);
      k.box(0, 4.398, d * 7.958, 27.251, 0.396, 0.276, timber, Fx.woodgrain);
      k.box(0, 4.073, d * 6.529, 25.979, 0.631, 0.495, timber, Fx.woodgrain);
      k.box(0, 4.237, d * 7.996, 27.246, 0.126, 0.319, cream);
      k.local(0, 0, 6.951 * d, d < 0 ? PI : 0, () => {
        k.box(0, 3.942, 0, 6.721, 1.102, 0.277, pine, Fx.panel);
        for (const t of [-1, 1]) k.box(0, 3.942 + t * 0.503, 0.14, 6.791, 0.079, 0.191, gold, Fx.chrome);
        raisedLetters(k, "KILN ROW", 0, 3.943, 0.187, 0.619, cream, 1.076, Fx.lamp);
      });
      k.local(d * 12.617, 0, 0, (d * PI) / 2, () => {
        k.box(0, 4.066, 0, 13.775, 0.542, 0.361, timber, Fx.woodgrain);
        k.tri([-7.947, 4.337, 0], [7.947, 4.337, 0], [0, 6.942, 0], clay, Fx.brick);
        k.tri([7.947, 4.337, 0], [-7.947, 4.337, 0], [0, 6.942, 0], brick, Fx.brick);
        k.box(0, 5.111, 0.107, 5.763, 1.066, 0.159, pine, Fx.panel);
        raisedLetters(k, "POTTERY", 0, 5.11, 0.234, 0.653, cream, 1.04, Fx.lamp);
        for (let j = 0; j < 9; j++)
          k.box(
            (j - 4) * 0.736,
            3.644,
            0.213,
            0.688,
            0.867 + 0.104 * cos(j * 1.8),
            0.082,
            d > 0 ? pine : 0xb24733,
            Fx.brocade,
          );
      });
      for (const x of [-12.527, -2.936, 2.936, 12.527]) {
        const z = d * 6.377;
        const y = height(g.x + x, g.z + z) - g.base;
        k.box(x, 2.063, z, 0.483, 4.824, 0.466, brick, Fx.brick);
        k.box(x, y + 0.331, z, 0.684, 0.862, 0.648, timber, Fx.cutStone);
        k.box(x, y + 0.773, z, 0.717, 0.118, 0.718, cream);
        k.box(x, 3.763, z, 0.673, 0.317, 0.681, oak, Fx.woodgrain);
        g.solid(x, z, 0.639, 0.641, 4.646, y - 0.196);
      }
    }
    k.box(0, 7.149, 0, 27.564, 0.316, 0.461, timber, Fx.roof);
    for (let j = -3; j <= 3; j++) {
      const x = j * 4.087;
      k.box(x, 4.351, 0, 0.32, 0.262, 13.377, oak, Fx.woodgrain);
      for (const t of [-1, 1]) {
        k.rod([x, 4.402, t * 7.574], [x, 6.87, 0], 0.181, timber, Fx.woodgrain, 6);
        k.rod([x, 4.352, t * 2.096], [x, 6.731, 0], 0.068, timber, Fx.woodgrain);
      }
      k.post(x, 3.838, 0, 0.024, 2.92, navy);
      lantern(k, x, 3.595, 0, j % 2 ? 0xff954f : 0xffdd7f, 0.329);
    }
  });
  g.detail(0, 0, 122, (k) => {
    for (const t of [-1, 1]) {
      for (let i = -14; i <= 14; i++) {
        k.rod([i * 0.93, 4.633, t * 7.993], [i * 0.93, 7.241, 0], 0.09, navy, Fx.roof, 7);
      }
      for (const d of [-1, 1]) {
        for (let j = 0; j < 9; j++) {
          k.box(
            d * 7.711 + (j - 4) * 0.957,
            3.487,
            t * 6.857,
            0.914,
            0.888 + sin(j * 2.2) * 0.13,
            0.066,
            t < 0 ? pine : 0xc65334,
            Fx.silk,
          );
        }
        k.post(2.793 * d, 2.581, 7.42 * t, 0.024, 1.671, navy);
        lantern(k, 2.793 * d, 3.042, 7.42 * t, 0xffad57, 0.356);
      }
    }
  });
  g.lamp(0, 0.136, 11.716, 0xffcb76, 0.416);
  g.lamp(0, 7.517, 10.573, 0xffa54f, 0.524);
}
function oven(s: Scenery) {
  const g = at(s, -451.348, -389.681);
  const smoke = new Vapour();
  g.draw((k) => {
    k.post(0, -0.51, 0, 4.033, 0.851, 0x78504b, Fx.stone, 24);
    k.post(0, 0.316, 0, 3.736, 2.649, brick, Fx.brick, 24, 3.724);
    k.oval(0, 2.784, 0, 7.457, 5.101, 7.457, clay, Fx.brick, 24, 15);
    for (let j = 0; j < 3; j++) {
      k.post(0, 0.546 + j * 1.082, 0, 3.769, 0.151, navy, Fx.chrome, 24);
    }
    k.post(0, 4.813, 0, 1.494, 0.66, navy, Fx.stone, 16);
    k.post(0, 5.46, 0, 1.233, 12.692, brick, Fx.brick, 16, 0.891);
    for (let j = 0; j < 9; j++) {
      k.post(0, 5.89 + j * 1.406, 0, 1.278 - j * 0.038, 0.113, navy, Fx.chrome, 16);
    }
    k.post(0, 17.809, 0, 1.086, 0.322, cream, Fx.stone, 16);
    k.post(0, 18.116, 0, 1.137, 0.22, timber, Fx.brick, 16);
    k.post(0, 18.336, 0, 0.858, 0.039, navy, Fx.stone, 16);
    for (let i = 0; i < 12; i++) {
      const a = (TAU * i) / 12;
      k.rod([sin(a) * 3.74, 2.717, cos(a) * 3.74], [sin(a) * 3.189, 4.019, cos(a) * 3.189], 0.064, navy);
    }
    k.local(0, 0, 0, PI / 2, () => {
      k.box(0, 1.349, 3.423, 3.081, 2.362, 1.181, clay, Fx.brick);
      k.rod([0, 2.391, 2.816], [0, 2.391, 3.996], 1.524, clay, Fx.brick, 22);
      k.rod([0, 2.35, 3.982], [0, 2.35, 4.056], 1.097, navy, Fx.chrome, 22);
      k.box(0, 1.407, 4.039, 2.17, 1.984, 0.043, navy, Fx.paint);
      k.front(0, 1.489, 4.065, 1.872, 1.682, 0xff8a36, Fx.kiln);
      for (let i = -3; i <= 3; i++) k.box(i * 0.275, 1.489, 4.117, 0.076, 1.846, 0.083, navy, Fx.chrome);
      for (const y of [0.47, 2.337]) k.box(0, y, 4.138, 2.449, 0.17, 0.139, navy, Fx.panel);
      k.box(0, 0.293, 4.086, 3.433, 0.646, 1.037, brick, Fx.brick);
      for (let j = 0; j < 15; j++) {
        const a = ((j - 7) * PI) / 15;
        k.box(
          1.323 * sin(a),
          2.329 + 1.323 * cos(a),
          4.074,
          0.25,
          0.515,
          0.311,
          j === 7 ? cream : j % 2 ? 0xde8048 : 0xc36947,
          Fx.stone,
          0,
          0,
          -a,
        );
      }
    });
  });
  g.solid(0, 0, 6.532, 6.521, 5.531, -0.322);
  for (const d of [-1, 1]) {
    g.solid(0, d * 3.554, 3.174, 0.894, 3.464);
    g.solid(d * 3.589, 0, d === 1 ? 1.952 : 0.768, 3.353, 3.568);
  }
  g.solid(0, 0, 2.194, 2.194, 18.321);
  g.lamp(4.322, 0, 8.821, 0xff7621, 0.746);
  g.detail(0, 0, 96, (k) => {
    k.local(0, 0, 0, PI / 2, () => {
      for (let j = 0; j < 13; j++) {
        const x = -0.779 + 0.129 * j;
        k.rod([x - 0.188, 0.667, 4.096], [x + 0.211, 0.916 + 0.269 * cos(1.753 * j), 4.083], 0.061, 0x8d4328, Fx.bark);
      }
      for (let j = -2; j <= 2; j++) {
        k.box(j * 0.293, 2.757, 4.056, 0.191, 0.183, 0.083, 0xff9f41, Fx.lamp, 0, 0, PI / 4);
      }
    });
  });
  smoke.add(g.x, g.base + 18.289, g.z, 2.358, 17, 0.892, 0.911);
  smoke.finish(s);
  g.finish(648);
}
