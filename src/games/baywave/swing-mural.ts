import { Fx, type Kit, type V } from "./kit";
import { star } from "./postcard";
import { raisedLetters } from "./raised-letters";
import { tideBar, tromboneLine } from "./tide-swing";
import { bandColors } from "./blue-shell";
import { workshop } from "./walnut-case";

const { sin, cos } = Math;
const { blue, sky, navy, ruby, ink, ivory } = bandColors;
const { gold, light, apricot } = workshop;
const wave = (x: number) => 1.612 + 0.289 * sin(1.127 * x + 0.777);
function clef(k: Kit, x: number, h: number) {
  const point = (i: number, r: number): V => [x + r * 0.815 * cos(i), h + r * sin(i), 0.165];
  const shape = (u: number) => point(-2.218 + u * 6.383, 0.884 - 0.617 * u);
  for (let i = 0; i < 36; i++)
    k.rod(
      shape(i / 36),
      shape((i + 1) / 36),
      0.027 + (0.124 * i) / 36,
      light,
      Fx.chrome,
      8,
      0.033 + (0.124 * i) / 36,
      false,
    );
  k.oval(...shape(1), 0.405, 0.393, 0.171, light, Fx.chrome, 12, 6);
  for (const d of [-1, 1]) k.oval(x + 0.853, h + 0.352 + 0.172 * d, 0.161, 0.154, 0.147, 0.083, light, Fx.chrome, 9, 6);
}
function staff(k: Kit) {
  for (let j = -2; j <= 2; j++) {
    for (let i = 0; i < 39; i++) {
      const x = -7.144 + i * 0.366;
      const t = (x: number): V => [x, wave(x) + j * 0.312, 0.069];
      k.rod(t(x), t(x + 0.366), 0.018, sky, Fx.lamp, 6, 0.018, false);
    }
  }
  clef(k, -6.067, wave(-6.067) - 0.023);
  const notes = tromboneLine.filter((q) => q.at < tideBar * 4);
  for (const [i, note] of notes.entries()) {
    const x = -4.678 + (11.597 * (i + note.at / tideBar)) / (notes.length + 3);
    const y = wave(x) + 0.077 * (note.key - 60);
    const d = note.key < 62 ? 1 : -1;
    const color = i % 3 === 0 ? ivory : i % 3 === 1 ? apricot : light;
    k.oval(x, y, 0.139, 0.482, 0.337, 0.073, ruby, Fx.lacquer, 11, 6, 0, 0, 0.371);
    k.oval(x, y, 0.178, 0.411, 0.285, 0.069, color, Fx.lamp, 11, 6, 0, 0, 0.371);
    k.box(x + d * 0.175, y + d * 0.366, 0.182, 0.049, 0.661, 0.043, color, Fx.lamp);
    if (note.length < 0.231)
      k.box(x + d * 0.238, y + d * 0.639, 0.182, 0.212, 0.076, 0.042, color, Fx.lamp, 0, 0, -0.758);
  }
}
export function swingMural(k: Kit) {
  k.box(0, 1.758, 0, 15.063, 3.278, 0.066, ink, Fx.lacquer);
  k.box(0, 1.787, 0.018, 14.784, 3.101, 0.048, navy, Fx.panel);
  for (const d of [-1, 1]) {
    k.box(7.368 * d, 1.773, 0.069, 0.106, 3.277, 0.081, gold, Fx.chrome);
    k.box(0, 1.783 + 1.546 * d, 0.063, 14.833, 0.102, 0.111, gold, Fx.chrome);
    for (let j = 0; j < 21; j++) {
      const x = (j - 10) * 0.683;
      const y = 1.708 + d * 1.093 + 0.138 * sin(x * 2.469 + 0.228);
      if (Math.abs(x) < 4.5 && d > 0) continue;
      star(k, x, y, 0.054, j % 4 === 2 ? 0.181 : 0.077, j % 2 ? sky : light, Fx.lamp, j % 3 ? 4 : 5);
    }
    k.box(3.496 * d, 2.94, 0.076, 2.53, 0.281, 0.043, blue, Fx.lacquer);
  }
  k.box(0, 2.959, 0.086, 7.696, 0.451, 0.082, ink, Fx.lacquer);
  raisedLetters(k, "THE TIDE TRIO", 0, 2.944, 0.149, 0.306, ivory, 1.414, Fx.lamp);
  staff(k);
}
