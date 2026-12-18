import { Fx, type Kit, tone } from "./kit";
import { Grounds } from "./grounds";
import { portHalls } from "./map";
import { walkway } from "./landscape";
import { raisedLetters } from "./raised-letters";
import { cream, iron, type Scenery } from "./scenery";
import { flyer } from "./architecture";

const { PI } = Math;
const straw = 0xffb92a,
  navy = 0x193952,
  silver = 0x87929e,
  glass = 0x3f687a;
const designs = [
  { name: "FREIGHT", sub: "CUSTOMS", skin: 0x8097a4, trim: 0x235276, band: 0xe67627, lamp: 0xffdda1, wall: Fx.panel },
  {
    name: "ROASTERY",
    sub: "HIBIKI BEANS",
    skin: 0xa95334,
    trim: 0x164f4a,
    band: 0xf1ad4c,
    lamp: 0xffba62,
    wall: Fx.brick,
  },
  {
    name: "RAIL WORKS",
    sub: "PORT LINE",
    skin: 0x914139,
    trim: 0x282f44,
    band: 0xeac478,
    lamp: 0xffc184,
    wall: Fx.brick,
  },
  {
    name: "FLOAT HALL",
    sub: "LANTERN ART",
    skin: 0xc87c51,
    trim: 0xaf3032,
    band: 0xffd37f,
    lamp: 0xff9769,
    wall: Fx.siding,
  },
];
const height = 10.81,
  w = 22,
  d = 25.5,
  gap = 4.468;
type Finish = (typeof designs)[number];
function nameplate(k: Kit, style: Finish, small = false) {
  const { trim, band, name, sub } = style;
  const h = small ? 1.043 : 1.218;
  k.box(0, 0, 0, 14.135, small ? 2.441 : 3.778, 0.388, trim, Fx.panel);
  for (const n of [-1, 1]) {
    k.box(0, (small ? 1.14 : 1.811) * n, 0.193, 14.186, 0.108, 0.148, band, Fx.lacquer);
    k.box(7.021 * n, 0, 0.092, 0.143, small ? 2.387 : 3.663, 0.307, band, Fx.chrome);
    k.box(5.926 * n, 0, 0.205, 0.37, 0.341, 0.19, band, Fx.lamp, 0, 0, PI / 4);
  }
  raisedLetters(k, name, 0, small ? 0 : 0.491, 0.222, h, cream, 0.904, Fx.lamp);
  if (!small) raisedLetters(k, sub, 0, -0.973, 0.222, 0.518, band, 1.211);
}
function door(k: Kit, side: boolean, style: Finish) {
  const { trim, band } = style;
  const opening = side ? gap : 5.737;
  const h = side ? 5.188 : 6.933;
  k.box(0, (height + h) * 0.5, 0, 2 * opening + 0.677, height - h, 0.686, trim, Fx.siding);
  k.box(0, h, 0, opening * 2 + 1.691, 0.319, 1.119, iron);
  k.box(0, h - 0.218, 0, opening * 1.242, 0.083, 0.968, style.lamp, Fx.lamp);
  k.box(0, h + 0.123, 0.993, 2 * opening + 1.618, 0.23, 1.97, trim, Fx.panel, 0.048);
  k.box(0, h + 0.071, 1.966, 2 * opening + 1.813, 0.241, 0.147, band, Fx.chrome);
  for (const n of [-1, 1]) {
    k.box(opening * n, h * 0.493, 0, 0.695, h + 0.829, 1.057, trim, Fx.lacquer);
    for (let j = 0; j < 5; j++) k.box(opening * n, 0.268 + 0.517 * j, 0, 0.762, 0.234, 1.122, band);
    k.rod(
      [n * (opening + 0.206), h - 1.071, 0.42],
      [n * (opening + 0.206), h + 0.062, 1.709],
      0.076,
      navy,
      Fx.panel,
      6,
    );
    k.box(n * (opening + 0.071), h - 0.733, 0.587, 0.561, 0.794, 0.274, navy);
    for (const m of [-1, 1])
      k.oval(
        n * (opening + 0.069),
        h - 0.736 + 0.184 * m,
        0.739,
        0.256,
        0.253,
        0.107,
        m > 0 ? 0x631e21 : 0x53cf9d,
        m > 0 ? Fx.rubber : Fx.lamp,
        7,
        5,
      );
    k.box(n * (opening + 0.786), 1.942, 0.396, 0.813, 1.019, 0.124, navy);
    k.front(n * (opening + 0.786), 1.94, 0.471, 0.684, 0.824, cream, Fx.poster + (n === 1 ? 9 : 14));
  }
}
function elevation(k: Kit, style: Finish, side: boolean) {
  const { skin, trim, wall, band } = style;
  const end = side ? d : w,
    gapWidth = side ? gap : 5.737;
  door(k, side, style);
  for (const n of [-1, 1]) {
    const p = n * (end + gapWidth) * 0.5,
      a = end - gapWidth;
    k.box(p, height / 2, 0, a, height, 0.664, skin, wall);
    k.box(p, 0.542, 0, a, 1.09, 0.818, trim, Fx.concrete);
    k.box(p, 1.069, 0, a, 0.117, 0.856, band, Fx.chrome);
    k.box(p, 10.588, 0.11, a, 0.293, 0.883, trim, Fx.panel);
    for (const m of [-1, 1]) {
      k.local(m * p, 7.648, m * 0.343, m > 0 ? 0 : PI, () => {
        k.box(0, 0, 0, a - 2.123, 3.904, 0.113, navy);
        const panes = side ? 5 : 4;
        k.front(0, 0, 0.078, a - 2.407, 3.531, m > 0 ? 0xe7e5cf : 0x92b0be, Fx.window + 25, panes);
        for (let i = 0; i <= panes; i++) k.box((i / panes - 0.5) * (a - 2.326), 0, 0.11, 0.131, 3.771, 0.137, trim);
        for (const j of [-1, 1]) k.box(0, 1.885 * j, 0.09, a - 1.887, 0.188, 0.334, j < 0 ? band : trim);
      });
    }
    k.box(n * (end - 0.114), 5.351, 0, 0.511, 10.787, 0.949, trim, Fx.panel);
  }
  if (!side) {
    k.tri([-w, height, 0], [w, height, 0], [0, height + 4.578, 0], skin, wall);
    k.tri([w, height, 0], [-w, height, 0], [0, height + 4.578, 0], skin, wall);
    for (const n of [-1, 1]) k.box(11 * n, 13.048, 0.363, 22.858, 0.366, 0.534, band, Fx.paint, 0, 0, -0.197 * n);
    k.box(0, 10.812, -0.11, w * 2, 0.296, 0.344, trim);
    k.box(0, 10.717, 0.322, w * 2, 0.197, 0.199, trim);
  } else {
    for (const n of [-1, 1])
      for (const x of [11, 22]) {
        k.box(x * n, 5.405, 0, 0.882, 10.812, 0.982, trim, Fx.panel);
        k.box(x * n, 1.199, 0, 0.973, 2.423, 1.001, tone(trim, 0.816), Fx.concrete);
      }
  }
}
function roof(g: Grounds, style: Finish) {
  const h = height;
  g.draw((k) => {
    k.box(0, h + 4.487, 0, 1.116, 0.62, 2 * d + 1.781, style.trim);
    k.box(0, 14.376, 0, 1.236, 0.612, 2 * d, iron);
    for (const n of [-1, 1]) {
      k.box(11 * n, h + 2.271, 0, w + 1.74, 0.567, 2 * d + 1.746, tone(style.trim, 1.213), Fx.roof, 0, 0, -n * 0.197);
      k.box(n * 22.63, h - 0.081, 0, 0.319, 0.587, 2 * d + 1.862, style.trim, Fx.chrome);
      for (let j = -2; j <= 2; j++) {
        const v = j * 11;
        k.box(8.193 * n, 9.328, v, 5.411, 0.264, 0.353, style.lamp, Fx.lamp);
        k.box(n * 10.903, 11.846, v, 22.966, 0.481, 0.251, style.trim, Fx.paint, 0, 0, -n * 0.197);
        k.box(n * 11.064, 9.67, v, 22.139, 0.433, 0.437, style.trim);
        k.rod([n * 21.979, 5.493, v < 0 ? v - 1.991 : v + 1.991], [n * 21.979, 9.58, v], 0.116, iron, Fx.paint, 5);
        if (!(style === designs[1] && j === -1 && n === 1))
          k.box(n * 18.673, 11.924, v, 6.173, 0.142, 6.914, glass, Fx.glass, 0, 0, -n * 0.197);
        g.lamp(n * 8, v, 13.4, style.lamp, 0.823);
      }
    }
  });
  g.detail(0, 0, 222, (k) => {
    for (let j = -2; j <= 2; j++) {
      const v = j * 11;
      k.box(0, 12.258, v, 0.172, 5.192, 0.241, iron);
      for (const d of [-1, 1]) {
        const y = (x: number) => 14.078 - 0.197 * x;
        for (let i = 0; i < 4; i++) {
          const a = i * 5.346,
            b = a + 2.673;
          k.rod([d * a, 9.653, v], [d * b, y(b), v], 0.116, iron, Fx.panel, 5);
          k.rod([d * b, y(b), v], [d * (a + 5.346), 9.653, v], 0.098, iron, Fx.panel, 5);
        }
        for (const h of [10.374, 13.386]) k.box(6.531 * d, h, v, 1.818, 0.191, 0.166, style.band);
        k.rod([6.531 * d, 10.345, v], [6.531 * d, 13.384, v], 0.076, style.trim, Fx.chrome, 6);
        for (const x of [-1.893, 0, 1.893]) k.box(8.193 * d + x, 9.263, v, 0.609, 0.361, 0.402, style.trim);
      }
    }
  });
}
function bays(g: Grounds, style: Finish, id: number) {
  const p = style.trim;
  for (const side of [false, true]) {
    const span = side ? d : w,
      width = side ? gap : 5.737;
    for (const n of [-1, 1]) {
      const a = side ? (PI / 2) * n : n > 0 ? 0 : PI;
      const x = side ? w * n : 0,
        z = side ? 0 : d * n;
      g.draw((k) => k.local(x, 0, z, a, () => elevation(k, style, side)));
      for (const j of [-1, 1]) {
        const center = (span + width) * 0.5 * j,
          length = span - width;
        g.s.sight.add(
          g.x + x + (side ? 0 : center),
          g.z + z + (side ? center : 0),
          side ? 0.612 : length,
          side ? length : 0.612,
          height,
        );
        const r = (span + width - 0.35) * 0.5 * j;
        g.solid(
          x + (side ? 0 : r),
          z + (side ? r : 0),
          side ? 1.026 : span - width + 0.35,
          side ? span - width + 0.35 : 1.026,
          height + 0.241,
        );
      }
      g.detail(x, z, 329, (k) => k.local(0, side ? 8.157 : 10.524, 0.596, 0, () => nameplate(k, style, side)), a);
      g.detail(
        x,
        z,
        142,
        (k) => {
          for (const j of [-1, 1]) {
            const u = (span - 2.605) * j;
            k.post(u, 0.071, 0.616, 0.136, 10.668, silver, Fx.chrome, 9);
            for (const h of [0.318, 2.718, 5.241, 8.813]) {
              k.post(u, h, 0.618, 0.183, 0.133, p, Fx.panel, 9);
              k.box(u, h, 0.466, 0.137, 0.167, 0.346, p);
            }
            k.box(u, 0.287, 0.77, 0.781, 0.47, 0.763, p, Fx.concrete);
            k.flat(u, 0.531, 0.847, 0.671, 0.476, iron, Fx.drain);
            const q = (side ? 8.549 : 10.322) * j;
            k.box(q, 2.751, 0.427, 3.852, 2.743, 0.134, p, Fx.panel);
            k.box(q, 4.164, 0.621, 4.01, 0.102, 0.671, p, Fx.panel);
            k.box(q, 4.074, 0.858, 2.416, 0.08, 0.162, style.lamp, Fx.lamp);
            for (let l = 0; l < 3; l++)
              flyer(
                k,
                q + (l - 1) * 1.217,
                2.753,
                0.515,
                1.117,
                1.912,
                (l + id * 5 + (side ? 1 : 0) + (j > 0 ? 12 : 0)) % 24,
              );
          }
        },
        a,
      );
      for (const j of [-1, 1]) {
        const t = (span - 2.605) * j;
        g.solid(x + (side ? n * 0.828 : t), z + (side ? t : n * 0.828), 0.713, 0.711, 0.614);
      }
      g.lamp(x * 1.099, z * 1.099, 12.369, style.lamp, 0.776);
    }
  }
}
function walks(s: Scenery) {
  const paths = (x: number, z: number, u: number, v: number, w: number, ink: number, h: number) => {
    walkway(
      s,
      [
        [x, z],
        [(x + u) / 2, (z + v) / 2],
        [u, v],
      ],
      w,
      Fx.cobble,
      ink,
      h,
    );
  };
  for (const [i, center] of [-210, -96].entries()) {
    const start = i ? -146.402 : -276.131,
      end = i ? -49.771 : -158.814;
    const side = i ? 29.315 : 29.07;
    for (const [z, lo, hi, a, b] of [
      [1184, 1132.781, 1238.243, 1140.823, 1234.13],
      [1301, 1250.616, 1349.972, 1265.694, 1341.723],
    ]) {
      paths(center, lo, center, hi, 6.712, 0x997968, 0.052);
      paths(start, z, end, z, 5.241, 0xbc945f, 0.038);
      for (const v of [a, b]) paths(start, v, end, v, 3.661, 0x957d72, 0.031);
      for (const x of [center - side, i ? center + side : center + 47.995]) {
        paths(x, lo + 0.612, x, hi - 0.687, 4.163, 0xc3966a, 0.043);
      }
    }
  }
}
export function portSheds(s: Scenery) {
  walks(s);
  s.flush(492);
  for (const [i, site] of portHalls.entries()) {
    const g = new Grounds(s, site.x, site.z);
    const style = designs[i];
    g.draw((k) => {
      k.flat(0, 0.014, 0, w * 2, d * 2, 0x8c8988, Fx.concrete);
      for (const n of [-1, 1]) {
        k.flat(4.376 * n, 0.026, 0, 0.181, 2 * d + 9.251, straw);
        k.flat(0, 0.027, 3.883 * n, 2 * w + 7.273, 0.179, style.band);
        k.flat(20.691 * n, 0.019, 0, 0.554, 2 * d, iron, Fx.drain);
      }
    });
    roof(g, style);
    bays(g, style, i);
    s.city.footprints.push({ x: g.x, z: g.z, w: w * 2, d: d * 2 });
    g.finish(641);
  }
}
