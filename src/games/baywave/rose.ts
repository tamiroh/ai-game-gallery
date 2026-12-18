import { type Kit, Fx, tone, type V } from "./kit";

const { PI, cos, sin } = Math;
const gold = 0xe4a94f,
  cream = 0xffeccb,
  tailor = 0x341d37;
const tints = [0xe42658, 0xfff6db, 0x259790, 0xfebb42, 0x5084c1, 0xa064c7, 0x282e61, 0xff91a7];

function blossom(k: Kit, x: number, y: number, z: number, r: number, c: number) {
  for (let j = 0; j < 7; j++) {
    const a = (j * PI * 2) / 7;
    k.oval(
      x + r * sin(a) * 0.569,
      y + r * cos(a) * 0.569,
      z,
      r * 0.62,
      r * 0.991,
      r * 0.404,
      c,
      Fx.porcelain,
      7,
      4,
      0,
      0,
      -a + 0.366,
    );
  }
  k.oval(x, y, z + r * 0.103, r * 0.912, r * 0.901, r * 0.522, gold, Fx.chrome, 8, 5);
}

function hat(k: Kit, r: number, c: number, ribbon: number) {
  k.oval(0, 0, 0, r * 2, 0.107 * r, 1.873 * r, c, Fx.paint, 32, 6, 0, 0, 0, 0.564);
  k.oval(0, r * 0.113, 0, r * 1.084, 0.551 * r, r * 1.105, c, Fx.paint, 24, 9, 0, 0, 0, 0.573);
  k.post(0, r * 0.046, 0, r * 0.546, r * 0.15, ribbon, Fx.paint, 24, 0.52 * r);
  k.post(0, r * 0.188, 0, r * 0.524, r * 0.019, gold, Fx.chrome, 24, 0.522 * r);
  blossom(k, 0.284 * r, r * 0.197, r * 0.451, 0.219 * r, ribbon === cream ? 0xf82b46 : cream);
}

function handbag(k: Kit, c: number) {
  k.box(0, 0.019, 0, 0.441, 0.033, 0.167, gold, Fx.bronze);
  k.oval(0, 0.212, 0, 0.541, 0.41, 0.263, c, Fx.paint, 12, 6, 0, 0, 0, 0.358);
  for (const d of [-1, 1]) {
    k.box(0, 0.325, 0.119 * d, 0.468, 0.141, 0.052, tone(c, 0.738), Fx.paint, -0.082 * d);
    k.box(0, 0.263, 0.137 * d, 0.439, 0.014, 0.023, gold, Fx.chrome);
    k.box(0, 0.259, 0.151 * d, 0.102, 0.077, 0.025, gold, Fx.chrome);
    k.box(0, 0.263, 0.169 * d, 0.064, 0.024, 0.011, tailor);
    k.ring(0, 0.377, 0.084 * d, 0.134, 0.014, gold, Fx.chrome, 18);
    k.rod([-0.134, 0.37, 0.084 * d], [0.134, 0.37, 0.084 * d], 0.013, gold, Fx.chrome, 6);
  }
}

function skirt(k: Kit, c: number, h: number, r: number, variant: number) {
  const waist = h * 1.116;
  const tiers = variant === 1 ? 3 : variant === 0 ? 2 : 1;
  const folds = variant === 1 ? 16 : 12;
  for (let j = 0; j < tiers; j++) {
    const hem = h * (0.084 + 0.243 * j + (variant === 3 ? 0.341 : 0));
    const radius = (r - j * 0.126 * h) * (variant === 2 ? 0.787 : 1);
    const point = (u: number, t: number): V => {
      const a = u * 2 * PI,
        b = a * folds + 0.63 * j;
      const swing = (0.041 + 0.022 * cos(b * 2)) * cos(b);
      const y = hem + (waist - hem) * t + 0.027 * h * cos(b * 0.5) * (1 - t);
      const f = (1 - t) ** (variant === 1 ? 1.49 : 1.115);
      const w = 0.152 * h + (radius * (1 + swing) - 0.152 * h) * f;
      const trail = variant === 1 ? 0.128 * h * (1 - t) * Math.min(0, cos(a)) : 0;
      return [w * sin(a), y, trail + w * cos(a) * (0.948 - 0.241 * t)];
    };
    const colors = (u: number, v: number) =>
      tone(c, (1 - j * 0.037) * (0.928 + 0.13 * v + 0.08 * cos(u * PI * 2 * folds)));
    k.sheet(folds * 5, 7, point, colors, Fx.satin, 2);
    k.sheet(
      folds * 5,
      1,
      (u, v) => {
        const p = point(u, 0);
        return [p[0] * 1.007, p[1] + h * 0.023 * v, p[2] * 1.007];
      },
      () => (j % 2 ? cream : gold),
      Fx.chrome,
      2,
    );
  }
  k.post(0, 0.069 * h, 0, 0.068 * h, 0.998 * h, gold, Fx.chrome, 7, 0.039 * h);
}

function gown(k: Kit, id: number, large: boolean) {
  const h = large ? 1.418 : 1,
    style = id % 4,
    c = tints[id % 8];
  const bow = style === 1 ? 0xb72c54 : style === 2 ? 0x12344b : cream;
  k.post(0, 0, 0, 0.418 * h, 0.08 * h, tailor, Fx.paint, 24, 0.368 * h);
  skirt(k, c, h, (large ? 0.696 : 0.509) * h, style);
  k.oval(0, 1.317 * h, 0, 0.384 * h, 0.377 * h, 0.272 * h, tailor, Fx.paint, 16, 9);
  k.post(0, 1.389 * h, 0, 0.084 * h, 0.191 * h, tailor, Fx.paint, 14, 0.063 * h);
  k.post(0, 1.56 * h, 0, 0.077 * h, 0.026 * h, gold, Fx.chrome, 14, 0.093 * h);
  k.sheet(
    48,
    12,
    (u, v) => {
      const a = u * 2 * PI;
      const w = 0.147 + 0.074 * v + 0.026 * sin(PI * v);
      const low = 0.113 * (1 - Math.abs(sin(a))) ** 2;
      const neck = style === 0 ? 0.031 * cos(4 * a) : style === 1 ? 0.012 : low;
      const y = 1.063 + (0.341 - neck) * v;
      return [h * w * sin(a), h * y, h * (0.131 + 0.052 * v + 0.026 * sin(PI * v)) * cos(a)];
    },
    () => c,
    Fx.porcelain,
    1,
  );
  for (const d of [-1, 1]) {
    k.oval(0.219 * h * d, 1.346 * h, 0, 0.171 * h, 0.232 * h, 0.286 * h, c, Fx.porcelain, 10, 6, 0, 0, 0.347 * d);
    k.oval(0.244 * h * d, 1.279 * h, 0, 0.145 * h, 0.042 * h, 0.246 * h, bow, Fx.paint, 9, 5, 0, 0, 0.347 * d);
  }
  k.post(0, 1.081 * h, 0, 0.179 * h, 0.071 * h, bow, Fx.paint, 18);
  k.post(0, 1.069 * h, 0, 0.18 * h, 0.021 * h, gold, Fx.chrome, 18);
  blossom(k, 0.076 * h, 1.097 * h, 0.181 * h, h * 0.075, style === 1 ? cream : 0xf84273);
  for (const d of [-1, 1]) {
    k.oval(0.118 * h * d, 1.111 * h, -0.171 * h, 0.293 * h, 0.17 * h, 0.135 * h, bow, Fx.paint, 10, 6, 0, 0, 0.25 * d);
    k.rod(
      [0.027 * h * d, 1.098 * h, -0.18 * h],
      [0.136 * h * d, 0.849 * h, -0.305 * h],
      0.031 * h,
      bow,
      Fx.paint,
      6,
      0.067 * h,
    );
  }
  k.post(0, 1.548 * h, 0, 0.033 * h, 0.188 * h, gold, Fx.chrome, 10, 0.016 * h);
  k.local(0, 1.738 * h, 0, 0.394, () => k.pitch(0, 0.138, () => hat(k, h * (style === 1 ? 0.364 : 0.419), c, bow)));
}

function accessory(k: Kit, id: number, h: number, bag: boolean) {
  const c = tints[id % 8];
  k.post(0, 0, 0, 0.462, h, tailor, Fx.marble, 16, 0.379);
  k.post(0, h - 0.081, 0, 0.401, 0.044, gold, Fx.chrome, 16);
  k.post(0, h, 0, 0.398, 0.057, cream, Fx.marble, 16);
  if (bag) k.local(0, h + 0.06, 0, 0.229, () => handbag(k, c));
  else {
    k.post(0, h + 0.057, 0, 0.13, 0.034, gold, Fx.chrome, 12);
    k.post(0, h + 0.071, 0, 0.034, 0.258, gold, Fx.chrome, 10);
    k.local(0, h + 0.393, 0, -0.32, () => k.pitch(0, 0.291, () => hat(k, 0.337, c, tints[(id + 5) % 8])));
  }
}
export const atelier = {
  tall: true,
  feature(k: Kit, d: number) {
    const id = d < 0 ? 0 : 1;
    gown(k, id, true);
    for (let j = 0; j < 9; j++) {
      const a = ((j + 1) * PI) / 5;
      k.local(1.259 * sin(a), 0.019, 1.259 * cos(a), a, () => {
        k.post(0, -0.019, 0, 0.132, 0.039, gold, Fx.chrome, 9);
        k.rod([0, 0.017, 0], [0.015, 0.364, 0], 0.017, 0x266348, Fx.paint, 6);
        blossom(k, 0.014, 0.338, 0, 0.139, tints[(id + j) % 2]);
        k.oval(-0.053, 0.171, 0, 0.203, 0.087, 0.067, 0x28754a, Fx.paint, 6, 4, 0, 0, -0.612);
      });
    }
  },
  stand(k: Kit, id: number) {
    const c = tints[id + 4];
    k.local(0, 0.591, 0.173, 0, () => gown(k, id + 4, false));
    for (const d of [-1, 1]) {
      k.local(d * 1.386, 0.589, 0.142, -d * 0.153, () =>
        accessory(k, id + (d > 0 ? 0 : 2), d > 0 ? 0.581 : 0.342, d < 0),
      );
      k.post(d * 1.389, 1.782, -0.154, 0.023, 1.405, gold, Fx.chrome, 6);
      k.ring(d * 1.389, 2.235, -0.154, 0.609, 0.03, gold, Fx.chrome, 24);
      blossom(k, 1.389 * d, 2.264, -0.094, 0.351, c);
    }
  },
  shelves(k: Kit, id: number) {
    if (id % 3 === 0) {
      for (const d of [-1, 1])
        k.local(d * 1.041, 0.47, 0.17, d * 0.157, () => gown(k, (id + (d > 0 ? 2 : 4)) % 8, false));
      return;
    }
    for (let j = 0; j < 3; j++) {
      const y = 0.778 + j * 0.772;
      k.box(0, y, 0, 4.526, 0.082, 1.204, tailor, Fx.marble);
      for (const d of [-1, 1]) k.box(0, y + 0.016, 0.589 * d, 4.561, 0.041, 0.099, gold, Fx.chrome);
      for (let i = -1; i <= 1; i++) {
        const color = (3 * id + 2 * j + i + 1) % 8;
        const yaw = i * -0.24 + (id > 3 && i === 0 ? PI : 0);
        k.local(i * 1.31, y + 0.04, 0.091, yaw, () => {
          if (j === 1) {
            k.post(0, 0, 0, 0.071, 0.297, gold, Fx.chrome, 8, 0.053);
            k.local(0, 0.302, 0, 0, () => k.pitch(0, 0.276, () => hat(k, 0.401, tints[color], tints[(color + 1) % 8])));
          } else handbag(k, tints[color]);
        });
      }
    }
  },
};
