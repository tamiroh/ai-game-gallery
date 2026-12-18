import { glassWorks, smooth, TAU } from "./map";

export const glassBreaths = [4.631, 6.179, 7.956];
export function gather(time: number) {
  const t = time % glassWorks.period;
  const stroke = (a: number, b: number, c: number, d: number) => smooth(a, b, t) * smooth(d, c, t);
  const back = stroke(1.048, 2.669, 13.626, 15.281);
  const turn = stroke(2.381, 4.046, 11.878, 13.758);
  const blow = stroke(3.917, 4.567, 9.331, 10.063);
  const show = stroke(9.471, 10.721, 11.517, 12.868);
  let size = 0,
    pressure = 0;
  for (const when of glassBreaths) {
    size += smooth(when, when + 1.157, t);
    pressure += stroke(when - 0.067, when + 0.197, when + 0.597, when + 1.148);
  }
  size *= smooth(15.897, 15.471, t) / 3;
  const spin = (t * TAU) / glassWorks.period;
  const bend = 0.61 * back;
  const aim = -1.813 * turn - 0.482 * show + 0.016 * Math.sin(4 * spin) * turn;
  const y = 1.246 + 0.087 * turn + 0.134 * blow + 0.071 * show + 0.023 * Math.cos(spin * 6) * (1 - blow);
  const pitch = -0.026 - 0.159 * blow + 0.162 * show + 0.024 * Math.sin(6 * spin);
  const z = -0.207 + 0.0154 * blow - 0.041 * (1 - turn);
  return { t, back, turn, blow, show, size, pressure, spin, bend, aim, y, pitch, z };
}
