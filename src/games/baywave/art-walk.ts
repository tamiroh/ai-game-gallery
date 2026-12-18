import * as T from "three";
import { artGarden } from "./art-garden";
import { parasol } from "./beach";
import { gallerySheet } from "./coastal-paintings";
import { Grounds } from "./grounds";
import { Fx, Kit, type V } from "./kit";
import { walkway } from "./landscape";
import { pleinAir } from "./painter";
import { raisedLetters } from "./raised-letters";
import { cream, wood, type Scenery } from "./scenery";

const { PI, sin, cos } = Math;
const navy = 0x253651,
  olive = 0x176356,
  tile = 0xdb572a,
  teal = 0x128a91;
const yellow = 0xffbd3e,
  gild = 0xe9a442,
  lamp = 0xffe39d;
const X = 925.415,
  Z = 640.958;
const studio = { x: 904.447, z: 644.631, yaw: PI - 0.471 };

function picture(k: Kit, i: number, w: number) {
  const u = ((i % 3) + 0.004) / 3,
    v = (1 - Math.floor(i / 3) + 0.005) / 2;
  k.front(0, 0, 0, w, w * 0.625, 0xffffff, Fx.paint, 0.992 / 3, 0.99 / 2, u, v);
}

export function easel(k: Kit) {
  for (const sign of [-1, 1]) {
    k.rod([sign * 0.481, 0, 0.064], [sign * 0.119, 1.987, -0.174], 0.041, wood, Fx.woodgrain, 6);
    k.rod([sign * 0.262, 0.961, -0.033], [sign * 0.147, 0.96, 0.087], 0.036, gild, Fx.chrome, 6);
    k.post(sign * 0.481, 0.002, 0.064, 0.056, 0.084, navy);
  }
  k.rod([0, 0, -0.726], [0, 1.956, -0.19], 0.045, wood, Fx.deck, 6);
  k.box(0, 1.021, 0, 1.181, 0.052, 0.251, wood, Fx.deck);
  k.box(0, 1.687, -0.051, 1.003, 0.073, 0.104, wood, Fx.deck);
  k.box(0, 1.932, -0.173, 0.246, 0.115, 0.118, navy);
  k.box(0, 1.351, -0.043, 1.034, 0.661, 0.11, cream);
  k.box(0, 1.351, -0.156, 0.088, 1.159, 0.081, wood, Fx.deck);
  for (const s of [-1, 1]) k.oval(s * 0.085, 1.942, -0.092, 0.031, 0.034, 0.039, gild, Fx.chrome, 6, 4);
}

export function supplies(k: Kit) {
  k.box(0, 0.201, 0, 1.377, 0.412, 0.689, olive, Fx.panel);
  k.box(0, 0.458, 0, 1.413, 0.134, 0.721, wood, Fx.deck);
  for (const side of [-1, 1]) {
    k.box(side * 0.512, 0.257, 0.361, 0.052, 0.424, 0.069, gild, Fx.chrome);
    k.box(0, 0.214 + 0.144 * side, 0.341, 1.353, 0.041, 0.028, navy);
  }
  for (let j = -2; j <= 2; j++) {
    const x = j * 0.253,
      color = [0xeb4331, 0xfab928, 0x2c8e9c, 0x488ad6, 0xfad6b2][j + 2];
    k.post(x, 0.526, -0.129, 0.106, 0.228, cream, Fx.lacquer, 9);
    k.post(x, 0.567, -0.129, 0.109, 0.121, color, Fx.lacquer, 9);
    k.post(x, 0.749, -0.129, 0.094, 0.028, navy, Fx.chrome, 9);
    for (let i = 0; i < 3; i++) {
      const a: V = [x, 0.747, -0.124],
        b: V = [x + 0.064 * (i - 1), 1.031 + 0.063 * sin(i + j), -0.138 + 0.078 * sin(j)];
      k.rod(a, b, 0.009, wood, Fx.paint, 5);
      k.oval(...b, 0.024, 0.058, 0.023, color, Fx.paint, 5, 3);
    }
    k.rod([x, 0.573, 0.054], [x + 0.049, 0.578, 0.237], 0.042, cream, Fx.paint, 6, 0.031);
    k.post(x, 0.56, 0.203, 0.035, 0.053, color, Fx.lacquer, 7);
  }
}

function atelier(s: Scenery, photo: Kit, texture: T.CanvasTexture) {
  const g = new Grounds(s, studio.x, studio.z);
  const yaw = studio.yaw;
  g.draw((k) =>
    k.local(0, 0.029, 0, yaw, () => {
      k.flat(0, 0.002, 0.071, 7.788, 4.644, 0xc4884a, Fx.deck);
      k.flat(0, 0.009, 0.217, 5.078, 2.753, 0xb64b33, Fx.rubber);
      for (const side of [-1, 1]) {
        k.flat(0, 0.015, 0.217 + 1.246 * side, 4.99, 0.048, cream);
        k.flat(0, 0.015, 0.217 + 1.156 * side, 4.99, 0.051, yellow);
      }
      easel(k);
      k.local(-1.943, 0, -0.379, 0, () => parasol(k, teal, 3.461, 2.256));
      k.local(2.093, 0, -0.133, -0.229, () => easel(k));
    }),
  );
  photo.local(g.x, 1.38, g.z, yaw, () =>
    photo.local(2.093, 0, -0.133, -0.229, () => {
      photo.local(0, 0, 0.027, 0, () => picture(photo, 5, 0.976));
    }),
  );
  g.detail(0, 0, 61, (k) => k.local(-1.871, 0.042, 0.59, 0.04, () => supplies(k)), yaw);
  const place = (x: number, z: number) => [x * cos(yaw) + z * sin(yaw), z * cos(yaw) - x * sin(yaw)] as const;
  g.solid(0.021, 0, 1.239, 1.102, 2.048);
  g.solid(...place(-0.426, 0.676), 0.544, 0.515, 1.921);
  g.solid(...place(-1.943, -0.379), 0.212, 0.211, 3.471);
  g.solid(...place(-1.871, 0.59), 1.433, 0.841, 1.127);
  g.solid(...place(2.093, -0.133), 1.189, 1.099, 2.033);
  g.lamp(0, 0.13, 6.691, 0xffcea1, 0.433);
  g.finish(319);
  return pleinAir(g, texture, yaw);
}

function wing(k: Kit) {
  const end = 3.632;
  k.box(0, 1.849, 0, end * 2, 3.683, 0.261, cream, Fx.siding);
  k.box(0, 0.327, 0, 7.286, 0.561, 0.387, olive, Fx.panel);
  k.box(0, 0.634, 0, 7.322, 0.093, 0.409, gild, Fx.chrome);
  k.box(0, 3.294, 0, 7.31, 0.661, 0.359, olive, Fx.panel);
  k.box(0, 3.052, 0, 7.371, 0.051, 0.386, yellow);
  for (const sign of [-1, 1]) {
    k.box(0, 3.778, 1.286 * sign, 7.593, 0.245, 2.681, tile, Fx.pantile, sign * 0.227);
    k.box(0, 3.463, 2.576 * sign, 7.621, 0.261, 0.131, cream);
    k.box(0, 3.288, 2.591 * sign, 7.649, 0.119, 0.116, olive);
    for (const x of [-3.438, 3.438]) {
      k.post(x, 0.016, sign * 2.424, 0.093, 3.474, olive, Fx.paint, 10);
      k.post(x, 0.031, sign * 2.424, 0.192, 0.596, navy, Fx.panel, 9, 0.156);
      k.post(x, 0.556, sign * 2.424, 0.181, 0.103, gild, Fx.chrome);
      k.post(x, 3.161, sign * 2.424, 0.127, 0.317, gild, Fx.chrome, 9, 0.319);
      k.rod([x, 2.633, sign * 2.424], [x - Math.sign(x) * 0.704, 3.389, sign * 2.424], 0.064, olive);
    }
    for (let j = -1; j <= 1; j++) {
      const x = j * 2.407;
      k.local(x, 1.826, 0, sign > 0 ? 0 : PI, () => {
        k.box(0, 0, 0.146, 2.337, 1.644, 0.131, wood, Fx.deck);
        k.box(0, 0, 0.211, 2.233, 1.556, 0.051, 0xffedce);
        k.box(0, -0.973, 0.191, 0.616, 0.169, 0.104, gild, Fx.chrome);
        k.rod([0, 1.207, 0.178], [0, 1.207, 0.689], 0.038, gild, Fx.chrome, 6);
        k.box(0, 1.187, 0.711, 0.964, 0.129, 0.193, navy, Fx.paint, 0.398);
        k.box(0, 1.131, 0.734, 0.876, 0.064, 0.174, lamp, Fx.lamp, 0.398);
      });
    }
  }
  for (const x of [-end, end]) {
    k.box(x, 1.884, 0, 0.16, 3.721, 0.496, teal);
    k.box(x, 3.968, 0, 0.197, 0.174, 0.693, cream);
  }
  k.rod([-3.812, 4.083, 0], [3.812, 4.083, 0], 0.135, tile, Fx.lacquer, 9);
}
function colonnade(s: Scenery, photo: Kit) {
  const g = new Grounds(s, X, Z);
  const angle = -PI * 0.5;
  for (const sign of [-1, 1]) {
    const u = 5.482 * sign;
    g.draw((k) => k.local(0, 0, u, angle, () => wing(k)));
    g.solid(0, u, 0.563, 7.389, 4.113);
    g.solid(0, u, 5.177, 7.552, 0.897, 3.214);
    for (const side of [-1, 1]) {
      for (const j of [-1, 1]) g.solid(2.424 * side, u + j * 3.438, 0.32, 0.321, 3.46);
      g.lamp(1.748 * side, u, 7.583, 0xffcc92, 0.374);
    }
    g.detail(
      0,
      u,
      100,
      (k) => {
        for (const side of [-1, 1]) {
          for (const p of [-1.204, 1.204]) {
            k.box(p, 1.869, side * 0.18, 0.079, 2.504, 0.081, olive, Fx.panel);
            k.oval(p, 2.766, side * 0.236, 0.119, 0.146, 0.072, yellow, Fx.chrome, 7, 5);
          }
          for (let j = -1; j <= 1; j++) {
            for (const d of [-1, 1])
              k.box(j * 2.407, 0.857 + d * 0.031, side * 0.249, d > 0 ? 0.496 : 0.271, 0.021, 0.01, navy);
          }
          for (let i = -6; i <= 6; i++) {
            k.box(0.59 * i, 3.714, side * 1.319, 0.09, 0.094, 2.776, wood, Fx.woodgrain, side * 0.227);
            k.box(0.59 * i, 3.23, side * 2.469, 0.152, 0.242, 0.213, cream);
          }
        }
      },
      angle,
    );
    for (const side of [-1, 1])
      for (let j = -1; j <= 1; j++) {
        const i = (sign > 0 ? 4 : 1) + j;
        photo.local(X + 0.251 * side, 1.826, Z + u + j * 2.407, -angle * side, () =>
          picture(photo, side < 0 ? i : (i + 2) % 6, 2.087),
        );
      }
  }
  g.draw((k) =>
    k.local(0, 0, 0, angle, () => {
      k.flat(0, 0.038, 0, 18.473, 6.49, 0xc58b6a, Fx.cobble);
      for (const d of [-1, 1]) {
        k.flat(0, 0.044, 3.132 * d, 18.39, 0.122, cream);
        k.box(0, 3.937, 1.131 * d, 4.204, 0.743, 0.146, olive, Fx.lacquer);
        k.box(0, 4.341, 1.131 * d, 4.256, 0.076, 0.242, yellow, Fx.chrome);
        k.box(0, 3.538, 1.131 * d, 4.211, 0.056, 0.216, cream);
        k.box(0, 4.314, 0.572 * d, 4.372, 0.086, 1.283, tile, Fx.pantile, d * 0.213);
        for (const x of [-1.919, 1.919]) k.post(x, 0, 1.127 * d, 0.091, 3.699, olive);
      }
    }),
  );
  g.detail(
    0,
    0,
    121,
    (k) => {
      for (const a of [0, PI])
        k.local(0, 3.937, 0, a, () => raisedLetters(k, "ART WALK", 0, 0.021, 1.228, 0.429, cream, 1.037, Fx.lamp));
    },
    angle,
  );
  for (const d of [-1, 1]) for (const u of [-1, 1]) g.solid(d * 1.127, u * 1.981, 0.19, 0.19, 3.674);
  g.solid(0, 0, 2.464, 3.842, 0.842, 3.521);
  g.finish(417);
}

export function artWalk(s: Scenery) {
  const photo = new Kit();
  const map = new T.CanvasTexture(document.createElement("canvas"));
  map.anisotropy = 4;
  const paint = atelier(s, photo, map);
  colonnade(s, photo);
  walkway(
    s,
    [
      [911.523, Z],
      [925.15, Z],
      [934.959, Z],
    ],
    2.666,
    Fx.tile,
    0xd99f63,
    0.048,
  );
  for (const x of [921.163, 929.647]) {
    walkway(
      s,
      [
        [x, 629.451],
        [x, 642.32],
        [x, 652.1],
      ],
      2.451,
      Fx.tile,
      0xe1c58c,
      0.045,
    );
  }
  s.flush(351, false);
  artGarden(s);
  const art = new T.Mesh(photo.build(), new T.MeshBasicMaterial({ map }));
  s.view.scene.add(art);
  let loaded = false;
  const tick = (time: number) => {
    const eye = s.view.camera.position;
    art.visible = (eye.x - X) ** 2 + (eye.z - Z) ** 2 + eye.y ** 2 < 136 ** 2;
    if (art.visible && !loaded) {
      map.image = gallerySheet();
      map.needsUpdate = true;
      loaded = true;
    }
    const value = 0.86 - 0.233 * s.view.light.dark.value;
    art.material.color.setScalar(value);
    paint(time, value);
  };
  return { tick, dispose: () => map.dispose() };
}
