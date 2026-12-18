import { Fx, type Kit, type V } from "./kit";
import { clamp } from "./map";
import { lifering } from "./portside";
import { raisedLetters } from "./raised-letters";
import { cream, iron } from "./scenery";

const { cos, sin, PI, max } = Math;
const red = 0xad3621,
  rust = 0x742718,
  coral = 0xeb4325,
  brass = 0xe29a32,
  teal = 0x0f7069,
  dark = 0x153149,
  tire = 0x212938,
  pine = 0xa4653d;
const stern = 10.416;
export const keelHeight = 4.893;
export const slingPositions = [-5.96, 5.81];

function edge(t: number, h: number, side: number): V {
  const fore = max(0, -t),
    aft = max(0, t);
  const width = 4.313 * (1 - fore ** 3.139) ** 0.688 * (1 - 0.355 * aft ** 9);
  const rise = 1.946 * aft ** 5.73 + 0.636 * fore ** 4.23;
  const top = 4.418 + 0.934 * fore ** 3.7 + 0.137 * aft ** 7;
  const round = sin(1.571 * clamp(h * 1.302) ** 0.779) ** 0.662;
  return [side * width * round, rise + (top - rise) * h, stern * t - fore ** 5 * (0.03 + 1.114 * h)];
}
function shell(k: Kit) {
  const station = (i: number, d: number) => d * (i / 16 - 1);
  for (const d of [-1, 1]) {
    for (const [lo, hi, c, m] of [
      [0, 0.107, rust, 3],
      [0.107, 0.497, red, 6],
      [0.497, 0.563, cream, 1],
      [0.563, 0.951, teal, 4],
      [0.951, 1, dark, 1],
    ]) {
      k.sheet(
        m,
        32,
        (u, v) => edge(station(v * 32, d), lo + (hi - lo) * u, d),
        () => c,
        Fx.lacquer,
      );
      if (d > 0)
        k.sheet(
          1,
          m,
          (u, v) => edge(1, lo + (hi - lo) * v, u * 2 - 1),
          () => c,
          Fx.lacquer,
        );
    }
    for (let i = 0; i < 32; i++) {
      const a = station(i, d),
        b = station(i + 1, d);
      const cap = (t: number, v: number): V => {
        const p = edge(t, 1, d);
        return [p[0], p[1] + v, p[2]];
      };
      const middle = (t: number): V => edge(t, 1, 0);
      k.quad(middle(b), cap(b, 0), cap(a, 0), middle(a), pine, Fx.deck);
      k.quad(cap(a, 0), cap(a, 0.623), cap(b, 0.623), cap(b, 0), teal, Fx.paint);
      k.quad(cap(b, 0), cap(b, 0.623), cap(a, 0.623), cap(a, 0), dark, Fx.paint);
      k.rod(cap(a, 0.618), cap(b, 0.618), 0.099, cream, Fx.paint, 8, 0.099, false);
      k.rod(cap(a, -0.19), cap(b, -0.19), 0.191, tire, Fx.rubber, 8, 0.191, false);
      if (d > 0) k.rod(edge(a, 0, 0), edge(b, 0, 0), 0.192, rust, Fx.panel, 6, 0.192, false);
    }
    for (const i of [-0.787, -0.386, -0.11, 0.182, 0.369, 0.772, 0.917]) {
      const [x, y, z] = edge(i, 1, d);
      const p = edge(i + 0.002, 1, d);
      const yaw = Math.atan2(d * (p[2] - z), d * (x - p[0]));
      k.local(x, y, z, yaw, () => {
        for (const n of [-1, 1]) {
          k.rod([n * 0.273, 0.586, 0.01], [n * 0.222, -0.734, 0.331], 0.042, iron, Fx.chrome, 6);
          k.rod([n * 0.222, -0.734, 0.331], [n * 0.184, -1.104, 0.389], 0.049, brass, Fx.chrome, 6);
        }
        k.ring(0, -1.166, 0.278, 0.577, 0.195, tire, Fx.rubber, 16);
        k.ring(0, -1.166, 0.342, 0.548, 0.186, tire, Fx.rubber, 16);
      });
    }
    const x = 1.689 * d;
    k.rod([x, 0.732, 5.276], [x, 0.556, 8.793], 0.173, iron, Fx.chrome, 10);
    k.rod([x, 0.638, 7.596], [x, 0.585, 8.306], 0.302, teal, Fx.lacquer, 12);
    for (const n of [-1, 1]) k.rod([x, 0.61, 7.922], [x + n * 0.731, 2.334, 7.871], 0.143, red, Fx.chrome, 7);
    k.post(x, 0.249, 9.998, 0.14, 2.748, iron, Fx.chrome, 9);
    k.box(x, 0.842, 10.109, 0.189, 2.48, 0.911, red, Fx.lacquer, 0, 0.153 * d);
    k.local(x, 0.551, 8.871, 0, () => screw(k, d));
  }
  k.box(0, 4.831, stern, 5.59, 0.682, 0.146, teal);
  k.box(0, 5.159, stern, 5.673, 0.138, 0.22, cream);
  k.box(0, 4.348, stern, 5.715, 0.354, 0.342, tire, Fx.rubber);
  k.box(0, 3.647, stern, 4.177, 1.009, 0.201, dark);
  raisedLetters(k, "HACHI", 0, 3.658, stern + 0.12, 0.621, cream, 1.177);
  for (let i = -2; i <= 2; i++) {
    const a = i * 0.501;
    k.post(0.966 * sin(a), 4.481, -10.424 - 0.964 * cos(a), 0.338, 1.468, tire, Fx.rubber, 12);
  }
}
function screw(k: Kit, d: number) {
  k.rod([0, 0, -0.233], [0, 0, 0.203], 0.315, brass, Fx.bronze, 18, 0.234);
  k.rod([0, 0, 0.199], [0, 0, 0.399], 0.238, brass, Fx.bronze, 16, 0.084);
  for (let j = 0; j < 4; j++) {
    const at = (u: number, v: number): V => {
      const r = 0.122 + v * 1.057;
      const a = ((j + 0.26) * PI) / 2 + d * (0.366 * v + (0.436 + 0.664 * sin(PI * v) ** 0.844) * (u - 0.5));
      return [r * cos(a), r * sin(a), d * (0.562 - 0.239 * v) * (u - 0.5) + 0.062 * sin(u * PI)];
    };
    k.sheet(7, 8, at, () => brass, Fx.bronze);
    for (let i = 0; i < 7; i++) k.rod(at(i / 7, 1), at((i + 1) / 7, 1), 0.028, 0xffb53c, Fx.chrome, 6, 0.028, false);
  }
}
function pilothouse(k: Kit) {
  k.box(0, 5.739, -0.384, 5.241, 2.713, 9.416, cream, Fx.lacquer);
  k.box(0, 4.829, -0.384, 5.293, 0.847, 9.451, teal, Fx.panel);
  k.box(0, 7.054, -0.384, 5.914, 0.263, 9.812, dark);
  k.box(0, 7.197, -0.384, 5.959, 0.114, 9.841, coral);
  k.box(0, 7.735, -2.52, 4.583, 1.159, 4.61, cream);
  k.box(0, 8.855, -2.52, 4.54, 1.492, 4.613, 0x266085, Fx.glass);
  k.box(0, 9.661, -2.52, 5.34, 0.226, 5.298, coral);
  k.box(0, 9.798, -2.52, 5.36, 0.142, 5.337, cream);
  for (let i = 0; i < 4; i++)
    k.local(0, 0, -2.52, PI * 0.5 * i, () => {
      for (let j = -2; j <= 2; j++)
        k.rod([j * 1.116, 8.124, 2.318], [j * 1.198, 9.635, 2.442], 0.074, cream, Fx.paint, 7);
      k.box(0, 8.197, 2.312, 4.819, 0.163, 0.147, dark);
      k.box(0, 9.577, 2.416, 4.901, 0.121, 0.207, dark);
      k.box(0, 9.411, 2.365, 3.156, 0.065, 0.064, 0xffbb65, Fx.lamp);
    });
  for (const d of [-1, 1]) {
    k.local(d * 2.641, 0, -0.428, (d * PI) / 2, () => {
      for (const x of [-3.718, -2.61, -1.501, 2.584, 3.682]) {
        k.rod([x, 6.041, -0.151], [x, 6.041, 0.039], 0.416, brass, Fx.chrome, 14);
        k.rod([x, 6.041, 0.026], [x, 6.041, 0.066], 0.322, 0x183c61, Fx.glass, 14);
      }
      k.box(0.446, 5.803, 0, 1.227, 2.343, 0.113, teal);
      k.box(0.446, 6.162, 0.09, 0.896, 1.015, 0.132, 0x195079, Fx.glass);
      k.box(0.882, 5.412, 0.163, 0.292, 0.076, 0.14, brass, Fx.chrome);
      lifering(k, 1.773, 5.727, 0.142, 0.396);
    });
    k.local(2.643 * d, 7.215, -2.618, (d * PI) / 2, () => {
      k.box(0, 0.412, 0.09, 0.946, 0.839, 0.449, dark);
      k.oval(0, 0.517, 0.312, 0.607, 0.473, 0.448, d > 0 ? 0x31ed8c : 0xff3a1c, Fx.neon, 10, 7);
      k.post(0, 0.746, 0.325, 0.314, 0.104, dark);
    });
    const x = 2.833 * d;
    for (let i = -4; i < 5; i++) k.post(x, 7.222, i - 0.322, 0.056, 1.045, cream, Fx.chrome, 6);
    for (const h of [7.698, 8.219]) k.rod([x, h, -4.453], [x, h, 3.831], 0.054, cream, Fx.chrome, 6);
    for (let i = -1; i <= 1; i++) k.post(d * 1.783, 4.433, 7.14 + 0.544 * i, 0.174, 0.783, dark);
    k.box(d * 1.777, 5.207, 7.143, 0.637, 0.112, 1.782, teal);
    k.rod([d * 0.519, 9.914, -1.813], [0, 13.193, -1.876], 0.073, cream, Fx.paint, 7);
    k.rod([0, 12.587, -1.884], [d * 2.506, 9.696, -3.286], 0.019, iron, Fx.wire, 4);
    k.box(d * 0.791, 11.412, -1.871, 1.731, 0.105, 0.143, brass, Fx.chrome);
    k.post(d * 1.559, 11.446, -1.876, 0.13, 0.284, dark);
    k.post(d * 1.559, 11.708, -1.876, 0.119, 0.271, 0xffb452, Fx.lamp);
    k.rod([d * 0.774, 10.317, -2.211], [d * 0.774, 10.317, -3.369], 0.123, brass, Fx.chrome, 7, 0.269);
    k.post(d * 0.776, 9.801, -2.586, 0.083, 0.528, teal);
  }
  k.post(0, 9.78, -1.878, 0.111, 3.934, dark, Fx.chrome, 9, 0.056);
  k.post(0, 13.613, -1.878, 0.168, 0.277, 0xe94323, Fx.neon);
  k.box(0, 12.424, -1.896, 2.254, 0.229, 0.263, cream, Fx.lacquer);
  k.post(0, 7.076, 1.994, 1.289, 0.73, dark, Fx.panel, 16, 1.133);
  k.rod([0, 7.627, 1.974], [0, 10.859, 2.545], 1.112, coral, Fx.lacquer, 21, 0.898);
  k.rod([0, 9.111, 2.233], [0, 9.654, 2.333], 1.036, cream, Fx.paint, 21, 1.006);
  k.rod([0, 10.591, 2.494], [0, 11.338, 2.624], 0.974, dark, Fx.panel, 21);
  k.rod([0, 11.321, 2.623], [0, 11.383, 2.638], 0.799, 0x121922, Fx.rubber, 21);
  for (const d of [-1, 1]) k.rod([d * 0.649, 5.311, 6.569], [d * 0.891, 5.311, 6.569], 0.812, coral, Fx.lacquer, 16);
  k.rod([-0.661, 5.311, 6.569], [0.661, 5.311, 6.569], 0.653, iron, Fx.wicker, 16);
  k.post(0, 4.554, -7.313, 0.706, 0.881, dark, Fx.paint, 12, 0.411);
  k.post(0, 5.373, -7.313, 0.571, 0.149, brass, Fx.chrome, 13);
}
function straps(k: Kit) {
  for (const z of slingPositions) {
    for (const d of [-1, 1]) {
      const belt = (i: number, u: number): V => {
        const q = (u - 0.5) * 1.114;
        if (i === 13) return [d * 5.388, 7.116, z + q];
        const t = (z + q) / stern,
          h = (0.711 * i) / 12;
        const [x, y] = edge(t, h, d);
        return [x * (1.023 + 0.042 * (1 - i / 12)), y - 0.217 * (1 - i / 12), z + q];
      };
      for (let i = 0; i < 13; i++) {
        const a = belt(i, 0),
          b = belt(i + 1, 0),
          c = belt(i + 1, 1),
          e = belt(i, 1);
        k.quad(a, b, c, e, 0xff9621, Fx.wicker);
        k.quad(e, c, b, a, 0xc2501b, Fx.wicker);
        k.rod(a, b, 0.051, 0xffcd65, Fx.paint, 7, 0.051, false);
        k.rod(c, e, 0.051, 0xffcd65, Fx.paint, 7, 0.051, false);
      }
      const x = 5.388 * d;
      k.rod([x, 7.109, z - 0.767], [x, 7.109, z + 0.767], 0.167, iron, Fx.chrome, 10);
    }
  }
}
export function tugboat(k: Kit, sling = true) {
  k.local(0, keelHeight, 0, 0, () => {
    shell(k);
    pilothouse(k);
    if (sling) straps(k);
  });
}
