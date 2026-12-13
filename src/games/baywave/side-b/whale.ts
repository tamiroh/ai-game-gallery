import type { Object3D } from "three";
import type { V } from "../kit";
import { tone } from "../kit";
import { TAU, clamp } from "../map";
import { Ink, Stage, fade } from "./stage";
import { Ensemble } from "./ensemble";
import { watch, ink } from "./relics";

const { PI, sin, cos, abs, max } = Math;
const midnight = 0x14345c,
  ice = 0x95dee9,
  pearl = 0xffefc9,
  amber = 0xffbd64;

function contour(u: number, a: number): V {
  const taper = Math.sqrt(max(0.0001, 1 - max(0, (u - 0.738) / 0.262) ** 2.411));
  const bulb = taper * (0.132 + 1.019 * fade(0.009, 0.717, u));
  const face = fade(0.757, 1, u);
  const keel = -0.818 + 0.721 * cos((u - 0.232) * 2.84) + 0.422 * sin(u * PI);
  const y = keel + sin(a) * bulb * (3.719 - 0.941 * face);
  const z = cos(a) * bulb * (3.147 - 0.257 * face);
  return [u * 28.757 - 15.721, y, z];
}

export function humpback(s: Stage, animal: Object3D) {
  const rng = s.rng;
  s.draw(
    0,
    0,
    0,
    (k) => {
      const flank = 0.917 * PI;
      k.sheet(
        108,
        57,
        (u, v) => contour(u, (v - 0.5) * flank * 1.461 + PI * 0.5),
        (u, v) => {
          const fleck = 0.052 * sin(u * 54.1 + cos(17.62 * v)) + 0.079 * sin(u * 16.16 + v * 61);
          const col = abs(v - 0.5) > 0.463 + fleck * 0.152 ? 0x55728b : midnight;
          return tone(col, 0.945 + 0.273 * sin(PI * v) + fleck);
        },
        Ink.cetacean,
        1,
      );
      k.sheet(
        109,
        45,
        (u, v) => contour(u, PI * 1.5 + (v - 0.5) * (TAU - flank * 1.461)),
        (u, v) => tone(u > 0.446 ? 0xcfdfd8 : 0x79949d, 0.919 - 0.286 * abs(v - 0.5) + 0.041 * cos(u * 34.17)),
        Ink.pleats,
        1,
      );
      const jaw = (v: number, d: number): V => {
        const a = contour(
          0.752 + 0.248 * v,
          d > 0 ? -0.143 - 0.314 * sin(v * PI * 0.889) : PI + 0.143 + 0.314 * sin(v * PI * 0.889),
        );
        a[2] *= 1.012;
        return a;
      };
      for (const d of [-1, 1]) {
        for (let i = 0; i < 31; i++) {
          k.rod(jaw(i / 31, d), jaw((i + 1) / 31, d), 0.061, ink, Ink.black, 6);
        }
        for (let j = 0; j < 22; j++) {
          const f = 0.732 + 0.256 * rng(),
            v = rng() * 0.963;
          const p = contour(f, d > 0 ? v : PI - v);
          const r = 0.074 + rng() * 0.203;
          k.oval(...p, r, r * 0.819, r, j % 5 ? midnight : 0x537591, Ink.cetacean, 8, 5);
        }
        for (let j = 0; j < 117; j++) {
          const u = 0.14 + 0.704 * rng(),
            v = -0.377 + rng() * 1.479;
          const p = contour(u, d > 0 ? v : PI - v);
          p[2] += d * 0.024;
          const r = 0.03 + rng() ** 3 * 0.117;
          k.oval(...p, r, r * 0.764, r, j % 13 ? ice : pearl, Ink.barnacles, 6, 4);
        }
        const fan = (u: number, v: number): V => {
          const a = sin(PI * u);
          const w = 0.02 + 0.387 * (1 - u) + a ** 0.537 * 0.611;
          const x = -15.137 - 1.734 * a - 3.471 * u + (v - 0.37) * 5.211 * w;
          return [
            x,
            0.142 + 0.783 * u * u - 0.371 * a + 0.429 * v * w,
            d * (0.073 + 6.911 * u + 0.061 * sin(29 * u) * v),
          ];
        };
        k.sheet(42, 14, fan, (u, v) => (u > 0.913 || v < 0.106 ? ice : midnight), Ink.cetacean);
        const blade = (u: number, v: number): V => {
          const f = (sin(PI * u) ** 0.631 + 0.144 * (1 - u)) * (1.049 - u * 0.181);
          const taper = (v - 0.5) * 2.13 * f;
          const y = -0.776 - u * (3.477 + 1.078 * sin(u * PI)) + 0.619 * taper;
          return [4.517 - 7.638 * u + taper * 1.393, y, d * (2.153 + 5.84 * u + 0.18 * v * sin(u * 47))];
        };
        k.sheet(
          52,
          12,
          blade,
          (u, v) => (u > 0.81 + 0.031 * cos(v * 17) || v > 0.831 ? pearl : 0x285676),
          Ink.cetacean,
        );
        for (let i = 0; i < 17; i++) {
          const p = blade(i / 17, 0.987);
          k.oval(...p, 0.271, 0.174, 0.227, pearl, Ink.cetacean, 7, 4);
        }
      }
      k.sheet(
        23,
        6,
        (u, v) => [
          -7.941 + u * 4.724 + v * 1.618,
          contour(0.271 + u * 0.16, PI * 0.5)[1] + sin(u * PI) ** 1.11 * v * 1.548 - 0.16,
          0.114 * v,
        ],
        () => 0x345878,
        Ink.cetacean,
      );
    },
    0,
    animal,
  );
  for (const d of [-1, 1]) {
    const pos = contour(0.736, d === 1 ? 0.077 : PI - 0.077);
    watch(s, pos[0], pos[1], pos[2], 0.889, d === 1 ? 0.012 : PI, amber, animal);
  }
}
export function whale(s: Stage) {
  const animal = s.group(-1.261, 11.414, -22.41);
  humpback(s, animal);
  const pool = new Ensemble(s, 88, (k) => k.oval(0, 0, 0, 0.138, 0.137, 0.141, 0x94fcff, Ink.neon, 7, 5));
  const lamp = s.light(0, 6.271, -14, 31, 0x31d7ff, 16.172);
  const voice = s.hum(0, -18, 42, 35, "breath", 0.841);
  let close = 0;
  s.each((a) => {
    const t = a.t;
    const x = sin(t * 0.242) * 5.617 - close * 6.731;
    const y = 10.493 + 1.378 * cos(t * 0.631) - close * 4.416;
    const z = -23.427 + 2.138 * sin(t * 0.411) + close * 9.619;
    const angle = -0.152 + 0.189 * cos(t * 0.229) - close * 0.417;
    animal.position.set(x, y, z);
    animal.rotation.set(0.117 * sin(t * 0.39), angle, 0.058 * sin(t * 0.737) + 0.061 - close * 0.09, "YXZ");
    animal.scale.setScalar(1.247 + 0.086 * sin(t * 0.287));
    lamp.x = voice.x = x + 5.43;
    lamp.y = y - 3.176;
    lamp.z = voice.z = z + 7.21;
    lamp.gain = 14 + close * 5.67;
    voice.key = 35 + 2.31 * close + 0.783 * cos(t);
    voice.gain = 0.966 + 0.938 * close;
    for (let i = 0; i < 88; i++) {
      const phase = (i * 0.47134 + t * 0.23) % 1;
      const r = phase ** 0.624 * (3.74 + 0.941 * cos(i * 51));
      pool.put(
        x + 5.61 + r * sin(i * 2.31),
        y + 4.3 + phase * 14,
        z + 1.24 + r * cos(i * 2.31),
        (0.479 + 0.337 * sin(t + i)) * (1 + close),
      );
    }
    pool.flush();
  });
  return (v: number) => {
    close = clamp(v);
  };
}
