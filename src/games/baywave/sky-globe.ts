import * as T from "three";
import { type Grounds } from "./grounds";
import { Fx, Kit, type V, tone } from "./kit";
import { mailPlane, centerLine, prop } from "./mail-plane";
import { TAU } from "./map";

const { PI, sin, cos } = Math;
const gold = 0xf9ad41,
  red = 0xcc3d31,
  navy = 0x194275,
  teal = 0x229793;
const cream = 0xffedc9,
  sky = 0x6ee8ff,
  blue = 0x287fb6;
const r = 2.334,
  y = 6.654,
  track = 4.318;
const coasts = [
  [
    [-168, 67],
    [-153, 71],
    [-124, 68],
    [-112, 73],
    [-91, 71],
    [-87, 65],
    [-94, 60],
    [-82, 53],
    [-77, 63],
    [-54, 51],
    [-65, 45],
    [-82, 32],
    [-81, 26],
    [-95, 29],
    [-97, 20],
    [-88, 21],
    [-83, 11],
    [-74, 8],
    [-85, 8],
    [-94, 16],
    [-105, 19],
    [-114, 29],
    [-124, 39],
    [-125, 51],
    [-140, 59],
    [-151, 60],
    [-165, 55],
    [-155, 62],
    [-163, 61],
  ],
  [
    [-80, 80],
    [-37, 84],
    [-17, 78],
    [-23, 71],
    [-43, 60],
    [-51, 63],
    [-57, 72],
  ],
  [
    [-81, 0],
    [-73, 12],
    [-61, 11],
    [-46, 0],
    [-35, -6],
    [-42, -22],
    [-53, -31],
    [-63, -41],
    [-68, -55],
    [-74, -51],
    [-71, -27],
    [-76, -12],
  ],
  [
    [-17, 15],
    [-6, 34],
    [9, 37],
    [34, 30],
    [43, 12],
    [51, 11],
    [42, -2],
    [38, -16],
    [26, -34],
    [18, -34],
    [11, -16],
    [9, 3],
    [-1, 6],
    [-13, 6],
  ],
  [
    [-10, 37],
    [-8, 44],
    [0, 46],
    [13, 55],
    [7, 62],
    [24, 71],
    [47, 66],
    [70, 72],
    [101, 76],
    [121, 72],
    [141, 71],
    [161, 67],
    [178, 68],
    [175, 62],
    [164, 61],
    [158, 51],
    [152, 59],
    [139, 53],
    [140, 44],
    [128, 40],
    [129, 34],
    [121, 38],
    [122, 30],
    [108, 19],
    [109, 10],
    [102, 10],
    [103, 2],
    [97, 12],
    [90, 23],
    [77, 8],
    [69, 24],
    [60, 26],
    [47, 30],
    [57, 20],
    [46, 13],
    [35, 31],
    [34, 36],
    [40, 41],
    [30, 45],
    [26, 39],
    [22, 37],
    [16, 45],
    [16, 39],
    [8, 44],
    [1, 41],
    [0, 37],
  ],
  [
    [113, -21],
    [124, -14],
    [135, -12],
    [139, -17],
    [145, -11],
    [153, -25],
    [146, -37],
    [132, -32],
    [115, -35],
  ],
  [
    [48, -12],
    [51, -19],
    [46, -26],
    [43, -20],
  ],
  [
    [-7, 50],
    [-5, 59],
    [1, 56],
    [2, 51],
  ],
  [
    [130, 32],
    [139, 38],
    [140, 45],
    [145, 44],
    [141, 36],
    [133, 31],
  ],
  [
    [97, 5],
    [108, -5],
    [118, -8],
    [106, -9],
  ],
  [
    [108, -3],
    [118, 7],
    [118, -4],
  ],
  [
    [132, -1],
    [144, -3],
    [153, -10],
    [140, -8],
  ],
  [
    [166, -46],
    [172, -38],
    [178, -37],
    [175, -42],
    [169, -47],
  ],
];
function globe(k: Kit) {
  const sphere = (lon: number, lat: number, rad: number): V => {
    const u = (lon * PI) / 180,
      v = (lat * PI) / 180;
    return [sin(u) * cos(v) * rad, sin(v) * rad, cos(u) * cos(v) * rad];
  };
  k.oval(0, 0, 0, r * 2, r * 2, r * 2, navy, Fx.lacquer, 72, 36);
  for (let i = -75; i <= 75; i += 15)
    for (let j = -180; j < 180; j += 5) {
      const a: V = sphere(j, i, r + 0.011),
        b: V = sphere(j + 5, i, r + 0.011);
      k.rod(a, b, i ? 0.016 : 0.03, i ? blue : sky, i ? Fx.chrome : Fx.lamp, 5, undefined, false);
    }
  for (let j = -180; j < 180; j += 30)
    for (let i = -90; i < 90; i += 5) {
      k.rod(sphere(j, i, r + 0.012), sphere(j, i + 5, r + 0.012), 0.017, blue, Fx.chrome, 4, undefined, false);
    }
  for (const land of coasts) {
    const west = Math.min(...land.map((p) => p[0])),
      east = Math.max(...land.map((p) => p[0]));
    const south = Math.min(...land.map((p) => p[1])),
      north = Math.max(...land.map((p) => p[1]));
    for (let z = south; z < north; z += 2) {
      for (let x = west; x < east; x += 2) {
        let inside = false;
        for (let j = 0; j < land.length; j++) {
          const [u, v] = land[j],
            [a, b] = land[(j + 1) % land.length];
          if (v > z + 1 !== b > z + 1 && x + 1 < ((a - u) * (z + 1 - v)) / (b - v) + u) inside = !inside;
        }
        if (!inside) continue;
        const p = (u: number, v: number) => sphere(x + u, z + v, r + 0.044);
        const tile = tone(
          z > 57 ? 0xa8db99 : z > 25 ? 0x54c38c : z > 5 ? 0xfac36a : 0x58cca2,
          0.973 + 0.069 * sin(x * 8.448 + z * 44.351 + x * z * 0.131),
        );
        k.quad(p(0, 0), p(2, 0), p(2, 2), p(0, 2), tile, Fx.lacquer);
      }
    }
    land.forEach(([u, v], i) => {
      const [x, z] = land[(i + 1) % land.length];
      const steps = Math.ceil(Math.hypot(x - u, z - v) / 5);
      const edge = (j: number) => sphere(u + ((x - u) * j) / steps, v + ((z - v) * j) / steps, r + 0.053);
      for (let j = 0; j < steps; j++) k.rod(edge(j), edge(j + 1), 0.038, gold, Fx.chrome, 6, undefined, false);
    });
  }
  for (const [u, v] of [
    [139, 35],
    [104, 2],
    [120, 30],
    [151, -33],
    [31, 30],
    [2, 49],
    [34, -6],
    [-122, 38],
    [-77, 41],
    [-47, -22],
  ]) {
    k.oval(...sphere(u, v, r + 0.062), 0.129, 0.127, 0.128, cream, Fx.lamp, 7, 5);
  }
}

function pedestal(k: Kit) {
  k.post(0, 1.075, 0, 1.926, 0.383, red, Fx.marble, 32, 1.605);
  k.post(0, 1.447, 0, 1.721, 0.082, cream, Fx.lamp, 32);
  k.post(0, 1.523, 0, 1.614, 0.26, navy, Fx.marble, 32, 0.967);
  k.post(0, 1.754, 0, 0.841, 0.63, teal, Fx.chrome, 22, 0.586);
  k.post(0, 2.371, 0, 0.629, 0.206, gold, Fx.chrome, 22);
  k.post(0, 2.55, 0, 0.576, 2.031, teal, Fx.lacquer, 22, 0.36);
  k.post(0, 3.838, 0, 0.838, 0.328, navy, Fx.chrome, 24, 1.15);
  k.post(0, 4.144, 0, 1.176, 0.131, sky, Fx.lamp, 24, 1.085);
  k.post(0, 4.247, 0, 1.134, 0.349, gold, Fx.chrome, 24, 0.881);
  for (let j = 0; j < 9; j++) {
    k.local(0, 2.937, j * 0.001, (TAU * j) / 9, () => {
      const y = 0.316 * sin(4 * j + 0.694),
        a = 1.187 + 0.291 * cos(j * 2.669);
      k.oval(0, y, 0.767, 2.193, 1.177, 1.623, 0x97c0db, Fx.porcelain, 15, 8);
      k.oval(-0.127, y + 0.212, 1.253, 1.607, a, 1.407, 0xfaeee0, Fx.porcelain, 14, 9);
      k.oval(0.577, y + 0.319, 1.537, 0.716, 0.732, 0.746, cream, Fx.porcelain, 13, 8);
      k.oval(0, y + 0.072, 1.891, 0.212, 0.217, 0.223, cream, Fx.lamp, 8, 5);
      k.oval(0.06, y - 0.274, 1.623, 0.111, 0.117, 0.103, sky, Fx.lamp, 8, 5);
    });
  }
}
function contrails(k: Kit) {
  for (let i = 0; i < 2; i++) {
    const a = i * PI;
    k.local(0, 0, 0, a, () => {
      k.rod([0, 0, 2.276], [0, 0, track], 0.056, gold, Fx.chrome, 9);
      k.rod([0, 0, 2.307], [0, 0, 2.704], 0.129, cream, Fx.lamp, 10, 0.062);
      for (let d = -1; d <= 1; d++) {
        const p = (t: number): V => {
          const q = 0.256 + t * 1.251;
          return [-track * sin(q), 0.073 + 0.161 * d + 0.117 * sin(t * 5), track * cos(q) + 0.227 * cos(t * 1.427)];
        };
        const c = d === 0 ? cream : d > 0 ? 0xff5a47 : sky;
        for (let j = 0; j < 36; j++)
          k.rod(
            p(j / 36),
            p((j + 1) / 36),
            0.058 - (0.043 * j) / 36,
            c,
            d ? Fx.lacquer : Fx.lamp,
            6,
            0.058 - (0.043 * (j + 1)) / 36,
            false,
          );
      }
      for (let j = 0; j < 3; j++) {
        const t = 1.641 + j * 0.183;
        k.oval(-track * sin(t), 0.024, track * cos(t), 0.141, 0.161, 0.138, j % 2 ? sky : gold, Fx.lamp, 8, 6);
      }
    });
  }
}

export function skyGlobe(g: Grounds) {
  g.draw(pedestal);
  const root = new T.Group(),
    k = new Kit(),
    view = g.s.view;
  root.name = "Sky globe";
  root.position.set(g.x, y, g.z);
  view.scene.add(root);
  globe(k);
  const earth = view.mesh(k, root);
  earth.rotation.order = "ZXY";
  earth.rotation.z = -0.369;
  const tilt = new T.Group();
  tilt.rotation.set(0.254, 0, 0.159);
  root.add(tilt);
  contrails(k);
  const orbit = view.mesh(k, tilt);
  const planes = [true, false].map((first) => {
    mailPlane(k, first);
    for (const d of [-1, 1]) {
      k.rod([d * 0.114, centerLine + 1.827, -1.567], [d * 0.114, centerLine + 1.819, -0.99], 0.06, cream, Fx.lamp, 7);
      const span = first ? 6.844 : 6.644,
        h = first ? 2.168 : -0.473;
      const sweep = first ? 0.411 : 1.731,
        z = first ? -1.543 : -1.188;
      for (let i = 0; i < 6; i++) {
        const x = 0.577 + 0.062 * i;
        k.oval(
          d * x * span,
          centerLine + h + 0.229 * x,
          z + sweep * x - 1.194 + 0.437 * x,
          0.153,
          0.154,
          0.156,
          first ? gold : cream,
          Fx.lamp,
          8,
          5,
        );
      }
      k.oval(d * 0.132, centerLine + 2.223, 4.971, 0.212, 0.211, 0.226, cream, Fx.lamp, 8, 5);
    }
    const plane = view.mesh(k, orbit);
    plane.scale.setScalar(0.241);
    plane.rotation.set(0, first ? -PI / 2 : PI / 2, 0.337, "YXZ");
    plane.position.set(0, 0, first ? track : -track);
    const offset = new T.Vector3(0, centerLine * 0.241, 0).applyQuaternion(plane.quaternion);
    plane.position.sub(offset);
    prop(k);
    const rotor = view.mesh(k, plane);
    rotor.position.set(0, centerLine, -4.779);
    return rotor;
  });
  return (time: number) => {
    root.visible = root.position.distanceToSquared(view.camera.position) < 424 ** 2;
    if (!root.visible) return;
    const a = (time * TAU) / 12;
    earth.rotation.y = -a / 4 - 0.761;
    orbit.rotation.y = a + 0.248;
    planes[0].rotation.z = a * 23;
    planes[1].rotation.z = a * 27;
  };
}
