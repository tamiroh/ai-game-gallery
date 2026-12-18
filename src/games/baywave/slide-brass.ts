import { type Group } from "three";
import { type Kit, Fx, type V } from "./kit";
import { TAU } from "./map";
import { bandColors } from "./blue-shell";
import { curve, type TrioRig } from "./trio-rig";

const { PI, sin, cos } = Math;
const { ink, brass, honey, steel, ruby } = bandColors;
const shade = 0xa95c14;
export const slideGrip = 0.533;
export function trombone(k: Kit) {
  k.rod([0, 0, 0], [0, 0, 0.131], 0.128, steel, Fx.chrome, 13, 0.061);
  k.rod([0, 0, 0.114], [0, 0, 0.286], 0.061, brass, Fx.chrome, 12, 0.051);
  for (const y of [0, -0.376]) {
    k.rod([0, y, 0.226], [0, y, 1.527], 0.052, steel, Fx.chrome, 13);
    k.rod([0, y, 0.221], [0, y, 0.379], 0.079, honey, Fx.chrome, 13);
  }
  k.post(0, -0.389, 0.286, 0.052, 0.414, brass, Fx.chrome, 9);
  k.rod([0, -0.376, 0.279], [0.451, -0.376, 0.279], 0.059, brass, Fx.chrome, 12);
  k.rod([0.429, -0.376, 0.278], [0.447, -0.376, -0.594], 0.059, brass, Fx.chrome, 12);
  curve(k, 15, (t) => [0.446, -0.089 - 0.287 * cos(t * PI), -0.578 - 0.287 * sin(t * PI)], 0.062, brass);
  k.rod([0.446, 0.198, -0.609], [0.446, 0.198, 0.924], 0.064, honey, Fx.chrome, 12, 0.093);
  k.post(0.441, -0.39, -0.426, 0.034, 0.593, steel, Fx.chrome, 8);
  k.post(0.44, -0.411, 0.206, 0.051, 0.633, brass, Fx.chrome, 9);
  k.rod([0, -0.131, 0.281], [0.441, -0.131, 0.206], 0.046, brass, Fx.chrome, 9);
  const body = (u: number, t: number): V => {
    const r = 0.078 + 0.058 * t + 0.407 * t ** 4;
    return [0.446 + r * sin(TAU * u), 0.198 + r * cos(TAU * u), 0.577 + 0.892 * t];
  };
  k.sheet(26, 10, body, (_, t) => (t < 0.74 ? brass : honey), Fx.chrome, 1);
  k.sheet(
    26,
    10,
    (u, t) => {
      const [x, y, z] = body(1 - u, t);
      return [x - 0.016 * sin(TAU * (1 - u)), y - 0.016 * cos(TAU * (1 - u)), z];
    },
    (_, t) => (t < 0.41 ? ink : t < 0.85 ? shade : brass),
    Fx.lacquer,
    1,
  );
  k.ring(0.446, 0.198, 1.47, 0.536, 0.034, honey, Fx.chrome, 32);
  for (const t of [0.221, 0.667]) {
    const [, y, z] = body(0, t);
    k.ring(0.446, 0.198, z, y - 0.196, 0.018, honey, Fx.chrome, 20);
  }
}
export function slide(rig: TrioRig, root: Group) {
  const carriage = rig.joint(root, "Slide brace");
  rig.part(carriage, (k) => {
    const end = 1.567;
    for (const y of [0, -0.376]) {
      k.rod([0, y, 0.393], [0, y, end], 0.067, brass, Fx.chrome, 12);
      k.rod([0, y, 0.391], [0, y, 0.612], 0.081, honey, Fx.chrome, 12);
      k.rod([0, y, end - 0.123], [0, y, end], 0.074, steel, Fx.chrome, 12);
    }
    curve(k, 14, (t) => [0, -0.188 + 0.188 * cos(PI * t), end + 0.188 * sin(PI * t)], 0.067, honey);
    k.post(0, -0.377, slideGrip, 0.041, 0.377, steel, Fx.chrome, 9);
    k.oval(-0.046, -0.178, slideGrip, 0.239, 0.297, 0.231, 0x2a477b, Fx.lacquer, 12, 7);
    for (let i = -1; i <= 1; i++)
      k.oval(-0.024, -0.189 + i * 0.077, slideGrip + 0.089, 0.181, 0.081, 0.096, 0x38588d, Fx.lacquer, 9, 5);
    k.rod([0, -0.363, end - 0.061], [0, -0.529, end + 0.126], 0.018, steel, Fx.chrome, 7);
    k.oval(0, -0.527, end + 0.119, 0.072, 0.076, 0.088, ruby, Fx.lacquer, 9, 6);
  });
  return carriage;
}
