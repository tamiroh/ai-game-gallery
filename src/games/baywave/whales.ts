import { Fx, type Kit, type V, tone } from "./kit";
import { type Grounds } from "./grounds";
import { TAU, dice } from "./map";

const aqua = 0x187b92,
  navy = 0x194775,
  cobalt = 0x21345b,
  ivory = 0xfff3da;
const gold = 0xffb537,
  sky = 0x63dbdf;

function breaching(k: Kit, size: number, shade: number) {
  const tScale = (q: V): V => [q[0] * size, q[1] * size, q[2] * size];
  const body = (u: number, v: number): V => {
    const a = TAU * v;
    const y = 4.186 + u * (26.469 - 10.143 * u) + 6.386 * u * u * u;
    const z = -19.367 + u * 37.023;
    const slope = (26.469 - 20.286 * u + 19.158 * u * u) / 37.023;
    const q = Math.atan(slope);
    const width = Math.sqrt(Math.max(0, 1 - (2 * u - 1) ** 2)) * (1.03 + 8.068 * u ** 2.037) + 1.118 * (1 - u);
    const r = width * (1 + 0.046 * Math.cos(3 * a));
    const h = r * (0.869 - 0.118 * u) * Math.sin(a);
    return tScale([-r * 1.156 * Math.cos(a), y + h * Math.cos(q), z - h * Math.sin(q)]);
  };
  const paint = (u: number, v: number) => {
    const t = Math.sin(TAU * v);
    const ridge = 0.386 + 0.16 * Math.sin(u * 5);
    const freckle = Math.sin(u * 41 + Math.sin(v * 6.281) * 25);
    if (t < -ridge) return ivory;
    if (t < -ridge + 0.071) return gold;
    if (t < 0.211) return tone(shade, 1.077 + 0.128 * freckle);
    return tone(navy, 1.076 + 0.187 * Math.cos(u * 19 - v * 25));
  };
  k.sheet(41, 56, body, paint, Fx.porcelain, 1);
  for (const d of [-1, 1]) {
    const side = d === -1 ? 0 : 0.5;
    const surface = (u: number, v: number) => body(u, side - v * d);
    for (let i = 0; i < 8; i++) {
      const path = (u: number): V => surface(0.611 + 0.311 * u, -0.211 + 0.016 * i);
      for (let j = 0; j < 13; j++)
        k.rod(path(j / 13), path((j + 1) / 13), 0.044 * size, 0x6794a1, Fx.chrome, 5, 0.047 * size, false);
    }
    const eye = surface(0.834, 0.029);
    k.oval(...eye, size * 0.727, size * 1.094, size * 1.371, gold, Fx.chrome, 17, 10, -0.46);
    k.oval(
      eye[0] + d * 0.224 * size,
      eye[1],
      eye[2],
      size * 0.661,
      size * 0.881,
      size * 0.946,
      cobalt,
      Fx.chrome,
      15,
      9,
    );
    k.oval(
      eye[0] + d * 0.488 * size,
      eye[1] + 0.131 * size,
      eye[2] + 0.137 * size,
      size * 0.144,
      size * 0.226,
      size * 0.226,
      ivory,
      Fx.lamp,
      11,
    );
    const mouth = (u: number): V => surface(0.861 + 0.137 * u, -0.047 - 0.018 * Math.sin(u * Math.PI) + 0.041 * u);
    for (let j = 0; j < 18; j++)
      k.rod(mouth(j / 18), mouth((j + 1) / 18), 0.099 * size, cobalt, Fx.paint, 6, 0.099 * size, false);
    const [x, y, z] = surface(0.645, -0.019);
    k.sheet(
      24,
      16,
      (u, v) => {
        const a = TAU * v;
        const m = Math.sin(u * Math.PI) ** 0.54;
        return [
          x + d * size * (u * (10.334 - 3.583 * u) - 0.536 + m * 0.717 * Math.cos(a)),
          y + size * (-3.87 * u - 4.337 * u * u + m * Math.sin(a) * 1.597),
          z + size * (-7.31 * u - 2.126 * m * Math.sin(a)),
        ];
      },
      (u, v) => (u > 0.917 ? gold : Math.sin(TAU * v) * d < 0 ? shade : ivory),
      Fx.porcelain,
    );
    k.sheet(
      15,
      20,
      (u, v) => {
        const a = v * TAU;
        const w = 3.496 * Math.sin(u * Math.PI) ** 0.713;
        return tScale([
          d * (u * 9.93 - 0.043),
          4.1 + u * 5.782 + 0.627 * Math.cos(a) * Math.sin(Math.PI * u),
          -19.374 - u * 5.624 + w * Math.sin(a),
        ]);
      },
      (u, v) => (u > 0.833 ? gold : Math.cos(v * TAU) < 0 ? navy : shade),
      Fx.porcelain,
    );
  }
  k.oval(0, size * 4.297, -19.231 * size, 2.813 * size, 2.172 * size, 3.637 * size, shade, Fx.chrome, 12, 8, -0.681);
  k.sheet(
    15,
    12,
    (u, v) => {
      const a = v * TAU;
      const w = 3.35 * (1 - u) ** 2;
      return tScale([0.653 * Math.cos(a) * (1 - u), 11.287 + u * 5.417, -9.46 - 3.146 * u * u + w * Math.sin(a)]);
    },
    (u) => (u > 0.93 ? gold : navy),
    Fx.porcelain,
  );
}
function foam(k: Kit) {
  const r = dice(351);
  for (let i = 0; i < 13; i++) {
    const a = (i * TAU) / 13;
    const rise = 5.4 + 8.71 * r();
    const curve = 4.2 + r() * 1.71;
    const color = i % 3 === 0 ? ivory : i % 3 === 1 ? sky : aqua;
    const p = (u: number, v: number): V => {
      const b = v * TAU;
      const w = 1.831 * (1 - u) ** 0.717;
      const f = a + u * 0.737,
        d = curve * (1 - u) + 3.082 * u * u;
      return [
        (d + w * Math.cos(b)) * Math.cos(f),
        0.551 + rise * u,
        -7.763 + 6.47 * u + (d + w * Math.cos(b)) * Math.sin(f) + w * 0.841 * Math.sin(b),
      ];
    };
    k.sheet(12, 9, p, () => color, Fx.porcelain);
    const [x, y, z] = p(1, 0);
    k.oval(x, y, z, 0.463, 0.77, 0.471, color, Fx.chrome);
  }
}
export function whales(g: Grounds) {
  const x = 1509.167,
    z = -70;
  const rx = 14.723,
    rz = 28.761;
  g.draw((k) =>
    k.local(x, 0, z, 0, () => {
      k.flat(0, 0.004, 0, 35.161, 88.372, 0xe0c7a9, Fx.stone);
      const p = (a: number, r: number, h: number): V => [rx * r * Math.sin(a), h, rz * r * Math.cos(a)];
      for (let i = 0; i < 72; i++) {
        const a = (i * TAU) / 72,
          b = ((i + 1) * TAU) / 72;
        k.tri([0, 0.036, 0], p(a, 1, 0.036), p(b, 1, 0.036), aqua, Fx.pond);
        k.quad(p(a, 1, 0), p(a, 1, 0.684), p(b, 1, 0.684), p(b, 1, 0), navy, Fx.tile);
        k.quad(p(a, 1, 0.684), p(a, 1.038, 0.684), p(b, 1.038, 0.684), p(b, 1, 0.684), ivory, Fx.marble);
        k.quad(p(a, 1.038, 0), p(b, 1.038, 0), p(b, 1.038, 0.684), p(a, 1.038, 0.684), cobalt, Fx.tile);
        k.rod(p(a, 1.037, 0.54), p(b, 1.037, 0.54), 0.067, sky, Fx.lamp, 5, 0.067, false);
        if (i % 3 !== 0) continue;
        const h = 3.052 + Math.cos(a * 4) * 1.841;
        const jet = (u: number): V => p(a, 0.959 - 0.406 * u, 0.06 + 0.391 * (1 - u) + u * (1 - u) * 4 * h);
        for (let j = 0; j < 10; j++) k.rod(jet(j / 10), jet((j + 1) / 10), 0.084, sky, Fx.cascade, 6, 0.076, false);
        k.oval(...jet(1), 0.671, 0.266, 0.821, ivory, Fx.cascade, 8, 4);
        k.post(...p(a, 0.955, 0.452), 0.214, 0.182, sky, Fx.lamp);
      }
      k.post(0, 0, -8.15, 3.851, 11.349, aqua, Fx.porcelain, 14, 2.291);
      foam(k);
      k.local(0, 0, -1.237, 0, () => breaching(k, 0.811, aqua));
      k.local(-6.384, 1.352, 5.887, -0.281, () => breaching(k, 0.364, 0x1389b3));
    }),
  );
  for (let i = -8; i <= 8; i++) {
    const w = rx * 2.061 * Math.sqrt(1 - (i / 9) ** 2);
    g.solid(x, z + (i * rz) / 8.493, w, 3.453, 1.477);
  }
  g.solid(x, z, 15.91, 25.82, 21.32, 2.841);
  for (const d of [-1, 1])
    for (const m of [-1, 1]) {
      g.lamp(x + d * 10, z + m * 17, 17.793, 0x31deef, 0.939);
      g.post(x + d * 14.61, z + m * 29.322, navy, 0xffda89);
    }
  g.s.flush(1058);
}
