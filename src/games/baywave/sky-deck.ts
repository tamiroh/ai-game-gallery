import { Grounds } from "./grounds";
import { Fx, type Kit, type V } from "./kit";
import { TAU, tower } from "./map";
import { iron, cream, type Scenery } from "./scenery";
import { person } from "./citizens";
import { compass } from "./beacon-quay";
import { pot } from "./architecture";
import { badge } from "./signs";
import { numberPlate } from "./speedway";

const { cos, sin, PI } = Math;
const red = 0xe7472e,
  orange = 0xff7036,
  indigo = 0x32245c,
  night = 0x142c47,
  amber = 0xffb749,
  brass = 0xe9ab4f,
  ivory = 0xfff6db,
  cyan = 0x85f3f6,
  violet = 0xd585f1;
export const lift = { x: tower.x, z: tower.z + 10 };
export const deckFloor = 105.78;
export const deckViews = ["Panorama", "Walk the deck"];
const point = (r: number, y: number, a: number): V => [r * sin(a), y, r * cos(a)];
function ring(k: Kit, y: number, r: number, h: number, w: number, c: number, fx = Fx.paint, n = 32) {
  const l = r * 2 * Math.tan(PI / n);
  for (let j = 0; j < n; j++) {
    const a = (j * TAU) / n;
    k.local(...point(r, y, a), a, () => k.box(0, 0, 0, l + w * 0.182, h, w, c, fx));
  }
}
function doors(k: Kit, sign: number, frame: number) {
  k.box(0, 1.664, 0, 3.372, 3.287, 0.314, frame, Fx.panel);
  k.box(0, 1.457, 0.157, 2.664, 2.899, 0.104, night);
  for (const d of [-1, 1]) {
    k.box(0.62 * d, 1.417, 0.214, 1.211, 2.731, 0.093, 0xb6b3b8, Fx.chrome);
    k.box(0.626 * d, 1.752, 0.257, 0.457, 1.264, 0.066, brass);
    k.front(0.626 * d, 1.75, 0.298, 0.378, 1.167, 0x304663, Fx.glass);
    k.front(0.626 * d, 0.423, 0.274, 1.208, 0.078, frame);
    k.box(1.603 * d, 1.652, 0.187, 0.083, 3.214, 0.062, amber, Fx.lamp);
  }
  k.box(0, 3.043, 0.198, 1.327, 0.35, 0.131, night);
  numberPlate(k, sign, 0, 3.022, 0.277, 0.221, amber, Fx.neon);
  k.box(1.454, 1.42, 0.193, 0.186, 0.393, 0.112, brass, Fx.chrome);
  k.rod([1.454, 1.533, 0.251], [1.454, 1.533, 0.263], 0.051, cyan, Fx.neon, 10);
  k.rod([1.454, 1.34, 0.251], [1.454, 1.34, 0.263], 0.051, whiteLamp, Fx.lamp, 10);
}
const whiteLamp = 0xffeab8;
function foyer(g: Grounds) {
  g.draw((k) => {
    k.post(0, 0, 0, 10.113, 0.021, 0xc5ae91, Fx.marble, 40);
    k.post(0, 0.019, 0, 9.466, 0.009, 0x67787d, Fx.tile, 40);
    k.post(0, 0.029, 0, 8.951, 0.009, 0xceae81, Fx.marble, 40);
    k.post(0, 0.035, 0, 4.291, 5.881, indigo, Fx.panel, 16);
    ring(k, 0.373, 4.216, 0.435, 0.274, brass, Fx.chrome, 16);
    ring(k, 4.74, 4.234, 0.413, 0.316, night, Fx.panel, 16);
    ring(k, 4.908, 4.356, 0.101, 0.213, cyan, Fx.lamp, 16);
    k.post(0, 5.462, 0, 9.561, 0.394, night, Fx.paint, 32, 10.217);
    k.post(0, 5.856, 0, 10.241, 0.196, brass, Fx.chrome, 32);
    k.post(0, 6.051, 0, 9.841, 0.943, indigo, Fx.paint, 32, 8.17);
    ring(k, 5.692, 10.039, 0.118, 0.189, violet, Fx.neon);
    for (const r of [5.113, 8.036]) ring(k, 5.261, r, 0.069, 0.269, whiteLamp, Fx.lamp);
    for (let j = 0; j < 8; j++) {
      const a = ((j + 0.5) * PI) / 4;
      k.local(0, 0, 0, a, () => {
        k.post(0, 0.027, 7.471, 0.693, 0.47, night, Fx.marble, 10);
        k.post(0, 0.48, 7.471, 0.54, 0.142, brass, Fx.chrome, 10);
        k.post(0, 0.602, 7.471, 0.408, 4.376, ivory, Fx.limestone, 12, 0.301);
        k.post(0, 4.49, 7.471, 0.36, 0.631, indigo, Fx.paint, 12, 0.807);
        k.post(0, 5.093, 7.471, 0.871, 0.219, brass, Fx.chrome, 12);
        for (const d of [-1, 1]) k.rod([0, 4.279, 7.473], [d * 1.506, 5.273, 7.473], 0.112, brass, Fx.chrome, 7);
        k.box(0, 2.806, 7.882, 0.167, 2.932, 0.126, indigo);
        k.box(0, 2.805, 7.952, 0.079, 2.787, 0.063, amber, Fx.neon);
        k.box(0, 5.17, 5.926, 0.21, 0.211, 3.41, cream);
        k.flat(0, 0.047, 6, 0.13, 3.873, brass, Fx.marking);
        k.box(0, 2.446, 4.337, 2.134, 3.531, 0.166, brass);
        k.front(0, 2.453, 4.436, 1.984, 3.377, 0xffffff, Fx.poster + 4 + j * 2);
      });
      g.solid(7.471 * sin(a), 7.471 * cos(a), 1.174, 1.174, 5.44);
    }
    for (let j = 0; j < 4; j++) {
      k.local(0, 0, 0, (j * PI) / 2, () => {
        if (j % 2 === 0) {
          k.local(0, 0.048, 4.372, 0, () => doors(k, 106, indigo));
          k.box(0, 3.943, 4.586, 4.061, 1.022, 0.161, indigo);
          k.front(0, 3.943, 4.694, 3.958, 0.915, 0xffffff, Fx.sign + 38);
          k.flat(0, 0.059, 5.272, 2.97, 0.658, amber, Fx.dots);
        } else {
          k.box(0, 2.374, 4.318, 3.383, 3.881, 0.417, night, Fx.panel);
          k.front(0, 2.447, 4.564, 3.217, 2.377, cream, Fx.shop + 5, 1, 1, 0, 11);
          k.front(0, 3.952, 4.564, 3.223, 0.623, 0xffffff, Fx.sign + 42);
          k.box(0, 1.129, 4.773, 3.451, 0.129, 0.716, brass, Fx.chrome);
          k.box(0, 0.65, 4.451, 3.354, 0.735, 0.296, indigo);
        }
        k.box(0, 5.673, 10.031, 7.335, 2.301, 0.481, indigo);
        k.box(0, 5.651, 10.327, 7.236, 2.224, 0.188, brass);
        k.front(0, 5.652, 10.458, 7.019, 2.048, 0xffffff, Fx.sign + 38);
        k.box(0, 4.463, 10.014, 7.46, 0.132, 1.108, night);
        k.box(0, 4.386, 10.382, 7.023, 0.081, 0.173, whiteLamp, Fx.lamp);
        k.box(0, 6.859, 10.102, 7.453, 0.178, 1.027, night);
        for (const d of [-1, 1]) {
          k.rod([d * 2.874, 4.559, 9.692], [d * 2.874, 5.518, 7.818], 0.088, brass, Fx.chrome, 8);
          k.post(d * 3.431, 4.481, 10.494, 0.046, 2.429, amber, Fx.lamp, 7);
        }
      });
      g.lamp(sin((j * PI) / 2) * 6, cos((j * PI) / 2) * 6, 7.911, j % 2 ? 0xffb573 : 0xffdbba, 0.672);
    }
    compass(k, 0, 10, 2.717, 0.057);
    compass(k, 0, -9.336, 2.142, 0.057);
  });
  g.solid(0, 0, 6.841, 6.875, 5.43);
  g.solid(0, 0, 4.111, 9.218, 5.47);
  g.solid(0, 0, 9.468, 4.144, 5.47);
  for (const d of [-1, 1]) {
    g.guest(d * 5.739, d * 0.242, (d * PI) / 2, 0.041);
    g.guest(-d * 4.018, d * 4.273, -d * 2.617, 0.044);
  }
}

function finders(k: Kit) {
  for (const a of [-1, 1]) {
    k.rod([a * 0.089, 1.56, 0], [a * 0.089, 1.394, 0.389], 0.091, night, Fx.panel, 10, 0.153);
    k.rod([a * 0.089, 1.566, -0.024], [a * 0.089, 1.618, -0.108], 0.065, iron, Fx.rubber, 9);
    k.rod([a * 0.089, 1.393, 0.385], [a * 0.089, 1.381, 0.407], 0.128, 0x327799, Fx.glass, 12);
    k.rod([a * 0.169, 1.483, 0.116], [a * 0.294, 1.301, -0.039], 0.046, brass, Fx.chrome, 8);
  }
  k.post(0, 0, 0, 0.221, 0.067, indigo, Fx.paint, 10);
  k.post(0, 0.059, 0, 0.116, 1.294, red, Fx.paint, 9, 0.073);
  k.box(0, 1.164, 0, 0.249, 0.279, 0.239, brass, Fx.chrome);
  k.front(0, 1.164, 0.127, 0.104, 0.012, 0x282539);
  k.oval(0, 1.413, 0.116, 0.223, 0.273, 0.267, ivory, Fx.paint, 8, 6);
}
function panorama(g: Grounds) {
  const y = deckFloor;
  g.draw((k) =>
    k.local(0, y, 0, 0, () => {
      k.post(0, -0.122, 0, 10.681, 0.122, 0xd49a74, Fx.deck, 32);
      k.post(0, -0.086, 0, 7.227, 0.097, 0xe9d2b1, Fx.marble, 32);
      k.post(0, 0, 0, 4.43, 4.331, indigo, Fx.panel, 16);
      k.post(0, 4.197, 0, 10.783, 0.131, ivory, Fx.limestone, 32);
      ring(k, 0.142, 10.297, 0.273, 0.179, red);
      ring(k, 0.542, 10.293, 0.041, 0.086, iron);
      ring(k, 0.821, 10.293, 0.041, 0.081, iron);
      ring(k, 1.092, 10.283, 0.076, 0.127, brass, Fx.chrome);
      ring(k, 3.883, 10.262, 0.692, 0.247, night);
      ring(k, 3.536, 10.282, 0.076, 0.283, amber, Fx.lamp);
      ring(k, 3.951, 8.711, 0.112, 0.519, night);
      ring(k, 3.882, 8.688, 0.058, 0.252, whiteLamp, Fx.lamp);
      ring(k, 3.744, 5.651, 0.267, 0.454, brass, Fx.chrome);
      ring(k, 3.594, 5.641, 0.067, 0.361, violet, Fx.lamp);
      for (let j = 0; j < 16; j++) {
        const a = ((j + 0.5) * TAU) / 16;
        k.local(0, 0, 0, a, () => {
          k.box(0, 2.086, 10.329, 0.163, 4.234, 0.209, ivory);
          k.box(0, 2.258, 10.453, 0.078, 4.568, 0.096, brass);
          k.box(0, 4.077, 7.394, 0.135, 0.257, 6.577, night);
          k.rod([0, 3.479, 10.314], [0, 4.137, 9.347], 0.056, brass, Fx.chrome);
          k.flat(0, 0.024, 8.419, 0.069, 3.687, brass, Fx.marking);
          k.local(0, 0, 10.227, PI, () => {
            k.front(0, 3.819, 0.116, 1.358, 0.367, 0xffffff, Fx.sign + (j % 2 ? 38 : 24));
          });
        });
      }
      for (let j = 0; j < 8; j++) {
        const a = (j * TAU) / 8;
        k.local(0, 0, 0, a, () => {
          k.box(0, 0.579, 10.281, 0.101, 1.071, 0.106, iron);
          if (j % 2 === 0) {
            k.local(0, 0.013, 4.441, 0, () => doors(k, 1, indigo));
            k.box(0, 3.562, 4.588, 2.839, 0.728, 0.156, night);
            k.front(0, 3.562, 4.693, 2.713, 0.642, 0xffffff, Fx.sign + 38);
          } else {
            k.box(0, 1.926, 4.491, 2.944, 2.551, 0.211, night);
            badge(k, 0, 2.317, 4.624, 2.788, 1.479, (["west", "city", "ocean", "east"] as const)[(j - 1) / 2]);
            k.front(0, 1.227, 4.621, 2.767, 0.461, 0xffffff, Fx.sign + 38);
          }
          for (const d of [-1, 1]) k.post(d * 1.656, 0.011, 4.243, 0.111, 4.231, brass, Fx.chrome, 8);
        });
        g.detail(0, 0, 119, (k) =>
          k.local(0, y, 0, a, () => {
            if (j % 2 === 1) {
              k.local(0, 0.022, 10.087, 0, () => finders(k));
              k.local(0.161, 0.013, 5.543, PI + 0.2 * sin(j), () => person(k, 47146 + j * 735, "stand"));
            } else {
              k.flat(0, 0.027, 5.181, 2.466, 0.586, amber, Fx.dots);
              for (const d of [-1, 1]) pot(k, d * 1.41, 0.018, 5.413, 1.114, j + d + 38, true);
            }
            for (const d of [-1, 1]) {
              const a = (d * PI) / 16;
              k.rod(point(10.268, 0.594, a * 0.5), point(10.268, 1.133, a * 0.5), 0.026, iron, Fx.chrome, 6);
            }
          }),
        );
      }
    }),
  );
}
function girders(k: Kit) {
  const rad = (y: number) => 8.14 - 5.225 * sin(y / 76);
  k.post(0, 6.63, 0, 3.87, 111.1, ivory, Fx.panel, 16, 1.18);
  for (let j = 0; j < 8; j++) {
    const a = (j * PI) / 4;
    const pt = (y: number, t = a): V => point(rad(y), y, t);
    for (let i = 0; i < 11; i++) {
      const y = i * 8.56 + 6.913,
        h = y + 8.56;
      const c = i % 4 < 2 ? red : ivory;
      k.rod(pt(y), pt(h), 0.337, c, Fx.paint, 8, 0.304);
      k.rod(pt(y), pt(h, a + PI / 4), 0.128, c, Fx.paint, 6);
      k.rod(pt(y), pt(y, a + PI / 4), 0.166, c, Fx.paint, 6);
      k.post(...pt(y), 0.441, 0.142, orange, Fx.paint, 8);
      if (!(j % 2)) {
        k.rod(point(rad(y) + 0.286, y, a), point(rad(h) + 0.286, h, a), 0.046, i % 4 < 2 ? amber : cream, Fx.lamp, 6);
      }
    }
  }
  for (const h of [23.993, 58.24, 83.936]) {
    const r = rad(h);
    k.post(0, h - 0.221, 0, r + 0.531, 0.47, red, Fx.panel, 24);
    ring(k, h, r + 0.507, 0.111, 0.115, whiteLamp, Fx.lamp, 24);
    ring(k, h + 1.114, r + 0.369, 0.071, 0.073, red, Fx.paint, 24);
    for (let i = 0; i < 24; i++) k.post(...point(r + 0.374, h + 0.197, (i * TAU) / 24), 0.048, 0.972, red, Fx.paint, 5);
  }
  k.post(0, 98.92, 0, 3.578, 5.929, red, Fx.paint, 32, 10.588);
  k.post(0, 104.847, 0, 10.663, 0.821, indigo, Fx.paint, 32);
  ring(k, 105.313, 10.666, 0.324, 0.162, amber, Fx.lamp);
  for (let i = 0; i < 32; i++) {
    const a = (i * TAU) / 32;
    k.rod(point(3.522, 98.943, a), point(10.613, 104.816, a), 0.134, orange, Fx.paint, 6);
  }
  k.post(0, 110.079, 0, 11.297, 0.978, cream, Fx.paint, 32);
  ring(k, 110.551, 11.296, 0.267, 0.14, amber, Fx.lamp);
  k.post(0, 111.026, 0, 9.334, 3.389, orange, Fx.paint, 32, 5.277);
  k.post(0, 114.214, 0, 5.537, 0.581, 0xffb956, Fx.lamp, 24);
  for (let j = 0; j < 8; j++) {
    k.post(0, 114 + j * 5.3, 0, 1.913 - 0.209 * j, 5.32, j % 2 ? red : cream, Fx.paint, 12, 1.725 - 0.21 * j);
    k.post(0, 114 + j * 5.3, 0, 2.463 - 0.226 * j, 0.276, j % 2 ? orange : night, Fx.panel, 12);
  }
  k.post(0, 156.2, 0, 0.592, 0.871, 0xff3937, Fx.neon);
}
export function skyDeck(s: Scenery) {
  const g = new Grounds(s, tower.x, tower.z);
  foyer(g);
  g.solid(0, 0, 15.057, 15.057, 95, 5.319);
  g.solid(0, 0, 21.402, 21.402, 13.461, 100.193);
  g.solid(0, 0, 4.174, 4.174, 44, 113.512);
  g.finish(669);
  panorama(g);
  g.draw(girders);
  s.flush(1624);
}
