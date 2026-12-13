import * as T from "three";
import { Fx, Kit, pick, tone, type V } from "./kit";
import { dice, TAU, type Point } from "./map";
import { bench, iron, palm, shrub, type Scenery } from "./scenery";
import { person } from "./life";

const aqua = 0x57f8fa,
  ice = 0xbdeef0,
  blue = 0x15517e,
  navy = 0x123352,
  dark = 0x161e3b;
const coral = [0xe95177, 0xf58d42, 0xf1ae58, 0xce57c5, 0x83bb5f, 0x6997e2];

function fin(k: Kit, a: V, b: V, c: V, color: number, fx: number) {
  k.tri(a, b, c, color, fx);
  k.tri(a, c, b, tone(color, 0.813), fx);
}
function fish(k: Kit, tint: number, shape: number) {
  const fx = Fx.fish;
  const deep = tone(tint, 0.657);
  const h = shape === 2 ? 0.434 : shape === 1 ? 0.219 : 0.32;
  k.oval(0, 0, -0.092, 0.178, h, 0.716, tint, fx, 9, 5);
  k.oval(0, -0.071 * h, -0.225, 0.16, h * 0.91, 0.061, ice, fx, 7, 4);
  if (shape > 0) k.oval(0, 0.052 * h, -0.037, 0.191, h * 0.992, 0.098, shape === 2 ? navy : white, fx, 7, 4);
  for (const dir of [-1, 1]) {
    k.oval(dir * 0.067, 0.028, -0.309, 0.043, 0.064, 0.071, dark, fx, 6, 4);
    fin(k, [0, 0, 0.146], [0.014, dir * h * 0.527, 0.461], [0, 0, 0.41], tint, fx);
    fin(k, [0.059 * dir, 0.027, -0.226], [0.061 * dir, -0.052, -0.083], [0.194 * dir, -0.057, 0.044], deep, fx);
  }
  fin(k, [0, h * 0.251, -0.264], [0, h * 0.713, -0.033], [0, h * 0.197, 0.19], deep, fx);
}
const white = 0xfdeec4;
function shark(k: Kit) {
  const fx = Fx.shark;
  const tint = 0x6d8d99;
  k.oval(0, 0, -0.061, 0.227, 0.21, 0.889, tint, fx, 13, 7);
  k.oval(0, -0.044, -0.103, 0.208, 0.142, 0.779, 0xe5e0d3, fx, 13, 6);
  k.oval(0, 0, 0.277, 0.084, 0.137, 0.389, tint, fx, 9, 5);
  for (const side of [-1, 1]) {
    k.oval(side * 0.078, 0.014, -0.368, 0.027, 0.026, 0.021, dark, fx, 5, 4);
    fin(k, [0, 0, 0.346], [0, 0.224 * side, 0.601], [0, 0, 0.55], tint, fx);
    fin(k, [side * 0.083, 0, -0.185], [side * 0.352, -0.101, 0.083], [side * 0.079, -0.054, 0.076], 0x537488, fx);
    for (let i = 0; i < 4; i++) k.box(side * 0.108, -0.004, -0.18 + i * 0.018, 0.012, 0.061, 0.005, navy, fx, 0.27);
  }
  fin(k, [0, 0.054, -0.169], [0, 0.266, 0.057], [0, 0.067, 0.149], 0x597486, fx);
}
function manta(k: Kit) {
  const fx = Fx.ray;
  const base = 0x304767;
  k.oval(0, 0, 0, 0.361, 0.102, 0.533, base, fx, 14, 8);
  k.oval(0, -0.029, -0.011, 0.338, 0.08, 0.507, ice, fx, 14, 8);
  k.rod([0, 0, 0.229], [0, -0.038, 0.776], 0.019, base, fx, 6, 0.003);
  for (const sign of [-1, 1]) {
    k.oval(sign * 0.12, 0.015, -0.186, 0.069, 0.079, 0.132, base, fx, 8, 5);
    k.oval(sign * 0.137, 0.01, -0.222, 0.026, 0.031, 0.041, dark, fx, 6, 3);
    k.rod([sign * 0.079, 0, -0.21], [sign * 0.092, -0.02, -0.327], 0.041, base, fx, 8, 0.022);
    for (let i = 0; i < 17; i++) {
      const point = (i: number, v: number, y: number): V => {
        const t = i / 17;
        const w = (0.268 - 0.249 * t) * (1 - t * 0.21);
        return [sign * (0.045 + 0.54 * t), y * (1 - t), w * v + 0.15 * t * t];
      };
      for (const y of [-0.029, 0.021]) {
        const top = y > 0 === sign > 0;
        const a = top ? 1 : -1;
        const tint = y > 0 ? base : 0xdef1e9;
        k.quad(point(i, a, y), point(i + 1, a, y), point(i + 1, -a, y), point(i, -a, y), tint, fx);
      }
      for (const a of [-1, 1]) {
        const low = a === sign ? -0.029 : 0.021,
          hi = a === sign ? 0.021 : -0.029;
        k.quad(point(i, a, low), point(i + 1, a, low), point(i + 1, a, hi), point(i, a, hi), base, fx);
      }
    }
    for (let i = 0; i < 3; i++) k.box(sign * 0.079, -0.065, -0.156 + i * 0.04, 0.061, 0.003, 0.007, navy, fx);
  }
}
function jelly(k: Kit, c: number) {
  k.oval(0, 0.079, 0, 0.617, 0.39, 0.617, c, Fx.jelly, 12, 7);
  k.post(0, -0.069, 0, 0.319, 0.081, ice, Fx.jelly, 12, 0.284);
  for (let i = 0; i < 8; i++) {
    const a = (i * TAU) / 8,
      x = 0.213 * Math.cos(a),
      z = 0.213 * Math.sin(a);
    for (let j = 0; j < 6; j++) {
      const next = (u: number): V => [
        x + 0.04 * Math.sin(a + u),
        -0.021 - u * (0.081 + i * 0.009),
        z + 0.041 * Math.cos(u * 0.9),
      ];
      k.rod(next(j), next(j + 1), 0.019, c, Fx.tendril, 4, 0.016, false);
    }
  }
}
function shoals(s: Scenery) {
  const pool = new T.Group();
  pool.position.set(122, 0, 1054);
  s.view.scene.add(pool);
  bubbles(s, pool);
  const rng = dice(1109);
  const proxy = new T.Object3D();
  const k = new Kit();
  const tasks: ((time: number) => void)[] = [];
  const batch = (n: number, run: (i: number, time: number) => void) => {
    const fish = new T.InstancedMesh(k.build(), s.view.material, n);
    fish.instanceMatrix.setUsage(T.DynamicDrawUsage);
    fish.frustumCulled = false;
    pool.add(fish);
    tasks.push((t) => {
      for (let i = 0; i < n; i++) {
        run(i, t);
        proxy.updateMatrix();
        fish.setMatrixAt(i, proxy.matrix);
      }
      fish.instanceMatrix.needsUpdate = true;
    });
  };
  for (let i = 0; i < 9; i++) {
    const overhead = i > 5;
    const n = overhead ? 53 : 39;
    const tint = [0xff8143, 0x6bdeec, 0xffdc31, 0xffad44, 0xf4625d, 0x41d6e7, 0xd0edee, 0x84cde6, 0xffc435][i];
    fish(k, tint, i % 3);
    const a = Array.from({ length: n }, () => ({
      seed: rng() * 6.28,
      t: rng() * (i < 2 ? TAU : 1.023),
      h: rng(),
      v: rng(),
      scale: 0.553 + rng() * 0.779,
    }));
    batch(n, (j, time) => {
      const { seed, t, h, v, scale } = a[j];
      const side = i % 2 ? 1 : -1;
      const angle = time * (overhead ? 0.132 : 0.16) + i * 2.816 + t;
      const u = overhead ? 0 : side * (i < 2 ? 10.514 : 16.648 + (i % 3) * 1.68);
      const w = overhead ? 20.81 + v * 9.92 : i < 2 ? 1.963 + v * 0.624 : 7.681 + v * 1.29;
      const d = overhead ? 24.42 : i < 2 ? 34.17 : 29.6;
      const x = u + w * Math.sin(angle) + Math.cos(seed);
      const z = d * Math.cos(angle) + Math.sin(seed) * 1.943;
      const y = (overhead ? 8.21 : 1.913) + h * (overhead ? 3.521 : 4.833) + 0.483 * Math.sin(time * 1.564 + seed);
      proxy.position.set(x, y, z);
      proxy.rotation.set(
        0.139 * Math.cos(time * 1.564 + seed),
        Math.atan2(-w * Math.cos(angle), d * Math.sin(angle)),
        0.083 * Math.sin(angle + seed),
        "YXZ",
      );
      proxy.scale.setScalar(scale * (overhead ? 1.297 : i < 2 ? 1.219 : 1.047));
    });
  }
  shark(k);
  batch(4, (i, t) => {
    const a = i * 1.693 + t * 0.093;
    proxy.position.set(31.6 * Math.sin(a), 9.944 + 1.917 * Math.cos(a * 2.22), 25.72 * Math.cos(a));
    proxy.rotation.set(0.191 * Math.sin(a * 3.08), Math.atan2(-31.6 * Math.cos(a), 25.72 * Math.sin(a)), 0.191, "YXZ");
    proxy.scale.setScalar(4.673 + 0.361 * i);
  });
  manta(k);
  batch(2, (i, t) => {
    const a = t * 0.129 + i * 2.484;
    proxy.position.set(17.097 * Math.sin(a), 10.54 + 0.71 * Math.sin(2 * a), 22.125 * Math.sin(2 * a));
    proxy.rotation.set(
      0.123 * Math.cos(a * 2),
      Math.atan2(-17.097 * Math.cos(a), -44.25 * Math.cos(2 * a)),
      0.123 * Math.sin(a),
      "YXZ",
    );
    proxy.scale.setScalar(i ? 6.26 : 8.14);
  });
  for (const [u, c] of [
    [-11, 0x8f7deb],
    [11.2, 0xe581c8],
  ]) {
    jelly(k, c);
    batch(13, (i, t) => {
      proxy.position.set(
        u + 1.564 * Math.sin(i + t * 0.37),
        3.417 + (i % 4) * 1.13 + Math.sin(t * 0.46 + i * 4.6),
        i * 1.376 - 31.192 + 2.59 * Math.cos(i * 3 + t * 0.216),
      );
      proxy.scale.setScalar(1.072 + (i % 3) * 0.31);
      proxy.rotation.set(0.082 * Math.sin(t + i), t + i, 0.316 * Math.sin(t * 0.45 + i));
    });
  }
  return (t: number, p: Point) => {
    pool.visible = Math.abs(p.x - 122) < 94 && Math.abs(p.z - 1054) < 124;
    if (pool.visible) for (const step of tasks) step(t);
  };
}

function reef(k: Kit) {
  const r = dice(8265);
  k.flat(0, 0.008, 0, 104.12, 84.417, 0xc0b38d, Fx.sand);
  for (const side of [-1, 1]) {
    for (let j = 0; j < 93; j++) {
      const low = j > 33;
      const radius = low ? 1.36 + 1.888 * r() : 2.115 + 4.073 * r();
      const x = side * ((low ? 5.993 : 17.796) + radius + r() * (low ? 7.217 : 21.771));
      const z = (r() - 0.5) * 78;
      const h = (0.921 + 2.291 * r()) * (low ? 0.591 : 2.243);
      k.oval(
        x,
        0.079,
        z,
        radius * 1.776,
        h * 1.86,
        radius * 2.1,
        pick(r, [0x705e63, 0x7b6864, 0x916765, 0x58616d]),
        Fx.stone,
        8,
        5,
        0.126,
        r() * 6.28,
        0,
        0.729,
      );
      if (r() < 0.49) {
        const base = pick(r, coral);
        const y = h * 0.691;
        const m = 3 + Math.floor(r() * 5);
        for (let i = 0; i < m; i++) {
          const u = x + (r() - 0.5) * 1.481,
            v = z + (r() - 0.5) * 1.647;
          const tip = h + 0.338 + 1.27 * r();
          const c = tone(base, 0.767 + r() * 0.47);
          k.post(u, y, v, 0.087, tip - y, c, Fx.paint, 5, 0.05);
          const branch = (j: number): V => [u + j * 0.33, tip - 0.16 + j * 0.125, v + j * 0.17];
          for (const sign of [-1, 1]) {
            const a = branch(sign);
            k.rod([u, 0.5 * (tip + y), v], a, 0.061, c, Fx.paint, 5, 0.033, false);
            k.oval(...a, 0.155, 0.37, 0.183, c, Fx.paint, 5, 3);
          }
        }
      } else {
        for (let i = 0; i < 3; i++) {
          const u = x + 0.551 * Math.sin(i * 2),
            v = z + 0.711 * Math.cos(i * 2);
          k.post(u, h * 0.751, v, 0.281, h * 0.536, coral[(j + i) % 6], Fx.paint, 7, 0.416);
          k.post(u, h * 1.287 + 0.015, v, 0.317, 0.013, 0x793866, Fx.paint, 7);
        }
      }
    }
    for (let i = 0; i < 139; i++) {
      const x = side * (8.882 + r() ** 1.772 * 26.371),
        z = (r() - 0.5) * 80.722;
      const h = Math.min(9 + 0.041 * Math.abs(x), 1.526 + r() * (Math.abs(x) < 13 ? 3.4 : 10.7));
      const f = r() * 6.28,
        c = pick(r, [0x62b250, 0x318b55, 0x9cca48, 0x249371]);
      const point = (u: number, dir: number): V => [
        x + 0.24 * Math.sin(f + u * 9) + dir * (0.067 + 0.169 * Math.sin(u * 3.14)),
        u * h,
        z + u * 0.687 + 0.137 * dir,
      ];
      for (let j = 0; j < 7; j++) {
        const a = point(j / 7, -1),
          b = point(j / 7, 1),
          d = point((j + 1) / 7, -1),
          e = point((j + 1) / 7, 1);
        k.quad(a, b, e, d, c, Fx.kelp);
        k.quad(b, a, d, e, c, Fx.kelp);
      }
    }
  }
}
function arch(k: Kit, z: number, r: number, size: number, color: number, fx: number) {
  const p = (i: number): V => [r * Math.cos((i * Math.PI) / 24), 1.139 + r * Math.sin((i * Math.PI) / 24), z];
  for (let i = 0; i < 24; i++) k.rod(p(i), p(i + 1), size, color, fx, 7, size, false);
}
function gallery(s: Scenery, k: Kit) {
  for (let i = -7; i <= 7; i++) {
    const z = i * 5.96;
    arch(k, z, 5.913, i % 3 ? 0.073 : 0.115, 0x477d99, Fx.chrome);
    if (i % 2 === 1 || i % 2 === -1) arch(k, z, 5.81, 0.039, 0x7eebff, Fx.lamp);
    for (const side of [-1, 1]) {
      k.post(5.91 * side, 0, z, 0.102, 1.204, ice, Fx.chrome);
      k.box(5.816 * side, 0.297, z, 0.548, 0.572, 0.728, navy);
      k.box(5.816 * side, 0.486, z, 0.568, 0.133, 0.758, aqua, Fx.neon);
    }
    if (i % 2 === 0) s.view.lamps.lamp(122, 1054 + z, 9.416, 0x218aff, 0.573);
  }
  for (const sign of [-1, 1]) {
    k.box(sign * 5.964, 0.112, 0, 0.251, 0.257, 83.641, iron);
    k.box(sign * 5.941, 0.253, 0, 0.264, 0.047, 83.63, aqua, Fx.neon);
    k.box(sign * 5.885, 1.021, 0, 0.156, 0.124, 83.635, 0x85abbb, Fx.chrome);
    k.flat(sign * 5.351, 0.072, 0, 0.041, 83.631, aqua, Fx.neon);
    for (let i = -6; i <= 6; i++) {
      k.box(sign * 5.989, 0.529, i * 6.261, 0.106, 1.008, 0.078, ice);
      k.flat(sign * 4.71, 0.073, i * 6.261, 0.317, 1.242, aqua, Fx.lamp);
    }
    for (let i = 0; i < 4; i++) {
      k.local(sign * 5.027, 0, i * 21.444 - 32.041, (-sign * Math.PI) / 2, () => {
        k.box(0, 0.717, 0, 2.276, 0.984, 0.19, navy, Fx.paint, -0.393);
        k.box(0, 0.308, 0, 2.237, 0.527, 0.478, navy);
        k.front(0, 0.741, 0.268, 2.154, 0.853, white, Fx.island + [10, 9, 11, 7][i]);
        k.box(0, 1.178, 0.055, 2.281, 0.056, 0.251, aqua, Fx.neon);
      });
      s.city.solid(122 + 5.027 * sign, 1054 + i * 21.444 - 32.041, 0.53, 2.339, 1.281);
    }
    for (let i = -3; i <= 3; i++) {
      k.local(sign * 4.183, 0, i * 11.167 + 2.881 * Math.sin(3.15 * i + sign), (-Math.PI / 2) * sign + 0.21 * i, () =>
        person(k, i * 427 + 713 * sign, "stand"),
      );
    }
  }
  k.flat(0, 0.051, 0, 11.823, 85.114, 0x203259, Fx.tile);
  k.flat(0, 0.052, 0, 7.38, 85.076, 0x335482, Fx.deck);
  for (const sign of [-1, 1]) k.flat(sign * 3.727, 0.054, 0, 0.078, 84.998, 0x477598, Fx.chrome);
  const roof = new T.CylinderGeometry(5.971, 5.971, 84.22, 44, 1, true, Math.PI / 2, Math.PI);
  const film = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    uniforms: { time: s.view.light.time },
    vertexShader: `
      varying vec3 surface,n;
      varying vec2 vUv;
      void main(){
        vec4 pos=modelMatrix*vec4(position,1.);
        surface=pos.xyz;
        n=mat3(modelMatrix)*normal;
        vUv=uv;
        gl_Position=projectionMatrix*viewMatrix*pos;
      }`,
    fragmentShader: `
      uniform float time;
      varying vec3 surface,n;
      varying vec2 vUv;
      void main(){
        vec3 dir=normalize(surface-cameraPosition);
        float fresnel=pow(1.-abs(dot(normalize(n),dir)),3.);
        float ripple=sin(vUv.x*107.+time*.7+sin(vUv.y*212.))*.5+.5;
        float stripe=abs(abs(vUv.x-.5)-.385);
        float rim=(1.-smoothstep(.002,.014,stripe))*.223;
        gl_FragColor=vec4(.285,.924,.999,.033+fresnel*.383+rim+.026*ripple*ripple);
      }`,
  });
  const tunnel = new T.Mesh(roof, film);
  tunnel.rotation.x = Math.PI / 2;
  tunnel.position.set(122, 1.136, 1054);
  s.view.scene.add(tunnel);
}

function dome(k: Kit) {
  const n = 42,
    m = 13;
  const p = (i: number, j: number): V => {
    const a = ((i + (j % 2) * 0.5) * TAU) / n,
      b = (j * Math.PI * 0.5) / m;
    return [51.688 * Math.sin(a) * Math.cos(b), 13.681 + 20.562 * Math.sin(b), 40.374 * Math.cos(a) * Math.cos(b)];
  };
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < m; j++) {
      const l = i - (j % 2 === 0 ? 1 : 0);
      const a = p(i, j),
        b = p(i + 1, j),
        c = p(l + 1, j + 1),
        d = p(l, j + 1);
      const tint = tone(0x1f859c, 0.812 + 0.102 * ((i + j) % 4));
      k.tri(a, b, c, tint, Fx.prism);
      k.tri(c, b, a, navy, Fx.abyss);
      if (j !== m - 1) {
        k.tri(a, c, d, tone(tint, 1.16), Fx.prism);
        k.tri(d, c, a, navy, Fx.abyss);
      }
      if (i % 3 === 0) k.rod(a, c, 0.117, ice, Fx.chrome, 5, 0.117, false);
    }
    for (const j of [0, 2, 5, 9])
      k.rod(p(i, j), p(i + 1, j), 0.133, aqua, j === 0 ? Fx.neon : Fx.chrome, 5, 0.133, false);
  }
  k.box(0, 13.473, 0, 106.39, 0.716, 86.34, blue);
  k.box(0, 12.944, 0, 106.127, 0.216, 86.326, aqua, Fx.lamp);
  k.quad(
    [-52.41, 12.674, -42.811],
    [52.41, 12.674, -42.811],
    [52.41, 12.674, 42.811],
    [-52.41, 12.674, 42.811],
    0x115781,
    Fx.abyss,
  );
}
export function oceanarium(s: Scenery) {
  const k = s.kit;
  k.local(122, 0, 1054, 0, () => {
    dome(k);
    for (const side of [-1, 1]) {
      k.box(52.312 * side, 6.555, 0, 1.281, 13.111, 86, 0x1d617a, Fx.panel);
      k.local(52.987 * side, 0, 0, (side * Math.PI) / 2, () => {
        k.front(0, 6.666, 0, 84.466, 7.78, 0x117582, Fx.prism);
        for (let i = -7; i <= 7; i++) {
          k.box(i * 5.898, 6.571, 0.227, 0.449, 12.998, 0.663, ice, Fx.chrome);
          k.box(i * 5.898, 2.237, 0.576, 0.128, 3.918, 0.151, aqua, Fx.neon);
        }
        for (const i of [-1, 0, 1]) {
          k.box(i * 25.84, 6.316, 0.728, 13.11, 6.454, 0.381, navy);
          k.front(i * 25.84, 6.316, 0.927, 12.857, 6.185, white, Fx.island + (i === 0 ? 6 : i > 0 ? 9 : 11));
        }
      });
      k.local(51.638 * side, 6.544, 0, (-side * Math.PI) / 2, () => k.front(0, 0, 0, 86, 13.111, navy, Fx.abyss));
      s.city.solid(122 + 29.296 * side, 1054, 46.764, 86.011, 14.092);
      s.city.footprints.push({ x: 122 + 29.296 * side, z: 1054, w: 46.764, d: 86.011 });
      k.local(0, 0, 0, side === 1 ? 0 : Math.PI, () => {
        for (const dir of [-1, 1]) {
          k.box(dir * 29.47, 6.553, 42.631, 47.06, 13.109, 0.72, blue, Fx.panel);
          k.local(dir * 29.47, 6.573, 42.249, Math.PI, () => k.front(0, 0, 0, 47.237, 13.27, navy, Fx.abyss));
          k.box(dir * 31, 0.711, 43.34, 44, 1.432, 1.148, navy);
          k.front(dir * 31, 7.042, 43.033, 41.943, 7.86, 0x117582, Fx.prism);
          for (let j = 0; j < 9; j++) {
            const u = dir * (11.18 + j * 5.081);
            k.box(u, 6.532, 43.38, 0.455, 12.756, 0.812, ice, Fx.chrome);
            k.box(u, 1.761, 43.801, 0.181, 2.981, 0.196, aqua, Fx.neon);
          }
          for (const i of [0, 1]) {
            const x = dir * (18.771 + 18.15 * i);
            k.box(x, 6.84, 43.65, 9.713, 5.611, 0.871, navy);
            k.front(x, 6.869, 44.105, 9.538, 5.418, white, Fx.island + (dir === 1 ? 8 : 10) + i);
            bench(k, x, 0, 45.412);
            s.city.solid(122 + side * x, 1054 + side * 45.412, 2.68, 0.87, 1.244);
            const tx = 122 + side * (x + dir * 4.478),
              tz = 1054 + side * 49.117;
            palm(k, side * (x + dir * 4.478), side * 49.117, 8.6 + i * 2, 283 + i * 117);
            s.city.solid(tx, tz, 0.593, 0.593, 7.313);
            s.view.lamps.lamp(tx, tz, 16.34, 0x16edff, 0.835);
          }
          k.box(dir * 7.307, 4.749, 45.588, 2.701, 9.498, 6.45, navy);
          k.box(dir * 6.642, 4.114, 48.808, 0.396, 8.226, 0.512, aqua, Fx.neon);
          k.box(dir * 7.827, 1.342, 48.786, 1.422, 2.692, 1.113, blue);
          k.front(dir * 7.827, 1.644, 49.359, 1.276, 1.922, white, Fx.island + 10);
          s.city.solid(122 + dir * 7.29, 1054 + side * 45.753, 2.693, 6.872, 10.224);
          for (let i = 0; i < 5; i++) shrub(k, dir * (22.638 + i * 2.209), 0.081, 45.228, 2.484, 1.148, 1.548);
        }
        k.box(0, 10.208, 42.761, 12.77, 5.88, 1.116, blue);
        k.box(0, 10.271, 45.642, 19.314, 4.661, 6.783, 0x134166, Fx.panel);
        k.box(0, 8.013, 46.183, 21.731, 0.349, 7.812, ice);
        k.box(0, 7.849, 50.021, 21.661, 0.245, 0.191, aqua, Fx.neon);
        k.box(0, 10.376, 49.211, 18.37, 4.336, 0.298, navy);
        k.front(0, 10.413, 49.377, 18.187, 4.232, white, Fx.island + 6);
        for (const z of [43.818, 46.348, 48.671]) {
          arch(k, z, 5.927, 0.201, blue, Fx.paint);
          arch(k, z + 0.121, 5.773, 0.108, aqua, Fx.neon);
        }
        k.flat(0, 0.072, 47.633, 11.812, 11.32, 0x48788e, Fx.tile);
        s.view.lamps.lamp(122, 1054 + side * 47.512, 18.911, 0x64ffff, 1.174);
      });
    }
    for (const side of [-1, 1]) {
      for (const z of [-31, 0, 31]) {
        k.local(75 * side, 0, z, Math.PI * 0.5 * side, () => {
          k.box(0, 0.331, 0, 17.225, 0.687, 20.548, blue, Fx.brick);
          k.box(0, 0.639, 0, 17.482, 0.183, 20.781, ice);
          k.flat(0, 0.739, 0, 16.962, 20.311, 0x0dbec8, Fx.prism);
          for (let i = -2; i < 3; i++)
            k.post(0, 0.73, i * 3.724, 0.256, 2.456 + 2.192 * Math.cos(i * 1.44), ice, Fx.prism, 9, 0.074);
          for (let i = -1; i <= 1; i++) bench(k, i * 4.371, 0.028, 12.151);
        });
        s.city.solid(122 + 75 * side, 1054 + z, 20.91, 17.545, 1.037);
      }
      for (let i = -3; i <= 3; i++) {
        k.local(side * 99.166, 0, i * 14.91, 0, () => {
          k.box(0, 0.328, 0, 9.5, 0.651, 9.621, ice);
          k.flat(0, 0.677, 0, 9.286, 9.389, 0x579756, Fx.grass);
          for (let q = -1; q <= 1; q++) shrub(k, q * 1.663, 0.702, 0.119, 3.633, 1.491, 4.44);
        });
        palm(k, 99.166 * side, i * 14.91, 10.492 + i * 0.491, 577 + i * 31);
        s.city.solid(122 + 99.166 * side, 1054 + i * 14.91, 9.546, 9.624, 0.921);
      }
    }
  });
  s.flush(817);
  k.local(122, 0, 1054, 0, () => gallery(s, k));
  s.flush(163);
  s.detail(122, 1054, 149, (k) => k.local(122, 0, 1054, 0, () => reef(k)));
  return shoals(s);
}

function bubbles(s: Scenery, host: T.Group) {
  const points = new T.BufferGeometry();
  const values = [];
  const r = dice(1667);
  for (let i = 0; i < 12; i++) {
    const x = (i % 2 ? 1 : -1) * (8.4 + 7.719 * r()),
      z = (r() - 0.5) * 71;
    for (let n = 0; n < 37; n++) values.push(x + r() - 0.5, r() * 13, z + r() - 0.5, r());
  }
  const data = new T.InterleavedBuffer(new Float32Array(values), 4);
  points.setAttribute("position", new T.InterleavedBufferAttribute(data, 3, 0));
  points.setAttribute("seed", new T.InterleavedBufferAttribute(data, 1, 3));
  const material = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { time: s.view.light.time },
    vertexShader: `
      uniform float time;
      attribute float seed;
      varying float faded;
      void main(){
        vec3 pos=position;
        pos.y=mod(pos.y+time*(1.12+seed*1.086),12.53);
        pos.x+=.416*sin(pos.y*1.23+time+seed*4.97);
        pos.z+=.546*cos(pos.y*.816+time*.682+seed*2.93);
        vec4 eye=modelViewMatrix*vec4(pos,1.);
        float depth=max(.01,-eye.z);
        faded=smoothstep(.4,2.54,pos.y)*(1.-smoothstep(11.17,12.38,pos.y))*(1.-smoothstep(9.,41.,depth));
        gl_PointSize=clamp((16.+29.*seed)/depth,1.,14.);
        gl_Position=projectionMatrix*eye;
      }`,
    fragmentShader: `
      varying float faded;
      void main(){
        vec2 p=gl_PointCoord-.5;
        float r=length(p);
        float light=.36*smoothstep(.23,.43,r)+.84*(1.-smoothstep(.05,.193,length(p+vec2(.16,.21))));
        gl_FragColor=vec4(.654,.974,1.,(1.-smoothstep(.38,.5,r))*faded*(.121+light));
      }`,
  });
  host.add(new T.Points(points, material));
}
