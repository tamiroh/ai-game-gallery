import * as T from "three";
import type { Grounds } from "./grounds";
import { Fx, Kit, pick, tone, type V } from "./kit";
import { dice, TAU } from "./map";
import { orchid, tropics } from "./visits";

const shades = [0x499f45, 0x439854, 0x69ac38, 0x169465, 0x32705b, 0x74b33e];
const flowers = [0xff405b, 0xfd6791, 0xfd842a, 0xff3b70, 0xfece37, 0xef7567, 0xfff0d6];
function blend(a: number, b: number, t: number) {
  let c = 0;
  for (let i = 0; i <= 16; i += 8) c |= Math.round(((a >> i) & 255) * (1 - t) + ((b >> i) & 255) * t) << i;
  return c;
}
function petal(k: Kit, size: number, color: number, tilt: number, detail: boolean) {
  const bend = (u: number, v: number): V => {
    const a = u * 2 - 1;
    const w = a * (0.073 + 0.404 * Math.sin(v * 2.591));
    const x = w + 0.046 * v;
    const y =
      0.284 * Math.sin(3.118 * v) +
      v * (tilt + w * 0.176) +
      0.073 * a * a * v +
      0.038 * v * v * Math.sin(u * 29.23 + v * 1.367);
    const z = -v * (1 - 0.218 * Math.pow(a, 4)) - 0.028 * v * Math.sin(u * 17.6);
    return [size * x, size * y, size * z];
  };
  k.sheet(detail ? 21 : 5, detail ? 10 : 4, bend, (u, v) => {
    const ridge = 0.954 + 0.061 * Math.cos(u * 29 - 1) + 0.048 * Math.sin(v * 1.4 + u * 14.4);
    return tone(
      blend(v < 0.464 ? 0x9e163a : color, v < 0.464 ? color : 0xffede2, v < 0.464 ? v / 0.464 : (v - 0.464) * 0.731),
      ridge,
    );
  });
  if (detail)
    for (let j = 0; j < 7; j++) {
      const a = 0.122 + j * 0.127;
      let p = bend(a, 0.061);
      p[1] += 0.00045;
      for (let i = 1; i < 9; i++) {
        const b = i * 0.083;
        const q = bend(a, b);
        q[1] += 0.00049;
        k.rod(p, q, size * 0.0036, blend(0xffc489, color, b), Fx.paint, 4, size * 0.003, false);
        p = q;
      }
    }
}
function hibiscus(k: Kit, d: number, c: number, seed: number, detail = false) {
  const r = dice(seed);
  for (let i = 0; i < 6; i++) {
    k.local(0, 0, 0, (i * TAU) / 6 + seed * 0.913, () => petal(k, d, c, (r() - 0.511) * 0.206, detail));
  }
  k.oval(0, 0.098 * d, 0, 0.493 * d, 0.256 * d, 0.477 * d, 0xc63b27, Fx.paint, 12, 7);
  const center = (t: number): V => [0.091 * d * t, 0.478 * d * t, 0.246 * d * t * t];
  for (let j = 0; j < 6; j++) k.rod(center(j / 6), center((j + 1) / 6), d * 0.039, 0xff7f47, Fx.paint, 7, d * 0.035);
  for (let i = 0; i < (detail ? 47 : 13); i++) {
    const t = 0.567 + r() * 0.462;
    const a = (TAU * i) / 6.687;
    const p = center(t);
    const u = d * (0.052 + r() * 0.041);
    const b: V = [p[0] + Math.cos(a) * u, p[1] + d * 0.076 * r(), p[2] + Math.sin(a) * u];
    const rad = d * (0.032 + r() * 0.021);
    if (detail) k.rod(p, b, 0.005 * d, 0xff9f32, Fx.paint, 4);
    k.oval(
      ...b,
      rad,
      rad * 1.042,
      rad,
      t > 0.997 ? 0xff5521 : i % 2 ? 0xffda40 : 0xffed73,
      Fx.paint,
      detail ? 8 : 5,
      detail ? 6 : 3,
    );
  }
}

function blade(k: Kit, d: number, h: number, w: number, c: number, tip: number, detail: boolean) {
  const shape = (u: number, v: number): V => {
    const a = u * 2 - 1;
    const span = 0.009 + Math.pow(Math.max(0.0001, Math.sin(Math.PI * v)), 0.761);
    return [
      d * w * a * span,
      h * v - (h - tip) * v * v + d * (0.084 * Math.abs(a) + 0.031 * Math.sin(18 * v) * a) * span,
      -v * d,
    ];
  };
  k.sheet(detail ? 8 : 2, detail ? 13 : 4, shape, (u, v) =>
    tone(c, 0.727 + 0.227 * v + 0.174 * u + 0.048 * Math.sin(18 * v + Math.abs(u - 0.5) * 5.1)),
  );
  if (detail) {
    let p = shape(0.5, 0);
    for (let i = 1; i <= 11; i++) {
      const q = shape(0.5, i / 11);
      k.rod(p, q, 0.0071 * d, tone(c, 1.519), Fx.paint, 5, 0.0054 * d, false);
      if (i % 2 === 1 && i <= 8) {
        for (const side of [-1, 1]) {
          const out = shape(0.5 + side * 0.407, (i + 2.087) / 11);
          k.rod(p, out, 0.0034 * d, tone(c, 1.38), Fx.paint, 4, 0.0021 * d, false);
        }
      }
      p = q;
    }
  }
}

export function nectar(g: Grounds) {
  const z = orchid.z - tropics.z;
  g.detail(0, z, 39, (k) => {
    const r = dice(5689);
    for (let i = 0; i < 61; i++) {
      const a = i * 2.4;
      const d = i === 0 ? 0 : i < 5 ? 0.264 + r() * 0.137 : 0.458 + r() * 0.873;
      const x = d * Math.cos(a),
        offset = d * Math.sin(a) * 0.586;
      const high = i === 0 || d < 0.513;
      const height = i === 0 ? orchid.y : orchid.y + 0.031 - 0.161 * offset - r() * 0.274;
      if (d > 0 && offset > 0.183 && Math.abs(x) < 0.207) continue;
      k.local(x, height, offset, a, () => {
        k.rod([-0.028, -0.618, -0.047], [0, 0, 0], 0.00631, 0x518931, Fx.paint, 7, 0.0038);
        const trend = i === 0 ? 0xff286d : pick(r, flowers);
        for (let m = 0; m < 6; m++) {
          const q = (m + 1) * 0.068;
          k.local(-0.058 * q, -q, -0.082 * q, m * 2.4, () =>
            blade(k, 0.117 + r() * 0.144, 0.148, 0.269, pick(r, shades), r() * 0.093 - 0.054, high),
          );
        }
        hibiscus(k, i === 0 ? 0.128 : 0.066 + r() * 0.04, trend, i, i === 0);
      });
    }
  });
}

export function undergrowth(g: Grounds, clumps: V[], buds: V[]) {
  const s = g.s;
  const k = new Kit();
  function parts(spots: V[], copies: number, flower: boolean) {
    const r = dice(flower ? 453 : 177);
    for (let i = 0; i < copies; i++) {
      const poses: T.Matrix4[] = [];
      const c = pick(r, shades);
      for (let j = 0; j < (flower ? 4 : 8); j++) {
        const d = flower ? 0.412 : 0.42 + r() * 0.877;
        k.local(0, 0, 0, j * 2.34, () => {
          if (flower) {
            const v = 0.678 + 0.42 * r();
            const w = j === 0 ? 0 : 0.213 + r() * 0.264;
            k.rod([0, 0, 0], [0, v, w], 0.018, 0x49833f, Fx.paint, 5, 0.008);
            k.local(0, v, w, 0, () => {
              for (let m = 0; m < 5; m++)
                k.local(0, 0, 0, m * 1.257, () => {
                  const a = 0.159 + r() * 0.043;
                  k.oval(
                    0,
                    0.061,
                    -0.076,
                    0.137,
                    0.062,
                    a,
                    flowers[i % flowers.length],
                    Fx.paint,
                    5,
                    3,
                    0.571,
                    0,
                    0.392,
                  );
                });
              k.oval(0, 0.081, 0, 0.097, 0.138, 0.086, 0xffcb2e, Fx.paint, 5, 3);
            });
          }
          blade(k, d, d * 1.69, 0.193 + r() * 0.138, j % 3 ? c : pick(r, shades), d * (1.038 - j * 0.106), false);
        });
      }
      for (let j = i; j < spots.length; j += copies) {
        const [x, z, scale] = spots[j];
        const matrix = new T.Matrix4().makeRotationY(j * 2.39876);
        matrix.scale(new T.Vector3(scale, scale * (0.813 + 0.384 * r()), scale)).setPosition(g.x + x, 0, g.z + z);
        poses.push(matrix);
      }
      if (poses.length) s.instances(k, poses, flower ? 206 : 318);
      else k.build().dispose();
    }
  }
  parts(clumps, 7, false);
  parts(buds, 7, true);
}
