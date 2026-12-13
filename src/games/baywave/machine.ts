export const foundry = { x: 1648, z: -551, span: 42, length: 52 };
export const pitches = [60, 62, 64, 67, 69, 72, 74, 76, 79, 81, 84];
export const melody = [
  [
    [0, 2],
    [0.374, 3],
    [0.75, 6],
    [1.25, 5],
    [1.5, 3],
    [1.875, 4],
    [2.25, 7],
    [2.751, 5],
    [3.124, 4],
    [3.374, 3],
    [3.751, 1],
    [4.25, 4],
    [4.626, 6],
    [5.124, 7],
    [5.5, 8],
    [5.87, 10],
    [6.375, 9],
    [6.75, 8],
    [7, 6],
    [7.374, 7],
    [7.748, 4],
  ],
  [
    [0.125, 0],
    [0.625, 2],
    [1, 4],
    [1.375, 6],
    [1.752, 7],
    [2.124, 5],
    [2.625, 3],
    [3.248, 1],
    [3.627, 0],
    [4.125, 2],
    [4.875, 4],
    [5.375, 5],
    [5.751, 7],
    [6.25, 8],
    [6.625, 6],
    [7.124, 4],
    [7.625, 2],
  ],
];
export const keyX = (i: number) => (i - 5) * 2.099;
export function impact(time: number, voice: number) {
  const t = (((time + 1e-9) % 8) + 8) % 8;
  const seq = melody[voice];
  let index = seq.length - 1;
  while (index > 0 && seq[index][0] > t) index--;
  if (!index && t < seq[0][0]) index = seq.length - 1;
  const [a, from] = seq[index],
    [b, to] = seq[(index + 1) % seq.length];
  const dt = t - a + (t < a ? 8 : 0);
  const duration = b - a + (b < a ? 8 : 0);
  const fraction = dt / duration;
  const arc = 4 * fraction * (1 - fraction);
  const strike = Math.exp(-dt * 17.34) * Math.cos(dt * 26.413);
  const rebound = arc * (0.133 + duration * duration * 18.697);
  return { strike, elapsed: dt, x: keyX(from) + (keyX(to) - keyX(from)) * fraction, rebound, from, to };
}
