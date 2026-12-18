import { type Grounds } from "./grounds";
import { teaCourt } from "./square-sites";
import { TAU } from "./map";
import { Fx, Kit } from "./kit";
import { teaTray, porcelain } from "./dim-sum";
import { lattice } from "./timber";
import { roof, lantern } from "./jade";
import { raisedLetters } from "./raised-letters";
import { person } from "./citizens";

const { sin, cos, PI } = Math;
const cream = 0xffefcd,
  red = 0xde3b2d,
  cherry = 0xb01f26,
  brown = 0x77302c,
  dark = 0x422c3e;
const jade = 0x1b7259,
  pine = 0x13585b,
  gold = 0xefab42,
  lit = 0xffb084,
  ink = 0x1c3d53;

function shell(k: Kit) {
  k.flat(0, 0.031, 0, 11.245, 13.673, brown, Fx.tile);
  k.flat(0, 0.036, 0, 11.131, 13.545, 0xbe8658, Fx.deck);
  k.flat(0, 0.043, 0, 10.941, 13.372, 0xefbe92, Fx.tile);
  k.post(0, 0.014, 0, 3.131, 0.035, pine, Fx.marble, 32);
  k.post(0, 0.033, 0, 2.988, 0.021, cream, Fx.marble, 32);
  k.post(0, 0.052, 0, 2.868, 0.011, brown, Fx.tile, 32);
  k.post(0, 0.054, 0, 2.753, 0.015, 0xbe814e, Fx.deck, 32);
  for (let j = 0; j < 18; j++) {
    const a = (j * TAU) / 18;
    k.flat(2.392 * sin(a), 0.073, 2.392 * cos(a), 0.194, 0.196, 0xffc55b, Fx.tile);
  }
  k.box(0, 4.04, 0, 10.976, 0.228, 13.226, brown, Fx.woodgrain);
  for (let i = -7; i <= 7; i++) {
    const z = i * 0.834;
    k.box(0, 3.907, z, 11.343, 0.139, 0.165, jade, Fx.woodgrain);
    for (const d of [-1, 1]) k.box(d * 5.72, 3.907, z, 0.124, 0.148, 0.177, gold, Fx.lacquer);
  }
  k.local(0, 4.377, 0, PI / 2, () => roof(k, 14.822, 12.293, 2.381, 0x246a68, 0.941));
  for (const d of [-1, 1]) {
    const x = 4.686 * d;
    for (const f of [-1, 1]) {
      const z = 5.699 * f;
      k.post(x, 0.04, z, 0.369, 0.472, dark, Fx.marble, 10, 0.349);
      k.post(x, 0.441, z, 0.247, 3.393, cherry, Fx.lacquer, 13, 0.221);
      k.post(x, 0.517, z, 0.272, 0.104, gold, Fx.chrome, 12);
      k.post(x, 3.372, z, 0.31, 0.219, gold, Fx.chrome, 12, 0.371);
      k.box(x, 3.637, z, 0.954, 0.197, 0.892, jade, Fx.woodgrain);
      k.box(x, 3.754, z, 1.098, 0.117, 1.08, brown, Fx.woodgrain);
      k.rod([x, 2.693, z], [x - 1.329 * d, 3.722, z], 0.094, gold, Fx.chrome, 7);
      k.rod([x, 2.693, z], [x, 3.722, z - 1.337 * f], 0.098, gold, Fx.chrome, 7);
      k.local(x - d * 0.731, 3.096, z - 0.738 * f, 0, () => {
        k.post(0, 0.241, 0, 0.039, 0.548, brown, Fx.paint, 6);
        lantern(k, 0, 0, 0, 0.381, 0xff4932);
      });
    }
    k.box(x, 3.732, 0, 0.269, 0.279, 13.201, red, Fx.lacquer);
    k.box(0, 3.696, d * 5.696, 10.837, 0.351, 0.299, red, Fx.lacquer);
    k.local(0, 3.164, d * 5.744, d > 0 ? 0 : PI, () => {
      k.box(0, 0, 0, 3.787, 0.821, 0.193, jade, Fx.lacquer);
      for (const e of [-1, 1]) {
        k.box(0, e * 0.404, 0.083, 3.919, 0.053, 0.098, gold, Fx.chrome);
        k.box(e * 1.861, 0, 0.083, 0.053, 0.808, 0.102, gold, Fx.chrome);
      }
      raisedLetters(k, "YUM CHA", 0, 0, 0.114, 0.481, cream, 0.956, Fx.lamp);
      k.local(0, 0, 0, PI, () => raisedLetters(k, "YUM CHA", 0, 0, 0.114, 0.481, cream, 0.956, Fx.lamp));
    });
  }
}
function latticeWall(k: Kit) {
  for (const f of [-1, 1])
    k.local(4.642, 1.459, 3.602 * f, -PI / 2, () => {
      k.box(0, -0.854, 0, 3.985, 1.078, 0.232, jade, Fx.lacquer);
      k.box(0, -0.307, 0, 3.968, 0.111, 0.289, gold, Fx.chrome);
      for (const side of [0, PI])
        k.local(0, 0, 0, side, () => {
          for (let i = -1; i <= 1; i++) lattice(k, 1.271 * i, 0.843, 0.052, 1.193, 2.161, true, brown);
          for (let i = -4; i <= 4; i++) k.box(0.412 * i, -0.877, 0.126, 0.058, 0.816, 0.061, dark, Fx.woodgrain);
        });
      k.post(1.903 * -f, -1.418, 0, 0.144, 3.792, red, Fx.woodgrain, 8);
    });
}

function stool(k: Kit) {
  k.post(0, 0.063, 0, 0.376, 0.157, brown, Fx.lacquer, 16, 0.362);
  k.post(0, 0.276, 0, 0.307, 0.246, cherry, Fx.lacquer, 16, 0.353);
  k.post(0, 0.487, 0, 0.343, 0.089, jade, Fx.lacquer, 16);
  k.post(0, 0.531, 0, 0.341, 0.063, 0xb94031, Fx.satin, 16);
  k.post(0, 0.207, 0, 0.332, 0.106, red, Fx.lacquer, 16);
  for (const y of [0.182, 0.462]) k.post(0, y, 0, 0.359, 0.043, gold, Fx.chrome, 16);
  for (let j = 0; j < 10; j++) {
    const a = (TAU * j) / 10;
    k.oval(0.329 * sin(a), 0.362, 0.329 * cos(a), 0.094, 0.094, 0.092, gold, Fx.chrome, 7, 4);
  }
}

function roundTable(k: Kit) {
  k.post(0, 0.051, 0, 0.731, 0.167, brown, Fx.woodgrain, 20, 0.561);
  k.post(0, 0.211, 0, 0.371, 0.514, red, Fx.lacquer, 16, 0.314);
  k.post(0, 0.644, 0, 0.334, 0.129, gold, Fx.chrome, 18, 0.743);
  k.post(0, 0.761, 0, 1.243, 0.117, ink, Fx.marble, 36);
  k.post(0, 0.811, 0, 1.255, 0.026, gold, Fx.chrome, 36);
  k.post(0, 0.867, 0, 1.229, 0.031, 0xbe533b, Fx.lacquer, 36);
  k.post(0, 0.876, 0, 1.216, 0.028, 0x853129, Fx.woodgrain, 36);
  k.post(0, 0.891, 0, 0.742, 0.065, jade, Fx.lacquer, 36);
  k.post(0, 0.939, 0, 0.763, 0.027, 0xeeb151, Fx.chrome, 36);
  k.post(0, 0.95, 0, 0.739, 0.026, 0xe7d4ab, Fx.marble, 36);
}
function setting(k: Kit) {
  k.post(0, 0.898, -0.552, 0.144, 0.026, jade, Fx.porcelain, 16);
  k.local(0.02, 0.917, -0.548, 0, () => porcelain(k, 0.081));
  for (const d of [-1, 1]) {
    const x = 0.324 + d * 0.021;
    k.rod([x, 0.918, -0.446], [x - 0.104, 0.94, -0.858], 0.011, dark, Fx.paint, 6, 0.007);
  }
  k.box(0.256, 0.922, -0.731, 0.149, 0.036, 0.049, cream, Fx.porcelain);
}

export function baoPavilion(g: Grounds) {
  const x = teaCourt.x - g.x,
    z = teaCourt.z - g.z;
  g.draw((k) =>
    k.local(x, 0, z, 0, () => {
      shell(k);
      latticeWall(k);
      roundTable(k);
    }),
  );
  for (const d of [-1, 1]) {
    for (const f of [-1, 1]) {
      g.solid(x + d * 4.686, z + f * 5.699, 0.602, 0.622, 3.991);
      g.lamp(x + d * 3.955, z + f * 4.961, 7.816, lit, 0.419);
    }
    g.solid(x + 4.641, z + d * 3.613, 0.384, 3.643, 3.677);
  }
  g.lamp(x, z, 7.147, 0xffdcb1, 0.322);
  g.solid(x, z, 2.297, 2.294, 0.976);
  for (let i = 0; i < 6; i++) {
    const a = PI / 2 + (i * TAU) / 6;
    const u = x + 1.649 * sin(a),
      v = z + 1.649 * cos(a);
    g.detail(
      u,
      v,
      107,
      (k) => {
        stool(k);
        if (i !== 0 && i !== 3) setting(k);
        if (i === 1 || i === 5) k.local(0, -0.193, 0, 0, () => person(k, 822 + 311 * i, "seated"));
      },
      a,
    );
    g.solid(u, v, 0.64, 0.643, i === 1 || i === 5 ? 1.728 : 0.637);
  }
  const k = new Kit();
  for (let j = 0; j < 5; j++)
    k.local(0, 0, 0, (j * TAU) / 5, () => k.local(0, 0, 0.65, 0.216 * j, () => teaTray(k, j % 4)));
  const tray = g.s.view.mesh(k);
  tray.name = "Lazy Susan";
  tray.scale.setScalar(0.731);
  tray.position.set(teaCourt.x, 0.978, teaCourt.z);
  return (t: number) => {
    tray.visible = tray.position.distanceToSquared(g.s.view.camera.position) < 91 ** 2;
    if (tray.visible) tray.rotation.y = (t * TAU) / 48;
  };
}
