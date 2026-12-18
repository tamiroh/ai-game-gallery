import { Grounds } from "./grounds";
import { arch, fanlight } from "./arcades";
import { Fx, Kit, tone, type V } from "./kit";
import { dice, TAU } from "./map";
import { stone } from "./garden-craft";
import { cream, iron, foliage, wood, shrub, type Scenery } from "./scenery";
import { spray } from "./waterfall";
const { sin, cos, PI, abs } = Math;
const dark = 0x3c404e,
  red = 0xab523d,
  tan = 0xd8b88b,
  teal = 0x245260,
  brass = 0xdf9846,
  amber = 0xffc578,
  mist = 0x94f8ff;
const up = 10.677;

function spillway(g: Grounds) {
  const r = dice(38145);
  g.draw((k) => {
    const flow = (x: number, w: number, h: number, z: number, advance: number, fine: boolean) => {
      const hit = h + 1.893;
      k.sheet(
        fine ? 4 : 21,
        22,
        (u, v) => {
          const f = 1 - v;
          const p = x + (u - 0.5) * w;
          const bend = 0.153 * sin(p * 2.13 + v * 5.14) + 0.084 * cos(3.887 * p - 11 * v);
          const fall = advance * f * (1 + 0.052 * sin(2.634 * p) + 0.071 * cos(0.846 * p)) + f * bend;
          return [
            p + f * (0.031 * p + 0.171 * sin(1.374 * p + v * 8.1)),
            h + 0.082 + 0.174 * bend - f * f * hit,
            z + fall,
          ];
        },
        (u) => tone(fine ? 0xb1f8fd : 0x278d91, 0.838 + 0.137 * cos(4 * u + 3.217 * x)),
        Fx.torrent,
      );
    };
    for (const [x, w, h, z, d] of [
      [0, 13.94, up, 0.56, 4.08],
      [-12.624, 8.48, up, 0.213, 3.516],
      [12.244, 7.212, up, 0.122, 3.467],
      [-18.669, 1.463, 8.37, 0.324, 1.823],
      [17.592, 1.96, 8.11, 0.217, 2.357],
    ]) {
      flow(x, w, h, z, d, false);
      for (let j = 0; j < w * 0.647; j++) {
        const center = x + cos(j * 3.812 + x) * w * 0.419;
        flow(center, 0.291 + r() * 0.627, h, z - 0.023, d + 0.106 + r(), true);
      }
      for (let j = 0; j < w * 1.41; j++) {
        const px = x + sin(j * 2.71) * w * 0.519;
        k.oval(
          px,
          -1.368 + r() * 0.317,
          d + z + 0.524 * r(),
          1.386 + 1.434 * r(),
          1.683 * r() + 0.643,
          2.061 + 1.832 * r(),
          mist,
          Fx.whitewater,
          8,
          4,
          0.22,
          j,
          0.124,
          0.613,
        );
      }
    }
    for (let i = 0; i < 46; i++) {
      const x = r() * 45 - 22.5,
        z = -r() * 4 - 0.61;
      const y = 6.29 + r() * 0.744;
      k.oval(
        x,
        y,
        z,
        3.571 + 2.741 * r(),
        2.354 + 1.741 * r(),
        2.873 + r() * 2.314,
        0x635c54,
        Fx.basalt,
        7,
        4,
        0.244,
        i,
        r() * 0.439,
        0.839,
      );
      if (i % 3 === 2) shrub(k, x, y - 0.609, z + 1.31, 2.712, 1.333, 2.043);
    }
    for (const d of [-1, 1]) {
      for (let j = 0; j < 19; j++) {
        const x = d * (20.381 + 4 * r());
        const z = 1.331 + r() * 4.712;
        const y = -1.267 + 5 * r();
        stone(k, x, y, z, 2.341 + 3 * r(), y * 1.231 + 6.274 * r() + 2.27, 2.856 + 3 * r(), j + 47 * d);
      }
      stone(k, d * 20.991, 7.411, 0.836, 6.93, 9.667, 6.611, 708 + d);
      stone(k, d * 19.742, 8.331, -0.311, 5.471, 5.181, 5.19, 381 + d);
      foliage(k, d * 22, 6.677, 0.46, 6.972, 1168 + d);
      shrub(k, d * 18.711, 9.345, -0.271, 5.741, 2.211, 4.19);
      g.solid(d * 23, 0.149, 4.213, 3.701, 8.474);
    }
    k.box(0, 8.022, -4.701, 41.619, 4.943, 10.147, dark, Fx.basalt);
    k.flat(0, up, -5.362, 39.762, 11.953, 0x12868e, Fx.pond);
    for (let i = -4; i <= 4; i++) {
      const x = i * 4.517;
      stone(k, x, 10.196, -10.97, 8.617, 5.09, 5.727, 3046 + i);
      if (i % 2 === 0) {
        k.sheet(
          11,
          13,
          (u, v) => {
            const t = 1 - v;
            return [x + (u - 0.5) * (2.416 + 0.612 * t), up + 1.731 * (1 - t * t) - 0.124 * t, -8.763 + t * 2.942];
          },
          () => 0x5bc1c4,
          Fx.whitewater,
        );
      }
    }
    for (const x of [-20.191, -17.415, -7.782, 7.599, 16.797, 19.081]) {
      stone(k, x, 10.468, -0.731, x < 0 ? 1.901 : 1.625, 2.241, 3.811, 12981 + x);
      shrub(k, x, 11.03, -0.714, 1.631, 0.974, 1.723);
    }
  });
  spray(g.s, true);
}

function mill(g: Grounds) {
  g.draw((k) => {
    k.flat(0, 0.031, -4.518, 62.077, 7.928, 0xaf7862, Fx.tile);
    k.flat(0, 0.042, -24.117, 8.207, 32.014, 0xb79a86, Fx.tile);
    k.flat(0, 0.036, -33.493, 61.173, 5.184, 0xb1957e, Fx.tile);
    for (const d of [-1, 1]) {
      k.flat(d * 3.747, 0.049, -24.114, 0.061, 31.913, cream, Fx.marking);
      k.flat(0, 0.049, -4.521 + 3.531 * d, 61.946, 0.096, cream, Fx.marking);
      k.flat(30.239 * d, 0.032, -19.972, 3.693, 37.987, 0xb99b88, Fx.tile);
    }
    k.local(0, 0, -15.976, 0, () => arch(k, 4.201, 3.937, 15.713, 0.834, tan, red));
    k.box(0, 10.336, -15.976, 11.81, 2.479, 15.74, red, Fx.brick);
    for (const i of [-1, 1]) {
      k.local(0, 0, -15.976 + i * 8.051, i > 0 ? 0 : PI, () => {
        k.box(0, 9.997, 0, 6.632, 2.347, 0.514, teal, Fx.panel);
        for (const d of [-1, 1]) k.box(0, 9.997 + d * 1.141, 0.047, 6.793, 0.168, 0.512, brass, Fx.bronze);
        k.front(0, 9.997, 0.277, 6.312, 2.121, 0xffffff, Fx.directory + 7);
      });
    }
    for (let i = 0; i < 4; i++) {
      const z = -9.119 - 4.57 * i;
      k.local(0, 0, z, 0, () => arch(k, 4.123, 3.846, 0.434, 0.476, tan, red, Fx.stone));
      for (const d of [-1, 1]) {
        k.post(d * 3.862, 2.671, z, 0.157, 0.516, amber, Fx.lamp, 8);
        k.post(d * 3.862, 3.164, z, 0.249, 0.208, teal, Fx.paint, 8, 0.088);
        k.box(d * 3.991, 2.634, z, 0.562, 0.124, 0.324, brass, Fx.bronze);
      }
      g.lamp(0, z, 8.02, amber, 0.591);
    }
    for (const d of [-1, 1]) {
      const x = 14.566 * d;
      k.box(x, 5.619, -15.971, 19.18, 11.251, 15.7, red, Fx.brick);
      k.box(x, 11.336, -16.473, 20.447, 0.625, 15.281, tan, Fx.stone);
      k.box(x, 11.986, -16.428, 20.111, 0.776, 15.118, teal, Fx.roof);
      k.box(x, 12.479, -16.461, 20.569, 0.263, 15.553, brass, Fx.bronze);
      k.box(x, 0.567, -15.971, 19.321, 1.143, 16.028, 0x645762, Fx.cutStone);
      for (let n = 0; n < 5; n++) {
        const u = d * (6.941 + 3.793 * n);
        k.box(u, 4.996, -8.015, 0.526, 9.924, 0.624, tan, Fx.stone);
        k.box(u, 2.695, -7.665, 0.419, 0.74, 0.317, mist, Fx.lamp);
        k.box(u, 2.303, -7.644, 0.614, 0.123, 0.392, teal);
        k.box(u, 3.086, -7.633, 0.634, 0.155, 0.438, teal);
        if (n < 4)
          k.local(u + 1.897 * d, 0, -8.087, 0, () => {
            fanlight(k, 0, 1.336, 0, 2.261, 5.94, red, tan, 0x3d97b1, true);
            k.box(0, 5.463, 0, 3.094, 0.199, 1.118, teal);
          });
        if (n % 2 === 0) g.lamp(u, -4.811, 9.621, 0x7ecdf5, 0.771);
      }
      for (const z of [-11.869, -16, -20.131]) {
        k.local(d * 24.194, 0, z, (PI / 2) * d, () => {
          fanlight(k, 0, 2.112, 0, 2.473, 6.582, red, tan, 0x26687a, false);
          k.box(0, 1.824, 0, 3.918, 0.381, 0.371, tan, Fx.stone);
        });
      }
      k.box(24.414 * d, 7.411, -15.976, 0.871, 0.526, 16.096, tan, Fx.stone);
      for (const a of [-1, 1]) {
        k.post(x + 8.133 * a, 0, -23.971, 0.61, 11.93, tan, Fx.stone, 8);
        k.post(x + 8.133 * a, 10.816, -23.971, 0.828, 1.294, teal, Fx.paint, 8, 0.461);
      }
      k.local(x, 0, -23.836, PI, () => {
        for (let i = -3; i <= 3; i++) {
          fanlight(k, i * 2.339, 1.29, 0, 1.373, 4.926, red, tan, 0x2c6473, false);
          k.front(i * 2.339, 8.261, 0.042, 1.488, 1.758, mist, Fx.glass);
          k.box(i * 2.339, 7.222, 0.117, 1.923, 0.221, 0.341, tan, Fx.stone);
        }
        k.box(0, 10.198, 0, 19.621, 0.526, 0.713, tan, Fx.stone);
        k.box(0, 10.429, 0.397, 18.941, 0.116, 0.182, amber, Fx.lamp);
      });
      g.structure(x, -15.971, 20.132, 15.861, 12.52);
      for (const z of [-14.564, -21.361]) g.lamp(d * 26.012, z, 12.798, amber, 0.331);
    }
    for (const d of [-1, 1]) {
      k.post(d * 2.439, 0, -0.084, 0.106, 1.182, iron, Fx.paint, 7);
      k.post(d * 2.439, 1.171, -0.084, 0.211, 0.283, amber, Fx.lamp, 7, 0.197);
      for (let j = 0; j < 3; j++) k.box(0, 0.356 + 0.351 * j, -0.083, 5.043, 0.068, 0.087, teal);
    }
    k.box(0, 7.768, -9.111, 9.931, 4.417, 2.211, dark, Fx.basalt);
  });
  g.s.city.promenade(7, -760.172, 67, -760.172, 3.719);
  g.s.city.promenade(37, -792.7, 37, -760.82, 3.341);
}
function wheel(g: Grounds, d: number) {
  const k = new Kit(),
    x = d * 14.174,
    z = -27.107;
  for (const side of [-1, 1]) {
    const point = (i: number, r: number): V => [sin((TAU * i) / 32) * r, cos((TAU * i) / 32) * r, side * 0.864];
    for (let i = 0; i < 32; i++) {
      k.rod(point(i, 4.241), point(i + 1, 4.241), 0.193, wood, Fx.woodgrain, 7, 0.193, false);
      k.rod(point(i, 3.831), point(i + 1, 3.831), 0.106, brass, Fx.bronze, 7, 0.106, false);
      if (i % 2 === 0) {
        k.rod(point(i, 0.436), point(i, 4.271), 0.121, 0x8d472d, Fx.woodgrain, 6);
        k.rod(point(i, 1.641), point(i + 2, 3.851), 0.064, teal, Fx.paint, 6);
        if (i === 0) k.rod([0, 0, side * 0.471], [0, 0, side * 1.164], 0.79, teal, Fx.paint, 12, 0.548);
      }
      const [px, py, pz] = point(i, 4.246);
      k.oval(px, py, pz + side * 0.13, 0.27, 0.27, 0.231, brass, Fx.bronze, 6, 4);
      if (side > 0) k.box(px, py, 0, 0.137, 0.846, 1.713, wood, Fx.woodgrain, 0, 0, (-TAU * i) / 32 - 0.181);
    }
  }
  const part = g.s.view.mesh(k);
  part.position.set(g.x + x, 5.369, g.z + z);
  g.draw((k) => {
    k.box(x, 0.342, z, 12.381, 0.733, 5.196, 0x5c5764, Fx.cutStone);
    k.flat(x, 0.729, z, 11.983, 4.651, 0x21868e, Fx.pond);
    k.rod([x, 5.369, z - 1.937], [x, 5.369, z + 3.7], 0.298, brass, Fx.bronze, 12);
    k.post(x, 0, z - 1.74, 0.527, 5.303, teal, Fx.paint, 8, 0.346);
    k.rod([x, 5.369, z - 1.671], [x, 5.369, z - 2.056], 0.534, brass, Fx.bronze, 9, 0.172);
    for (const a of [-1, 1]) {
      k.rod([x + 2.822 * a, 0.378, z - 1.74], [x, 5.417, z - 1.74], 0.189, red, Fx.woodgrain, 6);
      k.box(x + a * 6.124, 0.791, z, 0.476, 0.623, 5.231, tan, Fx.stone);
      k.box(x, 0.724, z + a * 2.461, 12.651, 0.561, 0.341, tan, Fx.stone);
    }
    const a = x + 4.241 * d;
    k.box(a, 9.561, z + 2.647, 1.851, 0.311, 5.684, teal, Fx.paint);
    for (const b of [-1, 1]) k.box(a + b * 0.848, 9.88, z + 2.524, 0.171, 0.527, 5.732, brass, Fx.bronze);
    k.sheet(
      8,
      16,
      (u, v) => {
        const y = 1 - v;
        return [
          a + (u - 0.5) * 1.533 + d * (1.267 * y - 0.263),
          9.926 - y * y * 9.413,
          z - 0.226 - 1.243 * y + 0.081 * sin(11 * u + v * 6),
        ];
      },
      () => 0x54b6c8,
      Fx.torrent,
    );
    k.flat(a, 9.907, z + 1.573, 1.511, 3.771, 0x428095, Fx.pond);
    k.oval(a + 0.773 * d, 0.735, z - 1.481, 1.891, 1.27, 1.651, mist, Fx.whitewater, 8, 5, 0.461, d, 0.11, 0.651);
  });
  g.solid(x, z, 12.537, 5.8, 1.161);
  g.lamp(x, z - 1.91, 11.312, 0x83dbfe, 0.584);
  return (t: number) => {
    const p = g.s.view.camera.position;
    part.visible = abs(p.z - g.z) < 261 && abs(p.x - g.x) < 254;
    if (part.visible) part.rotation.z = -d * t * 0.468;
  };
}

function terrace(g: Grounds) {
  const r = dice(27446);
  g.draw((k) => {
    for (const d of [-1, 1]) {
      const x = d * 19.913;
      k.box(x, 15.211, -16.643, 7.329, 5.424, 7.877, red, Fx.brick);
      for (let i = 0; i < 4; i++) {
        k.local(x, 12.451, -16.643, (i * PI) / 2, () => {
          const z = i % 2 === 0 ? 3.973 : 3.692;
          for (const a of [-1, 1]) fanlight(k, 1.412 * a, 0.37, z, 1.477, 3.473, red, tan, teal, i % 2 === 0);
          k.box(0, 4.608, z, 8.187, 0.414, 0.628, tan, Fx.stone);
          k.box(0, 5.261, z, 8.7, 0.298, 1.153, teal);
        });
      }
      k.local(x, 0, -16.643, PI / 4, () => {
        k.post(0, 17.684, 0, 6.351, 3.134, teal, Fx.panel, 4, 1.494);
        k.post(0, 20.778, 0, 1.513, 1.47, tan, Fx.stone, 4, 1.441);
        k.post(0, 21.158, 0, 1.581, 0.735, amber, Fx.lamp, 4, 1.581);
        k.post(0, 22.176, 0, 1.99, 2.134, teal, Fx.panel, 4, 0.088);
      });
      k.post(x, 24.217, -16.643, 0.214, 1.884, brass, Fx.bronze, 7, 0.061);
      k.oval(x, 25.578, -16.643, 0.736, 0.782, 0.725, brass, Fx.bronze, 9, 5);
      for (const z of [-14, -19.566]) {
        for (let j = 0; j < 10; j++) {
          const px = d * (0.436 + j * 1.359);
          const h = 3.019 + r() * 2.979;
          stone(k, px, 12.4, z, 5.374, h, 5.891, 287 + j * 31);
          if (j % 3 === 0) foliage(k, px, 13.299, z, 3.876 + r() * 3.474, 726 + j * 471 + d);
        }
      }
      for (let j = 0; j < 7; j++) {
        const u = d * (26.401 + r() * 0.851);
        const z = 6.238 + j * 5.721;
        foliage(k, u, 0, z, 6.772 + 3.29 * r(), (j + 7) * 3445 + d);
        g.solid(u, z, 0.683, 0.681, 5.877);
      }
      k.flat(d * 30.413, 0.03, 19.157, 3.721, 42.231, 0xaf937e, Fx.tile);
      for (const x of [d * 26.735, d * 33.351]) {
        k.post(x, 0, 3.991, 0.192, 4.177, teal, Fx.paint, 8);
        k.post(x, 0, 3.991, 0.31, 0.846, tan, Fx.stone, 9);
        k.post(x, 4.126, 3.991, 0.367, 0.43, amber, Fx.lamp, 8);
        g.solid(x, 3.991, 0.442, 0.451, 4.269);
      }
      k.box(d * 30.043, 3.961, 3.991, 7.299, 1.564, 0.462, teal);
      k.front(d * 30.043, 3.961, 4.251, 7.011, 1.484, 0xffffff, Fx.directory + 7);
      k.box(d * 30.043, 4.783, 3.991, 7.547, 0.226, 1.191, red);
      g.lamp(d * 30.043, 4.326, 12.71, amber, 0.618);
    }
  });
  for (const d of [-1, 1]) {
    for (const z of [-11, -20, -28]) {
      const u = d * 26.917;
      if (g.tree(u, z, 6.773 + r() * 2, Math.abs(z) === 20 ? 4 : 1)) g.planter(u, z, 1.83, 4.897, red, true);
    }
    for (const x of [8, 20, 26]) {
      g.tree(d * x, -37.657, 6.8 + r(), x === 20 ? 4 : 0);
      if (x !== 26) g.seat(d * x, -36.178);
    }
    g.sitter(8 * d + 0.27, -36.178);
    g.post(13.619 * d, -36.419, teal, amber);
    g.lamp(d * 15.448, 1.314, 13.191, 0x75d7ff, 0.698);
  }
}
export function canalFalls(s: Scenery) {
  const g = new Grounds(s, 37, -756);
  spillway(g);
  mill(g);
  terrace(g);
  const west = wheel(g, -1),
    east = wheel(g, 1);
  g.finish(816);
  return (t: number) => {
    west(t);
    east(t);
  };
}
