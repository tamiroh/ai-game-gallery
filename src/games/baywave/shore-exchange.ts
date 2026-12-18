import { Grounds } from "./grounds";
import { Kit, Fx, type V } from "./kit";
import { clockFace, timepiece } from "./carillon";
import { glazing } from "./glasshouse";
import { TAU } from "./map";
import { cream, railColor, vending, type Scenery } from "./scenery";
import { badge } from "./signs";
import { raisedLetters } from "./raised-letters";
import { suitcase } from "./sunset-terminal";
import { pot } from "./architecture";

const { sin, cos, PI } = Math;
const ink = 0x203750,
  teal = 0x197c86,
  cab = 0xe15843,
  gilt = 0xf5ba68,
  light = 0xffe5a4;
const center = { x: 986, z: -179 };
const at = (i: number, r: number, y: number): V => [r * sin((i * TAU) / 32), y, r * cos((i * TAU) / 32)];
const edge = 2.011,
  radius = 1.52,
  dialHeight = 4.433;

function rotunda(g: Grounds) {
  const panes = new Kit();
  g.draw((k) => {
    k.post(0, 0.081, 0, 3.31, 0.411, ink, Fx.panel, 32);
    k.post(0, 0.492, 0, 3.416, 0.164, 0xab7251, Fx.deck, 32);
    k.post(0, 0.651, 0, 2.867, 0.405, teal, Fx.siding, 32, 2.548);
    k.post(0, 1.04, 0, 2.529, 0.101, gilt, Fx.chrome, 32);
    k.post(0, 1.141, 0, 2.374, 1.337, ink, Fx.panel, 16, 1.995);
    k.box(0, dialHeight, 0, 4.008, 3.99, 4.008, teal, Fx.siding);
    for (const y of [2.478, 6.43]) {
      k.box(0, y, 0, 4.457, 0.223, 4.457, ink, Fx.panel);
      k.box(0, y + (y > 4 ? 0.14 : -0.14), 0, 4.369, 0.106, 4.369, gilt, Fx.chrome);
    }
    k.post(0, 6.591, 0, 2.513, 1.663, cream, Fx.concrete, 16, 3.24);
    k.post(0, 7.636, 0, 3.11, 0.147, light, Fx.lamp, 16);
    k.post(0, 8.122, 0, 3.238, 0.318, teal, Fx.panel, 24);
    for (let j = 0; j < 4; j++)
      k.local(0, 0, 0, PI * 0.5 * j, () => {
        for (const d of [-1, 1]) k.box(d * 1.927, 4.361, 2.008, 0.102, 3.807, 0.136, gilt, Fx.chrome);
        k.local(0, dialHeight, edge, 0, () => clockFace(k, radius));
      });
    for (let i = 0; i < 32; i++) {
      const a = at(i, 3.112, 8.092),
        b = at(i, 11.996, i % 2 ? 9.049 : 9.644),
        c = at(i, i % 2 ? 15.493 : 16.631, i % 2 ? 9.414 : 10.484);
      const d = at(i + 1, 3.112, 8.092),
        e = at(i + 1, 11.996, i % 2 ? 9.644 : 9.049),
        f = at(i + 1, i % 2 ? 16.631 : 15.493, i % 2 ? 10.484 : 9.414);
      const low = at(i, 10.539, 8.086);
      k.rod(a, b, 0.173, ink, Fx.panel, 7, 0.121);
      k.rod(b, c, 0.118, cream, Fx.panel, 6, 0.097);
      k.rod(c, f, 0.244, teal, Fx.panel, 7);
      k.rod(b, e, 0.161, gilt, Fx.chrome, 6);
      k.rod(at(i, 2.662, 7.068), low, 0.118, cream, Fx.panel, 6, 0.085, false);
      k.rod(low, b, 0.087, railColor, Fx.chrome, 6);
      k.rod(low, c, 0.077, railColor, Fx.chrome, 6, 0.077, false);
      k.rod(low, at(i + 1, 10.539, 8.086), 0.078, i % 4 < 2 ? light : teal, i % 4 < 2 ? Fx.lamp : Fx.panel, 6);
      if (i % 4 < 2) {
        k.quad(a, b, e, d, i % 4 ? 0xe8d0a8 : 0xd3bc9c, Fx.wicker);
        k.quad(d, e, b, a, i % 4 ? 0xe8d0a8 : 0xd3bc9c, Fx.wicker);
      } else panes.quad(a, b, e, d, 0xffffff, Fx.glass, 4, 1);
      panes.quad(b, c, f, e, 0xffffff, Fx.glass, 2, 1);
      k.rod(at(i, 2.418, 8.295), at(i, 1.237, 13.483), 0.154, i % 2 ? teal : ink, Fx.panel, 6, 0.074, false);
      if (i % 4 === 0) {
        k.rod(at(i, 2.414, 12.216), b, 0.051, railColor, Fx.chrome, 6);
        const [x, , z] = at(i, 9.966, 0);
        g.lamp(x, z, 10.77, light, 0.537);
      }
    }
    k.post(0, 13.159, 0, 1.748, 0.97, ink, Fx.panel, 24);
    k.post(0, 13.994, 0, 1.768, 0.122, light, Fx.lamp, 24);
  });
  g.solid(0, 0, 4.878, 4.878, 8.021);
  g.solid(0, 0, 2.687, 6.625, 1.27);
  g.solid(0, 0, 6.625, 2.687, 1.27);
  g.lamp(0, 0, 13.771, light, 0.719);
  glazing(g, panes);
  g.finish(788);
  return timepiece(g.s, dialHeight, radius, edge, center);
}

function paving(g: Grounds) {
  g.draw((k) => {
    k.flat(0.724, 0.068, 5.967, 61.221, 68.548, 0xc6b7a2, Fx.tile);
    k.flat(21.184, 0.075, -10.753, 16.438, 8.397, 0x6d8c92, Fx.tile);
    for (const d of [-1, 1]) {
      k.flat(15.938, 0.077, d * 6.054, 29.859, 0.119, gilt, Fx.marking);
      k.flat(d * 9.971, 0.077, 6.321, 0.113, 66.749, teal, Fx.marking);
      k.flat(d * 10.312, 0.077, 6.321, 0.161, 66.749, ink, Fx.marking);
      k.flat(0.51, 0.074, 7.626 + d * 24.931, 59.403, 0.337, ink, Fx.marking);
    }
    for (let i = 0; i < 32; i++) {
      for (const [r, w, c, y] of [
        [3.511, 1.193, teal, 0.081],
        [4.82, 0.096, gilt, 0.081],
        [12.132, 0.317, ink, 0.081],
        [12.731, 0.155, gilt, 0.081],
      ]) {
        k.quad(at(i, r, y), at(i + 1, r, y), at(i + 1, r + w, y), at(i, r + w, y), c, Fx.marking);
      }
      k.tri(
        at(i - 0.135, 5.047, 0.084),
        at(i + 0.135, 5.047, 0.084),
        at(i, i % 4 ? 5.366 : 5.872, 0.084),
        i % 4 ? ink : cab,
      );
    }
  });
}

function shelter(g: Grounds) {
  g.draw((k) => {
    k.box(19.591, 4.175, -5.971, 17.399, 0.361, 3.126, teal, Fx.panel);
    k.box(19.591, 3.949, -5.971, 17.121, 0.113, 0.538, light, Fx.lamp);
    for (const x of [11.561, 27.546]) {
      k.post(x, 0.052, -4.988, 0.142, 4.473, ink, Fx.panel, 7);
      k.post(x, 0.052, -4.988, 0.247, 0.781, railColor, Fx.chrome, 7);
      k.rod([x, 2.424, -4.988], [x, 4.117, -7.265], 0.116, ink, Fx.panel, 6);
    }
    k.local(21.523, 4.968, -5.112, PI, () => {
      k.box(0, 0, 0, 10.476, 1.982, 0.359, ink, Fx.panel);
      const label = () => badge(k, 0, 0.032, 0.237, 10.192, 1.822, 106);
      label();
      k.local(0, 0, 0, PI, label);
    });
  });
  for (const x of [11.561, 27.546]) g.solid(x, -4.988, 0.537, 0.533, 4.653);
  g.lamp(20.531, -5.839, 10.336, 0xbbddff, 0.762);
  for (const x of [11.67, 22.591, 26.4]) {
    g.seat(x, -3.246, 0);
    if (x < 25) g.sitter(x - 0.517, -3.246);
  }
  g.detail(12.31, -3.327, 82, (k) => suitcase(k, 0, 0.037, 0xd45945, 0.217));
  g.guest(19.881, -1.797, -0.538, 0.069);
}

function overpass(k: Kit, x: number) {
  const point = (i: number, d: number): V => {
    const a = (PI * i) / 16;
    return [x + 3.901 * cos(a), 2.712 + 1.176 * sin(a), d * 3.307];
  };
  for (let i = 0; i < 16; i++) {
    const a = point(i, 1),
      b = point(i + 1, 1),
      u = point(i, -1),
      v = point(i + 1, -1);
    k.quad(a, b, v, u, teal, Fx.panel);
    for (const d of [-1, 1]) {
      const e = d > 0 ? b : u,
        f = d > 0 ? a : v;
      const c: V = [e[0], 4.289, e[2]],
        p: V = [f[0], 4.289, f[2]];
      k.quad(e, f, p, c, ink, Fx.panel);
      k.rod(e, f, 0.076, i % 4 === 0 ? light : gilt, i % 4 === 0 ? Fx.lamp : Fx.chrome, 6, 0.076, false);
    }
  }
}

function stationStores(g: Grounds) {
  const colors = [0x336991, 0xaa3e47, 0x48847b, 0x7d453b];
  for (const d of [-1, 1]) {
    const z = d < 0 ? -21.699 : 30.841;
    const a = d === -1 ? 0 : PI;
    const x = -0.145;
    g.draw((k) =>
      k.local(x, 0, z, a, () => {
        k.box(0, 5.573, 0, 43.536, 2.776, 6.248, cream, Fx.concrete);
        k.box(d * 4.431, 2.112, 0, 34.674, 4.192, 6.248, cream, Fx.concrete);
        overpass(k, -d * 16.842);
        k.box(-d * 16.908, 4.241, 0, 8.479, 0.754, 6.428, teal, Fx.panel);
        for (const side of [-1, 1]) {
          k.box(-d * 16.814, 3.821, side * 1.854, 2.022, 0.112, 0.391, light, Fx.lamp);
          k.box(-d * 12.981, 1.926, side * 2.94, 0.239, 3.889, 0.433, teal, Fx.panel);
        }
        k.box(-d * 21.321, 1.911, 0, 1.041, 4.233, 6.247, ink, Fx.panel);
        k.local(-d * 16.866, 4.652, 3.152, 0, () => {
          k.box(0, 0, 0, 7.932, 1.189, 0.296, teal, Fx.panel);
          badge(k, 0, 0.019, 0.164, 5.721, 1.111, 106);
        });
        k.box(0, 6.857, 0, 44.498, 0.764, 8.871, teal, Fx.panel);
        k.box(0, 6.327, 0, 44.787, 0.313, 9.697, ink, Fx.panel);
        k.box(0, 5.894, 3.197, 42.854, 0.792, 0.206, 0x437894, Fx.glass);
        for (let j = -10; j <= 10; j++) k.box(j * 2.073, 5.873, 3.291, 0.099, 0.904, 0.132, gilt);
        for (const side of [-1, 1]) {
          if (side === d) k.box(side * 20.414, 1.756, -3.183, 1.849, 3.513, 0.313, ink, Fx.panel);
          k.box(side * 10.202, 7.344, 0.211, 13.466, 0.197, 6.891, 0x24315c, Fx.solar);
        }
        k.box(d * 4.324, 3.513, -3.119, 29.437, 2.154, 0.164, 0x456485, Fx.glass);
        for (let i = -4; i <= 4; i++) k.box(d * 4.324 + i * 3.441, 3.533, -3.167, 0.237, 2.178, 0.262, teal, Fx.panel);
        k.box(0, 4.788, -3.258, 40.473, 0.284, 0.688, cab);
        for (const side of [-1, 1])
          k.local(side * 21.842, 0, 0, (side * PI) / 2, () => {
            k.box(0, 2.86, 0, 6.393, 5.819, 0.273, ink, Fx.panel);
            badge(k, 0, 3.796, 0.176, 5.76, 2.236, 106);
            k.box(0, 1.29, 0.112, 3.811, 2.58, 0.174, railColor, Fx.chrome);
          });
      }),
    );
    g.structure(x - 4.431, z, 35.019, 6.656, 7.377);
    g.solid(x + 21.378, z, 1.157, 6.667, 7.192);
    g.lamp(x + 16.97, z, 11.377, light, 0.722);
    for (let j = 0; j < 4; j++) {
      const u = x + (j - 2) * 8.455;
      const shop = (d < 0 ? [13, 8, 2, 7] : [1, 6, 20, 4])[j];
      g.shop(u, z - d * 3.208, 8.312, shop, a, colors[(j + (d > 0 ? 2 : 0)) % colors.length]);
      g.lamp(u, z - d * 5.073, 9.913, light, 0.458);
    }
    g.detail(
      x,
      z,
      141,
      (k) => {
        k.box(0, 7.712, 3.54, 16.183, 1.784, 0.477, ink);
        raisedLetters(k, d < 0 ? "BAY EXPRESS" : "SKYPORT SHORE", 0, 7.764, 3.898, 1.036, 0xffc663, 1.025, Fx.lamp);
      },
      a,
    );
  }
}

export function shoreExchange(s: Scenery) {
  const g = new Grounds(s, center.x, center.z);
  paving(g);
  stationStores(g);
  shelter(g);
  for (const d of [-1, 1]) {
    g.seat(-20.822, d * 8.371, d > 0 ? PI : 0);
    g.sitter(-20.311, d * 8.371, d > 0 ? PI : 0);
    g.guest(-24.437, d * 3.263, PI / 2, 0.073);
    g.detail(-23.513, d * 1.631, 96, (k) => suitcase(k, 0, 0.064, teal, -1.347));

    g.seat(11.062 * d, 20.366, 0);
    g.sitter(10.745 * d, 20.366, 0);
    g.post(25.434 * d, 16.66, teal, light, 5.161);
    g.post(25.43 * d, 29.775, teal, light, 5.161);
    g.post(d * 24.742, -20.97, teal, light, 5.161);
    g.planter(d * 11.748, 14.872, 1.974, 3.196, cream);
    g.detail(d * 11.748, 14.872, 114, (k) => pot(k, 0, 0.649, 0, 2.665, 366 + d, false));
  }
  for (const [x, z, c] of [
    [-16.128, -12.909, 4],
    [11.502, -12.853, 2],
    [-20.39, 20.432, 1],
    [20.364, 20.524, 4],
    [25.201, 9.213, 4],
    [-25.434, -16.031, 2],
  ]) {
    g.tree(x, z, c === 4 ? 5.413 : 6.017, c);
    g.planter(x, z, z > 20 ? 4.812 : 2.53, 2.239, 0xa69687, true);
  }
  for (const d of [-1, 1]) {
    g.tree(-23.211, d * 12.286, 5.551, 2);
    g.planter(-21.217, d * 12.287, 5.898, 2.198, 0xe6aa7a, true);
    const z = d * 4.411;
    g.seat(-11.822, z, PI / 2);
    if (d < 0) g.sitter(-11.822, z + 0.611, PI / 2);
  }
  g.planter(23.321, 3.661, 3.692, 0.986, 0xe6aa7a);
  g.guest(-4.873, -1.382, -1.821, 0.081);
  g.guest(-5.834, -0.896, 1.367, 0.081);
  g.guest(6.226, 12.455, 2.674, 0.081);
  g.detail(23.241, 4.476, 126, (k) => vending(k, 0, 0.072, 0, 0, true));
  g.solid(23.241, 4.476, 1.378, 0.851, 2.077);
  g.guest(3.833, 2.664, 0.774, 0.081);
  return rotunda(g);
}
