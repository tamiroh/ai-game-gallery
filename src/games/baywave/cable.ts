import { Fx, Kit, type V } from "./kit";
import { clamp, height, mix, summit } from "./map";
import { bench, cream, iron, railColor, type Scenery } from "./scenery";

const lineZ = -69;
const terminals = [summit.x + 4, -409];
const anchors = [
  [terminals[0], summit.y + 14.45],
  [-842, 173],
  [-721, 136],
  [-531, 78],
  [terminals[1], 42.45],
];
export const platforms = terminals.map((x, i) => ({
  x,
  z: lineZ + 7.36,
  name: i ? "Cedar Station" : "Ridge Station",
  action: i ? "Ride to Pine Ridge" : "Ride to Cedar Terrace",
  detail: i
    ? "Take the cable car above the cedar forest to Pine Ridge."
    : "Descend through the treetops to the west side of the city.",
}));
function heightAt(x: number) {
  for (let i = 1; i < anchors.length; i++) {
    const [b, y] = anchors[i];
    if (x > b) continue;
    const [a, h] = anchors[i - 1];
    const u = clamp((x - a) / (b - a));
    return mix(h, y, u) - 0.16 * (b - a) * u * (1 - u);
  }
  return anchors.at(-1)![1];
}
const red = 0xd9342b,
  blue = 0x178ca8,
  glass = 0x32648b;
function station(s: Scenery, i: number) {
  const { kit: k, city } = s;
  const x = terminals[i],
    z = lineZ,
    y = height(x, z),
    c = i === 0 ? red : blue;
  k.local(x, y, z, 0, () => {
    k.box(0, 0.009, 0.443, 15, 0.124, 12.687, 0xb9b2a4, Fx.tile);
    k.box(0, 4.715, 0, 11.429, 9.333, 8.963, cream, Fx.siding);
    k.box(0, 6.744, 0, 11.606, 2.567, 9.017, glass, Fx.glass);
    k.box(0, 9.451, 0, 15.019, 0.43, 12.728, 0x95a5ae, Fx.concrete);
    k.box(0, 9.564, 0, 15.137, 0.16, 12.891, c);
    k.box(0, 3.896, 4.523, 12.696, 0.426, 3.592, c);
    k.front(0, 4.954, 5.74, 9.37, 1.853, 0xffffff, Fx.directory + 3);
    k.box(0, 4.906, 5.381, 9.569, 1.923, 0.674, iron);
    for (const sign of [-1, 1]) {
      k.box(sign * 3.751, 1.99, 4.52, 2.14, 2.867, 0.079, iron);
      k.front(sign * 3.751, 2.043, 4.563, 2.05, 2.708, 0xffffff, Fx.shop + 3);
      k.box(sign * 6.292, 12.47, 0, 0.23, 6.374, 0.271, railColor);
      k.box(sign * 6.292, 12.003, 0, 0.435, 4.972, 0.466, blue);
      k.box(0, 10.218, sign * 6.217, 14.826, 0.972, 0.1, railColor);
      k.box(0, 10.801, sign * 6.217, 14.902, 0.267, 0.192, c);
      k.box(0, 14.966, sign * 5.823, 15.679, 0.132, 0.145, 0xffedab, Fx.lamp);
      k.box(sign * 0.686, 1.62, 4.524, 1.327, 3.11, 0.081, 0x304764, Fx.glass);
      k.box(sign * 1.462, 1.62, 4.598, 0.123, 3.395, 0.245, c);
      bench(k, 0, 9.69, sign * 0.498, sign < 0 ? Math.PI : 0);
      k.box(0, 9.689, sign * 1.521, 12, 0.046, 0.288, 0xffbc3b);
      const end = i === 0 ? -1 : 1;
      k.rod([end * 4, 12.137, sign * 4.3], [end * 4, 14.5, sign * 4.3], 0.126, railColor);
    }
    k.box(0, 3.311, 4.676, 3, 0.219, 0.128, 0xffda76, Fx.lamp);
    k.box(0, 15.546, 0, 15.839, 0.715, 13.26, c);
    k.box(0, 16, 0, 16.397, 0.221, 13.41, cream);
  });
  city.solid(x, z, 11.58, 9.12, 15.94);
  city.footprints.push({ x, z, w: 11.58, d: 9.12 });
}
function towers(s: Scenery) {
  const { kit: k, city } = s;
  for (const [x, y] of anchors.slice(1, -1)) {
    const base = height(x, lineZ);
    k.post(x, base - 1, lineZ, 1.677, 2.67, 0xa1a6ac, Fx.stone, 8);
    k.post(x, base + 1.63, lineZ, 0.876, y - base - 1.58, railColor, Fx.paint, 9, 0.477);
    k.box(x, y + 0.522, lineZ, 1.634, 0.573, 9.34, iron);
    for (const side of [-1, 1]) {
      k.rod([x, y - 4.06, lineZ], [x, y + 0.533, lineZ + side * 2.178], 0.163, railColor, Fx.paint, 6);
      k.box(x, y + 0.853, lineZ + side * 4.372, 0.456, 0.341, 0.369, red, Fx.lamp);
      for (let j = -1; j <= 1; j++) {
        const z = lineZ + side * 3.23;
        k.rod([x + j * 0.636, y + 0.2, z - 0.152], [x + j * 0.636, y + 0.2, z + 0.152], 0.283, iron, Fx.rubber, 8);
      }
    }
    city.solid(x, lineZ, 3.317, 3.317, y - base);
  }
  for (let i = 1; i < anchors.length; i++) {
    const a = anchors[i - 1][0],
      b = anchors[i][0];
    const n = 18;
    for (const side of [-1, 1]) {
      const pos = (j: number): V => {
        const x = mix(a, b, j / n);
        return [x, heightAt(x), lineZ + 3.23 * side];
      };
      for (let j = 0; j < n; j++) k.rod(pos(j), pos(j + 1), 0.061, iron, Fx.wire, 4, 0.061, false);
    }
  }
  s.flush(856);
}
function cabin(s: Scenery, c: number) {
  const k = new Kit();
  k.box(0, 1.319, 0, 4.37, 1.662, 2.67, glass, Fx.glass);
  k.box(0, 0.429, 0, 4.503, 0.936, 2.82, c);
  k.box(0, 2.383, 0, 4.497, 0.485, 2.847, c);
  k.box(0, 2.58, 0, 4.61, 0.155, 2.941, cream);
  k.box(0, 3.31, 0, 1.057, 0.132, 0.73, iron);
  for (const sign of [-1, 1]) {
    k.rod([1.627 * sign, 2.62, 0], [0.248 * sign, 3.42, 0], 0.081, iron);
    k.rod([0.389 * sign, 3.331, 0], [0.389 * sign, 4.472, 0], 0.131, railColor);
    k.box(0, 0.526, sign * 1.41, 4.5, 0.196, 0.046, cream);
    k.box(0, 2.227, sign * 1.435, 4.53, 0.071, 0.041, 0xfcd478, Fx.lamp);
    for (let j = -2; j <= 2; j++) k.box(1.092 * j, 1.542, sign * 1.343, 0.087, 1.365, 0.098, cream);
  }
  k.box(0, 4.47, 0, 1.89, 0.21, 0.542, iron);
  return s.view.mesh(k);
}
const transit = 40,
  dwell = 5,
  period = transit + dwell;
export class Cableway {
  private cars;
  private offset = 9;
  x = 0;
  y = 0;
  z = lineZ + 3.23;
  direction = 1;
  stopped = -1;
  constructor(s: Scenery) {
    towers(s);
    for (let i = 0; i < terminals.length; i++) station(s, i);
    s.flush(766);
    this.cars = [cabin(s, red), cabin(s, blue)];
  }
  board(stop: number, t: number) {
    this.offset = stop * period + dwell - 1.43 - t;
    this.tick(t);
  }
  tick(t: number) {
    const cycle = t + this.offset;
    const leg = Math.floor(cycle / period);
    const u = clamp((cycle - leg * period - dwell) / transit);
    const returning = leg % 2 !== 0;
    this.direction = returning ? -1 : 1;
    this.stopped = u === 0 ? (returning ? 1 : 0) : -1;
    const ease = 0.108;
    let distance = (u - 0.5 * ease) / (1 - ease);
    if (u < ease) distance = (u * u) / (2 * ease * (1 - ease));
    if (u > 1 - ease) distance = 1 - (1 - u) ** 2 / (2 * ease * (1 - ease));
    for (const [i, cabin] of this.cars.entries()) {
      const reverse = i === 0 ? returning : !returning;
      const x = mix(terminals[0], terminals[1], reverse ? 1 - distance : distance);
      const z = lineZ + (i ? -3.23 : 3.23);
      const y = heightAt(x) - 4.47;
      cabin.position.set(x, y, z);
      cabin.rotation.x = Math.sin(t * 1.46) * 0.009 * Math.sin(u * Math.PI);
      if (i === 0) {
        this.x = x;
        this.y = y;
        this.z = z;
      }
    }
  }
}
