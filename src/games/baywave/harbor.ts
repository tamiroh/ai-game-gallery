import * as T from "three";
import { boatyard } from "./yachts";
import { festival } from "./fair";
import { type Fleet } from "./water";
import { freighter } from "./coast";
import { Fx, Kit, pick, tone, type V } from "./kit";
import { dice, span, TAU, wheel, wheelAngle, wheelRadius } from "./map";
import { bench, cream, iron, palm, wood, type Scenery } from "./scenery";

const crimson = 0xe73840;
const ivory = 0xfaf3db;
const colors = [0xf94261, 0xff8d34, 0xffcc4c, 0x39d8a4, 0x3eb6fb, 0x8866fd, 0xf458bb];
const carts = 28;
const hub = 37.66;
const omega = TAU / 57;
export function wheelSeat(angle: number) {
  const x = Math.cos(angle) * wheelRadius;
  return {
    x: wheel.x + x * Math.cos(wheelAngle),
    y: hub + Math.sin(angle) * wheelRadius - 2.081,
    z: wheel.z - x * Math.sin(wheelAngle),
  };
}
export const nearestCabin = (time: number) => Math.round(((-Math.PI * 0.5 - time * omega) * carts) / TAU);
export const cabinAt = (id: number, t: number) => wheelSeat(t * omega + (id * TAU) / carts);
function pier(s: Scenery) {
  const { kit: k, city } = s;
  const w = wheel.x,
    z = wheel.z;
  k.local(w, 0, z, wheelAngle, () => {
    for (const side of [-1, 1]) {
      for (const sign of [-1, 1]) {
        k.rod([sign * 14, 0.14, 7.54 * side], [0, hub, 4 * side], 1.27, ivory, Fx.paint, 8, 0.63);
        k.rod([sign * 14, 0.14, 8.29 * side], [0, hub, 4.54 * side], 0.372, crimson, Fx.lamp, 7, 0.214);
        k.box(sign * 14, 1.14, 7.54 * side, 3.17, 2.28, 3.17, 0x9b5263, Fx.stone);
      }
      for (const y of [7.62, 11.45, 15.28]) {
        k.box(0, y, side * (7.54 - y * 0.094), 28 - y * 0.725, 0.523, 0.64, crimson);
      }
      k.rod([0, hub, side * 3.41], [0, hub, side * 5.27], 4.937, crimson, Fx.paint, 24);
      k.rod([0, hub, side * 5.33], [0, hub, side * 5.44], 4.408, 0xffcb4b, Fx.lamp, 24);
      k.rod([0, hub, side * 5.45], [0, hub, side * 5.5], 3.9, 0x175879, Fx.paint, 24);
      k.local(0, hub, side * 5.55, side === 1 ? 0 : Math.PI, () => {
        k.front(0, 0, 0, 6.04, 3.32, 0xffffff, Fx.sign + 30);
      });
    }
    k.box(0, 1.14, 0, 13.1, 2.28, 13.81, 0xffdd98);
    k.box(0, 2.22, 0, 13.5, 0.21, 14.26, wood, Fx.deck);
    for (let j = 0; j < 10; j++)
      k.box(0, 0.112 + j * 0.111, 10.45 - j * 0.344, 6.41, 0.224 + j * 0.222, 0.42, 0xbaa693);
    k.box(0, 7.676, 6.63, 18.4, 0.277, 3.189, crimson);
    k.front(0, 6.869, 8.25, 8.231, 1.562, 0xffffff, Fx.sign + 30);
    for (const side of [-1, 1]) {
      k.post(side * 6.74, 0, 7.22, 0.175, 7.681, ivory);
    }
  });
  city.solid(w, z, 15, 14, 3);
  for (const sign of [-1, 1])
    for (const side of [-1, 1]) {
      city.solid(
        w + sign * 14 * Math.cos(wheelAngle) + 7.54 * side * Math.sin(wheelAngle),
        z - sign * 14 * Math.sin(wheelAngle) + 7.54 * side * Math.cos(wheelAngle),
        3.17,
        3.17,
        3.1,
      );
    }
  for (const x of [142, 240]) {
    for (const z of [59, 89, 117]) {
      palm(k, x, z, 7.5, x + z);
      city.solid(x, z, 0.51, 0.51, 7.5);
      bench(k, x + 2, 0.01, z + 1);
      city.solid(x + 2, z + 1, 2.39, 0.77, 1.02);
    }
  }
  for (let j = 0; j < 4; j++) {
    const x = 151 + j * 26;
    const color = colors[j];
    k.box(x, 1.343, 126, 5.43, 2.686, 4.7, color);
    k.box(x, 2.8, 126, 6.731, 0.296, 5.93, ivory);
    k.front(x, 1.64, 128.37, 4.36, 1.394, 0x472643);
    k.local(x, 1.69, 123.62, Math.PI, () => k.front(0, 0, 0, 4.46, 1.46, 0xffffff, Fx.shop + (j % 3)));
    k.rod([x, 2.94, 126], [x, 5.18, 126], 3.26, color, Fx.paint, 8, 0.094);
    k.post(x, 5.16, 126, 0.045, 1.56, iron);
    k.box(x + 0.624, 6.32, 126, 1.34, 0.75, 0.053, 0xffac31, Fx.lamp);
    city.solid(x, 126, 5.43, 4.7, 3.89);
  }
  for (let j = 0; j < 2; j++) {
    const px = 204 + j * 21;
    for (const zz of [59, 70]) {
      k.post(px, 0, zz, 0.113, 3.62, cream);
      k.post(px, 3.481, zz, 2.94, 0.932, colors[j * 2], Fx.paint, 10, 0.253);
      k.post(px, 1.15, zz, 1.17, 0.147, wood, Fx.deck);
      city.solid(px, zz, 1.98, 1.98, 1.13);
      for (let o = 0; o < 4; o++) {
        const x = px + 1.8 * Math.sin(o * 1.57),
          z = zz + 1.8 * Math.cos(o * 1.57);
        k.post(x, 0, z, 0.107, 0.61, iron);
        k.post(x, 0.61, z, 0.413, 0.097, ivory);
      }
    }
  }
  s.flush();
  const root = new T.Group(),
    spin = new T.Group();
  root.position.set(w, hub, z);
  root.rotation.y = wheelAngle;
  s.view.scene.add(root);
  root.add(spin);
  const r = new Kit();
  const parts: T.Mesh[] = [];
  const ring = (t: number, rad: number, side: number): V => [Math.cos(t) * rad, Math.sin(t) * rad, side];
  for (let j = 0; j < carts; j++) {
    const a = (j * TAU) / carts,
      b = ((j + 1) * TAU) / carts;
    const tint = colors[j % colors.length];
    for (const side of [-1, 1]) {
      const d = side * 1.72;
      for (const radius of [wheelRadius, wheelRadius - 2.29]) {
        r.rod(ring(a, radius, d), ring(b, radius, d), 0.194, ivory, Fx.paint, 5, 0.194, false);
        r.rod(ring(a, radius, d * 1.17), ring(b, radius, d * 1.17), 0.122, tint, Fx.lamp, 5, 0.122, false);
      }
      r.rod(ring(a, 2, d), ring(a, wheelRadius, d), 0.104, ivory, Fx.paint, 5, 0.104, false);
      r.rod(ring(a, 3, d), ring(b, wheelRadius - 2.29, d), 0.067, crimson, Fx.paint, 4, 0.067, false);
      r.rod(ring(a, wheelRadius - 2.29, d), ring(b, wheelRadius, d), 0.099, crimson, Fx.paint, 4, 0.099, false);
      if (j % 2 === 1)
        r.rod(ring(a, 6, d * 1.09), ring(a, wheelRadius - 3, d * 1.09), 0.084, 0xffda66, Fx.lamp, 4, 0.084, false);
    }
    r.rod(ring(a, wheelRadius, -2.1), ring(a, wheelRadius, 2.1), 0.184, ivory, Fx.paint, 6);
    const cabin = new Kit();
    cabin.post(0, -1.21, 0, 0.181, 1.19, iron, Fx.paint, 6);
    cabin.oval(0, -1.26, 0, 3.54, 0.91, 3.1, tint, Fx.paint, 10, 5);
    cabin.oval(0, -3.37, 0, 3.28, 1.241, 2.883, tint, Fx.paint, 10, 5, 0, 0, 0, 0.69);
    cabin.oval(0, -2.28, 0, 3.13, 2.35, 2.69, 0x5f8f9f, Fx.glass, 10, 6, 0, 0, 0, 0.65);
    for (const side of [-1, 1])
      for (const sign of [-1, 1]) cabin.box(side * 0.968, -2.27, sign * 1.134, 0.135, 1.83, 0.124, ivory);
    cabin.post(0, -1.546, 0, 1.51, 0.131, 0xffd683, Fx.lamp, 10);
    parts.push(s.view.mesh(cabin, root));
  }
  s.view.mesh(r, spin);
  return (t: number, aboard?: number) => {
    spin.rotation.z = t * omega;
    const hidden = aboard === undefined ? -1 : ((aboard % carts) + carts) % carts;
    for (let i = 0; i < carts; i++) {
      parts[i].position.set(...ring(t * omega + (i * TAU) / carts, wheelRadius, 0));
      parts[i].visible = i !== hidden;
    }
  };
}
function docks(s: Scenery) {
  const { kit: k, city } = s;
  const paint = [0x3185a2, 0xd45e41, 0x4c9f88, 0xdea84d, 0x445284];
  for (let i = 0; i < 6; i++) {
    const x = 289 + i * 15.5;
    const z = 58 + (i % 2) * 11;
    const layers = (i % 3) + 1;
    for (let j = 0; j < layers; j++) {
      const col = paint[(i + j) % paint.length];
      k.box(x, 1.46 + j * 2.94, z, 11.77, 2.925, 3.889, col);
      for (let n = 0; n < 24; n++)
        k.box(x - 5.56 + n * 0.48, 1.43 + j * 2.94, z + 1.949, 0.12, 2.58, 0.116, tone(col, 0.869));
      k.front(x, 1.45 + j * 2.94, z + 2.04, 4.44, 1.62, 0xffffff, Fx.poster + 15 + i);
    }
    city.solid(x, z, 11.82, 3.941, 2.94 * layers);
  }
  for (const x of [294, 371]) {
    const z = 87;
    for (const side of [-1, 1]) {
      for (const sign of [-1, 1]) {
        k.rod([x + sign * 6, 0, z + side * 8], [x + sign * 3.82, 16.83, z + side * 4], 0.774, crimson, Fx.paint, 5);
        city.solid(x + sign * 6, z + side * 8, 1.71, 1.71, 6);
      }
      k.box(x + side * 3.82, 17.966, z + 8, 1.328, 2.13, 53.652, crimson);
      k.box(x + side * 3.82, 25.7, z - 3.192, 1.31, 15.34, 1.39, crimson);
      k.rod([x + side * 3.82, 33.31, z - 3], [x + side * 3.82, 19.01, z + 34.16], 0.132, iron, Fx.paint, 5);
      k.rod([x + side * 3.82, 33.31, z - 3], [x + side * 3.82, 19.01, z - 16.47], 0.132, iron, Fx.paint, 5);
      k.post(x + side * 3.82, 33.31, z - 3.192, 0.274, 0.49, 0xff4231, Fx.neon);
      k.rod([x + side * 1.81, 18, z + 21], [x + side * 1.81, 6.77, z + 21], 0.068, iron, Fx.paint, 5);
    }
    k.box(x, 18, z + 21, 10, 2.71, 4.36, crimson);
    k.box(x, 6.344, z + 21, 6.71, 1.32, 3.34, 0xffcb48);
    k.box(x, 21, z - 8, 9, 5.37, 7.47, ivory);
    k.front(x, 21, z - 4.22, 8.11, 2.21, 0x7395b3, Fx.glass);
  }
  k.box(334, 2.27, 99, 15.24, 4.51, 5.123, 0x277c94);
  k.box(334, 4.612, 99, 16.44, 0.369, 6.5, ivory);
  k.local(334, 2.8, 96.32, Math.PI, () => k.front(0, 0, 0, 10.241, 3.14, 0xffffff, Fx.sign + 31));
  city.solid(334, 99, 15.3, 5.2, 4.61);
}
function beacon(s: Scenery) {
  const { kit: k, city } = s;
  const x = 140,
    z = 324;
  for (let j = 0; j < 6; j++) {
    k.post(x, j * 4, z, 5.72 - 0.51 * j, 4, j % 2 === 0 ? crimson : ivory, Fx.paint, 24, 5.72 - 0.51 * (j + 1));
    k.front(x, j * 4 + 2, z + 5.62 - 0.51 * j, 1.063, 1.633, 0x473651);
  }
  k.post(x, 24, z, 4.15, 0.68, iron, Fx.paint, 20);
  k.post(x, 24.62, z, 2.27, 3.71, 0xffc965, Fx.neon, 20);
  for (let i = 0; i < 12; i++) {
    const t = (TAU * i) / 12;
    k.post(x + 2.33 * Math.cos(t), 24.54, z + 2.33 * Math.sin(t), 0.121, 3.76, iron, Fx.paint, 5);
    k.post(x + 3.93 * Math.cos(t), 24.48, z + 3.93 * Math.sin(t), 0.081, 1.284, iron, Fx.paint, 5);
    k.rod(
      [x + 3.93 * Math.cos(t), 25.716, z + 3.93 * Math.sin(t)],
      [x + 3.93 * Math.cos(t + TAU / 12), 25.716, z + 3.93 * Math.sin(t + TAU / 12)],
      0.093,
      iron,
      Fx.paint,
      5,
    );
  }
  k.post(x, 28.27, z, 3.72, 2.67, crimson, Fx.paint, 20, 0.291);
  k.post(x, 30.817, z, 0.108, 2.912, iron);
  k.post(x, 33.667, z, 0.263, 0.379, crimson, Fx.neon);
  city.solid(x, z, 10.55, 10.52, 31.3);
  for (let i = 0; i < 9; i++) {
    const xx = 15.5 + i * 12;
    for (const side of [-1, 1]) {
      const zz = 330 + side * 8.583;
      k.post(xx, 0, zz, 0.11, 3.49, iron);
      k.post(xx, 3.396, zz, 0.27, 0.626, 0xffd178, Fx.lamp);
      k.post(xx, 4.02, zz, 0.428, 0.416, iron, Fx.paint, 7, 0.059);
      city.solid(xx, zz, 0.212, 0.212, 3.61);
    }
  }
  const spin = new T.Group();
  const beam = new T.Mesh(
    new T.ConeGeometry(5.63, 98, 21, 1, true),
    new T.ShaderMaterial({
      uniforms: s.view.light,
      transparent: true,
      depthWrite: false,
      side: T.DoubleSide,
      blending: T.AdditiveBlending,
      vertexShader: `varying vec2 st;
    void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `uniform float dark;varying vec2 st;
    void main(){gl_FragColor=vec4(1.,.776,.32,dark*st.y*st.y*.18);}`,
    }),
  );
  beam.rotation.z = Math.PI / 2;
  beam.position.x = 49;
  spin.position.set(x, 26.72, z);
  spin.add(beam);
  s.view.scene.add(spin);
  return (time: number) => {
    spin.rotation.y = time * 0.517;
  };
}
export function ship(k: Kit, length: number, c: number, sail = false) {
  const l = length,
    w = l * 0.303;
  k.oval(0, 0.036, 0, l, l * 0.25, w, c, Fx.paint, 15, 7, 0, 0, 0, 0.742);
  k.box(0, l * 0.097, 0, l * 0.812, l * 0.084, w * 0.911, ivory);
  k.box(-l * 0.177, l * 0.15, 0, l * 0.334, l * 0.131, w * 0.847, ivory);
  for (let n = 0; n < 4; n++) {
    k.box(-l * (0.308 - 0.084 * n), l * 0.171, 0, l * 0.062, l * 0.068, w * 0.86, 0x326492, Fx.glass);
  }
  if (sail) {
    k.post(0, 0.05, 0, 0.081, l * 1.16, iron, Fx.paint, 5);
    for (const side of [-1, 1]) {
      const a: V = [0, l * 1.119, 0],
        b: V = [l * 0.484 * side, l * 0.24, 0],
        d: V = [0, l * 0.242, 0];
      k.tri(a, b, d, side > 0 ? ivory : c);
      k.tri(d, b, a, side > 0 ? ivory : c);
    }
  } else {
    k.box(-l * 0.189, l * 0.234, 0, l * 0.407, l * 0.032, w * 1.031, c);
    k.post(-l * 0.159, l * 0.235, 0, l * 0.018, l * 0.127, iron);
    k.post(-l * 0.159, l * 0.355, 0, l * 0.021, l * 0.029, 0xffcc77, Fx.neon);
  }
}
function coast(s: Scenery) {
  const r = dice(1331),
    k = s.kit;
  for (let layer = 0; layer < 3; layer++) {
    const count = 639;
    const color = [0x365455, 0x394c73, 0x415987][layer];
    let prior: V[] = [];
    for (let band = 0; band <= 7; band++) {
      const strip: V[] = [];
      const t = band / 7;
      for (let i = 0; i < count; i++) {
        const a = ((i + 0.19 * r() + 0.38 * (band % 2)) * TAU) / count;
        const u = a + 0.007 * Math.sin(a * 27 + 3 * t) + 0.021 * layer;
        const range =
          0.52 +
          0.14 * Math.sin(7 * u + 3 * layer) +
          0.156 * Math.sin(16 * u + 4 * layer) +
          0.078 * Math.cos(35 * u) +
          0.026 * Math.sin(72 * u);
        const peak = layer === 2 ? 177 * Math.pow(Math.max(0, Math.cos(a - 3.519)), 69) : 0;
        const h = (range * (57 + layer * 54) + peak) * t ** 1.41 + (r() - 0.51) * t * 8 - 4;
        const east = Math.sin(a),
          south = Math.cos(a);
        const maxX = east >= 0 ? 3891 : 1474;
        const maxZ = south >= 0 ? 2576 : 2198;
        const coastRange = 1 / ((east / maxX) ** 10 + (south / maxZ) ** 10) ** 0.1;
        const radius = coastRange + layer * 143;
        const rad = radius + 177 * t + 28 * Math.sin(a * 9 + layer) + 11 * Math.sin(21 * a) + r() * 7;
        strip.push([Math.sin(a) * rad, h, Math.cos(a) * rad]);
      }
      if (band > 0) {
        for (let i = 0; i < count; i++) {
          const j = (i + 1) % count;
          k.tri(prior[i], strip[i], strip[j], color, Fx.mountain);
          k.tri(prior[i], strip[j], prior[j], color, Fx.mountain);
        }
      }
      prior = strip;
    }
  }
  s.flush();
  const { left, right, deck, z } = span;
  const center = (left + right) / 2,
    width = right - left;
  const towers = [68, 373];
  k.box(center, deck - 1.26, z, width, 2.412, 24.066, 0x7a5160);
  for (const side of [-1, 1]) {
    const zz = z + side * 9.666;
    k.box(center, deck - 0.362, zz + side * 2.37, width, 0.689, 0.338, crimson);
    k.box(center, deck - 2.19, zz + side * 2.37, width, 0.322, 0.32, ivory);
    k.box(center, deck + 0.73, zz + side * 2.12, width, 0.169, 0.141, ivory);
    k.box(center, deck + 1.14, zz + side * 2.12, width, 0.175, 0.159, crimson);
    k.box(center, deck + 0.309, zz + side * 2.12, width, 0.117, 0.137, ivory);
    for (let i = 0; i <= 156; i++) {
      const x = left + (width * i) / 156;
      k.box(x, deck + 0.533, zz + side * 2.12, 0.142, 1.26, 0.17, ivory);
      if (i % 9 === 4) {
        k.post(x, deck, z + side * 7.236, 0.133, 8.26, iron);
        s.view.lamps.lamp(x, z + side * 5.517, 19.53, 0xffb764, 0.979);
        k.rod([x, deck + 7.777, z + side * 7.236], [x, deck + 8.577, z + side * 5.517], 0.07, iron);
        k.box(x, deck + 8.522, z + side * 5.357, 0.514, 0.216, 1.281, 0xffc762, Fx.lamp);
        s.city.solid(x, z + side * 7.236, 0.27, 0.27, 8);
      }
    }
    for (const x of [left, right]) {
      k.box(x, deck + 2.89, zz, 2.38, 6.371, 1.814, 0xd34b39);
      k.box(x, deck + 6.066, zz, 2.636, 0.57, 1.951, ivory);
      k.post(x, deck + 6.367, zz, 0.245, 0.462, 0xff833a, Fx.lamp);
      s.city.solid(x, zz, 2.38, 1.814, 6.64);
    }
    for (const x of towers) {
      k.box(x, 47, zz, 6.717, 102, 4.038, ivory);
      k.box(x, 97.878, zz, 6.84, 0.925, 4.328, crimson, Fx.neon);
      k.box(x, 18.72, zz, 8.677, 6.219, 5.241, crimson);
      for (const q of [-1, 1]) k.box(x, 59.548, zz + q * 1.824, 0.879, 76.79, 0.567, 0xffb441, Fx.lamp);
      s.city.solid(x, zz, 6.76, 4.092, 78);
    }
    for (let part = 0; part < 3; part++) {
      const start = part === 0 ? left : towers[part - 1],
        end = part === 2 ? right : towers[part];
      const steps = part === 1 ? 38 : 23;
      const curve = (t: number): V => {
        const angle = part === 1 ? 2 * t - 1 : part === 0 ? t : 1 - t;
        return [start + (end - start) * t, deck + 5.7 + 63.244 * angle ** 2, zz];
      };
      for (let j = 0; j < steps; j++) {
        const p = curve(j / steps),
          q = curve((j + 1) / steps);
        k.rod(p, q, 0.577, ivory, Fx.paint, 7, 0.577, false);
        k.rod([p[0], deck, zz], p, 0.138, ivory, Fx.paint, 5, 0.138, false);
        k.rod([p[0], p[1] + 0.56, zz], [q[0], q[1] + 0.56, zz], 0.133, 0xffcc66, Fx.lamp, 5, 0.133, false);
        k.post(p[0], deck, zz, 0.266, 0.94, 0xcc4227, Fx.paint, 6);
        s.city.solid(p[0], zz, 0.398, 0.398, p[1] - deck);
      }
    }
  }
  for (const x of towers) {
    for (const y of [15, 39.68, 80.4, 91.48]) k.box(x, y, z, 5.69, 3.161, 20.13, ivory);
    k.box(x, 41.678, z, 5.137, 0.281, 17.519, 0xffd37a, Fx.lamp);
    k.box(x, 2.16, z, 16.263, 13.55, 27.2, 0x686f84, Fx.stone);
    for (const side of [-1, 1]) {
      k.rod([x, 41.13, z + side * 8.367], [x, 51.78, z], 0.81, ivory, Fx.paint, 6);
      k.rod([x, 78.91, z + side * 8.367], [x, 66.67, z], 0.81, ivory, Fx.paint, 6);
    }
  }
  s.flush();
}
export function harbor(s: Scenery, fleet: Fleet) {
  coast(s);
  docks(s);
  festival(s);
  const turn = pier(s);
  const rotate = beacon(s);
  const r = dice(19324);
  const shipwright = boatyard(s);
  const boats = fleet.map(({ size, sails, cargo }, index) => {
    if (!cargo) return shipwright(pick(r, [0xe44b39, 0x21528a, 0xfba947, 0x218072]), sails, size, index);
    const k = new Kit();
    freighter(k, index);
    return s.view.mesh(k);
  });
  return (t: number, cabin?: number) => {
    turn(t, cabin);
    rotate(t);
    boats.forEach((mesh, i) => {
      const { x, z, yaw } = fleet[i];
      const eye = s.view.camera.position;
      mesh.visible = (x - eye.x) ** 2 + (z - eye.z) ** 2 < (fleet[i].cargo ? 1137 : 596) ** 2;
      if (!mesh.visible) return;
      mesh.position.set(x, -1.819 + Math.sin(t * 0.8 + i) * 0.113, z);
      mesh.rotation.y = yaw;
      mesh.rotation.z = Math.sin(t * 0.8 + i * 6.71) * (fleet[i].cargo ? 0.008 : 0.027);
      mesh.rotation.x = fleet[i].sails ? 0.031 * Math.cos(t * 1.341 + i * 2.69) + 0.051 : 0;
    });
  };
}
