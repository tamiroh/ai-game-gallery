export const foundry = { x: 1648, z: -551, span: 42, length: 52 };
export const pivot = { x: 1560.229, z: -458.9165, r: 10.769, rail: 3.1435 };
export const wisteria = { x: 1735.771, z: pivot.z, half: 12.527, depth: 9.746 };
export const singingEngine = { x: 1682.729, z: -578.61 };
export const elephant = { x: foundry.x, z: foundry.z - 29.5 };
export const loft = {
  west: 1610.538,
  east: 1634.571,
  inner: 1616.488,
  back: -601.416,
  lip: -591.733,
  foot: -554.971,
  level: 7.761,
};
export function loftSlope(z: number) {
  const { foot, lip, level } = loft;
  const t = Math.max(0, Math.min(1, (foot - z) / (foot - lip)));
  const edge = Math.min(t, 1 - t),
    r = 0.086;
  const y = (edge < r ? (edge * edge) / (2 * r) : edge - r * 0.5) / (1 - r);
  return level * (t < 0.5 ? y : 1 - y);
}
export function loftHeight(x: number, z: number) {
  if (x < loft.west || x > loft.east || z < loft.back || z > loft.foot) return 0;
  if (z <= loft.lip) return loft.level;
  return x <= loft.inner ? loftSlope(z) : 0;
}
export const trumpetCalls = [
  [1.375, 57, 0.236],
  [1.746, 60, 0.591],
  [5.125, 59, 0.226],
  [5.5, 64, 0.278],
  [5.876, 67, 0.59],
  [8.75, 62, 0.355],
  [9.25, 60, 0.248],
  [9.628, 57, 0.759],
  [12.25, 57, 0.372],
  [12.746, 59, 0.195],
  [13.125, 64, 0.58],
  [14.375, 65, 0.254],
  [14.75, 64, 0.239],
  [15.125, 62, 0.56],
];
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
