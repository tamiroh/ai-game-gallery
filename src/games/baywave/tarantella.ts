import { pearlSquare } from "./pearl-rise";
const { PI, floor, sin, cos } = Math;
export const pulse = 2 / 9;
export const bars = 24;
export const tarantellaLength = 32;
export const trio = { x: 3179.53, y: pearlSquare.y + 0.115, z: 879.164 };
export const cafeViews = ["Front row", "Mandolin", "Accordion", "Guitar", "The square", "Rooftops"];
export function musicTable(t: number, index = 0) {
  const a = sin(0.263 * t),
    b = cos(0.381 * t);
  const seat = (x: number, y: number, z: number, yaw: number, pitch: number, fov: number) => ({
    x: trio.x + x,
    y: trio.y + y,
    z: trio.z + z,
    yaw,
    pitch,
    fov,
  });
  switch (index) {
    case 1:
      return seat(-0.474 + 0.152 * a, 1.917 + 0.051 * b, 2.49, 0.223 - 0.05 * a, -0.079, 37.39);
    case 2:
      return seat(1.039 + 0.186 * b, 1.768 + 0.046 * a, 2.194, 0.324 - 0.092 * b, -0.091, 38.416);
    case 3:
      return seat(-1.062 + 0.21 * a, 1.614 + 0.053 * b, 1.913, -0.317 - 0.08 * a, -0.128, 42.31);
    case 4:
      return seat(4.541 + 0.251 * a, 2.32 + 0.079 * b, -3.165, PI * 0.845 - 0.071 * b, -0.084, 61.3);
    case 5: {
      const x = 9.5 + 12 * sin(t * 0.143),
        z = 31.5 + 5.2 * cos(t * 0.143);
      return seat(x, 13.68 + b * 3.21, z, Math.atan2(9.41 - x, z + 8.13), -0.162 - 0.076 * b, 53.6);
    }
    default:
      return seat(0.534 * a, 1.638 + 0.061 * b, 4.521 + 0.216 * b, -0.116 * a, -0.018, 43.43);
  }
}
export const harmony = [
  [45, 40, 52, 57, 60, 64],
  [50, 45, 53, 57, 62, 65],
  [40, 47, 52, 56, 59, 62],
  [41, 48, 53, 57, 60, 65],
  [48, 43, 52, 55, 60, 64],
  [43, 50, 53, 55, 59, 62],
  [45, 40, 52, 57, 61, 64],
  [46, 41, 53, 58, 62, 65],
];
export const sequence = [0, 0, 1, 0, 3, 1, 2, 2, 0, 0, 1, 0, 3, 2, 0, 6, 1, 7, 4, 3, 1, 2, 0, 2];
export const melody = [
  [76, 77, 76, 72, 0, 69],
  [72, 71, 69, 64, 0, 69],
  [74, 76, 74, 72, 71, 69],
  [72, 0, 76, 81, 0, 0],
  [81, 79, 77, 76, 0, 72],
  [74, 72, 71, 69, 0, 65],
  [68, 69, 71, 76, 74, 71],
  [68, 0, 64, 68, 71, 74],
  [76, 77, 76, 72, 0, 69],
  [72, 71, 69, 76, 0, 69],
  [74, 76, 74, 72, 71, 69],
  [72, 0, 76, 81, 0, 0],
  [84, 83, 81, 77, 0, 72],
  [76, 74, 71, 68, 71, 74],
  [72, 71, 69, 69, 0, 0],
  [73, 76, 81, 85, 0, 81],
  [86, 0, 0, 81, 79, 77],
  [77, 79, 81, 82, 0, 77],
  [79, 0, 0, 76, 74, 72],
  [77, 0, 0, 72, 0, 69],
  [74, 76, 77, 81, 79, 77],
  [76, 0, 74, 71, 0, 68],
  [69, 0, 0, 72, 71, 69],
  [68, 0, 71, 76, 74, 71],
];
export function tarantella(t: number) {
  const n = (t % tarantellaLength) / pulse,
    bar = floor(n / 6) % bars;
  const eighth = n % 6,
    index = floor(eighth);
  let from = index;
  const notes = melody[bar];
  while (from > 0 && !notes[from]) from--;
  const trills = (from < 5 && !notes[from + 1]) || index !== from;
  return {
    bar,
    eighth,
    index,
    phase: eighth - index,
    strong: eighth % 3 < 1,
    melody: notes[from],
    trills,
    bass: sequence[bar],
    motion: sin((n * PI) / 3),
    beat: n / 3,
  };
}
