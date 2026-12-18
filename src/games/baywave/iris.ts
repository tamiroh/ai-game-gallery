import { Fx, type Kit, tone, type V } from "./kit";

const { PI, cos, sin } = Math;
const gold = 0xf6b74c,
  ivory = 0xffefc7,
  blue = 0x102543,
  pearls = 0xffecd8;
const gems = [0x0edeb7, 0x405bff, 0xff2358, 0x78eaff, 0xa957fe, 0xff9031];

export function brilliant(k: Kit, r: number, c: number, n = 8) {
  const point = (j: number, radius: number, h: number): V => {
    const a = (2 * PI * j) / n;
    return [r * radius * sin(a), r * h, r * radius * cos(a)];
  };
  const tip: V = [0, -0.842 * r, 0];
  for (let j = 0; j < n; j++) {
    const color = tone(c, j % 2 === 0 ? 0.874 : 1.037);
    const a = point(j, 1, 0),
      b = point(j + 0.5, 1, 0),
      d = point(j + 1, 1, 0);
    const p = point(j, 0.974, 0.057),
      q = point(j + 0.5, 0.974, 0.057),
      s = point(j + 1, 0.974, 0.057);
    const peak = point(j + 0.5, 0.799, 0.287);
    const m = point(j, 0.543, 0.412),
      t = point(j + 1, 0.543, 0.412);
    k.tri(tip, a, b, color, Fx.facet);
    k.tri(tip, b, d, c, Fx.facet);
    k.quad(a, b, q, p, color, Fx.facet);
    k.quad(b, d, s, q, color, Fx.facet);
    k.tri(p, q, peak, color, Fx.facet);
    k.tri(q, s, peak, c, Fx.facet);
    k.tri(p, peak, m, c, Fx.facet);
    k.tri(peak, s, t, color, Fx.facet);
    k.tri(m, peak, t, c, Fx.facet);
    k.tri(m, t, [0, 0.412 * r, 0], color, Fx.facet);
  }
}
function pendant(k: Kit, x: number, y: number, z: number, r: number, c: number) {
  k.local(x, y, z, 0, () => {
    k.ring(0, 0, -r * 0.086, r, 0.12 * r, gold, Fx.chrome, 12);
    k.pitch(0, PI / 2, () => brilliant(k, r * 0.973, c));
  });
}

function bust(k: Kit, h: number, c: number, light: boolean) {
  const material = light ? ivory : blue;
  const segments = 24;
  const shape = (u: number, v: number): V => {
    const a = u * 2 * PI,
      b = sin(a),
      f = cos(a);
    const width = 0.232 + 0.376 * (1 - v) ** 1.456;
    return [h * b * width, h * (v * 0.927 + 0.151 * b * b * (1 - v)), h * (f * width * 0.723 - 0.188 * v)];
  };
  k.sheet(segments, 8, shape, () => material, Fx.paint, 1);
  k.oval(0, h * 0.926, -0.188 * h, 0.463 * h, 0.062 * h, 0.337 * h, material, Fx.paint, 14, 4);
  k.post(0, 0, 0, h * 0.589, 0.068, blue, Fx.paint, 16);
  let last: V | undefined;
  for (let j = 0; j <= 26; j++) {
    const t = j / 26 - 0.5;
    const [x, y, z] = shape(0.34 * t, 0.424 + 0.442 * (2 * t) ** 2);
    const pos: V = [x, y, z + 0.027 * h];
    if (last) k.rod(last, pos, 0.012 * h, gold, Fx.chrome, 5);
    if (j % 2 === 0) k.oval(...pos, h * 0.047, h * 0.047, h * 0.047, pearls, Fx.porcelain, 7, 4);
    last = pos;
  }
  const [x, y, z] = shape(0, 0.424);
  k.rod([x, y, z], [x, y - h * 0.086, z + 0.068 * h], 0.022 * h, gold, Fx.chrome, 5);
  pendant(k, x, y - h * 0.121, z + 0.137 * h, h * 0.119, c);
}

function bridal(k: Kit, c: number) {
  k.post(0, 0, 0, 0.409, 0.263, blue, Fx.paint, 18, 0.347);
  k.post(0, 0.043, 0, 0.407, 0.037, gold, Fx.bronze, 18);
  k.post(0, 0.268, 0, 0.353, 0.025, ivory, Fx.paint, 18);
  for (let j = 0; j < 12; j++)
    k.local(0, 0.299, 0, (j * PI) / 6, () => {
      const s = j % 3 === 0 ? 1.23 : 0.788;
      k.rod([0, 0, 0.353], [0, 0.421 * s, 0.431], 0.024, gold, Fx.chrome, 6, 0.009);
      for (const d of [-1, 1]) {
        k.rod([d * 0.09, 0, 0.342], [0, 0.322 * s, 0.421], 0.014, gold, Fx.chrome, 5);
        k.oval(d * 0.074, 0.101, 0.385, 0.055, 0.055, 0.055, ivory, Fx.porcelain, 7, 4);
      }
      pendant(k, 0, 0.241 * s, 0.419, 0.073 * s, c);
      k.oval(0, 0.427 * s, 0.434, 0.049, 0.061, 0.049, ivory, Fx.lamp, 7, 4);
    });
}
export function jewelCase(k: Kit, id: number) {
  const c = gems[id % 6];
  if (id % 4 === 0) bridal(k, c);
  else if (id % 4 === 1) {
    k.post(0, 0, 0, 0.364, 0.349, blue, Fx.marble, 16, 0.286);
    k.post(0, 0.322, 0, 0.293, 0.033, gold, Fx.chrome, 16);
    k.post(0, 0.337, 0, 0.216, 0.096, gold, Fx.chrome, 14, 0.286);
    k.local(0, 0.564, 0, 0, () => brilliant(k, 0.349, c));
  } else bust(k, id % 2 ? 0.827 : 0.652, c, id % 3 !== 1);
}

export function solitaire(k: Kit) {
  k.ring(0, 1.016, 0, 0.913, 0.112, gold, Fx.chrome, 54);
  k.ring(0, 1.016, 0, 0.863, 0.097, ivory, Fx.chrome, 54);
  for (const d of [-1, 1]) {
    for (let i = 0; i < 14; i++) {
      const a = 0.27 + 0.084 * i;
      k.local(d * 0.919 * sin(a), 1.016 + 0.919 * cos(a), 0, d * 0.069, () => {
        for (const e of [-1, 1])
          k.oval(0, 0, 0.103 * e, 0.066, 0.066, 0.066, i % 3 === 1 ? gems[1] : ivory, Fx.facet, 8, 4);
      });
    }
  }
  for (let i = 0; i < 6; i++)
    k.local(0, 0, 0, (i * PI) / 3, () => {
      k.rod([0, 1.953, 0.176], [0, 2.392, 0.626], 0.057, gold, Fx.chrome, 10, 0.039);
      k.rod([0, 2.392, 0.626], [0, 2.533, 0.578], 0.039, gold, Fx.chrome, 10, 0.026);
    });
  k.post(0, 1.897, 0, 0.193, 0.242, gold, Fx.chrome, 12, 0.345);
  k.local(0, 2.407, 0, 0, () => brilliant(k, 0.631, 0x19eacb));
}

export function diadem(k: Kit) {
  const jade = 0x10de93,
    scarlet = 0xd41746;
  k.post(0, 0, 0, 0.861, 0.46, blue, Fx.marble, 36, 0.793);
  k.post(0, 0.314, 0, 0.838, 0.067, gold, Fx.chrome, 36);
  k.oval(0, 1.128, 0, 1.889, 1.451, 1.889, scarlet, Fx.paint, 32, 15, 0, 0, 0, 0.878);
  k.post(0, 0.428, 0, 0.912, 0.336, gold, Fx.chrome, 32, 1.015);
  k.post(0, 0.497, 0, 0.986, 0.171, blue, Fx.marble, 32, 1.014);
  k.post(0, 0.721, 0, 1.057, 0.057, ivory, Fx.chrome, 32);
  for (let j = 0; j < 16; j++)
    k.local(0, 0, 0, (j * PI) / 8, () => {
      const tall = j % 2 === 0,
        c = j % 4 === 0 ? jade : gems[(j + 1) % 5];
      const y = tall ? 1.438 : 1.213;
      pendant(k, 0, 0.583, 1.017, 0.104, tall ? scarlet : ivory);
      for (const d of [-1, 1]) {
        k.rod([0.201 * d, 0.756, 0.977], [0, y + 0.087, 1.082], 0.051, gold, Fx.chrome, 6, 0.021);
        k.oval(d * 0.126, 0.803, 1.001, 0.107, 0.106, 0.109, ivory, Fx.porcelain, 8, 4);
      }
      k.rod([0, 0.756, 0.986], [0, y + 0.154, 1.074], 0.047, gold, Fx.chrome, 7);
      pendant(k, 0, y - 0.308, 1.073, 0.147, c);
      k.oval(0, y + 0.074, 1.082, 0.129, 0.151, 0.128, ivory, Fx.porcelain, 9, 5);
      if (j % 4) return;
      const arch = (a: number): V => [0, 1.216 + 0.785 * sin(a), 1.055 * cos(a)];
      for (let i = 0; i < 16; i++) {
        const a = (i * PI) / 32;
        k.rod(arch(a), arch(a + PI / 32), 0.055, gold, Fx.chrome, 8, 0.054, false);
        k.oval(0, 1.211 + 0.84 * sin(a), 1.112 * cos(a), 0.071, 0.069, 0.069, ivory, Fx.porcelain, 7, 4);
      }
      k.local(0, 2.249, 0, 0, () => k.ring(0, 0, 0, 0.19, 0.029, gold, Fx.chrome, 16));
    });
  k.post(0, 1.933, 0, 0.159, 0.156, gold, Fx.chrome, 16, 0.174);
  k.oval(0, 2.249, 0, 0.358, 0.368, 0.364, jade, Fx.facet, 14, 9);
  k.post(0, 2.459, 0, 0.092, 0.208, gold, Fx.chrome, 8, 0.029);
  k.oval(0, 2.662, 0, 0.101, 0.115, 0.103, ivory, Fx.lamp, 10, 5);
}
