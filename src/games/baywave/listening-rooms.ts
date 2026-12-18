import { person } from "./citizens";
import { Fx, type Kit, type V } from "./kit";
import { TAU, venues } from "./map";
import { raisedLetters } from "./raised-letters";
import type { Scenery } from "./scenery";

const { PI, cos, sin } = Math;
const umber = 0x552c28,
  oak = 0xab6036,
  maple = 0xdb985c,
  pale = 0xffe4bc,
  ebony = 0x292031,
  honey = 0xffbf51;
const cyan = 0x63f0f5,
  pink = 0xfe4480,
  lilac = 0x954de8,
  brass = 0xda9147,
  fern = 0x417247;

function roastSign(k: Kit) {
  k.box(0, 0, 0, 3.386, 1.888, 0.162, umber, Fx.deck);
  k.box(0, 0, 0.101, 3.193, 1.713, 0.096, 0x16423d, Fx.rubber);
  raisedLetters(k, "ROAST", 0, 0.509, 0.161, 0.416, pale, 0.981, Fx.paint);
  for (const d of [-1, 1]) {
    k.rod([0.248 * d, 0.153, 0.162], [1.381 * d, 0.153, 0.162], 0.011, honey, Fx.chrome, 7);
    k.oval(0.143 * d, 0.153, 0.165, 0.124, 0.187, 0.033, honey, Fx.chrome, 10, 7, 0, 0, 0.354 * d);
  }
  for (const [i, title] of ["MOCHA", "LATTE", "ESPRESSO"].entries()) {
    const y = -0.086 - i * 0.278;
    raisedLetters(k, title, -0.79, y, 0.163, 0.137, pale, 1, Fx.paint);
    raisedLetters(k, ["5", "5", "3"][i], 1.094, y, 0.164, 0.157, honey, 0.936, Fx.white);
    for (let j = 0; j < 7; j++) k.oval(j * 0.138, y, 0.162, 0.022, 0.024, 0.021, maple, Fx.paint, 5, 4);
  }
}
function pastry(k: Kit, warm: boolean) {
  k.post(0, 0, 0, 0.209, 0.031, pale, Fx.porcelain, 14, 0.241);
  for (let j = 0; j < 2; j++) {
    const color = warm ? 0xb2642c : 0x97402b;
    k.post(0, 0.028 + j * 0.07, 0, 0.149, 0.06, color, Fx.satin, 12);
    k.post(0, 0.085 + j * 0.07, 0, 0.151, 0.016, warm ? pale : 0xffba88, Fx.satin, 12);
  }
  for (let i = 0; i < 5; i++) {
    const a = (i * TAU) / 5;
    k.oval(0.099 * cos(a), 0.203, 0.099 * sin(a), 0.071, 0.106, 0.074, pale, Fx.satin, 9, 5, -0.181, a);
  }
  k.oval(0, 0.218, 0, 0.11, 0.146, 0.113, warm ? 0xed3627 : 0x6143a0, Fx.lacquer, 9, 6);
  k.oval(0.041, 0.286, 0.009, 0.089, 0.032, 0.049, fern, Fx.paint, 7, 4, 0, 0.117, 0.533);
}
function coffeeCase(k: Kit) {
  const lead = 0x62443c;
  for (const d of [-1, 1]) {
    for (const e of [-1, 1]) k.box(d * 0.752, 1.587, e * 0.411, 0.041, 0.769, 0.043, brass, Fx.chrome);
    k.box(d * 0.748, 1.597, 0, 0.078, 0.748, 0.851, lead, Fx.deck);
    k.box(d * 0.571, 1.907, 0, 0.059, 0.028, 0.764, honey, Fx.lamp);
  }
  for (let i = 0; i < 3; i++) k.box(0, 1.247 + 0.358 * i, 0, 1.565, 0.039, 0.918, lead, Fx.woodgrain);
  for (let i = -1; i <= 1; i++)
    for (let j = 0; j <= 1; j++) {
      k.local(0.489 * i, 1.273 + 0.358 * j, 0.116, 0, () => pastry(k, (j + i) % 2 === 0));
      k.box(0.489 * i, 1.329 + 0.358 * j, 0.435, 0.231, 0.106, 0.014, pale, Fx.paint, -0.181);
      k.box(0.489 * i, 1.328 + 0.358 * j, 0.447, 0.167, 0.017, 0.011, umber, Fx.paint, -0.181);
    }
}
function shelves(k: Kit, w: number) {
  for (const d of [-1, 1]) {
    k.local(w * 0.5 - 0.183, 0, -5.818 + d * 3.697, -PI / 2, () => {
      for (let i = 0; i < 2; i++) {
        const y = 1.439 + 0.802 * i;
        k.box(0, y, 0.136, 1.379, 0.079, 0.412, umber, Fx.woodgrain);
        k.box(0, y + 0.028, 0.352, 1.363, 0.014, 0.028, honey, Fx.lamp);
        for (let j = 0; j < 4; j++) {
          const x = (j - 1.5) * 0.318;
          k.post(
            x,
            y + 0.036,
            0.172,
            0.122,
            0.413,
            j % 3 === 0 ? teal : j % 3 === 1 ? 0xba4e3a : 0x996844,
            Fx.lacquer,
            11,
          );
          k.post(x, y + 0.446, 0.172, 0.126, 0.071, brass, Fx.chrome, 11);
          k.box(x, y + 0.246, 0.296, 0.163, 0.204, 0.021, pale);
          k.oval(x, y + 0.249, 0.307, 0.096, 0.129, 0.014, umber, Fx.paint, 8, 5, 0, 0, 0.397);
        }
      }
    });
  }
}
const teal = 0x11726b;
function espresso(k: Kit, w: number) {
  const x = w * 0.5 - 1.766;
  k.local(x, 0, -3.179, -PI / 2, () => coffeeCase(k));
  k.local(x, 0, -6.01, -PI / 2, () => {
    for (let j = -1; j <= 1; j++) {
      const u = j * 0.534;
      k.rod([u, 1.784, 0.567], [u, 1.784, 0.632], 0.071, ebony, Fx.lacquer, 12);
      k.oval(u, 1.789, 0.642, 0.072, 0.064, 0.017, j === 0 ? 0xff5e38 : 0x94ff72, Fx.lamp, 11, 6);
      k.post(u, 1.519, 0.39, 0.12, 0.144, ebony, Fx.rubber, 10);
      k.rod([u, 1.544, 0.411], [u + 0.172, 1.543, 0.778], 0.024, ebony, Fx.rubber, 8);
      k.post(u, 1.244, 0.462, 0.087, 0.146, pale, Fx.porcelain, 13, 0.111);
    }
    for (const d of [-1, 1]) {
      k.post(d * 0.488, 1.921, 0, 0.151, 0.229, umber, Fx.satin, 13, 0.241);
      k.post(d * 0.488, 2.138, 0, 0.253, 0.067, ebony, Fx.rubber, 13);
    }
  });
  for (let i = 0; i < 7; i++) {
    const u = x + (i % 2 ? 0.198 : -0.149),
      v = -7.158 - 0.231 * i;
    k.post(u, 1.236, v, 0.109, 0.359, i % 2 ? creamColor : teal, Fx.porcelain, 12, 0.141);
    for (let j = 0; j < 3; j++) k.post(u, 1.577 + 0.036 * j, v, 0.147, 0.028, creamColor, Fx.paint, 10);
  }
  for (let i = 0; i < 25; i++) k.box(x - 0.451, 0.656, -5.76 + i * 0.27 - 3.24, 0.059, 0.932, 0.048, oak, Fx.woodgrain);
  for (const z of [-2.641, -8.869]) {
    k.local(x - 0.539, 0.767, z, -PI / 2, () =>
      raisedLetters(k, z > -4 ? "CAKES" : "BEANS", 0, 0, 0, 0.213, pale, 0.936, Fx.white),
    );
  }
  shelves(k, w);
}
function plant(k: Kit) {
  for (let i = 0; i < 10; i++) {
    const a = (i * TAU) / 10;
    const len = 0.343 + sin(i * 3.437) * 0.127;
    k.local(0, 0, 0, a, () => {
      k.rod([0, 0, 0], [0, len, 0.196], 0.013, fern, Fx.paint, 5);
      k.oval(0, len + 0.06, 0.237, 0.137, 0.071, 0.346, i % 2 ? 0x81a841 : fern, Fx.leaf, 10, 6, -0.331);
    });
  }
}
const creamColor = 0xffedd5;
function roast(k: Kit, w: number, d: number) {
  for (const e of [-1, 1]) {
    const x = e * 4.234;
    for (let j = 0; j < 2; j++) {
      const z = -3.058 - j * 3.567;
      k.local(x, 1.022, z + (j ? 0.388 : -0.379), 0, () => k.scale(0.667, () => pastry(k, e === 1)));
      k.post(x, 2.433, z, 0.024, 1.414, brass, Fx.lacquer, 7);
      k.post(x, 2.466, z, 0.116, 0.108, umber, Fx.lacquer, 9, 0.063);
      k.post(x, 2.206, z, 0.397, 0.293, 0x985638, Fx.lacquer, 14, 0.128);
      k.post(x, 2.183, z, 0.399, 0.065, brass, Fx.chrome, 14);
      k.oval(x, 2.154, z, 0.251, 0.224, 0.251, 0xffcd73, Fx.lamp, 9, 6);
      if (j === 1 || e === 1)
        k.local(x + e * 1.007, -0.038, z, (e * PI) / 2, () => person(k, 4528 + e * 214 + j * 3, "seated"));
    }
    k.local(x * 1.227, 2.274, -d + 0.363, 0, () => {
      if (e > 0) roastSign(k);
      else {
        k.box(0, 0, 0, 3.218, 2.177, 0.194, umber, Fx.deck);
        k.front(0, 0.068, 0.102, 3.015, 1.883, 0xffffff, Fx.poster + 15);
      }
    });
    if (e === 1)
      for (const z of [-1.645, -4.656, -8.272]) {
        k.box(0, 3.836, z, w - 0.19, 0.173, 0.127, umber, Fx.woodgrain);
        for (const s of [-1, 1]) {
          k.box(s * 2.868, 3.779, z, 0.081, 0.298, 0.15, brass, Fx.chrome);
          k.rod([s * 2.868, 3.681, z], [s * 2.712, 3.393, z - 0.137], 0.093, ebony, Fx.lacquer, 9, 0.119);
          k.oval(s * 2.712, 3.391, z - 0.137, 0.187, 0.077, 0.197, honey, Fx.lamp, 8, 6, 0.452, 0, -s * 0.385);
        }
      }
    for (const x of [2.836, 3.809, 5.109, 6.481, 7.993]) {
      k.post(e * x, 1.011, -0.104, 0.131, 0.236, e > 0 ? teal : 0xdb693e, Fx.lacquer, 14, 0.184);
      k.local(e * x, 1.19, -0.105, 0, () => k.scale(0.683, () => plant(k)));
    }
    k.local(e * 2.476, 2.562, -d + 0.361, 0, () => {
      k.box(0, 0, 0, 0.058, 1.591, 0.112, brass, Fx.chrome);
      k.box(0, 0, 0.061, 0.027, 1.584, 0.012, honey, Fx.lamp);
    });
    k.box(e * 1.98, 0.157, -4.744, 0.131, 0.013, 6.061, brass, Fx.lacquer);
  }
  k.flat(0, 0.162, -4.744, 3.889, 6.061, 0x913e38, Fx.satin);
  for (const edge of [-1, 1]) {
    k.flat(edge * 1.841, 0.175, -4.744, 0.065, 6.061, maple, Fx.marking);
    k.flat(0, 0.175, -4.744 + 2.949 * edge, 3.639, 0.051, maple, Fx.marking);
  }
  for (let j = 0; j < 6; j++)
    for (const y of [-1, 1])
      k.local(y * 1.401, 0, -2.31 - 0.97 * j, PI / 4, () => {
        k.flat(0, 0.176, 0, 0.263, 0.263, pale, Fx.marking);
        k.flat(0, 0.189, 0, 0.168, 0.168, teal, Fx.marking);
      });
  espresso(k, w);
}

function gilded(k: Kit, x: number, y: number, z: number, r: number, col: number) {
  k.rod([x, y, z - 0.06], [x, y, z + 0.02], r, ebony, Fx.rubber, 23);
  for (let i = 1; i <= 4; i++) {
    const radius = r * (0.341 + i * 0.144);
    k.rod(
      [x, y, z + 0.021 - i * 0.004],
      [x, y, z + 0.024 - i * 0.004],
      radius,
      i % 2 ? 0x4c3e63 : 0x212139,
      Fx.lacquer,
      28,
    );
  }
  k.rod([x, y, z + 0.015], [x, y, z + 0.061], r * 0.326, col, Fx.lacquer, 16);
  k.oval(x, y, z + 0.062, 0.029, 0.028, 0.008, pale, Fx.paint, 8, 6);
  for (const a of [0.834, 3.976]) {
    const p = (v: number, t: number): V => [x + v * r * sin(a + t), y + v * r * cos(a + t), z + 0.027];
    k.quad(p(0.349, -0.15), p(0.349, 0.15), p(0.867, 0.165), p(0.867, -0.176), 0x78638a, Fx.chrome);
  }
}
function records(k: Kit, d: number) {
  for (const side of [-1, 1]) {
    k.local(5.953 * side, 1.37, -d + 0.346, 0, () => {
      k.box(0, 0, 0, 4.419, 0.581, 0.061, ebony, Fx.lacquer);
      raisedLetters(
        k,
        side < 0 ? "MAXI SINGLES" : "NEW ARRIVALS",
        0,
        0,
        0.047,
        0.294,
        side < 0 ? pink : cyan,
        0.927,
        Fx.lamp,
      );
    });
    for (let i = 0; i < 2; i++) {
      const x = side * 4.373,
        z = -3.428 - i * 3.093;
      k.box(x, 0.327, z + 0.589, 3.471, 0.151, 0.071, ebony, Fx.lacquer);
      k.box(x, 0.989, z + 0.598, 3.471, 0.033, 0.031, cyan, Fx.lamp);
      for (const n of [-1, 1]) k.box(x + 1.595 * n, 0.637, z + 0.581, 0.063, 0.669, 0.083, brass, Fx.chrome);
      k.local(x, 0.712, z + 0.639, 0, () => {
        k.box(0, 0, 0, 2.098, 0.371, 0.098, 0x152458, Fx.lacquer);
        raisedLetters(k, (side < 0 ? ["SKA", "SOUL"] : ["FUNK", "JAZZ"])[i], 0, 0, 0.062, 0.212, pale, 0.881, Fx.white);
      });
      k.local(x - side * 1.775, 0.739, z, side > 0 ? -PI / 2 : PI / 2, () =>
        gilded(k, 0, 0, 0.014, 0.357, i ? pink : cyan),
      );
    }
    for (let j = 0; j < 3; j++) {
      const x = (3.529 + 1.773 * j) * side;
      k.rod([x, 3.867, -0.49], [x, 3.021, -0.49], 0.016, ebony, Fx.paint, 6);
      k.local(x, 2.613, -0.49, 0.187 * side, () => {
        for (const a of [0, PI]) k.local(0, 0, 0, a, () => gilded(k, 0, 0, 0.084, 0.493, [honey, pink, cyan][j]));
      });
    }
    k.box(side * 2.396, 3.646, -d * 0.5, 0.073, 0.073, d - 0.847, cyan, Fx.lamp);
    for (let i = -3; i < 4; i++) {
      const u = side * (2.8 + i * 0.064);
      k.box(u, 2.128 + i * 0.136, -d + 0.434, 0.057, 0.101, 0.038, i < 1 ? cyan : pink, Fx.lamp);
    }
  }
  for (let j = 0; j < 4; j++) {
    const z = -1.954 - j * 1.963;
    k.box(0, 3.835, z, 5.62, 0.139, 0.211, 0x39426b);
    for (const d of [-1, 1]) k.box(2.396 * d, 3.766, z, 0.287, 0.072, 0.234, pink, Fx.lamp);
  }
}
function rocket(k: Kit, c: number) {
  const sprite = [
    "    1    ",
    "   131   ",
    "   131   ",
    "  13231  ",
    "  13231  ",
    " 1111111 ",
    "112111211",
    "22 111 22",
    "   222   ",
    "    3    ",
  ];
  for (const [j, row] of sprite.entries())
    for (let i = 0; i < row.length; i++) {
      const pixel = +row[i];
      if (pixel) k.box((i - 4) * 0.082, 0.082 * (4.5 - j), 0, 0.083, 0.083, 0.024, [0, c, honey, cyan][pixel], Fx.lamp);
    }
}
function cabinetSide(k: Kit, angle: number, x: number, z: number, c: number) {
  k.local(x, 1.611, z, angle, () => {
    k.box(0, 0, 0, 1.052, 1.416, 0.025, 0x2c2257, Fx.panel);
    k.box(0, -0.631, 0.021, 1.042, 0.026, 0.013, c, Fx.lamp);
    k.box(0, 0.628, 0.021, 1.042, 0.026, 0.013, cyan, Fx.lamp);
    k.local(0, 0, 0.042, 0, () => rocket(k, c));
  });
}
function arcade(k: Kit, d: number) {
  for (const e of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      const v = -4 - i * 5.459;
      const c = i === 1 ? cyan : pink;
      const x = 2.751 * e;
      for (const a of [-1, 1]) cabinetSide(k, (-e * PI) / 2, x, v + 0.541 * a, c);
      k.box(x, 2.523, v, 0.037, 0.078, 2.394, c, Fx.lamp);
      for (let a = 0; a < 6; a++)
        k.box(x + 0.007 * e, 0.691 - 0.077 * a, v, 0.051, 0.022, 2.382 - 0.22 * a, a % 2 ? lilac : c, Fx.neon);
    }
    for (let i = 0; i < 4; i++) {
      k.local(e * (3.863 + 1.731 * i), 2.79, -0.526, 0, () => {
        for (const a of [0, PI]) k.local(0, 0, 0, a, () => rocket(k, i % 2 === 0 ? pink : lilac));
        k.post(0, 0.438, 0, 0.017, 0.593, ebony, Fx.paint, 6);
      });
    }
    for (let j = 0; j < 6; j++) {
      const v = -2.415 - j * 2.815;
      k.box(e * 2.161, 3.651, v, 0.079, 0.068, 2.829, j % 2 ? cyan : pink, Fx.neon);
      k.box(e * 2.154, 3.636, v, 0.164, 0.079, 0.164, honey, Fx.lamp);
      k.box(e * 2.744, 3.817, v, 1.618, 0.109, 0.047, j % 2 ? pink : cyan, Fx.lamp);
    }
    for (let j = -2; j <= 2; j++)
      k.box(e * (2.611 + j * 0.177), 2.49, -d + 0.357, 0.087, 1.412 - 0.11 * j, 0.055, j % 2 ? lilac : pink, Fx.neon);
  }
}
export function listeningRooms(s: Scenery, id: number) {
  const { x, z, width, depth } = venues[id];
  const color = [cyan, honey, pink][id];
  s.detail(x, z, 84, (k) =>
    k.local(x + 2, 0, z, PI / 2, () => {
      if (id === 0) records(k, depth);
      else if (id === 1) roast(k, width, depth);
      else arcade(k, depth);
      k.local(0, 0.165, -0.728, 0, () =>
        k.pitch(0, -PI / 2, () =>
          raisedLetters(
            k,
            ["ANALOG SYNTH", "ELECTRIC PIANO", "DRUM MACHINE"][id],
            0,
            0,
            0.009,
            0.252,
            pale,
            0.946,
            Fx.white,
          ),
        ),
      );
      for (const side of [-1, 1]) {
        const x = side * 2.312;
        k.box(x, 3.159, 0.294, 0.142, 0.142, 0.179, brass, Fx.chrome);
        k.box(x, 1.863, 0.256, 0.111, 2.738, 0.084, ebony, Fx.lacquer);
        k.box(x, 1.768, 0.313, 0.042, 2.545, 0.031, color, Fx.lamp);
        for (let i = -2; i <= 2; i++) k.box(x, 1.853 + i * 0.521, 0.324, 0.106, 0.052, 0.057, brass, Fx.chrome);
      }
    }),
  );
}
