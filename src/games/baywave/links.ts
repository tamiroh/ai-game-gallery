export const links = { x: 2942, z: 974, y: 21.415 };
export const puttingLevel = links.y + 0.133;
export const ballRadius = 0.164;
export const cupRadius = 0.464;
export const kerb = 0.232;
export type Pin = [number, number];
export type Rail = {
  x: number;
  z: number;
  dx: number;
  dz: number;
  r: number;
  l2: number;
  kind: "kerb" | "rail" | "drum" | "tower" | "rock";
};
export type Green = {
  name: string;
  x: number;
  z: number;
  tee: Pin;
  cup: Pin;
  par: number;
  color: number;
  outline: Pin[];
  rails: Rail[];
  sand: [number, number, number, number][];
};
const { cos, sin, PI } = Math;
function rail(a: Pin, b: Pin, r: number, kind: Rail["kind"]): Rail {
  const [x, z] = a,
    dx = b[0] - x,
    dz = b[1] - z;
  return { x, z, dx, dz, r, kind, l2: dx * dx + dz * dz };
}
const block = (x: number, z: number, r: number, kind: Rail["kind"] = "tower") => rail([x, z], [x, z], r, kind);
const bank = (x: number, z: number, u: number, v: number, r = 0.325) => rail([x, z], [u, v], r, "rail");
const sides = (x: number, z: number, r: number, kind: Rail["kind"] = "tower", offset = 0) =>
  [-1, 1].map((i) => block(offset + i * x, z, r, kind));
function hole(
  name: string,
  col: number,
  row: number,
  par: number,
  color: number,
  tee: Pin,
  cup: Pin,
  rails: Rail[],
  sand: Green["sand"] = [],
  offsets: Pin[] = [],
): Green {
  const outline: Pin[] = [];
  const curve = (x: number, z: number, start: number) => {
    for (let i = 0; i <= 4; i++) {
      const a = (start + i / 4) * PI * 0.5;
      outline.push([x + cos(a) * 4, z + sin(a) * 4]);
    }
  };
  curve(-5, -12, 2);
  curve(5, -12, 3);
  let n = 0;
  for (const z of [-7, 0, 7]) outline.push([9 + (offsets[n++]?.[1] ?? 0), z]);
  curve(5, 12, 0);
  curve(-5, 12, 1);
  for (const z of [7, 0, -7]) outline.push([-9 + (offsets[--n]?.[0] ?? 0), z]);
  for (let j = 0; j < outline.length; j++)
    rails.push(rail(outline[j], outline[(j + 1) % outline.length], kerb, "kerb"));
  return { name, x: links.x + col * 34, z: 944 - row * 59, par, color, tee, cup, outline, rails, sand };
}
export const greens = [
  hole(
    "Cloud Temple",
    0,
    0,
    2,
    0xff6041,
    [0, 12.7],
    [0.7, -11.5],
    [...sides(2.977, 0.21, 0.666), ...sides(6.151, 0.21, 1.279, "rock")],
    [],
    [
      [0, 0],
      [2.04, -2.04],
      [0, 0],
    ],
  ),
  hole(
    "Cypress Light",
    -1,
    0,
    3,
    0x17a4ab,
    [-4, 12.5],
    [3.9, -12.4],
    [
      block(-1.216, 0.117, 2.516),
      block(-4.079, 0.275, 1.316, "rock"),
      block(-4.944, -1.495, 0.836, "rock"),
      bank(4.315, -7.267, 8.972, -4.55),
    ],
    [[5.756, 6.281, 2.626, 3.018]],
    [
      [0, 0],
      [1.873, 0.84],
      [0.189, 0],
    ],
  ),
  hole(
    "Bay Wheel",
    -1,
    1,
    3,
    0xe94781,
    [3.5, 11.8],
    [-3.8, -12.5],
    [
      ...sides(3.317, 1.025, 0.674),
      ...sides(3.317, -1.025, 0.674),
      bank(-2.15, 5.487, 2.484, 5.487),
      block(-5.714, -6.711, 1.027, "drum"),
      block(4.771, -6.877, 1.147, "drum"),
    ],
    [],
    [
      [1.61, -1.61],
      [0.12, -0.12],
      [0.65, 0],
    ],
  ),
  hole(
    "Hibiki Castle",
    -1,
    2,
    3,
    0x387bbe,
    [-4.675, 12.24],
    [4.26, -12.511],
    [
      ...sides(3.864, 0, 1.777),
      bank(-9.12, 4.69, -2.811, 1.108),
      bank(2.811, -1.108, 9.12, -4.69),
      block(1.174, 7.836, 0.814, "drum"),
    ],
    [
      [-4.88, -7.146, 2.19, 3.626],
      [5.418, 7.559, 2.216, 2.653],
    ],
  ),
  hole(
    "Mistral Mill",
    0,
    2,
    3,
    0xf39327,
    [4.234, 12.391],
    [-2.61, -12.737],
    [
      ...sides(2.733, 0, 1.58),
      bank(6.78, 1.036, 9, 2.34),
      bank(-6.78, -1.036, -9, -2.34),
      bank(1.625, 5.319, 8.971, 8.722),
      bank(-1.625, -5.319, -8.971, -8.722),
    ],
    [],
    [
      [0.41, 0.133],
      [2.023, -2.023],
      [-0.133, -0.41],
    ],
  ),
  hole(
    "Vermilion Bridge",
    1,
    2,
    3,
    0xed5b50,
    [-5.7, 11.764],
    [4.953, -12.415],
    [
      ...sides(2.681, -4.114, 0.757, "tower", 1.262),
      ...sides(2.681, 4.114, 0.757, "tower", -1.262),
      bank(-3.943, 4.114, -1.419, -4.114, 0.34),
      bank(1.419, 4.114, 3.943, -4.114, 0.34),
    ],
    [
      [-4.731, -5.717, 2.72, 3.417],
      [4.731, 5.717, 2.72, 3.417],
    ],
    [
      [0, -0.62],
      [2.393, -2.393],
      [0.62, 0],
    ],
  ),
  hole(
    "The Brass Room",
    1,
    1,
    3,
    0x8c62bd,
    [0, 12.71],
    [0.281, -12.571],
    [
      ...sides(5.152, 0, 1.866),
      block(0, 5.47, 1.184, "drum"),
      ...sides(2.362, -0.711, 0.981, "drum"),
      block(1.325, -6.114, 0.886, "drum"),
      block(-4.765, -6.777, 0.967, "drum"),
    ],
    [],
    [
      [0, 0],
      [1.831, -1.831],
      [0.25, -0.25],
    ],
  ),
  hole(
    "Coral Hall",
    0,
    1,
    4,
    0xf76869,
    [4.136, 12.228],
    [3.451, -12.014],
    [
      block(4.382, 3.566, 2.761),
      block(1.146, 1.452, 1.661),
      block(-4.718, -4.129, 2.726),
      bank(-0.558, 2.722, 2.221, 7.362),
      bank(-1.791, -5.891, 1.661, -5.891),
      block(-2.722, 7.464, 0.862, "drum"),
    ],
    [[5.13, -3.079, 2.526, 3.529]],
    [
      [-0.55, -1.812],
      [0.119, -0.318],
      [0.675, 0],
    ],
  ),
  hole(
    "Crown Center",
    1,
    0,
    4,
    0x1aa093,
    [-3.511, 12.395],
    [0, -12.317],
    [
      block(0, 0, 2.246),
      ...sides(5.914, 1.617, 1.451),
      ...sides(2.751, -6.571, 0.781, "drum"),
      bank(-5.146, 4.248, -8.727, 7.277),
      bank(1.114, 7.081, -2.067, 4.311),
    ],
    [
      [4.761, -4.719, 2.761, 2.124],
      [-5.966, -5.556, 1.943, 2.128],
    ],
    [
      [0.113, -0.114],
      [0, 0],
      [1.316, -0.063],
    ],
  ),
];
export const linksPar = greens.reduce((v, h) => v + h.par, 0);
