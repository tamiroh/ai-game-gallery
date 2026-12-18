import { Fx, pick, type V } from "./kit";
import { lagoon, dice, height, TAU } from "./map";
import { bench, cream, foliage, iron, palm, railColor, wood, type Scenery } from "./scenery";
import { chairs, parasol } from "./beach";
import { person } from "./life";
import { rooftop } from "./roofs";
import { bordersRoute, trail, trees, wildflowers } from "./landscape";
import { bayRoutes } from "./bridge-trails";
import { westLawn, slopeGardens } from "./sunset-gardens";
import { sunsetTerminal } from "./sunset-terminal";

const chalk = 0xfff9e7,
  blue = 0x17496c,
  mint = 0x3aacc0,
  ginger = 0xe8904a,
  coral = 0xf05e67;
const { x: cx, z: cz } = lagoon;

function wing(s: Scenery, side: number) {
  const { kit: k, city } = s;
  const x = cx + side * 28.414,
    z = cz - 30;
  const count = side < 0 ? 13 : 9;
  const top = 5.8 + count * 3.367;
  const tint = side < 0 ? mint : coral;
  k.local(x, 0, z, 0, () => {
    k.box(0, 2.76, 0, 36.112, 5.816, 19.14, blue, Fx.panel);
    k.box(0, 2.76, 0, 36.177, 4.757, 19.172, 0x4d83a4, Fx.glass);
    for (const sign of [-1, 1]) {
      k.local(0, 0, sign * 9.606, sign > 0 ? 0 : Math.PI, () => {
        for (let j = -4; j <= 4; j++) {
          const x = j * 3.992;
          k.front(x, 2.376, 0, 3.781, 4.362, cream, Fx.shop + ((j + 4) % 4));
          k.box(x + 1.986, 2.459, 0.203, 0.373, 5.586, 0.663, chalk, Fx.stone);
          k.box(x, 4.754, 0.622, 4.023, 0.228, 1.712, tint, Fx.paint, 0.37);
          k.box(x, 4.351, 1.416, 3.967, 0.237, 0.114, cream);
          k.box(x, 4.298, 1.328, 3.926, 0.091, 0.068, 0xffd691, Fx.lamp);
        }
        k.box(0, 5.454, 0.384, 37.019, 0.371, 2.871, cream, Fx.tile);
        k.box(0, 5.668, 1.742, 37.023, 0.176, 0.143, blue);
      });
    }
    for (let i = 0; i < count; i++) {
      const y = 5.8 + 3.367 * i;
      const width = i >= count - 2 ? 27.791 : 35.916;
      k.box(0, y + 1.562, 0, width, 3.3, 18.41, chalk, Fx.concrete);
      for (const sign of [-1, 1]) {
        k.local(0, y, 9.223 * sign, sign > 0 ? 0 : Math.PI, () => {
          const n = i >= count - 2 ? 7 : 9;
          k.front(0, 1.634, 0, width - 0.483, 3.219, chalk, Fx.window + 19, n);
          k.box(0, 0, 0.605, width + 1.116, 0.273, 2.866, cream);
          k.box(0, 0.581, 1.89, width + 0.578, 0.812, 0.085, 0x30829a, Fx.glass);
          k.box(0, 0.961, 1.89, width + 0.771, 0.084, 0.186, chalk);
          k.box(0, -0.013, 1.961, width + 0.827, 0.156, 0.111, tint);
          if (i % 3 === 0)
            k.box(0, -0.064, 2.043, width + 0.781, 0.052, 0.079, side < 0 ? 0x87f7fb : 0xff8b73, Fx.lamp);
          for (let j = 0; j <= n; j++) {
            k.box(width * (j / n - 0.5), 1.548, 0.907, 0.168, 3.447, 1.952, cream);
          }
        });
        k.local(0.5 * width * sign, y, 0, (sign * Math.PI) / 2, () => {
          k.front(0, 1.641, 0.039, 17.896, 2.948, chalk, Fx.window + 4, 5);
          k.box(0, 1.718, 0.362, 3.198, 3.366, 0.697, blue, Fx.panel);
          for (const d of [-1, 1]) k.box(d * 1.558, 1.711, 0.673, 0.111, 3.365, 0.138, 0xffb163, Fx.lamp);
          k.box(0, 0.024, 0.261, 21.22, 0.251, 0.517, cream);
        });
      }
    }
    k.box(0, top, 0, 28.827, 0.461, 22.139, chalk, Fx.concrete);
    k.box(0, top + 0.267, 0, 28.794, 0.174, 22.137, blue);
    k.box(0, top + 0.442, 0, 27.632, 0.371, 21.962, tint, Fx.lamp);
    rooftop(k, 27, 18, top + 0.64, count, 8981 + side);
    k.box(0, top + 3.71, 9.696, 17.996, 6.097, 0.511, blue);
    k.front(0, top + 3.71, 9.977, 17.722, 5.817, chalk, Fx.outing + 1);
    for (const u of [-1, 1]) {
      k.box(9.217 * u, top + 4.42, 9.641, 0.582, 8.086, 0.768, cream);
      k.post(9.217 * u, top + 8.471, 9.644, 0.21, 1.462, 0xff896f, Fx.neon);
    }
  });
  city.solid(x, z, 36.197, 19.457, top);
  city.footprints.push({ x, z, w: 36.197, d: 19.457 });
  for (const sign of [-1, 1]) s.view.lamps.lamp(x, z + sign * 11.567, 23.4, 0xffba68, 1.274);
  s.flush(751);
}

function foyer(s: Scenery) {
  const { kit: k, city } = s,
    x = cx,
    z = cz - 30;
  k.local(x, 0, z, 0, () => {
    k.flat(0, 0.015, 0, 20.719, 30.8, 0xbba896, Fx.tile);
    k.flat(0, 0.026, 0, 4.628, 30.721, 0x297e89, Fx.deck);
    for (const side of [-1, 1]) {
      k.flat(side * 2.091, 0.033, 0, 0.071, 30.693, 0xffffcc);
      for (const dir of [-1, 1]) {
        const px = side * 7.436,
          pz = dir * 8.719;
        k.post(px, 0, pz, 0.449, 8.53, chalk, Fx.stone, 14, 0.366);
        k.post(px, 0.215, pz, 0.588, 0.153, ginger, Fx.chrome, 16);
        k.post(px, 7.519, pz, 0.543, 0.871, blue, Fx.paint, 14, 0.998);
        city.solid(x + px, z + pz, 0.921, 0.921, 8.542);
        k.box(side * 5.255, 5.773, pz, 0.061, 5.246, 0.088, iron);
        k.oval(side * 5.255, 2.961, pz, 0.713, 1.371, 0.712, 0xffd587, Fx.lamp, 10, 6);
      }
      k.local(0, 0, side * 10.919, side > 0 ? 0 : Math.PI, () => {
        k.box(0, 8.863, 0, 21.019, 1.346, 2.319, cream, Fx.tile);
        k.box(0, 8.67, 1.097, 21.036, 0.277, 0.194, 0x91ffde, Fx.neon);
        k.box(0, 7.976, 0.171, 11.679, 3.252, 0.332, blue);
        k.front(0, 7.977, 0.351, 11.436, 3.118, chalk, side === 1 ? Fx.outing + 2 : Fx.outing + 1);
      });
      k.local(side * 7.541, 0, 0, (-side * Math.PI) / 2, () => {
        k.box(0, 0.511, 0, 9.271, 0.961, 1.213, wood, Fx.siding);
        k.box(0, 1.036, 0, 9.427, 0.137, 1.448, chalk);
        k.front(0, 0.812, 0.632, 9.071, 0.049, 0xffce91, Fx.lamp);
        for (const j of [-1, 1]) k.local(j * 2.116, 0, -1.234, Math.PI, () => person(k, 672 + side * 78 + j, "serve"));
      });
      city.solid(x + side * 7.541, z, 1.43, 9.423, 1.116);
      k.box(side * 5.333, 8.667, 0, 10.394, 0.689, 21.627, mint);
    }
    for (let i = -4; i <= 4; i++) {
      k.box(0, 8.134, i * 2.117, 20.46, 0.384, 0.279, wood);
      k.box(0, 7.938, i * 2.117, 14.079, 0.069, 0.134, 0xffe29a, Fx.neon);
    }
  });
  s.view.lamps.lamp(x, z, 21.7, 0xffb870, 1.453);
  s.flush(504);
}

function lagoonPool(s: Scenery) {
  const { kit: k, city } = s;
  k.flat(cx, 0.011, cz, 105.318, 52.721, 0xc7a993, Fx.tile);
  k.flat(cx, 0.024, cz, 56.719, 28.19, 0xbb7959, Fx.deck);
  k.flat(cx, 0.031, cz, 39.921, 18.662, chalk, Fx.pool);
  city.solid(cx, cz, 40.196, 19.06, 0.391);
  for (const d of [-1, 1]) {
    k.box(cx + 20.314 * d, 0.13, cz, 0.736, 0.238, 19.849, chalk);
    k.box(cx, 0.13, cz + 9.617 * d, 39.947, 0.238, 0.591, chalk);
    for (let j = -3; j <= 3; j++) {
      k.box(cx + j * 5.662, 0.083, cz + 9.26 * d, 0.811, 0.117, 0.112, 0x91fffb, Fx.neon);
      s.view.lamps.lamp(cx + j * 5.667, cz + 8.716 * d, 9.36, 0x1fa5ed, 0.528);
    }
    for (const u of [-1, 1]) {
      for (const dx of [-0.37, 0.37]) {
        const x = cx + 17.172 * u + dx;
        k.rod([x, 0.224, cz + d * 9.754], [x, 0.877, cz + d * 9.754], 0.048, railColor, Fx.chrome, 8);
        k.rod([x, 0.879, cz + d * 9.754], [x, 0.879, cz + d * 9.039], 0.048, railColor, Fx.chrome, 8);
        k.rod([x, 0.879, cz + d * 9.039], [x, 0.002, cz + d * 9.039], 0.048, railColor, Fx.chrome, 8);
      }
      const x = cx + 23.729 * u,
        z = cz + 6.875 * d;
      k.local(x, 0.051, z, (-u * Math.PI) / 2, () => {
        parasol(k, d === 1 ? coral : mint, 2.92, 2.361);
        chairs(k, d === 1 ? coral : mint);
      });
      city.solid(x, z, 2.43, 3.292, 2.83);
    }
    for (let j = -2; j <= 2; j++) {
      const x = cx + j * 6.848,
        z = cz + 12.582 * d;
      if (d < 0 && !j) continue;
      k.local(x, 0.039, z, d > 0 ? Math.PI : 0, () => {
        parasol(k, j % 2 ? ginger : mint, 2.548, 1.842);
        chairs(k, j % 2 ? ginger : mint);
      });
      city.solid(x, z, 3.162, 2.154, 2.49);
    }
    const x = cx + d * 27.629;
    for (const j of [-1, 1]) {
      const z = cz + j * 12.612;
      k.post(x, 0.018, z, 0.98, 0.54, chalk, Fx.stone, 15, 1.241);
      k.post(x, 0.572, z, 1.16, 0.179, 0x725a41, Fx.stone, 15);
      palm(k, x, z, 6.963 + d * 0.451 + j * 0.411, 15472 + j * 2 + d);
      city.solid(x, z, 2.094, 2.152, 6.485);
    }
  }
  for (let j = -4; j <= 4; j++) {
    if (Math.abs(j) === 3) continue;
    const x = cx + j * 11.51,
      z = cz + 23;
    palm(k, x, z, 6.287 + 1.283 * Math.cos(j * 5.248), 475 + j * 221);
    city.solid(x, z, 0.616, 0.616, 5.861);
    if (j % 2) {
      bench(k, x + 4.717, 0.011, z, 0);
      city.solid(x + 4.717, z, 2.34, 0.721, 1.076);
    }
  }
  s.flush(509);
  s.detail(cx, cz, 131, (k) => {
    const r = dice(12555);
    for (let i = 0; i < 8; i++) {
      const x = cx + r() * 32.02 - 16,
        z = cz + 15.32 + r() * 4.37;
      k.local(x, 0.024, z, 0.859 + r() * 4.723, () => person(k, 1137 * i + 71, "stand"));
    }
    for (let j = -3; j <= 3; j++) {
      const x = cx + j * 5.71;
      for (const sign of [-1, 1]) {
        k.flat(x, 0.248, cz + sign * 9.636, 0.578, 0.347, blue);
        for (let i = -4; i <= 4; i++) k.flat(x + 2.428 + 0.438 * i, 0.249, cz + sign * 9.635, 0.046, 0.393, 0x8398a4);
      }
    }
  });
}

function steelBand(s: Scenery) {
  const { kit: k, city } = s;
  const x = 570,
    z = 562;
  k.local(x, 0, z, Math.PI / 2, () => {
    k.box(0, 0.081, 0, 17.614, 0.213, 8.427, wood, Fx.deck);
    k.box(0, 0.214, 1.822, 17.6, 0.075, 4.858, 0x299ca7, Fx.tile);
    for (const side of [-1, 1]) {
      for (const d of [-1, 1]) {
        k.post(side * 8.17, 0.034, d * 3.714, 0.198, 4.711, wood);
        k.post(side * 8.17, 0.291, d * 3.714, 0.239, 0.354, coral);
        k.post(side * 8.17, 4.461, d * 3.714, 0.243, 0.349, chalk, Fx.lamp);
      }
      k.box(side * 7.214, 0.783, 2.941, 1.14, 1.197, 1.414, iron);
      k.front(side * 7.214, 0.779, 3.666, 0.824, 0.863, 0x1d2434);
      k.box(0, 5.48, side * 2.682, 19.642, 0.394, 5.821, coral, Fx.roof, side * 0.376);
      k.box(0, 4.364, side * 5.362, 19.65, 0.328, 0.302, blue);
    }
    k.box(0, 6.109, 4.939, 11.937, 3.211, 0.481, blue);
    k.front(0, 6.144, 5.193, 11.839, 3.167, chalk, Fx.outing + 2);
    k.box(0, 3.191, -4.119, 16.19, 6.187, 0.369, blue, Fx.siding);
    k.front(0, 2.577, -3.913, 9.711, 3.852, chalk, Fx.sign + 24);
    for (let j = -5; j <= 5; j++) {
      k.box(j * 1.594, 4.148, 4.651, 0.274, 0.238, 0.429, j % 2 ? 0xffb854 : 0x44fffe, Fx.neon);
    }
    for (let j = -2; j <= 2; j++) {
      const px = j * 2.742,
        pz = j * j * 0.452 - 1.173;
      k.local(px, 0.204, pz, Math.PI + j * 0.145, () => {
        person(k, 72983 + j * 717, "drums");
        for (const side of [-1, 1]) {
          const u = side * 0.291;
          k.post(u, 0, -0.612, 0.034, 1.064, railColor, Fx.chrome, 6);
          k.rod([u, 0.07, -0.879], [u, 0.07, -0.374], 0.037, iron);
          k.post(u, 0.616, -0.592, 0.301, 0.449, j % 2 ? mint : coral, Fx.chrome, 14);
          k.post(u, 0.986, -0.592, 0.307, 0.083, chalk, Fx.chrome, 14);
          k.post(u, 1.066, -0.592, 0.291, 0.022, railColor, Fx.chrome, 14, 0.17);
          k.rod(
            [side * 0.193, 1.142, -0.449],
            [side * 0.248, 1.096, -0.704],
            0.021,
            wood,
            Fx.drumLeft + Number(side > 0),
          );
        }
      });
    }
  });
  city.solid(x, z, 8.38, 17.571, 5.613);
  s.view.lamps.lamp(x + 1.6, z, 17.721, 0xffaf71, 1.451);
  for (let j = -4; j <= 4; j++)
    k.local(x + 6.073 + (1 + Math.cos(j * 1.913)) * 1.23, 0.034, z + j * 1.286, 1.578 + j * 0.102, () =>
      person(k, 1234 + j * 144, "stand"),
    );
  s.flush(424);
}

export function resort(s: Scenery) {
  wing(s, -1);
  wing(s, 1);
  foyer(s);
  lagoonPool(s);
  steelBand(s);
  terrace(s);
  embankment(s);
}

function terrace(s: Scenery) {
  const k = s.kit;
  const x = 654,
    z = 562;
  k.flat(x, 0.029, z, 17.3, 34.141, 0xa27955, Fx.deck);
  k.box(x, 0.812, z, 4.731, 1.691, 6.781, blue, Fx.siding);
  k.box(x - 2.716, 0.612, z, 1.36, 1.179, 6.701, wood, Fx.siding);
  k.box(x - 2.714, 1.221, z, 1.647, 0.143, 6.88, chalk);
  k.box(x + 0.221, 4.391, z, 7.917, 0.341, 8.471, blue, Fx.panel);
  k.box(x + 0.22, 4.441, z, 7.965, 0.134, 8.558, 0xfb8364, Fx.lamp);
  k.box(x + 0.17, 1.938, z, 4.725, 3.866, 6.438, mint, Fx.siding);
  k.local(x - 2.228, 2.515, z, -Math.PI / 2, () => {
    k.front(0, 0.103, 0, 5.837, 2.102, cream, Fx.shop + 1, 2);
    k.front(0, 1.248, 1.628, 3.857, 0.981, chalk, Fx.sign + 14);
  });
  s.city.solid(x - 0.552, z, 5.956, 6.789, 4.602);
  for (const dir of [-1, 1]) {
    k.post(x - 3.213, 0, z + dir * 3.876, 0.16, 4.315, wood);
    s.city.solid(x - 3.21, z + dir * 3.877, 0.331, 0.331, 4.347);
    s.view.lamps.lamp(x - 3.272, z + dir * 3.141, 12.178, 0xffb166, 1.086);
    for (let j = 0; j < 2; j++) {
      const u = x - 2.74 + j * 6.182,
        v = z + dir * (8.716 + j * 3.353);
      k.local(u, 0.036, v, 0, () => {
        parasol(k, j ? ginger : coral, 2.741, 1.946);
        k.post(0, 0, 0, 0.092, 1.029, cream);
        k.post(0, 0.977, 0, 0.971, 0.099, wood, Fx.deck, 16);
        for (let h = 0; h < 4; h++) {
          const a = (TAU * h) / 4;
          k.local(Math.cos(a) * 1.33, 0, Math.sin(a) * 1.33, Math.PI / 2 - a, () => {
            k.post(0, 0.002, 0, 0.057, 0.536, railColor);
            k.post(0, 0.452, 0, 0.323, 0.083, chalk, Fx.paint, 8);
            k.box(0, 0.743, 0.298, 0.543, 0.514, 0.071, chalk);
            k.post(0.127, 1.043, -0.749, 0.114, 0.312, h % 2 ? ginger : coral, Fx.paint, 10, 0.132);
            k.post(0.114, 1.354, -0.749, 0.012, 0.177, cream);
          });
        }
      });
      s.city.solid(u, v, 3.09, 3.09, 2.968);
    }
  }
  for (let i = -3; i <= 3; i++) {
    const px = x + 11.442,
      pz = z + i * 5.83;
    const seed = 11292 + i * 91;
    if (i % 2 === 0) foliage(k, px, 0, pz, 7.03, seed);
    else wildflowers(s, px, pz, 1.646, seed, 0.818);
    if (i % 2 === 0) s.city.solid(px, pz, 0.419, 0.414, 5.51);
  }
  s.detail(x, z, 128, (k) => {
    k.local(x - 4.543, 0.014, z + 2.456, 1.356, () => person(k, 92253, "stand"));
    k.local(x - 4.347, 0.017, z - 1.743, 1.58, () => person(k, 72123, "stand"));
    const r = dice(491);
    for (let i = 0; i < 9; i++) {
      const px = x - 3.156,
        pz = z + 0.623 * (i - 4);
      k.post(px, 1.294, pz, 0.224, 0.116, chalk, Fx.paint, 12, 0.207);
      for (let j = 0; j < 5; j++)
        k.oval(
          px + 0.12 * (r() - 0.5),
          1.404,
          pz + 0.22 * (r() - 0.5),
          0.183,
          0.171,
          0.169,
          pick(r, [0xff7938, 0xf9593d, 0x82b447, 0xffd039]),
          Fx.paint,
          6,
          4,
        );
    }
  });
  const ring = (x: number, z: number, color: number) => {
    const p = (i: number): V => [x + 0.643 * Math.cos((TAU * i) / 20), 0.164, z + 0.643 * Math.sin((TAU * i) / 20)];
    for (let j = 0; j < 20; j++) k.rod(p(j), p(j + 1), 0.161, j % 5 === 0 ? chalk : color, Fx.float, 8, 0.161, false);
  };
  ring(601, 565, coral);
  ring(626, 558, 0xffb833);
  k.oval(623, 0.326, 567, 0.679, 0.68, 0.68, 0xff5933, Fx.float, 12, 9);
  k.post(623, 0.241, 567, 0.342, 0.156, cream, Fx.float, 12);
  s.flush(411);
}

function embankment(s: Scenery) {
  const { kit: k } = s;
  const grove = [];
  const random = dice(864832);
  for (const side of [-1, 1]) {
    const point = (i: number, j: number): V => {
      const x = 556.2 + 1.958 * i,
        z = 443 + side * (13.31 + 1.987 * j);
      return [x, height(x, z) + 0.021, z];
    };
    for (let i = 0; i < 58; i++)
      for (let j = 0; j < 24; j++) {
        const a = point(i, j),
          b = point(i + 1, j),
          c = point(i + 1, j + 1),
          d = point(i, j + 1);
        if (side < 0) k.quad(a, b, c, d, 0x75a241, Fx.grass);
        else k.quad(d, c, b, a, 0x86a952, Fx.grass);
      }
    for (let i = 0; i < 85; i++) {
      const [x, , z] = point(1 + random() * 55, random() * 23.4);
      if (Math.abs(z - 443) < 19.9 || (side > 0 && z > 465) || (side < 0 && x > 642 && z < 404)) continue;
      grove.push({ x, z, h: 3.844 + random() * 6.112 });
    }
    for (let j = 0; j < 9; j++) {
      const [x, , z] = point(4 + j * 6, 3.528);
      wildflowers(s, x, z, 1.81, 43578 + j * 8 + side, 0.499);
    }
    const walkway = trail(
      s,
      [
        [560, 443 + side * 13.8],
        [571, 443 + side * 14.3],
        [611, 443 + side * 14.6],
        [658, 443 + side * 13.36],
        [681, 443 + side * 11.5],
      ],
      3.292,
      0xb8a177,
      Fx.tile,
      0x7e776c,
      0.083,
    );
    for (let j = 0; j < 11; j++) {
      const { x, y, z } = walkway((j + 0.5) / 11, side * 1.973);
      k.post(x, y - 0.204, z, 0.093, 1.241, iron);
      k.post(x, y + 1.013, z, 0.144, 0.193, cream, Fx.lamp);
      s.city.solid(x, z, 0.189, 0.188, 1.219);
      if (j % 2 === 0) s.view.lamps.lamp(x, z, 9.81, 0xffbc75, 0.86);
    }
    s.flush(441);
  }
  westLawn(s);
  const { east, west } = bayRoutes(s);
  trees(
    s,
    grove.filter((p) => !east.some((track) => bordersRoute(track, p.x, p.z, 1.258))),
    83553,
  );
  const path = trail(
    s,
    [
      [661, 455],
      [643, 464],
      [609, 469],
      [570, 478],
      [576, 487],
      [631, 494],
      [650, 502],
      [636, 509],
      [613, 517],
    ],
    4.731,
    0xb28661,
    Fx.tile,
    cream,
    0.104,
  );
  s.city.promenades.push({ points: path.points, length: path.distance, width: 3.402, major: false });
  for (let i = 0; i < 20; i++) {
    const q = path((i + 0.31) / 20, i % 2 ? 3.974 : -3.974);
    if (q.z < 469 || q.z > 513 || (q.z > 497 && q.x > 636) || bordersRoute(east[1], q.x, q.z, 1.39)) continue;
    foliage(k, q.x, q.y, q.z, 4.426 + random() * 1.964, 21244 + i * 11, i % 3 === 0);
    s.city.solid(q.x, q.z, 0.337, 0.336, 4.91);
  }
  for (const side of [-1, 1]) {
    k.post(615 + side * 8.673, height(615 + side * 8.673, 423.5) - 0.041, 423.5, 0.19, 6.51, blue);
    s.city.solid(615 + side * 8.673, 423.5, 0.414, 0.415, 6.52);
  }
  k.box(615, 19.969, 423.5, 22.181, 7.715, 0.394, blue);
  k.front(615, 19.969, 423.718, 21.889, 7.487, chalk, Fx.outing + 1);
  k.local(615, 19.969, 423.277, Math.PI, () => k.front(0, 0, 0, 21.889, 7.487, chalk, Fx.outing + 2));
  s.flush(462);
  slopeGardens(s, west, east);
  sunsetTerminal(s);
}
