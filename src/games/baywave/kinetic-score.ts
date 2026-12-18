import type { Score } from "./east-audio";
import { TAU } from "./map";
import { hz } from "./studio";

export const kineticWalk = [
  { x: 2032, z: -235.5, name: "DAWN", voice: "solarBell", arms: 5 },
  { x: 2032, z: -117, name: "BREEZE", voice: "vaneBell", arms: 8 },
  { x: 2032, z: 8.5, name: "TIDE", voice: "koiBell", arms: 7 },
  { x: 2032, z: 134.5, name: "ORBIT", voice: "orbitBell", arms: 6 },
  { x: 2032, z: 259, name: "CRANES", voice: "paperBell", arms: 5 },
] as const;
export type Gallery = (typeof kineticWalk)[number];
export type Chime = Gallery["voice"];
const { sin, exp } = Math;
export const rotation = (g: Gallery, t: number) =>
  ((t * TAU) / 16) * (g.name === "ORBIT" || g.name === "BREEZE" ? -1 : 1);

export function chimes({ add, bell, r }: Score, voice: Chime) {
  const i = kineticWalk.findIndex((g) => g.voice === voice);
  const count = kineticWalk[i].arms;
  const scale = [
    [62, 66, 69, 76, 73],
    [78, 81, 74, 76, 69, 73, 78, 71],
    [64, 71, 78, 74, 69, 66, 71],
    [59, 66, 73, 81, 78, 64],
    [76, 69, 71, 66, 62],
  ][i];
  const damp = [1.482, 2.923, 2.176, 1.309, 1.83][i];
  const color = [2.657, 3.94, 2.002, 1.511, 2.344][i];
  for (let j = 0; j < count; j++) {
    const at = (16 * j) / count,
      f = hz(scale[j]);
    const p = sin(j * 2.7 + 0.417) * 0.55;
    const v = 0.097 + 0.018 * r();
    const strike = (t: number, pitch: number, volume: number, side: number, decay: number) => {
      add(t, Math.min(4.16, 7 / decay), side, (s) => {
        const a = TAU * pitch * s;
        const ping = sin(a) + 0.257 * sin(a * 1.0044) + 0.232 * sin(a * color) * exp(-s * 5.272);
        const body = 0.369 * sin(0.5 * a) * exp(-s * 0.512) + 0.154 * sin(a * 2.123) * exp(-s * 7);
        return (ping + body) * exp(-decay * s) * volume * (1 - exp(-s * 174));
      });
    };
    strike(at, f, v, p, damp);
    const step = 16 / count;
    const second = hz(scale[(j + 2) % count]);
    const offset = i === 2 ? 0.324 : 0.5;
    strike(at + offset * step, second, v * 0.557, -p, damp * 1.342);
    if (i === 1 || i === 4) bell(at + 0.805 * step, second * 2, v * 0.324, 4.656, -p);
    if (i === 2) strike(at + 0.71 * step, f * 2, v * 0.437, p * 0.67, 4.56);
    if (j % 2 === 0) {
      const note = hz(scale[j] - (i === 3 ? 0 : 12));
      add(at, 4.154, -p * 0.778, (s, q) => {
        const a = TAU * note * s;
        return 0.017 * (sin(a) + 0.432 * sin(a * 1.006) + 0.193 * sin(a * 2.001)) * sin(Math.PI * q) ** 2;
      });
    }
  }
}
