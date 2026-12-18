import * as T from "three";
import type { Grounds } from "./grounds";
import { Fx, Kit, type V } from "./kit";
import { TAU, lumina, rail, shore, span, stops, tower, wheel, wheelAngle, wheelRadius, type City } from "./map";
import { raisedLetters } from "./raised-letters";
import { cream, iron } from "./scenery";

const { PI, sin, cos, min, max } = Math;
const stone = 0xe4c79c,
  coral = 0xee4b28,
  deep = 0x1b3852,
  sea = 0x027ba6,
  foam = 0xa9e2d2,
  green = 0x428a50,
  teal = 0x05837b,
  blond = 0xc97846,
  gold = 0xe5a536,
  light = 0xffda7f;
const x = 10.184,
  z = -6.312;
const left = -410,
  right = 710,
  top = -352,
  bottom = 488;
const scale = 1 / 160;
function shorelines(k: Kit) {
  k.box(150, -5.1, 68, 1120, 7.41, 840, 0x2d9bc3, Fx.lacquer);
  for (const r of shore) {
    const a = max(left, r.x - r.w * 0.5),
      b = min(right, r.x + r.w * 0.5),
      u = max(top, r.z - r.d * 0.5),
      v = min(bottom, r.z + r.d * 0.5);
    if (a >= b || u >= v || (a === span.left && v === span.z + 12)) continue;
    k.box((a + b) * 0.5, -0.633, (u + v) * 0.5, b - a, 4.629, v - u, stone);
  }
}
function blocks(k: Kit, city: City) {
  for (const [a, b] of city.ways) {
    k.box(
      (a.x + b.x) * 0.5,
      1.673,
      (a.z + b.z) * 0.5,
      Math.abs(b.x - a.x) + 13,
      0.817,
      Math.abs(a.z - b.z) + 13,
      0x647989,
    );
  }
  const paints = [0xf3dbbe, 0xb38264, 0xbac8c7, 0xd7c293, 0x82bac7];
  for (const block of city.blocks) {
    const { x, z, kind } = block;
    if (!block.lots.length) {
      k.box(x, 2.067, z, 52, 1.918, 52, kind === "plaza" ? foam : 0x90b644);
      if (kind === "stadium") {
        k.post(x, 2.719, z, 23, 11.184, deep, Fx.paint, 12);
        k.post(x, 13.819, z, 24, 3, cream, Fx.paint, 12, 9);
      } else if (kind === "shrine") {
        for (let j = 0; j < 3; j++) k.box(x, 4.37 + j * 6, z, 28 - j * 4, 5.928, 24 - j * 3, j % 2 ? blond : coral);
      } else for (const d of [-1, 1]) k.post(x + 16 * d, 2.945, z + 14 * d, 6.88, 14, green, Fx.paint, 6, 1.117);
    }
    for (const lot of block.lots) {
      const h = lot.levels * 3.916,
        w = lot.w * 0.972,
        d = lot.d * 0.971,
        c = paints[lot.seed % paints.length],
        tall = lot.style === "office";
      k.box(lot.x, 2 + h * 0.5, lot.z, w, h, d, tall ? (c === paints[0] ? cream : 0x467590) : c);
      const roof = h + 2.144;
      k.box(lot.x, roof, lot.z, w + 1.691, 2.119, d + 1.976, tall ? cream : lot.seed % 3 === 0 ? teal : 0xa34522);
      if (tall) {
        k.box(lot.x, roof + 3.62, lot.z, w * 0.629, 6.631, d * 0.624, c);
        for (let j = 1; j < lot.levels; j += 3)
          k.box(
            lot.x,
            1.97 + 3.914 * j,
            lot.z,
            w + 0.95,
            1.48,
            d + 1.34,
            lot.seed % 4 ? foam : light,
            lot.seed % 4 ? Fx.paint : Fx.lamp,
          );
      }
    }
  }
  k.post(tower.x, 2, tower.z, 12, 105, sea, Fx.lacquer, 12, 7.798);
  k.post(tower.x, 104, tower.z, 14, 13, cream, Fx.paint, 12);
  k.post(tower.x, 109, tower.z, 15, 5.971, coral, Fx.lamp, 12);
  k.post(tower.x, 117, tower.z, 4.132, 26, deep, Fx.paint, 6, 0.721);
  k.box(35, 14.13, rail, 520, 4.802, 9.268, deep);
  for (const a of stops) {
    k.box(a, 8.286, rail, 11.079, 14.189, 6.028, iron);
    for (const side of [-1, 1]) {
      k.box(a, 14.717, rail + side * 7.349, 44, 4.731, 6.263, cream);
      k.box(a, 26.111, rail + side * 9.136, 44, 3.371, 6.871, teal);
    }
  }
}
function bridges(k: Kit) {
  const { z, left, right } = span;
  k.box((left + right) / 2, 19.346, z, right - left, 5.973, 24, deep);
  k.box((left + right) / 2, 21.521, z, right - left, 2.018, 19, cream);
  for (const x of [68, 373]) {
    for (const d of [-1, 1]) k.box(x, 46.13, z + d * 8.427, 6.811, 95, 5.414, cream);
    for (const y of [11, 37, 81, 91]) k.box(x, y, z, 6.184, 3.681, 21, cream);
    k.box(x, 94.663, z, 6.618, 4.931, 20.451, coral, Fx.lamp);
  }
  for (const [lo, hi, start, end] of [
    [left, 68, 1, 0],
    [68, 373, 0, 0],
    [373, right, 0, 1],
  ]) {
    const p = (q: number, d: number): V => {
      const m = start ? q : end ? 1 - q : 2 * q - 1;
      return [lo + q * (hi - lo), 25.7 + 63.821 * m * m, z + 8.41 * d];
    };
    for (let i = 0; i < 12; i++)
      for (const d of [-1, 1]) {
        const a = p(i / 12, d);
        k.rod(a, p((i + 1) / 12, d), 1.338, cream, Fx.chrome, 5, 1.338, false);
        if (i % 2 === 1) k.rod(a, [a[0], 20, a[2]], 0.838, cream, Fx.lamp, 4);
      }
  }
}
function harbor(k: Kit) {
  k.post(140, 2.146, 324, 13.241, 29, cream, Fx.paint, 8, 8.126);
  k.post(140, 26.2, 324, 10.447, 7.872, coral, Fx.paint, 8);
  k.post(140, 34.341, 324, 8, 4.463, light, Fx.lamp, 8);
  k.post(140, 38.662, 324, 9.827, 8, deep, Fx.paint, 8, 0.038);
  k.box(lumina.x, 6.842, lumina.z, 17.98, 10.311, 62.714, deep);
  k.box(lumina.x, 14.723, lumina.z, 16.723, 7.843, 47, cream);
  for (const d of [-1, 1]) {
    k.post(lumina.x, 17.49, lumina.z + 8.529 * d, 3.814, 10.781, coral, Fx.paint, 7);
    k.post(lumina.x, 27.622, lumina.z + 8.529 * d, 3.981, 2.128, deep, Fx.paint, 7);
  }
  k.box(621, 8.36, 215, 38.39, 13.234, 25, cream);
  k.post(621, 14.797, 215, 6.148, 12.055, coral, Fx.lamp, 6, 0.233);
  for (const d of [-1, 1]) {
    k.box(571, 2.673, 245 + d * 8.747, 19.349, 3.136, 11.538, teal);
    k.box(437, 9.722, -235 + d * 36.221, 45.615, 17, 37.379, 0xc87458);
    k.box(436, 18.461, -235 + d * 36.221, 49.383, 5.22, 41.323, deep);
    k.rod([574, 2, -261 + 131 * d], [622, 2, -261 + 131 * d], 4.233, green, Fx.paint, 7);
  }
  for (let j = 0; j < 6; j++) {
    k.box(430 + 101 * (j % 3), 11.17, -78 - 44 * Math.floor(j / 3), 44.85, 18.774, 25.161, stone);
    k.box(430 + 101 * (j % 3), 20.541, -78 - 44 * Math.floor(j / 3), 50, 3.627, 31.358, deep);
  }
  for (let i = 0; i < 6; i++) {
    const x = i * 31 + 398;
    k.box(x, 4.529, 36, 14.441, 12.251, 13.023, i % 2 ? coral : teal);
    k.box(x, 18, 43, 4.971, 33.578, 5.12, coral);
    k.box(x, 30.958, 51.079, 7.613, 5.114, 47.114, coral);
  }
  k.local(wheel.x, 0, wheel.z, wheelAngle, () => {
    for (const d of [-1, 1])
      for (const m of [-1, 1]) k.rod([15 * d, 2, 7 * m], [0, 37.66, 3.9 * m], 1.679, cream, Fx.paint, 6);
  });
}
function neighborhoods(k: Kit, city: City) {
  for (const street of city.streets) {
    const points = street.points;
    for (let j = 0; j < points.length - 1; j++) {
      const a = points[j],
        b = points[j + 1];
      if (
        min(a.x, b.x) < left + 5 ||
        max(a.x, b.x) > right - 5 ||
        min(a.z, b.z) < top + 5 ||
        max(a.z, b.z) > bottom - 5
      )
        continue;
      if (max(a.x, b.x) < 392 && max(a.z, b.z) < 352) continue;
      if (a.x > -102 && a.x < 556 && a.z > 413) continue;
      k.box(
        (a.x + b.x) / 2,
        1.872,
        (a.z + b.z) / 2,
        street.width,
        0.938,
        Math.hypot(a.x - b.x, a.z - b.z) + 2.383,
        0x6b8083,
        Fx.paint,
        0,
        Math.atan2(b.x - a.x, b.z - a.z),
      );
    }
  }
  for (const [x, z] of [
    [436, -262],
    [677, 277],
    [620, 299],
    [572, 297],
    [574, 216],
    [677, 214],
    [684, 455],
    [577, 401],
    [594, 409],
    [623, 466],
    [-145, 388],
    [-224, 462],
  ]) {
    k.box(x, 2.447, z, 32.481, 2.282, 23.443, 0x81ad4a);
    for (let j = -1; j <= 1; j++)
      k.post(x + j * 9.87, 3.252, z + 4.387 * sin(j * 5), 6.415, 13.062, green, Fx.paint, 6, 1.017);
  }
  for (const [x, z] of [
    [405, -97],
    [628, 175],
  ]) {
    k.post(x, 2.058, z, 12.896, 1.154, deep, Fx.paint, 16);
    k.box(x, 4.012, z, 11.472, 1.313, 2.528, cream);
    for (const d of [-1, 1]) k.box(x + d * 4.453, 4.246, z, 2.287, 1.482, 14.117, cream);
  }
  for (let i = 0; i < 4; i++) {
    const u = 510 + (i % 2) * 117,
      v = -303 + 77 * Math.floor(i / 2);
    k.box(u, 17.423, v, 34, 31.751, 27, i % 2 ? 0x688aaf : 0xe7d8ba);
    k.box(u, 34.112, v, 35, 3.439, 28, deep);
  }
  k.box(435.54, 6.431, -262.16, 46, 11.563, 47, foam);
  k.oval(435.54, 12.119, -262.16, 24.137, 15.117, 24.118, teal, Fx.paint, 8, 5);
  k.box(611, 5.119, 65, 26.832, 7.849, 19.931, blond);
  k.box(611, 9.376, 65, 28.671, 3.214, 22.612, sea);
  k.oval(581, 2.318, 68, 25.187, 1.626, 20.817, sea, Fx.lacquer, 12, 5);
  k.post(621, 2.213, 275, 11, 2.096, teal, Fx.lacquer, 14);
  for (let j = 0; j < 3; j++)
    k.rod([621, 2.561, 275], [616 + j * 5, 18.677, 275], 2.414, [sea, gold, teal][j], Fx.chrome, 5, 0.381);
  for (const u of [590, 650]) for (const v of [116, 245]) k.box(u, 3.163, v, 10, 1.356, 132, deep);
  for (const z of [116, 245]) k.box(622, 3.159, z, 60, 1.347, 11.292, deep);
  k.box(620, 2.306, 136, 24.147, 1.353, 13.735, sea);
  for (let j = 0; j < 3; j++) k.box(609 + j * 12, 14.288, 215, 9.849, 13.832, 24, cream, Fx.paint, 0.57);
  for (let j = 0; j < 4; j++) k.box(573, 6.881, 93 + j * 33, 13.442, 9.462, 15.747, j % 2 ? teal : coral);
  k.box(605, 17.421, 443, 122, 6.78, 19.184, deep);
  k.box(-172.383, 18.318, 443, 144.251, 5.437, 19.084, deep);
  for (let j = 0; j < 2; j++)
    for (let n = 0; n < 8; n++) {
      const x = -385 + n * 22,
        z = 368 + 38 * j;
      k.box(x, 8.6, z, 16, 13.53, 20, j ? 0xd78468 : 0xd8c8aa);
      k.box(x, 16.61, z, 18.143, 3.327, 22.517, j ? teal : coral);
    }
}
function skyLine(k: Kit) {
  for (let i = -1; i <= 1; i++) {
    k.box(18 * i, 2.832, 0, 17, 5.793, 6.387, cream, Fx.paint);
    k.box(18 * i, 5.924, 0, 16.812, 0.996, 6.212, coral);
    k.box(18 * i, 1.18, 0, 16.929, 1.413, 6.699, teal);
    k.box(18 * i, 3.998, 0, 15.578, 2.331, 6.719, i === 0 ? foam : light, Fx.lamp);
  }
  for (const side of [-1, 1]) k.box(26.523 * side, 2.983, 0, 0.931, 2.817, 4.651, deep);
}
function cabins(k: Kit) {
  k.ring(0, 0, 0, wheelRadius, 1.211, coral, Fx.paint, 28);
  for (let j = 0; j < 28; j++) {
    const a = (j * TAU) / 28,
      q: V = [wheelRadius * cos(a), wheelRadius * sin(a), 0];
    if (j % 2 === 0) k.rod([0, 0, 0], q, 0.713, cream, Fx.paint, 4);
    k.oval(...q, 5.864, 5.912, 7.414, [gold, coral, foam, teal][j % 4], Fx.lamp, 7, 4);
  }
  k.rod([0, 0, -6], [0, 0, 6], 5.617, deep, Fx.paint, 8);
}
function ferry(k: Kit, d: number) {
  k.oval(0, 1.426, 0, 30.841, 6.717, 11.844, d ? teal : coral, Fx.lacquer, 11, 5, 0, 0, 0, 0.718);
  k.box(0, 5.121, 0, 16.779, 6.071, 7.102, cream);
  k.box(0, 6.887, 0, 14.932, 1.853, 7.671, deep);
  k.post(-4.428, 7.318, 0, 1.914, 6.885, gold, Fx.paint, 6);
}
function bench(g: Grounds) {
  g.draw((k) => {
    k.box(x, 0.357, z, 7.167, 0.542, 5.336, teal, Fx.panel);
    k.box(x, 0.148, z, 7.29, 0.161, 5.454, deep);
    k.box(x, 0.641, z, 7.462, 0.159, 5.674, blond, Fx.woodgrain);
    k.box(x, 0.539, z, 7.413, 0.041, 5.602, gold, Fx.chrome);
    for (const d of [-1, 1]) {
      k.box(x + d * 3.595, 0.712, z, 0.151, 0.119, 5.529, deep, Fx.panel);
      k.box(x, 0.709, z + d * 2.717, 7.291, 0.112, 0.153, deep, Fx.panel);
      k.local(x, 0, z + 2.716 * d, d === 1 ? 0 : PI, () => {
        k.box(0, 0.368, 0, 4.193, 0.421, 0.062, deep);
        raisedLetters(k, "HIBIKI BAY", 0, 0.372, 0.047, 0.269, cream, 1.154, Fx.lamp);
      });
      for (const q of [-1, 1]) {
        k.post(x + 3.597 * q, 0.678, z + 2.717 * d, 0.127, 0.161, gold, Fx.chrome, 8);
        k.oval(x + 3.597 * q, 0.844, z + 2.717 * d, 0.163, 0.173, 0.164, light, Fx.lamp, 7, 5);
      }
    }
  });
  g.solid(x, z, 7.43, 5.717, 1.557);
  g.lamp(x, z, 9.331, 0xffbb6d, 0.572);
}
export function bayModel(g: Grounds) {
  bench(g);
  const scene = new T.Group(),
    k = new Kit();
  scene.scale.setScalar(scale);
  scene.position.set(g.x + x - 150 * scale, 0.749, g.z + z - 68 * scale);
  const make = () => {
    const m = k.mesh(g.s.view.material);
    scene.add(m);
    return m;
  };
  shorelines(k);
  blocks(k, g.s.city);
  neighborhoods(k, g.s.city);
  bridges(k);
  harbor(k);
  make();
  skyLine(k);
  const train = make();
  train.position.set(0, 16.712, rail);
  cabins(k);
  const rotor = make();
  rotor.rotation.order = "YXZ";
  rotor.position.set(wheel.x, 37.66, wheel.z);
  rotor.rotation.y = wheelAngle;
  const fleet = [0, 1].map((i) => {
    ferry(k, i);
    return make();
  });
  g.s.view.scene.add(scene);
  return (time: number, px: number) => {
    scene.visible = scene.position.distanceToSquared(g.s.view.camera.position) < 94 ** 2;
    if (!scene.visible) return;
    train.position.x = px;
    rotor.rotation.z = (time * TAU) / 57;
    for (let i = 0; i < fleet.length; i++) {
      const a = time * 0.189 + i * PI;
      const f = fleet[i];
      f.position.set(303 + 157 * cos(a), -0.894 + 0.397 * sin(time * 3.658), 244 + 63 * sin(a));
      f.rotation.y = Math.atan2(-63 * cos(a), -157 * sin(a));
    }
  };
}
