import { Group } from "three";
import { person, reader } from "./citizens";
import { Fx, Kit, type V } from "./kit";
import { lunaCounter } from "./luna-counter";
import { dessert, shell } from "./luna-desserts";
import { headphones } from "./luna-display";
import { face, pupil } from "./street-cats";
import { TAU, smooth } from "./map";
import type { PrismHall } from "./prism-hall";
import { raisedLetters } from "./raised-letters";

const { PI, cos, sin } = Math;
const cream = 0xffefd6,
  gold = 0xe6a040,
  red = 0xdc3562,
  rose = 0xef7296,
  pink = 0xffb2b9,
  mint = 0x29b9b4,
  honey = 0xffbe5b,
  cherry = 0xe92f45,
  pine = 0x387f7d,
  cocoa = 0x5b2336,
  coffee = 0x4b2632,
  ink = 0x26223d;
const flavors = [mint, honey, pink, rose, 0x8ac165, 0x9494e5];
const back = 10.967;
function heart(k: Kit, x: number, y: number, z: number, r: number, c: number) {
  for (const d of [-1, 1])
    k.oval(
      x + d * 0.314 * r,
      y + r * 0.138,
      z,
      0.913 * r,
      1.332 * r,
      0.432 * r,
      c,
      Fx.lacquer,
      14,
      8,
      0,
      0,
      -d * 0.595,
    );
  const a: V = [x - r * 0.611, y - 0.327 * r, z],
    b: V = [x, y - 0.987 * r, z],
    e: V = [x + r * 0.626, y - 0.313 * r, z];
  k.tri(a, b, e, c, Fx.lacquer);
}

function cup(k: Kit, x: number, y: number, z: number, c: number) {
  k.post(x, y, z, 0.121, 0.024, cream, Fx.porcelain, 12);
  k.post(x, y + 0.018, z, 0.072, 0.173, c, Fx.lacquer, 14, 0.104);
  k.post(x, y + 0.19, z, 0.11, 0.019, cream, Fx.paint, 14);
  k.post(x, y + 0.206, z, 0.096, 0.006, coffee, Fx.paint, 14);
  k.ring(x + 0.117, y + 0.112, z, 0.057, 0.015, cream, Fx.paint, 10);
}
function sundae(k: Kit, x: number, y: number, z: number, c: number) {
  k.post(x, y, z, 0.083, 0.034, mint, Fx.chrome, 12);
  k.post(x, y + 0.023, z, 0.046, 0.083, cream, Fx.chrome);
  k.post(x, y + 0.103, z, 0.061, 0.287, c, Fx.lacquer, 14, 0.121);
  k.post(x, y + 0.387, z, 0.13, 0.026, cream, Fx.paint, 14);
  k.oval(x - 0.014, y + 0.439, z, 0.173, 0.166, 0.173, cream, Fx.paint, 12, 6);
  k.oval(x + 0.046, y + 0.498, z, 0.06, 0.057, 0.061, cherry, Fx.lacquer, 10, 6);
  k.rod([x - 0.073, y + 0.348, z], [x - 0.137, y + 0.616, z + 0.023], 0.014, red);
}

function kitchen(k: Kit) {
  for (const d of [-1, 1]) {
    const x = d * 3.388;
    k.box(x, 1.533, -0.066, 1.846, 0.616, 0.544, d > 0 ? rose : mint, Fx.lacquer);
    k.box(x, 1.538, 0.242, 1.692, 0.567, 0.098, cocoa, Fx.panel);
    k.box(x, 1.918, 0, 1.896, 0.275, 0.791, gold, Fx.chrome);
    k.box(x, 1.948, 0, 1.921, 0.141, 0.803, d > 0 ? red : mint, Fx.lacquer);
    k.box(x, 1.244, 0.156, 1.936, 0.088, 0.724, ink, Fx.chrome);
    for (let j = -1; j <= 1; j++) {
      const a = x + j * 0.577,
        color = flavors[j + 1 + (d > 0 ? 3 : 0)];
      k.post(a, 1.578, 0.379, 0.056, 0.257, gold, Fx.chrome, 10);
      k.post(a, 1.461, 0.379, 0.061, 0.144, cream, Fx.paint);
      k.post(a, 2.048, 0, 0.155, 0.521, color, Fx.lacquer, 12, 0.214);
      k.post(a, 2.553, 0, 0.215, 0.069, cream, Fx.porcelain, 14);
      k.post(a, 2.618, 0, 0.046, 0.048, gold, Fx.chrome, 8);
      cup(k, a, 1.294, 0.406, color);
      k.rod([a, 1.938, 0.387], [a, 1.938, 0.427], 0.089, cream, Fx.porcelain, 12);
      k.rod([a, 1.938, 0.419], [a, 1.938, 0.46], 0.053, color, Fx.lamp, 10);
    }
    k.local(d * 1.888, 0.039, 1.173, PI + d * 0.273, () => person(k, d < 0 ? 37113 : 81842, "serve"));
  }
  for (let j = -4; j <= 4; j++) {
    const x = j * 0.393;
    for (let i = 0; i < 3 + ((3 + j) % 3); i++) shell(k, x, 1.294 + i * 0.188, 0.099, flavors[(j + 4 + i) % 6], 0.133);
    k.post(x, 1.201, 0.099, 0.174, 0.024, gold, Fx.chrome, 14);
  }
}

function kitchenWall(g: PrismHall) {
  g.solid(11.121, -17.741, 10.938, 2.502, 2.614);
  g.draw((k) =>
    k.local(back, 0, -18.416, 0, () => {
      k.box(1.289, 2.237, -0.521, 13.448, 4.478, 0.171, cream, Fx.panel);
      k.box(0.327, 0.611, 0.026, 10.781, 1.14, 0.804, rose, Fx.siding);
      k.box(0.327, 1.145, 0.049, 10.893, 0.118, 0.947, pink, Fx.lacquer);
      k.box(0, 2.686, -0.318, 10.031, 0.114, 0.512, gold, Fx.chrome);
      k.box(0, 2.617, -0.207, 10.031, 0.052, 0.312, cream, Fx.lamp);
      for (let j = -9; j <= 12; j++) {
        const x = j * 0.587;
        k.box(x, 3.876, -0.012, 0.571, 1.046, 1.214, j % 2 ? cream : pink, Fx.panel);
        k.rod([x, 3.377, 0.423], [x, 3.377, 0.614], 0.285, j % 2 ? cream : rose, Fx.paint, 16);
        k.rod([x, 3.358, 0.61], [x, 3.358, 0.649], 0.082, gold, Fx.chrome, 9);
      }
      for (let j = -5; j <= 5; j++) {
        const x = 0.86 * j;
        k.box(x, 1.912, -0.414, 0.422, 1.389, 0.079, j % 2 ? pink : cream, Fx.panel);
      }
      k.box(0, 3.434, 0.722, 8.23, 1.439, 0.252, red, Fx.lacquer);
      k.box(0, 3.43, 0.869, 8.02, 1.28, 0.078, cocoa, Fx.lacquer);
      raisedLetters(k, "LUNA CAFE", 0, 3.456, 0.971, 0.735, cream, 1.017, Fx.lamp);
      for (const d of [-1, 1]) {
        heart(k, d * 3.608, 3.417, 0.933, 0.344, pink);
        k.box(d * 4.85, 2.009, -0.283, 0.145, 3.92, 0.454, gold, Fx.chrome);
        k.box(0, 3.42 + 0.574 * d, 0.955, 7.913, 0.044, 0.061, honey, Fx.chrome);
      }
    }),
  );
  g.detail(back, -18.416, 44, kitchen);
}

function floor(g: PrismHall) {
  g.draw((k) => {
    const x = 11.602,
      z = -10.326,
      size = 1.141;
    k.flat(x, 0.054, z, 10.367, 8.173, cocoa, Fx.rubber);
    for (let j = -3; j <= 3; j++)
      for (let i = -4; i <= 4; i++) {
        const c = (i + j) % 2 ? 0xeabb98 : 0xd27f7a;
        const u = x + i * size,
          v = z + j * size;
        k.flat(u, 0.061, v, size - 0.018, size - 0.018, c, Fx.rubber);
        k.local(u, 0, v, PI / 4, () => k.flat(0, 0.066, 0, 0.266, 0.266, (i + j) % 2 ? rose : pink, Fx.rubber));
      }
    for (const d of [-1, 1]) {
      k.flat(x + 5.21 * d, 0.065, z, 0.085, 8.281, gold, Fx.chrome);
      k.flat(x, 0.065, z + 4.129 * d, 10.507, 0.085, red, Fx.lacquer);
    }
    k.local(16.993, 2.047, -18.284, 0, () => {
      k.box(0, 0, 0, 2.131, 2.531, 0.164, cocoa, Fx.lacquer);
      k.box(0, 0, 0.103, 1.943, 2.368, 0.079, pine, Fx.panel);
      raisedLetters(k, "MENU", 0, 0.764, 0.191, 0.337, cream);
      for (let i = 0; i < 5; i++) {
        let y = 0.285 - i * 0.296;
        k.front(-0.197, y, 0.165, 0.911 - 0.103 * (i % 3), 0.058, cream);
        k.front(0.631, y, 0.165, 0.282, 0.05, honey);
        k.rod([-0.79, y, 0.161], [-0.79, y, 0.189], 0.076, flavors[i], Fx.lacquer, 9);
      }
    });
  });
}
function lounge(g: PrismHall) {
  const u = 18.48,
    z = -12.316;
  g.solid(u, z, 1.159, 13.223, 1.645);
  g.draw((k) =>
    k.local(u, 0, z, -PI / 2, () => {
      k.box(0, 2.222, -0.436, 13.357, 4.461, 0.367, pink, Fx.panel);
      k.box(0, 0.344, 0.055, 13.046, 0.583, 0.919, cocoa, Fx.woodgrain);
      k.box(0, 0.239, 0.511, 13.012, 0.107, 0.034, gold, Fx.chrome);
      k.box(0, 0.613, 0.068, 13.132, 0.172, 1.011, red, Fx.lacquer);
      k.box(0, 1.032, -0.234, 13.211, 1.173, 0.327, rose, Fx.lacquer);
      for (let j = -11; j <= 11; j++) {
        const x = j * 0.561;
        k.oval(x, 1.136, -0.077, 0.614, 1.046, 0.223, j % 2 ? pink : rose, Fx.paint, 10, 7);
        k.rod([x, 1.132, -0.029], [x, 1.132, 0.057], 0.041, cream, Fx.paint, 8);
      }
      k.box(0, 1.673, -0.116, 13.276, 0.089, 0.268, gold, Fx.chrome);
      for (let j = -2; j <= 2; j++) {
        const x = j * 2.619;
        const hue = flavors[j + 2];
        k.box(x, 2.985, -0.18, 2.592, 2.412, 0.201, hue, Fx.tile);
        for (const d of [-1, 1]) k.box(x + d * 1.295, 3.102, -0.044, 0.105, 2.665, 0.092, cream, Fx.lamp);
        k.rod([x, 2.979, -0.083], [x, 2.979, 0.062], 1.104, gold, Fx.chrome, 32);
        k.rod([x, 2.979, 0.056], [x, 2.979, 0.113], 1.033, cream, Fx.lacquer, 32);
        k.rod([x, 2.979, 0.109], [x, 2.979, 0.142], 0.94, cocoa, Fx.lacquer, 32);
        k.rod([x, 2.979, 0.139], [x, 2.979, 0.171], 0.876, hue, Fx.paint, 32);
        k.oval(x, 2.761, 0.204, 0.909, 0.754, 0.116, cream, Fx.lacquer, 16, 8);
        for (let i = 0; i < 4; i++) {
          const a = (i - 1.5) * 0.753;
          k.oval(
            x + 0.658 * sin(a),
            2.867 + 0.646 * cos(a),
            0.217,
            0.231,
            0.338,
            0.106,
            cream,
            Fx.lacquer,
            12,
            7,
            0,
            0,
            -a,
          );
        }
        k.oval(x, 2.496, 0.223, 0.367, 0.152, 0.104, cream, Fx.lacquer);
        k.box(x, 4.236, -0.107, 2.623, 0.137, 0.254, cream, Fx.lamp);
      }
    }),
  );
  for (let i = 0; i < 4; i++) {
    const v = -16.928 + i * 3.111;
    const x = 17.122;
    g.solid(x, v, 1.492, 1.383, 1.387);
    g.draw((k) =>
      k.local(x, 0, v, -PI / 2, () => {
        k.post(0, 0.044, 0, 0.412, 0.082, cocoa, Fx.lacquer, 18);
        k.post(0, 0.107, 0, 0.117, 0.719, gold, Fx.chrome, 12, 0.091);
        k.post(0, 0.798, 0, 0.71, 0.14, red, Fx.lacquer, 24);
        k.post(0, 0.881, 0, 0.728, 0.067, gold, Fx.chrome, 28);
        k.post(0, 0.936, 0, 0.706, 0.041, pink, Fx.porcelain, 28);
      }),
    );
    g.detail(
      x,
      v,
      37,
      (k) => {
        if (i !== 1) {
          k.local(i % 2 ? 0.482 : -0.274, -0.094, -1.063, PI + 0.071, () => reader(k, 3164 + i));
        }
        k.local(i % 2 ? -0.184 : 0.137, 0.978, 0.052, i * 1.744, () => dessert(k, [1, 4, 3, 0][i]));
        if (i % 2) sundae(k, 0.343, 0.977, -0.159, mint);
        else cup(k, -0.349, 0.978, -0.168, red);
      },
      -PI / 2,
    );
  }
}

function mascot(g: PrismHall) {
  const x = 7.482,
    z = -7.736;
  g.solid(x, z, 2.227, 2.217, 2.932);
  const angle = -PI / 4;
  g.draw((k) =>
    k.local(x, 0, z, angle, () => {
      for (const [r, y, h, c, fx] of [
        [1.213, 0.046, 0.097, red, Fx.panel],
        [1.179, 0.137, 0.098, gold, Fx.chrome],
        [1.079, 0.208, 0.507, mint, Fx.lacquer],
        [1.154, 0.694, 0.134, cream, Fx.porcelain],
        [1.12, 0.793, 0.12, red, Fx.lacquer],
      ]) {
        k.post(0, y, 0, r, h, c, fx, 40);
      }
      for (let i = 0; i < 16; i++) {
        const a = (i * TAU) / 16;
        k.oval(1.079 * sin(a), 0.476, 1.079 * cos(a), 0.173, 0.174, 0.173, i % 2 ? cream : pink, Fx.lamp, 9, 6);
      }
      k.oval(0, 1.365, -0.081, 1.277, 1.194, 1.204, cream, Fx.paint, 16, 10);
      k.oval(0, 1.594, -0.012, 1.388, 0.273, 1.249, rose, Fx.lacquer, 16, 7);
      for (const d of [-1, 1]) {
        k.oval(d * 0.504, 1.091, 0.374, 0.427, 0.33, 0.496, cream, Fx.paint, 11, 6);
        k.oval(d * 0.481, 1.409, 0.46, 0.384, 0.421, 0.535, cream, Fx.paint, 12, 7, 0, -d * 0.821);
        k.oval(d * 0.337, 1.433, 0.678, 0.366, 0.341, 0.343, cream, Fx.paint, 10, 7);
        for (let j = -1; j <= 1; j++)
          k.oval(d * 0.373 + j * 0.085, 1.439, 0.827, 0.081, 0.102, 0.043, pink, Fx.lacquer, 7, 5);
      }
      k.post(0, 0.916, 0.687, 0.209, 0.317, coffee, Fx.lacquer, 20, 0.307);
      k.post(0, 1.168, 0.687, 0.321, 0.147, honey, Fx.chrome, 22);
      k.oval(0, 1.423, 0.647, 0.641, 0.417, 0.532, pink, Fx.paint, 16, 9);
      k.oval(0.034, 1.632, 0.666, 0.523, 0.311, 0.421, cream, Fx.paint, 16, 8);
      k.oval(0.046, 1.787, 0.688, 0.178, 0.175, 0.18, cherry, Fx.lacquer, 12, 7);
      k.rod([0.041, 1.837, 0.688], [0.139, 1.988, 0.686], 0.017, pine, Fx.paint);
    }),
  );
  const group = new Group(),
    p = g.site.point(x, z);
  group.position.set(p.x, 2.234, p.z);
  group.rotation.y = g.site.angle + angle;
  g.s.view.scene.add(group);
  const k = new Kit();
  face(k, 2);
  headphones(k);
  const head = g.s.view.mesh(k, group);
  head.scale.setScalar(3.151);
  pupil(k, 2);
  const eyes = g.s.view.mesh(k, head);
  return (t: number) => {
    group.visible = group.position.distanceToSquared(g.s.view.camera.position) < 63 * 63;
    if (!group.visible) return;
    const a = (TAU * t) / 8;
    eyes.position.set(0.0083 * sin(a), 0.021, 0);
    eyes.scale.y = 0.087 + 0.913 * smooth(0.999, 0.961, cos(a * 2 + 0.337));
    head.position.set(0.017 * sin(a), 0.041 * sin(2 * a), -0.101);
    head.rotation.set(0.059 * sin(a * 2), 0.38 * sin(a - 0.122), 0.141 * sin(a + 0.86), "YXZ");
  };
}

function ceiling(g: PrismHall) {
  g.pendant((k, i, j) => {
    if (i === 0 && j === 0) return;
    if (j === 2) {
      k.post(0, 1.019, 0, 0.302, 0.215, red, Fx.lacquer, 16);
      k.post(0, 0.99, 0, 0.261, 0.084, gold, Fx.chrome, 16);
      k.post(0, 0.953, 0, 0.214, 0.068, cream, Fx.lamp, 16);
      return;
    }
    const c = flavors[(i + 3 * j) % flavors.length];
    k.post(0, 0.398, 0, 0.016, 0.81, gold, Fx.chrome, 7);
    k.post(0, 0.327, 0, 0.116, 0.138, gold, Fx.chrome, 10);
    k.post(0, 0.126, 0, 0.324, 0.227, c, Fx.lacquer, 16, 0.149);
    k.post(0, 0.104, 0, 0.337, 0.073, gold, Fx.chrome, 16);
    k.oval(0, 0.044, 0, 0.369, 0.371, 0.369, cream, Fx.lamp, 12, 8);
    for (let a = 0; a < 8; a++)
      k.oval(0.264 * sin((a * PI) / 4), 0.116, 0.264 * cos((a * PI) / 4), 0.174, 0.177, 0.174, c, Fx.lacquer, 8, 5);
  });
  g.draw((k) => {
    for (const [u, v, yaw] of [
      [11.422, -5.727, 0],
      [5.772, -11.248, -PI / 2],
    ]) {
      k.local(u, 3.807, v, yaw, () => {
        k.box(0, 0, 0, 10.219, 0.841, 0.227, rose, Fx.lacquer);
        k.local(0, 0, -0.129, PI, () => {
          raisedLetters(k, "LUNA CAFE", 0, 0, 0.039, 0.394, cocoa, 1.134, Fx.lacquer);
          for (const d of [-1, 1]) {
            k.box(d * 3.57, 0, 0.031, 2.391, 0.051, 0.053, cream, Fx.lamp);
            heart(k, d * 3.45, 0, 0.071, 0.337, cherry);
          }
        });
        for (let i = -9; i <= 9; i++) {
          k.box(i * 0.537, 0.109, 0.107, 0.516, 0.599, 0.193, i % 2 ? cream : mint, Fx.panel);
          k.rod([i * 0.537, -0.214, 0.051], [i * 0.537, -0.214, 0.229], 0.261, i % 2 ? cream : mint, Fx.lacquer, 12);
        }
        k.box(0, 0, 0.26, 5.461, 0.931, 0.174, red, Fx.lacquer);
        k.box(0, 0, 0.343, 5.289, 0.806, 0.082, cocoa, Fx.panel);
        raisedLetters(k, "SWEETS", 0, 0, 0.399, 0.528, cream, 1.118, Fx.neon);
        for (const d of [-1, 1]) heart(k, d * 2.223, 0, 0.413, 0.286, pink);
      });
    }
  });
}
export function lunaCafe(g: PrismHall) {
  floor(g);
  lounge(g);
  ceiling(g);
  kitchenWall(g);
  const plates = lunaCounter(g);
  const kitty = mascot(g);
  g.guest(8.068, -13.366, 0.191, 8373);
  g.guest(14.197, -7.256, -1.543, 1684);
  g.path(11.177, -2.301, 11.177, -13.79, 3.228);
  g.path(2.301, -11.014, 15.389, -11.014, 2.544);
  g.lamp(11.236, -12.719, 8.985, 0xf5837b, 0.407);
  g.s.flush(194);
  return (t: number) => {
    plates(t);
    kitty(t);
  };
}
