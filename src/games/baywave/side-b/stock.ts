import type { Matrix4 } from "three";
import { Ink, Stage, pose } from "./stage";
import { label, ink, ivory } from "./relics";
import { hex, insignia } from "./postage";

export const coral = 0xdb263c,
  milk = 0xffeacb,
  pool = 0x088279,
  lime = 0xeabc44,
  snow = 0xa8f5ff,
  mint = 0x27b1a3,
  gray = 0xb5bec2,
  rubber = 0x282737;
const { PI, floor } = Math;

const products = [
  ["LATER", "ONE MINUTE", 0x263576, 0xffb342],
  ["ME", "SPARE FACE", 0xe43540, 0xffead1],
  ["THAW", "SUNDAE", 0x0c898b, 0xffd658],
  ["DAY", "LIGHT", 0xffe27a, 0xc51b1e],
  ["SALT", "PURE OCEAN", 0x4362a9, 0xf7dca9],
  ["HUSH", "NO SOUND", 0xff926d, 0x1c3767],
  ["STOP", "ENDLESS", 0x652748, 0xfeca47],
  ["404", "EMPTY", 0xffefd8, 0x0d5b74],
  ["TWO", "FIRST KISS", 0xcf4b78, 0xfef9d7],
  ["VOID", "FRESH", 0x1c3b53, 0x86e8bc],
  ["MELT", "1.5 SUNS", 0xf7982d, 0x8c122f],
  ["AWAKE", "DECAF", 0xd6fd87, 0x414728],
] as const;
export function packet(s: Stage, id: number, lit = false) {
  const [word, small, bg, fg] = products[id];
  return s.signs.tile(
    "product" + id,
    (c, w, h) => {
      const a = hex(bg),
        b = hex(fg);
      c.fillStyle = a;
      c.fillRect(0, 0, w, h);
      c.strokeStyle = b;
      c.lineWidth = 4;
      c.strokeRect(8, 8, 240, 240);
      c.fillStyle = b;
      c.fillRect(0, 192, w, 51);
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.save();
      c.translate(128, 74);
      for (let i = 0; i < 32; i++) {
        c.rotate(PI / 16);
        c.fillStyle = b;
        c.fillRect(-2, 35, 5, i % 2 ? 19 : 26);
      }
      c.fillStyle = b;
      c.beginPath();
      c.arc(0, 0, 41, 0, PI * 2);
      c.fill();
      if (id % 4 === 1) {
        c.fillStyle = a;
        for (const d of [-1, 1]) {
          c.beginPath();
          c.ellipse(13 * d, -6, 5, 10, 0, 0, 2 * PI);
          c.fill();
        }
        c.beginPath();
        c.ellipse(0, 14, 12, 9, 0, 0, 2 * PI);
        c.fill();
      } else insignia(c, (id + 1) % 5, 0, 0, 74, a, b);
      c.restore();
      c.font = "italic 900 71px Arial, sans-serif";
      c.fillStyle = b;
      c.fillText(word, 126, 159, 216);
      c.font = "bold 29px monospace";
      c.fillStyle = a;
      c.fillText(small, 128, 221, 219);
      for (let i = 0; i < 7; i++) {
        c.fillStyle = b;
        c.fillRect(21, 23 + i * 12, 29 - i * 2, 4);
        c.fillRect(206, 76 + i * 8, 31 - i * 2, 4);
      }
    },
    lit ? "billboard" : "goods",
  );
}

export function stock(s: Stage) {
  const k = s.k,
    sets: Matrix4[][] = products.map(() => []);
  const tags = products.map((_, i) => label(s, "." + String(21 + i * 6), "", ink, i % 3 ? milk : lime, 2.13, true));
  const can = (x: number, y: number, z: number, a: number, n: number, size = 1) => sets[n].push(pose(x, y, z, a, size));
  const run = 4.213;
  for (const side of [-1, 1])
    for (let n = 0; n < 2; n++) {
      const x = side * (3.324 + 4.396 * n);
      for (let row = 0; row < 3; row++) {
        const z = -7.941 + row * run;
        k.box(x, 0.127, z, 1.622, 0.271, run + 0.01, rubber, Ink.grille);
        k.box(x, 1.226, z, 0.183, 2.344, run, gray, Ink.grille);
        for (const d of [-1, 1]) {
          const a = d * PI * 0.5;
          k.local(x, 0, z, a, () => {
            k.box(2.041, 1.287, 0, 0.131, 2.219, 0.986, gray);
            for (let j = 0; j < 5; j++) {
              const y = 0.293 + 0.434 * j;
              k.box(0, y, 0.394, run, 0.063, 0.784, gray);
              k.box(0, y - 0.017, 0.792, run, 0.091, 0.046, j === 3 ? coral : ivory);
              k.box(0, y - 0.066, 0.803, run, 0.022, 0.051, pool);
              for (let m = 0; m < 3; m++) {
                const name = (m + j * 3 + row * 5 + n * 3 + (side * d < 0 ? 8 : 0)) % products.length;
                k.front(m * 1.313 - 1.314, y - 0.019, 0.824, 0.221, 0.083, 0xffffff, tags[name]);
                for (let col = 0; col < 5; col++) {
                  const q = m * 1.313 - 1.314 + (col - 2) * 0.252;
                  const r = 0.646 - s.rng() ** 4 * 0.278;
                  if (s.rng() < 0.027) continue;
                  can(x + d * r, y + 0.037, z - d * q, a, name, 0.919 + s.rng() * 0.107);
                }
              }
            }
          });
        }
      }
      const z = 2.913;
      k.box(x, 1.245, z, 1.654, 2.47, 0.239, rubber, Ink.lacquer);
      k.box(x, 2.461, z, 1.707, 0.087, 0.286, n === 0 ? coral : mint);
      k.front(x, 1.408, z + 0.131, 1.476, 1.897, 0xffffff, packet(s, side > 0 ? (n ? 7 : 2) : n ? 1 : 0));
      s.wall(x, -3.527, 1.711, 13.426);
      k.box(x, 3.97, -3.684, 1.77, 0.962, 0.126, mint);
      k.front(
        x,
        3.971,
        -3.609,
        1.756,
        0.914,
        0xffffff,
        label(s, ["A", "B", "C", "D"][side === 1 ? n + 2 : 1 - n], "", ivory, side < 0 ? mint : coral, 1.85, true),
      );
      for (const d of [-1, 1]) k.post(x + 0.73 * d, 4.369, -3.673, 0.018, 1.122, steel);
    }

  for (const side of [-1, 1]) {
    const x = side * 12.627;
    for (let j = 0; j < 9; j++) {
      const z = j * 3.273 - 12.761;
      const yaw = -side * PI * 0.5;
      k.local(x, 0, z, yaw, () => {
        k.box(0, 1.769, 0, 3.247, 3.557, 1.063, rubber, Ink.lacquer);
        k.front(0, 1.932, 0.547, 3.129, 2.778, 0x8eebde, Ink.luminous);
        k.box(0, 0.217, 0.641, 3.263, 0.428, 0.392, gray, Ink.grille);
        k.box(0, 3.642, 0.411, 3.261, 0.514, 0.943, ivory, Ink.porcelain);
        k.front(
          0,
          3.615,
          0.899,
          3.213,
          0.389,
          0xffffff,
          label(s, j % 3 === 1 ? "KEEP COLD" : j % 3 === 2 ? "DRINKS" : "ICE  •  ICE", "", ivory, mint, 7.8, true),
        );
        for (const d of [-1, 1]) k.box(1.58 * d, 1.863, 0.814, 0.111, 2.916, 0.331, steel);
        k.box(0, 1.861, 0.924, 0.074, 2.916, 0.113, gray);
        k.box(-0.193, 1.576, 0.979, 0.051, 0.492, 0.132, rubber);
        for (let row = 0; row < 5; row++) {
          const y = 0.463 + row * 0.552;
          k.box(0, y, 0.697, 3.2, 0.073, 0.396, ivory);
          k.box(0, y, 0.915, 3.2, 0.039, 0.097, pool, Ink.luminous);
          for (let i = 0; i < 11; i++) {
            const u = (i - 5) * 0.271;
            can(x - 0.734 * side, y + 0.041, z + side * u, yaw, (j * 7 + floor(i / 4) + row) % 12, 1.041);
          }
        }
      });
    }
    s.wall(x, 0, 2.11, 31.22);
  }
  sets.forEach((spots, n) => {
    const id = packet(s, n);
    const bg = products[n][2],
      fg = products[n][3];
    s.copies((k) => {
      if (n % 3 === 0) {
        k.post(0, 0, 0, 0.106, 0.282, bg, Ink.lacquer, 8, 0.109);
        k.post(0, 0.277, 0, 0.106, 0.072, fg, Ink.porcelain, 8, 0.063);
        k.post(0, 0.341, 0, 0.062, 0.033, gray, Ink.shine, 7);
        k.front(0, 0.146, 0.112, 0.188, 0.229, 0xffffff, id);
      } else {
        k.box(0, 0.159, 0, 0.226, 0.311, 0.197, bg);
        k.front(0, 0.159, 0.101, 0.225, 0.306, 0xffffff, id);
        if (n % 3 === 1) {
          k.rod([-0.111, 0.317, 0], [0.111, 0.317, 0], 0.099, fg, 0, 4);
          k.box(0, 0.396, 0, 0.224, 0.042, 0.021, bg);
        } else k.box(0, 0.327, 0, 0.234, 0.039, 0.207, fg, Ink.lacquer);
      }
    }, spots);
  });
  s.flush();
}
const steel = 0x546266;
