import { atelier } from "./rose";
import { boutique } from "./boutique";
import { jewelCase, solitaire, diadem } from "./iris";
import { type Grounds } from "./grounds";
import { Fx, Kit, type V } from "./kit";
import { glazing } from "./glasshouse";
import { raisedLetters } from "./raised-letters";

const { cos, sin, PI } = Math;
const half = 14.327,
  back = 24.79,
  front = 3.58,
  door = 3.31,
  lane = door - back;
const brass = 0xd49b4d,
  ivory = 0xffedc4,
  light = 0xffcf85;
const iris = {
  name: "IRIS JEWELS",
  mark: "IRIS",
  noir: 0x102043,
  ink: 0x13505a,
  card: 0x258180,
  glow: 0x6ef8e2,
  stone: 0x799b97,
};
const rose = {
  name: "ROSE ATELIER",
  mark: "ROSE",
  noir: 0x471f38,
  ink: 0x892e4d,
  card: 0xce646f,
  glow: 0xffbdbd,
  stone: 0xc09e88,
};
type Palette = typeof iris;

function star(k: Kit, size: number, q: Palette) {
  const point = (i: number): V => {
    const a = (PI * i) / 8,
      r = size * (i % 2 ? 0.276 : i % 4 === 0 ? 1 : 0.616);
    return [cos(a) * r, sin(a) * r, 0.008];
  };
  for (let j = 0; j < 16; j++) {
    k.tri([0, 0, size * 0.191], point(j), point(j + 1), j % 2 ? q.glow : ivory, j % 2 ? Fx.lamp : Fx.chrome);
  }
}

function marquee(k: Kit, q: Palette, side: boolean) {
  const r = side ? door : front,
    w = side ? 7.14 : 13.44,
    depth = side ? 1.983 : 4.896;
  k.box(0, 3.842, 0, 2 * r, 1.141, 0.612, q.noir, Fx.marble);
  k.box(0, 3.264, 0, 2 * r, 0.083, 0.692, brass, Fx.chrome);
  k.box(0, 3.81, depth / 2, w, 0.904, depth, q.ink, Fx.panel);
  k.box(0, 3.351, depth / 2, w + 0.148, 0.123, depth + 0.172, brass, Fx.chrome);
  k.box(0, 4.237, depth / 2, w + 0.216, 0.153, depth + 0.235, brass, Fx.chrome);
  k.box(0, 4.339, depth / 2, w + 0.297, 0.079, depth + 0.301, light, Fx.lamp);
  k.box(0, 3.285, depth / 2, w - 0.452, 0.069, depth - 0.419, q.noir, Fx.panel);
  k.box(0, 3.241, depth / 2, w - 0.935, 0.036, depth - 0.862, ivory, Fx.lamp);
  for (let i = -3; i <= 3; i++)
    k.box((i * (w - 1.454)) / 7, 3.202, depth / 2, 0.083, 0.055, depth - 0.628, brass, Fx.bronze);
  for (const d of [-1, 1]) {
    k.box(r * d, 2.214, 0, 0.692, 4.438, 0.635, q.noir, Fx.marble);
    k.box(r * d, 0.357, 0.021, 0.737, 0.72, 0.694, brass, Fx.chrome);
    k.box((r - 0.321) * d, 1.939, 0, 0.144, 2.701, 0.498, q.glow, Fx.lamp);
    k.box(r * d, 2.141, 0.341, 0.392, 2.748, 0.109, q.ink, Fx.bronze);
    k.box(r * d, 2.042, 0.408, 0.088, 2.459, 0.074, light, Fx.lamp);
    k.box((w / 2 - 0.174) * d, 3.811, depth - 0.002, 0.177, 0.762, 0.09, brass, Fx.chrome);
    k.local(d * (w / 2 - 0.763), 3.802, depth + 0.023, 0, () => star(k, 0.327, q));
    if (!side) {
      k.rod([d * 5.633, 4.31, 4.412], [d * 5.633, 6.769, 0.186], 0.056, brass, Fx.chrome);
      k.box(d * 5.633, 6.782, 0.313, 0.294, 0.269, 0.553, q.noir);
      k.local((d * w) / 2, 3.81, depth / 2, (d * PI) / 2, () =>
        raisedLetters(k, q.mark, 0, 0, 0.031, 0.454, light, 1.611, Fx.lamp),
      );
    }
  }
  raisedLetters(k, side ? q.mark : q.name, 0, 3.811, depth + 0.045, 0.555, ivory, 1.197, Fx.lamp);
  k.local(0, 3.809, -0.358, PI, () =>
    raisedLetters(k, side ? "ARCADE" : "PLAZA", 0, 0, 0, 0.384, light, 1.521, Fx.lamp),
  );
  k.flat(0, 0.058, -0.582, 2 * r - 0.51, 2.194, q.ink, Fx.rubber);
  for (let i = 0; i < 5; i++) k.flat(0, 0.067, 0.341 - i * 0.114, 2 * r - 0.728, 0.033, brass, Fx.chrome);
}
function windows(g: Grounds, q: Palette) {
  const glass = new Kit();
  const run = (x: number, z: number, w: number, angle: number, n: number) => {
    const side = !!angle;
    g.solid(x, z, side ? 0.574 : w, side ? w : 0.574, 4.44);
    glass.local(x, 0, z, angle, () => glass.front(0, 1.906, 0.004, w, 3.033, 0xffffff, Fx.glass, n, 1));
    g.draw((k) =>
      k.local(x, 0, z, angle, () => {
        k.box(0, 0.192, 0, w, 0.398, 0.451, q.noir, Fx.marble);
        k.box(0, 0.422, 0, w, 0.077, 0.51, brass, Fx.chrome);
        k.box(0, 3.867, 0, w, 1.031, 0.559, q.noir, Fx.panel);
        k.box(0, 3.326, 0, w, 0.132, 0.62, brass, Fx.bronze);
        k.box(0, 3.252, 0, w, 0.037, 0.572, ivory, Fx.lamp);
        for (let i = 0; i <= n; i++) {
          const u = (i / n - 0.5) * w;
          k.box(u, 1.884, 0, 0.099, 2.97, 0.27, brass, Fx.chrome);
          if (i % 2 === 0) {
            k.box(u, 2.191, 0, 0.317, 4.404, 0.537, q.ink, Fx.marble);
            k.box(u, 2.211, 0.291, 0.077, 3.627, 0.047, brass, Fx.chrome);
          }
          if (i === n) continue;
          k.local(u + w / (n * 2), 3.832, 0.291, 0, () => {
            star(k, 0.311, q);
            for (const d of [-1, 1]) k.box((d * w * 0.29) / n, 0, 0, (w * 0.271) / n, 0.038, 0.04, brass, Fx.chrome);
          });
        }
      }),
    );
  };
  for (const d of [-1, 1]) {
    run((d * (half + front)) / 2, 0, half - front, 0, 4);
    run(d * half, (lane + door) / 2, -lane - door, (d * PI) / 2, 6);
    g.draw((k) => k.local(half * d, 0, lane, (d * PI) / 2, () => marquee(k, q, true)));
    g.solid(front * d, 0, 0.706, 0.656, 4.61);
    g.solid(half * d, lane - door, 0.667, 0.695, 4.529);
    g.solid(half * d, lane + door, 0.667, 0.695, 4.529);
    g.lamp(d * half, lane, 10.832, q.glow, 0.671);
  }
  g.draw((k) => marquee(k, q, false));
  g.lamp(0, 2.681, 12.352, light, 0.886);
  glazing(g, glass);
}

function floor(k: Kit, q: Palette) {
  k.flat(0, 0.031, -13.267, 2 * half, 26.534, q.stone, Fx.marble);
  k.box(0, 4.451, -13.267, 2 * half, 0.379, 26.534, q.noir, Fx.panel);
  for (const d of [-1, 1]) {
    k.flat(d * 8.49, 0.041, -9.002, 11.014, 17.892, q.ink, Fx.marble);
    k.flat(d * 8.49, 0.045, -9.002, 10.314, 17.191, q.stone, Fx.marble);
    for (const [w, c, y] of [
      [0.394, q.noir, 0.042],
      [0.109, brass, 0.046],
    ]) {
      k.flat(d * 2.571, y, -9.316, w, 18.494, c, Fx.marble);
      k.flat(0, y + 0.007, lane + d * 2.681, 2 * half, w, c, Fx.marble);
    }
  }
  for (let j = -3; j <= 3; j++)
    k.local(3.402 * j, 0, lane, PI / 4, () => {
      k.flat(0, 0.056, 0, 0.579, 0.579, brass, Fx.marble);
      k.flat(0, 0.061, 0, 0.405, 0.405, q.noir, Fx.marble);
    });
  for (const [r, y, c] of [
    [2.917, 0.045, q.noir],
    [2.783, 0.049, brass],
    [2.713, 0.055, q.ink],
    [2.451, 0.061, q.noir],
  ]) {
    k.post(0, y - 0.061, -9.003, r, 0.061, c, Fx.marble, 64);
  }
  k.local(0, 0.064, -9.003, 0, () => {
    for (let j = 0; j < 8; j++)
      k.local(0, 0, 0, (j * PI) / 4, () => {
        const r = j % 2 ? 1.527 : 2.294;
        k.tri([0, 0, r], [0, 0, 0], [-0.299, 0, 0.722], brass, Fx.chrome);
        k.tri([0, 0, r], [0.299, 0, 0.722], [0, 0, 0], ivory, Fx.marble);
        k.flat(0, 0.016, 2.606, 0.137, 0.137, q.glow, Fx.lamp);
      });
  });
  for (let i = -2; i <= 2; i++) {
    for (let j = 0; j < 5; j++) {
      const x = i * 5.517,
        z = -2.478 - j * 4.949;
      k.box(x, 4.248, z, 5.143, 0.206, 4.521, q.ink, Fx.panel);
      k.box(x, 4.114, z, 4.822, 0.062, 4.3, brass, Fx.bronze);
      k.box(x, 4.056, z, 4.627, 0.074, 4.11, q.noir, Fx.marble);
      for (const d of [-1, 1]) k.box(x + d * 1.813, 4.003, z, 0.122, 0.047, 3.419, ivory, Fx.lamp);
    }
  }
}

function chandelier(k: Kit, q: Palette) {
  for (let i = 0; i < 3; i++) {
    const r = 1.26 - i * 0.416,
      y = 3.839 - i * 0.379,
      n = 24 - i * 8;
    k.post(0, y, 0, r, 0.062, brass, Fx.chrome, n * 2);
    k.post(0, y - 0.063, 0, r - 0.054, 0.061, ivory, Fx.lamp, n * 2);
    for (let j = 0; j < n; j++) {
      const a = (j * PI * 2) / n;
      const x = (r - 0.031) * cos(a),
        z = (r - 0.031) * sin(a),
        h = (j % 2 ? 0.417 : 0.351) - i * 0.037;
      k.post(x, y - h + 0.076, z, 0.008, h - 0.073, brass, Fx.chrome, 5);
      k.oval(x, y - h * 0.66, z, 0.133, 0.643 * h, 0.139, j % 2 ? q.glow : light, Fx.artGlass, 6, 4);
      k.oval(x, y - h, z, 0.061, 0.063, 0.061, ivory, Fx.neon, 6, 4);
    }
  }
  k.post(0, 2.879, 0, 0.084, 1.237, brass, Fx.chrome, 12);
  k.oval(0, 2.822, 0, 0.357, 0.462, 0.353, ivory, Fx.lamp);
}

export function showroom(g: Grounds, east: boolean) {
  const q = east ? iris : rose;
  windows(g, q);
  g.draw((k) => floor(k, q));
  g.detail(0, 0, 105, (k) => {
    k.local(0, 0, -9.003, 0, () => chandelier(k, q));
    k.local(0, 0, lane, 0, () => chandelier(k, q));
  });
  g.lamp(0, lane, 9.387, ivory, 0.546);
  g.lamp(0, -9.003, 9.479, q.glow, 0.376);
  g.s.city.promenade(g.x - 22.331, g.z + lane, g.x + 22.331, g.z + lane, 4.122, 1.26);
  g.s.city.promenade(g.x, g.z + lane, g.x, g.z + 17.938, 4.1, 1.26);
  if (!east) return boutique(g, { ...q, ...atelier });
  const plates = new Kit();
  for (const d of [-1, 1])
    for (let i = 0; i < 3; i++)
      for (const y of [0.895, 1.936]) {
        plates.flat(13.052 * d, y, -5.109 - i * 5.281, 1.279, 4.924, 0xffffff, Fx.glass);
      }
  glazing(g, plates);
  return boutique(g, {
    ...q,
    tall: false,
    feature: (k, d) => (d < 0 ? diadem(k) : solitaire(k)),
    stand(k, index) {
      for (let i = -1; i <= 1; i++) {
        const h = i === 0 ? 1.056 : 0.677;
        k.post(i * 1.163, 0.581, 0.097, 0.512, h, q.noir, Fx.marble, 16, 0.48);
        k.post(i * 1.163, h + 0.587, 0.097, 0.503, 0.063, brass, Fx.chrome, 16);
        k.local(i * 1.163, h + 0.654, 0.097, 0.217 * i, () => jewelCase(k, index * 3 + 1 + i));
      }
    },
    shelves(k, index) {
      for (const y of [0.832, 1.873]) {
        if (index < 4) k.box(0, y, 0, 4.624, 0.137, 1.209, q.noir, Fx.marble);
        for (const d of [-1, 1]) {
          k.box(0, y + 0.017, 0.621 * d, 4.887, 0.051, 0.102, light, Fx.lamp);
          k.box(0, y + 0.054, 0.627 * d, 4.887, 0.026, 0.116, brass, Fx.chrome);
          if (index >= 4) k.box(1.937 * d, y + 0.026, 0, 0.074, 0.061, 1.227, brass, Fx.chrome);
        }
        for (let i = 0; i < 3; i++)
          k.local((i - 1) * 1.267, y + 0.068, 0.026, index >= 4 && y < 1 === (i !== 1) ? PI : 0, () =>
            jewelCase(k, i + 3 * index + (y < 1 ? 0 : 3)),
          );
      }
    },
  });
}
