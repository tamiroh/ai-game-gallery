import { raisedLetters } from "./raised-letters";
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
function board(k: Kit) {
  k.box(0, 2.008, 0.09, 2.094, 2.871, 0.14, iron, Fx.panel);
  k.front(0, 2.011, 0.176, 1.972, 2.72, 0xffe7ad);
  k.front(0, 2.396, 0.181, 1.87, 1.812, 0x417ca2);
  k.tri([-0.917, 1.495, 0.191], [0.917, 1.495, 0.191], [0.337, 2.937, 0.191], 0x174744);
  k.tri([0.1, 2.661, 0.203], [0.46, 2.627, 0.203], [0.337, 2.939, 0.203], cream);
  k.rod([-0.539, 2.798, 0.182], [-0.539, 2.798, 0.234], 0.263, 0xffba37, Fx.lamp, 14);
  k.rod([-0.732, 1.826, 0.219], [0.621, 2.678, 0.219], 0.026, cream, Fx.paint, 6);
  for (let j = -1; j <= 1; j++) {
    k.box(0.493 * j, 2.089 + 0.309 * j, 0.257, 0.123, 0.306, 0.024, cream);
    k.box(0.493 * j, 1.964 + 0.309 * j, 0.274, 0.282, 0.19, 0.083, j === 0 ? red : blue);
    k.front(0.493 * j, 1.989 + 0.309 * j, 0.327, 0.231, 0.109, cream);
  }
  raisedLetters(k, "RIDGE", 0, 1.214, 0.211, 0.193, iron, 1.292, Fx.paint);
  k.rod([-0.716, 0.849, 0.22], [0.716, 0.849, 0.22], 0.013, iron, Fx.paint, 4);
  for (let i = -2; i <= 2; i++) {
    k.rod(
      [i * 0.372, 0.849, 0.227],
      [i * 0.372, 0.849, 0.264],
      i % 2 ? 0.047 : 0.066,
      i % 2 ? iron : red,
      Fx.lacquer,
      8,
    );
  }
}
function tickets(k: Kit) {
  k.box(0, 1.619, 0.137, 1.549, 3.207, 0.411, blue, Fx.panel);
  k.box(0, 1.49, 0.349, 1.389, 2.787, 0.204, cream, Fx.panel);
  k.front(0, 2.529, 0.456, 1.197, 0.426, iron);
  raisedLetters(k, "TICKETS", 0, 2.518, 0.471, 0.14, cream, 1.115, Fx.lamp);
  k.box(0, 1.911, 0.486, 1.143, 0.797, 0.152, iron);
  k.front(0, 1.914, 0.567, 1.039, 0.703, 0x78bec0, Fx.lamp);
  for (let i = -1; i <= 1; i++)
    for (const d of [-1, 1]) {
      k.front(0.291 * i, 1.916 + d * 0.149, 0.572, 0.251, 0.23, i === d ? 0xffb231 : blue);
      k.front(0.291 * i, 1.926 + d * 0.149, 0.576, 0.171, 0.043, cream);
    }
  k.box(0, 1.194, 0.387, 1.466, 0.431, 0.586, iron, Fx.panel);
  k.front(-0.178, 1.219, 0.689, 0.598, 0.064, 0x6ae5a4, Fx.lamp);
  k.box(-0.183, 1.22, 0.772, 0.312, 0.029, 0.187, cream, Fx.paint, -0.126);
  k.rod([0.421, 1.217, 0.676], [0.421, 1.217, 0.743], 0.127, 0xbc9e79, Fx.chrome, 11);
  k.box(0, 0.521, 0.47, 0.76, 0.211, 0.132, iron);
}
function landing(k: Kit, c: number) {
  for (const sign of [-1, 1]) {
    k.local(sign * 5.756, 0, 0, sign * Math.PI * 0.5, () => {
      k.box(0, 1.11, 0, 8.981, 2.303, 0.233, c, Fx.brick);
      k.box(0, 2.248, 0.061, 9.221, 0.283, 0.417, iron);
      k.box(0, 4.974, 0.061, 9.221, 0.489, 0.412, c, Fx.panel);
      for (let i = -3; i <= 3; i++) {
        k.box(i * 1.297, 3.561, 0.079, 1.207, 2.223, 0.096, iron);
        k.front(i * 1.297, 3.562, 0.131, 1.071, 2.058, glass, Fx.glass);
        k.box(i * 1.297, 3.997, 0.151, 1.187, 0.081, 0.067, cream);
        k.box(i * 1.297, 6.886, 0.037, 0.113, 2.893, 0.219, iron);
      }
      k.box(0, 8.211, 0.046, 9.181, 0.279, 0.388, c, Fx.lacquer);
      for (let i = -1; i <= 1; i++) {
        k.rod([3.108 * i - 1.416, 9.211, 0.138], [3.108 * i - 1.416, 9.463, 1.761], 0.113, iron);
        k.rod([3.108 * i - 1.416, 8.227, 0.134], [3.108 * i - 1.416, 9.476, 1.633], 0.074, c);
      }
    });
    for (let i = -3; i <= 3; i++) k.box(i * 2.132, 10.357, sign * 6.246, 0.12, 1.152, 0.262, cream);
    k.box(0, 10.272, sign * 6.316, 14.992, 0.236, 0.073, c);
    k.box(0, 10.861, sign * 6.324, 15.084, 0.037, 0.131, 0xffbd50, Fx.lamp);
    for (let i = -3; i <= 3; i++) k.box(i * 2.23, 16.113, sign * 2.838, 0.086, 0.077, 5.611, railColor);
    k.box(0, 15.103, sign * 6.637, 15.821, 0.126, 0.211, c);
    k.box(0, 15.383, sign * 6.637, 15.819, 0.138, 0.171, cream);
    k.rod([sign * 6.292, 13.714, 0], [sign * 6.292, 15.236, 2.536], 0.128, c, Fx.lacquer);
    k.rod([sign * 6.292, 13.714, 0], [sign * 6.292, 15.236, -2.536], 0.128, c, Fx.lacquer);
  }
  k.local(0, 0, -4.562, Math.PI, () => {
    k.box(0, 0.574, 0.021, 11.714, 1.319, 0.257, c, Fx.brick);
    k.box(0, 3.819, 0.029, 11.664, 1.375, 0.271, c, Fx.panel);
    k.box(0, 5.313, 0.022, 11.784, 0.347, 0.427, cream, Fx.panel);
    for (let i = -3; i <= 3; i++) {
      k.front(i * 1.574, 2.216, 0.014, 1.371, 1.711, glass, Fx.glass);
      k.box(i * 1.574, 6.872, 0.011, 0.131, 2.631, 0.113, cream);
    }
    k.box(0, 4.066, 0.196, 8.49, 1.228, 0.166, iron);
    raisedLetters(k, "CABLE CAR", 0, 4.051, 0.316, 0.62, cream, 1.194, Fx.lamp);
  });
}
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
    if (i === 0) {
      k.front(0, 4.954, 5.74, 9.37, 1.853, 0xffffff, Fx.directory + 3);
      k.box(0, 4.906, 5.381, 9.569, 1.923, 0.674, iron);
    }
    landing(k, c);
    for (const sign of [-1, 1]) {
      k.local(sign * 3.751, 0, 4.513, 0, () => (sign < 0 ? board(k) : tickets(k)));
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
