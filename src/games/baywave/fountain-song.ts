import { clamp } from "./map";

const lines = [
  [0, 57, 3],
  [3, 60, 1],
  [4, 62, 1],
  [6, 65, 2],
  [8, 64, 2],
  [10, 62, 1],
  [11, 60, 3],
  [15, 57, 2],
  [17, 55, 1],
  [18, 53, 4],
  [24, 55, 1],
  [26, 57, 1],
  [27, 60, 3],
  [30, 62, 2],
  [32, 65, 3],
  [35, 67, 1],
  [36, 69, 4],
  [41, 67, 1],
  [42, 65, 2],
  [44, 64, 2],
  [48, 62, 2],
  [50, 65, 1],
  [51, 67, 2],
  [53, 68, 1],
  [54, 69, 5],
  [60, 72, 2],
  [62, 69, 5],
  [68, 67, 1],
  [69, 64, 1],
  [71, 60, 1],
  [72, 58, 2],
  [75, 60, 2],
  [77, 58, 1],
  [78, 57, 4],
  [82, 53, 1],
  [84, 55, 2],
  [86, 57, 1],
  [87, 53, 5],
  [95, 55, 1],
];
export const fountainSong = lines.map(([step, key, hold]) => {
  const at = step / 6;
  const length = hold / 6 - 0.037;
  const fingers = [63, 62, 58, 56, 48, 32, 0, 16, 32, 48, 56, 58, 62][Math.min(12, Math.round((key - 53) * 0.617))];
  return { at, key, length, fingers, power: step % 3 === 0 ? 0.633 : 0.524 };
});
export function fingering(time: number) {
  const t = time % 16;
  const phrase = fountainSong.find((note) => t >= note.at && t < note.at + note.length);
  if (!phrase) return { down: 0, keys: 0 };
  const f = t - phrase.at;
  const v = clamp(Math.min(f, phrase.length - f) * 23);
  return { down: v * v * (3 - 2 * v), keys: phrase.fingers };
}
