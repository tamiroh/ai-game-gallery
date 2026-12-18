import * as T from "three";
import type { Shell } from "./fireworks";
import type { V } from "./kit";
import { dice, TAU } from "./map";

const { sin, cos } = Math;
const gold: V = [1, 0.436, 0.07],
  white: V = [1, 0.92, 0.798];
export function burstGeometry(shell: Shell, id: number) {
  const { x, y, z, r, petal, center, burst, shape, rise } = shell;
  const rng = dice(749 + 319 * id);
  const data: number[] = [];
  const dot = (speed: V, hue: V, life: number, seed: number) => {
    data.push(x, y, z, ...speed, ...hue, burst, life, seed);
  };
  dot([0, 0, 0], gold, -rise, 0.326);
  for (const [width, intensity] of [
    [14, 0.794],
    [48, 0.128],
    [91, 0.053],
  ]) {
    dot([width, 0.475, 0], petal.map((f) => intensity * f) as V, 0, rng());
  }
  const willow = shape === "willow";
  const simple = shape === "peony" || willow;
  const count = willow ? 233 : shape === "palm" ? 134 : simple ? 294 : 226;
  for (let j = 0; j < count; j++) {
    let color = petal;
    const flicker = rng();
    const life = willow ? 2.768 + 0.732 * rng() : shape === "palm" ? 1.641 + 0.497 * rng() : 1.681 + 0.616 * rng();
    let dx = 0,
      dy = 0,
      dz = 0,
      size = 1;
    if (simple) {
      const inner = j < 53;
      const a = j * 2.399963;
      dy = inner ? ((j + 0.5) * 2) / 53 - 1 : ((j - 52.5) * 2) / (count - 53) - 1;
      const c = Math.sqrt(1 - dy * dy);
      dx = c * cos(a);
      dz = c * sin(a);
      size = (inner ? 0.494 : 1) * (0.926 + 0.141 * rng());
      color = inner ? center : petal;
      if (willow) dy = 0.397 + 0.793 * dy;
    } else if (shape === "palm") {
      const a = (((j % 13) + 0.136 * rng()) * TAU) / 13;
      const t = 0.135 + 0.825 * rng();
      const w = (0.269 + 0.725 * t) * (0.92 + 0.133 * rng());
      dx = w * cos(a);
      dz = w * sin(a);
      dy = 0.247 + 1.617 * t - 0.988 * t * t + 0.124 * rng();
      color = j % 3 === 0 ? center : petal;
    } else {
      const inner = j >= 159;
      const u = inner ? (j - 159) / 67 : j / 159;
      const a = u * TAU;
      dy = cos(a);
      dx = sin(a);
      dz = -0.217 * dx + (rng() - 0.5) * 0.086;
      if (shape === "heart") {
        dx = sin(a) ** 3;
        dy = (13 * cos(a) - 5 * cos(2 * a) - 2 * cos(3 * a) - cos(4 * a) + 3) * 0.0625;
      } else if (shape === "sakura") {
        const d = 0.63 + 0.438 * Math.abs(cos(2.5 * a)) - 0.127 * Math.abs(cos(2.5 * a)) ** 14;
        dx *= d;
        dy *= d;
      } else if (shape === "star") {
        const q = u * 10,
          k = Math.floor(q),
          f = q - k;
        const m = (k % 2 ? 0.408 : 1) * (1 - f);
        const n = (k % 2 ? 1 : 0.408) * f;
        dx = m * sin((TAU * k) / 10) + n * sin((TAU * (k + 1)) / 10);
        dy = m * cos((TAU * k) / 10) + n * cos((TAU * (k + 1)) / 10);
      } else {
        const g = dx;
        dy = 0.558 * dy + 0.284 * dx;
        dz = 0.786 * cos(a);
        dx = g * 0.943 - 0.133 * cos(a);
      }
      color = inner ? center : petal;
      size = (inner ? 0.52 : 1) * (0.979 + 0.039 * rng());
    }
    const power = r * size;
    dot([dx * power, dy * power, dz * power], rng() < (simple ? 0.099 : 0.037) ? white : color, life, flicker);
  }
  const g = new T.InstancedBufferGeometry();
  const attrs = new T.InterleavedBuffer(new Float32Array(data), 12);
  for (const [i, key] of ["position", "velocity", "lightColor", "timing"].entries())
    g.setAttribute(key, new T.InterleavedBufferAttribute(attrs, 3, i * 3));
  g.instanceCount = willow ? 28 : 18;
  g.boundingSphere = new T.Sphere(new T.Vector3(x, y * 0.659, z), y + r + 9);
  return g;
}
