import { type V, type Kit, Fx, tone } from "./kit";
import { clamp, mix, smooth, TAU } from "./map";
import { species } from "./fishing";

const ivory = 0xfff3c9,
  amber = 0xffbd43,
  navy = 0x16233c;
function dye(a: number, b: number, t: number) {
  const ch = (shift: number) => Math.round(mix((a >> shift) & 255, (b >> shift) & 255, clamp(t))) << shift;
  return ch(16) + ch(8) + ch(0);
}

function fins(
  k: Kit,
  id: number,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
  angle: number,
  sweep: number,
  points: number,
  attach?: (x: number) => number,
) {
  const c = species[id].fin;
  const inner = dye(c, 0xf6b047, 0.471);
  const edge = dye(c, 0x3c1732, 0.266);
  const stripe = id === 2 || id === 8 || id === 5;
  const patch = (u: number, v: number): V => {
    const rad = 0.854 + 0.146 * Math.sin(Math.PI * u);
    const ray = 1 - (points && u > 0 && u < 1 ? 0.084 * (0.5 - 0.5 * Math.cos(u * TAU * points)) : 0);
    const arc = v * ray * rad;
    const rise = arc * (1 - 0.383 * u * u);
    const spread = (attach ? mix(0.792, 1, v) : arc) * (u - 0.5) * w;
    const origin = attach?.(x + spread) ?? y;
    return [
      x + spread - sweep * rise,
      origin + rise * h + angle * spread,
      z + d * arc + 0.08 * d * Math.sin(Math.PI * arc),
    ];
  };
  k.sheet(
    2 * (points || 11),
    14,
    patch,
    (u, v) => {
      if (stripe && v > 0.764 && v < 0.898) return inner;
      const pin = 0.968 + 0.115 * Math.cos(u * TAU * (points || 11));
      return tone(dye(dye(inner, c, 1.872 * v), edge, smooth(0.673, 1, v)), pin);
    },
    Fx.fins,
  );
}
export function catchModel(k: Kit, id: number) {
  const q = species[id],
    c = q.color;
  const jack = id === 2,
    bass = id === 4,
    puffer = id === 3,
    sun = id === 7,
    red = id === 5;
  const thickness = puffer ? 0.649 : sun ? 0.223 : 0.152 + 0.279 * q.shape;
  const a = sun ? -0.371 : -0.339,
    b = sun ? 0.446 : 0.473;
  const body = (u: number, v: number): V => {
    const phase = TAU * v;
    const y = Math.sin(phase),
      z = Math.cos(phase);
    const x = mix(a, b, u);
    const taper = sun
      ? Math.pow(4 * u * (1 - u), 0.455)
      : puffer
        ? Math.sin(Math.PI * u) ** 0.512
        : Math.sin(Math.PI * u) ** 0.739;
    const muscle = sun ? 0.993 : puffer ? 0.744 + 0.504 * u : 0.619 + 0.711 * u;
    const fin = (!sun ? 0.248 : puffer ? 0.327 : 0.442) * (1 - smooth(0.011, 0.284, u));
    const shape = muscle * taper + fin;
    const spine = q.shape * (0.106 * Math.sin(Math.PI * u) - 0.021) * (!puffer ? 1 : -0.768);
    const y0 = spine + y * 0.5 * q.shape * shape * (y < 0 && puffer ? 1.124 : 1);
    const z0 = z * 0.514 * thickness * shape;
    return [x, y0, z0];
  };
  k.sheet(
    80,
    48,
    body,
    (u, v) => {
      const y = Math.sin(TAU * v);
      const stripe = Math.sin(u * TAU * 6.321 + 0.467 * Math.cos(y * 4));
      let paint = dye(dye(ivory, c, smooth(-0.877, 0.193, y)), q.top, smooth(0.213, 1, y));
      const side = u > 0.048 && u < 0.682;
      if (id === 0 && side && y > 0.322) {
        const z = 0.5 + 0.5 * Math.sin(u * TAU * 18.6 + Math.cos(y * 9) * 1.56);
        paint = dye(paint, 0x10265c, z * 0.75);
      }
      if (jack && stripe > 0.086 && u > 0.11 && u < 0.81)
        paint = dye(paint, navy, smooth(0.123, 0.898, stripe) * smooth(-1, -0.322, y) * 0.944);
      if (bass && side) paint = dye(paint, 0x0b4a42, 1 - smooth(0.026, 0.172, Math.abs(y - 0.127 - 0.047 * stripe)));
      if (red && u < 0.81) paint = dye(paint, q.top, smooth(0.11, 0.763, stripe) * 0.59 * smooth(-0.517, 0.842, y));
      if (id === 6) paint = dye(paint, 0xf5d149, 1 - smooth(0.072, 0.173, Math.abs(y - 0.181 - 0.044 * u)));
      if (id === 8) paint = dye(paint, 0xfffd91, 0.236 + 0.161 * Math.cos(38 * u - 0.884 * y));
      if (u > 0.718) paint = dye(paint, c, 0.27);
      return paint;
    },
    Fx.scales,
    1,
  );
  for (let j = -1; j <= 1; j += 2) {
    k.sheet(
      18,
      12,
      (u, v) => {
        const wing = (0.121 + 0.083 * u * u) * (puffer ? 0.753 : 1);
        const r = sun ? -0.43 : -0.437 - wing * u * 0.618;
        return [a + (r - a) * v, j * (wing * u * (0.25 + 0.75 * v)), 0.011 * Math.sin(3.142 * v)];
      },
      (u, v) => tone(dye(q.fin, q.top, 0.422 * smooth(0.68, 1, v)), 1 + 0.149 * Math.cos(9 * Math.PI * u)),
      Fx.fins,
    );
    k.oval(a + 0.02, 0, 0, 0.099, q.shape * 0.226, 0.099, q.fin, Fx.fins, 14, 8);
    if (sun) {
      fins(k, id, -0.207, 0.234 * j, 0, 0.236, j * 0.445, 0, -0.884 * j, 0.075, 8);
    } else {
      const attach = (x: number) => body(clamp((x - a) / (b - a)), j === 1 ? 0.25 : 0.75)[1] * 0.876;
      const rise = j > 0 ? (red ? 0.137 : 0.054 + q.shape * 0.113) : 0.046 + 0.072 * q.shape;
      const spines = red || bass || id === 0 || id === 6;
      const width = spines ? 0.246 : 0.306;
      fins(k, id, -0.021, 0, 0, width, j * rise, 0.005 * j, 0.129 * j, 0.076, j > 0 ? (red ? 13 : 7) : 0, attach);
      if (spines) fins(k, id, -0.179, 0, 0, 0.14, 0.04 * j, 0, 0.173 * j, 0.046, 6, attach);
    }
    const side = j > 0 ? 0 : 0.5;
    const [x, y, z] = body(0.814, side + 0.0417 * j);
    const eye = Math.min(0.129, 0.063 + q.shape * 0.112);
    const origin = z * 0.949;
    k.oval(x, y, origin, eye * 1.163, eye * 1.16, eye * 0.56, q.top, Fx.chrome, 20, 10);
    k.oval(x, y, origin + j * 0.013, eye, eye, eye * 0.611, ivory, Fx.chrome, 24, 12);
    k.oval(x + 0.004, y, origin + j * eye * 0.305, eye * 0.832, eye * 0.841, eye * 0.386, amber, Fx.paint, 21, 11);
    k.oval(x + 0.008, y, origin + j * eye * 0.412, eye * 0.647, eye * 0.673, eye * 0.311, navy, Fx.paint, 21, 11);
    k.oval(
      x + eye * 0.197,
      y + eye * 0.165,
      origin + j * eye * 0.564,
      eye * 0.181,
      eye * 0.18,
      eye * 0.043,
      0xffffff,
      Fx.lamp,
      12,
    );
    k.oval(
      x - eye * 0.123,
      y - eye * 0.158,
      origin + j * eye * 0.547,
      eye * 0.087,
      eye * 0.084,
      eye * 0.036,
      0xd0fcff,
      Fx.lamp,
      9,
    );
    const jaw = body(0.965, side + 0.002 * j);
    k.oval(
      jaw[0] + 0.009,
      -0.002,
      jaw[2] * 0.671,
      0.071,
      0.017,
      thickness * 0.134,
      q.top,
      Fx.paint,
      12,
      7,
      0,
      0.573 * j,
      -0.139,
    );
    const [gx, gy, gz] = body(0.673, side);
    for (let i = 0; i < 2; i++) {
      k.sheet(
        16,
        2,
        (u, v) => {
          const curve = (u - 0.5) * 0.315;
          const t = 0.71 - 0.058 * Math.cos(curve * 8.422) + v * 0.013 + i * 0.021;
          const [x, y, z] = body(t, side + curve * j);
          return [x, y, z + j * 0.004];
        },
        () => (i ? ivory : q.top),
        Fx.chrome,
      );
    }
    fins(k, id, gx, gy, gz * 0.951, 0.107, -0.092, 0.106 * j, -0.241, 0.224, 8);
    for (let n = 0; n < 7; n++) {
      if (!puffer && !red && !sun && id !== 1 && id !== 8) break;
      for (let m = 0; m < (puffer ? 3 : 2); m++) {
        const [x, y, z] = body(
          0.172 + n * 0.071 + 0.021 * (m % 2),
          side + j * (0.028 + m * 0.047 + 0.011 * Math.sin(n * 1.723)),
        );
        const r = puffer ? 0.036 : 0.014 + Math.sin(n * 12 + m) * 0.009;
        k.oval(x, y, z + j * 0.002, r, r, r * 0.532, puffer ? q.top : ivory, Fx.scales, 9, 6);
      }
    }
  }
  if (puffer || sun) k.oval(b - 0.003, 0.004, 0, 0.053, 0.047, 0.072, amber, Fx.chrome);
  else k.oval(b - 0.012, -0.009, 0, 0.033, 0.019, thickness * 0.102, q.top);
}
